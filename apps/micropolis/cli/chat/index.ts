/**
 * Agents in the chat (documentation/designs/one-simcity-api.md, "Agents in the chat").
 *
 * `extendChatCommands(argv)` adds `micropolis chat say | listen | serve`, against a running
 * SimCity named by `--sim` (or `MICROPOLIS_SIM`):
 *
 *   link:SOCKET   a machine link's socket, such as WWSFF's SPARCstation run's link.sock
 *   file:PATH     a city file, which has no chat
 *
 * An agent says lines as `NAME: TEXT`, hears every line or those addressed to its name, and can
 * define commands in YAML (help, parameters, plain language) that `serve` parses and answers
 * `help` for. `--count N` stops after N, so a tool call can wait for one line and return.
 */

import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { connect } from 'node:net';
import type { Argv } from 'yargs';
import { parse as parseYaml } from 'yaml';
import {
	ChatAgent,
	FileCity,
	RemoteCity,
	addressedTo,
	jsonLines,
	parseChat,
	type ChatLine,
	type CommandCall,
	type CommandSpec,
	type ParamSpec,
	type ParamValue,
	type SimCity
} from '@micropolis/city';

type Opened = { city: SimCity; close(): void };

/** Opens the SimCity a target names. */
export async function openSim(target: string | undefined, machine?: string): Promise<Opened> {
	if (!target) throw new Error('say which SimCity: --sim link:SOCKET or file:PATH, or set MICROPOLIS_SIM');
	const colon = target.indexOf(':');
	const kind = colon > 0 ? target.slice(0, colon) : '';
	const where = colon > 0 ? target.slice(colon + 1) : target;
	if (kind === 'file') {
		return { city: new FileCity(new Uint8Array(readFileSync(where))), close() {} };
	}
	if (kind !== 'link') throw new Error(`no SimCity kind ${kind || target}: link:SOCKET or file:PATH`);
	const sock = connect(where);
	await new Promise<void>((ok, fail) => {
		sock.once('connect', ok);
		sock.once('error', fail);
	});
	sock.setEncoding('utf8');
	const lines = jsonLines((text) => sock.write(text));
	sock.on('data', (chunk: string) => lines.push(chunk));
	sock.on('error', (e) => console.error(`link: ${e.message}`));
	return { city: new RemoteCity(lines, machine, `link:${where}`), close: () => sock.end() };
}

type SimArgs = { sim?: string; machine?: string };

function simOptions<T>(y: Argv<T>) {
	return y
		.option('sim', {
			type: 'string',
			default: process.env.MICROPOLIS_SIM,
			describe: 'The SimCity: link:SOCKET or file:PATH (default $MICROPOLIS_SIM)'
		})
		.option('machine', { type: 'string', describe: 'Which machine, when the link serves more than one' });
}

/** Ends after `count` (0: never), or when the link closes. */
function counter(count: number, done: () => void) {
	let n = 0;
	return () => {
		if (count > 0 && ++n >= count) done();
	};
}

function printLine(line: ChatLine, json: boolean, rest?: string) {
	if (json) console.log(JSON.stringify({ from: line.from ?? null, body: line.body, text: line.text, ...(rest === undefined ? {} : { rest }) }));
	else console.log(rest === undefined ? line.text : `${line.from ?? '?'}: ${rest}`);
}

/** A command file: what the agent is for, its commands, and whether lines that match none come out. */
type CommandFile = {
	name?: string;
	help?: string;
	otherwise?: boolean;
	commands?: Record<string, { help?: string; aliases?: string[]; natural?: boolean; params?: ParamSpec[]; run?: string }>;
};

function readCommands(path: string): CommandFile {
	const text = readFileSync(path, 'utf8');
	const spec = (path.endsWith('.json') ? JSON.parse(text) : parseYaml(text)) as CommandFile;
	if (!spec || typeof spec !== 'object') throw new Error(`${path} defines no commands`);
	return spec;
}

/** Each parameter as ARG_NAME, the rest of the line as TEXT, who said it as FROM. */
function envOf(call: CommandCall): Record<string, string> {
	const env: Record<string, string> = { COMMAND: call.command, TEXT: call.text, FROM: call.line.from ?? '' };
	for (const [k, v] of Object.entries(call.args)) {
		env[`ARG_${k.toUpperCase().replace(/[^A-Z0-9]/g, '_')}`] = Array.isArray(v) ? v.join(' ') : String(v);
	}
	return env;
}

