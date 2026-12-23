/**
 * A command's arguments described as data, from the Machine Room's tools (WWSFF TOOLS.md): from one
 * description come the JSON Schema MCP wants, the usage line, the command line's parsing and the
 * checking of values from any surface.
 */

export interface Arg {
	name: string;
	about: string;
	type?: 'string' | 'number' | 'integer' | 'boolean';
	/** The values it may have. */
	oneOf?: readonly string[];
	optional?: boolean;
	/** A `--name` on the command line instead of a word in order. Booleans always are. */
	flag?: boolean;
}

export type ArgValues = Record<string, string | number | boolean | undefined>;

const isFlag = (a: Arg): boolean => a.flag === true || a.type === 'boolean';

/** JSON Schema for the arguments, as MCP's `inputSchema` wants it. */
export function schemaOf(args: readonly Arg[] = []): {
	type: 'object';
	properties: Record<string, unknown>;
	required: string[];
	additionalProperties: false;
} {
	const properties: Record<string, unknown> = {};
	for (const a of args) {
		properties[a.name] = { type: a.type ?? 'string', description: a.about, ...(a.oneOf ? { enum: [...a.oneOf] } : {}) };
	}
	return { type: 'object', properties, required: args.filter((a) => !a.optional).map((a) => a.name), additionalProperties: false };
}

export function usageOf(name: string, args: readonly Arg[] = []): string {
	const word = (a: Arg): string => {
		const v = a.oneOf ? a.oneOf.join('|') : a.name.toUpperCase();
		const s = !isFlag(a) ? v : a.type === 'boolean' ? `--${a.name}` : `--${a.name} ${v}`;
		return a.optional ? `[${s}]` : s;
	};
	return [name, ...args.map(word)].join(' ');
}

/** A number as people write one here: 8192, 0x2000, $2000. */
export function numberOf(s: string): number {
	const n = s.startsWith('$') ? (/^\$[0-9a-f]+$/i.test(s) ? parseInt(s.slice(1), 16) : NaN) : s.trim() === '' ? NaN : Number(s);
	if (!Number.isFinite(n)) throw new Error(`${s} is not a number`);
	return n;
}

/** Checks values from any surface against the arguments, and turns number strings into numbers. */
export function checkArgs(name: string, args: readonly Arg[], given: Record<string, unknown> = {}): ArgValues {
	const out: ArgValues = {};
	for (const k of Object.keys(given)) if (!args.some((a) => a.name === k)) throw new Error(`${name} has no ${k}`);
	for (const a of args) {
		const v = given[a.name];
		if (v === undefined || v === null) {
			if (!a.optional) throw new Error(`${a.name} is missing: ${usageOf(name, args)}`);
			continue;
		}
		if (a.type === 'boolean') {
			if (typeof v !== 'boolean') throw new Error(`${a.name} is true or false`);
			out[a.name] = v;
		} else if (a.type === 'number' || a.type === 'integer') {
			const n = typeof v === 'number' ? v : numberOf(String(v));
			if (a.type === 'integer' && !Number.isInteger(n)) throw new Error(`${a.name} is a whole number`);
			out[a.name] = n;
		} else out[a.name] = String(v);
		if (a.oneOf && !a.oneOf.includes(String(v))) throw new Error(`${a.name} is one of ${a.oneOf.join(', ')}`);
	}
	return out;
}

/** Command line words to values. `--` ends the flags. */
export function parseWords(name: string, args: readonly Arg[], argv: readonly string[]): ArgValues {
	const given: Record<string, unknown> = {};
	const inOrder = args.filter((a) => !isFlag(a));
	let n = 0;
	let flags = true;
	for (let i = 0; i < argv.length; i++) {
		const w = argv[i]!;
		if (flags && w === '--') flags = false;
		else if (flags && w.startsWith('--')) {
			const a = args.find((x) => isFlag(x) && x.name === w.slice(2));
			if (!a) throw new Error(`${name} has no ${w}: ${usageOf(name, args)}`);
			if (a.type === 'boolean') given[a.name] = true;
			else if (i + 1 >= argv.length) throw new Error(`${w} needs a value`);
			else given[a.name] = argv[++i];
		} else {
			const a = inOrder[n++];
			if (!a) throw new Error(`too many words: ${usageOf(name, args)}`);
			given[a.name] = w;
		}
	}
	return checkArgs(name, args, given);
}
