/**
 * The city's options, as the Tcl/Tk version's Options menu had them, and its disasters, as its
 * Disasters menu did. Plain data with the engine calls that read and set them, usable from the
 * command list (and so from the CLI) as well as from panels. Labels are English fallbacks with
 * the tokens `options.<id>.label` and `disasters.<id>.label` (I18N.md).
 */
import type { Micropolis } from '../types/micropolisengine.d.js';

export interface CityOption {
	id: string;
	/** Its value when the engine starts a city: what Reset Options puts back. */
	normal: boolean;
	label: string;
	about: string;
	get(m: Micropolis): boolean;
	set(m: Micropolis, on: boolean): void;
}

export const OPTIONS: readonly CityOption[] = [
	{ id: 'auto-budget', normal: true, label: 'Auto Budget', about: 'The city sets its own funding each year', get: (m) => m.autoBudget, set: (m, v) => m.setAutoBudget(v) },
	{ id: 'auto-bulldoze', normal: true, label: 'Auto Bulldoze', about: 'Building clears trees and rubble in the way', get: (m) => m.autoBulldoze, set: (m, v) => m.setAutoBulldoze(v) },
	{ id: 'auto-goto', normal: false, label: 'Auto Goto', about: 'The map slides to where something happens', get: (m) => m.autoGoto, set: (m, v) => m.setAutoGoto(v) },
	{ id: 'disasters', normal: true, label: 'Disasters', about: 'Disasters happen on their own', get: (m) => m.enableDisasters, set: (m, v) => m.setEnableDisasters(v) },
	{ id: 'sound', normal: false, label: 'City Sounds', about: 'The city makes its own sounds: sirens, horns, explosions', get: (m) => m.enableSound, set: (m, v) => m.setEnableSound(v) },
	{ id: 'animation', normal: true, label: 'Animation', about: 'Tiles animate: traffic, smoke, water', get: (m) => m.doAnimation, set: (m, v) => m.setDoAnimation(v) },
	{ id: 'messages', normal: true, label: 'Messages', about: 'The city tells you what it needs', get: (m) => m.doMessages, set: (m, v) => m.setDoMessages(v) },
	{ id: 'notices', normal: true, label: 'Notices', about: 'Important events are announced', get: (m) => m.doNotices, set: (m, v) => m.setDoNotices(v) },
];

export const OPTION_BY_ID: Record<string, CityOption> = Object.fromEntries(OPTIONS.map((o) => [o.id, o]));

/**
 * What came of asking for a disaster. It happens, or it cannot happen now and says why. `busy`
 * means one is already going (the monster, a tornado): there is only one at a time, and the one
 * going is left alone rather than cut short.
 */
export type DisasterOutcome = { ok: true } | { ok: false; why: string; busy?: boolean };

export interface Disaster {
	id: string;
	label: string;
	/** `map` is the engine's map, `height` cells to a column: cell (x, y) at x × height + y. */
	make(m: Micropolis, map: Uint16Array | null, height: number): DisasterOutcome;
}

const LOMASK = 0x3ff;
/** The engine's tile numbers and sprite types used here (tile.h, sprite.h). */
const NUCLEAR = 816;
const DIRT = 0;
const WATER_LOW = 2;
const WATER_HIGH = 20;
const FLOOD = 48;
const BULLBIT = 0x1000;
const BURNBIT = 0x2000;
const MESSAGE_FLOODING_REPORTED = 42;

/**
 * Start a flood where the engine found no shore: on ground that can flood (bare, or anything
 * that can burn and be bulldozed), beside water if there is any, else anywhere.
 */
