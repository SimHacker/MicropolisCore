/** The minimap's overlay, kept across visits and saved with a game (overlays.ts lists them). */
import { overlayById } from './overlays';

const KEY = 'micropolis-map-overlay';

function saved(): string {
	try {
		return overlayById(globalThis.localStorage?.getItem(KEY))?.id ?? '';
	} catch {
		return '';
	}
}

export const mapOverlay = $state<{ id: string }>({ id: saved() });

/** Show an overlay ('' for none), and remember it. */
export function setMapOverlay(id: string): void {
	mapOverlay.id = overlayById(id)?.id ?? '';
	try {
		if (mapOverlay.id) localStorage.setItem(KEY, mapOverlay.id);
		else localStorage.removeItem(KEY);
	} catch {
		/* private mode */
	}
}
