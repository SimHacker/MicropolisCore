import { type City, type Kind, kindOf } from "./city-file.js";
import { TileBits, TransportTiles as R, World } from "./constants.js";

/** A rectangle of the map in tiles. */
export type Region = { x: number; y: number; w: number; h: number };

/** `r` cut to the map; `clipped` when that changed it. */
export function clipRegion(r: Partial<Region> = {}): Region & { clipped: boolean } {
	const want = { x: r.x ?? 0, y: r.y ?? 0, w: r.w ?? World.WIDTH, h: r.h ?? World.HEIGHT };
	const x = Math.max(0, Math.min(World.WIDTH, Math.floor(want.x)));
	const y = Math.max(0, Math.min(World.HEIGHT, Math.floor(want.y)));
	const w = Math.max(0, Math.min(World.WIDTH, Math.floor(want.x + want.w)) - x);
	const h = Math.max(0, Math.min(World.HEIGHT, Math.floor(want.y + want.h)) - y);
	return { x, y, w, h, clipped: x !== want.x || y !== want.y || w !== want.w || h !== want.h };
}

function* tilesIn(c: Pick<City, "map">, r: Region): Generator<[number, number, number]> {
	for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) yield [x, y, c.map[y * World.WIDTH + x] as number];
}

/**
 * The file's settings as the engine takes them when it loads the file (fileio.cpp loadFile): a
 * time below zero is zero, a tax outside 0 to 20 is 7, a speed outside 0 to 3 is 3, and funding
 * outside 0 to 1 is reset by the engine, so it is null here.
 */
export function cityMetadata(c: City) {
	const cityTime = Math.max(0, c.cityTime);
	const tax = c.tax > 20 || c.tax < 0 ? 7 : c.tax;
	const speed = c.speed < 0 || c.speed > 3 ? 3 : c.speed;
	const fund = (v: number) => (v < 0 || v > 1 ? null : v);
	return {
		hasMopData: c.overlay != null,
		cityTime,
		cityYear: Math.floor(cityTime / 48) + World.STARTING_YEAR,
		funds: c.funds,
		gameFlags: { autoBulldoze: c.autoBulldoze, autoBudget: c.autoBudget, autoGoto: c.autoGoto, soundEnabled: c.sound },
		cityTax: tax,
		cityTaxClamped: tax !== c.tax,
		simSpeed: speed,
		simSpeedClamped: speed !== c.speed,
		funding: { police: fund(c.funding.police), fire: fund(c.funding.fire), road: fund(c.funding.road) },
	};
}

export const ZONE_KINDS = {
	residential: "residential",
	commercial: "commercial",
	industrial: "industrial",
	hospital: "hospital",
	church: "church",
	police: "police station",
	fire: "fire station",
	stadium: "stadium",
	seaport: "seaport",
	airport: "airport",
	coalPower: "coal power",
	nuclearPower: "nuclear power",
} as const satisfies Record<string, Kind>;
export type ZoneCounts = Record<keyof typeof ZONE_KINDS, number>;

/** Zone centers (the tiles with ZONEBIT) of each kind. */
export function zoneCounts(c: Pick<City, "map">, r: Partial<Region> = {}): ZoneCounts {
	const counts = Object.fromEntries(Object.keys(ZONE_KINDS).map((k) => [k, 0])) as ZoneCounts;
	const byKind = new Map<Kind, keyof ZoneCounts>(Object.entries(ZONE_KINDS).map(([k, v]) => [v, k as keyof ZoneCounts]));
	for (const [, , t] of tilesIn(c, clipRegion(r))) {
		if (!(t & TileBits.ZONEBIT)) continue;
		const k = byKind.get(kindOf(t));
		if (k) counts[k]++;
	}
	return counts;
}

/** Tiles with any of `bits` set. */
export function countBits(c: Pick<City, "map">, bits: number, r: Partial<Region> = {}): number {
	let n = 0;
	for (const [, , t] of tilesIn(c, clipRegion(r))) if (t & bits) n++;
	return n;
}

/** Maps as text, two columns a tile, a row a line: for terminals, readers and language models. */
export type MapStyle = "ascii" | "mono" | "emoji";

type Look = string | { center: [powered: string, unpowered: string]; edge: [powered: string, unpowered: string] };
const zone = (center: string, centerOff: string, edge: string, edgeOff: string): Look => ({ center: [center, centerOff], edge: [edge, edgeOff] });
const pair = (center: string, edge: string): Look => zone(center, center, edge, edge);

