import { describe, expect, it } from 'vitest';
import { loadMicropolisMainModule } from './wasm/node';
import { createNoopJsCallback } from './wasm/callbacks';
import { resolveEditingTool, toolResultMessage, type ToolId } from './gameTools';

describe('what a tool says when the engine refuses', () => {
	it('lets the bulldozer pass bare dirt in silence, names water, and keeps building tools plain', async () => {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		m.setCallback(createNoopJsCallback(engine), {});
		m.init();
		m.clearMap();
		m.setFunds(100000);
		const say = (tool: ToolId, x: number, y: number) => {
			const before = m.getTile(x, y) & 0x3ff;
			return toolResultMessage(engine, m.doTool(resolveEditingTool(engine, tool), x, y) as unknown as { value: number }, tool, before);
		};
		// A cleared map is dirt everywhere: nothing to bulldoze, nothing to complain about.
		expect(m.getTile(10, 10) & 0x3ff).toBe(engine.Tiles.DIRT.value);
		expect(say('bulldoze', 10, 10)).toBeNull();
		// Water.
		m.setTile(20, 20, engine.Tiles.RIVER.value);
		expect(say('bulldoze', 20, 20)).toBe("Can't bulldoze water");
		// The query tool never complains.
		expect(say('query', 10, 10)).toBeNull();
	});
});
