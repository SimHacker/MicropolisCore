/**
 * The sources behind the player contract (types.ts MusicSource): an audio element for MP3s and
 * other audio URLs, YouTube's IFrame player for videos and playlists, and a Bandcamp embed, which
 * has no programming interface, so the person plays it and the Jukebox does not try to.
 */
import type { Item, MusicSource, SourceEvent } from './types.js';
import { localLibrary } from './local.js';

class Emitter {
	private fns = new Set<(e: SourceEvent) => void>();
	on(fn: (e: SourceEvent) => void): () => void {
		this.fns.add(fn);
		return () => this.fns.delete(fn);
	}
	emit(e: SourceEvent): void {
		for (const fn of this.fns) fn(e);
	}
}

/** An MP3 or other audio URL, in an audio element. */
export class AudioSource extends Emitter implements MusicSource {
	readonly kind = 'audio' as const;
	readonly controllable = true;
	private el: HTMLAudioElement;
	constructor() {
		super();
		this.el = new Audio();
		this.el.preload = 'auto';
		this.el.addEventListener('playing', () => this.emit({ type: 'playing' }));
		this.el.addEventListener('pause', () => { if (!this.el.ended) this.emit({ type: 'paused' }); });
		this.el.addEventListener('ended', () => this.emit({ type: 'ended' }));
		this.el.addEventListener('waiting', () => this.emit({ type: 'waiting' }));
		this.el.addEventListener('stalled', () => this.emit({ type: 'waiting' }));
		this.el.addEventListener('error', () => {
			const code = this.el.error?.code ?? 0;
			// 2 is the network: worth trying again. 3 and 4 are the file itself: move on.
			this.emit({ type: 'error', message: `audio error ${code}${this.el.error?.message ? `: ${this.el.error.message}` : ''}`, fatal: code === 3 || code === 4 });
		});
	}
	async load(item: Item, startAt = 0): Promise<void> {
		const url = item.kind === 'track' ? item.track.audio : item.kind === 'audio' ? item.url : '';
		if (!url) throw new Error(`An audio source cannot play ${item.kind}`);
		if (this.el.src !== url) this.el.src = url;
		// Always to where asked, the start included: the same piece again begins at its beginning.
		const seek = () => { try { this.el.currentTime = startAt; } catch { /* not seekable yet */ } };
		if (this.el.readyState >= 1) seek();
		else this.el.addEventListener('loadedmetadata', seek, { once: true });
	}
	play(): void {
		void this.el.play().catch((e: Error) => {
			// A browser that wants a click first says NotAllowedError: not an error in the music.
			this.emit(e.name === 'NotAllowedError' ? { type: 'paused' } : { type: 'error', message: e.message, fatal: false });
		});
	}
	pause(): void { this.el.pause(); }
	position(): number { return this.el.currentTime || 0; }
	duration(): number { return Number.isFinite(this.el.duration) ? this.el.duration : 0; }
	setVolume(v: number): void { this.el.volume = Math.max(0, Math.min(1, v)); }
	destroy(): void { this.el.pause(); this.el.removeAttribute('src'); this.el.load(); }
}

type YTPlayer = {
	loadVideoById(o: { videoId: string; startSeconds?: number }): void;
	loadPlaylist(o: { list: string; listType: 'playlist'; index?: number }): void;
	cueVideoById(o: { videoId: string; startSeconds?: number }): void;
	cuePlaylist(o: { list: string; listType: 'playlist'; index?: number }): void;
	playVideo(): void; pauseVideo(): void; nextVideo(): void;
	getCurrentTime(): number; getDuration(): number; setVolume(v: number): void;
	getPlaylist(): string[] | null; getPlaylistIndex(): number; playVideoAt(i: number): void;
	getVideoData?(): { title?: string };
	destroy(): void;
};
declare global {
	interface Window { YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer }; onYouTubeIframeAPIReady?: () => void }
}

let ytApi: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
	if (window.YT?.Player) return Promise.resolve();
	if (ytApi) return ytApi;
	ytApi = new Promise<void>((resolve, reject) => {
		const before = window.onYouTubeIframeAPIReady;
		window.onYouTubeIframeAPIReady = () => { before?.(); resolve(); };
		const s = document.createElement('script');
		s.src = 'https://www.youtube.com/iframe_api';
		s.onerror = () => { ytApi = null; reject(new Error('YouTube did not load: offline, or blocked')); };
		document.head.appendChild(s);
	});
	return ytApi;
}

