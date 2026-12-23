/**
 * Tool cursors and pointers as rectangles in device pixels, for the WebGPU overlay layers.
 *
 * A tool cursor frames exactly the tiles a tool will act on, any number of rows and columns,
 * drawn entirely outside them so it covers none. Three lines at the cursor scale: an inner
 * line, the tool's colour line (solid, or dashed between the tool's two colours), an outer
 * line. Bevelled as in the X11 version (micropolis-activity/src/sim/w_editor.c, DrawCursor):
 * on the top and left the inner line is dark and the outer light, on the bottom and right the
 * reverse; pressing swaps them, so the frame sinks while the button is down.
 *
 * The cursor scale (device pixels per line) is independent of the tile scale: one pixel when
 * zoomed far out, two and three closer, fat up close.
 */

export type Rgba = readonly [number, number, number, number];

/** One rectangle in device pixels, solid in `color`, or dashed between `color` and `color2`. */
export interface OverlayRect {
	x: number;
	y: number;
	w: number;
	h: number;
	color: Rgba;
	/** Second dash colour. Omit for solid. */
	color2?: Rgba;
	/** Dash length in device pixels (0 or omitted: solid). */
	dash?: number;
	/** Dash measured along x (`'x'`) or y (`'y'`). */
	axis?: 'x' | 'y';
	/** Where dashes start, in device pixels along the axis, so a frame's dashes line up. */
	origin?: number;
	/** Added to the position along the axis, for marching dashes. */
	offset?: number;
}

function hex(h: string, a = 1): Rgba {
	const n = parseInt(h.slice(1), 16);
	return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, a];
}

/** The X11 version's sixteen colours (w_x.c), by the names in sim.h. */
export const X11_COLORS = {
	white: hex('#ffffff'),
	yellow: hex('#ffff00'),
	orange: hex('#ff7f00'),
	red: hex('#ff0000'),
	darkred: hex('#bf0000'),
	darkblue: hex('#0000e6'),
	lightblue: hex('#6666e6'),
	brown: hex('#cc4c4c'),
	lightgreen: hex('#00e600'),
	darkgreen: hex('#007f00'),
	olive: hex('#997f4c'),
	lightbrown: hex('#cc7f66'),
	lightgray: hex('#bfbfbf'),
	mediumgray: hex('#7f7f7f'),
	darkgray: hex('#3f3f3f'),
	black: hex('#000000'),
} as const satisfies Record<string, Rgba>;

export type X11ColorName = keyof typeof X11_COLORS;

/**
 * Teeth: a darker shade of the same hue for each colour a one-colour tool uses, so its dashes show
 * when it marches (other players' cursors, things that want attention) without turning it into a
 * two-colour code that means something else.
 */
export const TEETH_COLORS = {
	lightgreen: hex('#008a00'),
	lightblue: hex('#33338a'),
	yellow: hex('#a8a800'),
	orange: hex('#a35200'),
	lightbrown: hex('#80503f'),
	lightgray: hex('#7f7f7f'),
	darkgray: hex('#1c1c1c'),
} as const satisfies Partial<Record<X11ColorName, Rgba>>;

export type CursorColorName = X11ColorName | `teeth-${keyof typeof TEETH_COLORS}`;

/** A colour by name: one of the X11 sixteen, or `teeth-<name>`. */
export function cursorColor(name: CursorColorName): Rgba {
	if (name.startsWith('teeth-')) return TEETH_COLORS[name.slice(6) as keyof typeof TEETH_COLORS];
	return X11_COLORS[name as X11ColorName];
}

/** Tools that have cursors, by the names the web app uses, plus the Tk version's extras. */
export type CursorToolId =
	| 'res' | 'com' | 'ind' | 'fire' | 'query' | 'police' | 'wire' | 'bulldoze' | 'rail' | 'road'
	| 'chalk' | 'eraser' | 'stadium' | 'park' | 'seaport' | 'coal' | 'nuclear' | 'airport'
	| 'network';

/**
 * A tool's colours: the first for the colour line, the second alternating with it in dashes, and
 * for a one-colour tool (first and second the same) its teeth, alternating with it when it marches.
 */
