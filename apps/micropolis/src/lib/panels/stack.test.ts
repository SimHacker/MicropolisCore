import { describe, expect, it } from 'vitest';
import { defaultStack, parseStack } from './stack.svelte';
import { PANEL_IDS } from './panelIds';

describe('stacks', () => {
	it('round-trips through JSON', () => {
		const s = defaultStack();
		s.entries.reverse();
		s.entries[0]!.open = false;
		s.width = 400;
		expect(parseStack(JSON.parse(JSON.stringify(s)))).toEqual(s);
	});

	it('keeps what is valid, drops what is not, and adds panels it lacks, closed', () => {
		const s = parseStack({
			format: 'micropolis-stack',
			name: 'Mine',
			width: 9999,
			entries: [
				{ panel: 'graph', open: true },
				{ panel: 'graph', open: false },
				{ panel: 'nonsense', open: true },
			],
		});
		expect(s.name).toBe('Mine');
		expect(s.width).toBe(640);
		expect(s.entries[0]).toEqual({ panel: 'graph', open: true });
		expect(s.entries.map((e) => e.panel).sort()).toEqual([...PANEL_IDS].sort());
		expect(s.entries.filter((e) => e.open)).toHaveLength(1);
	});

	it('falls back to the default for anything that is not a stack', () => {
		expect(parseStack(null)).toEqual(defaultStack());
		expect(parseStack({ format: 'something-else' })).toEqual(defaultStack());
	});
});
