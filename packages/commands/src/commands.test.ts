import { describe, expect, it } from 'vitest';
import { StreamPlayer, check } from '@micropolis/stream';
import { CommandBus, CommandLog, commandMcp, commandSink, parseWords, schemaOf, usageOf, type Arg } from './index.js';

const XY: Arg[] = [
	{ name: 'tool', about: 'Which tool', oneOf: ['road', 'rail'] },
	{ name: 'x', about: 'Tile x', type: 'integer' },
	{ name: 'y', about: 'Tile y', type: 'integer' },
];

function city() {
	const placed: string[] = [];
	const bus = new CommandBus();
	bus.register({
		id: 'tool.apply',
		label: 'Apply tool',
		args: XY,
		policy: { risk: 'reversible', requiresApproval: true },
		run: ({ args }) => void placed.push(`${args!.tool} ${args!.x},${args!.y}`),
	});
	bus.register({ id: 'history.return', aliases: ['!OptionReturn'], label: 'Return', run: () => void placed.push('return') });
	return { bus, placed };
}

describe('the command bus', () => {
	it('assigns stable i18n keys from command ids', () => {
		const bus = new CommandBus();
		bus.register({ id: 'test.say-hello', label: 'Say Hello', description: 'Greets', group: 'Test', run: () => undefined });
		const command = bus.get('test.say-hello');
		expect(command?.labelKey).toBe('commands.test.say-hello.label');
		expect(command?.descriptionKey).toBe('commands.test.say-hello.description');
		expect(command?.groupKey).toBe('commands.test.say-hello.group');
	});

	it('finds a command by an alias, as a storyboard names it', async () => {
		const { bus, placed } = city();
		await bus.dispatch('!OptionReturn');
		expect(placed).toEqual(['return']);
		expect(bus.get('!OptionReturn')?.id).toBe('history.return');
	});

	it('checks and converts arguments on every dispatch', async () => {
		const { bus, placed } = city();
		expect((await bus.dispatch('tool.apply', { args: { tool: 'road', x: '3', y: 4 } })).handled).toBe(true);
		expect(placed).toEqual(['road 3,4']);
		const bad = await bus.dispatch('tool.apply', { args: { tool: 'canal', x: 1, y: 1 } });
		expect(bad.handled).toBe(false);
		expect(bad.message).toMatch(/one of road, rail/);
		expect((await bus.dispatch('tool.apply', { args: { tool: 'road', x: 1.5, y: 1 } })).message).toMatch(/whole number/);
	});

	it('turns a language model asking into a proposal that a person approves', async () => {
		const { bus, placed } = city();
		const r = await bus.dispatch('tool.apply', { source: 'llm', args: { tool: 'rail', x: 1, y: 2 } });
		expect(placed).toEqual([]);
		const proposal = bus.listProposals('pending')[0]!;
		expect(r.data).toMatchObject({ id: proposal.id });
		await bus.approveProposal(proposal.id);
		expect(placed).toEqual(['rail 1,2']);
	});
});

describe('default context', () => {
	it('gives commands from outside the host objects a click has', async () => {
		const bus = new CommandBus();
		const seen: unknown[] = [];
		bus.register({ id: 'sim.step', label: 'Step', enabled: (c) => Boolean(c.simulator), run: (c) => void seen.push(c.simulator) });
		expect((await bus.dispatch('sim.step')).handled).toBe(false);
		bus.setDefaultContext({ simulator: 'the sim' });
		await bus.dispatch('sim.step', { source: 'script' });
		expect(seen).toEqual(['the sim']);
	});
});

describe('arguments', () => {
	it('make an MCP schema, a usage line and a command line', () => {
		expect(schemaOf(XY)).toMatchObject({ required: ['tool', 'x', 'y'], properties: { tool: { enum: ['road', 'rail'] }, x: { type: 'integer' } } });
		expect(usageOf('tool.apply', XY)).toBe('tool.apply road|rail X Y');
		expect(parseWords('tool.apply', XY, ['rail', '$10', '7'])).toEqual({ tool: 'rail', x: 16, y: 7 });
	});
});

describe('recording and replay', () => {
	it('records commands in the host time and replays them exactly, once', async () => {
		const a = city();
		let tick = 100;
		const log = new CommandLog(() => tick, 1).attach(a.bus);
		await a.bus.dispatch('tool.apply', { source: 'pie-menu', actor: 'don', args: { tool: 'road', x: 1, y: 1 } });
		tick = 130;
		await a.bus.dispatch('tool.apply', { source: 'keyboard', args: { tool: 'rail', x: 2, y: 2 } });
		await a.bus.dispatch('tool.apply', { args: { tool: 'canal', x: 0, y: 0 } }); // fails: not recorded
		const stream = log.stream();
		expect(check(stream)).toEqual([]);
		expect(stream.events).toEqual([
			[100, 'command', 'do', 'tool.apply', '{"tool":"road","x":1,"y":1}', 'pie-menu', 'don'],
			[130, 'command', 'do', 'tool.apply', '{"tool":"rail","x":2,"y":2}', 'keyboard', ''],
		]);

		const b = city();
		const replayLog = new CommandLog(() => 0).attach(b.bus);
		const player = new StreamPlayer(stream, { command: commandSink(b.bus) });
		player.poll(129);
		await Promise.resolve();
		expect(b.placed).toEqual(['road 1,1']);
		player.poll(200);
		await Promise.resolve();
		expect(b.placed).toEqual(['road 1,1', 'rail 2,2']);
		expect(replayLog.events).toEqual([]); // replays are not recorded again
	});
});

describe('MCP', () => {
	it('lists every command with its arguments as JSON Schema, and dispatches', async () => {
		const { bus, placed } = city();
		const mcp = commandMcp(bus);
		const list = JSON.parse((await mcp.call('command_list')).content[0]!.text);
		expect(list.find((c: { id: string }) => c.id === 'tool.apply').inputSchema.required).toEqual(['tool', 'x', 'y']);
		await mcp.call('command_dispatch', { commandId: 'history.return', source: 'button' });
		expect(placed).toEqual(['return']);
	});
});
