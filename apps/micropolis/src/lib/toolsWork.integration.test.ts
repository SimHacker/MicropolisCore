import { describe, expect, it } from 'vitest';
import { loadMicropolisMainModule } from './wasm/node';
import { micropolisReactive } from './MicropolisReactive.svelte';
import { GAME_TOOLS, resolveEditingTool, toolResultMessage } from './gameTools';

describe('every tool', async () => {
	const engine = await loadMicropolisMainModule();
	// Kept, so neither the cities nor their callbacks are collected while the engine holds them.
	const kept: unknown[] = [];
	const fresh = (tile: number) => {
		const m = new engine.Micropolis();
		const cb = new engine.JSCallback(micropolisReactive.engineCallback);
		kept.push(m, cb);
		m.setCallback(cb, {});
		m.init();
		for (let x = 0; x < engine.WORLD_W; x++) for (let y = 0; y < engine.WORLD_H; y++) m.setTile(x, y, tile);
		m.setFunds(10_000_000);
		return m;
	};
	for (const t of GAME_TOOLS.filter((t) => !t.disabled && t.id !== 'query' && t.id !== 'bulldoze')) {
		it(`${t.label} builds on bare ground`, () => {
			const r = fresh(0).doTool(resolveEditingTool(engine, t.id), 60, 50) as unknown as { value: number };
			expect(r.value).toBe(engine.ToolResult.TOOLRESULT_OK.value);
		});
		it(`${t.label} says why not on water`, () => {
			const r = fresh(engine.Tiles.RIVER.value).doTool(resolveEditingTool(engine, t.id), 60, 50) as unknown as { value: number };
			expect(r.value).not.toBe(engine.ToolResult.TOOLRESULT_OK.value);
			expect(toolResultMessage(engine, r, t.id, engine.Tiles.RIVER.value, false)).toBeTruthy();
		});
	}
});
