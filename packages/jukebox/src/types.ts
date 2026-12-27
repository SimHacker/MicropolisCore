/** A piece of ours: an MP3 on hyperties.org with its credits (content/music, made into catalog.generated.ts). */
export interface Track {
	id: string;
	title: string;
	artist: string;
	album: string;
	track?: number;
	year?: number;
	seconds?: number;
	audio: string;
	musicians: { name: string; plays: string }[];
	note?: string | null;
	links: { title: string; url: string }[];
	/** Its analysis (beats, energy, sections), when there is one: a URL to fetch it from. */
	analysis?: string | null;
}

export interface Album {
	id: string;
	title: string;
	artist: string;
	year?: number;
	genre?: string;
	cover: string | null;
	about: string;
	permission: string;
	links: { title: string; url: string }[];
	tracks: Track[];
}

/** One line of a playlist: one of our albums, or anything with a URL. */
export type PlaylistEntry = { album: string } | { url: string; title?: string };

/** What the Jukebox can play, each played by the source of its kind. */
export type Item =
	| { kind: 'track'; track: Track; album: Album }
	| { kind: 'audio'; url: string; title: string }
	| { kind: 'youtube'; videoId: string; title: string; start?: number }
	/** A YouTube playlist: its videos as YouTube's player reports them once it has loaded it, with their titles as found; `at`, the one playing or to start from. */
	| { kind: 'youtube-list'; listId: string; title: string; videos?: { id: string; title?: string }[]; at?: number }
	| { kind: 'bandcamp'; embed: string; page: string; title: string }
	| { kind: 'page'; url: string; title: string }
	/** A file on the person's own disk (local.ts), by its record; `analyzed` once its analysis is made, for the Infinite Jukebox. */
	| { kind: 'local'; id: string; title: string; video: boolean; analyzed: boolean };

export type SourceEvent =
	| { type: 'playing' }
	| { type: 'paused' }
	| { type: 'ended' }
	| { type: 'waiting' }
	| { type: 'error'; message: string; fatal: boolean };

/**
 * The music player contract: what every source (an audio element, YouTube's player, a Bandcamp
 * embed) does for the Jukebox, so the Jukebox drives them all the same way.
 */
export interface MusicSource {
	readonly kind: Item['kind'];
	/**
	 * True when the source can be told to play and pause and says when it ends. A Bandcamp embed
	 * cannot: the player presses its own button, and the Jukebox leaves automation to them.
	 */
	readonly controllable: boolean;
	/** Loads the piece at `startAt`. `cue`: only ready it, paused, without starting it (a player that starts by itself, as YouTube's does, mustn't). */
	load(item: Item, startAt?: number, cue?: boolean): Promise<void>;
	play(): void;
	pause(): void;
	/** Seconds into the piece, and its length when known. */
	position(): number;
	duration(): number;
	setVolume(v: number): void;
	/** Within a YouTube playlist: on to its next video. False when there is none. */
	nextWithin?(): boolean;
	on(fn: (e: SourceEvent) => void): () => void;
	destroy(): void;
}
