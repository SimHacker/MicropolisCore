import { Recorder, StreamPlayer, sinkOf, type Arg, type Bindings, type DeviceDecl, type Stream } from "./stream.js";
import { isLevel } from "./dialects.js";

/** What each of a machine's devices does with each kind of event. */
export type Devices = Record<string, { dialect: string; kinds: Record<string, (...args: Arg[]) => void> }>;

/** The file a recording is, in the snapshot it starts from. */
export const RECORDING = "RECORDING.json";

/**
 * A machine's tape recorder: everything put into its devices goes through `put`, stamped with the
 * machine's own count of time, so that from the same snapshot the same events at the same counts
 * are the same run, at any speed.
 *
 * The runner asks `until(end)` how far it may run before the next event, and calls `poll` when it
 * gets there. Events of the device `page` are the page's own (page-state.svelte.js): `note` puts
 * them on the tape, and they go to `page` on replay, never to the machine.
 *
 * A machine that reads the wall's clock reads `wall()` instead: with the tape on, the time the
 * recording began and as much as the machine has run since.
 */
export class Tape {
	mode: "idle" | "recording" | "playing" = "idle";
	private recorder: Recorder | null = null;
	private player: StreamPlayer | null = null;
	private start = 0;
	private begun = 0;
	private readonly bind: Bindings;

	constructor(
		private readonly opts: {
			/** The machine's count of time, and how many of it a second is. */
			now: () => number;
			hz: () => number;
			devices: Devices;
			page?: (id: string, json: string) => void;
			/** The recording has played to its end; the machine is where the recording stopped. */
			ended?: (stream: Stream) => void;
		},
	) {
		this.bind = Object.fromEntries(Object.entries(opts.devices).map(([name, d]) => [name, sinkOf(d.kinds)]));
		this.bind.page = sinkOf({ set: (id, json) => opts.page?.(String(id), String(json)) });
	}

	/** Seconds on the tape so far, of the machine's time. */
	get seconds(): number {
		return this.mode === "idle" ? 0 : (this.opts.now() - this.start) / this.opts.hz();
	}

	/** Milliseconds since 1970, as the machine should read it. */
	wall(): number {
		return this.mode === "idle" ? Date.now() : this.begun + this.seconds * 1000;
	}

	/** Something from outside, for a device: false, and nothing done, while a recording plays. */
	put(device: string, kind: string, ...args: Arg[]): boolean {
		if (this.mode === "playing") return false;
		// The time before it is done: a 6502's reset takes cycles of its own.
		const at = this.opts.now();
		this.opts.devices[device]?.kinds[kind]?.(...args);
		this.recorder?.record(at, device, kind, ...args);
		return true;
	}

	/** Something the caller has already done to a device. */
	log(device: string, kind: string, ...args: Arg[]): void {
		this.recorder?.record(this.opts.now(), device, kind, ...args);
	}

	/** A piece of the page, whole. */
	note(id: string, json: string): void {
		this.recorder?.record(this.opts.now(), "page", "set", id, json);
	}

	/** Start recording, at the moment its snapshot is of. */
	record(name: string, machine: string): void {
		const devices: Record<string, DeviceDecl> = { page: { dialect: "page-state" } };
		for (const [n, d] of Object.entries(this.opts.devices)) devices[n] = { dialect: d.dialect };
		this.start = this.opts.now();
		this.begun = Date.now();
		this.player = null;
		this.recorder = new Recorder(name, this.opts.hz(), this.start, devices, (d, kind) => d !== "page" && isLevel(devices[d]?.dialect, kind));
		this.recorder.stream.machine = machine;
		this.recorder.stream.from = { wall: this.begun };
		this.mode = "recording";
	}

	/** Stop recording. */
	finish(): Stream | null {
		const s = this.recorder?.finish(this.opts.now()) ?? null;
		this.recorder = null;
		this.mode = "idle";
		return s;
	}

	/** Play a recording into the machine, just put back to the snapshot it starts from. */
	play(s: Stream): void {
		this.recorder = null;
		this.player = new StreamPlayer(s, this.bind);
		this.start = this.opts.now();
		this.begun = Number(s.from?.wall ?? Date.now());
		this.mode = "playing";
		this.poll();
	}

	/** Leave the recording: the machine is the person's from here. */
	stop(): void {
		this.player = null;
		this.recorder = null;
		this.mode = "idle";
	}

	/** How far the machine may run: `end`, or the next event on the tape if that is sooner. */
	until(end: number): number {
		const p = this.player;
		if (!p) return end;
		const next = p.done ? (p.stream.length ?? 0) : p.stream.events[p.position]![0];
		return Math.min(end, this.start + next);
	}

	/** Apply what is due. */
	poll(): void {
		const p = this.player;
		if (!p) return;
		const t = this.opts.now() - this.start;
		p.poll(t);
		if (this.player !== p || !p.done || t < (p.stream.length ?? 0)) return;
		this.stop();
		this.opts.ended?.(p.stream);
	}
}

/** FNV-1a over a snapshot's files, in order of name, for telling whether two runs ended alike. */
export function sumOf(files: Iterable<[string, Uint8Array]>, skip: (path: string) => boolean = () => false): string {
	let h = 0x811c9dc5;
	for (const [path, bytes] of [...files].sort(([a], [b]) => (a < b ? -1 : 1))) {
		if (skip(path)) continue;
		for (let i = 0; i < path.length; i++) h = Math.imul(h ^ path.charCodeAt(i), 0x01000193);
		for (let i = 0; i < bytes.length; i++) h = Math.imul(h ^ bytes[i]!, 0x01000193);
	}
	return (h >>> 0).toString(16).padStart(8, "0");
}
