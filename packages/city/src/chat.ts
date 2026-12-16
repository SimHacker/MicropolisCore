/**
 * Agents in the chat (one-simcity-api.md, "Agents in the chat"): an agent says things on the
 * players' Talk lines as `NAME: TEXT`, hears every line or only those addressed to it, and can
 * define commands with help and parameters, in shell syntax or plain language. It works over any
 * SimCity with `say` and `chat` events.
 */
import type { SimCity } from "./simcity.js";

/** A line on the Talk lines: who said it, when it says, and what. */
export type ChatLine = { text: string; from?: string; body: string };

/** Splits `NAME: TEXT` into who and what; a line without a short name before `: ` has no `from`. */
export function parseChat(text: string): ChatLine {
	const m = /^([^:\n]{1,40}?):\s(.*)$/s.exec(text);
	return m ? { text, from: m[1].trim(), body: m[2] } : { text, body: text };
}

/** What follows `name` when `body` is addressed to it (`NAME rest`, `NAME: rest`, `NAME, rest`, `@NAME rest`, any case), or null. */
export function addressedTo(name: string, body: string): string | null {
	const s = body.trimStart().replace(/^@/, "");
	if (s.slice(0, name.length).toLowerCase() !== name.toLowerCase()) return null;
	const after = s.slice(name.length);
	if (after && !/^[\s:,]/.test(after)) return null;
	return after.replace(/^[\s:,]+/, "").trim();
}

/**
 * Words as a POSIX shell splits them: single quotes literal, double quotes with backslash escapes,
 * backslash outside. A quote with no partner is an apostrophe or a quote mark, kept as it is.
 */
export function shellWords(s: string): string[] {
	const words: string[] = [];
	let word = "";
	let started = false;
	for (let i = 0; i < s.length; i++) {
		const c = s[i];
		if (/\s/.test(c)) {
			if (started) words.push(word);
			word = "";
			started = false;
		} else if (c === "'") {
			const end = s.indexOf("'", i + 1);
			if (end < 0) word += c;
			else {
				word += s.slice(i + 1, end);
				i = end;
			}
			started = true;
		} else if (c === '"' && s.indexOf('"', i + 1) > 0) {
			i++;
			for (; s[i] !== '"'; i++) {
				if (s[i] === "\\" && '"\\$`'.includes(s[i + 1])) i++;
				word += s[i];
			}
			started = true;
		} else if (c === "\\" && i + 1 < s.length) {
			word += s[++i];
			started = true;
		} else {
			word += c;
			started = true;
		}
	}
	if (started) words.push(word);
	return words;
}

export type ParamType = "string" | "number" | "integer" | "boolean";
export type ParamValue = string | number | boolean | string[];

export type ParamSpec = {
	name: string;
	help?: string;
	type?: ParamType;
	optional?: boolean;
	/** The rest of the words, as a list; last only. */
	rest?: boolean;
	choices?: readonly string[];
	default?: ParamValue;
};

export type CommandCall = {
	command: string;
	args: Record<string, ParamValue>;
	/** The words after the command; for a natural command, none. */
	words: string[];
	/** The rest of the line after the command, as written. */
	text: string;
	line: ChatLine;
	agent: ChatAgent;
};

/** What a command gives back is said: text, lines, or nothing. */
export type Reply = string | string[] | void | undefined;

export type CommandSpec = {
	name: string;
	aliases?: readonly string[];
	help: string;
	params?: readonly ParamSpec[];
	/** The rest of the line goes to `run` as `text`, unparsed, for plain language. */
	natural?: boolean;
	run(call: CommandCall): Reply | Promise<Reply>;
};

