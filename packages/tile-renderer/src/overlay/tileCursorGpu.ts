/// <reference types="@webgpu/types" />

/**
 * The tool cursor's own renderer. One instance per cursor; the fragment shader decides each
 * pixel from its distance outside the framed tiles, so the frame is exact at any size and every
 * part of it is a parameter: the three line widths, the bevel, the tool's two colours and their
 * dashes, crawling ants that run round the whole frame, and how it looks when the tool cannot act
 * there (tinted, desaturated, dimmed).
 *
 * Geometry matches tileCursorRects in cursorGeometry.ts: the frame lies entirely outside the box,
 * an inner line, the colour line, an outer line; top and bottom span the corners. Bevel as the
 * X11 version: inner dark and outer light on the top and left, the reverse on the bottom and right,
 * swapped while pressed.
 */

import type { Rgba } from './cursorGeometry';

/** One cursor to draw, in device pixels. */
export interface TileCursorDraw {
	/** The framed tiles' pixels: [l, r) × [t, b). */
	l: number;
	t: number;
	r: number;
	b: number;
	/** Line widths in device pixels. */
	inner: number;
	color: number;
	outer: number;
	/** Dash length in device pixels (0: solid colour line). */
	dash: number;
	fg: Rgba;
	bg: Rgba;
	light: Rgba;
	dark: Rgba;
	/** Replaces the outer line's colours, to show whose cursor it is. */
	playerColor?: Rgba;
	pressed?: boolean;
	flat?: boolean;
	/** Crawling ants: device pixels per second the dashes run clockwise round the frame. */
	march?: number;
	/** Mixed over the frame: rgb, and a as how much (0 to 1). Red for "can't build here". */
	tint?: Rgba;
	/** 0 to 1: towards grey. */
	desaturate?: number;
	/** 0 to 1: towards black. */
	dim?: number;
	opacity?: number;
}

const VEC4S = 10;
const FLOATS = VEC4S * 4;

const SHADER = /* wgsl */ `
struct Frame { size: vec4<f32> }; // width, height, time (seconds), unused
@group(0) @binding(0) var<uniform> frame: Frame;

struct CursorIn {
	@location(0) box: vec4<f32>,     // l, t, r, b
	@location(1) widths: vec4<f32>,  // inner, color, outer, dash
	@location(2) fg: vec4<f32>,
	@location(3) bg: vec4<f32>,
	@location(4) light: vec4<f32>,
	@location(5) dark: vec4<f32>,
	@location(6) outerTL: vec4<f32>, // outer line, top and left (player colour or bevel)
	@location(7) outerBR: vec4<f32>,
	@location(8) tint: vec4<f32>,
	@location(9) params: vec4<f32>,  // march (px/s), desaturate, dim, opacity
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) @interpolate(flat) box: vec4<f32>,
	@location(1) @interpolate(flat) widths: vec4<f32>,
	@location(2) @interpolate(flat) fg: vec4<f32>,
	@location(3) @interpolate(flat) bg: vec4<f32>,
	@location(4) @interpolate(flat) innerTL: vec4<f32>,
	@location(5) @interpolate(flat) innerBR: vec4<f32>,
	@location(6) @interpolate(flat) outerTL: vec4<f32>,
	@location(7) @interpolate(flat) outerBR: vec4<f32>,
	@location(8) @interpolate(flat) tint: vec4<f32>,
	@location(9) @interpolate(flat) params: vec4<f32>,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, c: CursorIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let w = c.widths.x + c.widths.y + c.widths.z;
	let lo = c.box.xy - vec2<f32>(w, w);
	let hi = c.box.zw + vec2<f32>(w, w);
	let p = mix(lo, hi, corners[v]);
	var out: VOut;
	out.position = vec4<f32>(p.x / frame.size.x * 2.0 - 1.0, 1.0 - p.y / frame.size.y * 2.0, 0.0, 1.0);
	out.box = c.box;
	out.widths = c.widths;
	out.fg = c.fg;
	out.bg = c.bg;
	out.innerTL = c.dark;   // the bevel: dark inside on the top and left
	out.innerBR = c.light;  // light inside on the bottom and right
	out.outerTL = c.outerTL;
	out.outerBR = c.outerBR;
	out.tint = c.tint;
	out.params = c.params;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	let p = i.position.xy;
	let l = i.box.x; let t = i.box.y; let r = i.box.z; let b = i.box.w;
	// Distance outside the box, in whole pixels (pixel centres sit at .5).
	let d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	if (d < 0.0) { discard; }
	let wi = i.widths.x; let wc = i.widths.y; let wo = i.widths.z;
	if (d >= wi + wc + wo) { discard; }
	// Which side: top and bottom own the corners.
	let top = p.y < t;
	let bottom = p.y > b;
	let left = !top && !bottom && p.x < l;
	let topLeft = top || left;

	var c: vec4<f32>;
	if (d < wi) {
		c = select(i.innerBR, i.innerTL, topLeft);
	} else if (d < wi + wc) {
		c = i.fg;
		let dash = i.widths.w;
		if (dash > 0.0) {
			// Position round the frame, clockwise from the top-left corner of the colour line,
			// so crawling ants run all the way round.
			let o = wi + wc;
			let L = l - o; let T = t - o; let R = r + o; let B = b + o;
			let W = R - L; let H = B - T;
			var s: f32;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			s = s - i.params.x * frame.size.z;
			let k = floor(s / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.bg; }
		}
	} else {
		c = select(i.outerBR, i.outerTL, topLeft);
	}

	// Moods: desaturate, tint, dim, fade.
	let grey = dot(c.rgb, vec3<f32>(0.299, 0.587, 0.114));
	var rgb = mix(c.rgb, vec3<f32>(grey), i.params.y);
	rgb = mix(rgb, i.tint.rgb, i.tint.a);
	rgb = rgb * (1.0 - i.params.z);
	let a = c.a * i.params.w;
	return vec4<f32>(rgb * a, a);
}`;

