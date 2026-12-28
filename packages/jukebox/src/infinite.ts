/**
 * The Infinite Jukebox: a piece that plays as long as you want, by leaving it at one beat and
 * carrying on from another that sounds the same. Named for Paul Lamere's Infinite Jukebox (2012),
 * which did this with The Echo Nest's analysis of a song; here the analysis is Essentia's
 * (tools/music-analysis/analyze.py), checked in beside the piece, and the jumps are worked out
 * there: pairs of beats alike in timbre, harmony and loudness, at the same place in the bar, with
 * the beats before them alike too.
 *
 * The piece is decoded once into an AudioBuffer and played through Web Audio, scheduled a couple
 * of seconds ahead: one stretch of it plays on until a jump, and at the jump the next stretch
 * starts exactly on the beat, crossfaded over a few milliseconds.
 *
 * At each beat it chooses what to do next the way a Sim chooses: every choice (carry on, or each
 * jump from here) is scored by rules, each with a strength: carry on; jump, more the longer since
 * the last, and more for a closer match; land somewhere not heard lately; head toward the mood
 * asked for (energy, brightness, danceability), looking a few bars ahead on each path. Noise is
 * added to every score, and one of the best few is picked at random, weighted by score, so it
 * never settles into a rut and never does anything foolish.
 *
 * Asked for a length, it stops jumping once that much has played and plays on to the piece's own
 * ending. Asked for forever, near the end it always takes a jump back.
 */
import type { MusicAnalysis } from './analysis.js';
import type { Item, MusicSource, SourceEvent } from './types.js';
import { localLibrary } from './local.js';

export interface InfiniteGraph {
	beats: number;
	bar: number[];
	loudness_db: number[];
	colors: string[];
	/** [from beat, to beat, how alike 0 to 1]: play `to` where `from` would have played. */
	jumps: [number, number, number][];
	threshold: number;
	last_jump_back: number | null;
}

export interface MoodTarget {
	energy: number | null;
	brightness: number | null;
	danceability: number | null;
}

export interface InfiniteSettings {
	/** Jump at all. Off, the piece plays straight through. */
	on: boolean;
	/** Seconds to play before heading for the ending; 0 is forever. */
	length: number;
	/** Rule strengths, 0 to 1. */
	stay: number;
	jumpiness: number;
	novelty: number;
	guide: number;
	/** Noise on every score, 0 to 1. */
	noise: number;
	/** Pick among the best this many (1: always the best). */
	dither: number;
	/** Beats to play after a jump before the next. */
	minBeats: number;
	/** The mood to head for, each 0 to 1 or null for any. */
	target: MoodTarget;
}

export const DEFAULT_INFINITE: InfiniteSettings = {
	on: true,
	length: 0,
	stay: 0.6,
	jumpiness: 0.5,
	novelty: 0.5,
	guide: 0.6,
	noise: 0.3,
	dither: 3,
	minBeats: 8,
	target: { energy: null, brightness: null, danceability: null },
};

export interface InfiniteJump {
	from: number;
	to: number;
	/** When it sounds, on the audio clock, and in seconds played. */
	at: number;
	played: number;
}

/** What the map and the panel show: where it is, and where it has jumped. */
export interface InfiniteState {
	beat: number;
	beats: number;
	jumps: number;
	played: number;
	lastJump: InfiniteJump | null;
	/** Heading for the ending: the length asked for has played. */
	ending: boolean;
	/** A jump asked for from the map's middle, not yet taken: from beat `from` to beat `to`. */
	soon: { from: number; to: number } | null;
	graph: InfiniteGraph | null;
	beatTimes: number[];
}

const AHEAD = 2.5;
const TICK_MS = 100;
const FADE = 0.008;
const LOOK = 16;

let sharedCtx: AudioContext | null = null;
function audioContext(): AudioContext {
	if (!sharedCtx) sharedCtx = new AudioContext();
	return sharedCtx;
}

type Voice = { node: AudioBufferSourceNode; gain: GainNode; start: number };
type Anchor = { ctx: number; song: number; beat: number };

