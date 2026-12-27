/**
 * Your own music and videos, from your disk, kept without copying them: each file's record lives in
 * this browser's IndexedDB, with a handle to the file where the browser offers one (the File System
 * Access API: Chrome and Edge, from Open files or a drop) and the file's analysis, made here
 * (analyze.ts) so the Infinite Jukebox can play it. The file itself stays where it is.
 *
 * A handle outlives the page, but reading through it after a reload needs the person's say again:
 * a record is then `needs-permission`, and one click on Reconnect asks. A file that has moved is
 * `missing`; Find in a folder looks for it there by name and size. Where there are no handles
 * (Firefox, Safari), a file plays for the session and is `closed` afterwards: opening it again finds
 * its record, and its analysis, by name, size and date.
 */
import type { MusicAnalysis } from './analysis.js';
import type { Pcm } from './analyze.js';

export interface LocalRecord {
	id: string;
	name: string;
	size: number;
	lastModified: number;
	type: string;
	video: boolean;
	title: string;
	added: number;
	/** The file on disk, where the browser offers a handle that can be kept. */
	handle?: FileSystemFileHandle;
	analysis?: MusicAnalysis | null;
}

/** Whether a record's file can be read now. */
export type LocalState = 'ready' | 'needs-permission' | 'missing' | 'closed';

const DB = 'hyperties-jukebox';
const STORE = 'local';

function db(): Promise<IDBDatabase> {
	return new Promise((resolve, reject) => {
		const r = indexedDB.open(DB, 1);
		r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: 'id' });
		r.onsuccess = () => resolve(r.result);
		r.onerror = () => reject(r.error);
	});
}
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
	const d = await db();
	return new Promise((resolve, reject) => {
		const r = fn(d.transaction(STORE, mode).objectStore(STORE));
		r.onsuccess = () => resolve(r.result);
		r.onerror = () => reject(r.error);
	});
}

/** A file's record id: its name, size and date, so the same file opened again finds its record. */
const idOf = (f: { name: string; size: number; lastModified: number }): string => `${f.name}|${f.size}|${f.lastModified}`;
const titleOf = (name: string): string => name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ');
const isVideo = (f: { name: string; type: string }): boolean => f.type.startsWith('video/') || /\.(mp4|m4v|mov|webm|mkv|ogv)$/i.test(f.name);
export const isMedia = (f: { name: string; type: string }): boolean => f.type.startsWith('audio/') || isVideo(f) || /\.(mp3|m4a|aac|wav|flac|ogg|oga|opus|aiff?)$/i.test(f.name);

/** A handle's read permission: asked about, or asked for (which must come from a click). Not yet in TypeScript's DOM types. */
type Permissions = { queryPermission(o: { mode: 'read' }): Promise<PermissionState>; requestPermission(o: { mode: 'read' }): Promise<PermissionState> };
const permission = (h: FileSystemFileHandle, ask = false): Promise<PermissionState> => {
	const p = h as unknown as Partial<Permissions>;
	return (ask ? p.requestPermission?.({ mode: 'read' }) : p.queryPermission?.({ mode: 'read' })) ?? Promise.resolve('granted' as PermissionState);
};

/** Files opened this session without a handle, by record id. */
const opened = new Map<string, File>();

export class LocalLibrary {
	private fns = new Set<() => void>();

	/** Told when a record is added, changed or removed. */
	onChange(fn: () => void): () => void {
		this.fns.add(fn);
		return () => this.fns.delete(fn);
	}
	private changed(): void {
		for (const fn of this.fns) fn();
	}

	async list(): Promise<LocalRecord[]> {
		const all = (await tx('readonly', (s) => s.getAll())) as LocalRecord[];
		return all.sort((a, b) => a.added - b.added);
	}
	async get(id: string): Promise<LocalRecord | null> {
		return ((await tx('readonly', (s) => s.get(id))) as LocalRecord | undefined) ?? null;
	}
	private async put(r: LocalRecord): Promise<void> {
		await tx('readwrite', (s) => s.put(r));
	}

