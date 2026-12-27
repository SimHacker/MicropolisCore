/**
 * The Jukebox: a list of pieces, played in turn or at random, through whichever source suits each
 * (sources.ts), with the player in charge.
 *
 * - Automatic: when a piece ends, the next one starts. Off, the Jukebox stops at the end of each
 *   piece, and plays only what the player asks for; on again, it carries on from where it is.
 * - It keeps going: a piece that stalls (playing, but its clock not moving) is tried again from where
 *   it was, then skipped; a network error is retried with a growing wait; a piece that cannot play
 *   (gone, or not allowed to be embedded) is skipped. When the browser goes offline it waits, and
 *   picks up again when it is back. After every piece in the list has failed in a row it stops and
 *   says so, instead of spinning.
 * - The game can interrupt it: `interrupt('pause')` or `interrupt('duck')` returns a release
 *   function; while any interruption holds, the music is paused or quieted, and when the last is
 *   released it comes back as it was (an easter egg's video, a sound that must be heard).
 */
import { AudioSource, BandcampSource, LocalSource, YouTubeSource } from './sources.js';

/** Video titles from YouTube's oEmbed, which answers any page, by video id; fetched once each. */
const titles = new Map<string, Promise<string | null>>();
function youtubeTitle(id: string): Promise<string | null> {
	let t = titles.get(id);
	if (!t) {
		t = fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`)
			.then((r) => (r.ok ? r.json() : null))
			.then((j: { title?: string } | null) => j?.title ?? null)
			.catch(() => null);
		titles.set(id, t);
	}
	return t;
}
import { localLibrary, type LocalRecord } from './local.js';
import { itemFromUrl, urlNote } from './url.js';
import type { Album, Item, MusicSource, PlaylistEntry, SourceEvent } from './types.js';
import { musicAt, type MusicAnalysis, type MusicNow } from './analysis.js';
import { InfiniteSource, type InfiniteSettings } from './infinite.js';

export type JukeboxState = 'stopped' | 'loading' | 'playing' | 'paused' | 'waiting' | 'offline' | 'failed';

export interface JukeboxView {
	state: JukeboxState;
	automatic: boolean;
	shuffle: boolean;
	index: number;
	items: { item: Item; on: boolean; label: string }[];
	current: Item | null;
	position: number;
	duration: number;
	volume: number;
	/** What the Jukebox last had to say: why it skipped or stopped. */
	note: string;
	/** Being held paused or quiet by the game. */
	interrupted: 'pause' | 'duck' | null;
	/** The current piece needs the player's own hand (Bandcamp's player). */
	manual: boolean;
	/** Our own pieces play through the Infinite Jukebox (infinite.ts), jumping between beats that sound alike. */
	infinite: boolean;
	/** Seconds played of the current piece, jumps and all (the same as position without the Infinite Jukebox). */
	played: number;
}

const STALL_SECONDS = 15;
const DUCK = 0.15;

export function itemLabel(item: Item): string {
	return item.kind === 'track' ? `${item.track.title} · ${item.track.artist}` : item.title;
}

export function itemsFromPlaylist(entries: PlaylistEntry[], albums: Album[]): Item[] {
	const out: Item[] = [];
	for (const e of entries) {
		if ('album' in e) {
			const a = albums.find((x) => x.id === e.album);
			if (a) for (const t of a.tracks) out.push({ kind: 'track', track: t, album: a });
		} else out.push(itemFromUrl(e.url, e.title));
	}
	return out;
}

export class Jukebox {
	private items: { item: Item; on: boolean }[] = [];
	private index = -1;
	private state: JukeboxState = 'stopped';
	private automatic = true;
	private shuffle = false;
	private volume = 0.8;
	private note = '';
	private sources: Partial<Record<'audio' | 'youtube' | 'bandcamp' | 'local' | 'infinite', MusicSource>> = {};
	private infiniteOn = false;
	private source: MusicSource | null = null;
	private offSource: (() => void) | null = null;
	private failures = 0;
	private retries = 0;
	private lastPos = -1;
	private stillFor = 0;
	private watchdog: ReturnType<typeof setInterval> | null = null;
	private holds = new Map<number, 'pause' | 'duck'>();
	private holdId = 0;
	private resumeAfterHold = false;
	private listeners = new Set<(v: JukeboxView) => void>();
	private history: number[] = [];
	/** The current piece's analysis, once fetched; fetched ones are kept. */
	private analysis: MusicAnalysis | null = null;
	private analyses = new Map<string, Promise<MusicAnalysis | null>>();

	constructor(private host: HTMLElement | null = null) {
		if (typeof window !== 'undefined') {
			window.addEventListener('offline', this.wentOffline);
			window.addEventListener('online', this.cameOnline);
		}
		this.watchdog = setInterval(() => this.watch(), 1000);
	}

	/**
	 * Where video players (YouTube, Bandcamp) are shown. A player is a frame inside its box and can't
	 * move to another, so when the box changes the players in the old one go. If one was playing, the
	 * piece stops where it was (the frame is gone, and its sound with it); a new box cues it there
	 * again, paused, so Play carries on from the same moment. Pieces played by the page itself (MP3s,
	 * the Infinite Jukebox) don't need the box and play on.
	 */
	setHost(el: HTMLElement | null): void {
		if (el === this.host) return;
		this.host = el;
		const current = this.source;
		for (const kind of ['youtube', 'bandcamp', 'local'] as const) {
			const s = this.sources[kind];
			if (!s) continue;
			if (s === current) {
				this.resumeAt = s.position();
				this.offSource?.();
				this.offSource = null;
				this.source = null;
				this.note = 'Stopped when its panel closed: open it and press play to carry on';
				this.setState('paused');
			}
			s.destroy();
			delete this.sources[kind];
		}
		// A video piece with no player, now that there is a box again: cue it where it stopped.
		const item = this.items[this.index]?.item;
		const video = item && (item.kind === 'youtube' || item.kind === 'youtube-list' || item.kind === 'bandcamp' || item.kind === 'local');
		if (el && video && !this.source) void this.playAt(this.index, false, this.resumeAt, false);
		// The Infinite Jukebox's muted copy of a local video moves to the new box.
		if (el) (this.sources.infinite as InfiniteSource | undefined)?.refollow();
	}
	/** Where a video piece stopped when its box went, for the next box to cue it at. */
	private resumeAt = 0;

	setItems(items: Item[]): void {
		this.items = items.map((item) => ({ item, on: true }));
		this.index = -1;
		this.changed();
	}

	add(item: Item, playNow = false): void {
		this.items.push({ item, on: true });
		if (playNow) void this.playAt(this.items.length - 1);
		else this.changed();
	}

	/** Your own files' records (local.ts) on the list, each once; the first played if asked. */
	addLocal(records: LocalRecord[], playFirst = false): void {
		let first = -1;
		for (const r of records) {
			let i = this.items.findIndex((x) => x.item.kind === 'local' && x.item.id === r.id);
			if (i < 0) {
				this.items.push({ item: { kind: 'local', id: r.id, title: r.title, video: r.video, analyzed: !!r.analysis?.infinite }, on: true });
				i = this.items.length - 1;
			}
			if (first < 0) first = i;
		}
		if (playFirst && first >= 0) void this.playAt(first);
		else this.changed();
	}

	/** A local file's analysis is made: with the Infinite Jukebox on, the piece moves to it. */
	markAnalyzed(id: string): void {
		const i = this.items.findIndex((x) => x.item.kind === 'local' && x.item.id === id);
		if (i < 0) return;
		const item = this.items[i]!.item as Extract<Item, { kind: 'local' }>;
		item.analyzed = true;
		if (i === this.index && this.infiniteOn) {
			const at = this.source?.position() ?? 0;
			const playing = this.state === 'playing' || this.state === 'loading' || this.state === 'waiting';
			this.source?.pause();
			void this.playAt(i, false, at, playing);
		} else this.changed();
	}

	/** Adds what a URL is (url.ts), and says in the note what it was taken for. A YouTube page with no video or playlist isn't added. */
	/**
	 * A YouTube playlist's videos onto its item, as the player reports them (the ids, and which is
	 * playing), with their titles looked up as they come: the list shows inside the playlist.
	 */
	private syncPlaylist(): void {
		const item = this.items[this.index]?.item;
		const src = this.source;
		if (item?.kind !== 'youtube-list' || !(src instanceof YouTubeSource)) return;
		const list = src.playlist();
		if (!list) return;
		const known = new Map((item.videos ?? []).map((v) => [v.id, v.title]));
		const same = item.videos?.length === list.ids.length && item.at === list.index;
		if (!same) {
			item.videos = list.ids.map((id) => ({ id, title: known.get(id) }));
			item.at = list.index;
			this.changed();
		}
		// The playlist's own name, from oEmbed, once.
		if (item.title === 'YouTube playlist' && !this.namingList.has(item.listId)) {
			this.namingList.add(item.listId);
			void fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/playlist?list=${item.listId}`)}`)
				.then((r) => (r.ok ? r.json() : null))
				.then((j: { title?: string } | null) => { if (j?.title) { item.title = j.title; this.changed(); } })
				.catch(() => {});
		}
		const playing = (src as unknown as { title?: string }).title;
		const here = item.videos?.[list.index];
		if (here && playing && !here.title) { here.title = playing; this.changed(); }
		for (const v of item.videos ?? []) {
			if (v.title) continue;
			void youtubeTitle(v.id).then((t) => {
				if (t && !v.title) { v.title = t; this.changed(); }
			});
		}
	}

	/** Playlists whose own name has been asked for. */
	private namingList = new Set<string>();

	/** Plays video j of the YouTube playlist at i: at once if it is playing, else the playlist from there. */
	playInList(i: number, j: number): void {
		const item = this.items[i]?.item;
		if (item?.kind !== 'youtube-list') return;
		item.at = j;
		if (i === this.index && this.source instanceof YouTubeSource && this.source.playIndex(j)) { this.changed(); return; }
		void this.playAt(i);
	}

	addUrl(url: string, playNow = true): void {
		const item = itemFromUrl(url);
		const note = urlNote(url, item);
		let address = true;
		try {
			new URL(url.trim());
		} catch {
			address = false;
		}
		const youtubePage = item.kind === 'page' && /youtube|youtu\.be/.test(item.url);
		if (address && !youtubePage) this.add(item, playNow);
		this.note = note;
		this.changed();
	}

	remove(i: number): void {
		if (i === this.index) this.stop();
		this.items.splice(i, 1);
		if (this.index > i) this.index--;
		this.changed();
	}

	setOn(i: number, on: boolean): void {
		const it = this.items[i];
		if (it) it.on = on;
		this.changed();
	}

	setAutomatic(on: boolean): void {
		this.automatic = on;
		this.note = on ? 'Automatic: on to the next piece by itself' : 'Manual: stops at the end of each piece';
		this.changed();
	}

	setShuffle(on: boolean): void {
		this.shuffle = on;
		this.changed();
	}

	setVolume(v: number): void {
		this.volume = Math.max(0, Math.min(1, v));
		this.applyVolume();
		this.changed();
	}

	/**
	 * The Infinite Jukebox: our own pieces (with an analysis) play through Web Audio and jump between
	 * beats that sound alike, as long as asked. Turning it on or off starts the current piece again
	 * from where it is, through the other player.
	 */
	setInfinite(on: boolean): void {
		if (on === this.infiniteOn) return;
		this.infiniteOn = on;
		this.note = on ? 'Infinite: our pieces play on, jumping between beats that sound alike' : 'Infinite off: each piece plays straight through';
		// The current piece moves to the other player now, playing or not: paused, it is cued there,
		// so play resumes through the player the button shows.
		const cur = this.items[this.index]?.item;
		const wasPlaying = this.state === 'playing' || this.state === 'loading' || this.state === 'waiting';
		if ((cur?.kind === 'track' || (cur?.kind === 'local' && cur.analyzed)) && this.index >= 0) {
			const at = this.source?.position() ?? 0;
			this.source?.pause();
			void this.playAt(this.index, false, at, wasPlaying);
		} else this.changed();
	}

	/** The Infinite Jukebox's player, for its map and settings; null until it is first used. */
	infinite(): InfiniteSource | null {
		return (this.sources.infinite as InfiniteSource | undefined) ?? null;
	}

	/** The Infinite Jukebox's settings, made if need be. */
	infiniteSettings(p?: Partial<InfiniteSettings>): InfiniteSettings {
		const s = this.infiniteSource();
		if (p) { s.setSettings(p); this.changed(); }
		return s.settings;
	}

	private infiniteSource(): InfiniteSource {
		let s = this.sources.infinite as InfiniteSource | undefined;
		if (!s) {
			s = new InfiniteSource((url) => this.analysisAt(url), () => this.host);
			this.sources.infinite = s;
		}
		return s;
	}

	private analysisAt(url: string): Promise<MusicAnalysis | null> {
		let p = this.analyses.get(url);
		if (!p) {
			p = fetch(url)
				.then((r) => {
					if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
					return r.json() as Promise<MusicAnalysis>;
				})
				.catch((err) => {
					// Not kept: the next time the piece plays, it is fetched again.
					console.warn(`[jukebox] analysis ${url} did not load:`, err);
					this.analyses.delete(url);
					return null;
				});
			this.analyses.set(url, p);
		}
		return p;
	}

	/** Play: the current piece, or the first (or a random one) when none. */
	play(): void {
		if (this.holds.size) { this.resumeAfterHold = true; this.changed(); return; }
		if (this.index < 0 || !this.source) { void this.next(true); return; }
		if (this.state === 'failed') this.failures = 0;
		this.source.play();
	}

	pause(): void {
		this.resumeAfterHold = false;
		this.source?.pause();
		if (this.source && !this.source.controllable) this.setState('paused');
	}

	toggle(): void {
		if (this.state === 'playing' || this.state === 'loading' || this.state === 'waiting') this.pause();
		else this.play();
	}

	stop(): void {
		this.source?.pause();
		this.setState('stopped');
	}

	/**
	 * Whether moving to another piece should start it: not while paused or stopped on a piece, so a
	 * piece can be cued at its very start and begun on its first note.
	 */
	private get rolling(): boolean {
		return this.state === 'playing' || this.state === 'loading' || this.state === 'waiting' || this.index < 0;
	}

	/**
	 * On to the next piece: the next one checked, or a random one when shuffling. Playing, it plays;
	 * paused or stopped, it waits at the start of the piece (or `play` says which).
	 */
	async next(play = this.rolling): Promise<void> {
		if (play && this.source?.nextWithin?.()) return;
		const n = this.pick(1);
		if (n < 0) { this.note = 'Nothing to play: check some pieces'; this.setState('stopped'); return; }
		await this.playAt(n, true, 0, play);
	}

	/**
	 * Back: to the start of this piece (once it has played a few seconds; paused, at once), or else to
	 * the piece before. Playing, it plays; paused or stopped, it waits there.
	 */
	async prev(play = this.rolling): Promise<void> {
		const pos = this.source?.position() ?? 0;
		if (this.source && this.index >= 0 && pos > (play ? 4 : 0.25)) { await this.playAt(this.index, false, 0, play); return; }
		const back = this.history.pop();
		if (back !== undefined && back !== this.index) { await this.playAt(back, false, 0, play); return; }
		const n = this.pick(-1);
		if (n >= 0) await this.playAt(n, false, 0, play);
	}

	/** Pick piece `i` from the list: playing, it plays at once; paused or stopped, it waits at its start. */
	async choose(i: number): Promise<void> {
		await this.playAt(i, true, 0, this.rolling);
	}

	private pick(dir: 1 | -1): number {
		const on = this.items.map((x, i) => (x.on ? i : -1)).filter((i) => i >= 0);
		if (!on.length) return -1;
		if (this.shuffle && dir > 0) {
			const others = on.filter((i) => i !== this.index);
			const pool = others.length ? others : on;
			return pool[Math.floor(Math.random() * pool.length)]!;
		}
		const n = this.items.length;
		for (let k = 1; k <= n; k++) {
			const i = (((this.index + dir * k) % n) + n) % n;
			if (this.items[i]!.on) return i;
		}
		return -1;
	}

	/** Play piece `i` from `startAt` seconds; with `play` false, load it there and wait (cued). */
	async playAt(i: number, remember = true, startAt = 0, play = true): Promise<void> {
		const entry = this.items[i];
		if (!entry) return;
		if (remember && this.index >= 0 && this.index !== i) this.history.push(this.index);
		if (this.history.length > 100) this.history.shift();
		this.index = i;
		this.retries = 0;
		this.stillFor = 0;
		this.lastPos = -1;
		const item = entry.item;
		this.analysis = null;
		if (item.kind === 'track' && item.track.analysis) void this.fetchAnalysis(item.track.analysis, i);
		if (item.kind === 'local' && item.analyzed)
			void localLibrary().get(item.id).then((r) => {
				if (this.index === i) { this.analysis = r?.analysis ?? null; this.changed(); }
			});
		if (item.kind === 'page') {
			window.open(item.url, '_blank', 'noopener');
			this.note = `${item.title} opened in a tab of its own: it does not play inside another page`;
			this.setState('paused');
			return;
		}
		const src = this.sourceFor(item);
		if (src !== this.source) {
			this.source?.pause();
			this.offSource?.();
			this.source = src;
			this.offSource = src.on((e) => this.heard(e));
		}
		this.setState('loading');
		try {
			await src.load(item, startAt, !play);
			this.applyVolume();
			if (!src.controllable) {
				this.note = 'Press play in the player below. The Jukebox cannot start or stop it, so it waits for you to choose the next piece.';
				this.setState('paused');
				return;
			}
			if (src instanceof InfiniteSource && !src.hasMap()) {
				this.note = 'This piece has no jump map (its analysis did not load): it plays straight through';
				console.warn('[jukebox] Infinite Jukebox: no jump map for', itemLabel(item));
			}
			if (!play) {
				src.pause();
				this.note = startAt > 0 ? '' : 'Cued at the start: press play to begin on the first note';
				this.setState('paused');
				return;
			}
			if (this.holds.size) { this.resumeAfterHold = true; src.pause(); this.setState('paused'); return; }
			src.play();
		} catch (err) {
			this.heard({ type: 'error', message: (err as Error).message, fatal: !navigator.onLine ? false : true });
		}
	}

	private fetchAnalysis(url: string, i: number): Promise<MusicAnalysis | null> {
		return this.analysisAt(url).then((a) => {
			if (this.index === i) { this.analysis = a; this.changed(); }
			return a;
		});
	}

	/**
	 * The music now, from the playing piece's analysis: the beat, where in it, the tempo, the bar,
	 * energy, brightness, density, section. Null when nothing analyzed is playing.
	 */
	music(): MusicNow | null {
		if (!this.analysis || this.state !== 'playing') return null;
		return musicAt(this.analysis, this.source?.position() ?? 0);
	}

	private sourceFor(item: Item): MusicSource {
		if (this.infiniteOn && ((item.kind === 'track' && item.track.analysis) || (item.kind === 'local' && item.analyzed))) return this.infiniteSource();
		const kind = item.kind === 'track' || item.kind === 'audio' ? 'audio' : item.kind === 'bandcamp' ? 'bandcamp' : item.kind === 'local' ? 'local' : 'youtube';
		let s = this.sources[kind];
		if (!s) {
			const host = this.host ?? document.createElement('div');
			s = kind === 'audio' ? new AudioSource() : kind === 'bandcamp' ? new BandcampSource(host) : kind === 'local' ? new LocalSource(host) : new YouTubeSource(host);
			this.sources[kind] = s;
		}
		return s;
	}

	private heard(e: SourceEvent): void {
		switch (e.type) {
			case 'playing': {
				this.failures = 0;
				this.retries = 0;
				// A skip stays said; waiting and offline notes are over once it plays.
				if (/^(Offline|Back online|Cued at the start)|trying again/.test(this.note)) this.note = '';
				// YouTube says its video's own title once it plays.
				const cur = this.items[this.index]?.item;
				const yt = this.source as unknown as { title?: string };
				if (cur && cur.kind === 'youtube' && yt.title && cur.title === 'YouTube video') cur.title = yt.title;
				this.setState('playing');
				this.syncPlaylist();
				break;
			}
			case 'paused':
				if (this.state !== 'stopped') this.setState('paused');
				break;
			case 'waiting':
				this.setState(navigator.onLine ? 'waiting' : 'offline');
				break;
			case 'ended':
				if (this.automatic && !this.holds.size) void this.next();
				else this.setState('stopped');
				break;
			case 'error':
				void this.recover(e.message, e.fatal);
				break;
		}
	}

	/** Try again, or skip, after an error; stop when every piece has failed in a row. */
	private async recover(message: string, fatal: boolean): Promise<void> {
		if (!navigator.onLine) { this.note = 'Offline: the music carries on when the network is back'; this.setState('offline'); return; }
		const label = this.items[this.index] ? itemLabel(this.items[this.index]!.item) : 'the piece';
		if (!fatal && this.retries < 3) {
			this.retries++;
			const wait = 1000 * 2 ** this.retries;
			this.note = `${label}: ${message}; trying again in ${wait / 1000} s`;
			this.setState('waiting');
			const at = this.source?.position() ?? 0;
			const i = this.index;
			setTimeout(() => { if (this.index === i && this.state === 'waiting') void this.playAt(i, false, at); }, wait);
			return;
		}
		this.failures++;
		const playable = this.items.filter((x) => x.on).length;
		if (this.failures >= Math.max(1, playable)) {
			this.note = `Stopped: none of the pieces would play (last: ${label}, ${message})`;
			this.setState('failed');
			return;
		}
		this.note = `Skipped ${label}: ${message}`;
		if (this.automatic) await this.next();
		else this.setState('stopped');
	}

	/** Every second: a piece that says it plays but whose clock has not moved is stuck. */
	private watch(): void {
		if (this.state !== 'playing' && this.state !== 'waiting') { this.stillFor = 0; return; }
		this.syncPlaylist();
		const pos = this.source?.position() ?? 0;
		if (Math.abs(pos - this.lastPos) < 0.05) this.stillFor++;
		else this.stillFor = 0;
		this.lastPos = pos;
		if (this.stillFor >= STALL_SECONDS) {
			this.stillFor = 0;
			void this.recover(`stuck for ${STALL_SECONDS} s`, this.retries >= 2);
		}
		this.changed();
	}

	private wentOffline = (): void => {
		if (this.state === 'playing' || this.state === 'waiting' || this.state === 'loading') {
			this.note = 'Offline: the music carries on when the network is back';
			this.setState('offline');
		}
	};

	private cameOnline = (): void => {
		if (this.state === 'offline' && this.index >= 0) {
			this.note = 'Back online';
			void this.playAt(this.index, false, this.source?.position() ?? 0);
		}
	};

	/**
	 * Hold the music for the game: 'pause' stops it, 'duck' turns it down. Returns the release; when
	 * the last hold is released the music comes back as it was.
	 */
	interrupt(mode: 'pause' | 'duck' = 'pause'): () => void {
		const id = ++this.holdId;
		const wasPlaying = this.state === 'playing' || this.state === 'loading' || this.state === 'waiting';
		if (!this.holds.size) this.resumeAfterHold = wasPlaying;
		this.holds.set(id, mode);
		if (mode === 'pause') this.source?.pause();
		this.applyVolume();
		this.changed();
		return () => {
			if (!this.holds.delete(id)) return;
			this.applyVolume();
			if (!this.holds.size && this.resumeAfterHold) this.source?.play();
			this.changed();
		};
	}

	private applyVolume(): void {
		const ducked = [...this.holds.values()].includes('duck');
		this.source?.setVolume(ducked ? this.volume * DUCK : this.volume);
	}

	private setState(s: JukeboxState): void {
		this.state = s;
		this.changed();
	}

	get view(): JukeboxView {
		const holds = [...this.holds.values()];
		return {
			state: this.state,
			automatic: this.automatic,
			shuffle: this.shuffle,
			index: this.index,
			items: this.items.map((x) => ({ item: x.item, on: x.on, label: itemLabel(x.item) })),
			current: this.items[this.index]?.item ?? null,
			position: this.source?.position() ?? 0,
			duration: this.source?.duration() || (this.items[this.index]?.item.kind === 'track' ? (this.items[this.index]!.item as { track: { seconds?: number } }).track.seconds ?? 0 : 0),
			volume: this.volume,
			note: this.note,
			interrupted: holds.includes('pause') ? 'pause' : holds.length ? 'duck' : null,
			manual: !!this.source && !this.source.controllable,
			infinite: this.infiniteOn,
			played: this.source instanceof InfiniteSource ? this.source.played() : this.source?.position() ?? 0,
		};
	}

	subscribe(fn: (v: JukeboxView) => void): () => void {
		this.listeners.add(fn);
		fn(this.view);
		return () => this.listeners.delete(fn);
	}

	private changed(): void {
		const v = this.view;
		for (const fn of this.listeners) fn(v);
	}

	destroy(): void {
		if (this.watchdog) clearInterval(this.watchdog);
		window.removeEventListener('offline', this.wentOffline);
		window.removeEventListener('online', this.cameOnline);
		for (const s of Object.values(this.sources)) s?.destroy();
		this.listeners.clear();
	}
}

let shared: Jukebox | null = null;

/**
 * The page's one Jukebox, with the starting playlist: the panel shows it, and the game reaches it
 * to interrupt (an easter egg's video pauses it, a sound that must be heard ducks it).
 */
export function sharedJukebox(start: () => Item[]): Jukebox {
	if (!shared) {
		shared = new Jukebox();
		shared.setItems(start());
	}
	return shared;
}
