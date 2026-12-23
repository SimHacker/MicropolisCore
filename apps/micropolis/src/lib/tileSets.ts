/**
 * The tile sets: ten looks for the same city, stacked in one image (images/tilesets/all.png,
 * 512 pixels a set), in this order. The map's "mop" picks a set for every tile; choosing a set
 * fills it with one. Labels are English fallbacks with the tokens `tileSets.<id>.label`.
 */
export const TILE_SETS = [
	{ id: 'classic', label: 'Classic' },
	{ id: 'monochrome', label: 'Monochrome' },
	{ id: 'asia', label: 'Asia' },
	{ id: 'earth', label: 'Earth' },
	{ id: 'future', label: 'Future' },
	{ id: 'medieval', label: 'Medieval' },
	{ id: 'moon', label: 'Moon' },
	{ id: 'snow', label: 'Snow' },
	{ id: 'wild-west', label: 'Wild West' },
	{ id: 'motherboard', label: 'Motherboard' },
] as const;

const KEY = 'micropolis-tile-set';

/** The set chosen last time, or Classic. */
export function savedTileSet(): number {
	try {
		const n = Number(globalThis.localStorage?.getItem(KEY));
		return Number.isInteger(n) && n >= 0 && n < TILE_SETS.length ? n : 0;
	} catch {
		return 0;
	}
}

export function saveTileSet(index: number): void {
	try {
		globalThis.localStorage?.setItem(KEY, String(index));
	} catch {
		/* private mode */
	}
}
