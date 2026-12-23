/**
 * The egg: Zap, SimCity's hidden cellular automata, which run on the city's tiles. The engine runs
 * them instead of the city while `heatSteps` is above 0 (Micropolis::simHeat in micropolis.cpp):
 *
 * - **Melt** (`heatRule` 0, HEAT in the code): each tile becomes the sum of its eight neighbours
 *   plus the flow, over eight, with the remainder carried on. The city runs together like wax.
 * - **Eco** (`heatRule` 1, ECO in the code): Brian's Brain where enough neighbours are on,
 *   anti-life where not, on the tiles' low bits, shifted by the flow.
 *
 * The flow (`heatFlow`) is added at every tile, every step: the frob. The edges (`heatWrap`) say
 * whether each step reads the last one and what is beyond the map's edge. The tile map offset
 * shifts every tile number, and the renderer shifts them back as it draws (`tileRotate`), so the
 * city looks the same until the rule works on the shifted numbers. Stop puts the tile numbers
 * back and the city simulation goes on, on whatever the zap left.
 */
import type { MicropolisSimulator } from './MicropolisSimulator';
import type { TileRenderer } from '@micropolis/tile-renderer';
import { MEGA_SECONDS, setMegaSeconds, shakeEnvelope } from './shake';

export type MeltRule = 'melt' | 'eco';
export const RULES: { id: MeltRule; label: string; about: string }[] = [
	{ id: 'melt', label: 'Melt', about: 'Each tile becomes the average of its neighbours, plus the flow: the city runs together like wax' },
	{ id: 'eco', label: 'Eco', about: "Brian's Brain where enough neighbours are on, anti-life where not: patterns that crawl" },
];

export type MeltEdges = 'wrap' | 'fixed' | 'repeat' | 'wrap-only' | 'none';
export const EDGES: { id: MeltEdges; wrap: number; label: string; about: string }[] = [
	{ id: 'wrap', wrap: 3, label: 'Wrap round', about: 'Each step reads the last; what leaves one edge comes in the other' },
	{ id: 'fixed', wrap: 1, label: 'Fixed edges', about: 'Each step reads the last; beyond the edges stays as it was' },
	{ id: 'repeat', wrap: 4, label: 'Edges repeat', about: 'Each step reads the last; beyond each edge is the edge again' },
	{ id: 'wrap-only', wrap: 2, label: 'Wrap, no reread', about: 'Edges wrap, but each step reads the same old tiles' },
	{ id: 'none', wrap: 0, label: 'No reread', about: 'Each step reads the same old tiles: it settles at once' },
];

export const FLOW_MAX = 128;
/** Tile numbers the offset can shift by: one tile set's worth. */
export const OFFSETS = 960;
export const STEPS_MAX = 10;

export interface EggState {
	melting: boolean;
	rule: MeltRule;
	flow: number;
	edges: MeltEdges;
	steps: number;
	offset: number;
	/** The mega earthquake's energy, 1 to 10, and how long it lasts, in seconds. */
	quakeEnergy: number;
	quakeSeconds: number;
	/** A mega earthquake is shaking now. */
	quaking: boolean;
}

/**
 * Plain, not a rune, so the commands that change it run in the CLI too; the panel listens
 * (`onEgg`) and keeps its own reactive copy.
 */
export const egg: EggState = { melting: false, rule: 'melt', flow: -7, edges: 'wrap', steps: 1, offset: 0, quakeEnergy: 10, quakeSeconds: MEGA_SECONDS, quaking: false };
const listeners = new Set<(e: EggState) => void>();
/** Be told whenever the eggs' state changes; returns the function that stops it. */
export function onEgg(fn: (e: EggState) => void): () => void {
	listeners.add(fn);
	fn({ ...egg });
	return () => void listeners.delete(fn);
}
const changed = () => listeners.forEach((fn) => fn({ ...egg }));

/** The panel's view of the engine, when it opens. */
export function readEgg(sim: MicropolisSimulator | null | undefined, renderer?: TileRenderer<unknown> | null): void {
	const m = sim?.micropolis;
	if (!m) return;
	egg.melting = m.heatSteps > 0;
	egg.rule = m.heatRule === 1 ? 'eco' : 'melt';
	if (renderer) egg.offset = renderer.tileRotate;
	egg.flow = m.heatFlow;
	egg.edges = EDGES.find((e) => e.wrap === m.heatWrap)?.id ?? 'wrap';
	if (m.heatSteps > 0) egg.steps = m.heatSteps;
	changed();
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(n)));

export function setFlow(sim: MicropolisSimulator, flow: number): void {
	egg.flow = clamp(flow, -FLOW_MAX, FLOW_MAX);
	sim.micropolis!.heatFlow = egg.flow;
	changed();
}