/** Runs a command's shell line; what it prints is said back, at most `max` lines. */
function runShell(line: string, call: CommandCall, max: number): Promise<string[]> {
	return new Promise((ok) => {
		const p = spawn('sh', ['-c', line], { env: { ...process.env, ...envOf(call) }, stdio: ['ignore', 'pipe', 'pipe'] });
		let out = '';
		let err = '';
		p.stdout.on('data', (d) => (out += d));
		p.stderr.on('data', (d) => (err += d));
		p.on('error', (e) => ok([`${call.command} failed: ${e.message}`]));
		p.on('close', (code) => {
			const lines = (code === 0 ? out : `${call.command} failed: ${err || out || `exit ${code}`}`).split('\n').filter((l) => l.trim());
			ok(lines.length > max ? [...lines.slice(0, max), `(${lines.length - max} more lines)`] : lines);
		});
	});
}

function callJson(call: CommandCall): string {
	const { command, args, words, text, line } = call;
	return JSON.stringify({ command: command || null, args, words, text, from: line.from ?? null, line: line.text });
}

export function extendChatCommands(argv: Argv): Argv {
	return argv.command('chat', "Agents on SimCity's Talk lines: say, listen, serve commands", (y) =>
		y
			.command(
				'say <text..>',
				'Say a line on every Talk line as NAME: TEXT',
				(ys) =>
					simOptions(ys)
						.positional('text', { type: 'string', array: true, demandOption: true })
						.option('name', { type: 'string', demandOption: true, describe: "The agent's name, before what it says" }),
				async (a) => {
					const { city, close } = await openSim((a as SimArgs).sim, (a as SimArgs).machine);
					try {
						await new ChatAgent(city, a.name as string).say((a.text as string[]).join(' '));
					} finally {
						close();
					}
				}
			)
			.command(
				'listen',
				'Print chat lines as they come: every line, or those addressed to NAME',
				(ys) =>
					simOptions(ys)
						.option('name', { type: 'string', describe: 'Only lines addressed to NAME (NAME rest, NAME: rest, @NAME rest); its own lines are left out' })
						.option('all', { type: 'boolean', default: false, describe: 'Every line, even with --name' })
						.option('json', { type: 'boolean', default: false, describe: 'One JSON object a line: from, body, text, rest' })
						.option('count', { type: 'number', default: 0, describe: 'Stop after this many lines (0: never)' }),
				async (a) => {
					const { city, close } = await openSim((a as SimArgs).sim, (a as SimArgs).machine);
					const name = a.name as string | undefined;
					const json = a.json as boolean;
					const done = counter(a.count as number, close);
					if (!city.events) throw new Error(`this SimCity (${city.implementation}) has no chat`);
					city.events((kind, text) => {
						if (kind === 'error') {
							console.error(text);
							return close();
						}
						if (kind !== 'chat') return;
						const line = parseChat(text);
						if (name && line.from?.toLowerCase() === name.toLowerCase()) return;
						const rest = name ? addressedTo(name, line.body) : null;
						if (name && !a.all && rest === null) return;
						printLine(line, json, rest ?? undefined);
						done();
					});
				}
			)
			.command(
				'serve',
				"Answer NAME's commands from a YAML file: help itself, run: lines in a shell, the rest to stdout as JSON",
				(ys) =>
					simOptions(ys)
						.option('commands', { type: 'string', demandOption: true, describe: 'YAML or JSON: name, help, otherwise, commands: {NAME: {help, aliases, natural, params, run}}' })
						.option('name', { type: 'string', describe: "The agent's name (default: the file's name)" })
						.option('count', { type: 'number', default: 0, describe: 'Stop after this many calls to stdout (0: never)' })
						.option('max-lines', { type: 'number', default: 12, describe: 'At most this many lines said back from a run:' })
						.example(
							'$0 chat serve --sim link:run/link.sock --commands mayor.yml',
							'mayor.yml: {name: mayor, commands: {tax: {help: set the tax, params: [{name: rate, type: integer}]}, ask: {help: plain words, natural: true}}}'
						),
				async (a) => {
					const spec = readCommands(a.commands as string);
					const name = (a.name as string | undefined) ?? spec.name;
					if (!name) throw new Error('say the agent\'s name: --name, or name: in the file');
					const { city, close } = await openSim((a as SimArgs).sim, (a as SimArgs).machine);
					const agent = new ChatAgent(city, name, { help: spec.help });
					const done = counter(a.count as number, close);
					const out = (call: CommandCall) => {
						console.log(callJson(call));
						done();
					};
					for (const [cmd, c] of Object.entries(spec.commands ?? {})) {
						const command: CommandSpec = {
							name: cmd,
							help: c.help ?? '',
							aliases: c.aliases,
							natural: c.natural,
							params: (c.params ?? []).map((p) => ({ ...p, default: p.default as ParamValue | undefined })),
							run: c.run ? (call) => runShell(c.run!, call, a['max-lines'] as number) : (call) => out(call)
						};
						agent.command(command);
					}
					if (spec.otherwise) agent.otherwise((call) => out(call));
					agent.serve((e) => console.error(`${name}: ${e.message}`));
					console.error(`${name} is listening on ${city.implementation}`);
				}
			)
			.demandCommand(1, 'chat say, chat listen or chat serve')
	);
}
