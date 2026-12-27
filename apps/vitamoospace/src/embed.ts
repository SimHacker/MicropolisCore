/**
 * VitaMoo mounted in another page: the same show as micropolisweb.com/vitamoo/, built as one module
 * (vite.embed.config.ts) and served from the site at /vitamoo/embed/vitamoo.js. A page loads it
 * from there and mounts it in a box of its own, as the Machine Room does:
 *
 *     const { mount } = await import('https://micropolisweb.com/vitamoo/embed/vitamoo.js');
 *     const show = await mount(document.querySelector('#show'));
 *     show.port.commands();   // the port itself, no messages
 *     show.port.onCommand((e) => console.log(e.command, e.args));
 *
 * Mounted, it is part of the page, not a frame from another site, so what a cross-origin frame may
 * not do (the file picker, full screen, the camera) it can. Its data still comes from the site it
 * was loaded from. Framed, the same show answers the same calls by message (vitamoo-port.ts).
 */
import { mount as mountComponent, unmount } from 'svelte';
import VitaMooSpace from '$lib/components/VitaMooSpace.svelte';
import type { VitaMooPort } from '$lib/vitamoo-port';
import { setBase } from './embed/paths';
import './embed/embed.css';

export interface MountedVitaMoo {
	/** The port, as window.vitamooPort is on the show's own page. */
	port: VitaMooPort;
	/** Take the show out of the page. */
	unmount(): void;
}

/** The site this module was loaded from: one folder up from /embed/. */
const SITE = new URL('../', import.meta.url).href;

/** The module's styles, in the host page once. */
function addStyles(): void {
	const href = new URL('./vitamoo.css', import.meta.url).href;
	if (document.querySelector(`link[href="${href}"]`)) return;
	const link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = href;
	document.head.append(link);
}

/** Mount the show in `box`, which should have a size of its own; resolves once its port is up. */
export async function mount(box: HTMLElement, options: { site?: string } = {}): Promise<MountedVitaMoo> {
	setBase(options.site ?? SITE);
	addStyles();
	box.classList.add('vitamoo-mounted');
	const w = globalThis as { vitamooPort?: VitaMooPort };
	delete w.vitamooPort;
	const app = mountComponent(VitaMooSpace, { target: box });
	const port = await new Promise<VitaMooPort>((done, fail) => {
		const begun = Date.now();
		const look = () => {
			if (w.vitamooPort) done(w.vitamooPort);
			else if (Date.now() - begun > 60_000) fail(new Error('VitaMoo did not start'));
			else setTimeout(look, 100);
		};
		look();
	});
	return {
		port,
		unmount: () => {
			void unmount(app);
			box.classList.remove('vitamoo-mounted');
		},
	};
}
