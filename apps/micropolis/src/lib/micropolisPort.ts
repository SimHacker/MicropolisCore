/**
 * The way in from outside, for a page that frames this one: the Machine Room's Micropolis cabinet,
 * as its Sketchpad cabinet frames Alex Warth's program through a port (WWSFF
 * apps/ties/src/lib/sketchpad/port.svelte.js). On `window.micropolisPort` in this page:
 *
 * - `take()` and `put(files)`: a snapshot, as the room's snapshots panel asks for one. Its sidecar
 *   holds the whole interface as a saved game does (`ui`: panels, palette, tile set, overlay,
 *   view, tool, speed) and the recent messages, so putting it back puts back the screen too.
 * - `commands`: the command bus, to dispatch, list or subscribe; `log`: what it has carried out,
 *   in simulator ticks, as a stream.
 * - `ticks()`: the simulator's clock.
 * - `restart(seed)` and `step(n)`: for a replayable run (the social preview image, tests). `restart`
 *   pauses, seeds the engine's random numbers and loads the starting city again at tick 0; `step`
 *   runs the simulator n ticks at once, as the clock would, then draws.
 *
 * A page on another site that frames this one (the Machine Room at hyperties.org frames
 * micropolisweb.com) can't reach `window.micropolisPort`, so the same calls also come by message:
 * `{ micropolis: 'call', id, method, args }` from an allowed origin, answered with
 * `{ micropolis: 'reply', id, ok, result }` or `{ ..., ok: false, error }`. Methods: take, put,
 * ticks, stats, restart, step, dispatch (a command id and its context). When the port is installed in a
 * frame, it tells the parent `{ micropolis: 'ready' }`. Once a parent has called, each city message is
 * sent to it too, as `{ micropolis: 'event', kind: 'message', message }`.
 *
 * Design: documentation/designs/micropolis-machine-room/CABINET.md.
 */
import { speedById } from './speeds';
import type { CommandBus, CommandLog } from '@hyperties/commands';
import type { MicropolisSimulator } from './MicropolisSimulator';
import { restoreSnapshot, takeSnapshot, type CitySidecar, type Files } from './snapshot';
import { applyGame, currentGame } from './gameState.svelte';
import { micropolisReactive } from './MicropolisReactive.svelte';
import { messageText } from './engineMessages';
import type { MicropolisGame } from './gameFile';

export interface MicropolisPort {
	take(): { cycles: number; files: Files };
	put(files: Files | Map<string, Uint8Array>): CitySidecar;
	commands: CommandBus;
	log: CommandLog;
	ticks(): number;
	restart(seed: number): void;
	step(n: number): void;
	/** The city's numbers now, from the engine: for scripts (Snap!'s url block) and readouts. */
	stats(): CityStats;
	/** Be told of each city message as it comes ("Fire reported!"); returns the function that stops it. */
	onMessage(fn: (m: CityMessage) => void): () => void;
}

export interface CityMessage {
	/** The engine's message number (engineMessages.ts) and its words. */
	index: number;
	text: string;
	/** Where it happened, in tiles, or -1. */
	x: number;
	y: number;
	important: boolean;
	year: number;
	month: number;
}

export interface CityStats {
	name: string;
	ticks: number;
	year: number;
	/** 1 to 12. */
	month: number;
	funds: number;
	population: number;
	score: number;
	tax: number;
	paused: boolean;
}

