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
}

export class SamplePlayer {
	private context: AudioContext | null = null;
	private readonly buffers = new Map<string, Promise<AudioBuffer | null>>();
	/** Master volume, 0 to 1. */
	volume = 1;
	/** Off: nothing plays. */
	enabled = true;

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

	/** Play a sample; a missing one is silent. */
	play(name: string, options: PlayOptions = {}): void {
		if (!this.enabled || !this.context || this.context.state !== 'running') return;
		const ctx = this.context;
		void this.buffer(name).then((buffer) => {
			if (!buffer) return;
			const source = ctx.createBufferSource();
			source.buffer = buffer;
			source.playbackRate.value = options.speed ?? 1;
			const gain = ctx.createGain();
			gain.gain.value = Math.max(0, Math.min(1, (options.volume ?? 1) * this.volume));
			source.connect(gain).connect(ctx.destination);
			source.start();
		});
	}
}