	/** Adds files (and handles to them, where the browser gave some); the media among them, keeping the analysis of any already known. Returns their records. */
	async add(files: { file: File; handle?: FileSystemFileHandle }[]): Promise<LocalRecord[]> {
		const out: LocalRecord[] = [];
		for (const { file, handle } of files) {
			if (!isMedia(file)) continue;
			const id = idOf(file);
			const old = await this.get(id);
			const r: LocalRecord = old ?? { id, name: file.name, size: file.size, lastModified: file.lastModified, type: file.type, video: isVideo(file), title: titleOf(file.name), added: Date.now(), analysis: null };
			if (handle) r.handle = handle;
			opened.set(id, file);
			await this.put(r);
			out.push(r);
		}
		this.changed();
		return out;
	}

	async remove(id: string): Promise<void> {
		opened.delete(id);
		await tx('readwrite', (s) => s.delete(id));
		this.changed();
	}

	async saveAnalysis(id: string, analysis: MusicAnalysis): Promise<void> {
		const r = await this.get(id);
		if (!r) return;
		r.analysis = analysis;
		await this.put(r);
		this.changed();
	}

	/** Whether the record's file can be read now, without asking. */
	async state(r: LocalRecord): Promise<LocalState> {
		if (opened.has(r.id)) return 'ready';
		if (!r.handle) return 'closed';
		try {
			if ((await permission(r.handle)) !== 'granted') return 'needs-permission';
			await r.handle.getFile();
			return 'ready';
		} catch {
			return 'missing';
		}
	}

	/** The record's file, if it can be read now. */
	async file(id: string): Promise<File | null> {
		const f = opened.get(id);
		if (f) return f;
		const r = await this.get(id);
		if (!r?.handle) return null;
		try {
			if ((await permission(r.handle)) !== 'granted') return null;
			const file = await r.handle.getFile();
			opened.set(id, file);
			return file;
		} catch {
			return null;
		}
	}

	/** Asks again for the records' files (it must come from a click). Returns how many can be read. */
	async reconnect(records: LocalRecord[]): Promise<number> {
		let n = 0;
		for (const r of records) {
			if (!r.handle) continue;
			try {
				const p = (await permission(r.handle)) === 'granted' ? 'granted' : await permission(r.handle, true);
				if (p === 'granted') {
					opened.set(r.id, await r.handle.getFile());
					n++;
				}
			} catch {
				/* moved or gone: Find in a folder */
			}
		}
		this.changed();
		return n;
	}

	/**
	 * Looks in a folder the person picks, and the folders in it, for files of these records, by name
	 * and size, and keeps a handle to each found. Returns how many were found.
	 */
	async findInFolder(records: LocalRecord[]): Promise<number> {
		const pick = (window as unknown as { showDirectoryPicker?: (o?: object) => Promise<FileSystemDirectoryHandle> }).showDirectoryPicker;
		if (!pick) throw new Error('This browser cannot open folders: open the files again instead');
		const dir = await pick({ mode: 'read' });
		const want = new Map(records.map((r) => [`${r.name}|${r.size}`, r]));
		let found = 0;
		const walk = async (d: FileSystemDirectoryHandle, depth: number): Promise<void> => {
			for await (const entry of (d as unknown as { values(): AsyncIterable<FileSystemHandle> }).values()) {
				if (!want.size) return;
				if (entry.kind === 'directory' && depth < 6) await walk(entry as FileSystemDirectoryHandle, depth + 1);
				else if (entry.kind === 'file') {
					const fh = entry as FileSystemFileHandle;
					const file = await fh.getFile();
					const r = want.get(`${file.name}|${file.size}`);
					if (!r) continue;
					want.delete(`${file.name}|${file.size}`);
					r.handle = fh;
					opened.set(r.id, file);
					await this.put(r);
					found++;
				}
			}
		};
		await walk(dir, 0);
		this.changed();
		return found;
	}
}

