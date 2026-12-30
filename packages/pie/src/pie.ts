/**
 * Layer 2: what is in the slices. A pie is a shape and a map from slice id to its item; a slice
 * with nothing in it is still there, keeping its direction, so the pie keeps its shape while it
 * is filled in or emptied, by hand or by an editor.
 *
 * An item is a label to choose, a submenu (another pie, or a linear menu), or any widget a
 * renderer knows (`widget: { type: "slider", ... }`). What a renderer doesn't know it shows by
 * its label.
 */
import { byDirections, flowAround, radial, type LabelPolicy, type RadialSpec } from "./layout.js";
import { norm } from "./shape.js";
import type { Center, Shape } from "./shape.js";
import type { ColorProfile } from "./colors.js";

export interface Item {
	label?: string;
	/** A longer description, for a tooltip or a screen reader. */
	about?: string;
	icon?: string;
	/** What choosing it does, for whoever handles the choice: a command name, an event. */
	action?: unknown;
	/** A pie or a linear menu that opens from this item. */
	submenu?: Pie | LinearMenu;
	/**
	 * Shown but not choosable. An item that is disabled must say why (`whyDisabled`), so the person
	 * can tell what stops them and what to do about it; pointing at it shows the reason where its
	 * `about` would be. Read when the menu draws, so a getter keeps it current with no callback:
	 * `{ label: 'Land here', whyDisabled: 'You are already here', get disabled() { return me.on === id } }`,
	 * over $state, follows along while the menu is up.
	 */
	disabled?: boolean;
	/**
	 * Why it is disabled: shown, and spoken, only while it is. A string for a reason that is always
	 * the same; a function for one known only at the moment (called with the item each time it is
	 * shown), or a getter.
	 */
	whyDisabled?: string | ((item: Item) => string);
	/**
	 * A pull-out: choosing it does it once, and pulling on out past its label does it again at
	 * each notch, `step` pixels apart, up to `most` times. `text` is its label at `n` notches. A
	 * flick made before the menu is drawn is one notch, however far it goes. `smooth`, it is a
	 * continuous amount and not a count: from 0 at the centre to 1 at the label's far end, then on
	 * by 1 for each `step`.
	 */
	pull?: { step: number; most?: number; smooth?: boolean; text?: (n: number) => string };
	/**
	 * Tapped, not chosen: each time the button is let go on it (on its label or nearer) this is
	 * called with the time, and the menu stays up for the next tap, as for tapping in a beat. Pulling
	 * on out past its label and letting go there chooses it as usual, which ends the tapping.
	 */
	tap?: (t: number) => void;
	/**
	 * Shows what choosing it would do while it is current: called with how far it is pulled (1 when
	 * it has no `pull`), again as they change, and with null to put everything back when it is
	 * left or the menu is cancelled. Chosen, what it last showed stays, and is not put back.
	 */
	preview?: (n: number | null) => void;
	/**
	 * Shows state rather than doing anything: a value, a status, a graph (a `widget`). Drawn as
	 * plainly as a label, it is not a choice, so letting go on it chooses nothing; with a
	 * `submenu` it opens that, to look deeper. A pie of readouts is a way to peek at a panel
	 * without opening it.
	 */
	readout?: boolean;
	/**
	 * Information, not a choice: a heading, a note, a hint. Drawn as information is drawn (square
	 * corners, grey, a thin rule), like the pie's title and description, so it never looks
	 * selectable; letting go on it chooses nothing, unless it has a `submenu`, which it opens.
	 */
	info?: boolean;
	/**
	 * The label is text to read, wrapped to a column, not one line: a title, a message, a
	 * description. Most at home in the bottom slice, where it hangs down from its point; a pie
	 * can carry a whole card of information this way (Don's Punkemon pie menus, in ActiveX).
	 */
	wrap?: boolean;
	/**
	 * A linear menu drawn inside the slice, past its label: each entry a target of its own, chosen
	 * as `${sliceId}.${index}`. Where overflow goes when a list has more items than slices. A list
	 * with no label is a plain linear menu in the slice: its entries are chosen as in a dropdown,
	 * by pointing at them, and the rest of the slice chooses nothing (see `dropdown`).
	 */
	list?: Item[];
	/**
	 * A checkbox: on or off, drawn ☑ or ☐ before the label. Choosing it is a choice like any
	 * other; the page flips the value and the pie shows it the next time it is drawn.
	 */
	checked?: boolean;
	/**
	 * A radio button in the named group: the one of the group with `checked` is drawn ◉, the rest
	 * ○. Choosing one is a choice; the page sets it and clears the others.
	 */
	radio?: string;
	/** This item's own colours, over its pie's: a colour coded item, paired with the tint of the submenu it opens. */
	colors?: ColorProfile;
	/** How this slice's group is laid out, over the pie's `labels` and the renderer's default. */
	layout?: LabelPolicy;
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
	/**
	 * How far from the centre labels sit, whether they turn to run along their slices, and how
	 * each slice's group is justified and its list laid out (LabelPolicy; the renderer's default
	 * where not given).
	 */
	/**
	 * Where the labels go. `fit` pushes the label radius out, past `radius`, until no two labels
	 * overlap, as NeWS's pie menus could: off by default, for pies whose labels crowd
	 * (`fitRadius` in layout.ts).
	 */
	labels?: { radius: number; rotate?: boolean; fit?: boolean | { gap?: number; max?: number } } & LabelPolicy;
	/** Its shape was stated by hand: as a submenu, keep it and add no way back. */
	keepShape?: boolean;
	/**
	 * Text to read with the pie, drawn below it while no item is current (the current item's own
	 * description takes its place): a message, a description, a whole card of information.
	 */
	note?: string;
	/** This pie's colours, over the renderer's: a tinted submenu, say. */
	colors?: ColorProfile;
	/**
	 * Linear menus, not a pie: only the items' own boxes choose (as in a dropdown), the slices and
	 * the centre choose nothing and are not drawn, the arrow keys step through the items, and the
	 * title, the items and the description are laid out close together. Its slices still place
	 * its lists: one slice down is a pulldown menu; lists in several directions are menus round
	 * the pointer. `dropdown` makes one.
	 */
	linear?: boolean;
}

