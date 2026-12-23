import { describe, expect, it } from 'vitest';
import {
	PALETTE_NEWS,
	PALETTE_X11,
	X11_COLORS,
	cursorLineWidth,
	pointerRects,
	tileCursorRects,
	tileEdgeToPixel,
	type OverlayRect,
} from './cursorGeometry';

/** Paint rects into a grid of colour names, later over earlier, to check coverage pixel by pixel. */
function paint(rects: OverlayRect[], w: number, h: number, ox: number, oy: number): (string | null)[][] {
	const grid: (string | null)[][] = Array.from({ length: h }, () => Array(w).fill(null));
	const name = (c: readonly number[]) =>
		Object.entries(X11_COLORS).find(([, v]) => v.every((x, i) => x === c[i]))?.[0] ?? 'other';
	for (const r of rects) {
		for (let y = r.y; y < r.y + r.h; y++)
			for (let x = r.x; x < r.x + r.w; x++) {
				let c = r.color;
				if (r.dash && r.color2) {
					const along = (r.axis === 'y' ? y : x) + 0.5;
					const k = Math.floor((along - (r.origin ?? 0) + (r.offset ?? 0)) / r.dash);
					if (k % 2) c = r.color2;
				}
				grid[y - oy][x - ox] = name(c);
			}
	}
	return grid;
}

describe('tile cursor frame', () => {
	const box = { l: 10, t: 10, r: 26, b: 26 }; // one 16 px tile

	it('lies entirely outside the framed tiles and covers every pixel of three rings', () => {
		const rects = tileCursorRects(box, { tool: 'res' }, { unit: 1 });
		const g = paint(rects, 40, 40, 0, 0);
		for (let y = 10; y < 26; y++) for (let x = 10; x < 26; x++) expect(g[y][x]).toBeNull();
		for (let y = 7; y < 29; y++)
			for (let x = 7; x < 29; x++) {
				const inside = x >= 10 && x < 26 && y >= 10 && y < 26;
				if (!inside) expect(g[y][x]).not.toBeNull();
			}
		expect(g[6][6]).toBeNull();
		expect(g[29][29]).toBeNull();
	});

	it('bevels as the X11 version: dark inside top-left, light inside bottom-right, colour between', () => {
		const g = paint(tileCursorRects(box, { tool: 'res' }, { unit: 1 }), 40, 40, 0, 0);
		expect(g[9][15]).toBe('black'); // inner, top
		expect(g[8][15]).toBe('lightgreen'); // colour
		expect(g[7][15]).toBe('white'); // outer, top
		expect(g[26][15]).toBe('white'); // inner, bottom
		expect(g[28][15]).toBe('black'); // outer, bottom
	});

	it('swaps the bevel while pressed', () => {
		const g = paint(tileCursorRects(box, { tool: 'res', pressed: true }, { unit: 1 }), 40, 40, 0, 0);
		expect(g[9][15]).toBe('white');
		expect(g[7][15]).toBe('black');
	});

	it('scales every line by the unit', () => {
		const g = paint(tileCursorRects(box, { tool: 'query' }, { unit: 3 }), 60, 60, -10, -10);
		const at = (x: number, y: number) => g[y + 10][x + 10];
		expect([at(15, 9), at(15, 8), at(15, 7)]).toEqual(['black', 'black', 'black']);
		expect([at(15, 6), at(15, 4)]).toEqual(['orange', 'orange']);
		expect([at(15, 3), at(15, 1)]).toEqual(['white', 'white']);
		expect(at(15, 0)).toBeNull();
	});

	it('dashes between the two colours when a tool has two', () => {
		const g = paint(tileCursorRects({ l: 10, t: 10, r: 58, b: 58 }, { tool: 'road' }, { unit: 1 }), 70, 70, 0, 0);
		const row = g[8].slice(8, 24);
		expect(row.slice(0, 4)).toEqual(['darkgray', 'darkgray', 'darkgray', 'darkgray']);
		expect(row.slice(4, 8)).toEqual(['white', 'white', 'white', 'white']);
	});

	it('frames any number of rows and columns', () => {
		const rects = tileCursorRects({ l: 0, t: 0, r: 48, b: 16 }, { tool: 'road' }, { unit: 1 });
		const top = rects.find((r) => r.y === -1 && r.h === 1)!;
		expect(top.x).toBe(-1);
		expect(top.w).toBe(50);
	});

	it('keeps both palettes complete', () => {
		expect(Object.keys(PALETTE_NEWS.tools).sort()).toEqual(Object.keys(PALETTE_X11.tools).sort());
	});
});