export class TileCursorGpu {
	private readonly frameBuffer: GPUBuffer;
	private readonly pipeline: GPURenderPipeline;
	private readonly bindGroup: GPUBindGroup;
	private buffer: GPUBuffer | null = null;

	constructor(
		private readonly device: GPUDevice,
		format: GPUTextureFormat,
	) {
		this.frameBuffer = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
		const module = device.createShaderModule({ code: SHADER });
		this.pipeline = device.createRenderPipeline({
			layout: 'auto',
			vertex: {
				module,
				entryPoint: 'vs',
				buffers: [
					{
						arrayStride: FLOATS * 4,
						stepMode: 'instance',
						attributes: Array.from({ length: VEC4S }, (_, i) => ({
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
		this.bindGroup = device.createBindGroup({
			layout: this.pipeline.getBindGroupLayout(0),
			entries: [{ binding: 0, resource: { buffer: this.frameBuffer } }],
		});
	}

	encode(pass: GPURenderPassEncoder, width: number, height: number, timeSeconds: number, cursors: TileCursorDraw[]): void {
		if (!cursors.length) return;
		this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([width, height, timeSeconds, 0]));
		const data = new Float32Array(cursors.length * FLOATS);
		cursors.forEach((c, n) => {
			let light = c.light;
			let dark = c.dark;
			if (c.pressed) [light, dark] = [dark, light];
			const outerTL = c.playerColor ?? light;
			const outerBR = c.playerColor ?? (c.flat ? light : dark);
			const innerBR = c.flat ? dark : light;
			const o = n * FLOATS;
			data.set([c.l, c.t, c.r, c.b], o);
			data.set([c.inner, c.color, c.outer, c.dash], o + 4);
			data.set(c.fg, o + 8);
			data.set(c.bg, o + 12);
			data.set(innerBR, o + 16);
			data.set(dark, o + 20);
			data.set(outerTL, o + 24);
			data.set(outerBR, o + 28);
			data.set(c.tint ?? [0, 0, 0, 0], o + 32);
			data.set([c.march ?? 0, c.desaturate ?? 0, c.dim ?? 0, c.opacity ?? 1], o + 36);
		});
		const bytes = data.byteLength;
		if (!this.buffer || this.buffer.size < bytes) {
			this.buffer?.destroy();
			this.buffer = this.device.createBuffer({
				size: Math.max(1024, 2 ** Math.ceil(Math.log2(bytes))),
				usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
			});
		}
		this.device.queue.writeBuffer(this.buffer, 0, data);
		pass.setPipeline(this.pipeline);
		pass.setBindGroup(0, this.bindGroup);
		pass.setVertexBuffer(0, this.buffer);
		pass.draw(6, cursors.length);
	}
}
