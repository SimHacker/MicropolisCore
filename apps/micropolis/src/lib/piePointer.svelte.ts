import { untrack } from 'svelte';
/**
 * While any pie menu is up (the tool pie, a panel's title pie, the overlay pie), the map's own
 * drawn pointer stands aside and one pointer is drawn above everything on the page, the pie
 * included, following the mouse wherever it goes (MicropolisView draws it). Each pie says when it
 * opens and closes; the last place the pointer was is kept, to draw it there at once.
 */
export const piePointer = $state({ open: 0, x: 0, y: 0 });

if (typeof window !== 'undefined') {
	const keep = (e: PointerEvent) => {
		piePointer.x = e.clientX;
		piePointer.y = e.clientY;
	};
	addEventListener('pointermove', keep, { capture: true, passive: true });
	addEventListener('pointerdown', keep, { capture: true, passive: true });
}

/**
 * A pie opened: returns what to call when it closes (an $effect's cleanup). The count is changed
 * untracked, so an effect that opens a pie does not also depend on the count and run again.
 */
export function pieOpen(): () => void {
	untrack(() => piePointer.open++);
	return () => {
		untrack(() => (piePointer.open = Math.max(0, piePointer.open - 1)));
	};
}

/**
 * Whether pies take the browser's pointer lock as they open by a press: the mouse is the pie's
 * until it closes, its motion never stopped by the screen's edge. Off unless the URL says ?lock=1:
 * in Chrome on the Mac a lock taken during the press left pies unhighlighted and silent, and it
 * cannot be tried headless, so it stays an experiment until it is shown to work.
 */
export const pieLock: boolean = typeof location === 'undefined' ? false : new URLSearchParams(location.search).get('lock') === '1';
