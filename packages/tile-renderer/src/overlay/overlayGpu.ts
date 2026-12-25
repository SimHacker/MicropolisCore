/// <reference types="@webgpu/types" />

/**
 * One kind of sprite for every layer over the map, drawn by WebGPU in the tile renderer's pass.
 *
 * A quad is a rectangle in device pixels that may be textured from a sheet (or solid), tinted,
 * dashed between two colours, faded, flipped, and turned about a pivot. SimCity's sprites, the
 * tool cursors, pointers, smoke and anything else are layers of quads, drawn in order; any
 * number of quads per layer, any number of layers. A quad that does not turn costs the same as
 * a plain rectangle.
 */

import type { Rgba } from './cursorGeometry';
import { warnSheetFailed } from '../diagnostics';

export interface Quad {
	/** Destination in device pixels, before turning. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** A sheet to sample, and the part of it (sheet pixels). Without one the quad is solid. */
	sheetUrl?: string;
	srcX?: number;
	srcY?: number;
	srcW?: number;
	srcH?: number;
	/** Solid colour, or the tint a sheet is multiplied by. Default white. */
	color?: Rgba;
	/** Second dash colour; with `dash` the quad alternates `color` and `color2`. */
	color2?: Rgba;
	/** Dash length in device pixels (0 or omitted: no dashes). */
	dash?: number;
	/** Dashes run along the quad's x (`'x'`) or y (`'y'`). */
	axis?: 'x' | 'y';
	/** Where dashes start, in device pixels along the axis, so a frame's dashes line up. */
	origin?: number;
	/** Added to the dash position, for marching dashes. */
	offset?: number;
	opacity?: number;
	/** Turn, in radians, clockwise on the screen, about the pivot. */
	rotation?: number;
	/** The point to turn about, in device pixels. Default: the quad's centre. */
	pivotX?: number;
	pivotY?: number;
	/** Mirror the sheet's frame. */
	flipX?: boolean;
	flipY?: boolean;
}

/** A sprite from a sheet: a quad with a sheet. */
export type SpriteDraw = Quad & { sheetUrl: string };

/** A named layer of quads. Layers draw in the order given. */
export interface QuadLayer {
	name: string;
	quads: Quad[];
}

const FLOATS_PER_QUAD = 24;
const WHITE: Rgba = [1, 1, 1, 1];
const SOLID = '';

const SHADER = /* wgsl */ `
struct Screen { size: vec4<f32> };
@group(0) @binding(0) var<uniform> screen: Screen;
@group(0) @binding(1) var sheet: texture_2d<f32>;
@group(0) @binding(2) var sheetSampler: sampler;

struct QuadIn {
	@location(0) dest: vec4<f32>,   // x, y, w, h (device pixels)
	@location(1) src: vec4<f32>,    // x, y, w, h (sheet pixels; negative w or h flips)
	@location(2) color: vec4<f32>,
	@location(3) color2: vec4<f32>,
	@location(4) dash: vec4<f32>,   // length, axis (0 x, 1 y), origin, offset
	@location(5) xform: vec4<f32>,  // opacity, rotation, pivot x, pivot y
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) uv: vec2<f32>,
	@location(1) local: vec2<f32>,
	@location(2) color: vec4<f32>,
	@location(3) color2: vec4<f32>,
	@location(4) dash: vec4<f32>,
	@location(5) opacity: f32,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, q: QuadIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let c = corners[v];
	let local = q.dest.xy + c * q.dest.zw;
	let d = local - q.xform.zw;
	let cs = cos(q.xform.y);
	let sn = sin(q.xform.y);
	let p = q.xform.zw + vec2<f32>(d.x * cs - d.y * sn, d.x * sn + d.y * cs);
	var out: VOut;
	out.position = vec4<f32>(p.x / screen.size.x * 2.0 - 1.0, 1.0 - p.y / screen.size.y * 2.0, 0.0, 1.0);
	out.uv = (q.src.xy + c * q.src.zw) / vec2<f32>(textureDimensions(sheet));
	out.local = local;
	out.color = q.color;
	out.color2 = q.color2;
	out.dash = q.dash;
	out.opacity = q.xform.x;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	var c = i.color;
	if (i.dash.x > 0.0) {
		let along = select(i.local.x, i.local.y, i.dash.y > 0.5);
		let k = floor((along - i.dash.z + i.dash.w) / i.dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.color2; }
	}
	let t = textureSampleLevel(sheet, sheetSampler, i.uv, 0.0) * c;
	let a = t.a * i.opacity;
	return vec4<f32>(t.rgb * a, a);
}`;

