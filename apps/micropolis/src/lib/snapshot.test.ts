import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { loadMicropolisMainModule } from './wasm/node';
import { createNoopJsCallback } from './wasm/callbacks';
import { CITY_FILE, SIDECAR_FILE, SNAPSHOT_FILE, restoreSnapshot, takeSnapshot } from './snapshot';

describe('a Micropolis snapshot', () => {
	it('takes the city, its sidecar and the tick, and puts them back', async () => {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		m.setCallback(createNoopJsCallback(engine), {});
		m.init();
		m.loadCity('/cities/haight.cty');
		m.setFunds(12345);
		const snap = takeSnapshot(engine, m, 4321, {
			view: { panX: 60, panY: 50, zoom: 1 },
			chalk: [{ points: [[1, 1], [5, 5]], color: '#ffffff', by: 'don' }],
		});
		expect(snap.files.map(([n]) => n)).toEqual([SNAPSHOT_FILE, CITY_FILE, SIDECAR_FILE]);
		expect(parse(new TextDecoder().decode(snap.files[0]![1]))).toMatchObject({ format: 'snapshot', requires: { program: 'micropolis' }, cycles: 4321 });

		m.generateMap(99);
		m.setFunds(1);
		const { header, sidecar } = restoreSnapshot(engine, m, snap.files);
		expect(header.cycles).toBe(4321);
		expect(m.totalFunds).toBe(12345);
		expect(sidecar.chalk?.[0]?.points).toEqual([[1, 1], [5, 5]]);
		expect(sidecar.view).toEqual({ panX: 60, panY: 50, zoom: 1 });
	});

	it('refuses a snapshot of another machine', async () => {
		const engine = await loadMicropolisMainModule();
		const m = new engine.Micropolis();
		const head = new TextEncoder().encode('format: snapshot\nversion: 1\nid: x\nrequires: { cpu: pdp7 }\ncycles: 0\n');
		expect(() => restoreSnapshot(engine, m, [[SNAPSHOT_FILE, head]])).toThrow(/not a Micropolis snapshot/);
	});
});
