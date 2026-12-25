/**
 * The overlay layers drawn with a 2D canvas, for browsers without WebGPU. It paints what
 * overlayGpu.ts and frameGpu.ts paint, from the same quads and frames, by the same rules: the
 * frame's pixels are decided as frameGpu's shader decides them (distance outside the box, top
 * and bottom owning the corners, dashes counted clockwise from the top-left), so a tool cursor
 * looks the same in every browser.
 */

import type { Rgba } from './cursorGeometry';
import type { FrameDraw } from './frameGpu';
import { loadSheetPixels, type Quad } from './overlayGpu';
import { warnSheetFailed } from '../diagnostics';

type Sheet = HTMLCanvasElement | 'loading' | 'failed';

function css(c: Rgba): string {
	return `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${c[3]})`;
}

function isWhite(c: Rgba | undefined): boolean {
	return !c || (c[0] >= 1 && c[1] >= 1 && c[2] >= 1);
}

export class OverlayCanvas {
	private readonly sheets = new Map<string, Sheet>();
	/** Scratch canvas for tinting a sheet's frame. */
	private scratch: HTMLCanvasElement | null = null;
	/** Called when a sheet finishes loading, so the frame can be drawn again. */
	onSheetLoaded: (() => void) | null = null;

	/** Draw quads in order: solid, dashed, or from a sheet; tinted, faded, flipped, turned. */
	drawQuads(ctx: CanvasRenderingContext2D, quads: readonly Quad[]): void {
		for (const q of quads) {
			const opacity = q.opacity ?? 1;
			if (opacity <= 0) continue;
			ctx.save();
			const rotation = q.rotation ?? 0;
			if (rotation) {
				const px = q.pivotX ?? q.x + q.w / 2;
				const py = q.pivotY ?? q.y + q.h / 2;
				ctx.translate(px, py);
				ctx.rotate(rotation);
				ctx.translate(-px, -py);
			}
			ctx.globalAlpha = opacity;
			if (q.sheetUrl) this.drawSheetQuad(ctx, q);
			else if (q.dash && q.color2) this.drawDashedQuad(ctx, q);
			else {
				ctx.fillStyle = css(q.color ?? [1, 1, 1, 1]);
				ctx.fillRect(q.x, q.y, q.w, q.h);
			}
			ctx.restore();
		}
	}

	/** Draw frames as frameGpu's shader does, `seconds` moving the crawling dashes. */
	drawFrames(ctx: CanvasRenderingContext2D, frames: readonly FrameDraw[], seconds: number): void {
		for (const f of frames) drawFrame(ctx, f, seconds);
	}

	private drawSheetQuad(ctx: CanvasRenderingContext2D, q: Quad): void {
		const sheet = this.sheet(q.sheetUrl!);
		if (typeof sheet === 'string') return;
		const sx = q.srcX ?? 0;
		const sy = q.srcY ?? 0;
		const sw = q.srcW ?? sheet.width;
		const sh = q.srcH ?? sheet.height;
		let source: CanvasImageSource = sheet;
		let ox = sx, oy = sy;
		const color = q.color;
		if (!isWhite(color)) {
			// A tint multiplies the frame's colours, keeping its own transparency.
			const s = (this.scratch ??= document.createElement('canvas'));
			if (s.width < sw || s.height < sh) {
				s.width = Math.max(s.width, sw);
				s.height = Math.max(s.height, sh);
			}
			const c = s.getContext('2d')!;
			c.globalCompositeOperation = 'copy';
			c.drawImage(sheet, sx, sy, sw, sh, 0, 0, sw, sh);
			c.globalCompositeOperation = 'multiply';
			c.fillStyle = css([color![0], color![1], color![2], 1]);
			c.fillRect(0, 0, sw, sh);
			c.globalCompositeOperation = 'destination-in';
			c.drawImage(sheet, sx, sy, sw, sh, 0, 0, sw, sh);
			c.globalCompositeOperation = 'source-over';
			source = s;
			ox = 0;
			oy = 0;
		}
		if (color && color[3] < 1) ctx.globalAlpha *= color[3];
		ctx.imageSmoothingEnabled = false;
		ctx.translate(q.x + (q.flipX ? q.w : 0), q.y + (q.flipY ? q.h : 0));
		ctx.scale(q.flipX ? -1 : 1, q.flipY ? -1 : 1);
		ctx.drawImage(source, ox, oy, sw, sh, 0, 0, q.w, q.h);
	}

