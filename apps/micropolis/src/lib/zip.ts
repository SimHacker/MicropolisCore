/**
 * Zip files, as small as a game package needs. Writing stores every file as it is (city files are
 * small; nothing is gained by compressing them), with each file's CRC-32 so any unzipper checks
 * them. Reading takes stored files and deflated ones (zips made by other tools), inflating through
 * the browser's own DecompressionStream.
 *
 * The format: each file's local header and bytes, then a central directory listing them, then the
 * end record pointing at the directory (PKWARE APPNOTE, sections 4.3 and 4.4).
 */

export type ZipFiles = Array<[name: string, bytes: Uint8Array]>;

const CRC_TABLE = (() => {
	const t = new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
		t[n] = c >>> 0;
	}
	return t;
})();

export function crc32(bytes: Uint8Array): number {
	let c = 0xffffffff;
	for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]!) & 0xff]! ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}

/** A date as MS-DOS keeps it, as zip headers do: [time, date]. */
function dosTime(d: Date): [number, number] {
	const time = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
	const date = ((Math.max(1980, d.getFullYear()) - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
	return [time, date];
}

/** The files as a zip, each stored as it is. Names are UTF-8, with / between folders. */
export function zip(files: ZipFiles, when = new Date()): Uint8Array {
	const utf8 = new TextEncoder();
	const [time, date] = dosTime(when);
	const parts: Uint8Array[] = [];
	const central: Uint8Array[] = [];
	let offset = 0;
	for (const [name, bytes] of files) {
		const nameBytes = utf8.encode(name);
		const crc = crc32(bytes);
		const local = new Uint8Array(30 + nameBytes.length);
		const lv = new DataView(local.buffer);
		lv.setUint32(0, 0x04034b50, true);
		lv.setUint16(4, 20, true); // version needed
		lv.setUint16(6, 0x0800, true); // UTF-8 names
		lv.setUint16(8, 0, true); // stored
		lv.setUint16(10, time, true);
		lv.setUint16(12, date, true);
		lv.setUint32(14, crc, true);
		lv.setUint32(18, bytes.length, true);
		lv.setUint32(22, bytes.length, true);
		lv.setUint16(26, nameBytes.length, true);
		local.set(nameBytes, 30);
		const entry = new Uint8Array(46 + nameBytes.length);
		const cv = new DataView(entry.buffer);
		cv.setUint32(0, 0x02014b50, true);
		cv.setUint16(4, 20, true); // made by
		cv.setUint16(6, 20, true); // needed
		cv.setUint16(8, 0x0800, true);
		cv.setUint16(10, 0, true);
		cv.setUint16(12, time, true);
		cv.setUint16(14, date, true);
		cv.setUint32(16, crc, true);
		cv.setUint32(20, bytes.length, true);
		cv.setUint32(24, bytes.length, true);
		cv.setUint16(28, nameBytes.length, true);
		cv.setUint32(42, offset, true);
		entry.set(nameBytes, 46);
		parts.push(local, bytes);
		central.push(entry);
		offset += local.length + bytes.length;
	}
	const dirSize = central.reduce((n, e) => n + e.length, 0);
	const end = new Uint8Array(22);
	const ev = new DataView(end.buffer);
	ev.setUint32(0, 0x06054b50, true);
	ev.setUint16(8, files.length, true);
	ev.setUint16(10, files.length, true);
	ev.setUint32(12, dirSize, true);
	ev.setUint32(16, offset, true);
	const out = new Uint8Array(offset + dirSize + end.length);
	let at = 0;
	for (const p of [...parts, ...central, end]) {
		out.set(p, at);
		at += p.length;
	}
	return out;
}

/** Whether bytes start as a zip does. */
export const isZip = (bytes: Uint8Array): boolean => bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;

async function inflate(bytes: Uint8Array): Promise<Uint8Array> {
	const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw' as CompressionFormat));
	return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** The files in a zip, by name. Stored and deflated files are read; others are skipped. */
export async function unzip(bytes: Uint8Array): Promise<Map<string, Uint8Array>> {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	let end = -1;
	for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 0xffff); i--) {
		if (view.getUint32(i, true) === 0x06054b50) {
			end = i;
			break;
		}
	}
	if (end < 0) throw new Error('not a zip file');
	const count = view.getUint16(end + 10, true);
	let at = view.getUint32(end + 16, true);
	const utf8 = new TextDecoder();
	const files = new Map<string, Uint8Array>();
	for (let n = 0; n < count; n++) {
		if (view.getUint32(at, true) !== 0x02014b50) break;
		const method = view.getUint16(at + 10, true);
		const size = view.getUint32(at + 20, true);
		const nameLen = view.getUint16(at + 28, true);
		const extraLen = view.getUint16(at + 30, true);
		const commentLen = view.getUint16(at + 32, true);
		const localAt = view.getUint32(at + 42, true);
		const name = utf8.decode(bytes.subarray(at + 46, at + 46 + nameLen));
		const dataAt = localAt + 30 + view.getUint16(localAt + 26, true) + view.getUint16(localAt + 28, true);
		const data = bytes.subarray(dataAt, dataAt + size);
		if (!name.endsWith('/')) {
			if (method === 0) files.set(name, data.slice());
			else if (method === 8) files.set(name, await inflate(data));
		}
		at += 46 + nameLen + extraLen + commentLen;
	}
	return files;
}
