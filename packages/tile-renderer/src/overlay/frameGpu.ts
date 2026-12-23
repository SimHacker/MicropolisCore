/// <reference types="@webgpu/types" />

/**
 * A reusable, parameterized frame around a box: three bands outside it (inner, code, outer), each
 * side of the inner and outer bands in its own colour (top-left and bottom-right, for a bevel),
 * the code band solid or dashed between two colours, the dashes optionally crawling clockwise
 * round the whole frame. One instance per frame; the shader decides each pixel from its distance
 * outside the box, so the frame is exact at any size and the box's own pixels are never touched.
 *
 * The shader makes no decisions: colours, widths, dash and speed are all given. The tool cursor
 * decides them in TypeScript (cursorFrameColors); selections, plans, windows can use it too.
 */

import type { Rgba } from './cursorGeometry';

export interface FrameDraw {
	/** The framed box's pixels: [l, r) × [t, b). */
	l: number;
	t: number;
	r: number;
	b: number;
	/** Band widths in device pixels. */
	inner: number;
	code: number;
	outer: number;
	/** Dash length in device pixels (0: the code band is code1 only). */
	dash: number;
	/** Device pixels per second the dashes crawl clockwise. */
	march?: number;
	innerTL: Rgba;
	innerBR: Rgba;
	code1: Rgba;
	code2: Rgba;
	outerTL: Rgba;
	outerBR: Rgba;
}

const VEC4S = 9;
const FLOATS = VEC4S * 4;

const SHADER = /* wgsl */ `
struct Frame { size: vec4<f32> }; // width, height, time (seconds), unused
@group(0) @binding(0) var<uniform> frame: Frame;

struct FrameIn {
	@location(0) box: vec4<f32>,     // l, t, r, b
	@location(1) widths: vec4<f32>,  // inner, code, outer, dash
	@location(2) innerTL: vec4<f32>,
	@location(3) innerBR: vec4<f32>,
	@location(4) code1: vec4<f32>,
	@location(5) code2: vec4<f32>,
	@location(6) outerTL: vec4<f32>,
	@location(7) outerBR: vec4<f32>,
	@location(8) params: vec4<f32>,  // march (px/s)
};

struct VOut {
	@builtin(position) position: vec4<f32>,
	@location(0) @interpolate(flat) box: vec4<f32>,
	@location(1) @interpolate(flat) widths: vec4<f32>,
	@location(2) @interpolate(flat) innerTL: vec4<f32>,
	@location(3) @interpolate(flat) innerBR: vec4<f32>,
	@location(4) @interpolate(flat) code1: vec4<f32>,
	@location(5) @interpolate(flat) code2: vec4<f32>,
	@location(6) @interpolate(flat) outerTL: vec4<f32>,
	@location(7) @interpolate(flat) outerBR: vec4<f32>,
	@location(8) @interpolate(flat) params: vec4<f32>,
};

@vertex
fn vs(@builtin(vertex_index) v: u32, f: FrameIn) -> VOut {
	var corners = array<vec2<f32>, 6>(
		vec2<f32>(0.0, 0.0), vec2<f32>(1.0, 0.0), vec2<f32>(0.0, 1.0),
		vec2<f32>(1.0, 0.0), vec2<f32>(1.0, 1.0), vec2<f32>(0.0, 1.0)
	);
	let w = f.widths.x + f.widths.y + f.widths.z;
	let p = mix(f.box.xy - vec2<f32>(w, w), f.box.zw + vec2<f32>(w, w), corners[v]);
	var out: VOut;
	out.position = vec4<f32>(p.x / frame.size.x * 2.0 - 1.0, 1.0 - p.y / frame.size.y * 2.0, 0.0, 1.0);
	out.box = f.box;
	out.widths = f.widths;
	out.innerTL = f.innerTL;
	out.innerBR = f.innerBR;
	out.code1 = f.code1;
	out.code2 = f.code2;
	out.outerTL = f.outerTL;
	out.outerBR = f.outerBR;
	out.params = f.params;
	return out;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
	let p = i.position.xy;
	let l = i.box.x; let t = i.box.y; let r = i.box.z; let b = i.box.w;
	// Distance outside the box in whole pixels (pixel centres sit at .5).
	let d = floor(max(max(l - p.x, p.x - r), max(t - p.y, p.y - b)));
	let wi = i.widths.x; let wc = i.widths.y; let wo = i.widths.z;
	if (d < 0.0 || d >= wi + wc + wo) { discard; }
	// Top and bottom own the corners.
	let top = p.y < t;
	let bottom = p.y > b;
	let left = !top && !bottom && p.x < l;
	let topLeft = top || left;

	var c: vec4<f32>;
	if (d < wi) {
		c = select(i.innerBR, i.innerTL, topLeft);
	} else if (d < wi + wc) {
		c = i.code1;
		let dash = i.widths.w;
		if (dash > 0.0) {
			// Position clockwise round the code band from its top-left corner.
			let o = wi + wc;
			let L = l - o; let T = t - o; let R = r + o; let B = b + o;
			let W = R - L; let H = B - T;
			var s: f32;
			if (top) { s = p.x - L; }
			else if (!left && !bottom) { s = W + (p.y - T); }
			else if (bottom) { s = W + H + (R - p.x); }
			else { s = 2.0 * W + H + (B - p.y); }
			let k = floor((s - i.params.x * frame.size.z) / dash);
			if (k - 2.0 * floor(k / 2.0) > 0.5) { c = i.code2; }
		}
	} else {
		c = select(i.outerBR, i.outerTL, topLeft);
	}
	return vec4<f32>(c.rgb * c.a, c.a);
}`;

export class FrameGpu {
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

	encode(pass: GPURenderPassEncoder, width: number, height: number, timeSeconds: number, frames: FrameDraw[]): void {
		if (!frames.length) return;
		this.device.queue.writeBuffer(this.frameBuffer, 0, new Float32Array([width, height, timeSeconds, 0]));
		const data = new Float32Array(frames.length * FLOATS);
		frames.forEach((f, n) => {
			const o = n * FLOATS;
			data.set([f.l, f.t, f.r, f.b, f.inner, f.code, f.outer, f.dash], o);
			data.set(f.innerTL, o + 8);
			data.set(f.innerBR, o + 12);
			data.set(f.code1, o + 16);
			data.set(f.code2, o + 20);
			data.set(f.outerTL, o + 24);
			data.set(f.outerBR, o + 28);
			data.set([f.march ?? 0, 0, 0, 0], o + 32);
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
		pass.draw(6, frames.length);
	}
}
