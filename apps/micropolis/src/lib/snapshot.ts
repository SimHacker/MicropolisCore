/**
 * A Micropolis snapshot, laid out as the Machine Room's snapshots are (WWSFF
 * packages/cabinet/SAVE-FILES.md): files in a zip, `SNAPSHOT.yml` naming what it is and what it
 * needs, the program's own files under `programs/micropolis/`. The city is the engine's own save
 * (`city.mop`, which every Micropolis and SimCity reads), and everything else, chalk, notes, the
 * journal, the view, goes in the YAML sidecar beside it (`city.yml`), so the city file stays a
 * city file. A recording of commands, when there is one, is the tape's `RECORDING.json`.
 *
 * Design: documentation/designs/micropolis-machine-room/CABINET.md.
 */
import { parse, stringify } from 'yaml';
import type { MainModule, Micropolis } from '../types/micropolisengine.d.js';
import { loadCityBytes, saveCityBytes } from './wasm/cityBytes';

export const SNAPSHOT_FILE = 'SNAPSHOT.yml';
export const CITY_FILE = 'programs/micropolis/city.mop';
export const SIDECAR_FILE = 'programs/micropolis/city.yml';

export interface SnapshotHeader {
	format: 'snapshot';
	version: 1;
	id: string;
	requires: { program: 'micropolis' };
	/** Simulator ticks: the clock commands are recorded in. */
	cycles: number;
}

/** What is kept beside the city file. Every field is optional; unknown fields are kept as they are. */
export interface CitySidecar {
	name?: string;
	view?: { panX: number; panY: number; zoom: number };
	tool?: string;
	/** The speed it was going at: an id from SPEEDS (speeds.ts). */
	speed?: string;
	paused?: boolean;
	/** Chalk on the map: strokes in world tiles, with their colour and who drew them. */
	chalk?: Array<{ points: Array<[number, number]>; color?: string; by?: string }>;
	/** Signs and notes pinned to tiles. */
	notes?: Array<{ x: number; y: number; text: string; by?: string }>;
	/** The city's journal: messages, votes, chat, the players' own notes, by simulator tick. */
	journal?: Array<{ tick: number; kind: string; text: string; by?: string }>;
	[field: string]: unknown;
}

export type Files = Array<[string, Uint8Array]>;

const utf8 = new TextEncoder();
const text = new TextDecoder();

/** The running city as a snapshot's files. */
export function takeSnapshot(engine: MainModule, micropolis: Micropolis, ticks: number, sidecar: CitySidecar = {}, id = 'micropolis'): { cycles: number; files: Files } {
	const header: SnapshotHeader = { format: 'snapshot', version: 1, id, requires: { program: 'micropolis' }, cycles: ticks };
	const side: CitySidecar = { name: micropolis.cityName, ...sidecar };
	return {
		cycles: ticks,
		files: [
			[SNAPSHOT_FILE, utf8.encode(stringify(header))],
			[CITY_FILE, saveCityBytes(engine, micropolis)],
			[SIDECAR_FILE, utf8.encode(stringify(side))],
		],
	};
}

/** Put a snapshot's city back into the running engine; returns the header and the sidecar. */
export function restoreSnapshot(engine: MainModule, micropolis: Micropolis, files: Files): { header: SnapshotHeader; sidecar: CitySidecar } {
	const get = (name: string) => files.find(([n]) => n === name)?.[1];
	const head = get(SNAPSHOT_FILE);
	if (!head) throw new Error(`a snapshot has ${SNAPSHOT_FILE}`);
	const header = parse(text.decode(head)) as SnapshotHeader;
	if (header?.format !== 'snapshot' || header.version !== 1 || header.requires?.program !== 'micropolis') {
		throw new Error('not a Micropolis snapshot');
	}
	const city = get(CITY_FILE);
	if (!city) throw new Error(`the snapshot has no ${CITY_FILE}`);
	if (!loadCityBytes(engine, micropolis, city)) throw new Error('the engine could not load the snapshot\'s city');
	const side = get(SIDECAR_FILE);
	const sidecar = (side ? parse(text.decode(side)) : {}) as CitySidecar;
	if (sidecar.name) micropolis.setCityName(sidecar.name);
	return { header, sidecar };
}