export function setEdges(sim: MicropolisSimulator, edges: MeltEdges): void {
	egg.edges = edges;
	sim.micropolis!.heatWrap = EDGES.find((e) => e.id === edges)!.wrap;
	changed();
}

export function setSteps(sim: MicropolisSimulator, steps: number): void {
	egg.steps = clamp(steps, 1, STEPS_MAX);
	if (egg.melting) sim.micropolis!.heatSteps = egg.steps;
	changed();
}

/**
 * Shift every tile number by `offset`, drawn back as it was: the rule then works on the shifted
 * numbers. Applied when the zap starts, and at once while it runs.
 */
export function setOffset(sim: MicropolisSimulator, renderer: TileRenderer<unknown> | null | undefined, offset: number): void {
	egg.offset = ((Math.round(offset) % OFFSETS) + OFFSETS) % OFFSETS;
	if (egg.melting && renderer) shift(sim, renderer, egg.offset);
	changed();
}

function shift(sim: MicropolisSimulator, renderer: TileRenderer<unknown>, to: number): void {
	if (renderer.tileRotate) sim.rotateMapTiles(renderer.tileRotate);
	renderer.tileRotate = to;
	shifted = to ? renderer : null;
	if (to) sim.rotateMapTiles(-to);
	sim.render();
}

/** The renderer a zap last shifted, so a new city can be drawn without its offset. */
let shifted: TileRenderer<unknown> | null = null;

/**
 * A new city replaced the map (loaded, generated, a snapshot): its tiles were never shifted, so
 * the drawing offset goes to 0 and any zap ends, without shifting the new tiles back.
 */
export function cityReplaced(sim: MicropolisSimulator | null | undefined): void {
	if (shifted) shifted.tileRotate = 0;
	shifted = null;
	const m = sim?.micropolis;
	if (m) m.heatSteps = 0;
	if (egg.melting) {
		egg.melting = false;
		changed();
	}
}

/** Start zapping with a rule, or switch rule while it runs. */
export function melt(sim: MicropolisSimulator, rule: MeltRule, renderer?: TileRenderer<unknown> | null): void {
	const m = sim.micropolis!;
	egg.rule = rule;
	if (!egg.melting && renderer) shift(sim, renderer, egg.offset);
	m.heatRule = rule === 'eco' ? 1 : 0;
	m.heatFlow = egg.flow;
	m.heatWrap = EDGES.find((e) => e.id === egg.edges)!.wrap;
	m.heatSteps = egg.steps;
	egg.melting = true;
	sim.render();
	changed();
}

/** Stop melting: the tile numbers back as drawn, and the city simulation goes on. */
export function stopMelt(sim: MicropolisSimulator, renderer: TileRenderer<unknown> | null | undefined): void {
	const m = sim.micropolis!;
	if (renderer?.tileRotate) {
		sim.rotateMapTiles(renderer.tileRotate);
		renderer.tileRotate = 0;
	}
	shifted = null;
	m.heatSteps = 0;
	egg.melting = false;
	sim.render();
	changed();
}

/** Money cheats: amounts to add to the city's funds, and the most it can hold. */
export const GIFTS = [10_000, 100_000, 1_000_000];
export const FUNDS_MAX = 2_000_000_000;

/** Add money to the city's funds (or take it away, with a negative amount). */
export function addFunds(sim: MicropolisSimulator, amount: number): number {
	const m = sim.micropolis!;
	const funds = Math.max(0, Math.min(FUNDS_MAX, Number(m.totalFunds) + Math.round(amount)));
	m.setFunds(funds);
	sim.render();
	return funds;
}

/** SimCity's cheat, by its name: $10,000, and one time in four an earthquake to pay for it. */
export const FUND = 10_000;
export function fund(sim: MicropolisSimulator, random = Math.random): { funds: number; quake: boolean } {
	const funds = addFunds(sim, FUND);
	const quake = random() < 0.25;
	if (quake) sim.micropolis!.makeEarthquake();
	return { funds, quake };
}

const quakeListeners = new Set<(strength: number) => void>();
const rumbleListeners = new Set<(level: number) => void>();
/** Be told, every moment of a mega earthquake, how loud its rumble is (0 to 1). */
export function onRumble(fn: (level: number) => void): () => void {
	rumbleListeners.add(fn);
	return () => void rumbleListeners.delete(fn);
}

/** Be told when a mega earthquake starts, to shake every view; returns the function that stops it. */
export function onMegaQuake(fn: (strength: number) => void): () => void {
	quakeListeners.add(fn);
	return () => void quakeListeners.delete(fn);
}

