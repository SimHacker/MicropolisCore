/**
 * Layer 1: layouts that write layer 0's slices. Ask for eight, the first pointing up, and get
 * eight slices with ids that stay theirs; ask for slices at fixed directions and get each the
 * room halfway to its neighbours; stack rings. Then, where things go inside a slice: a label at
 * a fixed distance, justified by its direction as Don's pie menus have always done.
 */
import { norm, vectorOf, type Slice } from "./shape.js";

export interface RadialSpec {
	count: number;
	/** The direction of the first slice; 0, up, if not given. */
	first?: number;
	/** The slices go round clockwise (true, the default) or counterclockwise. */
	clockwise?: boolean;
	/** Degrees left empty between neighbours. */
	gap?: number;
	inner?: number;
	outer?: number | null;
	ring?: number;
	/** The slices' ids; `${prefix}${i}` for those not given, prefix `s` (or `r${ring}s`). */
	ids?: string[];
	prefix?: string;
}

/** `count` slices of equal size round the centre, the first at `first`. */
export function radial(spec: RadialSpec): Slice[] {
	const { count, first = 0, clockwise = true, gap = 0, inner, outer, ring } = spec;
	if (!(count >= 1)) return [];
	const step = 360 / count;
	const prefix = spec.prefix ?? (ring ? `r${ring}s` : "s");
	return Array.from({ length: count }, (_, i) => {
		const s: Slice = { id: spec.ids?.[i] ?? `${prefix}${i}`, direction: norm(first + (clockwise ? 1 : -1) * i * step), subtend: Math.max(0, step - gap) };
		if (inner !== undefined) s.inner = inner;
		if (outer !== undefined) s.outer = outer;
		if (ring !== undefined) s.ring = ring;
		return s;
	});
}

/**
 * Slices at the directions given, each reaching halfway to the next on either side, as Kando's
 * items with fixed angles do. One direction alone gets the whole circle.
 */
export function byDirections(directions: { id: string; direction: number }[], opts: Omit<RadialSpec, "count" | "first" | "clockwise" | "ids"> = {}): Slice[] {
	const sorted = [...directions].map((d) => ({ ...d, direction: norm(d.direction) })).sort((a, b) => a.direction - b.direction);
	const n = sorted.length;
	const gap = opts.gap ?? 0;
	return sorted.map((d, i) => {
		const prev = sorted[(i + n - 1) % n]!.direction;
		const next = sorted[(i + 1) % n]!.direction;
		const before = n === 1 ? 180 : norm(d.direction - prev) / 2;
		const after = n === 1 ? 180 : norm(next - d.direction) / 2;
		const s: Slice = { id: d.id, direction: norm(d.direction + (after - before) / 2), subtend: Math.max(0, before + after - gap) };
		if (opts.inner !== undefined) s.inner = opts.inner;
		if (opts.outer !== undefined) s.outer = opts.outer;
		if (opts.ring !== undefined) s.ring = opts.ring;
		return s;
	});
}

export interface Placement {
	x: number;
	y: number;
	/** SVG text-anchor. */
	anchor: "start" | "middle" | "end";
	/** SVG dominant-baseline. */
	baseline: "auto" | "middle" | "hanging";
	/** Degrees to rotate about (x, y); 0 unless asked to follow the slice. */
	rotate: number;
	/**
	 * Which part of the slice's group (its label and list) sits level with the point: its top
	 * (the group hangs down), its middle, its bottom (it stands up), or `first`, the middle of its
	 * first line, so the label is level with the point and a list hangs below it.
	 */
	justify: "first" | "top" | "middle" | "bottom";
	/** Which way the group's items follow one another from the label: down or up in rows, or left or right in a row. */
	flow: "down" | "up" | "left" | "right";
}

/**
 * How a slice's group is laid out, as a pie's own `labels` or a default for every pie.
 *
 * `justify: "away"` justifies each group by its compass direction, so it grows away from the
 * centre: north-west and north-east stand on their point (bottom), south-west and south-east hang
 * from it (top), west and east are centred on it, north stands on it centred, south hangs from it
 * centred. `"first"` (the default) keeps every side group's first line level with its point, a
 * list hanging below.
 *
 * `flow: "away"` lays a list out away from the centre: on the left (north-west, west, south-west)
 * leftward in a row, on the right rightward, north upward, south downward; tidy for square icons
 * and short labels. `"rows"` (the default) stacks a list in rows, upward only at the top.
 */
