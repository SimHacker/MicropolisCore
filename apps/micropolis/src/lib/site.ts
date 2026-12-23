/**
 * Where this site's own files are, and which keys are the game's. On its own page (micropolisweb.com)
 * the files are at `/` and every key in the window is the game's. Mounted in another page (the
 * Machine Room, through embed.ts), the files are on the site the code came from, and the game
 * takes only the keys pressed while the pointer is over it or the focus is inside it, so the
 * host page keeps its own.
 */
let base = '/';
let scope: HTMLElement | null = null;

/** Mounted in another page: the site's address, and the box the game is in. */
export function setSite(siteBase: string, box: HTMLElement | null): void {
	base = siteBase.endsWith('/') ? siteBase : `${siteBase}/`;
	scope = box;
}

/** A site-absolute path ('/sounds/x.mp3') as a URL that works wherever the game is running. */
export const siteUrl = (path: string): string => (base === '/' ? path : base + path.replace(/^\//, ''));

/** Is this key the game's? Always on its own page; mounted, only over it or inside it. */
export function takesKey(event: KeyboardEvent): boolean {
	if (!scope) return true;
	const t = event.target as Node | null;
	return (!!t && scope.contains(t)) || scope.matches(':hover');
}

/** Mounted in another page. */
export const mounted = (): boolean => scope !== null;
