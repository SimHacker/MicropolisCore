/**
 * The speeds a person chooses from, as data: each one sets every parameter that makes the city
 * go faster or slower, together. The Tcl/Tk version split this into a Speed menu (the engine's
 * own speed, 1 to 3: how many of the simulator's ticks do work) and a Priority menu (the delay
 * between ticks and how many to run at once); here one choice sets all of them, so a short delay
 * always comes with the engine at full speed.
 *
 * - `engineSpeed`: the engine's setSpeed, 1 to 3. At 1 one tick in five does work, at 2 one in
 *   three, at 3 every one.
 * - `ticksPerSecond`: how often the page ticks the engine. Animation runs at this rate, so even
 *   the slow speeds tick often enough to animate smoothly.
 * - `passes`: how many simulation steps each working tick runs (setPasses).
 *
 * Steps a second = ticksPerSecond × passes × (1/5, 1/3 or 1 for engineSpeed 1, 2, 3).
 * Labels are English fallbacks; each has the translation token `speeds.<id>.label` (I18N.md).
 */

export interface SpeedSetting {
	id: string;
	label: string;
	engineSpeed: 1 | 2 | 3;
	ticksPerSecond: number;
	passes: number;
	/** Its key, as the keyboard and the palette show it. */
	key: string;
}

/** Nine notches, slowest first, on the keys 1 to 9; 0 pauses. Each runs about twice the last. */
export const SPEEDS: readonly SpeedSetting[] = [
	{ id: 'super-slow', label: 'Super Slow', engineSpeed: 1, ticksPerSecond: 30, passes: 1, key: '1' },
	{ id: 'slow', label: 'Slow', engineSpeed: 2, ticksPerSecond: 30, passes: 1, key: '2' },
	{ id: 'normal', label: 'Normal', engineSpeed: 3, ticksPerSecond: 30, passes: 1, key: '3' },
	{ id: 'fast', label: 'Fast', engineSpeed: 3, ticksPerSecond: 60, passes: 1, key: '4' },
	{ id: 'faster', label: 'Faster', engineSpeed: 3, ticksPerSecond: 60, passes: 2, key: '5' },
	{ id: 'very-fast', label: 'Very Fast', engineSpeed: 3, ticksPerSecond: 60, passes: 4, key: '6' },
	{ id: 'super-fast', label: 'Super Fast', engineSpeed: 3, ticksPerSecond: 60, passes: 8, key: '7' },
	{ id: 'ultra-fast', label: 'Ultra Fast', engineSpeed: 3, ticksPerSecond: 60, passes: 20, key: '8' },
	{ id: 'flat-out', label: 'Flat Out', engineSpeed: 3, ticksPerSecond: 60, passes: 50, key: '9' },
];

export const DEFAULT_SPEED_ID = 'normal';

export const speedToken = (s: SpeedSetting): string => `speeds.${s.id}.label`;

export function speedById(id: string | undefined): SpeedSetting {
	return SPEEDS.find((s) => s.id === id) ?? SPEEDS.find((s) => s.id === DEFAULT_SPEED_ID)!;
}

/** Simulation steps a second at a speed. */
export function stepsPerSecond(s: SpeedSetting): number {
	const share = s.engineSpeed === 3 ? 1 : s.engineSpeed === 2 ? 1 / 3 : 1 / 5;
	return s.ticksPerSecond * s.passes * share;
}
