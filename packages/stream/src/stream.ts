/**
 * Event streams (EVENT-STREAMS.md): everything that reaches a machine's devices from outside, as
 * plain data stamped with time. An event is [t, device, kind, ...args], t in ticks of the
 * stream's timebase from its start; the header names the devices and their dialects. The same
 * stream is a recording, a demo, another player's live input, or a program's output, and plays
 * on any machine that has devices of those dialects, through the machine's own bindings.
 */

export type Arg = number | string;
export type StreamEvent = [t: number, device: string, kind: string, ...args: Arg[]];

export interface DeviceDecl {
	dialect: string;
	[option: string]: unknown;
}

export interface Stream {
	stream: string;
	/** Ticks a second. */
	timebase: number;
	/** The machine, for events only it understands (a PDP-7's core pokes). */
	machine?: string;
	from?: { snapshot?: string; [k: string]: unknown };
	devices: Record<string, DeviceDecl>;
	events: StreamEvent[];
	/** How long it runs, in ticks, past its last event. */
	length?: number;
	/** Of the machine where it ends (`sumOf` its snapshot), so a replay can tell whether it ended the same. */
	sum?: string;
}

/** What a device does with an event: one function for all its kinds. Unknown kinds are its to skip. */
export interface Sink {
	event(kind: string, args: Arg[]): void;
}

/** Device names bound to sinks: a stream's names to one machine's devices. */
export type Bindings = Record<string, Sink | undefined>;

/** A sink from a function per kind, as the PDP-7's replay handlers are. */
export const sinkOf = (kinds: Record<string, (...args: Arg[]) => void>): Sink => ({ event: (kind, args) => kinds[kind]?.(...args) });

export function emptyStream(name: string, timebase: number, devices: Record<string, DeviceDecl> = {}): Stream {
	return { stream: name, timebase, devices, events: [] };
}

/**
 * Records events as they reach the machine, in its ticks from `start`. Two events of a kind the
 * dialect calls a level (a switch register, a pen's place) at one tick: only the later reached
 * the machine, so it replaces the earlier.
 */
export class Recorder {
	readonly stream: Stream;
	constructor(
		name: string,
		timebase: number,
		private readonly start: number,
		devices: Record<string, DeviceDecl> = {},
		private readonly levels: (device: string, kind: string) => boolean = () => false,
	) {
		this.stream = emptyStream(name, timebase, devices);
	}

	record(now: number, device: string, kind: string, ...args: Arg[]): void {
		const t = now - this.start;
		const ev = this.stream.events;
		const last = ev.at(-1);
		if (last && last[0] === t && last[1] === device && last[2] === kind && this.levels(device, kind)) ev[ev.length - 1] = [t, device, kind, ...args];
		else ev.push([t, device, kind, ...args]);
	}

	finish(now: number): Stream {
		this.stream.length = now - this.start;
		return this.stream;
	}
}

/**
 * Plays a stream into bindings on a clock: `poll(now)` applies every event due by `now` (ticks of
 * the stream's timebase since it started) and returns the tick of the next one, or null at the
 * end. Events for unbound devices are skipped, so a stream plays on a machine with what it can.
 * `stop()` hands the machine back at any point; `resume()` goes on from the same event.
 */
export class StreamPlayer {
	private at = 0;
	stopped = false;
	constructor(
		readonly stream: Stream,
		private readonly bind: Bindings,
	) {}

	get done(): boolean {
		return this.at >= this.stream.events.length;
	}

	/** The index of the next event, to resume from or to show. */
	get position(): number {
		return this.at;
	}

	poll(now: number): number | null {
		if (this.stopped) return null;
		const ev = this.stream.events;
		while (this.at < ev.length && ev[this.at]![0] <= now) {
			const [, device, kind, ...args] = ev[this.at++]!;
			this.bind[device]?.event(kind, args);
		}
		return this.at < ev.length ? ev[this.at]![0] : null;
	}

	stop(): void {
		this.stopped = true;
	}

	/** Go on from the next event, at its own time, or from `from` (an index) when given. */
	resume(from = this.at): void {
		this.at = from;
		this.stopped = false;
	}
}

/**
 * A stream as a demo script for a runner that waits in ticks (the PDP-7's): it yields how many
 * ticks to wait before each next event, applying events at their ticks.
 */
export function* streamScript(stream: Stream, bind: Bindings): Generator<number, void, void> {
	let at = 0;
	for (const [t, device, kind, ...args] of stream.events) {
		if (t > at) {
			yield t - at;
			at = t;
		}
		bind[device]?.event(kind, args);
	}
	if ((stream.length ?? 0) > at) yield stream.length! - at;
}

/** Transforms: each returns a new stream. */

/** The same events in another timebase, each at the nearest tick of it. */
export function retime(s: Stream, timebase: number): Stream {
	const k = timebase / s.timebase;
	return {
		...s,
		timebase,
		events: s.events.map(([t, ...rest]) => [Math.round(t * k), ...rest] as StreamEvent),
		...(s.length === undefined ? {} : { length: Math.round(s.length * k) }),
	};
}

/** Later by `ticks`, or earlier, dropping what would fall before zero. */
export function shift(s: Stream, ticks: number): Stream {
	return { ...s, events: s.events.filter(([t]) => t + ticks >= 0).map(([t, ...rest]) => [t + ticks, ...rest] as StreamEvent) };
}

/** Only some devices' events. */
export function select(s: Stream, devices: string[]): Stream {
	const keep = new Set(devices);
	return {
		...s,
		devices: Object.fromEntries(Object.entries(s.devices).filter(([d]) => keep.has(d))),
		events: s.events.filter(([, d]) => keep.has(d)),
	};
}

/** Devices renamed, as when two players' `pen0`s become `pen0` and `pen1` in one room. */
export function rename(s: Stream, names: Record<string, string>): Stream {
	const to = (d: string) => names[d] ?? d;
	return {
		...s,
		devices: Object.fromEntries(Object.entries(s.devices).map(([d, decl]) => [to(d), decl])),
		events: s.events.map(([t, d, ...rest]) => [t, to(d), ...rest] as StreamEvent),
	};
}

/** Several streams as one, in the first one's timebase: by time, then in the order given. */
export function merge(name: string, streams: Stream[]): Stream {
	const base = streams[0]?.timebase ?? 1;
	const all = streams.map((s) => retime(s, base));
	const events = all.flatMap((s, k) => s.events.map((e, i) => [e, k, i] as const));
	events.sort((a, b) => a[0][0] - b[0][0] || a[1] - b[1] || a[2] - b[2]);
	return {
		stream: name,
		timebase: base,
		devices: Object.assign({}, ...all.map((s) => s.devices)),
		events: events.map(([e]) => e),
		length: Math.max(0, ...all.map((s) => s.length ?? s.events.at(-1)?.[0] ?? 0)),
	};
}

/** Each event through `f`, which may drop it, keep it, change it, or make several. */
export function mapEvents(s: Stream, f: (e: StreamEvent) => StreamEvent[]): Stream {
	return { ...s, events: s.events.flatMap(f) };
}

export function isStream(x: unknown): x is Stream {
	const s = x as Stream;
	return (
		!!s &&
		typeof s.stream === "string" &&
		typeof s.timebase === "number" &&
		s.timebase > 0 &&
		!!s.devices &&
		typeof s.devices === "object" &&
		Array.isArray(s.events) &&
		s.events.every((e) => Array.isArray(e) && Number.isFinite(e[0]) && typeof e[1] === "string" && typeof e[2] === "string")
	);
}