/** The largest pie the evenizer makes by default: an odd count up to eleven gets an empty slice. */
export const EVENIFY_UP_TO = 12;

export interface PieSpec extends Partial<RadialSpec> {
	center?: Center;
	labels?: Pie["labels"];
	label?: string;
	/**
	 * Round an odd count up to an even one with an empty slice at the end, which chooses nothing
	 * (the evenizer). One item becomes a pie of two, like an on and off switch: the item one way,
	 * a cancel as big as it the other, rather than one item in every direction and cancel only in
	 * the tiny centre, as The Sims' pies did. Three become four, five six, seven eight: opposite
	 * pairs stay opposite. A number is the largest pie it evens up to: past it, a menu is big
	 * enough that an empty slot would be a hole, not a cancel. On by default, up to 12; `false`
	 * keeps the count as given; `'always'` evens any count, for a pie whose items come and go
	 * (the menu of panels).
	 */
	evenify?: boolean | number | "always";
	/** Shown below the pie while nothing in it is pointed at (Pie.note). */
	note?: string;
}

/**
 * A pie with `count` slices (from the spec, or as many as the items) and the items in them in
 * order, the first in the first slice; holes in the list leave slices empty. An odd count is
 * evened with an empty slice unless `evenify` is false.
 */
export function pie(spec: PieSpec, items: (Item | undefined | null)[] = []): Pie {
	const given = spec.count ?? items.length;
	const most = spec.evenify === false ? 0 : spec.evenify === 'always' ? Infinity : spec.evenify === true || spec.evenify === undefined ? EVENIFY_UP_TO : spec.evenify;
	const count = given % 2 === 1 && given + 1 <= most ? given + 1 : given;
	const slices = radial({ ...spec, count });
	const map: Record<string, Item | undefined> = {};
	slices.forEach((s, i) => {
		const it = items[i];
		if (it) map[s.id] = it;
	});
	return { kind: "pie", label: spec.label, shape: { center: spec.center ?? { radius: 12 }, slices }, items: map, labels: spec.labels ?? { radius: 60 }, ...(spec.note ? { note: spec.note } : {}) };
}