/** A YouTube video or playlist, in YouTube's IFrame player, shown in `host`. */
export class YouTubeSource extends Emitter implements MusicSource {
	readonly kind = 'youtube' as const;
	readonly controllable = true;
	private player: YTPlayer | null = null;
	private ready: Promise<void> | null = null;
	private volume = 100;
	private inList = false;
	title = '';
	constructor(private host: HTMLElement) { super(); }
	/** The list the player was made with, if it was made for a playlist. */
	private madeFor = '';
	/**
	 * The player, made once. A playlist is given to the player as it is made (its playerVars, as
	 * YouTube's own embeds take a list): loadPlaylist on a player made without one is refused with
	 * error 2, so a playlist gets a player of its own, made again for another list.
	 */
	private make(list?: { id: string; index: number }): Promise<void> {
		const want = list ? `${list.id}#${list.index}` : '';
		if (this.ready && (!list || this.madeFor === want)) return this.ready;
		if (this.player) { this.player.destroy(); this.player = null; }
		this.madeFor = want;
		const vars: Record<string, unknown> = { playsinline: 1, rel: 0, modestbranding: 1 };
		if (list) Object.assign(vars, { listType: 'playlist', list: list.id, index: list.index });
		this.ready = loadYouTubeApi().then(() => new Promise<void>((resolve) => {
			const box = document.createElement('div');
			this.host.replaceChildren(box);
			this.player = new window.YT!.Player(box, {
				width: '100%', height: '100%',
				playerVars: vars,
				events: {
					onReady: () => { this.player?.setVolume(this.volume); resolve(); },
					onStateChange: (e: { data: number }) => {
						if (e.data === 1) { this.title = this.player?.getVideoData?.().title ?? this.title; this.emit({ type: 'playing' }); }
						else if (e.data === 2) this.emit({ type: 'paused' });
						else if (e.data === 3) this.emit({ type: 'waiting' });
						else if (e.data === 0) {
							// In a playlist YouTube goes on by itself; only the last video's end is the end.
							const list = this.player?.getPlaylist();
							if (!this.inList || !list || this.player!.getPlaylistIndex() >= list.length - 1) this.emit({ type: 'ended' });
						}
					},
					onError: (e: { data: number }) => {
						// 100: gone; 101 and 150: its owner forbids playing it elsewhere; 2 and 5: bad id or player.
						const why = e.data === 100 ? 'the video is gone, or private' : e.data === 101 || e.data === 150 ? 'its owner does not allow it to play outside YouTube' : e.data === 2 ? 'the address does not name a YouTube video or playlist' : e.data === 5 ? 'it cannot play in a web page player' : `YouTube error ${e.data}`;
						if (this.inList && this.nextWithin()) return;
						this.emit({ type: 'error', message: why, fatal: true });
					},
				},
			});
		}));
		return this.ready;
	}
	async load(item: Item, startAt = 0, cue = false): Promise<void> {
		if (item.kind === 'youtube-list') {
			// A new player, made with the list in it: it starts cued at `at`.
			await this.make({ id: item.listId, index: item.at ?? 0 });
			this.inList = true;
			if (!cue) this.player!.playVideo();
			return;
		}
		// A player made for a playlist is made again without one for a single video.
		if (this.madeFor) this.ready = null;
		await this.make();
		if (item.kind === 'youtube') {
			this.inList = false;
			const o = { videoId: item.videoId, startSeconds: startAt || item.start || 0 };
			if (cue) this.player!.cueVideoById(o);
			else this.player!.loadVideoById(o);
		} else throw new Error(`YouTube cannot play ${item.kind}`);
	}
	play(): void { this.player?.playVideo(); }
	pause(): void { this.player?.pauseVideo(); }
	/** The playlist's video ids and the one playing, once YouTube's player has loaded the list. */
	playlist(): { ids: string[]; index: number } | null {
		if (!this.inList) return null;
		const ids = this.player?.getPlaylist?.();
		return ids && ids.length ? { ids, index: this.player!.getPlaylistIndex() } : null;
	}
	/** Plays the playlist's i-th video. */
	playIndex(i: number): boolean {
		if (!this.inList || !this.player) return false;
		this.player.playVideoAt(i);
		return true;
	}
	position(): number { return this.player?.getCurrentTime?.() ?? 0; }
	duration(): number { return this.player?.getDuration?.() ?? 0; }
	setVolume(v: number): void { this.volume = Math.round(Math.max(0, Math.min(1, v)) * 100); this.player?.setVolume(this.volume); }
	nextWithin(): boolean {
		const list = this.player?.getPlaylist();
		if (!this.player || !list || this.player.getPlaylistIndex() >= list.length - 1) return false;
		this.player.nextVideo();
		return true;
	}
	destroy(): void { this.player?.destroy(); this.player = null; this.ready = null; this.madeFor = ''; this.host.replaceChildren(); }
}