export type ToolColors = readonly [CursorColorName, CursorColorName, CursorColorName?];

/** The bevel's two knives, black and white by default, in some other pair for a mood. */
export interface BevelColors {
	light: Rgba;
	dark: Rgba;
}

/** Moods change only the bevel, never the tool's colour line. */
export type CursorMood = 'blocked' | 'dim';

export interface CursorPalette extends BevelColors {
	id: string;
	tools: Record<CursorToolId, ToolColors>;
	/** The bevel in each mood: `blocked` is "don't draw me here". */
	moods: Record<CursorMood, BevelColors>;
}

/** Shared by the palettes: blood red and pastel pink say "not here"; dim greys say "not now". */
const MOODS: Record<CursorMood, BevelColors> = {
	blocked: { light: [1, 0.72, 0.78, 1], dark: [0.45, 0, 0.04, 1] },
	dim: { light: [0.62, 0.62, 0.62, 1], dark: [0.18, 0.18, 0.18, 1] },
};

/** The X11 / Tcl-Tk version's toolColors (w_tool.c): fg in the low byte, bg in the high. */
export const PALETTE_X11: CursorPalette = {
	id: 'x11',
	light: X11_COLORS.white,
	dark: X11_COLORS.black,
	moods: MOODS,
	tools: {
		res: ['lightgreen', 'lightgreen', 'teeth-lightgreen'],
		com: ['lightblue', 'lightblue', 'teeth-lightblue'],
		ind: ['yellow', 'yellow', 'teeth-yellow'],
		fire: ['lightgreen', 'red'],
		query: ['orange', 'orange', 'teeth-orange'],
		police: ['lightgreen', 'lightblue'],
		wire: ['darkgray', 'yellow'],
		bulldoze: ['lightbrown', 'lightbrown', 'teeth-lightbrown'],
		rail: ['darkgray', 'olive'],
		road: ['darkgray', 'white'],
		chalk: ['lightgray', 'lightgray', 'teeth-lightgray'],
		eraser: ['darkgray', 'darkgray', 'teeth-darkgray'],
		stadium: ['lightgray', 'lightgreen'],
		park: ['lightbrown', 'lightgreen'],
		seaport: ['lightgray', 'lightblue'],
		coal: ['lightgray', 'yellow'],
		nuclear: ['lightgray', 'yellow'],
		airport: ['lightgray', 'lightbrown'],
		network: ['lightgray', 'red'],
	},
};

/** The HyperLook version's colour codes, as listed in documentation/notes/legacy/outline.txt. */
export const PALETTE_NEWS: CursorPalette = {
	id: 'news',
	light: X11_COLORS.white,
	dark: X11_COLORS.black,
	moods: MOODS,
	tools: {
		query: ['lightgray', 'lightgray', 'teeth-lightgray'],
		bulldoze: ['brown', 'brown'],
		road: ['black', 'white'],
		wire: ['black', 'yellow'],
		rail: ['black', 'brown'],
		park: ['brown', 'lightgreen'],
		res: ['lightgreen', 'lightgreen', 'teeth-lightgreen'],
		com: ['lightblue', 'lightblue', 'teeth-lightblue'],
		ind: ['yellow', 'yellow', 'teeth-yellow'],
		police: ['brown', 'lightblue'],
		fire: ['brown', 'red'],
		stadium: ['lightgray', 'lightgreen'],
		coal: ['lightgray', 'yellow'],
		seaport: ['lightgray', 'lightblue'],
		airport: ['lightgray', 'white'],
		nuclear: ['lightgray', 'yellow'],
		chalk: ['lightgray', 'lightgray', 'teeth-lightgray'],
		eraser: ['darkgray', 'darkgray', 'teeth-darkgray'],
		network: ['lightgray', 'red'],
	},
};

export const CURSOR_PALETTES: Record<string, CursorPalette> = { x11: PALETTE_X11, news: PALETTE_NEWS };

