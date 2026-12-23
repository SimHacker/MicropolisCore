/// <reference types="@webgpu/types" />

/**
 * WebGPU layers drawn over the tiles, in the tile renderer's render pass: rectangles (tool
 * cursors, pointers, anything made of crisp boxes) and sprites (textured quads from sheets).
 * Everything is in device pixels, so lines land on whole pixels at any zoom.
 */

import type { OverlayRect } from './cursorGeometry';

const FLOATS_PER_RECT = 20;

const RECT_SHADER = /* wgsl */ `
struct Screen { size: vec4<f32> };
@group(0) @binding(0) var<uniform> screen: Screen;

struct RectIn {
	@location(0) box: vec4<f32>,      // x, y, w, h (device pixels)
	@location(1) color: vec4<f32>,
	@location(2) color2: vec4<f32>,
	@location(3) dash: vec4<f32>,     // length, axis (0 x, 1 y), origin, offset
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) color: vec4<f32>,
	@location(1) color2: vec4<f32>,
	@location(2) dash: vec4<f32>,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, r: RectIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let p = r.box.xy + corners[v] * r.box.zw;
	var out: VOut;
	out.position = vec4<f32>(p.x / screen.size.x * 2.0 - 1.0, 1.0 - p.y / screen.size.y * 2.0, 0.0, 1.0);
	out.color = r.color;
	out.color2 = r.color2;
	out.dash = r.dash;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	var c = i.color;
	if (i.dash.x > 0.0) {
		let along = select(i.position.x, i.position.y, i.dash.y > 0.5);
		let k = floor((along - i.dash.z + i.dash.w) / i.dash.x);
		if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.color2; }
	}
	return vec4<f32>(c.rgb * c.a, c.a);
}`;

const SPRITE_SHADER = /* wgsl */ `
struct Screen { size: vec4<f32> };
@group(0) @binding(0) var<uniform> screen: Screen;
@group(0) @binding(1) var sheet: texture_2d<f32>;
@group(0) @binding(2) var sheetSampler: sampler;

struct SpriteIn {
	@location(0) dest: vec4<f32>,   // x, y, w, h (device pixels)
	@location(1) src: vec4<f32>,    // x, y, w, h (sheet pixels)
	@location(2) params: vec4<f32>, // opacity
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) uv: vec2<f32>,
	@location(1) opacity: f32,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, s: SpriteIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let c = corners[v];
	let p = s.dest.xy + c * s.dest.zw;
	let size = vec2<f32>(textureDimensions(sheet));
	var out: VOut;
	out.position = vec4<f32>(p.x / screen.size.x * 2.0 - 1.0, 1.0 - p.y / screen.size.y * 2.0, 0.0, 1.0);
	out.uv = (s.src.xy + c * s.src.zw) / size;
	out.opacity = s.params.x;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	let t = textureSample(sheet, sheetSampler, i.uv);
	let a = t.a * i.opacity;
	return vec4<f32>(t.rgb * a, a);
}`;

const PREMULTIPLIED_BLEND: GPUBlendState = {
	color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
	alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
};

/** A sprite to draw: where on the screen, which part of which sheet. */
export interface SpriteDraw {
	sheetUrl: string;
	/** Destination in device pixels. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Source rectangle in the sheet's pixels. */
	srcX: number;
	srcY: number;
	srcW: number;
	srcH: number;
	opacity?: number;
}

type Sheet = { texture: GPUTexture; bindGroup: GPUBindGroup } | 'loading' | 'failed';

export class OverlayGpu {
	private readonly screenBuffer: GPUBuffer;
	private readonly rectPipeline: GPURenderPipeline;
	private readonly spritePipeline: GPURenderPipeline;
	private readonly rectBindGroup: GPUBindGroup;
	private readonly sampler: GPUSampler;
	private readonly sheets = new Map<string, Sheet>();
	private rectBuffer: GPUBuffer | null = null;
	private spriteBuffer: GPUBuffer | null = null;
	/** Asked for when a sheet finishes loading, so the frame can be drawn again. */
	onSheetLoaded: (() => void) | null = null;

	constructor(
		private readonly device: GPUDevice,
		format: GPUTextureFormat,
	) {
		this.screenBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
		this.sampler = device.createSampler({ magFilter: 'nearest', minFilter: 'nearest' });

		const rectModule = device.createShaderModule({ code: RECT_SHADER });
		this.rectPipeline = device.createRenderPipeline({
			layout: 'auto',
			vertex: {
				module: rectModule,
				entryPoint: 'vs',
				buffers: [
					{
						arrayStride: FLOATS_PER_RECT * 4,
						stepMode: 'instance',
						attributes: [0, 1, 2, 3].map((i) => ({
							shaderLocation: i,
							offset: i * 16,
							format: 'float32x4' as GPUVertexFormat,
						})),
					},
				],
			},
			fragment: { module: rectModule, entryPoint: 'fs', targets: [{ format, blend: PREMULTIPLIED_BLEND }] },
			primitive: { topology: 'triangle-list' },
		});
		this.rectBindGroup = device.createBindGroup({
			layout: this.rectPipeline.getBindGroupLayout(0),
			entries: [{ binding: 0, resource: { buffer: this.screenBuffer } }],
		});

		const spriteModule = device.createShaderModule({ code: SPRITE_SHADER });
		this.spritePipeline = device.createRenderPipeline({
			layout: 'auto',
			vertex: {
				module: spriteModule,
				entryPoint: 'vs',
				buffers: [
					{
						arrayStride: 12 * 4,
						stepMode: 'instance',
						attributes: [0, 1, 2].map((i) => ({
							shaderLocation: i,
							offset: i * 16,
							format: 'float32x4' as GPUVertexFormat,
						})),
					},
				],
			},
			fragment: { module: spriteModule, entryPoint: 'fs', targets: [{ format, blend: PREMULTIPLIED_BLEND }] },
			primitive: { topology: 'triangle-list' },
		});
	}

