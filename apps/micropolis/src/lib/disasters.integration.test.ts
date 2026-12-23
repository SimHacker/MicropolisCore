import { describe, expect, it } from 'vitest';
import { loadMicropolisMainModule } from './wasm/node';
import { createMapMopViews } from './wasm/views';
import { DISASTERS } from './options';
import { micropolisReactive } from './MicropolisReactive.svelte';

const NUCLEAR = 816;

async function cleanCity() {
	const engine = await loadMicropolisMainModule();
	const m = new engine.Micropolis();
	m.setCallback(new engine.JSCallback(micropolisReactive.engineCallback), {});
	m.init();
	for (let x = 0; x < engine.WORLD_W; x++) for (let y = 0; y < engine.WORLD_H; y++) m.setTile(x, y, 0);
	m.setFunds(10_000_000);
	return { engine, m };
}

describe('a meltdown asked for by a person', () => {
	for (const [x, y] of [
		[60, 50],
		[1, 1],
		[117, 97],
		[1, 97],
		[117, 1],
	]) {
		it(`melts a plant centred at ${x}, ${y} without breaking the engine`, async () => {
			const { engine, m } = await cleanCity();
			const r = m.doTool(engine.EditingTool.TOOL_NUCLEARPOWER, x, y) as unknown as { value: number };
			expect(r.value).toBe(1);
			const map = createMapMopViews(engine, m)!.mapData;
			expect(map.some((c) => (c & 0x3ff) === NUCLEAR)).toBe(true);
			expect(DISASTERS.find((d) => d.id === 'meltdown')!.make(m, map).ok).toBe(true);
			m.setSpeed(3);
			for (let i = 0; i < 300; i++) m.simTick();
		});
	}
});