export class InfiniteSource implements MusicSource {
	readonly kind = 'track' as const;
	readonly controllable = true;
	settings: InfiniteSettings = { ...DEFAULT_INFINITE, target: { ...DEFAULT_INFINITE.target } };
	private fns = new Set<(e: SourceEvent) => void>();
	private ctx: AudioContext | null = null;
	private out: GainNode | null = null;
	private buffer: AudioBuffer | null = null;
	private url = '';
	private analysis: MusicAnalysis | null = null;
	private graph: InfiniteGraph | null = null;
	private from: Map<number, [number, number][]> = new Map();
	private mood: { energy: number[]; brightness: number[]; danceability: number[] } = { energy: [], brightness: [], danceability: [] };
	private voice: Voice | null = null;
	/** Every voice started or scheduled and not yet stopped for good: pause and goTo stop them all. */
	private voices: Voice[] = [];
	private anchors: Anchor[] = [];
	/** The next beat to be decided, and when it starts on the audio clock (-1: the piece plays on to its end). */
	private next = -1;
	private nextAt = 0;
	private since = 0;
	private recent: number[] = [];
	private jumpCount = 0;
	/** Jumps decided, the latest few, some still ahead of what is heard. */
	private jumpLog: InfiniteJump[] = [];
	private playedBefore = 0;
	private startedAt = 0;
	private playing = false;
	private pausedAt = 0;
	private timer: ReturnType<typeof setInterval> | null = null;
	private volume = 0.8;
	private forced: number | null = null;
	/** The jump asked for with jumpSoon: it plays straight on to `from`, then jumps to `to`. */
	private soon: { from: number; to: number } | null = null;
	/** That jump once the scheduler has decided it, until it sounds: `at` on the audio clock. */
	private soonTaken: { from: number; to: number; at: number } | null = null;
	private loadId = 0;

	/** A local video's picture, muted, following where the music is (its sound is this player's). */
	private follower: HTMLVideoElement | null = null;
	private followUrl = '';
	private followTimer: ReturnType<typeof setInterval> | null = null;

	/** `hostOf`: the Jukebox's player box, where a local video is shown. */
	constructor(
		private analysisFor: (url: string) => Promise<MusicAnalysis | null>,
		private hostOf: () => HTMLElement | null = () => null,
	) {}

	on(fn: (e: SourceEvent) => void): () => void {
		this.fns.add(fn);
		return () => this.fns.delete(fn);
	}
	private emit(e: SourceEvent): void {
		for (const fn of this.fns) fn(e);
	}