type Sheet = { bindGroup: GPUBindGroup; width: number; height: number } | 'loading' | 'failed';

export class OverlayGpu {
	private readonly screenBuffer: GPUBuffer;
	private readonly pipeline: GPURenderPipeline;
	private readonly sampler: GPUSampler;
	private readonly sheets = new Map<string, Sheet>();
	/** One instance buffer per draw in a frame: each draw's data must survive until the pass runs. */
	private buffers: Array<GPUBuffer | null> = [];
	/** Called when a sheet finishes loading, so the frame can be drawn again. */
	onSheetLoaded: (() => void) | null = null;

	constructor(
		private readonly device: GPUDevice,
		format: GPUTextureFormat,
	) {
		this.screenBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
		this.sampler = device.createSampler({ magFilter: 'nearest', minFilter: 'nearest' });
		const module = device.createShaderModule({ code: SHADER });
		// The layout is written out: the vertex stage reads the sheet's size and the fragment stage
		// samples it, and Firefox's WebGPU will not derive one layout from those two uses.
		const both = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
		const bindGroupLayout = device.createBindGroupLayout({
			entries: [
				{ binding: 0, visibility: both, buffer: { type: 'uniform' } },
				{ binding: 1, visibility: both, texture: { sampleType: 'float' } },
				{ binding: 2, visibility: GPUShaderStage.FRAGMENT, sampler: { type: 'filtering' } },
			],
		});
		this.pipeline = device.createRenderPipeline({
			layout: device.createPipelineLayout({ bindGroupLayouts: [bindGroupLayout] }),
			vertex: {
				module,
				entryPoint: 'vs',
				buffers: [
					{
						arrayStride: FLOATS_PER_QUAD * 4,
						stepMode: 'instance',
						attributes: [0, 1, 2, 3, 4, 5].map((i) => ({
							shaderLocation: i,
							offset: i * 16,
							format: 'float32x4' as GPUVertexFormat,
						})),
					},
				],
			},
			fragment: {
				module,
				entryPoint: 'fs',
				targets: [
					{
						format,
						blend: {
							color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
							alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
						},
					},
				],
			},
			primitive: { topology: 'triangle-list' },
		});
		// Solid quads sample one white texel.
		this.upload(SOLID, 1, 1, new Uint8Array([255, 255, 255, 255]));
	}

	/** Draw the layers, in order, into `pass`. Each call in one frame needs its own `slot`. */
	encode(pass: GPURenderPassEncoder, width: number, height: number, layers: QuadLayer[], slot = 0): void {
		const quads = layers.flatMap((l) => l.quads);
		if (!quads.length) return;
		this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([width, height, 0, 0]));

