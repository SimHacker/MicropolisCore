// Built as an empty shell the browser fills in (the game needs the browser), so a static host
// such as GitHub Pages serves it: it has no fallback for pages it was not given.
export const prerender = true;
export const ssr = false;

/** @type {import('./$types').PageLoad} */
export function load() {
	return {
		layoutMode: 'fill'
	};
}