/**
 * A pulldown menu: a `linear` pie of two slices, the `items` as a list in the one pointing
 * `toward` (down by default), the other empty. Pointing at an item chooses it, as in any
 * dropdown, and nothing else does. `toward` is a direction in degrees clockwise from up, or a
 * compass name.
 */
export function dropdown(items: Item[], spec: Omit<PieSpec, "count" | "first" | "evenify"> & { toward?: number | "down" | "up" | "left" | "right" } = {}): Pie {
	const { toward = "down", ...rest } = spec;
	const dir = typeof toward === "number" ? toward : { up: 0, right: 90, down: 180, left: 270 }[toward];
	// The list starts just past the centre, close to the pointer, as a dropdown's does.
	const labels = rest.labels ?? { radius: 6 };
	const p = pie({ ...rest, labels, count: 2, first: (dir + 180) % 360, evenify: false }, [undefined, { list: items }]);
	return { ...p, keepShape: true, linear: true };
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
export const COMPASS = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 } as const satisfies Dial;
export type Compass = keyof typeof COMPASS;

/**
 * Blender's order for a pie made from a list (bpy's `UILayout.menu_pie`): opposite pairs first,
 * west and east, south and north, then the diagonals, so the first items get the easiest
 * directions and the later, less important ones the diagonals.
 */
export const BLENDER_ORDER: readonly string[] = ["W", "E", "S", "N", "NW", "NE", "SW", "SE"];

/**
 * Don's fixed compass (Hacker News, 2026): north, east, south, west, then the diagonals, so that
 * adding an item never moves one already there. The diagonals' order is the clock's.
 */
export const FIXED_ORDER: readonly string[] = ["N", "E", "S", "W", "NE", "SE", "SW", "NW"];

/**
 * Don's reading order of 1998, for a menu whose count is fixed: one item north; two, north and
 * south; three, north, west and east; four adds south; from five, eight slices, read like a page:
 * "n;nw;ne;w;e;sw;se;s". It moves items as the count grows, so it suits menus that don't.
 */
export function readingOrder(n: number): string[] {
	if (n <= 1) return ["N"];
	if (n === 2) return ["N", "S"];
	if (n === 3) return ["N", "W", "E"];
	if (n === 4) return ["N", "W", "E", "S"];
	return ["N", "NW", "NE", "W", "E", "SW", "SE", "S"];
}

/** The compass's even subsets, smallest first: a pie of two, four or eight. */
const EVEN_COMPASS: readonly (readonly string[])[] = [["N", "S"], ["W", "E"], ["N", "E", "S", "W"], ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]];

/** Names for slices, each at its direction: the compass's eight, a clock's twelve, any others. */
export type Dial = Readonly<Record<string, number>>;

/** A clock's twelve: "12" straight up, "3" right, "6" down, "9" left. */
export const CLOCK: Dial = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [String(i === 0 ? 12 : i), i * 30]));

/** One way to fill a clock: the quarters first, opposite pairs, then the hours between. */
export const CLOCK_ORDER: readonly string[] = ["12", "6", "9", "3", "10", "11", "1", "2", "4", "5", "7", "8"];

export interface FromListOptions {
	/** The slices' names and directions; COMPASS if not given. */
	dial?: Dial;
	/** The names the items take, in order; BLENDER_ORDER with COMPASS, the dial's own order otherwise. */
	order?: readonly string[];
	/** Where items past the names go, as lists inside these slices, in turn; the dial's slices pointing down and up if not given. */
	overflow?: readonly string[];
	center?: Pie["shape"]["center"];
	labels?: Pie["labels"];
	label?: string;
	/**
	 * On the compass, use the fewest slices that are an even count and hold the items: two
	 * opposite, four, or eight, with any left over empty, rather than eight thin slices for three
	 * items (Don's ActiveX MaxSlices: 3 becomes 4, 5 to 7 become 8). On by default.
	 */
	evenify?: boolean;
}

