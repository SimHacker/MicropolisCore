/**
 * Edge autoscroll, time based and ramped: while something is being dragged and the pointer is in
 * a band along a view's edge, the view scrolls, faster the closer the pointer is to the edge.
 * The X11 SimCity scrolled a fixed 16 pixels every 10 ms within 16 pixels of the edge
 * (micropolis-activity/src/sim/w_tk.c, TileAutoScrollProc); this ramps, and is in pixels per second
 * so it is the same at any frame rate.
 *
 * Which way is the caller's: drawing with a tool scrolls toward the edge (more map comes in under
 * the tool); dragging the map itself scrolls the other way, as the X11 version reversed it for its
 * pan mode, so the drag carries on past the edge.
 */

import type { EdgeAutoscrollPolicy } from './input/types';

export type { EdgeAutoscrollPolicy };

/**
 * A 64 pixel band, 1200 pixels a second at the edge, easing in with the square. Speed is in
 * screen pixels, so zoomed out it crosses more map a second.
 */
export const DEFAULT_EDGE_AUTOSCROLL: EdgeAutoscrollPolicy = { edgePx: 64, maxVelocityPxPerSec: 1200, ramp: (t) => t * t };

/** The speed multiplier for a pointer this far from an edge: 0 outside the band, ramp(1) at it. */
function depth(distanceFromEdge: number, policy: EdgeAutoscrollPolicy): number {
	if (distanceFromEdge >= policy.edgePx) return 0;
	return policy.ramp(Math.min(1, Math.max(0, (policy.edgePx - distanceFromEdge) / policy.edgePx)));
}

/**
 * The scroll velocity, in pixels per second, toward the nearest edges, for a pointer at (x, y) in
 * a view `width` by `height` (all in the view's own pixels). Zero when the pointer is outside
 * every band.
 */
export function edgeAutoscrollVelocity(
	x: number,
	y: number,
	width: number,
	height: number,
	policy: EdgeAutoscrollPolicy = DEFAULT_EDGE_AUTOSCROLL,
): { vx: number; vy: number } {
	const vx = (depth(width - x, policy) - depth(x, policy)) * policy.maxVelocityPxPerSec;
	const vy = (depth(height - y, policy) - depth(y, policy)) * policy.maxVelocityPxPerSec;
	return { vx, vy };
}
