/// <reference types="@webgpu/types" />

import { TileRenderer, type ResolvedTileLayerSpec, type TileLayerSource } from './TileRenderer';
import { OverlayGpu, type Quad, type QuadLayer } from './overlay/overlayGpu';
import { FrameGpu, type FrameDraw } from './overlay/frameGpu';
import {
	CURSOR_PALETTES,
	DEFAULT_CURSOR_SCALE_STEPS,
	cursorFrameColors,
	cursorLineWidth,
	pointerRects,
	tileEdgeToPixel,
	type CursorScaleSteps,
	type OverlayRect,
	type Pointer,
	type TileCursor,
	type TileCursorStyle,
} from './overlay/cursorGeometry';

/**
 * What the layers over the tiles draw, bottom first: sprites, any extra layers (chalk, ghosts of
 * plans), tool cursors, pointers. Every layer is the same kind of quad (overlayGpu.ts). Set any
 * part and render again.
 */
export interface MapOverlays {
	/** SimCity's sprites, and solid quads such as smoke. */
	sprites: Quad[];
	/** More layers of quads, between the sprites and the tool cursors. */
	extra: QuadLayer[];
	tileCursors: TileCursor[];
	pointers: Pointer[];
	/** Device pixels per cursor line: `'auto'` follows the tile size by `cursorSteps`. */
	cursorScale: 'auto' | number;
	cursorSteps: CursorScaleSteps;
	cursorStyle: Omit<TileCursorStyle, 'unit'>;
	/** `x11`, `news`, or a palette registered in CURSOR_PALETTES. */
	palette: string;
	/** Device pixels per pointer art pixel: `'auto'` is the device pixel ratio, rounded. */
	pointerScale: 'auto' | number;
	/** Each layer can be switched off. */
	show: { sprites: boolean; tileCursors: boolean; pointers: boolean };
}

export function defaultMapOverlays(): MapOverlays {
	return {
		sprites: [],
		extra: [],
		tileCursors: [],
		pointers: [],
		cursorScale: 'auto',
		cursorSteps: DEFAULT_CURSOR_SCALE_STEPS,
		cursorStyle: {},
		palette: 'x11',
		pointerScale: 'auto',
		show: { sprites: true, tileCursors: true, pointers: true },
	};
}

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
	/** The first WebGPU error this device reported, or null while all is well. */
	failure: string | null = null;
	/** Called once, on the first WebGPU error, so the page can stop relying on the GPU's layers. */
	onFailure: ((message: string) => void) | null = null;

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
		this.device.addEventListener('uncapturederror', (event) => {
			if (this.failure !== null) return;
			this.failure = (event as GPUUncapturedErrorEvent).error.message || 'WebGPU error';
			this.onFailure?.(this.failure);
		});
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
	}

	render(): void {
		if (!this.canvas || !this.context || !this.device || !this.pipeline || !this.uniformBuffer || !this.mapTexture || !this.mopTexture) {
			throw new Error('WebGPUTileRenderer is not initialized.');
		}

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
		if (o.show.tileCursors) this.frameGpu?.encode(pass, W, H, seconds, this.tileCursorLayer(seconds));
		this.overlayGpu?.encode(pass, W, H, [{ name: 'pointers', quads: o.show.pointers ? this.pointerLayer() : [] }], 1);
		pass.end();
		this.device.queue.submit([encoder.finish()]);
	}

	/** Device pixels per cursor line now. */
	cursorUnit(): number {
		const o = this.overlays;
		if (o.cursorScale !== 'auto') return Math.max(1, Math.round(o.cursorScale));
		return cursorLineWidth(this.devicePixelsPerTile(), o.cursorSteps);
	}

	/** True while something is animated (crawling ants): draw again on the next frame. */
	animating(): boolean {
		return this.overlays.show.tileCursors && this.overlays.tileCursors.some((c) => Boolean(c.march) || Boolean(c.throb));
	}

	/** Seconds per throb: the frame swells outward and back while a tool draws. */
	throbPeriod = 0.6;

	private tileCursorLayer(seconds: number): FrameDraw[] {
		const o = this.overlays;
		const palette = CURSOR_PALETTES[o.palette] ?? CURSOR_PALETTES.x11;
		const u = this.cursorUnit();
		const st = o.cursorStyle;
		const swell = 0.5 - 0.5 * Math.cos((2 * Math.PI * seconds) / this.throbPeriod);
		return o.tileCursors.map((c) => {
			const [l, t] = this.worldTileToDevice(c.tileX, c.tileY);
			const [r, b] = this.worldTileToDevice(c.tileX + c.tilesW, c.tileY + c.tilesH);
			// Throbbing widens the line unit; the bands lie outside the box, so its inside stays put.
			const unit = u + Math.round((c.throb ?? 0) * u * swell);
			const colors = cursorFrameColors(c, palette, st.look ?? 'bevel');
			return {
				l: tileEdgeToPixel(l),
				t: tileEdgeToPixel(t),
				r: tileEdgeToPixel(r),
				b: tileEdgeToPixel(b),
				inner: (st.inner ?? 1) * unit,
				code: (st.color ?? 1) * unit,
				outer: (st.outer ?? 1) * unit,
				dash: colors.dashed ? (st.dash ?? 4) * u : 0,
				march: (c.march ?? 0) * u,
				...colors,
			};
		});
	}

	private pointerLayer(): OverlayRect[] {
		const o = this.overlays;
		const scale = o.pointerScale === 'auto' ? Math.max(1, Math.round(this.backingStoreScale())) : o.pointerScale;
		return o.pointers.flatMap((p) => pointerRects(p, scale));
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
