import { AnimationTiles as A, History, SaveFile, TerrainTiles as T, TileBits, TransportTiles as R, World, ZoneTiles as Z } from "./constants.js";

/**
 * A city file, read and written. The format is the same on every platform: 16-bit words,
 * big-endian, which little-endian builds swap as they read and write (SWAP_SHORTS,
 * HALF_SWAP_LONGS):
 *
 *   six histories of 240 words: residential, commercial, industrial, crime, pollution, money
 *   the misc history, 120 words, with the city's time, funds, options, tax, speed and funding
 *   the map, 120 by 100 tiles, a column at a time (Map[x][y])
 *   in a .mop file, Micropolis's overlay map after it, the same shape
 *
 * Here the map is a row at a time, as screens and canvases are: tile (x, y) is map[y * 120 + x].
 */

export const HISTORIES = ["res", "com", "ind", "crime", "pollution", "money"] as const;
export type HistoryName = (typeof HISTORIES)[number];

export type City = {
	history: Record<HistoryName, Int16Array>;
	/** The misc history as saved; the fields below are read from it and written back into it. */
	misc: Int16Array;
	/** A row at a time. */
	map: Uint16Array;
	/** A .mop file's overlay map, a row at a time; null for a .cty file. */
	overlay: Uint16Array | null;
	/** Quarter months since January of World.STARTING_YEAR: 48 a year. */
	cityTime: number;
	funds: number;
	autoBulldoze: boolean;
	autoBudget: boolean;
	autoGoto: boolean;
	sound: boolean;
	tax: number;
	speed: number;
	/** How much of what each department asks it gets, 0 to 1. */
	funding: { police: number; fire: number; road: number };
};

const W = World.WIDTH;
const H = World.HEIGHT;

export function cityYear(c: Pick<City, "cityTime">): number {
	return World.STARTING_YEAR + Math.floor(c.cityTime / 48);
}

/** 0 for January. */
export function cityMonth(c: Pick<City, "cityTime">): number {
	return Math.floor((c.cityTime % 48) / 4);
}

export function readCity(bytes: Uint8Array): City {
	const mop = bytes.length === SaveFile.EXTENDED_FILE_SIZE;
	if (!mop && bytes.length !== SaveFile.STANDARD_FILE_SIZE) {
		throw new Error(`a city file is ${SaveFile.STANDARD_FILE_SIZE} bytes, or ${SaveFile.EXTENDED_FILE_SIZE} with an overlay; this is ${bytes.length}`);
	}
	const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	let at = 0;
	const words = (n: number): Int16Array => {
		const a = new Int16Array(n);
		for (let i = 0; i < n; i++, at += 2) a[i] = v.getInt16(at);
		return a;
	};
	const columns = (): Uint16Array => {
		const m = new Uint16Array(W * H);
		for (let x = 0; x < W; x++) for (let y = 0; y < H; y++, at += 2) m[y * W + x] = v.getUint16(at);
		return m;
	};
	const history = {} as Record<HistoryName, Int16Array>;
	for (const h of HISTORIES) history[h] = words(History.LENGTH_SHORTS);
	const misc = words(History.MISC_LENGTH_SHORTS);
	const map = columns();
	const overlay = mop ? columns() : null;
	const long = (i: number) => ((misc[i] as number) << 16) | ((misc[i + 1] as number) & 0xffff);
	return {
		history,
		misc,
		map,
		overlay,
		cityTime: long(History.CITY_TIME_INDEX),
		funds: long(History.FUNDS_INDEX),
		autoBulldoze: misc[History.AUTO_BULLDOZE_INDEX] !== 0,
		autoBudget: misc[History.AUTO_BUDGET_INDEX] !== 0,
		autoGoto: misc[History.AUTO_GOTO_INDEX] !== 0,
		sound: misc[History.SOUND_ENABLE_INDEX] !== 0,
		tax: misc[History.TAX_RATE_INDEX] as number,
		speed: misc[History.SIM_SPEED_INDEX] as number,
		funding: {
			police: long(History.POLICE_FUNDING_INDEX) / 65536,
			fire: long(History.FIRE_FUNDING_INDEX) / 65536,
			road: long(History.ROAD_FUNDING_INDEX) / 65536,
		},
	};
}

/** The file: a .mop when the city has an overlay, else a .cty. */
export function writeCity(c: City): Uint8Array {
	const misc = Int16Array.from(c.misc);
	const long = (i: number, n: number) => {
		misc[i] = n >> 16;
		misc[i + 1] = n & 0xffff;
	};
	long(History.CITY_TIME_INDEX, c.cityTime | 0);
	long(History.FUNDS_INDEX, c.funds | 0);
	misc[History.AUTO_BULLDOZE_INDEX] = +c.autoBulldoze;
	misc[History.AUTO_BUDGET_INDEX] = +c.autoBudget;
	misc[History.AUTO_GOTO_INDEX] = +c.autoGoto;
	misc[History.SOUND_ENABLE_INDEX] = +c.sound;
	misc[History.TAX_RATE_INDEX] = c.tax;
	misc[History.SIM_SPEED_INDEX] = c.speed;
	long(History.POLICE_FUNDING_INDEX, Math.round(c.funding.police * 65536));
	long(History.FIRE_FUNDING_INDEX, Math.round(c.funding.fire * 65536));
	long(History.ROAD_FUNDING_INDEX, Math.round(c.funding.road * 65536));
	const bytes = new Uint8Array(c.overlay ? SaveFile.EXTENDED_FILE_SIZE : SaveFile.STANDARD_FILE_SIZE);
	const v = new DataView(bytes.buffer);
	let at = 0;
	const put = (a: ArrayLike<number>) => {
		for (let i = 0; i < a.length; i++, at += 2) v.setInt16(at, a[i] as number);
	};
	const columns = (m: Uint16Array) => {
		for (let x = 0; x < W; x++) for (let y = 0; y < H; y++, at += 2) v.setUint16(at, m[y * W + x] as number);
	};
	for (const h of HISTORIES) put(c.history[h]);
	put(misc);
	columns(c.map);
	if (c.overlay) columns(c.overlay);
	return bytes;
}

