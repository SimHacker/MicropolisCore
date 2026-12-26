/**
 * VitaMoo on the shared command system (@hyperties/commands, @hyperties/stream; see the Machine
 * Room's EVENTS.md). Every change a person can make to a production number is a command on one bus:
 * the sidebar, the pies, the keys and the game controller all go through it, and so can Snap!
 * scripts, the command line and language models. Because they all go through it, a performance can
 * be recorded as a stream of commands in milliseconds, saved, loaded, and played back from a
 * snapshot of where it started.
 */
import { CommandBus, CommandLog, commandSink, type Command } from '@hyperties/commands';
import { StreamPlayer, type Stream } from '@hyperties/stream';
import type { MooShowStage, ProductionSnapshot } from 'mooshow';

type Recorded = { method: string; label: string; group: string };

/** The stage's methods that change the show, each one a command `vitamoo.<method>`. */
const RECORDED: Recorded[] = [
	{ method: 'setScene', label: 'Choose a scene', group: 'Scene' },
	{ method: 'setCharacterSolo', label: 'Show one character', group: 'Scene' },
	{ method: 'setCrowdSize', label: 'Number of people', group: 'Production' },
	{ method: 'setFormation', label: 'Formation', group: 'Production' },
	{ method: 'stepFormation', label: 'Next formation', group: 'Production' },
	{ method: 'setFormationParam', label: 'Set a formation parameter', group: 'Parameters' },
	{ method: 'setParamMotion', label: 'How a parameter moves', group: 'Parameters' },
	{ method: 'setParamRange', label: 'A parameter\'s limits', group: 'Parameters' },
	{ method: 'setParamRate', label: 'A parameter\'s speed', group: 'Parameters' },
	{ method: 'setParamBeat', label: 'A parameter\'s speed from a tapped beat', group: 'Parameters' },
	{ method: 'setParamBouncing', label: 'Bounce a parameter', group: 'Parameters' },
	{ method: 'resetParam', label: 'Reset a parameter', group: 'Parameters' },
	{ method: 'toggleBounceAll', label: 'Bounce every parameter', group: 'Parameters' },
	{ method: 'focusParam', label: 'Choose the parameter to play', group: 'Parameters' },
	{ method: 'nudgeParam', label: 'Turn the chosen parameter', group: 'Parameters' },
	{ method: 'setGlide', label: 'Glide time', group: 'Production' },
	{ method: 'setRipple', label: 'Ripple', group: 'Production' },
	{ method: 'setChoreography', label: 'Choreography', group: 'Dance' },
	{ method: 'stepChoreography', label: 'Next choreography', group: 'Dance' },
	{ method: 'setSequence', label: 'Sequence of dances', group: 'Dance' },
	{ method: 'stepEveryoneDance', label: 'Everyone to the next dance', group: 'Dance' },
	{ method: 'crossfadeAnimation', label: 'Change a dance', group: 'Dance' },
	{ method: 'setDances', label: 'Change many dances at once', group: 'Dance' },
	{ method: 'setAnimation', label: 'Set a skill', group: 'Dance' },
	{ method: 'replaceActorCharacter', label: 'Change a Sim\'s template', group: 'Dancers' },
	{ method: 'setBeat', label: 'The show\'s beat', group: 'Beat' },
	{ method: 'setBeatLock', label: 'Lock moving parameters to the beat', group: 'Beat' },
	{ method: 'setValue', label: 'Set any value by its path', group: 'Values' },
	{ method: 'setRigWeight', label: 'Fade a rig in or out', group: 'Rigs' },
	{ method: 'defineRig', label: 'Define a rig', group: 'Rigs' },
	{ method: 'crossfadeRigs', label: 'Crossfade to a set of rig weights', group: 'Rigs' },
	{ method: 'nudgeConcept', label: 'A step through conceptual space', group: 'Rigs' },
	{ method: 'setTrails', label: 'Trails', group: 'Picture' },
	{ method: 'setScramble', label: 'Scramble suits', group: 'Picture' },
	{ method: 'selectActor', label: 'Select a Sim', group: 'Selection' },
	{ method: 'toggleSelected', label: 'Add or remove a Sim from the selection', group: 'Selection' },
	{ method: 'selectAll', label: 'Select everyone', group: 'Selection' },
	{ method: 'selectNone', label: 'Select nobody', group: 'Selection' },
	{ method: 'invertSelection', label: 'Invert the selection', group: 'Selection' },
	{ method: 'selectEvery', label: 'Select every nth', group: 'Selection' },
	{ method: 'setActorScale', label: 'Size', group: 'Dancers' },
	{ method: 'setActorTempo', label: 'Tempo', group: 'Dancers' },
	{ method: 'setActorPhase', label: 'Phase', group: 'Dancers' },
	{ method: 'setActorDirection', label: 'Facing', group: 'Dancers' },
	{ method: 'setActorPosition', label: 'Place', group: 'Dancers' },
	{ method: 'setActorSpin', label: 'Spin speed', group: 'Dancers' },
	{ method: 'kickSpin', label: 'Spin like a top', group: 'Dancers' },
	{ method: 'startSlide', label: 'Pick up a Sim to slide', group: 'Dancers' },
	{ method: 'turtleForward', label: 'Forward, as a Logo turtle', group: 'Driving' },
	{ method: 'turtleTurn', label: 'Turn right, as a Logo turtle', group: 'Driving' },
	{ method: 'setDrive', label: 'Keep moving: speed and turn', group: 'Driving' },
	{ method: 'moonwalk', label: 'Moonwalk', group: 'Driving' },
	{ method: 'setDriveMode', label: 'Drive mode: arrows drive the Sims', group: 'Driving' },
	{ method: 'setCameraMode', label: 'Camera: stage, eyes or follow', group: 'Camera' },
	{ method: 'lookAtActor', label: 'Look at a Sim', group: 'Camera' },
	{ method: 'setCameraOrbit', label: 'Camera orbit', group: 'Camera' },
	{ method: 'togglePause', label: 'Pause', group: 'Camera' },
];
const RECORDED_METHODS = new Set(RECORDED.map((r) => r.method));

