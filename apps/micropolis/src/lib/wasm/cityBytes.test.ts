import { describe, expect, it } from 'vitest';
import { loadMicropolisMainModule } from './node';
import { createNoopJsCallback } from './callbacks';
import { saveCityBytes, loadCityBytes } from './cityBytes';

describe('a city to bytes and back', () => {
	it('saves a running city as a .mop and loads it back as the same city', async () => {
		const engine = await loadMicropolisMainModule();
		const a = new engine.Micropolis();
		a.setCallback(createNoopJsCallback(engine), {});
		a.init();
		expect(a.loadCity('/cities/haight.cty')).toBe(true);
		const bytes = saveCityBytes(engine, a);
		// The engine saves the .mop form: the .cty's 27,120 bytes, then each tile's tile set.
		expect(bytes.length).toBe(51120);

		const state = () => ({ funds: a.totalFunds, time: a.cityTime, tax: a.cityTax, year: a.cityYear, month: a.cityMonth });
		const before = state();

		// Something else entirely, then the saved city back. (One engine module holds one city:
		// a second Micropolis in the same module crashes, so this reuses the first.)
		a.generateMap(1234);
		expect(loadCityBytes(engine, a, bytes)).toBe(true);
		expect(state()).toEqual(before);
		// Saved again it is the same city, though not the same bytes: road tiles are saved at
		// whatever traffic frame they show, and the engine recomputes a few totals as it loads.
		expect(saveCityBytes(engine, a).length).toBe(51120);
	});
});