describe('cursor scale', () => {
	it('draws one pixel lines far out and fatter closer', () => {
		expect(cursorLineWidth(8)).toBe(1);
		expect(cursorLineWidth(16)).toBe(1);
		expect(cursorLineWidth(32)).toBe(2);
		expect(cursorLineWidth(64)).toBe(3);
		expect(cursorLineWidth(100)).toBe(4);
		expect(cursorLineWidth(256)).toBe(9);
		expect(cursorLineWidth(100000)).toBe(16);
	});
});

describe('tile edges', () => {
	it('starts a tile at the first pixel whose centre is inside it', () => {
		expect(tileEdgeToPixel(10)).toBe(10);
		expect(tileEdgeToPixel(10.4)).toBe(10);
		expect(tileEdgeToPixel(10.6)).toBe(11);
	});
});

describe('pointers', () => {
	it('puts the arrow hotspot on the point and scales the art', () => {
		const one = pointerRects({ x: 100, y: 50 }, 1);
		expect(one[0]).toMatchObject({ x: 100, y: 50, w: 1, h: 1 });
		const two = pointerRects({ x: 100, y: 50 }, 2);
		expect(two[0]).toMatchObject({ x: 100, y: 50, w: 2, h: 2 });
	});

	it('centres the crosshair on the point', () => {
		const rects = pointerRects({ x: 100, y: 100, shape: 'crosshair' }, 1);
		const light = rects.filter((r) => r.color === X11_COLORS.white);
		expect(light.some((r) => r.y === 100 && r.x <= 100 && r.x + r.w > 100)).toBe(true);
	});
});

import { keyOutBackground } from './overlayGpu';

describe('sprite sheet background', () => {
	it('makes the corner colour transparent in a sheet without alpha', () => {
		const px = new Uint8Array([0, 0, 0, 255, 200, 10, 10, 255, 0, 0, 0, 255]);
		keyOutBackground(px);
		expect([px[3], px[7], px[11]]).toEqual([0, 255, 0]);
	});
	it('leaves a sheet with alpha alone', () => {
		const px = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 255]);
		keyOutBackground(px);
		expect(px[7]).toBe(255);
	});
});

import { cursorFrameColors, TEETH_COLORS } from './cursorGeometry';

describe('cursor moods', () => {
	it('turns only the bevel blood red and pink when blocked; the code line keeps the tool colours', () => {
		const ok = cursorFrameColors({ tool: 'road' });
		const no = cursorFrameColors({ tool: 'road', mood: 'blocked' });
		expect(no.code1).toEqual(ok.code1);
		expect(no.code2).toEqual(ok.code2);
		expect(no.innerTL).toEqual(PALETTE_X11.moods.blocked.dark);
		expect(no.outerTL).toEqual(PALETTE_X11.moods.blocked.light);
		expect(no.innerTL).not.toEqual(ok.innerTL);
	});
	it('swaps the bevel while pressed, in any mood', () => {
		const no = cursorFrameColors({ tool: 'res', mood: 'blocked', pressed: true });
		expect(no.innerTL).toEqual(PALETTE_X11.moods.blocked.light);
	});
	it('marches a one-colour tool against its teeth, a darker shade of the same hue', () => {
		const c = cursorFrameColors({ tool: 'res', march: 8 });
		expect(c.dashed).toBe(true);
		expect(c.code2).toEqual(TEETH_COLORS.lightgreen);
		expect(cursorFrameColors({ tool: 'res' }).dashed).toBe(false);
	});
});
