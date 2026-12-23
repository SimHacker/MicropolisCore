/**
 * The shared API on the wire (one-simcity-api.md, "The shared API on the wire"): `RemoteCity`
 * implements `SimCity` over JSON messages to whatever serves one, such as WWSFF's machine link.
 *
 *   request   {id, op, machine?, ...args}
 *   partial   {id, more}                  a stream's events
 *   last      {id, ok: true, ...}  or  {id, error}
 *
 * The carrier is any way to send a message and hear them: a socket's lines, a WebSocket, a data
 * channel. `jsonLines` frames one over a byte stream.
 */
import type { Capability, CityState, Setting, SettingValue, SimCity, Tiles } from "./simcity.js";

export type Message = { id?: number | string; [field: string]: unknown };

export interface Carrier {
	send(m: Message): void;
	/** Calls `fn` with each message that comes; returns the function that stops listening. */
	listen(fn: (m: Message) => void): () => void;
}

/** A carrier over text that comes in chunks: one JSON message a line. */
export function jsonLines(write: (text: string) => void): Carrier & { push(chunk: string): void } {
	const fns = new Set<(m: Message) => void>();
	let held = "";
	return {
		send: (m) => write(`${JSON.stringify(m)}\n`),
		listen(fn) {
			fns.add(fn);
			return () => fns.delete(fn);
		},
		push(chunk) {
			held += chunk;
			let nl: number;
			while ((nl = held.indexOf("\n")) >= 0) {
				const line = held.slice(0, nl).trim();
				held = held.slice(nl + 1);
				if (!line) continue;
				let m: Message;
				try {
					m = JSON.parse(line) as Message;
				} catch {
					continue;
				}
				for (const fn of [...fns]) fn(m);
			}
		},
	};
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export function toBase64(bytes: Uint8Array): string {
	let s = "";
	for (let i = 0; i < bytes.length; i += 3) {
		const n = (bytes[i] << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
		s += B64[n >> 18] + B64[(n >> 12) & 63];
		s += i + 1 < bytes.length ? B64[(n >> 6) & 63] : "=";
		s += i + 2 < bytes.length ? B64[n & 63] : "=";
	}
	return s;
}

export function fromBase64(s: string): Uint8Array {
	const clean = s.replace(/[^A-Za-z0-9+/]/g, "");
	const out = new Uint8Array(Math.floor((clean.length * 3) / 4));
	let bits = 0;
	let acc = 0;
	let o = 0;
	for (const c of clean) {
		acc = (acc << 6) | B64.indexOf(c);
		bits += 6;
		if (bits >= 8) {
			bits -= 8;
			out[o++] = (acc >> bits) & 0xff;
		}
	}
	return out.subarray(0, o);
}

/** A city op's handler: the reply's fields, or undefined when it answers later as a stream. */
export type CityOp = (q: Message) => Promise<Record<string, unknown> | undefined>;

/**
 * The shared API's city ops for one SimCity: one implementation, used by `serveCity` here and by
 * WWSFF's machine link (which adds roles and machine names). `reply` sends a stream's parts;
 * `hold` keeps a stream open under the request's id until it is closed.
 */
export function cityOps(city: SimCity, reply: (m: Message) => void, hold: (id: unknown, stop: () => void) => void): Record<string, CityOp> {
	const num = (v: unknown, what: string) => {
		if (typeof v !== "number" || !Number.isFinite(v)) throw new Error(`${what} is not a number`);
		return v;
	};
	const opt = (v: unknown, what: string, d: number) => (v == null ? d : num(v, what));
	return {
		city: async () => ({ city: await city.state() }),
		"city.tiles": async (q) => {
			const t = await city.tiles(opt(q.x, "x", 0), opt(q.y, "y", 0), opt(q.w, "w", 120), opt(q.h, "h", 100));
			const rows: string[] = [];
			for (let j = 0; j < t.h; j++) rows.push([...t.tiles.subarray(j * t.w, (j + 1) * t.w)].map((v) => v.toString(16).padStart(4, "0")).join(""));
			return { x: t.x, y: t.y, w: t.w, h: t.h, rows };
		},
		"city.tile": async (q) => ({ tile: await city.tile(num(q.x, "x"), num(q.y, "y")) }),
		"city.tile.set": async (q) => ({ tile: await city.tile(num(q.x, "x"), num(q.y, "y"), num(q.value, "value")) }),
		"city.set": async (q) => {
			const v = q.value;
			if (typeof v !== "string" && typeof v !== "number" && typeof v !== "boolean") throw new Error("value is missing");
			if (typeof q.what !== "string" || !q.what) throw new Error("what is missing");
			return { now: await city.set(q.what as Setting, v as SettingValue) };
		},
		"city.save": async () => {
			const b = await city.save();
			return { size: b.length, base64: toBase64(b) };
		},
		"city.load": async (q) => ({ name: await city.load(fromBase64(String(q.base64 ?? "")), typeof q.name === "string" ? q.name : undefined) }),
		"city.say": async (q) => {
			if (!city.say) throw new Error(`this SimCity (${city.implementation}) cannot say`);
			if (typeof q.text !== "string") throw new Error("text is missing");
			await city.say(q.text, typeof q.from === "string" ? q.from : undefined);
			return {};
		},
		"city.events": async (q) => {
			if (!city.events) throw new Error(`this SimCity (${city.implementation}) tells no events`);
			hold(q.id, city.events((kind, text) => reply({ id: q.id as number | string, more: { kind, text } })));
			return undefined;
		},
	};
}

/**
 * The other end: answers the shared API's ops for one SimCity, for one connection, as its owner.
 * Returns the function to call with each request, and the one that ends the connection's streams.
 */
export function serveCity(city: SimCity, write: (m: Message) => void): { handle(q: Message): Promise<void>; end(): void } {
	const streams = new Map<unknown, () => void>();
	const ops: Record<string, CityOp> = {
		hello: async () => ({ role: "owner", machines: [city.implementation] }),
		...cityOps(city, write, (id, stop) => streams.set(id, stop)),
		close: async (q) => {
			const stop = streams.get(q.of);
			if (!stop) throw new Error(`nothing open as ${q.of}`);
			stop();
			streams.delete(q.of);
			write({ id: q.of as number | string, ok: true, closed: true });
			return {};
		},
	};
	return {
		async handle(q) {
			try {
				const op = ops[String(q.op)];
				if (!op) throw new Error(`no op ${q.op}`);
				const r = await op(q);
				if (r) write({ id: q.id, ok: true, ...r });
			} catch (e) {
				write({ id: q.id, error: (e as Error).message });
			}
		},
		end() {
			for (const stop of streams.values()) stop();
			streams.clear();
		},
	};
}

export class RemoteCity implements SimCity {
	readonly implementation: string;
	readonly can: ReadonlySet<Capability> = new Set<Capability>(["state", "tiles", "tile", "set", "save", "load", "say", "events"]);
	private next = 1;
	private readonly waiting = new Map<number | string, { ok(m: Message): void; fail(e: Error): void; more?(v: unknown): void }>();

	/** `machine` names which of the server's machines, when it serves more than one. */
	constructor(
		private readonly carrier: Carrier,
		readonly machine?: string,
		implementation = "remote",
	) {
		this.implementation = implementation;
		carrier.listen((m) => {
			const w = m.id === undefined ? undefined : this.waiting.get(m.id);
			if (!w) return;
			if ("more" in m) return w.more?.(m.more);
			this.waiting.delete(m.id!);
			if (typeof m.error === "string") w.fail(new Error(m.error));
			else w.ok(m);
		});
	}

	/** Sends one request and waits for its last reply. */
	ask(op: string, args: Record<string, unknown> = {}, more?: (v: unknown) => void): Promise<Message> {
		const id = this.next++;
		return new Promise((ok, fail) => {
			this.waiting.set(id, { ok, fail, more });
			this.carrier.send({ id, op, ...(this.machine ? { machine: this.machine } : {}), ...args });
		});
	}

	async state(): Promise<CityState> {
		return (await this.ask("city")).city as CityState;
	}

	async tiles(x = 0, y = 0, w?: number, h?: number): Promise<Tiles> {
		const r = await this.ask("city.tiles", { x, y, ...(w ? { w } : {}), ...(h ? { h } : {}) });
		const rows = r.rows as string[];
		const W = r.w as number;
		const tiles = new Uint16Array(W * rows.length);
		rows.forEach((row, j) => {
			for (let i = 0; i < W; i++) tiles[j * W + i] = parseInt(row.slice(i * 4, i * 4 + 4), 16);
		});
		return { x: r.x as number, y: r.y as number, w: W, h: rows.length, tiles };
	}

	async tile(x: number, y: number, value?: number): Promise<number> {
		const r = await this.ask(value === undefined ? "city.tile" : "city.tile.set", { x, y, ...(value === undefined ? {} : { value }) });
		return r.tile as number;
	}

	async set(what: Setting, value: SettingValue): Promise<unknown> {
		return (await this.ask("city.set", { what, value })).now;
	}

	async save(): Promise<Uint8Array> {
		return fromBase64((await this.ask("city.save")).base64 as string);
	}

	async load(bytes: Uint8Array, name?: string): Promise<unknown> {
		return (await this.ask("city.load", { base64: toBase64(bytes), ...(name ? { name } : {}) })).name;
	}

	async say(text: string, from?: string): Promise<void> {
		await this.ask("city.say", { text, ...(from ? { from } : {}) });
	}

	events(fn: (kind: string, text: string) => void): () => void {
		let id: number | undefined;
		const p = this.ask("city.events", {}, (v) => {
			const e = v as { kind?: string; text?: string };
			if (typeof e?.kind === "string") fn(e.kind, String(e.text ?? ""));
		});
		id = this.next - 1;
		p.catch((e: Error) => fn("error", e.message));
		return () => {
			if (id !== undefined) this.carrier.send({ id: this.next++, op: "close", of: id });
			id = undefined;
		};
	}
}