/** The dial's name nearest a direction. */
export const nearestName = (dial: Dial, direction: number): string => {
	let best = "";
	let d = Infinity;
	for (const [name, dir] of Object.entries(dial)) {
		const a = Math.abs(norm(dir) - norm(direction));
		const apart = a > 180 ? 360 - a : a;
		if (apart < d) {
			d = apart;
			best = name;
		}
	}
	return best;
};

/**
 * A pie from a plain list, on a dial, one way among others to turn a list into a pie: the items
 * take the dial's names in `order`, the slices left over stay empty in their places, and items
 * past the last name go into lists inside the `overflow` slices, so nothing is dropped and
 * nothing moves. The slices' ids are the dial's names, each reaching halfway to its neighbours.
 * With no options, Blender's: the compass, opposite pairs first.
 */
export function fromList(items: Item[], opts: FromListOptions = {}): Pie {
	const dial: Dial = opts.dial ?? COMPASS;
	const order = opts.order ?? (dial === COMPASS ? BLENDER_ORDER : Object.keys(dial));
	const overflow = opts.overflow ?? [nearestName(dial, 180), nearestName(dial, 0)];
	let names = Object.keys(dial);
	if (dial === COMPASS && (opts.evenify ?? true)) {
		const used = order.slice(0, Math.min(items.length, order.length));
		names = [...(EVEN_COMPASS.find((set) => set.length >= used.length && used.every((u) => set.includes(u))) ?? names)];
	}
	const slices = byDirections(names.map((id) => ({ id, direction: dial[id]! })));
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

/** The id of the slice that goes back to the parent menu. */
export const BACK = "back";

/**
 * A submenu opened from its parent in `fromDirection`, with Kando's way back: a slice pinned
 * opposite, so going back is always the same motion, and the submenu's items flowing round the
 * rest of the circle in their order. A submenu whose shape was stated by hand (`keepShape`)
 * is left as it is.
 */
export function withBack(sub: Pie, fromDirection: number, label = "Back"): Pie {
	if (sub.keepShape) return sub;
	const ordered = sub.shape.slices.map((s) => sub.items[s.id]).filter((x): x is Item => !!x);
	const ids = ordered.map((_, i) => `i${i}`);
	const slices = flowAround([{ id: BACK, direction: fromDirection + 180 }], ids);
	const items: Record<string, Item | undefined> = { [BACK]: { label, action: BACK } };
	ordered.forEach((it, i) => (items[ids[i]!] = it));
	return { ...sub, shape: { ...sub.shape, slices }, items };
}

/**
 * A list kept to `max` items a pie by putting what is past the first `max - 1` behind a last
 * item that opens the rest as a submenu, and so on down: seven and "More…", as Simon
 * Schneegans's Trace-Menu makes artificial submenus past eight entries. The list's order is its
 * order of importance, so the first items stay one stroke away. `make` turns each remaining
 * list into its submenu (`fromList` by default). Each submenu holds `max` too; its centre is the
 * way back. With `back`, for menus shown with a back slice (`withBack`), each submenu below the
 * top holds one fewer, leaving room for it, and still no more than `max` slices.
 */
export function withMore(items: Item[], max = 8, label = "More…", make: (rest: Item[]) => Pie = (rest) => fromList(rest), top = true, back = false): Item[] {
	const room = top || !back ? max : max - 1;
	if (items.length <= room) return items;
	const rest = items.slice(room - 1);
	return [...items.slice(0, room - 1), { label, about: rest.map((r) => r.label).filter(Boolean).join(", "), submenu: make(withMore(rest, max, label, make, false, back)) }];
}

const warnedWhy = new Set<string>();

/**
 * Why an item is disabled, for the menu to show: its `whyDisabled`, called if it is a function.
 * Empty if it is not disabled. A disabled item with no reason is a mistake, said once on the
 * console, and shows its `about` instead.
 */
export function whyDisabled(item: Item | null | undefined): string {
	if (!item?.disabled) return "";
	const w = typeof item.whyDisabled === "function" ? item.whyDisabled(item) : item.whyDisabled;
	if (w) return w;
	const name = item.label ?? "(no label)";
	if (!warnedWhy.has(name)) {
		warnedWhy.add(name);
		console.warn(`pie: "${name}" is disabled and does not say why: give it whyDisabled`);
	}
	return "";
}
