import { describe, expect, it } from 'vitest';
import { analyzePcm } from './analyze.js';

/** A minute at 120 bpm: a click on every beat, a lower one on each downbeat, and a chord that changes every four bars. */
function clicks(rate = 22050, seconds = 60, bpm = 120) {
	const x = new Float32Array(rate * seconds);
	const beat = (60 / bpm) * rate;
	const chords = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]];
	for (let i = 0; i < x.length; i++) {
		const c = chords[Math.floor(i / (beat * 16)) % 4]!;
		x[i] = 0.1 * c.reduce((s, f) => s + Math.sin((2 * Math.PI * f * i) / rate), 0);
	}
	for (let b = 0; b * beat < x.length; b++) {
		const f = b % 4 === 0 ? 80 : 1200;
		for (let k = 0; k < rate * 0.03 && b * beat + k < x.length; k++) x[Math.round(b * beat + k)]! += 0.8 * Math.exp(-k / (rate * 0.006)) * Math.sin((2 * Math.PI * f * k) / rate);
	}
	return { samples: x, rate };
}

describe('analyzePcm', () => {
	const a = analyzePcm(clicks(), 'clicks');
	it('finds the tempo and a beat every half second, on the clicks', () => {
		expect(a.tempo.bpm).toBeGreaterThan(118);
		expect(a.tempo.bpm).toBeLessThan(122);
		const gaps = a.beats.slice(1).map((t, i) => t - a.beats[i]!);
		expect(Math.abs(gaps[Math.floor(gaps.length / 2)]! - 0.5)).toBeLessThan(0.02);
		const off = a.beats.map((t) => Math.abs(t - Math.round(t * 2) / 2));
		expect(off.filter((d) => d < 0.05).length / off.length).toBeGreaterThan(0.9);
	});
	it('puts the downbeats on the low clicks', () => {
		const onBar = a.downbeats.filter((t) => Math.abs(t / 2 - Math.round(t / 2)) < 0.05).length;
		expect(onBar / a.downbeats.length).toBeGreaterThan(0.8);
	});
	it('makes a jump graph that can go on past the end', () => {
		expect(a.infinite).not.toBeNull();
		expect(a.infinite!.jumps.length).toBeGreaterThan(20);
		expect(a.infinite!.last_jump_back).not.toBeNull();
		expect(a.infinite!.colors.length).toBe(a.infinite!.beats);
	});
});
