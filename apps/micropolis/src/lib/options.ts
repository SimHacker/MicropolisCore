/**
 * The city's options, as the Tcl/Tk version's Options menu had them, and its disasters, as its
 * Disasters menu did. Plain data with the engine calls that read and set them, usable from the
 * command list (and so from the CLI) as well as from panels. Labels are English fallbacks with
 * the tokens `options.<id>.label` and `disasters.<id>.label` (I18N.md).
 */
import type { Micropolis } from '../types/micropolisengine.d.js';

export interface CityOption {
	id: string;
	label: string;
	about: string;
	get(m: Micropolis): boolean;
	set(m: Micropolis, on: boolean): void;
}

export const OPTIONS: readonly CityOption[] = [
	{ id: 'auto-budget', label: 'Auto Budget', about: 'The city sets its own funding each year', get: (m) => m.autoBudget, set: (m, v) => m.setAutoBudget(v) },
	{ id: 'auto-bulldoze', label: 'Auto Bulldoze', about: 'Building clears trees and rubble in the way', get: (m) => m.autoBulldoze, set: (m, v) => m.setAutoBulldoze(v) },
	{ id: 'auto-goto', label: 'Auto Goto', about: 'The map slides to where something happens', get: (m) => m.autoGoto, set: (m, v) => m.setAutoGoto(v) },
	{ id: 'disasters', label: 'Disasters', about: 'Disasters happen on their own', get: (m) => m.enableDisasters, set: (m, v) => m.setEnableDisasters(v) },
	{ id: 'sound', label: 'City Sounds', about: 'The city makes its own sounds: sirens, horns, explosions', get: (m) => m.enableSound, set: (m, v) => m.setEnableSound(v) },
	{ id: 'animation', label: 'Animation', about: 'Tiles animate: traffic, smoke, water', get: (m) => m.doAnimation, set: (m, v) => m.setDoAnimation(v) },
	{ id: 'messages', label: 'Messages', about: 'The city tells you what it needs', get: (m) => m.doMessages, set: (m, v) => m.setDoMessages(v) },
	{ id: 'notices', label: 'Notices', about: 'Important events are announced', get: (m) => m.doNotices, set: (m, v) => m.setDoNotices(v) },
];

export const OPTION_BY_ID: Record<string, CityOption> = Object.fromEntries(OPTIONS.map((o) => [o.id, o]));

export interface Disaster {
	id: string;
	label: string;
	make(m: Micropolis): void;
}

/** In the order of the Tk version's Disasters menu. */
export const DISASTERS: readonly Disaster[] = [
	{ id: 'monster', label: 'Monster', make: (m) => m.makeMonster() },
	{ id: 'fire', label: 'Fire', make: (m) => m.makeFire() },
	{ id: 'flood', label: 'Flood', make: (m) => m.makeFlood() },
	{ id: 'meltdown', label: 'Meltdown', make: (m) => m.makeMeltdown() },
	{ id: 'tornado', label: 'Tornado', make: (m) => m.makeTornado() },
	{ id: 'earthquake', label: 'Earthquake', make: (m) => m.makeEarthquake() },
];

export const GAME_LEVELS = [
	{ value: 0, label: 'Easy' },
	{ value: 1, label: 'Medium' },
	{ value: 2, label: 'Hard' },
] as const;