		// Runs of quads on one sheet draw together; order is kept.
		const data = new Float32Array(quads.length * FLOATS_PER_QUAD);
		const runs: Array<{ bindGroup: GPUBindGroup; first: number; count: number }> = [];
		let n = 0;
		for (const q of quads) {
			const key = q.sheetUrl ?? SOLID;
			const sheet = this.sheet(key);
			if (typeof sheet === 'string') continue;
			const textured = key !== SOLID;
			let sx = textured ? (q.srcX ?? 0) : 0;
			let sy = textured ? (q.srcY ?? 0) : 0;
			let sw = textured ? (q.srcW ?? sheet.width) : 1;
			let sh = textured ? (q.srcH ?? sheet.height) : 1;
			// A flip is the source rectangle run backwards.
			if (q.flipX) [sx, sw] = [sx + sw, -sw];
			if (q.flipY) [sy, sh] = [sy + sh, -sh];
			const color = q.color ?? WHITE;
			const o = n * FLOATS_PER_QUAD;
			data.set([q.x, q.y, q.w, q.h, sx, sy, sw, sh], o);
			data.set(color, o + 8);
			data.set(q.color2 ?? color, o + 12);
			data.set([q.dash ?? 0, q.axis === 'y' ? 1 : 0, q.origin ?? 0, q.offset ?? 0], o + 16);
			data.set([q.opacity ?? 1, q.rotation ?? 0, q.pivotX ?? q.x + q.w / 2, q.pivotY ?? q.y + q.h / 2], o + 20);
			const last = runs[runs.length - 1];
			if (last && last.bindGroup === sheet.bindGroup) last.count++;
			else runs.push({ bindGroup: sheet.bindGroup, first: n, count: 1 });
			n++;
		}
		if (!n) return;
		const bytes = n * FLOATS_PER_QUAD * 4;
		let buffer = this.buffers[slot] ?? null;
		if (!buffer || buffer.size < bytes) {
			buffer?.destroy();
			buffer = this.buffers[slot] = this.device.createBuffer({
				size: Math.max(1024, 2 ** Math.ceil(Math.log2(bytes))),
				usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
			});
		}
		this.device.queue.writeBuffer(buffer, 0, data, 0, n * FLOATS_PER_QUAD);
		pass.setPipeline(this.pipeline);
		pass.setVertexBuffer(0, buffer);
		for (const r of runs) {
			pass.setBindGroup(0, r.bindGroup);
			pass.draw(6, r.count, 0, r.first);
		}
	}

	private upload(key: string, width: number, height: number, rgba: Uint8Array<ArrayBuffer> | Uint8ClampedArray<ArrayBuffer>): void {
		const texture = this.device.createTexture({
			size: [width, height, 1],
			format: 'rgba8unorm',
			usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
		});
		this.device.queue.writeTexture({ texture }, rgba, { bytesPerRow: width * 4, rowsPerImage: height }, [width, height, 1]);
		const bindGroup = this.device.createBindGroup({
			layout: this.pipeline.getBindGroupLayout(0),
			entries: [
				{ binding: 0, resource: { buffer: this.screenBuffer } },
				{ binding: 1, resource: texture.createView() },
				{ binding: 2, resource: this.sampler },
			],
		});
		this.sheets.set(key, { bindGroup, width, height });
	}

	private sheet(url: string): Sheet {
		const known = this.sheets.get(url);
		if (known) return known;
		this.sheets.set(url, 'loading');
		void loadSheetPixels(url)
			.then(({ width, height, data }) => {
				this.upload(url, width, height, data);
				this.onSheetLoaded?.();
			})
			.catch((error) => {
				warnSheetFailed('WebGPUTileRenderer', url, error);
				this.sheets.set(url, 'failed');
			});
		return 'loading';
	}
}

/**
 * A sheet's pixels. SimCity's sheets have no alpha: their background is one colour (palette
 * index 0, black or dark blue), the colour of the corner pixel. A sheet with no transparent
 * pixel at all has that colour made transparent; a sheet with alpha is left as it is.
 */
export async function loadSheetPixels(url: string): Promise<{ width: number; height: number; data: Uint8ClampedArray<ArrayBuffer> }> {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`sprite sheet ${url}: ${response.status}`);
	const bitmap = await createImageBitmap(await response.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
	const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
	const ctx = canvas.getContext('2d')!;
	ctx.drawImage(bitmap, 0, 0);
	const image = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
	keyOutBackground(image.data);
	return { width: image.width, height: image.height, data: image.data };
}

/** Make the corner pixel's colour transparent, if the image has no transparency of its own. */
export function keyOutBackground(rgba: Uint8ClampedArray | Uint8Array): void {
	for (let i = 3; i < rgba.length; i += 4) if (rgba[i] < 255) return;
	const [r, g, b] = [rgba[0], rgba[1], rgba[2]];
	for (let i = 0; i < rgba.length; i += 4) {
		if (rgba[i] === r && rgba[i + 1] === g && rgba[i + 2] === b) rgba[i + 3] = 0;
	}
}