function convert(p: ParamSpec, v: string): ParamValue {
	if (p.choices && !p.choices.includes(v)) throw new Error(`${p.name} is one of ${p.choices.join(", ")}`);
	switch (p.type ?? "string") {
		case "number": {
			const n = Number(v);
			if (v === "" || !Number.isFinite(n)) throw new Error(`${p.name} is a number, not ${v}`);
			return n;
		}
		case "integer": {
			if (!/^-?\d+$/.test(v)) throw new Error(`${p.name} is a whole number, not ${v}`);
			return parseInt(v, 10);
		}
		case "boolean": {
			const b = v.toLowerCase();
			if (["true", "yes", "on", "1"].includes(b)) return true;
			if (["false", "no", "off", "0"].includes(b)) return false;
			throw new Error(`${p.name} is yes or no, not ${v}`);
		}
		default:
			return v;
	}
}

/** Fills a command's parameters from words: in order, or `--name value`, `--name=value`, `--flag`, `--no-flag`. */
export function parseArgs(params: readonly ParamSpec[], words: string[]): Record<string, ParamValue> {
	const args: Record<string, ParamValue> = {};
	const loose: string[] = [];
	const byName = new Map(params.map((p) => [p.name.toLowerCase(), p]));
	for (let i = 0; i < words.length; i++) {
		const w = words[i];
		if (w === "--") {
			loose.push(...words.slice(i + 1));
			break;
		}
		const m = /^--([^=]+)(?:=(.*))?$/s.exec(w);
		if (!m) {
			loose.push(w);
			continue;
		}
		let key = m[1].toLowerCase();
		let p = byName.get(key);
		if (!p && key.startsWith("no-") && byName.get(key.slice(3))?.type === "boolean") {
			p = byName.get(key.slice(3))!;
			args[p.name] = false;
			continue;
		}
		if (!p) throw new Error(`there is no --${m[1]}`);
		if (p.type === "boolean" && m[2] === undefined) {
			args[p.name] = true;
			continue;
		}
		const v = m[2] ?? words[++i];
		if (v === undefined) throw new Error(`--${p.name} wants a value`);
		args[p.name] = p.rest ? [v] : convert(p, v);
	}
	for (const p of params) {
		if (p.name in args) continue;
		if (p.rest) {
			if (loose.length) args[p.name] = loose.splice(0);
			continue;
		}
		const v = loose.shift();
		if (v !== undefined) args[p.name] = convert(p, v);
	}
	if (loose.length) throw new Error(`too many words: ${loose.join(" ")}`);
	for (const p of params) {
		if (p.name in args) continue;
		if (p.default !== undefined) args[p.name] = p.default;
		else if (!p.optional) throw new Error(`${p.name} is missing`);
	}
	return args;
}

/** How a command is said: `NAME command <needed> [optional] [more...]`. */
export function usage(agent: string, c: CommandSpec): string {
	if (c.natural) return `${agent} ${c.name} …`;
	const ps = (c.params ?? []).map((p) => {
		const n = p.choices ? p.choices.join("|") : p.name;
		const more = p.rest ? "..." : "";
		return p.optional || p.default !== undefined || p.rest ? `[${n}${more}]` : `<${n}>`;
	});
	return [agent, c.name, ...ps].join(" ");
}

export type ChatAgentOptions = {
	/** What the agent is for, said first by `NAME help`. */
	help?: string;
};

export class ChatAgent {
	private readonly commands = new Map<string, CommandSpec>();
	private readonly order: CommandSpec[] = [];
	private fallback?: (call: CommandCall) => Reply | Promise<Reply>;

	constructor(
		readonly city: SimCity,
		readonly name: string,
		readonly options: ChatAgentOptions = {},
	) {
		if (!city.say || !city.events) throw new Error(`this SimCity (${city.implementation}) has no chat`);
	}

	/** Says text on every Talk line as `NAME: TEXT`, a chat line for each line of text. */
	async say(text: string | string[]): Promise<void> {
		const lines = (Array.isArray(text) ? text : [text]).flatMap((t) => t.split("\n")).filter((l) => l.trim());
		for (const l of lines) await this.city.say!(l, this.name);
	}

