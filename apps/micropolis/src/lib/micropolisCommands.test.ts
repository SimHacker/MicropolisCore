import { describe, expect, it } from 'vitest';
import { commandBus } from './commands';
import { registerMicropolisCommands } from './micropolisCommands';

describe('keys', () => {
	registerMicropolisCommands();
	const commands = commandBus.list();
	const hasKey = (c: (typeof commands)[number]) => (Array.isArray(c.shortcut) ? c.shortcut.length > 0 : Boolean(c.shortcut));

	// People press every key to see what it does. No key may lose the city.
	it('never start anything destructive', () => {
		const bad = commands.filter((c) => c.policy?.risk === 'destructive' && hasKey(c)).map((c) => c.id);
		expect(bad).toEqual([]);
	});

	it('count the map-rewriting and city-replacing commands as destructive', () => {
		for (const c of commands)
			if (c.id === 'egg.zap' || c.id === 'egg.fund' || c.id === 'egg.all-disasters' || c.id === 'egg.mega-quake' || c.id === 'city.generate-random' || c.id.startsWith('disaster.'))
				expect(c.policy?.risk, c.id).toBe('destructive');
	});
});
