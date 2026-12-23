/**
 * Cities kept in this browser: each one the city's own file (.cty bytes, as saveCity writes
 * them) with what a list shows about it. Stored in IndexedDB, which holds many cities where
 * localStorage would hold few. The library browser and the server's library grow from this.
 */

export interface SavedCity {
	id: string;
	name: string;
	/** When it was saved, ms since 1970. */
	savedAt: number;
	year: number;
	month: number;
	population: number;
	funds: number;
	/** The engine's save: the .cty and each tile's tile set after it (a .mop). */
	bytes: Uint8Array;
	/** The game around it, as MICROPOLIS-GAME.yml says it (gameFile.ts): the interface and the rest. */
	game?: string;
}

/** What a list shows, without the bytes. */
export type SavedCityInfo = Omit<SavedCity, 'bytes' | 'game'>;

const DB = 'micropolis';
const STORE = 'cities';

function open(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB, 1);
		req.onupgradeneeded = () => {
			if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
	const db = await open();
	try {
		return await new Promise<T>((resolve, reject) => {
			const req = run(db.transaction(STORE, mode).objectStore(STORE));
			req.onsuccess = () => resolve(req.result);
			req.onerror = () => reject(req.error);
		});
	} finally {
		db.close();
	}
}

export async function listCities(): Promise<SavedCityInfo[]> {
	const all = await withStore<SavedCity[]>('readonly', (s) => s.getAll() as IDBRequest<SavedCity[]>);
	return all.map(({ bytes: _bytes, game: _game, ...info }) => info).sort((a, b) => b.savedAt - a.savedAt);
}

export async function saveCity(city: Omit<SavedCity, 'id' | 'savedAt'> & { id?: string }): Promise<SavedCityInfo> {
	const record: SavedCity = { ...city, id: city.id ?? crypto.randomUUID(), savedAt: Date.now() };
	await withStore('readwrite', (s) => s.put(record));
	const { bytes: _bytes, game: _game, ...info } = record;
	return info;
}

export async function getCity(id: string): Promise<SavedCity | undefined> {
	return withStore<SavedCity | undefined>('readonly', (s) => s.get(id) as IDBRequest<SavedCity | undefined>);
}

export async function deleteCity(id: string): Promise<void> {
	await withStore('readwrite', (s) => s.delete(id));
}

/** Hand the browser a file to download. */
export function downloadBytes(bytes: Uint8Array, filename: string): void {
	const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/octet-stream' }));
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	a.click();
	setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** A file name from a city name: letters, digits and dashes. */
export const cityFileName = (name: string): string => `${name.trim().replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'city'}.cty`;