	/** Whether a line is the agent's own. */
	own(line: ChatLine): boolean {
		return line.from?.toLowerCase() === this.name.toLowerCase();
	}

	/** Every chat line but the agent's own. */
	hear(fn: (line: ChatLine) => void): () => void {
		return this.city.events!((kind, text) => {
			if (kind !== "chat") return;
			const line = parseChat(text);
			if (!this.own(line)) fn(line);
		});
	}

	/** Lines addressed to the agent, with what follows its name. */
	heard(fn: (rest: string, line: ChatLine) => void): () => void {
		return this.hear((line) => {
			const rest = addressedTo(this.name, line.body);
			if (rest !== null) fn(rest, line);
		});
	}

	command(spec: CommandSpec): this {
		for (const n of [spec.name, ...(spec.aliases ?? [])]) {
			const k = n.toLowerCase();
			if (k === "help" || this.commands.has(k)) throw new Error(`${this.name} already has ${n}`);
			this.commands.set(k, spec);
		}
		this.order.push(spec);
		return this;
	}

	/** Whatever matches no command: the whole rest of the line, as `text`. */
	otherwise(fn: (call: CommandCall) => Reply | Promise<Reply>): this {
		this.fallback = fn;
		return this;
	}

	help(about?: string): string[] {
		if (about) {
			const c = this.commands.get(about.toLowerCase());
			if (!c) return [`${this.name} has no ${about}. Say "${this.name} help".`];
			const lines = [`${usage(this.name, c)}: ${c.help}`];
			for (const p of c.params ?? []) {
				const bits = [p.type && p.type !== "string" ? p.type : "", p.default !== undefined ? `default ${p.default}` : ""].filter(Boolean);
				lines.push(`  ${p.name}${bits.length ? ` (${bits.join(", ")})` : ""}${p.help ? `: ${p.help}` : ""}`);
			}
			if (c.aliases?.length) lines.push(`  also: ${c.aliases.join(", ")}`);
			return lines;
		}
		const lines = this.options.help ? [this.options.help] : [];
		for (const c of this.order) lines.push(`${usage(this.name, c)}: ${c.help}`);
		lines.push(`${this.name} help <command>: more about one`);
		return lines;
	}

	/** What the agent answers to `rest`, a line addressed to it; an empty list says nothing. */
	async dispatch(rest: string, line: ChatLine): Promise<string[]> {
		const said = (r: Reply) => (r === undefined ? [] : Array.isArray(r) ? r : [r]);
		const m = /^(\S+)\s*(.*)$/s.exec(rest);
		const first = m?.[1] ?? "";
		const after = m?.[2] ?? "";
		if (first.toLowerCase() === "help" || (!rest && !this.fallback)) return this.help(after.trim() || undefined);
		const c = this.commands.get(first.toLowerCase());
		const call = (command: string, args: Record<string, ParamValue>, words: string[], text: string): CommandCall => ({ command, args, words, text, line, agent: this });
		if (!c) {
			if (this.fallback) return said(await this.fallback(call("", {}, [], rest)));
			return [`${this.name} has no ${first}. Say "${this.name} help".`];
		}
		try {
			if (c.natural) return said(await c.run(call(c.name, {}, [], after)));
			const words = shellWords(after);
			return said(await c.run(call(c.name, parseArgs(c.params ?? [], words), words, after)));
		} catch (e) {
			return [`${c.name}: ${(e as Error).message}. ${usage(this.name, c)}`];
		}
	}

	/**
	 * Answers lines addressed to the agent: help, its commands, and `otherwise`. Commands run at
	 * once; each reply is said whole, in the order the lines came. A reply that cannot be said
	 * goes to `failed`.
	 */
	serve(failed: (e: Error) => void = () => {}): () => void {
		let saying: Promise<void> = Promise.resolve();
		return this.heard((rest, line) => {
			const reply = this.dispatch(rest, line);
			saying = saying
				.then(() => reply)
				.then((lines) => this.say(lines))
				.catch(failed);
		});
	}
}
