// The front page is the game, full page, as /play/micropolis: the site's own pages come later.
// Built as an empty shell that the browser fills in: the game needs the browser to run.
export const prerender = true;
export const ssr = false;

/** @type {import('./$types').PageLoad} */
export function load() {
	return {
		layoutMode: 'fill'
	};
}