export interface LabelPolicy {
	justify?: "first" | "away";
	flow?: "rows" | "away";
}

/** Within this many degrees of straight up or down, a label is centred over or under its point. */
export const VERTICAL_SLOP = 10;

/**
 * Where a label goes for a slice at `direction`, `radius` from the centre: on the right it starts
 * at its point, on the left it ends there, at the top it sits on it and at the bottom hangs from
 * it, so labels grow away from the centre and never cover it. With `rotate`, it turns to run
 * along the slice, kept right side up. `policy` says how a slice's whole group (label and list)
 * is justified and which way its list runs (LabelPolicy).
 */
export function placeLabel(direction: number, radius: number, rotate = false, policy: LabelPolicy = {}): Placement {
	const a = norm(direction);
	const v = vectorOf(a);
	const nearUp = a <= VERTICAL_SLOP || a >= 360 - VERTICAL_SLOP;
	const nearDown = Math.abs(a - 180) <= VERTICAL_SLOP;
	if (rotate) {
		const right = a < 180;
		return { x: v.x * radius, y: v.y * radius, anchor: right ? "start" : "end", baseline: "middle", rotate: right ? a - 90 : a + 90, justify: "first", flow: "down" };
	}
	const at = { x: v.x * radius, y: v.y * radius, rotate: 0 };
	if (nearUp) return { ...at, anchor: "middle", baseline: "auto", justify: "bottom", flow: "up" };
	if (nearDown) return { ...at, anchor: "middle", baseline: "hanging", justify: "top", flow: "down" };
	const right = a < 180;
	const side = Math.abs(a - 90) <= 22.5 || Math.abs(a - 270) <= 22.5;
	const upper = a < 90 || a > 270;
	const justify = policy.justify === "away" ? (side ? "middle" : upper ? "bottom" : "top") : "first";
	const flow = policy.flow === "away" ? (right ? "right" : "left") : justify === "bottom" ? "up" : "down";
	return { ...at, anchor: right ? "start" : "end", baseline: "middle", justify, flow };
}

/**
 * Pinned and flowing slices, as Kando lays out items with fixed angles: the pinned keep their
 * directions, and `flowing` more slices share the arcs between them, each arc taking a share in
 * proportion to its size and spacing its slices evenly inside it. Every slice then reaches
 * halfway to its neighbours. With nothing pinned, the flowing slices start straight up.
 */
export function flowAround(pinned: { id: string; direction: number }[], flowing: string[], opts: Omit<RadialSpec, "count" | "first" | "clockwise" | "ids"> = {}): Slice[] {
	if (!pinned.length) return radial({ ...opts, count: flowing.length, ids: flowing });
	const pins = [...pinned].map((p) => ({ ...p, direction: norm(p.direction) })).sort((a, b) => a.direction - b.direction);
	const arcs = pins.map((p, i) => {
		const next = pins[(i + 1) % pins.length]!;
		const size = pins.length === 1 ? 360 : norm(next.direction - p.direction) || 360;
		return { from: p.direction, size, count: 0, share: 0 };
	});
	// Largest remainder: each arc's share of the flowing slices by its size.
	const total = arcs.reduce((a, x) => a + x.size, 0);
	for (const a of arcs) {
		a.share = (flowing.length * a.size) / total;
		a.count = Math.floor(a.share);
	}
	let left = flowing.length - arcs.reduce((a, x) => a + x.count, 0);
	for (const a of [...arcs].sort((x, y) => y.share - y.count - (x.share - x.count))) {
		if (left-- <= 0) break;
		a.count++;
	}
	const dirs: { id: string; direction: number; pinned: boolean }[] = pins.map((p) => ({ ...p, pinned: true }));
	let k = 0;
	for (const a of arcs)
		for (let j = 1; j <= a.count; j++) dirs.push({ id: flowing[k++]!, direction: norm(a.from + (a.size * j) / (a.count + 1)), pinned: false });
	dirs.sort((a, b) => a.direction - b.direction);
	const n = dirs.length;
	if (n === 1) return byDirections(dirs, opts);
	// Boundaries between neighbours, unwrapped as angles after each one's direction: halfway,
	// except that a pinned slice reaches equally both ways, as far as its nearer neighbour allows,
	// so its direction stays exactly where it was pinned and the flowing ones take up the rest.
	const gapTo = (i: number) => norm(dirs[(i + 1) % n]!.direction - dirs[i]!.direction) || 360;
	const after = dirs.map((_, i) => gapTo(i) / 2);
	const before = dirs.map((_, i) => gapTo((i + n - 1) % n) / 2);
	dirs.forEach((d, i) => {
		if (!d.pinned) return;
		const half = Math.min(before[i]!, after[i]!);
		before[i] = after[i] = half;
		after[(i + n - 1) % n] = gapTo((i + n - 1) % n) - half;
		before[(i + 1) % n] = gapTo(i) - half;
	});
	const gap = opts.gap ?? 0;
	return dirs.map((d, i) => {
		const start = d.direction - before[i]!;
		const end = d.direction + after[i]!;
		const sl: Slice = { id: d.id, direction: norm((start + end) / 2), subtend: Math.max(0, end - start - gap) };
		if (opts.inner !== undefined) sl.inner = opts.inner;
		if (opts.outer !== undefined) sl.outer = opts.outer;
		if (opts.ring !== undefined) sl.ring = opts.ring;
		return sl;
	});
}

