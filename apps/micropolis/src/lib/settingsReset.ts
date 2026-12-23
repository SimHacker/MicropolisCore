/**
 * Putting things back as a new player finds them.
 *
 * - The interface: everything this browser keeps for you (the panels, the tool palette, the
 *   minimap's overlay, the tile set, sound, the voice). Saved games are not touched. Cleared, the
 *   page reloads and starts fresh. `?reset` in the address does this before the game starts
 *   (src/app.html), then drops itself from the address.
 * - The options: the city's own (auto budget, disasters, sounds...), to the engine's starting
 *   values (options.ts, `normal`), and the tile set to Classic. The level is left alone: it
 *   changes the game.
 */
import { OPTIONS } from './options';
import type { Micropolis } from '../types/micropolisengine.d.js';

/** What this browser keeps for the interface. The same list is in src/app.html, for ?reset. */
export const INTERFACE_KEYS = [
	'micropolis-sound',
	'micropolis-stack',
	'micropolis-tools-shown',
	'micropolis-tools-width',
	'micropolis-map-overlay',
	'micropolis-tile-set',
	'micropolis-strip-height',
	'micropolis-graph-histories-folded',
	'cabinet-voice',
	'cabinet-voice-you',
	'cabinet-voice-volume',
	'cabinet-voice-rate',
	'cabinet-voice-pitch',
] as const;

export function resetInterface(): void {
	try {
		for (const k of INTERFACE_KEYS) localStorage.removeItem(k);
	} catch {
		/* private mode: nothing kept */
	}
	location.reload();
}

/** The city's options to their starting values. */
export function resetOptions(m: Micropolis): void {
	for (const o of OPTIONS) o.set(m, o.normal);
}
