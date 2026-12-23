// Types for PieMenu.svelte (written in JavaScript with JSDoc), for TypeScript consumers.
import type { Component } from 'svelte';
import type { Item, Pie } from './pie.js';

export interface PieMenuProps {
	pie: Pie;
	/** Where it opens, in page coordinates. */
	at: { x: number; y: number };
	/** Opened by a press: tracked until let go. */
	pressed?: boolean;
	pinned?: boolean;
	policy?: Record<string, unknown>;
	radius?: number;
	edge?: number;
	shadow?: Record<string, unknown>;
	lock?: boolean;
	backSlice?: boolean;
	title?: boolean;
	describe?: boolean;
	edgeSlide?: boolean;
	marks?: unknown;
	layout?: Record<string, unknown>;
	colors?: unknown;
	onchoose?: (id: string, item: Item | undefined) => void;
	onread?: (...args: unknown[]) => void;
	oncancel?: () => void;
	/** The item now pointed at changed: its id, and the item, in whichever pie is showing. */
	onhighlight?: (id: string | null, item?: Item) => void;
}

declare const PieMenu: Component<PieMenuProps>;
export default PieMenu;
