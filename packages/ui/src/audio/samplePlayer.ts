/**
 * Plays short sound samples by name: Web Audio, one context, each sample fetched and decoded once,
 * played at any speed (which is pitch too, as the Tcl/Tk SimCity's sound server's `-speed` was) and
 * volume. Browsers start audio only after a gesture; samples asked for before then are dropped, not
 * queued, so nothing plays late.
 */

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
	private context: AudioContext | null = null;
	private readonly buffers = new Map<string, Promise<AudioBuffer | null>>();
	/** Master volume, 0 to 1. */
	volume = 1;
	/** Off: nothing plays. */
	enabled = true;
	private cutSource: AudioBufferSourceNode | null = null;
	private cutAsked = 0;

	constructor(
		/** The URL a sample's name is found at. */
		private readonly urlOf: (name: string) => string,
	) {}

	/** Starts the audio context; call it from a user gesture (a click or a key). */
	unlock(): void {
		if (typeof AudioContext === 'undefined') return;
		this.context ??= new AudioContext();
		if (this.context.state === 'suspended') void this.context.resume();
	}

	private buffer(name: string): Promise<AudioBuffer | null> {
		let b = this.buffers.get(name);
		if (!b) {
			const ctx = this.context!;
			b = fetch(this.urlOf(name))
				.then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
				.then((bytes) => ctx.decodeAudioData(bytes))
				.catch(() => null);
			this.buffers.set(name, b);
		}
		return b;
	}

	/**
	 * Play a sample; a missing one is silent. Resolves true once it starts, false if it is missing,
	 * the player is off or not unlocked, or a later `cut` sample replaced it.
	 */
	play(name: string, options: PlayOptions = {}): Promise<boolean> {
		if (!this.enabled || !this.context || this.context.state !== 'running') return Promise.resolve(false);
		const ctx = this.context;
		const asked = options.cut ? ++this.cutAsked : 0;
		if (options.cut) this.stopCut();
		return this.buffer(name).then((buffer) => {
			if (!buffer || (options.cut && asked !== this.cutAsked)) return false;
			const source = ctx.createBufferSource();
			source.buffer = buffer;
			source.playbackRate.value = options.speed ?? 1;
			const gain = ctx.createGain();
			gain.gain.value = Math.max(0, Math.min(1, (options.volume ?? 1) * this.volume));
			source.connect(gain).connect(ctx.destination);
			source.start();
			if (options.cut) this.cutSource = source;
			return true;
		});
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
