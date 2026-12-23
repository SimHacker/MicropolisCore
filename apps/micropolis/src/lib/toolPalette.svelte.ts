/**
 * Whether the tool palette is shown, kept across visits. The tool pie holds every tool, so the
 * palette may be closed; the HUD moves over to clear the palette's toggle when it is.
 */
const KEY = 'micropolis-tools-shown';

function saved(): boolean {
	try {
		return globalThis.localStorage?.getItem(KEY) !== '0';
	} catch {
		return true;
	}
}

export const toolPalette = $state({ shown: saved() });

export function toggleToolPalette(): void {
	toolPalette.shown = !toolPalette.shown;
	try {
		if (toolPalette.shown) localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, '0');
	} catch {
		/* private mode */
	}
}
