/**
 * Micropolis mounted in another page: the same game as micropolisweb.com, built as one module
 * (vite.embed.config.ts) and served from the site at /embed/micropolis.js. A page loads it from
 * there and mounts it in a box of its own:
 *
 *     const { mount } = await import('https://micropolisweb.com/embed/micropolis.js');
 *     const game = await mount(document.querySelector('#city'));
 *     game.port.take();   // the port itself, no messages: snapshots, commands, the clock
 *
 * Its files (the engine, sounds, manual) still come from the site it was loaded from, and it takes
 * only the keys pressed over it or inside it (site.ts). Framed, the same game answers the same
 * calls by message instead (micropolisPort.ts). Design: documentation/designs/micropolis-machine-
 * room/CABINET.md, "Framed and mounted".
 */
import { mount as mountComponent, unmount } from 'svelte';
import MicropolisView from './lib/MicropolisView.svelte';
import { setSite } from './lib/site';
import type { MicropolisPort } from './lib/micropolisPort';

export interface MountedMicropolis {
	/** The port, as window.micropolisPort is on the game's own page. */
	port: MicropolisPort;
	/** Take the game out of the page. */
	unmount(): void;
}

/** The site this module was loaded from: one folder up from /embed/. */
const SITE = new URL('../', import.meta.url).href;

/** The module's styles, in the host page once. */
function addStyles(): void {
	const href = new URL('./micropolis.css', import.meta.url).href;
	if (document.querySelector(`link[href="${href}"]`)) return;
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = href;
	document.head.append(link);
}

/** Mount the game in `box`, which should have a size of its own; resolves once its port is up. */
export async function mount(box: HTMLElement, options: { site?: string } = {}): Promise<MountedMicropolis> {
	setSite(options.site ?? SITE, box);
	addStyles();
	box.classList.add('micropolis-mounted');
	const app = mountComponent(MicropolisView, { target: box });
	const port = await new Promise<MicropolisPort>((done, fail) => {
		const begun = Date.now();
		const look = () => {
			const p = (globalThis as { micropolisPort?: MicropolisPort }).micropolisPort;
			if (p) done(p);
			else if (Date.now() - begun > 60_000) fail(new Error('Micropolis did not start'));
			else setTimeout(look, 100);
		};
		look();
	});
	return {
		port,
		unmount: () => {
			void unmount(app);
			box.classList.remove('micropolis-mounted');
		},
	};
}