/** A city of dirt in January 1900, as a file is before anything is set. */
export function emptyCity(): City {
	return readCity(new Uint8Array(SaveFile.STANDARD_FILE_SIZE));
}

export function tileAt(c: Pick<City, "map">, x: number, y: number): number {
	return c.map[y * W + x] as number;
}

export function setTile(c: Pick<City, "map">, x: number, y: number, tile: number): void {
	c.map[y * W + x] = tile;
}

/** What a tile is, by the ranges its number falls in; a later range wins over an earlier one. */
export const KINDS = [
	["dirt", T.DIRT, T.RIVER - 1],
	["water", T.RIVER, T.LASTRIVEDGE],
	["trees", T.TREEBASE, T.WOODS],
	["other", T.WOODS + 1, T.WOODS2 - 1],
	["park", T.WOODS2, T.WOODS5],
	["rubble", T.RUBBLE_START, T.RUBBLE_END],
	["flood", T.FLOOD_START, T.FLOOD_END],
	["radiation", T.RADTILE, T.FIREBASE - 1],
	["fire", T.FIREBASE, T.LASTFIRE],
	["road", R.HBRIDGE, R.LASTROAD],
	["power line", R.POWER_START, R.RAIL_START - 1],
	["rail", R.RAIL_START, Z.RESBASE - 1],
	["residential", Z.RESBASE, Z.HOSPITAL_START - 1],
	["hospital", Z.HOSPITAL_START, Z.HOSPITAL_END],
	["church", Z.CHURCH_START, Z.CHURCH_END],
	["commercial", Z.COMBASE, Z.INDBASE - 1],
	["industrial", Z.INDBASE, Z.PORTBASE - 1],
	["seaport", Z.PORTBASE, Z.AIRPORTBASE - 1],
	["airport", Z.AIRPORTBASE, Z.COALBASE - 1],
	["coal power", Z.COALBASE, Z.FIRESTBASE - 1],
	["fire station", Z.FIRESTBASE, Z.POLICESTBASE - 1],
	["police station", Z.POLICESTBASE, Z.STADIUMBASE - 1],
	["stadium", Z.STADIUMBASE, Z.NUCLEARBASE - 1],
	["nuclear power", Z.NUCLEARBASE, Z.NUCLEAR_END],
	["other", A.LIGHTNINGBOLT, World.MAX_TILE_VALUE],
	["bridge", A.BRIDGE_ANIMATION_START, A.BRIDGE_ANIMATION_END],
	["airport", A.RADAR_ANIMATION_START, A.RADAR_ANIMATION_END],
	["park", A.FOUNTAIN_ANIMATION_START, A.FOUNTAIN_ANIMATION_END],
	["explosion", A.EXPLOSION_START, A.EXPLOSION_END],
	["coal power", A.COALSMOKE_START, A.COALSMOKE_END],
	["stadium", A.FOOTBALL_GAME_START, A.FOOTBALL_GAME_END],
	["bridge", A.BRIDGE_ANIM2_START, A.BRIDGE_ANIM2_END],
	["nuclear power", A.NUKESWIRL_START, A.NUKESWIRL_END],
] as const;
export type Kind = (typeof KINDS)[number][0];

const KIND_OF: Kind[] = [];
for (const [name, lo, hi] of KINDS) for (let n = lo; n <= hi; n++) KIND_OF[n] = name;

export function kindOf(tile: number): Kind {
	return KIND_OF[tile & TileBits.LOMASK] as Kind;
}

/** How many tiles of each kind a map has. */
export function census(c: Pick<City, "map">): Partial<Record<Kind, number>> {
	const out: Partial<Record<Kind, number>> = {};
	for (const t of c.map) {
		const k = kindOf(t);
		out[k] = (out[k] ?? 0) + 1;
	}
	return out;
}

/** A color for each kind, for a map a pixel a tile. */
export const KIND_RGB: Record<Kind, [number, number, number]> = {
	dirt: [204, 153, 102],
	water: [51, 102, 204],
	trees: [34, 139, 34],
	rubble: [128, 112, 96],
	flood: [100, 150, 220],
	radiation: [200, 255, 0],
	fire: [255, 80, 0],
	road: [80, 80, 80],
	"power line": [230, 200, 0],
	rail: [110, 70, 40],
	residential: [80, 200, 80],
	hospital: [255, 255, 255],
	church: [255, 255, 255],
	commercial: [70, 120, 255],
	industrial: [230, 210, 60],
	seaport: [0, 160, 160],
	airport: [180, 180, 200],
	"coal power": [200, 80, 200],
	"fire station": [220, 40, 40],
	"police station": [40, 40, 200],
	stadium: [160, 220, 160],
	"nuclear power": [255, 0, 255],
	park: [60, 180, 60],
	bridge: [120, 120, 120],
	explosion: [255, 200, 0],
	other: [255, 255, 255],
};

/** A map as RGBA, a pixel a tile, for a canvas or a PNG. */
export function mapPixels(c: Pick<City, "map">): Uint8ClampedArray {
	const px = new Uint8ClampedArray(W * H * 4);
	c.map.forEach((t, i) => {
		const [r, g, b] = KIND_RGB[kindOf(t)];
		px.set([r, g, b, 255], i * 4);
	});
	return px;
}