function floodAnywhere(m: Micropolis, map: Uint16Array, height: number): DisasterOutcome {
	const width = Math.floor(map.length / height);
	const floodable = (c: number) => c === DIRT || (c & (BULLBIT | BURNBIT)) === (BULLBIT | BURNBIT);
	const water = (x: number, y: number) => {
		if (x < 0 || y < 0 || x >= width || y >= height) return false;
		const t = map[x * height + y]! & LOMASK;
		return t >= WATER_LOW && t <= WATER_HIGH;
	};
	const shore: [number, number][] = [];
	const ground: [number, number][] = [];
	for (let x = 0; x < width; x++)
		for (let y = 0; y < height; y++) {
			if (!floodable(map[x * height + y]!)) continue;
			ground.push([x, y]);
			if (water(x - 1, y) || water(x + 1, y) || water(x, y - 1) || water(x, y + 1)) shore.push([x, y]);
		}
	const from = shore.length ? shore : ground;
	if (!from.length) return { ok: false, why: 'There is nowhere here that can flood' };
	const [x, y] = from[Math.floor(Math.random() * from.length)]!;
	m.setTile(x, y, FLOOD);
	(m as unknown as { floodCount: number }).floodCount = 30;
	m.sendMessage(MESSAGE_FLOODING_REPORTED, x, y, true, true);
	return { ok: true };
}
const SPRITE_MONSTER = 5;
const SPRITE_TORNADO = 6;

const spriteAbout = (m: Micropolis, type: number): boolean => {
	try {
		return ((m.getActiveSprites() as { type: number; frame: number }[]) ?? []).some((s) => s.type === type && s.frame !== 0);
	} catch {
		return false;
	}
};

/** A quick sum of the map, to tell whether an attempt changed anything. */
const mapSum = (map: Uint16Array | null): number => {
	if (!map) return 0;
	let h = 0;
	for (let i = 0; i < map.length; i++) h = (h * 31 + map[i]!) | 0;
	return h;
};

/**
 * The engine tries a fire or a flood at a few random places and gives up quietly; asked by a
 * person, it is tried until it takes, or until it is clear nothing can.
 */
function untilItTakes(map: Uint16Array | null, tries: number, attempt: () => void, why: string): DisasterOutcome {
	if (!map) {
		attempt();
		return { ok: true };
	}
	const before = mapSum(map);
	for (let i = 0; i < tries; i++) {
		attempt();
		if (mapSum(map) !== before) return { ok: true };
	}
	return { ok: false, why };
}

const ok: DisasterOutcome = { ok: true };

/** In the order of the Tk version's Disasters menu. */
export const DISASTERS: readonly Disaster[] = [
	{
		id: 'monster',
		label: 'Monster',
		make: (m) => {
			if (spriteAbout(m, SPRITE_MONSTER)) return { ok: false, busy: true, why: 'The monster is still about' };
			m.makeMonster();
			return ok;
		},
	},
	{ id: 'fire', label: 'Fire', make: (m, map) => untilItTakes(map, 40, () => m.makeFire(), 'Nothing here will burn') },
	{
		id: 'flood',
		label: 'Flood',
		make: (m, map, height) => {
			const out = untilItTakes(map, 20, () => m.makeFlood(), '');
			return out.ok || !map ? out : floodAnywhere(m, map, height);
		},
	},
	{
		id: 'meltdown',
		label: 'Meltdown',
		make: (m, map) => {
			if (map && !map.some((c) => (c & LOMASK) === NUCLEAR)) return { ok: false, why: 'There is no nuclear power plant to melt down' };
			m.makeMeltdown();
			return ok;
		},
	},
	{
		id: 'tornado',
		label: 'Tornado',
		make: (m) => {
			if (spriteAbout(m, SPRITE_TORNADO)) return { ok: false, busy: true, why: 'The tornado is still about' };
			m.makeTornado();
			return ok;
		},
	},
	{
		id: 'earthquake',
		label: 'Earthquake',
		make: (m) => {
			m.makeEarthquake();
			return ok;
		},
	},
];

export const GAME_LEVELS = [
	{ value: 0, label: 'Easy' },
	{ value: 1, label: 'Medium' },
	{ value: 2, label: 'Hard' },
] as const;
