/**
 * The layers over the map's tiles, and what each renderer draws for them. The WebGPU renderer
 * and the canvas renderer draw the same layers from the same numbers: sprites, extra layers,
 * tool cursors, pointers.
 */

import type { Quad, QuadLayer } from './overlayGpu';
import type { FrameDraw } from './frameGpu';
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
} from './cursorGeometry';

/**
 * What the layers over the tiles draw, bottom first: sprites, any extra layers (chalk, ghosts of
 * plans), tool cursors, pointers. Every layer but the tool cursors is quads (overlayGpu.ts); the
 * tool cursors are frames (frameGpu.ts). Set any part and render again.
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

/** What a renderer tells the overlay layers about where things are on its canvas. */
export interface OverlayPlacement {
	devicePixelsPerTile(): number;
	worldTileToDevice(tileX: number, tileY: number): [number, number];
	backingStoreScale(): number;
}

/** Seconds per throb: the frame swells outward and back while a tool draws. */
export const THROB_PERIOD = 0.6;

/** Device pixels per cursor line now. */
export function cursorUnit(o: MapOverlays, at: OverlayPlacement): number {
	if (o.cursorScale !== 'auto') return Math.max(1, Math.round(o.cursorScale));
	return cursorLineWidth(at.devicePixelsPerTile(), o.cursorSteps);
}

/** True while something is animated (crawling ants, a throb): draw again on the next frame. */
export function overlaysAnimating(o: MapOverlays): boolean {
	return o.show.tileCursors && o.tileCursors.some((c) => Boolean(c.march) || Boolean(c.throb));
}

/** The tool cursors as frames in device pixels, at `seconds` (for the throb). */
export function tileCursorFrames(o: MapOverlays, at: OverlayPlacement, seconds: number): FrameDraw[] {
	if (!o.show.tileCursors) return [];
	const palette = CURSOR_PALETTES[o.palette] ?? CURSOR_PALETTES.x11;
	const u = cursorUnit(o, at);
	const st = o.cursorStyle;
	const swell = 0.5 - 0.5 * Math.cos((2 * Math.PI * seconds) / THROB_PERIOD);
	return o.tileCursors.map((c) => {
		const [l, t] = at.worldTileToDevice(c.tileX, c.tileY);
		const [r, b] = at.worldTileToDevice(c.tileX + c.tilesW, c.tileY + c.tilesH);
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

/** The pointers as solid rectangles in device pixels. */
export function pointerLayerRects(o: MapOverlays, at: OverlayPlacement): OverlayRect[] {
	if (!o.show.pointers) return [];
	const scale = o.pointerScale === 'auto' ? Math.max(1, Math.round(at.backingStoreScale())) : o.pointerScale;
	return o.pointers.flatMap((p) => pointerRects(p, scale));
}
