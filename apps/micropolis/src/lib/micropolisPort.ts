/**
 * The way in from outside, for a page that frames this one: the Machine Room's Micropolis cabinet,
 * as its Sketchpad cabinet frames Alex Warth's program through a port (WWSFF
 * apps/ties/src/lib/sketchpad/port.svelte.js). On `window.micropolisPort` in this page:
 *
 * - `take()` and `put(files)`: a snapshot, as the room's snapshots panel asks for one.
 * - `commands`: the command bus, to dispatch, list or subscribe; `log`: what it has carried out,
 *   in simulator ticks, as a stream.
 * - `ticks()`: the simulator's clock.
 *
 * Design: documentation/designs/micropolis-machine-room/CABINET.md.
 */
import { speedById } from './speeds';
import type { CommandBus, CommandLog } from '@hyperties/commands';
import type { MicropolisSimulator } from './MicropolisSimulator';
import { restoreSnapshot, takeSnapshot, type CitySidecar, type Files } from './snapshot';

export interface MicropolisPort {
	take(): { cycles: number; files: Files };
	put(files: Files): CitySidecar;
	commands: CommandBus;
	log: CommandLog;
	ticks(): number;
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
			});
		},
		put(files) {
			const { header, sidecar } = restoreSnapshot(sim.micropolisengine!, sim.micropolis!, files);
			sim.ticks = header.cycles;
			if (sidecar.view) view.set(sidecar.view);
			if (sidecar.speed) sim.setSpeed(speedById(sidecar.speed));
			sim.syncMapViews();
			sim.render();
			return sidecar;
		},
		commands,
		log,
		ticks: () => sim.ticks,
	};
	(globalThis as unknown as { micropolisPort?: MicropolisPort }).micropolisPort = port;
	return port;
}
