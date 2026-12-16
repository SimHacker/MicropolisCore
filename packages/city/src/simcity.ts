import { clipRegion, type Region } from "./analysis.js";
import { type City, cityMonth, cityYear, emptyCity, readCity, writeCity } from "./city-file.js";
import { World } from "./constants.js";

/**
 * The API every SimCity supports, apart from its native one (documentation/designs/one-simcity-api.md):
 * WASM Micropolis, SimCity for X11 through SimCityNet's Tcl, HyperLook SimCity, a city file at rest.
 */

export type CityEvaluation = {
	score: number | null;
	/** The worst problems and the share of people who say so, most first. */
	problems: { problem: string; percent: number | null }[];
	population: number | null;
	delta: number | null;
	assessed: number | null;
	/** VILLAGE, TOWN, CITY, CAPITAL, METROPOLIS, MEGALOPOLIS. */
	cityClass: string;
	level: string;
	/** Who thinks the mayor is doing a good job, and who not, in percent. */
	approve: number | null;
	disapprove: number | null;
	title: string;
};

/** What a SimCity knows of its city; null where this one does not say. */
export type CityState = {
	name: string;
	year: number | null;
	/** "Jan 1900", as the date window shows it. */
	date: string | null;
	/** 0 for January. */
	month: number | null;
	funds: number | null;
	tax: number | null;
	/** 0 paused; Micropolis goes to 3, SimCity for X11 to 7. */
	speed: number | null;
	level: number | null;
	disasters: boolean | null;
	autoBudget: boolean | null;
	autoBulldoze: boolean | null;
	autoGoto: boolean | null;
	sound: boolean | null;
	/** Percent of what each department asks that it gets. */
	funding: { fire: number | null; police: number | null; road: number | null };
	/** Residential, commercial and industrial demand, as the valve shows them. */
	demand: { r: number; c: number; i: number } | null;
	/** Set once the city has been evaluated; null before. */
	evaluation: CityEvaluation | null;
	message: string | null;
};

/** What `set` changes, with the widest range any SimCity takes; each checks its own. */
export const SETTINGS = {
	name: { text: true },
	year: { min: 0, max: 100000 },
	funds: { min: 0, max: 2 ** 31 - 1 },
	tax: { min: 0, max: 20 },
	speed: { min: 0, max: 7 },
	level: { min: 0, max: 2 },
	disasters: { min: 0, max: 1 },
	autoBudget: { min: 0, max: 1 },
	autoBulldoze: { min: 0, max: 1 },
	autoGoto: { min: 0, max: 1 },
	sound: { min: 0, max: 1 },
	fireFund: { min: 0, max: 100 },
	policeFund: { min: 0, max: 100 },
	roadFund: { min: 0, max: 100 },
} as const;
export type Setting = keyof typeof SETTINGS;
export type SettingValue = string | number | boolean;

/** The number `value` is for `what`, or an Error naming the range. */
export function settingNumber(what: Setting, value: SettingValue): number {
	const s = SETTINGS[what];
	if (!s) throw new Error(`no setting ${what}; there are ${Object.keys(SETTINGS).join(", ")}`);
	if ("text" in s) throw new Error(`${what} is text`);
	const n = Number(value);
	if (!Number.isInteger(n) || n < s.min || n > s.max) throw new Error(`${what} is a whole number from ${s.min} to ${s.max}`);
	return n;
}

export type Tiles = Region & { tiles: Uint16Array };

export type Capability = "state" | "tiles" | "tile" | "set" | "save" | "load" | "say" | "events" | "tool" | "disaster" | "generate";

