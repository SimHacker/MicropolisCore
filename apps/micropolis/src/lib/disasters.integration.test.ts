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

describe('a flood asked for by a person', () => {
	const flood = DISASTERS.find((d) => d.id === 'flood')!;
	it('starts on dry land when there is no water at all', async () => {
		const { engine, m } = await cleanCity();
		const map = createMapMopViews(engine, m)!.mapData;
		expect(flood.make(m, map, engine.WORLD_H).ok).toBe(true);
		expect(map.some((c) => (c & 0x3ff) === 48)).toBe(true);
		expect((m as unknown as { floodCount: number }).floodCount).toBeGreaterThan(0);
	});
	it('starts beside the water when there is some', async () => {
		const { engine, m } = await cleanCity();
		// One river tile, with houses (that cannot flood) everywhere but its four sides.
		for (let x = 0; x < engine.WORLD_W; x++) for (let y = 0; y < engine.WORLD_H; y++) m.setTile(x, y, 0x0400 | 250);
		m.setTile(30, 30, engine.Tiles.RIVER.value);
		for (const [x, y] of [[29, 30], [31, 30], [30, 29], [30, 31]]) m.setTile(x!, y!, 0);
		m.setTile(80, 80, 0);
		const map = createMapMopViews(engine, m)!.mapData;
		expect(flood.make(m, map, engine.WORLD_H).ok).toBe(true);
		const at = [...map.keys()].filter((i) => (map[i]! & 0x3ff) === 48).map((i) => [Math.floor(i / engine.WORLD_H), i % engine.WORLD_H]);
		expect(at.length).toBeGreaterThan(0);
		for (const [x, y] of at) expect(Math.abs(x! - 30) + Math.abs(y! - 30)).toBe(1);
	});
});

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
			expect(DISASTERS.find((d) => d.id === 'meltdown')!.make(m, map, engine.WORLD_H).ok).toBe(true);
			m.setSpeed(3);
			for (let i = 0; i < 300; i++) m.simTick();
		});
	}
});