export function installMicropolisPort(
	sim: MicropolisSimulator,
	commands: CommandBus,
	log: CommandLog,
	view: { get(): CitySidecar['view'] | null; set(v: NonNullable<CitySidecar['view']>): void; tool(): string },
): MicropolisPort {
	const port: MicropolisPort = {
		take() {
			const v = view.get();
			return takeSnapshot(sim.micropolisengine!, sim.micropolis!, sim.ticks, {
				...(v ? { view: v } : {}),
				tool: view.tool(),
				speed: sim.speed.id,
				paused: sim.paused,
				...interfaceNow(),
			});
		},
		put(given) {
			// A shelf hands over a Map of its files; a script, pairs. Either is the same snapshot.
			const files: Files = given instanceof Map ? [...given] : given;
			const { header, sidecar } = restoreSnapshot(sim.micropolisengine!, sim.micropolis!, files);
			sim.ticks = header.cycles;
			if (sidecar.view) view.set(sidecar.view);
			if (sidecar.speed) sim.setSpeed(speedById(sidecar.speed));
			if (sidecar.ui) applyGame({ ui: sidecar.ui } as MicropolisGame);
			sim.syncMapViews();
			sim.render();
			return sidecar;
		},
		commands,
		log,
		ticks: () => sim.ticks,
		onMessage(fn) {
			return micropolisReactive.onCityMessage((m) => fn({ ...m, month: m.month + 1, text: messageText(m.index) }));
		},
		stats() {
			const m = sim.micropolis!;
			return {
				name: String(m.cityName),
				ticks: sim.ticks,
				year: Number(m.cityYear),
				month: Number(m.cityMonth) + 1,
				funds: Number(m.totalFunds),
				population: Number(m.cityPop),
				score: Number(m.cityScore),
				tax: Number(m.cityTax),
				paused: sim.paused,
			};
		},
		restart(seed) {
			sim.setPaused(true);
			const m = sim.micropolis!;
			// Loading scans the map with the engine's random numbers, so seed before and after.
			m.seedRandom(seed);
			m.loadCity(sim.cityFileName);
			m.seedRandom(seed);
			// The counters the engine keeps across cities, which pace its phases.
			m.speedCycle = 0;
			m.simLoops = 0;
			sim.ticks = 0;
			sim.syncMapViews();
			sim.drawViews();
		},
		step(n) {
			const m = sim.micropolis!;
			// The engine parks its speed while it thinks it is paused: run as running, then pause again.
			const wasPaused = m.simPaused;
			m.simPaused = false;
			m.setSpeed(sim.speed.engineSpeed);
			m.setPasses(sim.speed.passes);
			for (let i = 0; i < n; i++) {
				if (sim.ticks % (sim.speed?.every ?? 1) === 0) m.simTick();
				sim.ticks += 1;
				m.animateTiles();
			}
			m.simPaused = wasPaused;
			sim.syncMapViews();
			sim.drawViews();
		},
	};
	(globalThis as unknown as { micropolisPort?: MicropolisPort }).micropolisPort = port;
	listenForFramers(port);
	return port;
}

/** The interface and recent messages, as a saved game keeps them. */
function interfaceNow(): Pick<MicropolisGame, 'ui' | 'messages'> {
	const { ui, messages } = currentGame('', 'snapshot');
	return { ui, messages };
}

/** The sites allowed to drive this page from a parent frame. */
export function mayFrame(origin: string): boolean {
	try {
		const { hostname, protocol } = new URL(origin);
		if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
		return protocol === 'https:' && (hostname === 'hyperties.org' || hostname.endsWith('.hyperties.org'));
	} catch {
		return false;
	}
}

let listening = false;
let heard = false;

/** Answer the port's calls by message, from the allowed sites, and say so to the parent. */
function listenForFramers(port: MicropolisPort): void {
	if (typeof window === 'undefined' || listening) return;
	listening = true;
	window.addEventListener('message', async (event: MessageEvent) => {
		const call = event.data;
		if (!call || call.micropolis !== 'call' || !mayFrame(event.origin) || !event.source) return;
		const answer = (reply: object) => (event.source as Window).postMessage({ micropolis: 'reply', id: call.id, ...reply }, event.origin);
		// The parent that calls hears the city's messages from then on, at its own origin only.
		if (!heard && event.source === window.parent) {
			heard = true;
			port.onMessage((message) => window.parent.postMessage({ micropolis: 'event', kind: 'message', message }, event.origin));
		}
		try {
			const args = Array.isArray(call.args) ? call.args : [];
			let result: unknown;
			if (call.method === 'take') result = port.take();
			else if (call.method === 'put') result = port.put(args[0]);
			else if (call.method === 'ticks') result = port.ticks();
			else if (call.method === 'stats') result = port.stats();
			else if (call.method === 'restart') result = port.restart(Number(args[0] ?? 1));
			else if (call.method === 'step') result = port.step(Number(args[0] ?? 1));
			else if (call.method === 'dispatch') result = await port.commands.dispatch(String(args[0]), { source: 'panel', ...(args[1] ?? {}) });
			else throw new Error(`no such call: ${call.method}`);
			answer({ ok: true, result: structuredClone(result) });
		} catch (e) {
			answer({ ok: false, error: e instanceof Error ? e.message : String(e) });
		}
	});
	if (window.parent !== window) window.parent.postMessage({ micropolis: 'ready' }, '*');
}
