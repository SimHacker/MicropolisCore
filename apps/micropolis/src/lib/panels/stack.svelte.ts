/**
 * A stack, as HyperLook composed its stacks: a named arrangement of panels, saved as data. It says
 * which panels it holds, in what order, which are open, and how its host lays them out. A host
 * shows it (the tiled column on the play page; later the cabinet's outliner and windows); the
 * stack itself knows nothing about how it is drawn, so it can be written, saved, shared and
 * loaded as JSON, and edited by an editor as HyperLook's were.
 */
import { PANEL_IDS, isPanelId, type PanelId } from './panelIds';

export interface StackEntry {
	panel: PanelId;
	open: boolean;
	/** The body's height in CSS pixels, dragged by its bottom edge; absent for its natural height. */
	height?: number;
	/** Folded to its header: the body is hidden but stays, so a panel that plays (the Jukebox) plays on. */
	folded?: boolean;
}

export interface Stack {
	format: 'micropolis-stack';
	version: 1;
	name: string;
	/** How the host lays it out. `tiled`: one column beside the map, panels one above another. */
	layout: 'tiled';
	/** Whether the column is showing at all. */
	shown: boolean;
	/** The column's width in CSS pixels. */
	width: number;
	entries: StackEntry[];
}

const KEY = 'micropolis-stack';
export const MIN_WIDTH = 220;
export const MAX_WIDTH = 640;

/** The play page's stack, as the OLPC version tiled its windows: the gauges and graphs open; speed is in the HUD, so its panel starts closed. */
export function defaultStack(): Stack {
	return {
		format: 'micropolis-stack',
		version: 1,
		name: 'Play',
		layout: 'tiled',
		shown: true,
		width: 300,
		entries: [
			{ panel: 'map', open: true },
			{ panel: 'city', open: false },
			{ panel: 'speed', open: false },
			{ panel: 'demand', open: false },
			{ panel: 'graph', open: true },
			{ panel: 'evaluation', open: false },
			{ panel: 'budget', open: false },
			{ panel: 'notice', open: true },
			{ panel: 'messages', open: true },
			{ panel: 'options', open: false },
			{ panel: 'disasters', open: false },
			{ panel: 'sound', open: false },
			{ panel: 'jukebox', open: false },
			{ panel: 'egg', open: false },
			{ panel: 'about', open: false },
		],
	};
}

/** A stack from JSON, keeping what is valid and filling the rest from the default. */
export function parseStack(json: unknown): Stack {
	const base = defaultStack();
	if (!json || typeof json !== 'object') return base;
	const j = json as Partial<Stack>;
	if (j.format !== 'micropolis-stack') return base;
	const seen = new Set<PanelId>();
	const entries: StackEntry[] = [];
	for (const e of Array.isArray(j.entries) ? j.entries : []) {
		if (!e || !isPanelId(e.panel) || seen.has(e.panel)) continue;
		seen.add(e.panel);
		const height = typeof e.height === 'number' ? clampHeight(e.height) : undefined;
		const kept: StackEntry = { panel: e.panel, open: Boolean(e.open) };
		if (height !== undefined) kept.height = height;
		if (e.folded === true) kept.folded = true;
		entries.push(kept);
	}
	// Panels added since the stack was saved go in, closed, after the panel before them in
	// PANEL_IDS (so Eggs comes after Sound, before About), or at the end.
	PANEL_IDS.forEach((id, i) => {
		if (seen.has(id)) return;
		const before = PANEL_IDS.slice(0, i).reverse().find((earlier) => seen.has(earlier));
		const at = before ? entries.findIndex((e) => e.panel === before) + 1 : entries.length;
		entries.splice(at, 0, { panel: id, open: false });
		seen.add(id);
	});
	return {
		...base,
		name: typeof j.name === 'string' ? j.name : base.name,
		shown: typeof j.shown === 'boolean' ? j.shown : base.shown,
		width: typeof j.width === 'number' ? clampWidth(j.width) : base.width,
		entries,
	};
}

const clampWidth = (w: number) => Math.round(Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, w)));
export const MIN_HEIGHT = 40;
export const MAX_HEIGHT = 2000;
const clampHeight = (h: number) => Math.round(Math.max(MIN_HEIGHT, Math.min(MAX_HEIGHT, h)));

function load(): Stack {
	try {
		const saved = globalThis.localStorage?.getItem(KEY);
		return saved ? parseStack(JSON.parse(saved)) : defaultStack();
	} catch {
		return defaultStack();
	}
}

export const stack = $state<Stack>(load());

/** The panel that just asked to be seen (the budget when the year waits), for the host to show. */
export const attention = $state<{ panel: PanelId | null; at: number }>({ panel: null, at: 0 });