/**
 * Cursor line width in device pixels for a tile drawn `tilePixels` device pixels wide:
 * `[upTo, width]` steps, then `tilePixels / perPixelAfter` past the last step.
 * Default: 1 up to 24 px tiles, 2 up to 40, 3 up to 72, 4 up to 112, then a pixel per 28.
 */
export interface CursorScaleSteps {
	steps: ReadonlyArray<readonly [number, number]>;
	perPixelAfter: number;
	max: number;
}

export const DEFAULT_CURSOR_SCALE_STEPS: CursorScaleSteps = {
	steps: [
		[24, 1],
		[40, 2],
		[72, 3],
		[112, 4],
	],
	perPixelAfter: 28,
	max: 16,
};

export function cursorLineWidth(tilePixels: number, steps: CursorScaleSteps = DEFAULT_CURSOR_SCALE_STEPS): number {
	for (const [upTo, width] of steps.steps) {
		if (tilePixels <= upTo) return width;
	}
	return Math.min(steps.max, Math.max(1, Math.floor(tilePixels / steps.perPixelAfter)));
}

export interface TileCursorStyle {
	/** Device pixels per line unit. */
	unit: number;
	/** Widths of the three lines in units: inner, colour, outer. Default 1, 1, 1. */
	inner?: number;
	color?: number;
	outer?: number;
	/** Dash length in units. Default 4, as the X11 version's { 4, 4 }. */
	dash?: number;
	/** Added to dash positions in device pixels (marching dashes). */
	dashOffset?: number;
	/** `bevel` (X11) or `flat` (dark inside, light outside on every side). */
	look?: 'bevel' | 'flat';
}

/** A tile cursor: the tiles it frames, the tool, and its state. */
export interface TileCursor {
	/** Left, top, width and height in tiles. */
	tileX: number;
	tileY: number;
	tilesW: number;
	tilesH: number;
	tool: CursorToolId;
	/** The button is down: the bevel swaps. */
	pressed?: boolean;
	/** Overrides the palette's outer line, to show whose cursor it is. */
	playerColor?: Rgba;
	/** 0 to 1, for other players' cursors. */
	opacity?: number;
	/** Crawling ants, to draw attention: cursor line units per second, clockwise round the frame. */
	march?: number;
	/** The bevel's mood: `blocked` (blood red and pink: don't draw me here) or `dim`. */
	mood?: CursorMood;
	/** Throb the frame's width outward while drawing: extra units at the peak. The inside stays put. */
	throb?: number;
	/** Overrides of the bevel's colours, after the mood. */
	bevel?: Partial<BevelColors>;
}

/** How a cursor looks where its tool cannot act. */
export const CURSOR_BLOCKED: Pick<TileCursor, 'mood'> = { mood: 'blocked' };

/** The six colours a frame is drawn in, and whether its colour line dashes. */
export interface FrameColors {
	innerTL: Rgba;
	innerBR: Rgba;
	code1: Rgba;
	code2: Rgba;
	outerTL: Rgba;
	outerBR: Rgba;
	dashed: boolean;
}

/**
 * Every colour decision for a tool cursor, in one place: the palette's tool colours on the code
 * line; the bevel from the palette, its mood, any override, swapped while pressed, flat or not;
 * a player's colour on the outer line; opacity on all. Renderers just draw what this returns.
 */
export function cursorFrameColors(
	cursor: Pick<TileCursor, 'tool' | 'pressed' | 'playerColor' | 'opacity' | 'mood' | 'bevel' | 'march'>,
	palette: CursorPalette = PALETTE_X11,
	look: 'bevel' | 'flat' = 'bevel',
): FrameColors {
	const a = cursor.opacity ?? 1;
	const [c1, c2, teeth] = palette.tools[cursor.tool] ?? palette.tools.query;
	const base = cursor.mood ? palette.moods[cursor.mood] : palette;
	let light = cursor.bevel?.light ?? base.light;
	let dark = cursor.bevel?.dark ?? base.dark;
	if (cursor.pressed) [light, dark] = [dark, light];
	const flat = look === 'flat';
	const twoColours = c1 !== c2;
	return {
		innerTL: withAlpha(dark, a),
		innerBR: withAlpha(flat ? dark : light, a),
		code1: withAlpha(cursorColor(c1), a),
		// A one-colour tool that marches alternates its colour with its teeth (or the dark knife).
		code2: withAlpha(twoColours || !cursor.march ? cursorColor(c2) : teeth ? cursorColor(teeth) : dark, a),
		outerTL: withAlpha(cursor.playerColor ?? light, a),
		outerBR: withAlpha(cursor.playerColor ?? (flat ? light : dark), a),
		dashed: twoColours || Boolean(cursor.march),
	};
}

