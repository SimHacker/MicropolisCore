/**
 * Layer 0: a pie's shape, slice by slice, exactly. A slice is a direction, how many degrees it
 * subtends, and the band of distances from the centre it covers; nothing about it depends on
 * what, if anything, is in it, so adding or removing an item never moves another.
 *
 * Angles are degrees, 0 straight up, growing clockwise on the screen (y grows down). Distances
 * are in the pie's own units, pixels when it is drawn at scale 1.
 */

export interface Slice {
	id: string;
	/** The middle of the slice, in degrees: 0 up, 90 right, 180 down, 270 left. */
	direction: number;
	/** Degrees the slice covers, centred on its direction. */
	subtend: number;
	/** Where it starts, from the centre; the centre's radius if not given. */
	inner?: number;
	/** Where it ends; open (to the edge of the screen and beyond) if null or not given. */
	outer?: number | null;
	/** Which ring it is in, 0 the innermost, for layouts and drawing. */
	ring?: number;
	/** False: the slice keeps its place and its shape but can't be chosen. */
	enabled?: boolean;
}

export interface Center {
	/** Inside this distance no slice is chosen. */
	radius: number;
	/** The centre is itself a target, chosen as `CENTER`. */
	target?: boolean;
}

export interface Shape {
	center: Center;
	slices: Slice[];
}

export const CENTER = "center";

/** An angle in [0, 360). */
export const norm = (a: number): number => ((a % 360) + 360) % 360;

/** The direction of a vector on the screen, 0 up, clockwise. */
export const angleOf = (dx: number, dy: number): number => norm((Math.atan2(dx, -dy) * 180) / Math.PI);

/** The unit vector of a direction, on the screen. */
export const vectorOf = (direction: number): { x: number; y: number } => {
	const r = (direction * Math.PI) / 180;
	return { x: Math.sin(r), y: -Math.cos(r) };
};

/** How far apart two directions are, 0 to 180. */
export const apart = (a: number, b: number): number => {
	const d = Math.abs(norm(a) - norm(b));
	return d > 180 ? 360 - d : d;
};

const EPS = 1e-9;

/** The slice covers the direction `angle`. */
export const covers = (s: Slice, angle: number): boolean => s.subtend >= 360 || apart(angle, s.direction) <= s.subtend / 2 + EPS;

export const innerOf = (shape: Shape, s: Slice): number => s.inner ?? shape.center.radius;

/** The slice covers the distance `d`. */
export const reaches = (shape: Shape, s: Slice, d: number): boolean => d >= innerOf(shape, s) && (s.outer == null || d < s.outer);

/**
 * What a point at (dx, dy) from the centre is over: a slice's id, `CENTER` when the centre is a
 * target, or null (the centre, a gap, a disabled slice). Where slices overlap, the one whose
 * direction is nearest wins, then the inner ring.
 */
export function hit(shape: Shape, dx: number, dy: number): string | null {
	const d = Math.hypot(dx, dy);
	if (d < shape.center.radius) return shape.center.target ? CENTER : null;
	const angle = angleOf(dx, dy);
	let best: Slice | null = null;
	for (const s of shape.slices) {
		if (s.enabled === false || !reaches(shape, s, d) || !covers(s, angle)) continue;
		if (!best || apart(angle, s.direction) < apart(angle, best.direction) - EPS || (Math.abs(apart(angle, s.direction) - apart(angle, best.direction)) <= EPS && (s.ring ?? 0) < (best.ring ?? 0))) best = s;
	}
	return best?.id ?? null;
}

/**
 * Where an item is drawn, from the centre, as a rectangle: a label, an icon, one entry of a list
 * in a slice. Targets come first in hit testing, so a label reaching into the next slice is still
 * its own item where it is drawn.
 */
export interface Target {
	id: string;
	x: number;
	y: number;
	w: number;
	h: number;
}

/** The target at (dx, dy), the last drawn (topmost) first, or null. */
export function hitTarget(targets: readonly Target[], dx: number, dy: number): string | null {
	for (let i = targets.length - 1; i >= 0; i--) {
		const t = targets[i]!;
		if (dx >= t.x && dx < t.x + t.w && dy >= t.y && dy < t.y + t.h) return t.id;
	}
	return null;
}

/**
 * The slice a direction alone picks, for selection by the direction of motion: among the slices
 * of `ring` (the innermost ring if not given), the one that covers it, nearest first.
 */
export function hitDirection(shape: Shape, angle: number, ring?: number): string | null {
	const enabled = shape.slices.filter((s) => s.enabled !== false);
	if (!enabled.length) return null;
	const r = ring ?? Math.min(...enabled.map((s) => s.ring ?? 0));
	let best: Slice | null = null;
	for (const s of enabled) {
		if ((s.ring ?? 0) !== r || !covers(s, angle)) continue;
		if (!best || apart(angle, s.direction) < apart(angle, best.direction)) best = s;
	}
	return best?.id ?? null;
}

/**
 * An SVG path of the slice, an annular sector from its inner distance to `outer` (or the slice's
 * own outer), around (0, 0).
 */
export function slicePath(shape: Shape, s: Slice, outer: number): string {
	const r0 = innerOf(shape, s);
	const r1 = s.outer ?? outer;
	const f = (n: number) => +n.toFixed(3);
	if (s.subtend >= 360) {
		const ring = (r: number) => `M ${f(r)} 0 A ${f(r)} ${f(r)} 0 1 1 ${f(-r)} 0 A ${f(r)} ${f(r)} 0 1 1 ${f(r)} 0 Z`;
		return r0 > 0 ? `${ring(r1)} ${ring(r0)}` : ring(r1);
	}
	const a0 = s.direction - s.subtend / 2;
	const a1 = s.direction + s.subtend / 2;
	const p = (a: number, r: number) => {
		const v = vectorOf(a);
		return `${f(v.x * r)} ${f(v.y * r)}`;
	};
	const large = s.subtend > 180 ? 1 : 0;
	const inner = r0 > 0 ? `L ${p(a1, r0)} A ${f(r0)} ${f(r0)} 0 ${large} 0 ${p(a0, r0)}` : "L 0 0";
	return `M ${p(a0, r1)} A ${f(r1)} ${f(r1)} 0 ${large} 1 ${p(a1, r1)} ${inner} Z`;
}