function save(): void {
	try {
		globalThis.localStorage?.setItem(KEY, JSON.stringify(stack));
	} catch {
		/* private mode */
	}
}

function entry(id: PanelId): StackEntry | undefined {
	return stack.entries.find((e) => e.panel === id);
}

export function setOpen(id: PanelId, open: boolean): void {
	const e = entry(id);
	if (!e) return;
	e.open = open;
	save();
}

/** Folds a panel to its header, or unfolds it. */
export function setFolded(id: PanelId, folded: boolean): void {
	const e = entry(id);
	if (!e) return;
	if (folded) e.folded = true;
	else delete e.folded;
	save();
}

export function toggleOpen(id: PanelId): void {
	const e = entry(id);
	if (e) setOpen(id, !e.open);
}

/** The open panel next to this one up (-1) or down (+1) the stack, by index, or -1 for none. */
export function openNeighbour(id: PanelId, by: -1 | 1): number {
	const i = stack.entries.findIndex((e) => e.panel === id);
	if (i < 0) return -1;
	for (let j = i + by; j >= 0 && j < stack.entries.length; j += by) if (stack.entries[j]!.open) return j;
	return -1;
}

/** Move a panel up (-1) or down (+1), past any closed panels, to the next open one's place. */
export function move(id: PanelId, by: -1 | 1): void {
	const i = stack.entries.findIndex((e) => e.panel === id);
	const j = openNeighbour(id, by);
	if (i < 0 || j < 0) return;
	const [e] = stack.entries.splice(i, 1);
	stack.entries.splice(j, 0, e!);
	save();
}

/** Set a panel's body height, or `null` for its natural height. */
export function setHeight(id: PanelId, height: number | null): void {
	const e = entry(id);
	if (!e) return;
	if (height === null) delete e.height;
	else e.height = clampHeight(height);
	save();
}

/** Move a panel to the top or the bottom of the stack. */
export function moveTo(id: PanelId, end: 'top' | 'bottom'): void {
	const i = stack.entries.findIndex((e) => e.panel === id);
	if (i < 0) return;
	const [e] = stack.entries.splice(i, 1);
	if (end === 'top') stack.entries.unshift(e!);
	else stack.entries.push(e!);
	save();
}

export function setShown(shown: boolean): void {
	stack.shown = shown;
	save();
}

export function setWidth(width: number): void {
	stack.width = clampWidth(width);
	save();
}

/** Open a panel, show the column, and ask the host to bring the panel into view. */
export function reveal(id: PanelId): void {
	stack.shown = true;
	setOpen(id, true);
	attention.panel = id;
	attention.at = Date.now();
}

/** The column's scroll position, read and set by the host that shows it (TiledStack). */
let scroller: { get(): number; set(top: number): void } | null = null;
export function registerScroller(s: { get(): number; set(top: number): void } | null): void {
	scroller = s;
}

/**
 * A peek: click to bring a panel into view, click again to put things back as they were. The
 * second click undoes exactly what the first did, no more: it closes the column if the first
 * opened it, closes the panel if the first opened it, and otherwise scrolls back. If the stack
 * changed in between (a panel opened, moved, sized, the column scrolled), the peek is forgotten
 * and the click is a new one. `key` says who peeked (a HUD field), so each field toggles its own.
 */
let lastPeek: { key: string; shown: boolean; opened: PanelId[]; scroll: number; after: string } | null = null;
const stackNow = () => JSON.stringify({ shown: stack.shown, entries: stack.entries });

export function peek(key: string, ids: PanelId[]): void {
	if (lastPeek && lastPeek.key === key && lastPeek.after === stackNow()) {
		const p = lastPeek;
		lastPeek = null;
		if (!p.shown) setShown(false);
		else if (p.opened.length) for (const id of p.opened) setOpen(id, false);
		else scroller?.set(p.scroll);
		return;
	}
	const shown = stack.shown;
	const scroll = scroller?.get() ?? 0;
	const opened = ids.filter((id) => !stack.entries.find((e) => e.panel === id)?.open);
	for (const id of ids) reveal(id);
	lastPeek = { key, shown, opened, scroll, after: stackNow() };
}

/** Forget a peek: the stack was changed some other way (a scroll, a drag). */
export function forgetPeek(): void {
	lastPeek = null;
}

/** The stack as JSON, to save or share. */
export const exportStack = (): string => JSON.stringify(stack, null, 2);

/** Replace the stack with one from JSON. */
export function importStack(json: string): void {
	const next = parseStack(JSON.parse(json));
	Object.assign(stack, next);
	save();
}

export function resetStack(): void {
	Object.assign(stack, defaultStack());
	save();
}
