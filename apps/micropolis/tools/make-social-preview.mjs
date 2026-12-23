#!/usr/bin/env node
/**
 * Makes static/social-preview.jpg, the picture link previews show (Open Graph and Twitter, 2400 by
 * 1260, about 1.91:1): Haight with the monster loose, the map's traffic overlay, the notice
 * panel following the monster, and the tool pie open in the middle with Road pointed at.
 *
 * Replayable: the page runs on a fake clock (Playwright's page.clock), so timers, animation frames
 * and performance.now move only when this script advances them; the page's random numbers
 * (Math.random) and the engine's are seeded; the simulator is stepped a fixed number of ticks
 * through window.micropolisPort; and the panels are laid out from a stored stack. The same build
 * gives the same picture.
 *
 *   npm run build && node tools/make-social-preview.mjs
 *
 * Needs Google Chrome (Playwright drives it) for WebGPU. Starts `vite preview` on PORT (5299)
 * and stops it when done. Options: --seed N (engine seed, default 1), --ticks N (ticks after the
 * monster appears, default 160), --out PATH.
 */
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const app = path.resolve(here, '..');
const arg = (name, fallback) => {
	const i = process.argv.indexOf(`--${name}`);
	return i > 0 ? process.argv[i + 1] : fallback;
};
const SEED = Number(arg('seed', 1));
const TICKS = Number(arg('ticks', 160));
const OUT = path.resolve(arg('out', path.join(app, 'static/social-preview.jpg')));
const PORT = 5299;
const W = 1600, H = 840, SCALE = 1.5;

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: app, stdio: 'ignore' });
const stop = () => server.kill();
process.on('exit', stop);

async function waitForServer() {
	for (let i = 0; i < 100; i++) {
		try {
			if ((await fetch(`http://localhost:${PORT}/`)).ok) return;
		} catch {}
		await new Promise((r) => setTimeout(r, 200));
	}
	throw new Error(`vite preview did not start on ${PORT}`);
}

await waitForServer();
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-webgpu'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
// Time moves only when the script says, from a fixed moment.
await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
// Installed, the clock still runs on its own; paused, it moves only by runFor.
await page.clock.pauseAt(new Date('2026-01-01T00:00:01Z'));
const wait = (ms) => page.clock.runFor(ms);
// With --check, print the simulator's clock and a checksum of the city at each stage.
const check = async (stage) => {
	if (!process.argv.includes('--check')) return;
	const sum = await page.evaluate(() => {
		const port = globalThis.micropolisPort;
		const { files } = port.take();
		const sums = files.map(([name, b]) => {
			let h = 0;
			for (let i = 0; i < b.length; i++) h = (Math.imul(h, 31) + b[i]) | 0;
			return `${name}=${(h >>> 0).toString(16)}`;
		});
		return `tick ${port.ticks()} ${sums.join(' ')}`;
	});
	console.log(stage, sum);
};

await page.addInitScript((seed) => {
	// Seeded Math.random (mulberry32), so the overlay's dither and anything else random repeats.
	let a = seed >>> 0;
	Math.random = () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	localStorage.clear();
	localStorage.setItem('micropolis-map-overlay', 'traffic');
	const open = { map: 175, graph: 140, notice: 205 };
	const order = ['map', 'graph', 'notice', 'city', 'speed', 'demand', 'budget', 'evaluation', 'messages', 'options', 'disasters', 'sound'];
	localStorage.setItem(
		'micropolis-stack',
		JSON.stringify({
			format: 'micropolis-stack', version: 1, name: 'Play', layout: 'tiled', shown: true, width: 330,
			entries: order.map((p) => (open[p] ? { panel: p, open: true, height: open[p] } : { panel: p, open: false })),
		}),
	);
}, SEED);

await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
// Loading the engine is real work (fetches, compiling): poll for it in real time, moving the page's
// clock along so its start-up runs. However long that takes, restart() below starts from scratch.
for (let i = 0; !(await page.evaluate(() => !!globalThis.micropolisPort)); i++) {
	if (i > 300) throw new Error('the page never offered window.micropolisPort');
	await new Promise((r) => setTimeout(r, 100));
	await wait(100);
}
await wait(2000);

// From the same city, the same seed and tick 0: the monster, then a fixed number of ticks.
await page.evaluate((seed) => globalThis.micropolisPort.restart(seed), SEED);
await check('restart');
const made = await page.evaluate(() => globalThis.micropolisPort.commands.dispatch('disaster.monster'));
if (!made?.handled) throw new Error(`no monster: ${JSON.stringify(made)}`);
for (let done = 0; done < TICKS; done += 20) {
	await page.evaluate(() => globalThis.micropolisPort.step(20));
	await wait(30);
}
await check('stepped');
// The map slides to the monster; let it arrive.
await wait(1500);

// The notice panel's view: a click follows the monster.
const notice = page.locator('[data-panel-body="notice"] canvas');
await notice.click();
await wait(1200);
await notice.click();
await wait(800);

// Move the map so the monster sits left of the middle, clear of the pie.
const c = await page.locator('canvas.tileview-canvas').boundingBox();
const mx = c.x + c.width / 2, my = c.y + c.height / 2;
await page.keyboard.down('Shift');
await page.mouse.move(mx, my);
await page.mouse.down();
await page.mouse.move(mx - 330, my + 60, { steps: 10 });
await page.mouse.up();
await page.keyboard.up('Shift');
await wait(400);

// The tool pie in the middle of the window, Road pointed at.
await page.mouse.move(W / 2, H / 2);
await page.mouse.down({ button: 'right' });
await wait(900);
await page.mouse.move(W / 2 + 70, H / 2 + 4, { steps: 5 });
await wait(700);
await check('shot');
await page.screenshot({ path: OUT, type: 'jpeg', quality: 88 });
await page.mouse.up({ button: 'right' });

await browser.close();
stop();
if (errors.length) console.warn(errors.join('\n'));
console.log(`wrote ${path.relative(process.cwd(), OUT)} (${W * SCALE} by ${H * SCALE}, seed ${SEED}, ${TICKS} ticks)`);
process.exit(0);
