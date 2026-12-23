import { describe, expect, it } from 'vitest';
import { DEFAULT_SPEED_ID, SPEEDS, speedById, stepsPerSecond } from './speeds';

describe('speeds', () => {
	it('go faster down the list', () => {
		const rates = SPEEDS.map(stepsPerSecond);
		for (let i = 1; i < rates.length; i++) expect(rates[i]).toBeGreaterThan(rates[i - 1]!);
	});

	it('have their own ids and keys', () => {
		expect(new Set(SPEEDS.map((s) => s.id)).size).toBe(SPEEDS.length);
		expect(new Set(SPEEDS.map((s) => s.key)).size).toBe(SPEEDS.length);
	});

	it('run the engine at full speed whenever the delay is short', () => {
		for (const s of SPEEDS) if (s.ticksPerSecond > 30 || s.passes > 1) expect(s.engineSpeed).toBe(3);
	});

	it('fall back to the default for an unknown id', () => {
		expect(speedById('warp-nine').id).toBe(DEFAULT_SPEED_ID);
		expect(speedById('flat-out').label).toBe('Flat Out');
	});
});