/** The commands, each calling the stage's method with the arguments it was given (`args.a`). */
export function vitamooCommands(stage: MooShowStage): Command[] {
	return RECORDED.map((r) => ({
		id: `vitamoo.${r.method}`,
		label: r.label,
		group: r.group,
		description: `${r.label}: MooShowStage.${r.method}`,
		policy: { risk: 'safe' as const, allowLLM: true },
		run: (ctx) => {
			const a = (ctx.args as { a?: unknown[] } | undefined)?.a ?? [];
			const fn = (stage as unknown as Record<string, (...x: unknown[]) => unknown>)[r.method];
			return Promise.resolve(fn.apply(stage, a)).then(() => ({ handled: true }));
		},
	}));
}

/**
 * The stage as the interface sees it: the same object, except that a call to one of the recorded
 * methods is dispatched on the bus as its command instead of being made directly.
 */
export function commandStage(bus: CommandBus, stage: MooShowStage, source = 'button'): MooShowStage {
	return new Proxy(stage, {
		get(target, prop) {
			if (typeof prop === 'string' && RECORDED_METHODS.has(prop)) {
				return (...a: unknown[]) => bus.dispatch(`vitamoo.${prop}`, { args: { a }, source });
			}
			const v = Reflect.get(target, prop, target);
			return typeof v === 'function' ? v.bind(target) : v;
		},
		set(target, prop, value) {
			return Reflect.set(target, prop, value, target);
		},
	});
}

export type RecorderState = 'idle' | 'recording' | 'playing';

/**
 * Records a performance: a snapshot of the show when recording starts, then every command in
 * milliseconds. Playback restores the snapshot and dispatches the commands again at their times.
 */
export class Performance {
	state: RecorderState = 'idle';
	stream: Stream | null = null;
	private log: CommandLog;
	private started = 0;
	private player: StreamPlayer | null = null;
	private raf = 0;

	constructor(
		private readonly bus: CommandBus,
		private readonly stage: MooShowStage,
		private readonly changed: () => void,
	) {
		this.log = new CommandLog(() => performance.now() - this.started, 1000);
	}

	get events(): number {
		return this.state === 'recording' ? this.log.events.length : (this.stream?.events.length ?? 0);
	}

	/** Seconds into the recording or the playback. */
	get seconds(): number {
		return this.state === 'idle' ? (this.stream?.length ?? 0) / 1000 : (performance.now() - this.started) / 1000;
	}

	record(): void {
		this.stopPlaying();
		const snap = this.stage.snapshot();
		this.log.clear();
		this.started = performance.now();
		this.log.attach(this.bus);
		this.stream = null;
		this.state = 'recording';
		this.pending = snap;
		this.changed();
	}

	private pending: ProductionSnapshot | null = null;

	stop(): void {
		if (this.state === 'recording') {
			this.log.detach();
			const s = this.log.stream('vitamoo-performance');
			s.from = { snapshot: JSON.stringify(this.pending) };
			s.length = performance.now() - this.started;
			this.stream = s;
		}
		this.stopPlaying();
		this.state = 'idle';
		this.changed();
	}

	async play(): Promise<void> {
		const s = this.stream;
		if (!s) return;
		this.stopPlaying();
		if (s.from?.snapshot) await this.stage.restore(JSON.parse(String(s.from.snapshot)) as ProductionSnapshot);
		this.player = new StreamPlayer(s, { command: commandSink(this.bus) });
		this.started = performance.now();
		this.state = 'playing';
		this.changed();
		const tick = () => {
			if (!this.player || this.state !== 'playing') return;
			this.player.poll(performance.now() - this.started);
			if (this.player.done && performance.now() - this.started >= (s.length ?? 0)) {
				this.state = 'idle';
				this.player = null;
				this.changed();
				return;
			}
			this.raf = requestAnimationFrame(tick);
		};
		this.raf = requestAnimationFrame(tick);
	}

	private stopPlaying(): void {
		cancelAnimationFrame(this.raf);
		this.player?.stop();
		this.player = null;
	}

	/** The recording as a stream file (JSON), to save. */
	save(): string {
		return JSON.stringify(this.stream, null, 1);
	}

	/** A stream file saved before, ready to play. */
	load(json: string): void {
		const s = JSON.parse(json) as Stream;
		if (!s || !Array.isArray(s.events)) throw new Error('Not a VitaMoo performance stream');
		this.stopPlaying();
		this.stream = s;
		this.state = 'idle';
		this.changed();
	}
}

export function vitamooBus(stage: MooShowStage): CommandBus {
	const bus = new CommandBus();
	bus.registerAll(vitamooCommands(stage));
	return bus;
}
