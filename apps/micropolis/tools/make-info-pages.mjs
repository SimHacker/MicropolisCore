#!/usr/bin/env node
/**
 * Writes the game's two standalone pages, opened from the tool palette in a tab of their own:
 * static/about.html and static/license.html. The license page is made from the repository's own
 * license files, so it says exactly what they say:
 *
 *   MicropolisGPLLicenseNotice.md   the GPL notice, with Electronic Arts' additional terms
 *   MicropolisPublicNameLicense.md  the license for the name "Micropolis"
 *   gpl-3.0.txt                     the GNU General Public License, version 3
 *   LICENSE-MIT                     the MIT license: the user interface, the web site, @hyperties
 *
 * Run it after changing any of them: node apps/micropolis/tools/make-info-pages.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../../..');
const out = join(here, '../static');
const read = (name) => readFileSync(join(root, name), 'utf8');

const PATREON = 'https://www.patreon.com/DonHopkins';
const SOURCE = 'https://github.com/SimHacker/MicropolisCore';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Inline Markdown: links, bold, bare URLs, and escaped list numbers ("1\."). */
function inline(text) {
	let s = escape(text).replace(/(\d)\\\./g, '$1.');
	s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
	s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	s = s.replace(/(^|[\s(])(https?:\/\/[^\s)<]+[^\s)<.,])/g, '$1<a href="$2">$2</a>');
	return s;
}