export interface SimCity {
	/** "micropolis-wasm", "simcity-x11", "hyperlook", "file". */
	readonly implementation: string;
	readonly can: ReadonlySet<Capability>;
	state(): Promise<CityState>;
	/** A rectangle of the map, a row at a time, each tile's whole 16 bits. */
	tiles(x?: number, y?: number, w?: number, h?: number): Promise<Tiles>;
	/** One tile, or sets it when `value` is given. */
	tile(x: number, y: number, value?: number): Promise<number>;
	set(what: Setting, value: SettingValue): Promise<unknown>;
	/** The city as a .cty file. */
	save(): Promise<Uint8Array>;
	/** Plays a .cty file as the city called `name`. */
	load(bytes: Uint8Array, name?: string): Promise<unknown>;
	/** Tells the players something, as from `from`. */
	say?(text: string, from?: string): Promise<void>;
	/** What the SimCity tells as it happens, such as ("message", "Fire reported !"); returns the function that stops listening. */
	events?(fn: (kind: string, text: string) => void): () => void;
}

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** The rectangle of `map` (a row at a time, the world's width) that `r` covers once cut to the map. */
export function cutTiles(map: Uint16Array, x = 0, y = 0, w: number = World.WIDTH, h: number = World.HEIGHT): Tiles {
	const r = clipRegion({ x, y, w, h });
	const tiles = new Uint16Array(r.w * r.h);
	for (let j = 0; j < r.h; j++) tiles.set(map.subarray((r.y + j) * World.WIDTH + r.x, (r.y + j) * World.WIDTH + r.x + r.w), j * r.w);
	return { x: r.x, y: r.y, w: r.w, h: r.h, tiles };
}

/**
 * A city file as a SimCity that does not run: its state, map and settings read and changed, saved
 * and loaded. A file keeps no name, level or disaster setting, and no evaluation or demand.
 */
export class FileCity implements SimCity {
	readonly implementation = "file";
	readonly can: ReadonlySet<Capability> = new Set<Capability>(["state", "tiles", "tile", "set", "save", "load"]);
	city: City;

	constructor(bytes?: Uint8Array, public name = "") {
		this.city = bytes ? readCity(bytes) : emptyCity();
	}

	async state(): Promise<CityState> {
		const c = this.city;
		const year = cityYear(c);
		const month = cityMonth(c);
		const pct = (v: number) => Math.round(v * 100);
		return {
			name: this.name,
			year,
			date: `${MONTHS[month]} ${year}`,
			month,
			funds: c.funds,
			tax: c.tax,
			speed: c.speed,
			level: null,
			disasters: null,
			autoBudget: c.autoBudget,
			autoBulldoze: c.autoBulldoze,
			autoGoto: c.autoGoto,
			sound: c.sound,
			funding: { fire: pct(c.funding.fire), police: pct(c.funding.police), road: pct(c.funding.road) },
			demand: null,
			evaluation: null,
			message: null,
		};
	}

	async tiles(x?: number, y?: number, w?: number, h?: number): Promise<Tiles> {
		return cutTiles(this.city.map, x, y, w, h);
	}

	async tile(x: number, y: number, value?: number): Promise<number> {
		const r = clipRegion({ x, y, w: 1, h: 1 });
		if (r.clipped) throw new Error(`(${x}, ${y}) is off the map, ${World.WIDTH} by ${World.HEIGHT}`);
		const i = r.y * World.WIDTH + r.x;
		if (value != null) this.city.map[i] = value & 0xffff;
		return this.city.map[i] as number;
	}

	async set(what: Setting, value: SettingValue): Promise<void> {
		const c = this.city;
		if (what === "name") {
			this.name = String(value);
			return;
		}
		const n = settingNumber(what, value);
		switch (what) {
			case "year":
				c.cityTime = (n - World.STARTING_YEAR) * 48 + (c.cityTime % 48);
				return;
			case "funds":
				c.funds = n;
				return;
			case "tax":
				c.tax = n;
				return;
			case "speed":
				c.speed = n;
				return;
			case "autoBudget":
			case "autoBulldoze":
			case "autoGoto":
			case "sound":
				c[what] = n !== 0;
				return;
			case "fireFund":
				c.funding.fire = n / 100;
				return;
			case "policeFund":
				c.funding.police = n / 100;
				return;
			case "roadFund":
				c.funding.road = n / 100;
				return;
		}
		throw new Error(`a city file does not keep ${what}`);
	}

	async save(): Promise<Uint8Array> {
		return writeCity(this.city);
	}

	async load(bytes: Uint8Array, name = this.name): Promise<void> {
		this.city = readCity(bytes);
		this.name = name;
	}
}
