import { execFile, spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { FileCity, jsonLines, serveCity } from '@micropolis/city';

const run = promisify(execFile);
const cliPath = path.resolve(process.cwd(), 'cli/entry.ts');
const tsxPath = path.resolve(process.cwd(), 'node_modules/.bin/tsx');

/** A city file with Talk lines: what is said is told back as chat, as SimCity for X11 does. */
class ChattyCity extends FileCity {
	readonly heard: string[] = [];
	readonly fns = new Set<(kind: string, text: string) => void>();
	async say(text: string, from = "SimCity's angel"): Promise<void> {
		this.talk(`${from}: ${text}`);
	}
	talk(line: string): void {
		this.heard.push(line);
		for (const fn of [...this.fns]) fn('chat', line);
	}
	events(fn: (kind: string, text: string) => void): () => void {
		this.fns.add(fn);
		return () => this.fns.delete(fn);
	}
}

async function until(ok: () => boolean, ms = 10000) {
	const end = Date.now() + ms;
	while (!ok()) {
		if (Date.now() > end) throw new Error('waited too long');
		await new Promise((r) => setTimeout(r, 20));
	}
}

/** Starts the CLI and collects what it prints until it exits. */
function start(args: string[]) {
	const p = spawn(tsxPath, [cliPath, ...args], { cwd: process.cwd() });
	let out = '';
	let err = '';
	p.stdout.on('data', (d) => (out += d));
	p.stderr.on('data', (d) => (err += d));
	const exited = new Promise<number | null>((ok) => p.on('close', ok));
	return { exited, out: () => out, err: () => err };
}

describe('micropolis chat', () => {
	const city = new ChattyCity(undefined, 'Talky');
	const dir = mkdtempSync(path.join(tmpdir(), 'chat-'));
	const sock = path.join(dir, 'link.sock');
	const sim = `link:${sock}`;
	let server: Server;

	beforeAll(async () => {
		server = createServer((s) => {
			s.setEncoding('utf8');
			const lines = jsonLines((t) => s.write(t));
			const serving = serveCity(city, (m) => !s.destroyed && lines.send(m));
			lines.listen((q) => serving.handle(q));
			s.on('data', (c: string) => lines.push(c));
			s.on('close', () => serving.end());
		});
		await new Promise<void>((ok) => server.listen(sock, ok));
	});

	afterAll(() => {
		server.close();
		rmSync(dir, { recursive: true, force: true });
	});

	it('says a line as the agent', async () => {
		await run(tsxPath, [cliPath, 'chat', 'say', '--sim', sim, '--name', 'mayor', 'hello', 'there']);
		expect(city.heard.at(-1)).toBe('mayor: hello there');
	});

	it('listens for lines addressed to it, and stops after --count', async () => {
		const l = start(['chat', 'listen', '--sim', sim, '--name', 'mayor', '--json', '--count', '1']);
		await until(() => city.fns.size > 0);
		city.talk('mayor: talking to myself');
		city.talk('Ann: hi all');
		city.talk('Ann: @Mayor build a park');
		expect(await l.exited).toBe(0);
		expect(JSON.parse(l.out())).toEqual({ from: 'Ann', body: '@Mayor build a park', text: 'Ann: @Mayor build a park', rest: 'build a park' });
	});

	it('serves commands from YAML: help, run: lines, the rest as JSON', async () => {
		const spec = path.join(dir, 'mayor.yml');
		writeFileSync(
			spec,
			[
				'name: mayor',
				"help: The mayor's agent.",
				'commands:',
				'  tax:',
				'    help: set the tax rate',
				'    params:',
				'      - {name: rate, type: integer, help: 0 to 20}',
				'    run: echo "tax $ARG_RATE for $FROM"',
				'  ask:',
				'    help: a question in plain words',
				'    natural: true',
				''
			].join('\n')
		);
		await until(() => city.fns.size === 0);
		const from = city.heard.length;
		const s = start(['chat', 'serve', '--sim', sim, '--commands', spec, '--count', '1']);
		await until(() => city.fns.size > 0);
		city.talk('Ann: mayor help');
		city.talk('Ann: mayor tax five');
		city.talk('Ann: mayor tax 5');
		await until(() => city.heard.includes('mayor: tax 5 for Ann'));
		city.talk("Ann: mayor ask why's it raining?");
		expect(await s.exited).toBe(0);
		expect(JSON.parse(s.out())).toMatchObject({ command: 'ask', text: "why's it raining?", from: 'Ann' });
		expect(city.heard.slice(from).filter((l) => l.startsWith('mayor: '))).toEqual([
			"mayor: The mayor's agent.",
			'mayor: mayor tax <rate>: set the tax rate',
			'mayor: mayor ask …: a question in plain words',
			'mayor: mayor help <command>: more about one',
			'mayor: tax: rate is a whole number, not five. mayor tax <rate>',
			'mayor: tax 5 for Ann'
		]);
	});
}, 30000);
