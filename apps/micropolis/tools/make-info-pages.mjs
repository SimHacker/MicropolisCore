#!/usr/bin/env node
/**
 * Writes the game's standalone pages, in one look, opened from the game in a tab of their own:
 *
 *   static/about.html     about Micropolis
 *   static/guide.html     how to play, from website/pages/play-guide/README.md
 *   static/license.html   the licenses, from the repository's own license files (below)
 *   static/manual/*.html  the Micropolis manual (documentation/manual), each page with Print page
 *                         and Print all; static/manual/all.html is the whole manual in one page
 *
 * The license page says exactly what these say:
 *
 *   MicropolisGPLLicenseNotice.md   the GPL notice, with Electronic Arts' additional terms
 *   MicropolisPublicNameLicense.md  the license for the name "Micropolis"
 *   gpl-3.0.txt                     the GNU General Public License, version 3
 *   LICENSE-MIT                     the MIT license: the user interface, the web site, @hyperties
 *
 * Run it after changing any of them: node apps/micropolis/tools/make-info-pages.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../../..');
const out = join(here, '../static');
const read = (name) => readFileSync(join(root, name), 'utf8');

const PATREON = 'https://www.patreon.com/DonHopkins';
const SITE = 'https://micropolisweb.com';
/** What a shared link to any of these pages says under the picture. */
const DESCRIPTION = 'SimCity, as free software, in your browser. Build with pie menus, watch the monster rampage, and follow every disaster live.';
const SOURCE = 'https://github.com/SimHacker/MicropolisCore';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Inline Markdown: links, bold, bare URLs, and escaped list numbers ("1\."). */
function inline(text) {
	const codes = [];
	let s = escape(text)
		.replace(/(\d)\\\./g, '$1.')
		.replace(/`([^`]+)`/g, (_m, c) => `\u0000${codes.push(c) - 1}\u0000`);
	s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
	s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	s = s.replace(/(^|[\s(])(https?:\/\/[^\s)<]+[^\s)<.,])/g, '$1<a href="$2">$2</a>');
	return s.replace(/\u0000(\d+)\u0000/g, (_m, i) => `<code>${codes[Number(i)]}</code>`);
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

/**
 * Markdown as the play guide uses it: headings, paragraphs, lists nested by indent (with
 * paragraphs inside items), and tables.
 */
function guideMarkdown(md) {
	const lines = md.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
	const indentOf = (l) => l.match(/^ */)[0].length;
	const isItem = (l) => /^\s*- /.test(l);
	const html = [];
	let i = 0;

	function list(indent) {
		const items = [];
		while (i < lines.length && isItem(lines[i]) && indentOf(lines[i]) === indent) {
			// An item's paragraphs and lists, in the order they come.
			const pieces = [];
			let text = [lines[i].replace(/^\s*- /, '')];
			const flush = () => {
				if (text.length) pieces.push({ text: inline(text.join(' ')) });
				text = [];
			};
			i++;
			for (;;) {
				const l = lines[i];
				if (l === undefined) break;
				if (l.trim() === '') {
					const next = lines[i + 1];
					if (next !== undefined && indentOf(next) > indent && !isItem(next) && next.trim()) {
						flush();
						i++;
						continue;
					}
					break;
				}
				if (isItem(l) && indentOf(l) > indent) {
					flush();
					pieces.push({ list: list(indentOf(l)) });
					continue;
				}
				if (isItem(l) || indentOf(l) <= indent) break;
				text.push(l.trim());
				i++;
			}
			flush();
			const several = pieces.filter((p) => p.text).length > 1;
			items.push(`<li>${pieces.map((p) => p.list ?? (several ? `<p>${p.text}</p>` : p.text)).join('')}</li>`);
		}
		return `<ul>${items.join('')}</ul>`;
	}

	while (i < lines.length) {
		const l = lines[i];
		if (!l.trim()) {
			i++;
			continue;
		}
		const h = l.match(/^(#+)\s+(.*)$/);
		if (h) {
			const level = Math.min(6, h[1].length);
			const text = h[2].trim();
			const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
			html.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
			i++;
			continue;
		}
		if (isItem(l)) {
			html.push(list(indentOf(l)));
			continue;
		}
		if (l.startsWith('|')) {
			const rows = [];
			while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
			const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
			const [head, , ...body] = rows;
			html.push(`<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
			continue;
		}
		const para = [];
		while (i < lines.length && lines[i].trim() && !isItem(lines[i]) && !lines[i].startsWith('|') && !/^#+\s/.test(lines[i])) para.push(lines[i++].trim());
		html.push(`<p>${inline(para.join(' '))}</p>`);
	}
	return html.join('\n');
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
	main { max-width: 48rem; margin: 0 auto; padding: 2.5rem 1.5rem 4rem; }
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
	ul { padding-left: 1.3rem; margin: 0 0 1rem; }
	li { margin: 0.25rem 0; }
	li > p { margin: 0.4rem 0; }
	table { border-collapse: collapse; margin: 0 0 1.25rem; width: 100%; }
	th, td { text-align: left; padding: 0.35rem 0.6rem; border-bottom: 1px solid #2c3048; vertical-align: top; }
	th { color: #fff; }
	hr { border: 0; border-top: 1px solid #2c3048; margin: 2rem 0; }
	dt { font-weight: 700; color: #fff; margin-top: 0.75rem; }
	dd { margin: 0 0 0.5rem 1.25rem; }
	.bar {
		display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem;
		padding: 0.6rem 0; margin-bottom: 1.5rem; border-bottom: 1px solid #2c3048;
	}
	.bar .spacer { flex: 1; }
	.bar .prints { display: flex; gap: 0.4rem; margin-left: auto; white-space: nowrap; }
	.bar .pages { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; }
	.bar .pages a { text-decoration: none; }
	.bar .pages a:hover { text-decoration: underline; }
	.bar .pages a[aria-current] { color: #fff; font-weight: 700; }
	.play {
		display: inline-block;
		padding: 0.5rem 1.1rem;
		border-radius: 8px;
		background: #2f6fe0;
		border: 1px solid #5b92ff;
		color: #fff;
		font-weight: 800;
		font-size: 1.05rem;
		text-decoration: none;
		box-shadow: 0 2px 10px rgba(47, 111, 224, 0.35);
	}
	.play:hover { background: #3b7cf0; color: #fff; }
	.foot { display: flex; justify-content: center; margin: 3rem 0 1rem; }
	.pager { display: flex; justify-content: space-between; gap: 1rem; margin: 3rem 0 0; padding-top: 1rem; border-top: 1px solid #2c3048; }
	.bar button {
		font: inherit; font-size: 0.85rem; color: #dfe4f2; cursor: pointer;
		background: #1c2030; border: 1px solid #3a3f5c; border-radius: 5px; padding: 0.25rem 0.7rem;
	}
	.bar button:hover { background: #262b40; color: #fff; }
	.chapter + .chapter { break-before: page; }
	@page { margin: 1.8cm 1.6cm; }
	@media print {
		:root { color-scheme: light; }
		body { background: #fff; color: #000; font-size: 11pt; }
		main { max-width: none; padding: 0; }
		h1, h2, h3, th, dt, code { color: #000; }
		a { color: #000; text-decoration: none; }
		.bar, .support, .noprint, .play, .foot, .pager { display: none !important; }
		pre { max-height: none; background: none; border: 1px solid #999; color: #000; }
		h2 { border-color: #999; }
	}
	code { font: 0.9em ui-monospace, SFMono-Regular, Menlo, monospace; color: #e8eeff; }
`;

const support = `<a class="support" href="${PATREON}" target="_blank" rel="noopener noreferrer">🙏 Please Support Free Software <span class="heart">♥</span></a>`;

/** Every page's links, the current one marked. */
const PAGES = [
	['/guide.html', 'How to play'],
	['/manual/index.html', 'Manual'],
	['/manual/credits.html', 'Credits'],
	['/about.html', 'About'],
	['/license.html', 'License'],
];
const PLAY = `<a class="play" href="/">▶ Play Micropolis</a>`;

/**
 * The bar at the top of every page: a big Play button, the pages, and what this page can print.
 * None of it is printed.
 */
function topBar(here, buttons = '') {
	const links = PAGES.map(([href, label]) => (href === here ? `<a href="${href}" aria-current="page">${label}</a>` : `<a href="${href}">${label}</a>`)).join('');
	return `<div class="bar">${PLAY}<nav class="pages">${links}</nav>${buttons ? `<span class="prints">${buttons}</span>` : ''}</div>`;
}

/** The foot of every page: Play again, and support. Not printed. */
const footer = `<div class="foot">${PLAY}</div>`;

function page(title, body, script = '') {
	return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title}</title>
<meta name="description" content="${DESCRIPTION}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Micropolis" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${DESCRIPTION}" />
<meta property="og:image" content="${SITE}/social-preview.jpg" />
<meta property="og:image:width" content="2400" />
<meta property="og:image:height" content="1260" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="${SITE}/social-preview.jpg" />
<link rel="icon" href="/favicon.png" />
<style>${STYLE}</style>
</head>
<body>
<main>
${body}
</main>
${script}
</body>
</html>
`;
}

const about = page(
	'About Micropolis',
	`${topBar('/about.html')}
<h1>Micropolis</h1>
<p class="lede">The city simulator SimCity, as free software, in your browser.</p>
<p>Will Wright designed SimCity, and Maxis published it in 1989. Don Hopkins ported it to Unix, first for the NeWS window system and then for X11 with Tcl/Tk, where several people could build one city together. That Unix version was adapted for the One Laptop per Child project, and Electronic Arts released its source code under the GNU General Public License, with the name Micropolis.</p>
<p>This version runs the same simulation, in C++ compiled to WebAssembly, with a new interface: the map is drawn with WebGPU, every tool is in a pie menu, and the panels beside the map show the budget, the city's graphs, its news, and a live view of each disaster as it happens.</p>
<p>${PLAY}</p>
<p>Read <a href="/guide.html">how to play</a>, the <a href="/manual/index.html">manual</a> and its <a href="/manual/credits.html">credits</a>, the <a href="/license.html">licenses</a>, or the <a href="${SOURCE}">source code</a>.</p>
<p><strong>Pie menus are free.</strong> Don Hopkins, who developed them, never patented them, and anyone may use them. The ones here are in the MIT-licensed <code>@hyperties/pie</code> package, for any program. See the <a href="/license.html">licenses</a>.</p>
<p>Micropolis is free software, made by people in their own time. If you enjoy it, please support its development.</p>
${support}
<h2>Trademarks</h2>
<p class="fine">${ATTRIBUTION}</p>
<p class="fine">SimCity is a trademark of Electronic Arts. Micropolis is not affiliated with or endorsed by Electronic Arts.</p>
${footer}
`,
);

const license = page(
	'Micropolis Licenses',
	`${topBar('/license.html', '<button type="button" onclick="print()">Print</button>')}
<h1>Licenses</h1>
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
${support}
${footer}
`,
);

// The guide: its links to the old site's pages go to these pages instead.
const guideSource = read('apps/micropolis/website/pages/play-guide/README.md')
	.replace(/\]\(\/pages\/about\)/g, '](/about.html)')
	.replace(/\]\(\/pages\/play-guide\)/g, '](/guide.html)')
	.replace(/\]\(\/play\/micropolis\)/g, '](/)');
const guide = page(
	'Playing Micropolis',
	`${topBar('/guide.html', '<button type="button" onclick="print()">Print</button>')}
<h1>Playing Micropolis</h1>
${guideMarkdown(guideSource)}
${support}
<p class="fine">${ATTRIBUTION}</p>
${footer}
`,
);

// The manual: each page in this look, with its own text unchanged, and the whole of it in one.
const MANUAL = [
	['intro', 'Introduction'],
	['tutorial', 'Tutorial'],
	['reference', 'User Reference'],
	['inside', 'Inside The Simulator'],
	['history', 'History Of Cities And City Planning'],
	['bibliography', 'Bibliography'],
	['credits', 'Credits'],
];
const manualDir = join(root, 'documentation/manual');
const bodyOf = (name) => {
	const html = readFileSync(join(manualDir, `${name}.html`), 'utf8');
	const m = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
	return (m ? m[1] : html).trim();
};
const PRINTS = `<button type="button" onclick="print()">Print page</button><button type="button" onclick="open('/manual/all.html?print', '_blank')">Print all</button>`;
/** The previous and next chapters, and the contents, at the foot of a chapter. */
function pager(name) {
	const order = MANUAL.map(([n]) => n);
	const i = order.indexOf(name);
	const prev = i > 0 ? MANUAL[i - 1] : null;
	const next = i >= 0 && i < order.length - 1 ? MANUAL[i + 1] : name === 'index' ? MANUAL[0] : null;
	const link = (c, arrow) => (c ? `<a href="/manual/${c[0]}.html">${arrow === '‹' ? `‹ ${c[1]}` : `${c[1]} ›`}</a>` : '<span></span>');
	return `<nav class="pager">${link(prev, '‹')}${name === 'index' ? '' : '<a href="/manual/index.html">Contents</a>'}${link(next, '›')}</nav>`;
}
mkdirSync(join(out, 'manual'), { recursive: true });
for (const name of ['index', ...MANUAL.map(([n]) => n)]) {
	const title = name === 'index' ? 'Micropolis Manual' : `${MANUAL.find(([n]) => n === name)[1]}: Micropolis Manual`;
	const here = name === 'credits' ? '/manual/credits.html' : '/manual/index.html';
	writeFileSync(join(out, 'manual', `${name}.html`), page(title, `${topBar(here, PRINTS)}\n${bodyOf(name)}\n${pager(name)}\n${name === 'index' ? support : ''}${footer}`));
}
// Each page ends with the same license notice, after a rule: in the whole manual it comes once,
// at the end.
const NOTICE = /<hr>\s*<p>\s*<h2>Micropolis, Unix Version\.<\/h2>[\s\S]*$/i;
const withoutNotice = (html) => html.replace(NOTICE, '').trim();
const notice = (bodyOf('index').match(NOTICE) ?? [''])[0].replace(/^<hr>/i, '');

// All of it, each chapter on new pages when printed, its links between chapters now within it.
const all = MANUAL.map(([name]) =>
	`<section class="chapter" id="${name}">\n${withoutNotice(bodyOf(name)).replace(/href="(\w+)\.html(#[^"]*)?"/g, (_m, n, frag) => (MANUAL.some(([m]) => m === n) ? `href="${frag ?? `#${n}`}"` : `href="/manual/${n}.html${frag ?? ''}"`))}\n</section>`,
).join('\n');
writeFileSync(
	join(out, 'manual', 'all.html'),
	page(
		'The Micropolis Manual',
		`${topBar('/manual/index.html', '<button type="button" onclick="print()">Print all</button>')}\n<h1>The Micropolis Manual</h1>\n${all}\n<section class="chapter" id="license">${notice}</section>\n${footer}`,
		// Opened by Print all: the print dialog comes up once it has loaded.
		`<script>if (location.search.includes('print')) addEventListener('load', () => setTimeout(print, 300));</script>`,
	),
);

writeFileSync(join(out, 'guide.html'), guide);
writeFileSync(join(out, 'about.html'), about);
writeFileSync(join(out, 'license.html'), license);
console.log('wrote static/about.html, guide.html, license.html and manual/');
