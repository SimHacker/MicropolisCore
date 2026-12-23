import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CTY_BYTES, GAME_FILE, gameZip, readGame, type MicropolisGame } from './gameFile';
import { crc32, unzip, zip } from './zip';

const game: MicropolisGame = {
	inherits: ['skills/micropolis-game'],
	type: 'micropolis-game',
	version: 1,
	id: 'test-game',
	name: 'Haight',
	saved: '2026-12-23T00:00:00.000Z',
	saved_by: 'test',
	city: { file: 'city.cty', tiles: 'city.mop', year: 2001, month: 3, population: 52000, funds: 991041 },
	ui: { speed: 'normal', overlay: 'traffic', tool_palette: { shown: true, width: null } },
	recordings: [],
	someday: { kept: true },
};
const mop = Uint8Array.from({ length: CTY_BYTES + 12000 }, (_, i) => i % 251);

describe('zip', () => {
	it('checks files with the standard CRC-32', () => {
		expect(crc32(new TextEncoder().encode('hello'))).toBe(0x3610a686);
	});
	it('reads back what it writes', async () => {
		const files = await unzip(zip([['a.txt', new TextEncoder().encode('one')], ['dir/b.bin', mop]]));
		expect(new TextDecoder().decode(files.get('a.txt'))).toBe('one');
		expect(files.get('dir/b.bin')).toEqual(mop);
	});
	it('writes zips other tools read', () => {
		const dir = mkdtempSync(join(tmpdir(), 'mpzip-'));
		const path = join(dir, 'game.zip');
		writeFileSync(path, gameZip(game, mop));
		const listing = execFileSync('unzip', ['-t', path]).toString();
		expect(listing).toMatch(/No errors detected/);
		expect(listing).toMatch(/MICROPOLIS-GAME\.yml/);
	});
});

describe('a game package', () => {
	it('carries the standard city, the full save, and the game, which is an instance of the skill', async () => {
		const read = await readGame(gameZip(game, mop));
		expect(read.files.get('city.cty')!.length).toBe(CTY_BYTES);
		expect(read.city).toEqual(mop);
		expect(read.game?.inherits).toEqual(['skills/micropolis-game']);
		expect(read.game?.type).toBe('micropolis-game');
		expect(new TextDecoder().decode(read.files.get(GAME_FILE)!)).toMatch(/^# MICROPOLIS-GAME\.yml/);
	});
	it('keeps fields it does not know', async () => {
		const read = await readGame(gameZip(game, mop));
		expect(read.game?.someday).toEqual({ kept: true });
	});
	it('reads a bare city file as a game with no YAML', async () => {
		const read = await readGame(mop.slice(0, CTY_BYTES));
		expect(read.game).toBeNull();
		expect(read.city!.length).toBe(CTY_BYTES);
	});
});