/** The little Markdown these files use: front matter, headings and paragraphs. */
function markdown(md, depth = 2) {
	const body = md.replace(/^---\n[\s\S]*?\n---\n/, '');
	return body
		.split(/\n\s*\n/)
		.map((block) => block.trim())
		.filter(Boolean)
		.map((block) => {
			const h = block.match(/^(#+)\s+(.*?)\s*#*$/);
			if (h) {
				const level = Math.min(6, depth + h[1].length - 1);
				return `<h${level}>${inline(h[2])}</h${level}>`;
			}
			return `<p>${inline(block.replace(/\n/g, ' '))}</p>`;
		})
		.join('\n');
}

const ATTRIBUTION =
	'Micropolis is a registered trademark of Micropolis Corporation (Micropolis GmbH) and is licensed here as a courtesy of the owner under the <a href="/license.html#name">Micropolis Public Name License</a>. See <a href="https://www.micropolis.com">micropolis.com</a>.';

const STYLE = `
	:root { color-scheme: dark; }
	* { box-sizing: border-box; }
	body {
		margin: 0;
		background: #12141f;
		color: #dfe4f2;
		font: 16px/1.6 system-ui, -apple-system, 'Segoe UI', sans-serif;
	}
	main { max-width: 44rem; margin: 0 auto; padding: 2.5rem 1.5rem 4rem; }
	h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 0.25rem; color: #fff; }
	h2 { font-size: 1.3rem; margin: 2.5rem 0 0.75rem; color: #fff; border-bottom: 1px solid #2c3048; padding-bottom: 0.3rem; }
	h3 { font-size: 1.05rem; margin: 1.75rem 0 0.5rem; color: #fff; }
	p { margin: 0 0 1rem; }
	a { color: #8ab8ff; }
	a:hover { color: #b8d4ff; }
	.lede { font-size: 1.1rem; color: #b8c4e0; margin-bottom: 1.5rem; }
	nav.links { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; margin: 1.5rem 0; }
	.support {
		display: inline-block;
		margin: 0.5rem 0 1rem;
		padding: 0.55rem 1rem;
		border-radius: 6px;
		border: 1px solid rgba(255, 200, 64, 0.45);
		background: rgba(255, 200, 64, 0.1);
		color: #ffd166;
		font-weight: 700;
		text-decoration: none;
	}
	.support:hover { background: rgba(255, 200, 64, 0.2); color: #ffe9a8; }
	.heart { color: #ff6b8a; }
	.fine { font-size: 0.85rem; color: #98a2c0; }
	pre {
		white-space: pre-wrap;
		font: 0.8rem/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
		color: #c8d0e6;
		background: #0c0e17;
		border: 1px solid #2c3048;
		border-radius: 6px;
		padding: 1rem;
		max-height: 32rem;
		overflow: auto;
	}
	ul.contents { padding-left: 1.2rem; }
	code { font: 0.9em ui-monospace, SFMono-Regular, Menlo, monospace; color: #e8eeff; }
`;

const support = `<a class="support" href="${PATREON}" target="_blank" rel="noopener noreferrer">🙏 Please Support Free Software <span class="heart">♥</span></a>`;

function page(title, body) {
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<link rel="icon" href="/favicon.png" />
<style>${STYLE}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
}

const about = page(
	'About Micropolis',
	`<h1>Micropolis</h1>
<p class="lede">The city simulator SimCity, as free software, in your browser.</p>
<p>Will Wright designed SimCity, and Maxis published it in 1989. Don Hopkins ported it to Unix, first for the NeWS window system and then for X11 with Tcl/Tk, where several people could build one city together. That Unix version was adapted for the One Laptop per Child project, and Electronic Arts released its source code under the GNU General Public License, with the name Micropolis.</p>
<p>This version runs the same simulation, in C++ compiled to WebAssembly, with a new interface: the map is drawn with WebGPU, every tool is in a pie menu, and the panels beside the map show the budget, the city's graphs, its news, and a live view of each disaster as it happens.</p>
<nav class="links">
	<a href="/">Play</a>
	<a href="/pages/play-guide">How to play</a>
	<a href="/manual/index.html">The manual</a>
	<a href="${SOURCE}">Source code</a>
	<a href="/license.html">Licenses</a>
</nav>
<p><strong>Pie menus are free.</strong> Don Hopkins, who developed them, never patented them, and anyone may use them. The ones here are in the MIT-licensed <code>@hyperties/pie</code> package, for any program. See the <a href="/license.html">licenses</a>.</p>
<p>Micropolis is free software, made by people in their own time. If you enjoy it, please support its development.</p>
${support}
<h2>Trademarks</h2>
<p class="fine">${ATTRIBUTION}</p>
<p class="fine">SimCity is a trademark of Electronic Arts. Micropolis is not affiliated with or endorsed by Electronic Arts.</p>
`,
);

const license = page(
	'Micropolis Licenses',
	`<h1>Licenses</h1>
<p class="lede">The terms under which Micropolis, its name and its parts are shared.</p>
<ul class="contents">
	<li><a href="#gpl-notice">The Micropolis GPL notice</a>, with Electronic Arts' additional terms</li>
	<li><a href="#name">The Micropolis Public Name License</a>, for the name</li>
	<li><a href="#gpl">The GNU General Public License, version 3</a></li>
	<li><a href="#mit">The MIT License</a>, for the user interface, the web site and the @hyperties packages</li>
</ul>
<h2>What each part is under</h2>
<p><strong>The simulator</strong>, the C++ engine based on the SimCity source code that Electronic Arts released, is under the <a href="#gpl">GNU General Public License, version 3</a>, with the <a href="#gpl-notice">additional terms</a> Electronic Arts added under its section 7.</p>
<p><strong>Everything else</strong> is under the <a href="#mit">MIT License</a>: the user interface, this web site, and the @hyperties packages (the commands, pie menus, renderers and other parts any program can use).</p>
<p><strong>Pie menus are free.</strong> Don Hopkins, who developed them, never patented them: anyone may use them, in their own programs or with this code (the pie menus here, <code>@hyperties/pie</code>, are MIT).</p>
<p>MIT code can be used with GPL code. A program that includes the simulator, as this game does, is shared as a whole under the GPL; the MIT parts stay MIT on their own.</p>
<p><strong>The name</strong> "Micropolis" is a trademark, used under the <a href="#name">Micropolis Public Name License</a>.</p>
${support}
<p class="fine">${ATTRIBUTION}</p>
<section id="gpl-notice">
${markdown(read('MicropolisGPLLicenseNotice.md'))}
</section>
<section id="name">
${markdown(read('MicropolisPublicNameLicense.md'))}
</section>
<section id="gpl">
<h2>The GNU General Public License, version 3</h2>
<pre>${escape(read('gpl-3.0.txt'))}</pre>
</section>
<section id="mit">
<h2>The MIT License</h2>
<p>For the user interface, this web site and the @hyperties packages: everything but the simulator.</p>
<pre>${escape(read('LICENSE-MIT'))}</pre>
</section>
<p><a href="/about.html">About Micropolis</a> · <a href="/">Play</a></p>
${support}
`,
);

writeFileSync(join(out, 'about.html'), about);
writeFileSync(join(out, 'license.html'), license);
console.log('wrote static/about.html and static/license.html');
