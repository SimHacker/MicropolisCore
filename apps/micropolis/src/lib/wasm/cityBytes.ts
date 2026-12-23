/**
 * A running city to `.cty` bytes and back, through a scratch file in the engine's own file system:
 * the engine saves and loads by path, and snapshots, cartridges and the link move bytes.
 */
import type { MainModule, Micropolis } from '../../types/micropolisengine.d.js';

type WithFS = MainModule & { FS: { writeFile(path: string, data: Uint8Array): void; readFile(path: string): Uint8Array; unlink(path: string): void } };

const SCRATCH = '/tmp/micropolis-scratch.cty';

function fsOf(engine: MainModule): WithFS['FS'] {
	const fs = (engine as WithFS).FS;
	if (!fs) throw new Error('the engine was built without its file system exported (makefile EXPORTED_RUNTIME_METHODS)');
	try {
		(fs as unknown as { mkdir(p: string): void }).mkdir('/tmp');
	} catch {
		/* there already */
	}
	return fs;
}

/** The city as the engine saves it: a `.mop` file, the `.cty`'s 27,120 bytes then each tile's tile set. */
export function saveCityBytes(engine: MainModule, micropolis: Micropolis): Uint8Array {
	const fs = fsOf(engine);
	if (!micropolis.saveFile(SCRATCH)) throw new Error('the engine could not save the city');
	const bytes = fs.readFile(SCRATCH).slice();
	fs.unlink(SCRATCH);
	return bytes;
}

/** Load a `.cty` (or `.mop`) file's bytes as the running city, as the engine loads a city file. */
export function loadCityBytes(engine: MainModule, micropolis: Micropolis, bytes: Uint8Array): boolean {
	const fs = fsOf(engine);
	fs.writeFile(SCRATCH, bytes);
	const ok = micropolis.loadCity(SCRATCH);
	fs.unlink(SCRATCH);
	return ok;
}
