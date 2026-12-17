/**
 * Layer 2: what is in the slices. A pie is a shape and a map from slice id to its item; a slice
 * with nothing in it is still there, keeping its direction, so the pie keeps its shape while it
 * is filled in or emptied, by hand or by an editor.
 *
 * An item is a label to choose, a submenu (another pie, or a linear menu), or any widget a
 * renderer knows (`widget: { type: "slider", ... }`). What a renderer doesn't know it shows by
 * its label.
 */
import { radial, type RadialSpec } from "./layout.js";
import { norm } from "./shape.js";
import type { Center, Shape } from "./shape.js";

export interface Item {
	label?: string;
	/** A longer description, for a tooltip or a screen reader. */
	about?: string;
	icon?: string;
	/** What choosing it does, for whoever handles the choice: a command name, an event. */
	action?: unknown;
	/** A pie or a linear menu that opens from this item. */
	submenu?: Pie | LinearMenu;
	disabled?: boolean;
	/**
	 * A linear menu drawn inside the slice, past its label: each entry a target of its own, chosen
	 * as `${sliceId}.${index}`. Where overflow goes when a list has more items than slices.
	 */
	list?: Item[];
	/** Anything else a renderer can draw in a slice: a slider, a bank of sliders, a swatch. */
	widget?: { type: string; [key: string]: unknown };
	[key: string]: unknown;
}

export interface LinearMenu {
	kind: "linear";
	label?: string;
	items: Item[];
}

export interface Pie {
	kind?: "pie";
	label?: string;
	shape: Shape;
	/** By slice id; a slice not here, or undefined, is empty. */
	items: Record<string, Item | undefined>;
	/** How far from the centre labels sit, and whether they turn to run along their slices. */
	labels?: { radius: number; rotate?: boolean };
}

export interface PieSpec extends Partial<RadialSpec> {
	center?: Center;
	labels?: Pie["labels"];
	label?: string;
}

/**
 * A pie with `count` slices (from the spec, or as many as the items) and the items in them in
 * order, the first in the first slice; holes in the list leave slices empty.
 */
export function pie(spec: PieSpec, items: (Item | undefined | null)[] = []): Pie {
	const count = spec.count ?? items.length;
	const slices = radial({ ...spec, count });
	const map: Record<string, Item | undefined> = {};
	slices.forEach((s, i) => {
		const it = items[i];
		if (it) map[s.id] = it;
	});
	return { kind: "pie", label: spec.label, shape: { center: spec.center ?? { radius: 12 }, slices }, items: map, labels: spec.labels ?? { radius: 60 } };
}

/** The slices with something in them, and the empty ones, by id. */
export function slots(p: Pie): { filled: string[]; empty: string[] } {
	const filled: string[] = [];
	const empty: string[] = [];
	for (const s of p.shape.slices) (p.items[s.id] ? filled : empty).push(s.id);
	return { filled, empty };
}

/** The pie with `item` put in slice `id` (or taken out, with undefined); the shape is the same. */
export function put(p: Pie, id: string, item: Item | undefined): Pie {
	if (!p.shape.slices.some((s) => s.id === id)) throw new Error(`no slice ${id}`);
	const items = { ...p.items };
	if (item) items[id] = item;
	else delete items[id];
	return { ...p, items };
}

export const isPie = (m: Pie | LinearMenu | undefined): m is Pie => !!m && m.kind !== "linear";

/** An item by the id a choice gives: a slice's id, or `${sliceId}.${index}` for an entry of its list. */
export function itemOf(p: Pie, id: string): Item | undefined {
	const dot = id.lastIndexOf(".");
	if (dot < 0 || p.items[id]) return p.items[id];
	const parent = p.items[id.slice(0, dot)];
	const i = Number(id.slice(dot + 1));
	return Number.isInteger(i) ? parent?.list?.[i] : undefined;
}

/** The eight compass directions, in degrees, 0 up and clockwise. */
export const COMPASS = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 } as const;
export type Compass = keyof typeof COMPASS;

/**
 * Blender's order for a pie made from a list (bpy's `UILayout.menu_pie`): opposite pairs first,
 * west and east, south and north, then the diagonals, so the first items get the easiest
 * directions and the later, less important ones the diagonals.
 */
export const BLENDER_ORDER: readonly Compass[] = ["W", "E", "S", "N", "NW", "NE", "SW", "SE"];

export interface FromListOptions {
	/** The directions the items take, in order; BLENDER_ORDER if not given. */
	order?: readonly Compass[];
	/** Where items past the directions go, as lists inside these slices, in turn; S then N if not given. */
	overflow?: readonly Compass[];
	center?: Pie["shape"]["center"];
	labels?: Pie["labels"];
	label?: string;
}

/**
 * A pie of the eight compass slices from a plain list, one way among others to turn a list into a
 * pie: the items take the directions of `order`, the slices left over stay empty in their places,
 * and items past the eighth go into lists inside the `overflow` slices, so nothing is dropped and
 * nothing moves. The slices' ids are the compass names.
 */
export function fromList(items: Item[], opts: FromListOptions = {}): Pie {
	const order = opts.order ?? BLENDER_ORDER;
	const overflow = opts.overflow ?? ["S", "N"];
	const names = Object.keys(COMPASS) as Compass[];
	const slices = radial({ count: 8, ids: names });
	const map: Record<string, Item | undefined> = {};
	items.slice(0, order.length).forEach((it, i) => {
		map[order[i]!] = it;
	});
	const rest = items.slice(order.length);
	rest.forEach((it, i) => {
		const at = overflow[i % overflow.length]!;
		const host = map[at];
		map[at] = { ...(host ?? { label: "" }), list: [...(host?.list ?? []), it] };
	});
	return { kind: "pie", label: opts.label, shape: { center: opts.center ?? { radius: 12 }, slices }, items: map, labels: opts.labels ?? { radius: 60 } };
}

/** The compass name nearest a direction. */
export const compassOf = (direction: number): Compass => (Object.keys(COMPASS) as Compass[])[Math.round(norm(direction) / 45) % 8]!;