let shared: LocalLibrary | null = null;
/** The page's one library of local files. */
export function localLibrary(): LocalLibrary {
	return (shared ??= new LocalLibrary());
}

/** Files and handles the person chooses: the browser's file picker, which gives handles where it can. */
export async function pickFiles(): Promise<{ file: File; handle?: FileSystemFileHandle }[]> {
	const picker = (window as unknown as { showOpenFilePicker?: (o?: object) => Promise<FileSystemFileHandle[]> }).showOpenFilePicker;
	if (picker) {
		const handles = await picker({ multiple: true, types: [{ description: 'Music and video', accept: { 'audio/*': [], 'video/*': [] } }] });
		return Promise.all(handles.map(async (handle) => ({ file: await handle.getFile(), handle })));
	}
	return new Promise((resolve) => {
		const input = document.createElement('input');
		input.type = 'file';
		input.multiple = true;
		input.accept = 'audio/*,video/*';
		input.onchange = () => resolve(Array.from(input.files ?? []).map((file) => ({ file })));
		input.click();
	});
}

/** What a drop brought: its files, with handles where the browser gives them (Chrome and Edge). */
export async function droppedFiles(dt: DataTransfer): Promise<{ file: File; handle?: FileSystemFileHandle }[]> {
	// Everything is taken before the first await: a drop's items are emptied once the handler waits.
	const items = Array.from(dt.items).filter((i) => i.kind === 'file');
	const files = items.map((i) => i.getAsFile());
	const asks = items.map((i) => {
		const get = (i as unknown as { getAsFileSystemHandle?: () => Promise<FileSystemHandle | null> }).getAsFileSystemHandle;
		return get ? get.call(i).catch(() => null) : Promise.resolve(null);
	});
	const handles = await Promise.all(asks);
	const out: { file: File; handle?: FileSystemFileHandle }[] = [];
	for (let k = 0; k < items.length; k++) {
		const h = handles[k];
		if (h?.kind === 'file') out.push({ file: await (h as FileSystemFileHandle).getFile(), handle: h as FileSystemFileHandle });
		else if (h?.kind !== 'directory' && files[k]) out.push({ file: files[k]! });
	}
	return out;
}

/**
 * A file's analysis: its sound decoded by the browser, made one channel at 22050 Hz (enough for
 * beats and timbre, and twice as quick), then analyzed in a worker so the page doesn't stall.
 */
export async function analyzeFile(file: File): Promise<MusicAnalysis> {
	const bytes = await file.arrayBuffer();
	const ctx = new AudioContext();
	const decoded = await ctx.decodeAudioData(bytes);
	void ctx.close();
	const RATE = 22050;
	const off = new OfflineAudioContext(1, Math.ceil(decoded.duration * RATE), RATE);
	const src = off.createBufferSource();
	src.buffer = decoded;
	src.connect(off.destination);
	src.start();
	const mono = (await off.startRendering()).getChannelData(0);
	const pcm: Pcm = { samples: mono, rate: RATE };
	try {
		const worker = new Worker(new URL('./analyze-worker.js', import.meta.url), { type: 'module' });
		return await new Promise<MusicAnalysis>((resolve, reject) => {
			worker.onmessage = (e: MessageEvent<{ analysis?: MusicAnalysis; error?: string }>) => {
				worker.terminate();
				if (e.data.analysis) resolve(e.data.analysis);
				else reject(new Error(e.data.error ?? 'the analysis failed'));
			};
			worker.onerror = (e) => {
				worker.terminate();
				reject(new Error(e.message || 'the analysis worker failed'));
			};
			// A copy goes to the worker, so the samples are still here if it fails.
			const copy = pcm.samples.slice();
			worker.postMessage({ samples: copy, rate: pcm.rate, piece: file.name }, [copy.buffer]);
		});
	} catch {
		// No worker (a bundler that didn't keep it, or it failed): on the page, after letting it draw once.
		await new Promise((r) => setTimeout(r, 50));
		const { analyzePcm } = await import('./analyze.js');
		return analyzePcm(pcm, file.name);
	}
}