export interface ArcSpec {
	/** The direction the arc is centred on: where its parent item is. */
	around: number;
	/** The ring's band. */
	inner: number;
	outer?: number | null;
	ring?: number;
	/** Each item's width along the ring, in the pie's units (pixels): a label's width, say; one for all, or one each. */
	width: number | number[];
	/** Space between neighbours, in the same units. */
	spacing?: number;
}

/**
 * Items packed tightly along a ring, centred on one direction, as Krystian Samp's radial menus
 * lay a submenu out (his letter to Don, 5 December 2006): choosing a parent draws a bigger circle,
 * and its options sit close to the option that opened them, turned to face it, each taking only
 * the angle its own width needs at that radius. Unlike a pie's slices they don't share the whole
 * circle; the rest of the ring stays empty, for other arcs or for nothing.
 */
export function packArc(ids: string[], spec: ArcSpec): Slice[] {
	const r = spec.inner + (spec.outer != null ? (spec.outer - spec.inner) / 2 : 20);
	const deg = (len: number) => (len / r) * (180 / Math.PI);
	const widths = ids.map((_, i) => (Array.isArray(spec.width) ? (spec.width[i] ?? spec.width[spec.width.length - 1] ?? 0) : spec.width));
	const gap = deg(spec.spacing ?? 0);
	const sizes = widths.map(deg);
	const total = Math.min(360, sizes.reduce((a, x) => a + x, 0) + gap * Math.max(0, ids.length - 1));
	let at = spec.around - total / 2;
	return ids.map((id, i) => {
		const sub = sizes[i]!;
		const s: Slice = { id, direction: norm(at + sub / 2), subtend: sub, inner: spec.inner };
		if (spec.outer !== undefined) s.outer = spec.outer;
		if (spec.ring !== undefined) s.ring = spec.ring;
		at += sub + gap;
		return s;
	});
}

/** A label's box, from the pie's centre, and the direction it moves in as the radius grows. */
export interface LabelBox {
	left: number;
	right: number;
	top: number;
	bottom: number;
	/** The unit vector of its slice's direction. */
	dx: number;
	dy: number;
}

/**
 * The smallest label radius, from `from` up, at which no two labels overlap (with `gap` between
 * them), as NeWS's pie menus pushed their labels out. `boxes` were measured at radius
 * `measured`; a label only slides along its own direction as the radius changes, so each box at
 * radius r is its measured box moved by (r - measured) along it. Gives up at `max`.
 */
export function fitRadius(boxes: LabelBox[], measured: number, from: number, opts: { gap?: number; max?: number; step?: number } = {}): number {
	const gap = opts.gap ?? 4;
	const step = opts.step ?? 2;
	const max = opts.max ?? from + 240;
	const clash = (r: number) => {
		const at = boxes.map((b) => {
			const k = r - measured;
			return { left: b.left + b.dx * k, right: b.right + b.dx * k, top: b.top + b.dy * k, bottom: b.bottom + b.dy * k };
		});
		for (let i = 0; i < at.length; i++)
			for (let j = i + 1; j < at.length; j++) {
				const a = at[i]!, b = at[j]!;
				if (a.left < b.right + gap && b.left < a.right + gap && a.top < b.bottom + gap && b.top < a.bottom + gap) return true;
			}
		return false;
	};
	for (let r = from; r < max; r += step) if (!clash(r)) return r;
	return max;
}