function withAlpha(c: Rgba, a: number): Rgba {
	return a >= 1 ? c : [c[0], c[1], c[2], c[3] * a];
}

/**
 * The rectangles of one ring of width `w` outside the box [l, r) × [t, b).
 * Top and bottom span the corners; left and right fit between them.
 */
function ring(l: number, t: number, r: number, b: number, w: number) {
	return {
		top: { x: l - w, y: t - w, w: r - l + 2 * w, h: w },
		bottom: { x: l - w, y: b, w: r - l + 2 * w, h: w },
		left: { x: l - w, y: t, w, h: b - t },
		right: { x: r, y: t, w, h: b - t },
	};
}

/**
 * The frame of a tool cursor around the device-pixel box [l, r) × [t, b), which should be the
 * exact pixels of the framed tiles (see `tileEdgeToPixel`).
 */
export function tileCursorRects(
	box: { l: number; t: number; r: number; b: number },
	cursor: Pick<TileCursor, 'tool' | 'pressed' | 'playerColor' | 'opacity' | 'mood' | 'bevel' | 'march'>,
	style: TileCursorStyle,
	palette: CursorPalette = PALETTE_X11,
): OverlayRect[] {
	const u = Math.max(1, Math.round(style.unit));
	const wi = (style.inner ?? 1) * u;
	const wc = (style.color ?? 1) * u;
	const wo = (style.outer ?? 1) * u;
	const dash = (style.dash ?? 4) * u;
	const fc = cursorFrameColors(cursor, palette, style.look);
	const { innerTL, innerBR, outerTL, outerBR } = fc;
	const fg = fc.code1;
	const bg = fc.code2;
	const { l, t, r, b } = box;
	const out: OverlayRect[] = [];
	const inner = ring(l, t, r, b, wi);
	out.push({ ...inner.top, color: innerTL }, { ...inner.left, color: innerTL });
	out.push({ ...inner.bottom, color: innerBR }, { ...inner.right, color: innerBR });

	const cl = l - wi, ct = t - wi, cr = r + wi, cb = b + wi;
	const colour = ring(cl, ct, cr, cb, wc);
	const dashed = fc.dashed;
	const offset = style.dashOffset ?? 0;
	const along = (axis: 'x' | 'y'): Partial<OverlayRect> =>
		dashed ? { color2: bg, dash, axis, origin: axis === 'x' ? cl - wc : ct - wc, offset } : {};
	out.push(
		{ ...colour.top, color: fg, ...along('x') },
		{ ...colour.bottom, color: fg, ...along('x') },
		{ ...colour.left, color: fg, ...along('y') },
		{ ...colour.right, color: fg, ...along('y') },
	);

	const ol = cl - wc, ot = ct - wc, or = cr + wc, ob = cb + wc;
	const outer = ring(ol, ot, or, ob, wo);
	out.push({ ...outer.top, color: outerTL }, { ...outer.left, color: outerTL });
	out.push({ ...outer.bottom, color: outerBR }, { ...outer.right, color: outerBR });
	return out;
}

/**
 * The first device pixel of tile edge `edge`, when tiles are sampled at pixel centres: pixel i
 * belongs to the tile under i + 0.5. `edgePixel` is where the edge falls, possibly fractional.
 */
export function tileEdgeToPixel(edgePixel: number): number {
	return Math.ceil(edgePixel - 0.5);
}

// ---------------------------------------------------------------- pointers

