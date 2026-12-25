/// <reference types="@webgpu/types" />

import { TileRenderer, type ResolvedTileLayerSpec, type TileLayerSource } from './TileRenderer';
import { OverlayGpu } from './overlay/overlayGpu';
import { FrameGpu } from './overlay/frameGpu';
import { ErrorTally } from './diagnostics';
import {
	cursorUnit,
	defaultMapOverlays,
	overlaysAnimating,
	pointerLayerRects,
	tileCursorFrames,
	type MapOverlays,
} from './overlay/mapOverlays';

export { defaultMapOverlays, type MapOverlays };

type TileLayerGpu = {
	layer: ResolvedTileLayerSpec;
	texture: GPUTexture;
	view: GPUTextureView;
	width: number;
	height: number;
	info: TileSetInfo;
};

type TileSetInfo = {
	tilesPerRow: number;
	tilesPerSet: number;
	rowsPerSet: number;
	setsPerTexture: number;
	tileCount: number;
};

function tileSetInfoForLayer(layer: ResolvedTileLayerSpec, textureWidth: number, textureHeight: number): TileSetInfo {
	const atlasWidth = layer.atlasWidth ?? textureWidth - layer.atlasX;
	const atlasHeight = layer.atlasHeight ?? textureHeight - layer.atlasY;
	const tilesPerRow = Math.max(1, Math.floor(atlasWidth / layer.strideX));
	const defaultRowsPerSet = Math.max(1, Math.floor(atlasHeight / layer.strideY));
	const maxTilesInAtlas = tilesPerRow * defaultRowsPerSet;
	const tileCount = layer.tileCount ?? maxTilesInAtlas;
	const tilesPerSet = layer.tilesPerSet ?? tileCount;
	const rowsPerSet = layer.rowsPerSet ?? Math.max(1, Math.ceil(tilesPerSet / tilesPerRow));
	const setsPerTexture = Math.max(1, Math.floor(atlasHeight / (rowsPerSet * layer.strideY)));
	return { tilesPerRow, tilesPerSet, rowsPerSet, setsPerTexture, tileCount };
}

class WebGPUTileRenderer extends TileRenderer<GPUCanvasContext> {
	/** Zoomed out, move each pixel's sample within its footprint every frame, against moiré. */
	dither = true;
	private ditherFrame = 0;
	private device?: GPUDevice;
	private pipeline?: GPURenderPipeline;
	private sampler?: GPUSampler;
	private uniformBuffer?: GPUBuffer;
	private mapTexture?: GPUTexture;
	private mopTexture?: GPUTexture;
	private tileLayersGpu: Array<TileLayerGpu | null> = [];
	private presentationFormat: GPUTextureFormat = 'bgra8unorm';
	private overlayGpu?: OverlayGpu;
	private frameGpu?: FrameGpu;
	/** The layers over the tiles. */
	overlays: MapOverlays = defaultMapOverlays();
	/** Called when something loaded late (a sprite sheet) and the frame should be drawn again. */
	onNeedsRender: (() => void) | null = null;
	/** Why this renderer can no longer be trusted to draw (an error from WebGPU, the device lost), or null. */
	failure: string | null = null;
	/** Called once, when `failure` is first set, so the page can move to another renderer. */
	onFailure: ((message: string) => void) | null = null;
	private readonly errors = new ErrorTally('[WebGPUTileRenderer]');
	/** Set by destroy(), so losing the device on purpose is not a failure. */
	private destroyed = false;

	private fail(message: string): void {
		if (this.failure !== null || this.destroyed) return;
		this.failure = message;
		console.error(`[WebGPUTileRenderer] giving up: ${message}`);
		this.onFailure?.(message);
	}

	/** Let go of the GPU: after a failure, when the page moves to another renderer. */
	destroy(): void {
		this.destroyed = true;
		this.device?.destroy();
	}