/**
 * A file from the person's own disk (local.ts), in a video element: a video shows in the player
 * box, and an audio file plays from it unseen while the box shows its title. The file is read
 * where it is, by a blob URL; nothing is copied.
 */
export class LocalSource extends Emitter implements MusicSource {
	readonly kind = 'local' as const;
	readonly controllable = true;
	private el: HTMLVideoElement;
	private url = '';
	private id = '';
	constructor(private host: HTMLElement) {
		super();
		this.el = document.createElement('video');
		this.el.preload = 'auto';
		this.el.playsInline = true;
		this.el.style.width = '100%';
		this.el.style.height = '100%';
		this.el.style.background = '#000';
		this.el.addEventListener('playing', () => this.emit({ type: 'playing' }));
		this.el.addEventListener('pause', () => { if (!this.el.ended) this.emit({ type: 'paused' }); });
		this.el.addEventListener('ended', () => this.emit({ type: 'ended' }));
		this.el.addEventListener('waiting', () => this.emit({ type: 'waiting' }));
		this.el.addEventListener('error', () => this.emit({ type: 'error', message: `this file would not play${this.el.error?.message ? `: ${this.el.error.message}` : ''}`, fatal: true }));
	}
	async load(item: Item, startAt = 0): Promise<void> {
		if (item.kind !== 'local') throw new Error(`A local source cannot play ${item.kind}`);
		if (this.id !== item.id) {
			const file = await localLibrary().file(item.id);
			if (!file) throw new Error(`${item.title}: the file can't be read now. Reconnect it, or find it in a folder`);
			if (this.url) URL.revokeObjectURL(this.url);
			this.url = URL.createObjectURL(file);
			this.id = item.id;
			this.el.src = this.url;
		}
		if (item.video) this.host.replaceChildren(this.el);
		else {
			const card = document.createElement('div');
			card.className = 'local-card';
			card.textContent = `♫ ${item.title}`;
			card.style.cssText = 'display:flex;align-items:center;justify-content:center;height:100%;padding:8px;text-align:center;font-weight:700;background:#123;color:#cde';
			this.host.replaceChildren(card);
		}
		const seek = () => { try { this.el.currentTime = startAt; } catch { /* not seekable yet */ } };
		if (this.el.readyState >= 1) seek();
		else this.el.addEventListener('loadedmetadata', seek, { once: true });
	}
	play(): void {
		void this.el.play().catch((e: Error) => this.emit(e.name === 'NotAllowedError' ? { type: 'paused' } : { type: 'error', message: e.message, fatal: false }));
	}
	pause(): void { this.el.pause(); }
	position(): number { return this.el.currentTime || 0; }
	duration(): number { return Number.isFinite(this.el.duration) ? this.el.duration : 0; }
	setVolume(v: number): void { this.el.volume = Math.max(0, Math.min(1, v)); }
	destroy(): void {
		this.el.pause();
		this.el.removeAttribute('src');
		this.el.load();
		if (this.url) URL.revokeObjectURL(this.url);
		this.url = this.id = '';
		this.host.replaceChildren();
	}
}

/**
 * A Bandcamp album or track, in Bandcamp's own embedded player. Bandcamp offers no way for a page to
 * play, pause or hear the end of it, so the Jukebox shows it, the person presses its play button,
 * and automation waits for them to choose the next piece.
 */
export class BandcampSource extends Emitter implements MusicSource {
	readonly kind = 'bandcamp' as const;
	readonly controllable = false;
	constructor(private host: HTMLElement) { super(); }
	async load(item: Item): Promise<void> {
		if (item.kind !== 'bandcamp') throw new Error(`Bandcamp cannot play ${item.kind}`);
		if (!item.embed) {
			this.host.replaceChildren();
			window.open(item.page, '_blank', 'noopener');
			return;
		}
		const f = document.createElement('iframe');
		f.src = item.embed;
		f.style.cssText = 'border:0;width:100%;height:120px';
		f.allow = 'autoplay';
		this.host.replaceChildren(f);
	}
	play(): void {}
	pause(): void {}
	position(): number { return 0; }
	duration(): number { return 0; }
	setVolume(): void {}
	destroy(): void { this.host.replaceChildren(); }
}