	/** Dashes along x or y, as overlayGpu's shader counts them: from `origin`, moved by `offset`. */
	private drawDashedQuad(ctx: CanvasRenderingContext2D, q: Quad): void {
		const along = q.axis === 'y';
		const start = along ? q.y : q.x;
		const length = along ? q.h : q.w;
		const dash = q.dash!;
		const origin = q.origin ?? 0;
		const offset = q.offset ?? 0;
		const colorOf = (i: number) => {
			const k = Math.floor((start + i + 0.5 - origin + offset) / dash);
			return k - 2 * Math.floor(k / 2) > 0.5 ? q.color2! : (q.color ?? [1, 1, 1, 1]);
		};
		runs(Math.ceil(length), colorOf, (i, n, c) => {
			ctx.fillStyle = css(c);
			if (along) ctx.fillRect(q.x, q.y + i, q.w, n);
			else ctx.fillRect(q.x + i, q.y, n, q.h);
		});
	}

	private sheet(url: string): Sheet {
		const known = this.sheets.get(url);
		if (known) return known;
		this.sheets.set(url, 'loading');
		void loadSheetPixels(url)
			.then(({ width, height, data }) => {
				const canvas = document.createElement('canvas');
				canvas.width = width;
				canvas.height = height;
				canvas.getContext('2d')!.putImageData(new ImageData(data, width, height), 0, 0);
				this.sheets.set(url, canvas);
				this.onSheetLoaded?.();
			})
			.catch((error) => {
				warnSheetFailed('CanvasTileRenderer', url, error);
				this.sheets.set(url, 'failed');
			});
		return 'loading';
	}
}

/** Call `fill(start, count, colour)` for each run of one colour among `n` positions. */
function runs(n: number, colorOf: (i: number) => Rgba, fill: (i: number, count: number, c: Rgba) => void): void {
	let i = 0;
	while (i < n) {
		const c = colorOf(i);
		let k = i + 1;
		while (k < n && colorOf(k) === c) k++;
		fill(i, k - i, c);
		i = k;
	}
}

/**
 * One frame, pixel for pixel as frameGpu's fragment shader: each pixel outside the box takes its
 * band from its distance outside it; top and bottom rows own the corners; the inner and outer
 * bands take their top-left or bottom-right colour by side; the code band dashes clockwise.
 */
function drawFrame(ctx: CanvasRenderingContext2D, f: FrameDraw, seconds: number): void {
	const { l, t, r, b } = f;
	const wi = f.inner, wc = f.code, wo = f.outer;
	const w = wi + wc + wo;
	if (w <= 0) return;
	const o = wi + wc;
	const L = l - o, T = t - o, R = r + o, B = b + o;
	const W = R - L, H = B - T;
	const crawl = (f.march ?? 0) * seconds;

	const colorAt = (x: number, y: number): Rgba | null => {
		const px = x + 0.5, py = y + 0.5;
		const d = Math.floor(Math.max(l - px, px - r, t - py, py - b));
		if (d < 0 || d >= w) return null;
		const top = py < t;
		const bottom = py > b;
		const left = !top && !bottom && px < l;
		const topLeft = top || left;
		if (d < wi) return topLeft ? f.innerTL : f.innerBR;
		if (d < o) {
			if (f.dash <= 0) return f.code1;
			let s: number;
			if (top) s = px - L;
			else if (!left && !bottom) s = W + (py - T);
			else if (bottom) s = W + H + (R - px);
			else s = 2 * W + H + (B - py);
			const k = Math.floor((s - crawl) / f.dash);
			return k - 2 * Math.floor(k / 2) > 0.5 ? f.code2 : f.code1;
		}
		return topLeft ? f.outerTL : f.outerBR;
	};

	const fillRun = (x: number, y: number, n: number, c: Rgba | null, vertical: boolean) => {
		if (!c || c[3] <= 0) return;
		ctx.fillStyle = css(c);
		if (vertical) ctx.fillRect(x, y, 1, n);
		else ctx.fillRect(x, y, n, 1);
	};

	// The rows above and below the box, whole width, in horizontal runs.
	const rowRuns = (y: number) => {
		const x0 = l - w;
		let i = 0;
		const n = r - l + 2 * w;
		while (i < n) {
			const c = colorAt(x0 + i, y);
			let k = i + 1;
			while (k < n && colorAt(x0 + k, y) === c) k++;
			fillRun(x0 + i, y, k - i, c, false);
			i = k;
		}
	};
	for (let y = t - w; y < t; y++) rowRuns(y);
	for (let y = b; y < b + w; y++) rowRuns(y);

	// The columns beside the box, between those rows, in vertical runs.
	const columnRuns = (x: number) => {
		let i = 0;
		const n = b - t;
		while (i < n) {
			const c = colorAt(x, t + i);
			let k = i + 1;
			while (k < n && colorAt(x, t + k) === c) k++;
			fillRun(x, t + i, k - i, c, true);
			i = k;
		}
	};
	for (let x = l - w; x < l; x++) columnRuns(x);
	for (let x = r; x < r + w; x++) columnRuns(x);
}