	async initialize(
		canvas: HTMLCanvasElement,
		context: GPUCanvasContext,
		mapData: Uint16Array,
		mopData: Uint16Array,
		mapWidth: number,
		mapHeight: number,
		tileWidth: number,
		tileHeight: number,
		tileTextureURLs: TileLayerSource[]
	): Promise<void> {
		await super.initialize(canvas, context, mapData, mopData, mapWidth, mapHeight, tileWidth, tileHeight, tileTextureURLs);
		this.zoom = 1;

		const gpu = navigator.gpu;
		if (!gpu) throw new Error('WebGPU is not available in this browser.');

		const adapter = await gpu.requestAdapter();
		if (!adapter) throw new Error('WebGPU adapter unavailable.');

		this.device = await adapter.requestDevice();
		const device = this.device;
		// Every error WebGPU reports is logged. One is enough to stop trusting this renderer: a pipeline
		// or a command it refuses makes WebGPU drop whole frames, and the map freezes or loses layers.
		device.addEventListener('uncapturederror', (event) => {
			const error = (event as GPUUncapturedErrorEvent).error;
			const message = `${error.constructor?.name ?? 'GPUError'}: ${error.message || '(no message)'}`;
			this.errors.report(message);
			this.fail(message);
		});
		void device.lost.then((info) => {
			if (this.destroyed) return;
			console.error(`[WebGPUTileRenderer] device lost (${info.reason}): ${info.message}`);
			this.fail(`device lost (${info.reason}): ${info.message}`);
		});
		// What goes wrong while starting is caught here and makes initialize throw, so the page starts
		// another renderer instead.
		device.pushErrorScope('out-of-memory');
		device.pushErrorScope('validation');
		this.presentationFormat = gpu.getPreferredCanvasFormat();
		this.context = context;
		this.context.configure({
			device: this.device,
			format: this.presentationFormat,
			alphaMode: 'opaque'
		});

		this.uniformBuffer = this.device.createBuffer({
			size: 7 * 16,
			usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
		});
		this.mapTexture = this.createUint16Texture(this.mapHeight, this.mapWidth);
		this.mopTexture = this.createUint16Texture(this.mapHeight, this.mapWidth);
		this.pipeline = this.createPipeline();
		this.overlayGpu = new OverlayGpu(this.device, this.presentationFormat);
		this.frameGpu = new FrameGpu(this.device, this.presentationFormat);
		this.overlayGpu.onSheetLoaded = () => this.onNeedsRender?.();
		this.tileLayersGpu = await Promise.all(this.tileLayers.map((layer) => (layer.url ? this.loadTileLayer(layer) : null)));
		const validation = await device.popErrorScope();
		const memory = await device.popErrorScope();
		const startError = validation ?? memory;
		if (startError) {
			this.destroy();
			throw new Error(`WebGPU refused the renderer while starting: ${startError.message}`);
		}
	}

	render(): void {
		if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) {
			throw new Error('WebGPUTileRenderer is not initialized.');
		}
		// Given up on (see `failure`): the page is moving to another renderer.
		if (this.failure !== null || this.destroyed) return;

		const tileLayerGpu = this.tileLayersGpu[this.tileLayer] ?? this.tileLayersGpu.find((layer): layer is TileLayerGpu => layer !== null);
		if (!tileLayerGpu) throw new Error('WebGPUTileRenderer requires at least one tile texture.');
		const sampler = this.device.createSampler({
			magFilter: tileLayerGpu.layer.sampling === 'linear' ? 'linear' : 'nearest',
			minFilter: tileLayerGpu.layer.sampling === 'linear' ? 'linear' : 'nearest'
		});

		this.syncViewportScreenScale(false);
		this.uploadUint16Texture(this.mapTexture, this.mapData, this.mapHeight, this.mapWidth);
		this.uploadUint16Texture(this.mopTexture, this.mopData, this.mapHeight, this.mapWidth);
		this.writeUniforms(tileLayerGpu);