	/** Draw sprites, then each group of rectangles in order, into `pass`. */
	encode(pass: GPURenderPassEncoder, width: number, height: number, sprites: SpriteDraw[], rectLayers: OverlayRect[][]): void {
		this.device.queue.writeBuffer(this.screenBuffer, 0, new Float32Array([width, height, 0, 0]));
		this.encodeSprites(pass, sprites);
		const rects = rectLayers.flat();
		if (rects.length) this.encodeRects(pass, rects);
	}

	private ensureBuffer(current: GPUBuffer | null, bytes: number): GPUBuffer {
		if (current && current.size >= bytes) return current;
		current?.destroy();
		return this.device.createBuffer({
			size: Math.max(256, 2 ** Math.ceil(Math.log2(bytes))),
			usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
		});
	}

	private encodeRects(pass: GPURenderPassEncoder, rects: OverlayRect[]): void {
		const data = new Float32Array(rects.length * FLOATS_PER_RECT);
		rects.forEach((r, i) => {
			const o = i * FLOATS_PER_RECT;
			data.set([r.x, r.y, r.w, r.h], o);
			data.set(r.color, o + 4);
			data.set(r.color2 ?? r.color, o + 8);
			data.set([r.dash ?? 0, r.axis === 'y' ? 1 : 0, r.origin ?? 0, r.offset ?? 0], o + 12);
		});
		this.rectBuffer = this.ensureBuffer(this.rectBuffer, data.byteLength);
		this.device.queue.writeBuffer(this.rectBuffer, 0, data);
		pass.setPipeline(this.rectPipeline);
		pass.setBindGroup(0, this.rectBindGroup);
		pass.setVertexBuffer(0, this.rectBuffer);
		pass.draw(6, rects.length);
	}

	private encodeSprites(pass: GPURenderPassEncoder, sprites: SpriteDraw[]): void {
		if (!sprites.length) return;
		// Group by sheet, keeping the order of first appearance.
		const groups = new Map<string, SpriteDraw[]>();
		for (const s of sprites) {
			const sheet = this.sheet(s.sheetUrl);
			if (typeof sheet === 'string') continue;
			let g = groups.get(s.sheetUrl);
			if (!g) groups.set(s.sheetUrl, (g = []));
			g.push(s);
		}
		const total = [...groups.values()].reduce((n, g) => n + g.length, 0);
		if (!total) return;
		const data = new Float32Array(total * 12);
		let i = 0;
		const ranges: Array<[string, number, number]> = [];
		for (const [url, g] of groups) {
			ranges.push([url, i, g.length]);
			for (const s of g) {
				data.set([s.x, s.y, s.w, s.h, s.srcX, s.srcY, s.srcW, s.srcH, s.opacity ?? 1, 0, 0, 0], i * 12);
				i++;
			}
		}
		this.spriteBuffer = this.ensureBuffer(this.spriteBuffer, data.byteLength);
		this.device.queue.writeBuffer(this.spriteBuffer, 0, data);
		pass.setPipeline(this.spritePipeline);
		pass.setVertexBuffer(0, this.spriteBuffer);
		for (const [url, first, count] of ranges) {
			const sheet = this.sheets.get(url);
			if (!sheet || typeof sheet === 'string') continue;
			pass.setBindGroup(0, sheet.bindGroup);
			pass.draw(6, count, 0, first);
		}
	}

	private sheet(url: string): Sheet {
		const known = this.sheets.get(url);
		if (known) return known;
		this.sheets.set(url, 'loading');
		void loadBitmap(url)
			.then((bitmap) => {
				const texture = this.device.createTexture({
					size: [bitmap.width, bitmap.height, 1],
					format: 'rgba8unorm',
					usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
				});
				this.device.queue.copyExternalImageToTexture({ source: bitmap }, { texture }, [bitmap.width, bitmap.height, 1]);
				const bindGroup = this.device.createBindGroup({
					layout: this.spritePipeline.getBindGroupLayout(0),
					entries: [
						{ binding: 0, resource: { buffer: this.screenBuffer } },
						{ binding: 1, resource: texture.createView() },
						{ binding: 2, resource: this.sampler },
					],
				});
				this.sheets.set(url, { texture, bindGroup });
				this.onSheetLoaded?.();
			})
			.catch(() => this.sheets.set(url, 'failed'));
		return 'loading';
	}
}

async function loadBitmap(url: string): Promise<ImageBitmap> {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`sprite sheet ${url}: ${response.status}`);
	return createImageBitmap(await response.blob(), { premultiplyAlpha: 'none' });
}
