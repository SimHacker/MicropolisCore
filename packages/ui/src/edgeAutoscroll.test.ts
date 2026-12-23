import { describe, expect, it } from 'vitest';
import { DEFAULT_EDGE_AUTOSCROLL, edgeAutoscrollVelocity } from './edgeAutoscroll';

describe('edge autoscroll', () => {
	it('is still away from the edges', () => {
		expect(edgeAutoscrollVelocity(400, 300, 800, 600)).toEqual({ vx: 0, vy: 0 });
	});
	it('scrolls toward the edge, faster closer to it', () => {
		const near = edgeAutoscrollVelocity(790, 300, 800, 600).vx;
		const nearer = edgeAutoscrollVelocity(799, 300, 800, 600).vx;
		expect(near).toBeGreaterThan(0);
		expect(nearer).toBeGreaterThan(near);
		expect(edgeAutoscrollVelocity(0, 300, 800, 600).vx).toBe(-DEFAULT_EDGE_AUTOSCROLL.maxVelocityPxPerSec);
	});
	it('scrolls both ways in a corner', () => {
		const v = edgeAutoscrollVelocity(2, 598, 800, 600);
		expect(v.vx).toBeLessThan(0);
		expect(v.vy).toBeGreaterThan(0);
	});
	it('eases in at the inside of the band', () => {
		const inner = edgeAutoscrollVelocity(800 - (DEFAULT_EDGE_AUTOSCROLL.edgePx - 1), 300, 800, 600).vx;
		expect(inner).toBeGreaterThan(0);
		expect(inner).toBeLessThan(DEFAULT_EDGE_AUTOSCROLL.maxVelocityPxPerSec / 100);
	});
});