		const bindGroup = this.device.createBindGroup({
			layout: this.pipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: this.mapTexture.createView() },
				{ binding: 1, resource: this.mopTexture.createView() },
				{ binding: 2, resource: tileLayerGpu.view },
				{ binding: 3, resource: sampler },
				{ binding: 4, resource: { buffer: this.uniformBuffer } }
			]
		});

		const encoder = this.device.createCommandEncoder();
		const pass = encoder.beginRenderPass({
			colorAttachments: [
				{
					view: this.context.getCurrentTexture().createView(),
					clearValue: { r: 0, g: 0, b: 0, a: 1 },
					loadOp: 'clear',
					storeOp: 'store'
				}
			]
		});
		pass.setPipeline(this.pipeline);
		pass.setBindGroup(0, bindGroup);
		pass.draw(6);
		const o = this.overlays;
		const W = this.canvas.width;
		const H = this.canvas.height;
		this.overlayGpu?.encode(pass, W, H, [{ name: 'sprites', quads: o.show.sprites ? o.sprites : [] }, ...o.extra], 0);
		const seconds = performance.now() / 1000;
		this.frameGpu?.encode(pass, W, H, seconds, tileCursorFrames(o, this, seconds));
		this.overlayGpu?.encode(pass, W, H, [{ name: 'pointers', quads: pointerLayerRects(o, this) }], 1);
		pass.end();
		this.device.queue.submit([encoder.finish()]);
	}

	/** Device pixels per cursor line now. */
	cursorUnit(): number {
		return cursorUnit(this.overlays, this);
	}

	/** True while something is animated (crawling ants): draw again on the next frame. */
	animating(): boolean {
		return overlaysAnimating(this.overlays);
	}

	private createUint16Texture(width: number, height: number): GPUTexture {
		return this.device!.createTexture({
			size: [width, height, 1],
			format: 'r16uint',
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
		});
	}

	private uploadUint16Texture(texture: GPUTexture, data: Uint16Array, width: number, height: number): void {
		const bytesPerRow = alignBytes(width * 2, 256);
		const bytes = new Uint8Array(bytesPerRow * height);
		const source = new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
		for (let row = 0; row < height; row += 1) {
			bytes.set(source.subarray(row * width * 2, (row + 1) * width * 2), row * bytesPerRow);
		}
		this.device!.queue.writeTexture({ texture }, bytes, { bytesPerRow, rowsPerImage: height }, [width, height, 1]);
	}

	private async loadTileLayer(layer: ResolvedTileLayerSpec): Promise<TileLayerGpu> {
		const image = await loadImageBitmap(layer.url!);
		const texture = this.device!.createTexture({
			size: [image.width, image.height, 1],
			format: 'rgba8unorm',
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
		});
		this.device!.queue.copyExternalImageToTexture({ source: image }, { texture }, [image.width, image.height, 1]);
		return {
			layer,
			texture,
			view: texture.createView(),
			width: image.width,
			height: image.height,
			info: tileSetInfoForLayer(layer, image.width, image.height)
		};
	}

	private writeUniforms(tileLayer: TileLayerGpu): void {
		const uniformData = new Float32Array([
			this.canvas!.width, this.canvas!.height, this.panX, this.panY,
			this.mapWidth, this.mapHeight, this.tileWidth, this.tileHeight,
			tileLayer.layer.tileWidth, tileLayer.layer.tileHeight, tileLayer.layer.strideX, tileLayer.layer.strideY,
			tileLayer.info.tilesPerRow, tileLayer.info.tilesPerSet, tileLayer.info.rowsPerSet, tileLayer.info.setsPerTexture,
			tileLayer.layer.atlasX, tileLayer.layer.atlasY, tileLayer.layer.atlasWidth ?? tileLayer.width - tileLayer.layer.atlasX, tileLayer.layer.atlasHeight ?? tileLayer.height - tileLayer.layer.atlasY,
			tileLayer.info.tileCount, tileLayer.layer.wrap === 'repeat' ? 1 : 0, tileLayer.layer.opacity, 0,
			4 * this.zoom, this.tileRotate, this.dither ? 1 : 0, (this.ditherFrame = (this.ditherFrame + 1) % 65536)
		]);
		this.device!.queue.writeBuffer(this.uniformBuffer!, 0, uniformData);
	}

	private createPipeline(): GPURenderPipeline {
		const shader = this.device!.createShaderModule({
			code: `
struct Uniforms {
	screen: vec4<f32>,
	map: vec4<f32>,
	atlas: vec4<f32>,
	sets: vec4<f32>,
	atlasRect: vec4<f32>,
	policy: vec4<f32>,
	params: vec4<f32>,
};

@group(0) @binding(0) var mapTexture: texture_2d<u32>;
@group(0) @binding(1) var mopTexture: texture_2d<u32>;
@group(0) @binding(2) var tilesTexture: texture_2d<f32>;
@group(0) @binding(3) var tilesSampler: sampler;
@group(0) @binding(4) var<uniform> uniforms: Uniforms;

struct VertexOut {
	@builtin(position) position: vec4<f32>,
	@location(0) screenTile: vec2<f32>,
};

@vertex
fn vs(@builtin(vertex_index) vertexIndex: u32) -> VertexOut {
	var positions = array<vec2<f32>, 6>(
		vec2<f32>(-1.0,  1.0),
		vec2<f32>( 1.0,  1.0),
		vec2<f32>(-1.0, -1.0),
		vec2<f32>( 1.0,  1.0),
		vec2<f32>(-1.0, -1.0),
		vec2<f32>( 1.0, -1.0)
	);
	let position = positions[vertexIndex];
	let screen = uniforms.screen;
	let map = uniforms.map;
	let params = uniforms.params;
	let px = screen.z * map.z;
	let py = screen.w * map.w;
	let z = params.x;
	let worldX = (px + (position.x * screen.x * 0.5 / z)) / map.z;
	let worldY = (py - (position.y * screen.y * 0.5 / z)) / map.w;
	var out: VertexOut;
	out.position = vec4<f32>(position, 0.0, 1.0);
	out.screenTile = vec2<f32>(worldX, worldY);
	return out;
}

/** Two numbers in [0, 1) from a pixel and a frame (PCG3D, Jarzynski and Olano 2020). */
fn hash2(seed: vec3<u32>) -> vec2<f32> {
	var v = seed * 1664525u + 1013904223u;
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	v ^= v >> vec3<u32>(16u);
	v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
	return vec2<f32>(v.xy) / 4294967296.0;
}

@fragment
fn fs(input: VertexOut) -> @location(0) vec4<f32> {
	let map = uniforms.map;
	let atlas = uniforms.atlas;
	let sets = uniforms.sets;
	let atlasRect = uniforms.atlasRect;
	let policy = uniforms.policy;
	let params = uniforms.params;
	// Zoomed out, a screen pixel covers more of a tile than one texel, and sampling one point of it
	// beats against the pixel grid: moving traffic throbs as moiré. Then the point sampled moves
	// within the pixel's footprint in the map, by a different random amount each frame, so the
	// pixel shows the footprint's average over time instead. It grows with the footprint and is
	// off where a pixel is a texel or smaller.
	let footprint = 1.0 / (params.x * map.z);
	let texelsPerPixel = footprint * atlas.x;
	let ditherAmount = params.z * footprint * smoothstep(0.75, 1.5, texelsPerPixel);
	let seed = vec3<u32>(vec2<u32>(input.position.xy), u32(params.w));
	let screenTile = input.screenTile + (hash2(seed) - vec2<f32>(0.5, 0.5)) * ditherAmount;
	let tileCoord = floor(screenTile);
	// Past the map's edge is bare ground: one solid colour, the middle texel of tile 0 (dirt), so
	// the view may be centred on any point of the map at any zoom.
	let outside = tileCoord.x < 0.0 || tileCoord.y < 0.0 || tileCoord.x >= map.x || tileCoord.y >= map.y;
	let mapCoord = vec2<i32>(clamp(i32(tileCoord.y), 0, i32(map.y) - 1), clamp(i32(tileCoord.x), 0, i32(map.x) - 1));
	let cellValue = select(i32(textureLoad(mapTexture, mapCoord, 0).x), 0, outside);
	let mopValue = select(i32(textureLoad(mopTexture, mapCoord, 0).x), 0, outside);
	let tileSet = mopValue & 0xff;
	let tilesPerRow = i32(sets.x);
	let tilesPerSet = i32(sets.y);
	let rowsPerSet = i32(sets.z);
	let setsPerTexture = i32(sets.w);
	let tileCount = i32(policy.x);
	let wrapTiles = policy.y > 0.5;
	let rawTileValue = ((cellValue & 0x03ff) + i32(params.y) + (10 * tilesPerSet)) % tilesPerSet;
	let mapTileValue = select(clamp(rawTileValue, 0, tileCount - 1), rawTileValue % tileCount, wrapTiles);
	let tileValue = select(mapTileValue, 0, outside);
	let tileCol = tileValue % tilesPerRow;
	let tileRow = (tileValue / tilesPerRow) + ((tileSet % setsPerTexture) * rowsPerSet);
	let positionInTile = select(fract(screenTile), vec2<f32>(0.5, 0.5), outside);
	let tilePixel = atlasRect.xy + vec2<f32>(f32(tileCol), f32(tileRow)) * atlas.zw + positionInTile * atlas.xy;
	let tileUv = tilePixel / vec2<f32>(textureDimensions(tilesTexture));
	return textureSampleLevel(tilesTexture, tilesSampler, tileUv, 0.0);
}`
		});

		return this.device!.createRenderPipeline({
			layout: 'auto',
			vertex: { module: shader, entryPoint: 'vs' },
			fragment: { module: shader, entryPoint: 'fs', targets: [{ format: this.presentationFormat }] },
			primitive: { topology: 'triangle-list' }
		});
	}
}

function alignBytes(value: number, alignment: number): number {
	return Math.ceil(value / alignment) * alignment;
}

async function loadImageBitmap(url: string): Promise<ImageBitmap> {
	const image = await new Promise<HTMLImageElement>((resolve, reject) => {
		const element = new Image();
		// Asked for with CORS, so a page that mounts the game from another site can still read its pixels.
		element.crossOrigin = 'anonymous';
		element.onload = () => resolve(element);
		element.onerror = () => reject(new Error(`Failed to load tile texture: ${url}`));
		element.src = url;
	});
	return createImageBitmap(image);
}

export { TileRenderer, WebGPUTileRenderer };
