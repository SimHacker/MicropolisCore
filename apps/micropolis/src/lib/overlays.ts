/**
 * The city's data maps as overlays: population, traffic, pollution and the rest, as the Tk
 * version's map window showed them. Each is drawn as a random dither of one colour, never a blend:
 * a pixel is the overlay's colour or the city underneath, and how many pixels are coloured shows
 * how much there is, at most half of them so the city stays readable. The dither is drawn again
 * each time, at screen pixels, so it shimmers rather than sits in a pattern.
 *
 * `which` is the engine's getDataMap number. `range` is what counts as full: a number, or 'max'
 * for the most anywhere on the map now (never less than `floor`). A `signed` map colours rises
 * with `color` and falls with `negative`. Labels are English fallbacks for `overlays.<id>.label`.
 */

export interface Overlay {
	id: string;
	label: string;
	/** What it shows, in a line. */
	about: string;
	which: number;
	color: string;
	negative?: string;
	range: number | 'max';
	floor?: number;
	signed?: boolean;
}

export const OVERLAYS: readonly Overlay[] = [
	{ id: 'population', label: 'Population density', about: 'Where people live,\nthickest where most do', which: 0, color: '#ff40ff', range: 'max', floor: 64 },
	{ id: 'growth', label: 'Rate of growth', about: 'Green where the city grows,\nred where it shrinks', which: 6, color: '#30ff60', negative: '#ff3030', range: 'max', floor: 32, signed: true },
	{ id: 'traffic', label: 'Traffic density', about: 'Where the roads are busiest', which: 1, color: '#ff3030', range: 'max', floor: 64 },
	{ id: 'pollution', label: 'Pollution', about: 'From industry, traffic and coal power', which: 2, color: '#e0c000', range: 255 },
	{ id: 'crime', label: 'Crime rate', about: 'Highest far from police stations', which: 4, color: '#ff2050', range: 255 },
	{ id: 'land-value', label: 'Land value', about: 'What the land is worth:\nhigh near parks and water', which: 3, color: '#00e0ff', range: 'max', floor: 64 },
	{ id: 'power', label: 'Power grid', about: 'What has power;\nzones without it do not grow', which: 5, color: '#ffff00', range: 1 },
	{ id: 'fire', label: 'Fire coverage', about: 'Where fire stations reach', which: 7, color: '#ff7000', range: 'max', floor: 100 },
	{ id: 'police', label: 'Police coverage', about: 'Where police stations reach', which: 8, color: '#4070ff', range: 'max', floor: 100 },
];

export const overlayById = (id: string | null | undefined): Overlay | null => OVERLAYS.find((o) => o.id === id) ?? null;

/** A data map as the engine gives it: cells of `blockSize` tiles, column by column. */
export interface DataMap {
	data: ArrayLike<number>;
	blockSize: number;
	width: number;
	height: number;
}

/**
 * The amount at each map cell, -1 to 1 (0 to 1 unless signed), copied out of the engine's memory.
 * Laid out as the engine's: cell (x, y) at x × height + y.
 */
export function overlayAmounts(o: Overlay, map: DataMap): Float32Array {
	const n = map.width * map.height;
	const out = new Float32Array(n);
	let full = typeof o.range === 'number' ? o.range : 0;
	if (o.range === 'max') {
		for (let i = 0; i < n; i++) full = Math.max(full, Math.abs(map.data[i]!));
		full = Math.max(full, o.floor ?? 1);
	}
	for (let i = 0; i < n; i++) {
		const v = map.data[i]! / full;
		out[i] = o.signed ? Math.max(-1, Math.min(1, v)) : Math.max(0, Math.min(1, v));
	}
	return out;
}

/** The share of pixels an amount colours: at most half. */
export const MAX_COVER = 0.5;

/** A colour as packed little-endian RGBA, opaque, for writing straight into ImageData. */
export function packColor(hex: string): number {
	const n = parseInt(hex.slice(1), 16);
	const r = (n >> 16) & 255;
	const g = (n >> 8) & 255;
	const b = n & 255;
	return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}