/** A pointer shape as pixel art: `X` dark, `.` light, anything else clear. Hotspot in pixels. */
export interface PointerShape {
	id: string;
	rows: readonly string[];
	hotX: number;
	hotY: number;
}

export const POINTER_ARROW: PointerShape = {
	id: 'arrow',
	hotX: 0,
	hotY: 0,
	rows: [
		'X',
		'XX',
		'X.X',
		'X..X',
		'X...X',
		'X....X',
		'X.....X',
		'X......X',
		'X.......X',
		'X........X',
		'X.....XXXXX',
		'X..X..X',
		'X.X X..X',
		'XX  X..X',
		'X    X..X',
		'     X..X',
		'      XX',
	],
};

export const POINTER_CROSSHAIR: PointerShape = {
	id: 'crosshair',
	hotX: 7,
	hotY: 7,
	rows: [
		'      XXX',
		'      X.X',
		'      X.X',
		'      X.X',
		'      X.X',
		'      X.X',
		'XXXXXXX.XXXXXXX',
		'X.............X',
		'XXXXXXX.XXXXXXX',
		'      X.X',
		'      X.X',
		'      X.X',
		'      X.X',
		'      X.X',
		'      XXX',
	],
};

/** A closed hand, gripping the map while it is dragged. */
export const POINTER_HAND: PointerShape = {
	id: 'hand',
	hotX: 7,
	hotY: 7,
	rows: [
		'    XX XX XX',
		'   X..X..X..XX',
		'   X..X..X..X.X',
		'  XX..........X',
		' X.X..........X',
		' X............X',
		'  X...........X',
		'  X..........X',
		'   X.........X',
		'    X.......X',
		'     X......X',
		'     X......X',
		'     XXXXXXXX',
	],
};

/** The open hand: ready to grab the map (Shift held), before the press closes it into `hand`. */
export const POINTER_OPEN_HAND: PointerShape = {
	id: 'open-hand',
	hotX: 8,
	hotY: 8,
	rows: [
		'      XX XX',
		'   XX X..X..X',
		'  X..XX..X..X',
		'  X..XX..X..X XX',
		'   X..X..X..XX..X',
		'   X..X..X..X..X',
		' XX X..........X',
		'X..XX..........X',
		'X...X.........X',
		' X............X',
		'  X...........X',
		'  X..........X',
		'   X.........X',
		'    X.......X',
		'     X......X',
		'     XXXXXXXX',
	],
};

export const POINTER_SHAPES: Record<string, PointerShape> = {
	arrow: POINTER_ARROW,
	crosshair: POINTER_CROSSHAIR,
	hand: POINTER_HAND,
	'open-hand': POINTER_OPEN_HAND,
};

export interface Pointer {
	/** Device pixels. */
	x: number;
	y: number;
	shape?: string;
	/** Colours for `X` and `.`; a player's colour replaces the light one. */
	dark?: Rgba;
	light?: Rgba;
	opacity?: number;
}

/** A pointer's rectangles: each row's runs of one colour, `scale` device pixels per art pixel. */
export function pointerRects(pointer: Pointer, scale: number): OverlayRect[] {
	const shape = POINTER_SHAPES[pointer.shape ?? 'arrow'] ?? POINTER_ARROW;
	const s = Math.max(1, Math.round(scale));
	const a = pointer.opacity ?? 1;
	const dark = withAlpha(pointer.dark ?? X11_COLORS.black, a);
	const light = withAlpha(pointer.light ?? X11_COLORS.white, a);
	const x0 = Math.round(pointer.x) - shape.hotX * s;
	const y0 = Math.round(pointer.y) - shape.hotY * s;
	const out: OverlayRect[] = [];
	shape.rows.forEach((row, j) => {
		let i = 0;
		while (i < row.length) {
			const c = row[i];
			if (c !== 'X' && c !== '.') {
				i++;
				continue;
			}
			let k = i;
			while (k < row.length && row[k] === c) k++;
			out.push({ x: x0 + i * s, y: y0 + j * s, w: (k - i) * s, h: s, color: c === 'X' ? dark : light });
			i = k;
		}
	});
	return out;
}
