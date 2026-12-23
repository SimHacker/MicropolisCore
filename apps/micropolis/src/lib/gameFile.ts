/**
 * A Micropolis game: the city and everything about how it was being played, in one zip (skill:
 * skills/micropolis-game). The city file alone is the standard SimCity .cty, which any SimCity or
 * Micropolis plays; the game adds what they do not keep.
 *
 *   MICROPOLIS-GAME.yml   what this is (a micropolis-game, inheriting the skill), the city's facts,
 *                         the interface as it was, the music, the messages so far
 *   city.cty              the city, as every SimCity saves it (27,120 bytes)
 *   city.mop              the same with each tile's tile set after it, as this engine saves it
 *   recordings/           recorded play, the command bus's tapes (to come: *.json)
 *   snapshots/            snapshots of the city as it went (to come)
 *   journal/              the city's journal (to come)
 *
 * Unknown fields and files are kept as they are when a game is read and saved again.
 */
import { parse, stringify } from 'yaml';
import { isZip, unzip, zip, type ZipFiles } from './zip';

export const GAME_FILE = 'MICROPOLIS-GAME.yml';
export const CITY_CTY = 'city.cty';
export const CITY_MOP = 'city.mop';
/** The standard SimCity city file's length: the engine's save, without the tile sets after it. */
export const CTY_BYTES = 27120;

export interface GameInterface {
	/** The big map's centre in tiles, and its zoom. */
	view?: { panX: number; panY: number; zoom: number };
	tool?: string;
	/** An id from speeds.ts. */
	speed?: string;
	paused?: boolean;
	/** Which of the tile sets (tileSets.ts) the city is drawn with. */
	tile_set?: number;
	/** The minimap's overlay (overlays.ts), or none. */
	overlay?: string;
	/** The panels: which are open, in what order and size (stack.svelte.ts). */
	panels?: unknown;
	tool_palette?: { shown: boolean; width: number | null };
}

export interface GameMessage {
	year: number;
	month: number;
	/** The engine's message number (engineMessages.ts) and its words. */
	index: number;
	text: string;
	x?: number;
	y?: number;
	important?: boolean;
}

export interface MicropolisGame {
	inherits: string[];
	type: 'micropolis-game';
	version: 1;
	id: string;
	name: string;
	saved: string;
	saved_by: string;
	city: {
		file: string;
		tiles?: string;
		year: number;
		month: number;
		population: number;
		funds: number;
		score?: number;
		level?: number;
	};
	/** The city's own music (MUSIC.md, the Jukebox): a piece we have, or a page to play from. */
	music?: { track?: string; url?: string } | null;
	ui: GameInterface;
	messages?: GameMessage[];
	/** Groundwork, filled in as these come: files in the folders named. */
	recordings?: Array<{ file: string; title?: string; ticks?: number }>;
	snapshots?: Array<{ file: string; tick?: number; title?: string }>;
	journal?: Array<{ tick: number; kind: string; text: string; by?: string }>;
	[field: string]: unknown;
}

const HEADER = `# MICROPOLIS-GAME.yml: a Micropolis game, saved with everything about how it was being played.
# It is an instance of the micropolis-game skill (skills/micropolis-game in MicropolisCore): the
# city is city.cty, the standard SimCity file any SimCity plays; city.mop adds each tile's tile
# set. Recorded play, snapshots and the journal go in the folders this file names.
`;

/** The game's YAML, with the comment that says what it is. */
export const gameYaml = (game: MicropolisGame): string => HEADER + stringify(game, { lineWidth: 100 });

/** A game package's files: the YAML, the city both ways, and any others it carries. */
export function gameFiles(game: MicropolisGame, mop: Uint8Array, extra: ZipFiles = []): ZipFiles {
	const utf8 = new TextEncoder();
	return [
		[GAME_FILE, utf8.encode(gameYaml(game))],
		[CITY_CTY, mop.slice(0, CTY_BYTES)],
		[CITY_MOP, mop],
		...extra,
	];
}

export const gameZip = (game: MicropolisGame, mop: Uint8Array, extra: ZipFiles = []): Uint8Array => zip(gameFiles(game, mop, extra));

/** A game read back: its YAML, the city's bytes (the .mop if it has one), and its other files. */
export interface ReadGame {
	game: MicropolisGame | null;
	city: Uint8Array | null;
	files: Map<string, Uint8Array>;
}

/** Read a game package, or a bare city file (.cty or .mop), which is a game with no YAML. */
export async function readGame(bytes: Uint8Array): Promise<ReadGame> {
	if (!isZip(bytes)) return { game: null, city: bytes, files: new Map() };
	const files = await unzip(bytes);
	const yaml = files.get(GAME_FILE);
	const game = yaml ? (parse(new TextDecoder().decode(yaml)) as MicropolisGame) : null;
	const city = files.get(game?.city?.tiles ?? CITY_MOP) ?? files.get(game?.city?.file ?? CITY_CTY) ?? null;
	return { game, city, files };
}

/** A file name for a game: the city's name, then .micropolis.zip. */
export const gameFileName = (name: string): string =>
	`${name.trim().replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'city'}.micropolis.zip`;