export function setQuakeEnergy(energy: number): void {
	egg.quakeEnergy = clamp(energy, 1, 10);
	changed();
}
export function setQuakeSeconds(seconds: number): void {
	egg.quakeSeconds = clamp(seconds, 3, 30);
	changed();
}
/** How to stop the mega earthquake shaking now, while one is. */
let ending: (() => void) | null = null;

/**
 * Stop the mega earthquake at once, as if it had never been, except for what it has already
 * broken and set on fire: so it can be given in short shots.
 */
export function stopQuake(): void {
	ending?.();
}

/** The mega earthquake's strength for its energy: past MEGA_QUAKE in shake.ts, up to 6000. */
export const megaStrength = (energy: number): number => 2000 + 400 * energy;
const LOMASK = 0x3ff;
const WATER_HIGH = 20;
const RUBBLE = 44;
const FIRE = 56;
const ANIMBIT = 0x0800;
const BULLBIT = 0x1000;

/**
 * Everything goes, as the ground shakes: the engine's own quake starts it (its message, its
 * notice), every view shakes far harder and longer, and while it shakes fires and rubble are
 * scattered over the city, faster as it pounds harder. When it is over every tile that is not
 * water or bare ground is rubble or burning embers, and nothing solid is left. Returns how many
 * tiles go.
 */
export function megaQuake(
	sim: MicropolisSimulator,
	random = Math.random,
	every: (fn: () => void, ms: number) => unknown = setInterval,
	stop: (timer: any) => void = clearInterval,
	now: () => number = () => Date.now(),
): number {
	const m = sim.micropolis!;
	const map = sim.mapData;
	const seconds = egg.quakeSeconds;
	// How much of the city falls: a third at energy 1, all of it at 10.
	const share = 0.3 + (0.7 * (egg.quakeEnergy - 1)) / 9;
	setMegaSeconds(seconds);
	egg.quaking = true;
	changed();
	m.makeEarthquake();
	quakeListeners.forEach((fn) => fn(megaStrength(egg.quakeEnergy)));
	if (!map) {
		const t = setTimeout(() => {
			ending = null;
			egg.quaking = false;
			changed();
		}, seconds * 1000);
		ending = () => {
			clearTimeout(t);
			ending = null;
			egg.quaking = false;
			quakeListeners.forEach((fn) => fn(0));
			changed();
		};
		return 0;
	}
	// The solid tiles, in a random order: the order they fall in.
	const solid: number[] = [];
	for (let i = 0; i < map.length; i++) if ((map[i]! & LOMASK) > WATER_HIGH) solid.push(i);
	for (let i = solid.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[solid[i], solid[j]] = [solid[j]!, solid[i]!];
	}
	// How much has fallen by `t` seconds: the shake's force, added up, so the city goes as hard as it pounds.
	const STEP = 0.05;
	const area = Array.from({ length: Math.ceil(seconds / STEP) }, (_, k) => shakeEnvelope(k * STEP, seconds)).reduce((a, b) => a + b, 0);
	const fallen = (t: number) => {
		let sum = 0;
		for (let k = 0; k * STEP < Math.min(t, seconds); k++) sum += shakeEnvelope(k * STEP, seconds);
		return share * (t >= seconds ? 1 : sum / area);
	};
	const begun = now();
	let done = 0;
	let rumbled = -1;
	let timer: unknown;
	// Stopped early (stopQuake): no more falls, no more shaking, and what fell stays fallen.
	ending = () => {
		stop(timer);
		ending = null;
		egg.quaking = false;
		quakeListeners.forEach((fn) => fn(0));
		changed();
	};
	const fall = () => {
		const t = (now() - begun) / 1000;
		// The rumble: a low one every 0.8 seconds, as loud as the shake is then.
		if (t - rumbled >= 0.8 && t < seconds) {
			rumbled = t;
			const level = shakeEnvelope(t, seconds);
			rumbleListeners.forEach((fn) => fn(level));
		}
		const want = Math.floor(solid.length * fallen(t));
		for (; done < want; done++) {
			const i = solid[done]!;
			if ((map[i]! & LOMASK) <= WATER_HIGH) continue;
			// More fire while it pounds, so the city burns as it falls; rubble and embers after.
			const burn = random() < 0.15 + 0.3 * shakeEnvelope(t, seconds);
			map[i] = burn ? (FIRE + Math.floor(random() * 8)) | ANIMBIT : (RUBBLE + Math.floor(random() * 4)) | BULLBIT;
		}
		sim.syncMapViews();
		sim.render();
		if (t >= seconds) {
			stop(timer);
			ending = null;
			egg.quaking = false;
			changed();
		}
	};
	timer = every(fall, 100);
	return Math.floor(solid.length * share);
}