	async load(item: Item, startAt = 0): Promise<void> {
		if (item.kind !== 'track' && item.kind !== 'local') throw new Error(`The Infinite Jukebox plays our own pieces and your own files, not ${item.kind}`);
		const audioKey = item.kind === 'track' ? item.track.audio : `local:${item.id}`;
		const id = ++this.loadId;
		this.halt();
		this.soon = this.soonTaken = null;
		this.emit({ type: 'waiting' });
		this.ctx = audioContext();
		if (!this.out) {
			this.out = this.ctx.createGain();
			this.out.connect(this.ctx.destination);
		}
		this.out.gain.value = this.volume;
		let file: File | null = null;
		if (item.kind === 'local') {
			file = await localLibrary().file(item.id);
			if (!file) throw new Error(`${item.title}: the file can't be read now. Reconnect it, or find it in a folder`);
		}
		if (this.url !== audioKey || !this.buffer) {
			this.buffer = null;
			let bytes: ArrayBuffer;
			if (item.kind === 'track') {
				const res = await fetch(item.track.audio);
				if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${item.track.audio}`);
				bytes = await res.arrayBuffer();
			} else bytes = await file!.arrayBuffer();
			if (id !== this.loadId) return;
			this.buffer = await this.ctx.decodeAudioData(bytes);
			this.url = audioKey;
		}
		const a = item.kind === 'track' ? (item.track.analysis ? await this.analysisFor(item.track.analysis) : null) : ((await localLibrary().get(item.id))?.analysis ?? null);
		this.follow(item.kind === 'local' && item.video ? file : null);
		if (id !== this.loadId) return;
		this.useAnalysis(a);
		this.playedBefore = 0;
		this.jumpCount = 0;
		this.jumpLog = [];
		this.recent = [];
		this.since = 0;
		this.pausedAt = Math.max(0, Math.min(startAt, this.buffer.duration - 0.05));
	}

	private useAnalysis(a: MusicAnalysis | null): void {
		this.analysis = a;
		this.graph = a?.infinite ?? null;
		this.from = new Map();
		for (const [i, j, q] of this.graph?.jumps ?? []) {
			let l = this.from.get(i);
			if (!l) this.from.set(i, (l = []));
			l.push([j, q]);
		}
		// The mood over each beat, from the curves: for heading toward a mood.
		const n = this.graph?.beats ?? 0;
		const e: number[] = [], b: number[] = [], d: number[] = [];
		if (a) {
			const c = a.curves;
			for (let i = 0; i < n; i++) {
				const t = a.beats[i]!;
				const k = Math.min(c.energy.length - 1, Math.floor(t * c.hz));
				e.push(c.energy[k] ?? 0);
				b.push(c.brightness[k] ?? 0);
				const dc = c.danceability;
				const m = dc ? Math.min(dc.length - 1, Math.max(0, Math.floor((t - 4) * (c.danceability_hz ?? 0.5)))) : 0;
				d.push(Math.min(1, (dc?.[m] ?? a.danceability) / 2.5));
			}
		}
		this.mood = { energy: e, brightness: b, danceability: d };
	}

	/**
	 * Shows a local video, muted, in the player box, kept to where the music is: seeking at each
	 * jump, and nudged back when it drifts more than a fifth of a second. Null: none.
	 */
	private follow(file: File | null): void {
		if (this.followTimer) clearInterval(this.followTimer);
		this.followTimer = null;
		if (!file) {
			if (this.follower) {
				this.follower.pause();
				this.follower.remove();
			}
			if (this.followUrl) URL.revokeObjectURL(this.followUrl);
			this.follower = null;
			this.followUrl = '';
			return;
		}
		const host = this.hostOf();
		if (!host) return;
		if (!this.follower) {
			const v = document.createElement('video');
			v.muted = true;
			v.playsInline = true;
			v.preload = 'auto';
			v.style.cssText = 'width:100%;height:100%;background:#000';
			this.follower = v;
		}
		if (this.followUrl) URL.revokeObjectURL(this.followUrl);
		this.followUrl = URL.createObjectURL(file);
		this.follower.src = this.followUrl;
		host.replaceChildren(this.follower);
		this.followTimer = setInterval(() => {
			const v = this.follower;
			if (!v || v.readyState < 1) return;
			const want = this.position();
			if (Math.abs(v.currentTime - want) > 0.2) v.currentTime = want;
			if (this.playing && v.paused) void v.play().catch(() => {});
			if (!this.playing && !v.paused) v.pause();
		}, 100);
	}

	/** The muted video, into the player box again (the box changed). */
	refollow(): void {
		const host = this.hostOf();
		if (this.follower && host && this.follower.parentElement !== host) host.replaceChildren(this.follower);
	}

	play(): void {
		if (!this.ctx || !this.buffer || this.playing) return;
		void this.ctx.resume().then(() => {
			if (this.ctx!.state !== 'running') { this.emit({ type: 'paused' }); return; }
		});
		this.startFrom(this.pausedAt);
		this.playing = true;
		this.timer = setInterval(() => this.schedule(), TICK_MS);
		this.emit({ type: 'playing' });
	}

	pause(): void {
		if (!this.playing) return;
		this.pausedAt = this.position();
		this.playedBefore = this.played();
		this.halt();
		this.emit({ type: 'paused' });
	}

	/** Stop every sound and the scheduler; keeps where it was. */
	private halt(): void {
		this.playing = false;
		if (this.timer) clearInterval(this.timer);
		this.timer = null;
		const now = this.ctx?.currentTime ?? 0;
		for (const v of this.voices) this.stopVoice(v, now);
		this.voices = [];
		this.voice = null;
		this.anchors = [];
	}

	private stopVoice(v: Voice | null, at: number): void {
		if (!v) return;
		try {
			if (v.start > at) {
				// Not begun yet: it never sounds.
				v.node.onended = null;
				v.node.stop();
				v.node.disconnect();
				this.voices = this.voices.filter((x) => x !== v);
				return;
			}
			v.gain.gain.cancelScheduledValues(at);
			v.gain.gain.setValueAtTime(v.gain.gain.value, at);
			v.gain.gain.linearRampToValueAtTime(0, at + FADE);
			v.node.stop(at + FADE + 0.01);
		} catch { /* already stopped */ }
	}

	private startVoice(at: number, offset: number): Voice {
		const ctx = this.ctx!;
		const node = ctx.createBufferSource();
		node.buffer = this.buffer;
		const gain = ctx.createGain();
		gain.gain.setValueAtTime(0, at);
		gain.gain.linearRampToValueAtTime(1, at + FADE);
		node.connect(gain).connect(this.out!);
		node.start(at, offset);
		const v: Voice = { node, gain, start: at };
		this.voices.push(v);
		node.onended = () => {
			this.voices = this.voices.filter((x) => x !== v);
			if (this.voice?.node === node && this.playing && this.next < 0) {
				this.playing = false;
				if (this.timer) clearInterval(this.timer);
				this.timer = null;
				this.pausedAt = 0;
				this.emit({ type: 'ended' });
			}
		};
		return v;
	}

	private startFrom(song: number): void {
		const ctx = this.ctx!;
		const at = ctx.currentTime + 0.05;
		this.startedAt = at;
		this.voice = this.startVoice(at, song);
		const beats = this.analysis?.beats ?? [];
		const n = this.graph ? this.graph.beats : 0;
		// The first beat boundary after here.
		let k = 0;
		while (k < n && beats[k]! < song + 1e-3) k++;
		this.anchors = [{ ctx: at, song, beat: k - 1 }];
		this.next = k < n ? k : -1;
		this.nextAt = k < n ? at + (beats[k]! - song) : 0;
		this.schedule();
	}

	/** Decide every beat that starts within AHEAD seconds. */
	private schedule(): void {
		if (!this.ctx || !this.playing) return;
		const beats = this.analysis?.beats ?? [];
		const n = this.graph?.beats ?? 0;
		let guard = 0;
		while (this.next >= 0 && this.nextAt < this.ctx.currentTime + AHEAD && guard++ < 64) {
			const k = this.next;
			const to = this.choose(k);
			const at = this.nextAt;
			if (to !== k) {
				this.stopVoice(this.voice, at);
				this.voice = this.startVoice(at, beats[to]!);
				this.jumpCount++;
				this.jumpLog.push({ from: k, to, at, played: this.playedAt(at) });
				if (this.jumpLog.length > 32) this.jumpLog.shift();
				this.since = 0;
			} else this.since++;
			this.anchors.push({ ctx: at, song: beats[to]!, beat: to });
			if (this.anchors.length > 64) this.anchors.splice(0, this.anchors.length - 64);
			this.recent.push(to);
			if (this.recent.length > 96) this.recent.shift();
			const end = to + 1 < n ? beats[to + 1]! : -1;
			if (end < 0) { this.next = -1; break; }
			this.nextAt = at + (end - beats[to]!);
			this.next = to + 1;
		}
		// Drop the anchors already well past, keeping the one now plays from.
		const now = this.ctx.currentTime;
		while (this.anchors.length > 2 && this.anchors[1]!.ctx <= now - 1) this.anchors.shift();
	}

	/** Which beat to play where beat `k` would come: `k` itself, or one it can jump to. */
	private choose(k: number): number {
		if (this.forced !== null) {
			const f = this.forced;
			this.forced = null;
			return f;
		}
		if (this.soon) {
			if (k === this.soon.from) {
				const to = this.soon.to;
				this.soonTaken = { ...this.soon, at: this.nextAt };
				this.soon = null;
				return to;
			}
			if (k < this.soon.from) return k;
			this.soon = null;
		}
		const s = this.settings;
		const ending = s.length > 0 && this.playedAt(this.nextAt) >= s.length;
		if (!s.on || ending || !this.graph) return k;
		const last = this.graph.last_jump_back;
		const forever = s.length === 0 && last !== null;
		// Playing forever, never past the last beat with a jump back: no jump lands beyond it, and
		// once there it must jump back. Past it all the same (a click on the map), straight back to
		// where that last beat would have jumped.
		if (forever && k > last) return this.rescue(last) ?? k;
		const options = (this.from.get(k) ?? []).filter(([j]) => !forever || j <= last);
		if (!options.length) return k;
		const mustBack = forever && k === last;
		if (this.since < s.minBeats && !mustBack) return k;
		const boredom = Math.min(2, this.since / 32);
		const here = this.moodGap(k);
		const scored: [number, number][] = [];
		if (!mustBack) {
			let v = s.stay * (1 - 0.3 * boredom) + s.guide * (here - this.moodGap(k + 1, LOOK)) * 2;
			scored.push([k, v]);
		}
		for (const [j, q] of options) {
			if (mustBack && j >= k) continue;
			const recency = this.recentness(j);
			let v = s.jumpiness * (0.4 + 0.6 * q) * (0.5 + boredom);
			v += s.novelty * (0.5 - recency);
			v += s.guide * (here - this.moodGap(j, LOOK)) * 2;
			scored.push([j, v]);
		}
		if (!scored.length) return k;
		for (const sc of scored) sc[1] = sc[1] * (1 + s.noise * (Math.random() * 2 - 1)) + s.noise * 0.3 * Math.random();
		scored.sort((x, y) => y[1] - x[1]);
		const top = scored.slice(0, Math.max(1, Math.round(s.dither)));
		const lo = Math.min(...top.map((x) => x[1]));
		const w = top.map((x) => x[1] - lo + 0.05);
		let r = Math.random() * w.reduce((a, b) => a + b, 0);
		for (let i = 0; i < top.length; i++) {
			r -= w[i]!;
			if (r <= 0) return top[i]![0];
		}
		return top[0]![0];
	}

	/** The best jump back from beat `b`: where a piece playing forever goes from its end. */
	private rescue(b: number): number | null {
		let best: [number, number] | null = null;
		for (const [j, q] of this.from.get(b) ?? []) if (j < b && (!best || q > best[1])) best = [j, q];
		return best ? best[0] : null;
	}

	/** How far the music from beat `j` (over `span` beats) is from the mood asked for, 0 to 1. */
	private moodGap(j: number, span = 1): number {
		const t = this.settings.target;
		const keys = (['energy', 'brightness', 'danceability'] as const).filter((x) => t[x] !== null);
		if (!keys.length) return 0;
		let sum = 0, count = 0;
		const n = this.mood.energy.length;
		for (let i = j; i < Math.min(n, j + span); i++) {
			for (const key of keys) {
				sum += Math.abs((this.mood[key][i] ?? 0) - (t[key] as number));
				count++;
			}
		}
		return count ? sum / count : 1;
	}

	private recentness(j: number): number {
		for (let i = this.recent.length - 1; i >= 0; i--) {
			if (Math.abs(this.recent[i]! - j) < 4) return 1 - (this.recent.length - 1 - i) / this.recent.length;
		}
		return 0;
	}

	/** The piece has its jump map: without one it plays straight through. */
	hasMap(): boolean {
		return !!this.graph?.jumps.length;
	}

	/** Seconds into the piece, as heard now. */
	position(): number {
		if (!this.playing || !this.ctx) return this.pausedAt;
		const now = this.ctx.currentTime;
		let a = this.anchors[0];
		for (const x of this.anchors) if (x.ctx <= now) a = x;
		if (!a) return this.pausedAt;
		return Math.max(0, a.song + (now - a.ctx));
	}

	/** Seconds played since the piece started, jumps and all. */
	played(): number {
		return this.playing && this.ctx ? this.playedAt(this.ctx.currentTime) : this.playedBefore;
	}
	private playedAt(t: number): number {
		return this.playedBefore + Math.max(0, t - this.startedAt);
	}

	duration(): number {
		return this.buffer?.duration ?? 0;
	}

	setVolume(v: number): void {
		this.volume = Math.max(0, Math.min(1, v));
		if (this.out && this.ctx) this.out.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
	}

	/** Go to beat `j` at the next beat. */
	goTo(j: number): void {
		const n = this.graph?.beats ?? 0;
		if (j < 0 || j >= n || !this.ctx) return;
		this.soon = this.soonTaken = null;
		if (!this.playing) {
			this.pausedAt = this.analysis?.beats[j] ?? 0;
			return;
		}
		this.undecide();
		this.forced = j;
		this.schedule();
	}

	/**
	 * The places it could jump from, in the order it comes to them playing straight on from beat
	 * `b`, each with its best jump: the first `count` of them. Playing forever, no jump lands past
	 * the last beat that jumps back, and that beat is the last exit.
	 */
	exits(b: number, count: number): { from: number; to: number }[] {
		const out: { from: number; to: number }[] = [];
		const n = this.graph?.beats ?? 0;
		const last = this.graph?.last_jump_back ?? null;
		const forever = this.settings.length === 0 && last !== null;
		for (let k = Math.max(0, b); k < n && out.length < count; k++) {
			if (forever && k > last!) {
				const r = this.rescue(last!);
				if (r !== null) out.push({ from: k, to: r });
				break;
			}
			let best: [number, number] | null = null;
			for (const [j, q] of this.from.get(k) ?? []) {
				if (forever && j > last!) continue;
				if (!best || q > best[1]) best = [j, q];
			}
			if (best) out.push({ from: k, to: best[0] });
			if (forever && k === last) break;
		}
		return out;
	}

	/** The beat that plays next, as the map counts exits from it. */
	nextBeat(): number {
		if (this.playing) {
			const now = (this.ctx?.currentTime ?? 0) + 0.03;
			const pending = this.anchors.find((x) => x.ctx > now);
			const before = [...this.anchors].reverse().find((x) => x.ctx <= now);
			if (pending && before) return before.beat + 1;
			return this.next;
		}
		const beats = this.analysis?.beats ?? [];
		let b = 0;
		while (b + 1 < beats.length && beats[b + 1]! <= this.pausedAt) b++;
		return b + 1;
	}

	/**
	 * Jump soon: play straight on to the `nth` place it could jump from, and take that place's best
	 * jump there. Each exit it passes on the way plays through. Nothing to jump from: no change.
	 */
	jumpSoon(nth = 1): { from: number; to: number } | null {
		if (!this.graph) return null;
		const plan = this.exits(this.nextBeat(), Math.max(1, nth));
		const pick = plan[Math.min(Math.max(1, nth), plan.length) - 1] ?? null;
		if (!pick) return null;
		this.forced = null;
		if (this.playing) this.undecide();
		this.soon = pick;
		this.soonTaken = null;
		if (this.playing) this.schedule();
		return pick;
	}

	/**
	 * One exit later: the jump asked for moves on to the next place it could jump from after it.
	 * With none asked for, the next exit, as jumpSoon(1).
	 */
	jumpLater(): { from: number; to: number } | null {
		if (!this.graph) return null;
		if (this.playing) this.undecide();
		const after = this.soon ?? null;
		if (!after) return this.jumpSoon(1);
		const pick = this.exits(after.from + 1, 1)[0] ?? null;
		if (pick) this.soon = pick;
		if (this.playing) this.schedule();
		return this.soon;
	}

	/** Forget the jump asked for: it plays on as it would have. */
	cancelJumpSoon(): void {
		if (this.playing) this.undecide();
		this.soon = this.soonTaken = null;
		if (this.playing) this.schedule();
	}

	/** Forget what was decided past the next beat: voices not yet begun never sound, and the one sounding now plays on to that beat. */
	private undecide(): void {
		if (!this.ctx) return;
		const cut = this.ctx.currentTime + 0.03;
		const firstPending = this.anchors.findIndex((x) => x.ctx > cut);
		if (firstPending <= 0) return;
		const before = this.anchors[firstPending - 1]!;
		const at = this.anchors[firstPending]!.ctx;
		// A jump asked for and decided but not yet heard is asked for again.
		if (this.soonTaken && this.soonTaken.at > cut) { this.soon = { from: this.soonTaken.from, to: this.soonTaken.to }; this.soonTaken = null; }
		for (const v of [...this.voices]) if (v.start > cut) this.stopVoice(v, cut);
		const dropped = this.jumpLog.filter((x) => x.at > cut).length;
		this.jumpLog = this.jumpLog.filter((x) => x.at <= cut);
		this.jumpCount -= dropped;
		this.voice = this.voices.filter((v) => v.start <= cut).pop() ?? null;
		this.anchors = this.anchors.slice(0, firstPending);
		this.next = before.beat + 1;
		this.nextAt = at;
	}

	setSettings(p: Partial<InfiniteSettings>): void {
		this.settings = { ...this.settings, ...p, target: { ...this.settings.target, ...(p.target ?? {}) } };
	}

	state(): InfiniteState {
		const t = this.position();
		const beats = this.analysis?.beats ?? [];
		let b = 0;
		while (b + 1 < beats.length && beats[b + 1]! <= t) b++;
		const now = this.ctx?.currentTime ?? 0;
		const heard = this.playing ? this.jumpLog.filter((x) => x.at <= now) : this.jumpLog;
		const ahead = this.jumpLog.length - heard.length;
		return {
			beat: b,
			beats: this.graph?.beats ?? 0,
			jumps: this.jumpCount - ahead,
			played: this.played(),
			lastJump: heard[heard.length - 1] ?? null,
			ending: this.settings.length > 0 && this.played() >= this.settings.length,
			soon: this.soon ?? (this.soonTaken && this.soonTaken.at > now ? { from: this.soonTaken.from, to: this.soonTaken.to } : null),
			graph: this.graph,
			beatTimes: beats,
		};
	}

	destroy(): void {
		this.halt();
		this.follow(null);
		this.buffer = null;
		this.fns.clear();
	}
}
