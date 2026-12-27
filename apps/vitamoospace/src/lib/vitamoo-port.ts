/**
 * VitaMoo's ways in from outside, as Micropolis has (apps/micropolis/src/lib/micropolisPort.ts):
 *
 * - The port, for a page that frames this one: the Machine Room's VitaMoo cabinet at hyperties.org.
 *   On `window.vitamooPort`, and by message from an allowed origin as
 *   `{ vitamoo: 'call', id, method, args }`, answered `{ vitamoo: 'reply', id, ok, result | error }`.
 *   Methods: take and put (a snapshot of the show, as the room's snapshots panel asks for one),
 *   dispatch (a command id and its context), commands (their ids and labels), state (the
 *   production now). In a frame it tells the parent `{ vitamoo: 'ready' }`, and then every command
 *   it carries out as `{ vitamoo: 'event', kind: 'command', command, args, source }`.
 *
 * - The link between windows showing the same show: the control window and a stage window on
 *   another screen, or several. Every command one window carries out is carried out in the others,
 *   over a BroadcastChannel (same site only: a stage window opened from the Machine Room's frame is
 *   on the frame's site, so they link). A window that opens asks for the show, and the first
 *   window that has one sends a snapshot.
 */
import type { CommandBus } from '@hyperties/commands';
import type { MooShowStage, ProductionSnapshot } from 'mooshow';

type Files = [string, Uint8Array][];

const ALLOWED = [/^https:\/\/(www\.)?hyperties\.org$/, /^http:\/\/localhost(:\d+)?$/, /^http:\/\/127\.0\.0\.1(:\d+)?$/];
const SNAPSHOT_FILE = 'vitamoo/show.json';

export interface VitaMooPort {
	take(): { cycles: number; files: Files };
	put(files: Files | Map<string, Uint8Array>): void;
	dispatch(id: string, context?: Record<string, unknown>): Promise<unknown>;
	commands(): { id: string; label: string; group?: string }[];
	state(): unknown;
	/** Every value by its path, with its range and whether rigs move it. */
	values(): unknown;
	get(path: string): number | undefined;
	set(path: string, value: number): Promise<unknown>;
	/** Be told of every command the show carries out, whoever asked; returns the function that stops it. */
	onCommand(fn: (e: CommandEvent) => void): () => void;
}

/** A command the show carried out: its id, its arguments (`a`, positional), and who asked. */
export interface CommandEvent {
	command: string;
	args: Record<string, unknown>;
	source: string;
}

export function installVitaMooPort(bus: CommandBus, stage: MooShowStage): () => void {
	const port: VitaMooPort = {
		take() {
			const json = JSON.stringify(stage.snapshot(), null, 1);
			return { cycles: 0, files: [[SNAPSHOT_FILE, new TextEncoder().encode(json)]] };
		},
		put(given) {
			const files: Files = given instanceof Map ? [...given] : given;
			const file = files.find(([n]) => n.endsWith('show.json'));
			if (!file) throw new Error('No VitaMoo show in that snapshot');
			void stage.restore(JSON.parse(new TextDecoder().decode(file[1])) as ProductionSnapshot);
		},
		dispatch: (id, context = {}) => bus.dispatch(id, { source: 'panel', ...context }),
		commands: () => bus.list().map((c) => ({ id: c.id, label: c.label, group: c.group })),
		state: () => stage.production,
		values: () => stage.valuePaths(),
		get: (path) => stage.getValue(path),
		set: (path, value) => bus.dispatch('vitamoo.setValue', { args: { a: [path, Number(value)] }, source: 'panel' }),
		onCommand: (fn) =>
			bus.subscribe(({ command, context, result }) => {
				if (result?.handled === false) return;
				fn({ command: command.id, args: JSON.parse(JSON.stringify(context.args ?? {})), source: String(context.source ?? '') });
			}),
	};
	(window as unknown as { vitamooPort?: VitaMooPort }).vitamooPort = port;

	const heard = async (e: MessageEvent) => {
		const d = e.data;
		if (d?.vitamoo !== 'call' || !ALLOWED.some((r) => r.test(e.origin))) return;
		const reply = (msg: Record<string, unknown>) => (e.source as Window | null)?.postMessage({ vitamoo: 'reply', id: d.id, ...msg }, e.origin);
		try {
			const fn = (port as unknown as Record<string, (...a: unknown[]) => unknown>)[d.method];
			if (typeof fn !== 'function') throw new Error(`no such call: ${d.method}`);
			reply({ ok: true, result: await fn(...(d.args ?? [])) });
		} catch (err) {
			reply({ ok: false, error: (err as Error).message });
		}
	};
	window.addEventListener('message', heard);
	// Every command the show carries out, whoever asked (a pie, a key, a script, a playback), is
	// told to the page that frames it, as `{ vitamoo: 'event', kind: 'command', command, args,
	// source }`: the Machine Room turns these into Snap! broadcasts.
	let unsubscribe = () => {};
	if (window.parent !== window) {
		unsubscribe = port.onCommand((e) => window.parent.postMessage({ vitamoo: 'event', kind: 'command', ...e }, '*'));
		window.parent.postMessage({ vitamoo: 'ready' }, '*');
	}
	return () => {
		unsubscribe();
		window.removeEventListener('message', heard);
	};
}

/**
 * Link this window's show with the other windows of it on this site. Returns the function that
 * unlinks it. `ready` says when this window's show is loaded (it then answers others' requests).
 */
export function linkWindows(bus: CommandBus, stage: MooShowStage, ready: () => boolean): () => void {
	if (typeof BroadcastChannel === 'undefined') return () => {};
	const me = Math.random().toString(36).slice(2);
	const ch = new BroadcastChannel('vitamoo-show');
	let synced = false;
	const stop = bus.subscribe(({ command, context, result }) => {
		if (context.source === 'remote' || context.source === 'replay' || result?.handled === false) return;
		// Plain JSON: arguments made from a page's reactive state are proxies a channel cannot copy.
		ch.postMessage({ from: me, command: command.id, args: JSON.parse(JSON.stringify(context.args ?? {})) });
	});
	ch.onmessage = (e: MessageEvent) => {
		const d = e.data;
		if (!d || d.from === me) return;
		if (d.command) void bus.dispatch(d.command, { args: d.args, source: 'remote' });
		else if (d.hello && ready()) ch.postMessage({ from: me, to: d.hello, snapshot: JSON.parse(JSON.stringify(stage.snapshot())) });
		else if (d.snapshot && d.to === me && !synced) {
			synced = true;
			void stage.restore(d.snapshot as ProductionSnapshot);
		}
	};
	ch.postMessage({ from: me, hello: me });
	return () => {
		stop();
		ch.close();
	};
}
