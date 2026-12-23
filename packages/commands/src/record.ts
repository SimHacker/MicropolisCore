/**
 * Commands on an event stream (@micropolis/stream): every command dispatched becomes one event of
 * the device `command`, kind `do`, stamped in whatever time the host counts (Micropolis: simulator
 * ticks), and a sink plays them back by dispatching them again.
 *
 *     [tick, "command", "do", id, argsJson, source, actor]
 */
import { defineDialect, emptyStream, type Arg as StreamArg, type Sink, type Stream, type StreamEvent } from '@micropolis/stream';
import type { CommandBus, CommandContext } from './bus.js';

export const COMMAND_DEVICE = 'command';

defineDialect({
	name: 'command',
	about: 'Commands dispatched on a command bus, to be dispatched again on replay.',
	kinds: { do: { args: ['id', 'args', 'source?', 'actor?'], about: 'A command, its arguments as JSON, who asked, on whose behalf.' } },
});

/** Where events go: a Tape's `log`, or a Recorder's `record` with the time filled in. */
export type LogEvent = (device: string, kind: string, ...args: StreamArg[]) => void;

/**
 * Puts every command the bus carries out onto a stream, except those being replayed from one and
 * those that did not run. Returns the function that stops it.
 */
export function logCommands(bus: CommandBus, log: LogEvent): () => void {
	return bus.subscribe(({ command, context, result }) => {
		if (context.source === 'replay' || result?.handled === false) return;
		log(COMMAND_DEVICE, 'do', command.id, JSON.stringify(context.args ?? {}), String(context.source ?? ''), String(context.actor ?? ''));
	});
}

/** A sink that plays commands back: each `do` is dispatched again, as source `replay`. */
export function commandSink(bus: CommandBus, extra: CommandContext = {}): Sink {
	return {
		event(kind, args) {
			if (kind !== 'do') return;
			const [id, json, source, actor] = args;
			void bus.dispatch(String(id), {
				...extra,
				args: json ? (JSON.parse(String(json)) as Record<string, unknown>) : {},
				source: 'replay',
				...(actor ? { actor: String(actor) } : {}),
				...(source ? { recordedSource: String(source) } : {}),
			});
		},
	};
}

/**
 * A running log of the commands a bus carries out, in the host's time: what the MCP and
 * command-line surfaces show as the recording, and a stream to save or replay.
 */
export class CommandLog {
	events: StreamEvent[] = [];
	private stop: (() => void) | null = null;

	constructor(
		/** The host's count of time now. */
		private readonly now: () => number = () => 0,
		/** How many of that count a second is, for the stream's header. */
		private readonly timebase = 1,
		private readonly limit = 10000,
	) {}

	attach(bus: CommandBus): this {
		this.stop?.();
		this.stop = logCommands(bus, (device, kind, ...args) => {
			this.events.push([this.now(), device, kind, ...args]);
			if (this.events.length > this.limit) this.events.shift();
		});
		return this;
	}

	detach(): void {
		this.stop?.();
		this.stop = null;
	}

	clear(): void {
		this.events = [];
	}

	stream(name = 'commands'): Stream {
		const s = emptyStream(name, this.timebase, { [COMMAND_DEVICE]: { dialect: 'command' } });
		s.events = [...this.events];
		return s;
	}
}