const LOOKS: Record<MapStyle, Partial<Record<Kind, Look>> & { blank: string }> = {
	ascii: {
		blank: "  ",
		water: "≈≈",
		trees: "♣♣",
		park: "♣♣",
		rubble: "░░",
		"power line": "┼┼",
		rail: "╪╪",
		residential: zone("RR", "rr", "rr", ".r"),
		commercial: zone("CC", "cc", "cc", ".c"),
		industrial: zone("II", "ii", "ii", ".i"),
		seaport: zone("SS", "ss", "ss", ".s"),
		airport: zone("AA", "aa", "aa", ".a"),
		"coal power": pair("PP", "pp"),
		"fire station": pair("FF", "ff"),
		"police station": pair("QQ", "qq"),
		stadium: pair("TT", "tt"),
		"nuclear power": pair("NN", "nn"),
		hospital: pair("HH", "hh"),
		church: pair("XX", "xx"),
		fire: "††",
	},
	mono: {
		blank: "  ",
		water: "░░",
		trees: "▒▒",
		park: "▒▒",
		rubble: "▓▓",
		road: "══",
		bridge: "══",
		rail: "##",
		"power line": "++",
		residential: pair("RR", "rr"),
		commercial: pair("CC", "cc"),
		industrial: pair("II", "ii"),
		seaport: pair("SP", "sp"),
		airport: pair("AP", "ap"),
		"coal power": pair("CP", "cp"),
		"fire station": pair("FS", "fs"),
		"police station": pair("PS", "ps"),
		stadium: pair("ST", "st"),
		"nuclear power": pair("NP", "np"),
		hospital: pair("HS", "hs"),
		church: pair("CH", "ch"),
		fire: "!!",
	},
	emoji: {
		blank: "  ",
		water: "🌊",
		trees: "🌲",
		park: "🌳",
		rubble: "🏚️",
		road: "🛣️",
		bridge: "🛣️",
		"power line": "⚡",
		rail: "🚂",
		residential: zone("🏠", "🏚️", "🏘️", "🏘️"),
		commercial: zone("🏢", "🏙️", "🏪", "🏪"),
		industrial: zone("🏭", "🏗️", "🏗️", "🏗️"),
		seaport: zone("🚢", "⚓", "⛴️", "⛴️"),
		airport: zone("✈️", "🛬", "🛩️", "🛩️"),
		"coal power": pair("🔌", "🏢"),
		"fire station": pair("🚒", "🧯"),
		"police station": pair("👮", "🚓"),
		stadium: pair("🏟️", "🎪"),
		"nuclear power": pair("☢️", "⚠️"),
		hospital: pair("🏥", "⛑️"),
		church: pair("⛪", "🙏"),
		fire: "🔥",
	},
};

function asciiRoad(n: number): string {
	if (n === R.HBRIDGE || n === R.ROADS) return "══";
	if (n === R.VBRIDGE || n === R.ROADS2) return "║║";
	return "╬╬";
}

/** One tile as two columns of `style`. */
export function glyph(tile: number, style: MapStyle): string {
	const kind = kindOf(tile);
	const n = tile & TileBits.LOMASK;
	if (style === "ascii" && (kind === "road" || kind === "bridge")) return asciiRoad(n);
	if (style === "emoji" && kind === "road" && n >= R.HEAVY_TRAFFIC_START && n <= R.HEAVY_TRAFFIC_END) return "🚗";
	const looks = LOOKS[style];
	const look = looks[kind];
	if (look == null) return looks.blank;
	if (typeof look === "string") return look;
	const [on, off] = tile & TileBits.ZONEBIT ? look.center : look.edge;
	return tile & TileBits.PWRBIT ? on : off;
}

export function textMap(c: Pick<City, "map">, style: MapStyle = "ascii", r: Partial<Region> = {}): string {
	const reg = clipRegion(r);
	if (!reg.w || !reg.h) return "(Empty region)\n";
	let out = "";
	for (let y = reg.y; y < reg.y + reg.h; y++) {
		for (let x = reg.x; x < reg.x + reg.w; x++) out += glyph(c.map[y * World.WIDTH + x] as number, style);
		out += "\n";
	}
	return out;
}

/** The city's settings and counts for a region, and its tiles when `includeMap`, a row an array. */
export function citySummary(c: City, opts: { includeMap?: boolean; region?: Partial<Region> } = {}) {
	const r = clipRegion(opts.region);
	const out = {
		metadata: cityMetadata(c),
		region: { startRow: r.y, startCol: r.x, width: r.w, height: r.h },
		zones: zoneCounts(c, r),
		poweredBuildings: countBits(c, TileBits.PWRBIT, r),
		conductiveBuildings: countBits(c, TileBits.CONDBIT, r),
		flammableBuildings: countBits(c, TileBits.BURNBIT, r),
		zoneCount: countBits(c, TileBits.ZONEBIT, r),
		map: undefined as number[][] | undefined,
	};
	if (opts.includeMap) {
		out.map = [];
		for (let y = r.y; y < r.y + r.h; y++) out.map.push(Array.from(c.map.subarray(y * World.WIDTH + r.x, y * World.WIDTH + r.x + r.w)));
	}
	return out;
}
