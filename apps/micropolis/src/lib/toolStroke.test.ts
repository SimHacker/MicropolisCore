import { describe, expect, it } from 'vitest';
import { strokeTiles } from './toolStroke';

const connected4 = (path: [number, number][], start: [number, number]) =>
	path.every((p, i) => {
		const q = i === 0 ? start : path[i - 1]!;
		return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) === 1;
	});

describe('tool strokes', () => {
	it('fills a one-tile stroke with four-connected steps, ending where it was dragged', () => {
		const path = strokeTiles([0, 0], [5, 3]);
		expect(path).toHaveLength(8);
		expect(path.at(-1)).toEqual([5, 3]);
		expect(connected4(path, [0, 0])).toBe(true);
	});

	it('goes straight along a row or column', () => {
		expect(strokeTiles([2, 2], [6, 2])).toEqual([
			[3, 2],
			[4, 2],
			[5, 2],
			[6, 2],
		]);
		expect(strokeTiles([2, 2], [2, -1])).toEqual([
			[2, 1],
			[2, 0],
			[2, -1],
		]);
	});

	it('steps zones by their size, so they sit side by side', () => {
		expect(strokeTiles([10, 10], [19, 10], 3)).toEqual([
			[13, 10],
			[16, 10],
			[19, 10],
		]);
	});

	it('is empty for no movement', () => {
		expect(strokeTiles([4, 4], [4, 4])).toEqual([]);
	});
});
