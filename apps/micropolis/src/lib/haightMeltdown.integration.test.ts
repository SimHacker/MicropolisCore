import { expect, it } from 'vitest';
import { loadMicropolisMainModule } from './wasm/node';
import { micropolisReactive } from './MicropolisReactive.svelte';

// New sprites (explosions, the monster, a tornado) are constructed, not just allocated: their
// name is a std::string, and assigning it in raw memory crashed at random. Haight's plants melt
// down under many seeds, each making four explosions at once.
it('melts down a plant in Haight under many seeds, and carries on', async () => {
	for (let seed = 0; seed < 40; seed++) {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		m.setCallback(new engine.JSCallback(micropolisReactive.engineCallback), {});
		m.init();
		expect(m.loadCity('/cities/haight.cty')).toBe(true);
		m.seedRandom(seed);
		m.makeMeltdown();
		m.setSpeed(3);
		for (let i = 0; i < 20; i++) m.simTick();
	}
});
