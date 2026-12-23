/**
 * Whether the tool palette is shown, kept across visits. The tool pie holds every tool, so the
 * palette may be closed; the HUD moves over to clear the palette's toggle when it is.
 */
const KEY = 'micropolis-tools-shown';
const WIDTH_KEY = 'micropolis-tools-width';
/** The narrowest and widest the palette can be dragged; null width is its own (its widest row). */
export const PALETTE_MIN = 96;
export const PALETTE_MAX = 360;

function saved(): boolean {
	try {
		return globalThis.localStorage?.getItem(KEY) !== '0';
	} catch {
		return true;
	}
}

function savedWidth(): number | null {
	try {
		const n = Number(globalThis.localStorage?.getItem(WIDTH_KEY));
		return Number.isFinite(n) && n > 0 ? Math.max(PALETTE_MIN, Math.min(PALETTE_MAX, n)) : null;
	} catch {
		return null;
	}
}

export const toolPalette = $state<{ shown: boolean; width: number | null }>({ shown: saved(), width: savedWidth() });

/** Set the palette's width; null gives it back its own. */
export function setToolPaletteWidth(width: number | null): void {
	toolPalette.width = width === null ? null : Math.round(Math.max(PALETTE_MIN, Math.min(PALETTE_MAX, width)));
	try {
		if (toolPalette.width === null) localStorage.removeItem(WIDTH_KEY);
		else localStorage.setItem(WIDTH_KEY, String(toolPalette.width));
	} catch {
		/* private mode */
	}
}

export function toggleToolPalette(): void {
	toolPalette.shown = !toolPalette.shown;
	try {
		if (toolPalette.shown) localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, '0');
	} catch {
		/* private mode */
	}
}
