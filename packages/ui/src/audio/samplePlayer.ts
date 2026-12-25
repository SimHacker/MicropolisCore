/**
 * Plays short sound samples by name: Web Audio, one context, each sample fetched and decoded once,
 * played at any speed (which is pitch too, as the Tcl/Tk SimCity's sound server's `-speed` was) and
 * volume. Browsers start audio only after a gesture; samples asked for before then are dropped, not
 * queued, so nothing plays late.
 *
 * Safari is the strict one: it starts an AudioContext only from some gestures, can leave it
 * suspended or put it in its own `interrupted` state (another tab or app took the audio), and plays
 * nothing until a sound has been started from a gesture. So every player shares one context; it is
 * unlocked from any gesture that might count, with a silent one-sample sound; and a sample asked
 * for while the context is suspended resumes it and plays, rather than being dropped.
 */

/** One AudioContext for every player: Safari limits how many a page may have. */
let sharedContext: AudioContext | null = null;
let unlockedWithSound = false;

function audioContextClass(): typeof AudioContext | undefined {
	const w = globalThis as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
	return w.AudioContext ?? w.webkitAudioContext;
}

/** Make the shared context run, from a user gesture: create it, resume it, and start a silent sound. */
export function unlockAudio(): AudioContext | null {
	const Ctx = audioContextClass();
	if (!Ctx) return null;
	try {
		sharedContext ??= new Ctx();
	} catch (e) {
		console.warn('[SamplePlayer] could not make an AudioContext:', e);
		return null;
	}
	const ctx = sharedContext;
	const state = ctx.state as AudioContextState | 'interrupted';
	if (state === 'suspended' || state === 'interrupted') {
		ctx.resume().catch((e) => console.warn(`[SamplePlayer] could not resume audio (${state}):`, e));
	}
	// WebKit counts audio as started by a gesture only once a sound has been started in one.
	if (!unlockedWithSound) {
		try {
			const silence = ctx.createBufferSource();
			silence.buffer = ctx.createBuffer(1, 1, 22050);
			silence.connect(ctx.destination);
			silence.start(0);
			unlockedWithSound = true;
		} catch (e) {
			console.warn('[SamplePlayer] could not start the silent unlocking sound:', e);
		}
	}
	return ctx;
}

/** Gestures that may count as a user's go-ahead for audio, in one browser or another. */
const UNLOCK_EVENTS = ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchend', 'keydown'] as const;

/**
 * Unlock audio on every gesture until the context runs (and again whenever it stops running:
 * Safari suspends it when another app takes the audio). Returns a function that stops listening.
 */
export function unlockAudioOnGestures(target: EventTarget = globalThis): () => void {
	const onGesture = () => {
		const state = sharedContext?.state as AudioContextState | 'interrupted' | undefined;
		if (state !== 'running') unlockAudio();
	};
	for (const name of UNLOCK_EVENTS) target.addEventListener(name, onGesture, { capture: true });
	return () => {
		for (const name of UNLOCK_EVENTS) target.removeEventListener(name, onGesture, { capture: true });
	};
}

export interface PlayOptions {
	/** Playback rate: 1 as recorded, 1.4 faster and higher, 0.5 slower and lower. */
	speed?: number;
	/** 0 to 1, times the player's own volume. */
	volume?: number;
	/**
	 * One at a time: stops the last sample played with `cut`, and is dropped if another `cut`
	 * sample is asked for before this one loads. For speech, where only the latest word matters.
	 */
	cut?: boolean;
}

export class SamplePlayer {
	private get context(): AudioContext | null {
		return sharedContext;
	}
	private readonly buffers = new Map<string, Promise<AudioBuffer | null>>();
	/** Master volume, 0 to 1. */
	volume = 1;
	/** Off: nothing plays. */
	enabled = true;
	private cutSource: AudioBufferSourceNode | null = null;
	private cutAsked = 0;
	/** What is sounding now, so it can all be stopped at once (stopAll). */
	private readonly sounding = new Set<AudioBufferSourceNode>();
	/** Bumped by stopAll, so a sample still loading when everything stopped does not start after. */
	private hushes = 0;

	constructor(
		/** The URL a sample's name is found at. */
		private readonly urlOf: (name: string) => string,
	) {}

	/** Starts the audio context; call it from a user gesture (a click or a key). */
	unlock(): void {
		unlockAudio();
	}

	private buffer(name: string): Promise<AudioBuffer | null> {
		let b = this.buffers.get(name);
		if (!b) {
			const ctx = this.context!;
			const url = this.urlOf(name);
			b = fetch(url)
				.then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`HTTP ${r.status}`))))
				// The callback form too: older Safari has no promise from decodeAudioData.
				.then((bytes) => new Promise<AudioBuffer>((resolve, reject) => {
					const p = ctx.decodeAudioData(bytes, resolve, reject);
					if (p && typeof p.then === 'function') p.then(resolve, reject);
				}))
				.catch((e) => {
					console.warn(`[SamplePlayer] sample "${name}" (${url}) did not load or decode; it will be silent:`, e);
					return null;
				});
			this.buffers.set(name, b);
		}
		return b;
	}

	/**
	 * Play a sample; a missing one is silent. Resolves true once it starts, false if it is missing,
	 * the player is off or not unlocked, or a later `cut` sample replaced it.
	 */
	play(name: string, options: PlayOptions = {}): Promise<boolean> {
		if (!this.enabled || !this.context) return Promise.resolve(false);
		const ctx = this.context;
		// Suspended (Safari, often) or interrupted: resume, and play once it runs; resume() is allowed
		// here when play() is called from a gesture, as a pie menu's choice is.
		const state = ctx.state as AudioContextState | 'interrupted';
		if (state === 'closed') return Promise.resolve(false);
		if (state !== 'running') {
			return ctx.resume().then(
				() => (ctx.state === 'running' ? this.play(name, options) : false),
				() => false,
			);
		}
		const asked = options.cut ? ++this.cutAsked : 0;
		const hushes = this.hushes;
		if (options.cut) this.stopCut();
		return this.buffer(name).then((buffer) => {
			if (!buffer || (options.cut && asked !== this.cutAsked) || hushes !== this.hushes) return false;
			const source = ctx.createBufferSource();
			source.buffer = buffer;
			source.playbackRate.value = options.speed ?? 1;
			const gain = ctx.createGain();
			gain.gain.value = Math.max(0, Math.min(1, (options.volume ?? 1) * this.volume));
			source.connect(gain).connect(ctx.destination);
			source.start();
			this.sounding.add(source);
			source.onended = () => this.sounding.delete(source);
			if (options.cut) this.cutSource = source;
			return true;
		});
	}

	/** Stop everything sounding now, and anything still loading, at once. */
	stopAll(): void {
		this.hushes += 1;
		for (const source of this.sounding) {
			try {
				source.stop();
			} catch {
				/* already ended */
			}
		}
		this.sounding.clear();
		this.cutSource = null;
	}

	/** Stop the sample last played with `cut`, if it is still sounding. */
	stopCut(): void {
		try {
			this.cutSource?.stop();
		} catch {
			/* already ended */
		}
		this.cutSource = null;
	}
}
