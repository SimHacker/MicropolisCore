import { describe, expect, it } from 'vitest';
import { loadMicropolisMainModule } from './wasm/node';
import { createNoopJsCallback } from './wasm/callbacks';
import { overlapsSameKind, resolveEditingTool, toolResultMessage, type ToolId } from './gameTools';

describe('what a tool says when the engine refuses', () => {
	it(`lets the bulldozer pass bare dirt and a building's edge in silence, names water, and keeps building tools plain`, async () => {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		m.setCallback(createNoopJsCallback(engine), {});
		m.init();
		m.clearMap();
		m.setFunds(100000);
		const say = (tool: ToolId, x: number, y: number, sameKind = false) => {
			const before = m.getTile(x, y) & 0x3ff;
			return toolResultMessage(engine, m.doTool(resolveEditingTool(engine, tool), x, y) as unknown as { value: number }, tool, before, sameKind);
		};
		// A cleared map is dirt everywhere: nothing to bulldoze, nothing to complain about.
		expect(m.getTile(10, 10) & 0x3ff).toBe(engine.Tiles.DIRT.value);
		expect(say('bulldoze', 10, 10)).toBeNull();
		// Water.
		m.setTile(20, 20, engine.Tiles.RIVER.value);
		expect(say('bulldoze', 20, 20)).toBe("Can't bulldoze water");
		// A building's edge: the bulldozer works from the centre, and says nothing elsewhere.
		expect(say('res', 40, 40)).toBeNull();
		const edge = m.getTile(39, 39);
		expect(say('bulldoze', 39, 39)).toBeNull();
		expect(m.getTile(39, 39)).toBe(edge);
		// Dragging out zones: a new one landing partly on the last of its kind says nothing.
		expect(say('res', 50, 50)).toBeNull();
		const tileAt = (x: number, y: number) => m.getTile(x, y) & 0x3ff;
		expect(overlapsSameKind('res', 52, 50, tileAt)).toBe(true);
		expect(say('res', 52, 50, true)).toBeNull();
		// A different kind in the way still gets a word.
		expect(overlapsSameKind('com', 52, 50, tileAt)).toBe(false);
		expect(say('com', 52, 50)).toBe('Bulldoze first');
		// The query tool never complains.
		expect(say('query', 10, 10)).toBeNull();
	});
});

describe('budget sliders', () => {
	it('set the share funded, this year\'s spending at that share, and the service\'s effect', async () => {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		m.setCallback(createNoopJsCallback(engine), {});
		m.init();
		m.clearMap();
		m.setFunds(100000);
		for (let x = 10; x < 60; x++) m.doTool(resolveEditingTool(engine, 'road'), x, 20);
		m.roadFund = 400;
		m.setFundingPercent(0, 0.5);
		expect(m.roadPercent).toBeCloseTo(0.5);
		expect(Number(m.roadSpend)).toBe(200);
		expect(m.roadEffect).toBe(Math.floor(engine.MAX_ROAD_EFFECT * 0.5));
		m.setFundingPercent(2, 7);
		expect(m.firePercent).toBe(1);
	});
});
