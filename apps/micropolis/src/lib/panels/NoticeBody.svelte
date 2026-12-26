<!--
  Notice: one important message at a time, with a live view of where it happened. A notice about
  the monster, a tornado or the traffic helicopter follows it while it is about. < and > step
  through earlier notices; the newest shows as it comes. Pressing the view moves the big map
  there; the wheel zooms the view.
-->
<script lang="ts">
	import './panel.css';
	import { onMount } from 'svelte';
	import { shakeElement } from '$lib/shake';
	import { createMapTileRenderer, type TileRenderer } from '@micropolis/tile-renderer';
	import type { MapViewport } from '@hyperties/render-core';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { STARTED_PLAYING, messageText } from '$lib/engineMessages';
	import tileAtlas from '$lib/images/tilesets/all.png';
	import Sprite from '$lib/sprites/Sprite.svelte';
	import { resolveManifest } from '$lib/sprites/spriteMeasure';
	import { allSpriteInstances } from '$lib/sprites/spriteRegistry.svelte';
	import { syncViewportScreenScale } from '$lib/input/viewportSync';
	import { monthYear } from './format';
	import { followsSprite, notice, SPRITE, takesOver } from './notice.svelte';

	const TILE_PX = 16;
	/**
	 * How close each notice's view starts, in CSS pixels a tile; the wheel changes it until the next
	 * notice. An earthquake shows the whole city (WHOLE_CITY), to watch it shake and burn; a flood
	 * spreads, so it is wide; the monster, a tornado and the helicopter are close in, to see what
	 * they do underneath.
	 */
	const WHOLE_CITY = 0;
	const ZOOM_BY_MESSAGE: Record<number, number> = {
		23: WHOLE_CITY, // Major earthquake reported!!!
		[STARTED_PLAYING]: WHOLE_CITY, // You have started playing (the page's own)
		42: 9, // Flooding reported!!
		20: 18, // Fire reported!
		21: 30, // A Monster has been sighted!!
		22: 30, // Tornado reported!!
		41: 30, // Heavy Traffic reported. (the helicopter)
	};
	const DEFAULT_PIXELS_PER_TILE = 24;

	const current = $derived(notice.current);
	const count = $derived(notice.list.length);
	const index = $derived(notice.index);
	const placed = $derived(current !== null && current.x >= 0 && current.y >= 0);
	const followType = $derived(current ? followsSprite(current) : null);
	const followName = $derived(
		followType === SPRITE.monster ? 'the monster' : followType === SPRITE.tornado ? 'the tornado' : followType === SPRITE.helicopter ? 'the helicopter' : null,
	);

	let box = $state<HTMLDivElement | null>(null);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let renderer: TileRenderer<unknown> | null = null;
	let pixelsPerTile = DEFAULT_PIXELS_PER_TILE;
	/** The whole city in the view: an earthquake's notice. */
	let wholeCity = $state(false);

	// Each notice starts at its own zoom.
	$effect(() => {
		const z = current ? (ZOOM_BY_MESSAGE[current.index] ?? DEFAULT_PIXELS_PER_TILE) : DEFAULT_PIXELS_PER_TILE;
		wholeCity = z === WHOLE_CITY;
		if (!wholeCity) pixelsPerTile = z;
		size();
		draw();
	});
	/** Where the view looks, in tiles, and whether a followed sprite is in sight. */
	let centre = { x: 0, y: 0 };
	let followed = $state(false);
	/**
	 * The view's camera for its sprites: what the sprite layout reads (spriteMeasure), in this
	 * view's CSS pixels: `zoom` × `tileWidth` is CSS pixels per world pixel.
	 */
	let viewport = $state<MapViewport | null>(null);
	const sprites = $derived(viewport ? allSpriteInstances() : []);

	/** The followed sprite's middle, in tiles, if it is about. */
	function followedAt(): [number, number] | null {
		if (followType === null) return null;
		const s = allSpriteInstances().find((i) => i.id.startsWith(`engine-${followType}-`));
		if (!s) return null;
		// The middle of the sprite as drawn: from its hot spot back to its corner, then half its frame.
		const m = resolveManifest(s.packId, s.manifestId);
		const w = m?.frameWidth ?? 0;
		const h = m?.frameHeight ?? 0;
		return [(s.worldX - (s.xHot ?? 0) + w / 2) / TILE_PX, (s.worldY - (s.yHot ?? 0) + h / 2) / TILE_PX];
	}

	function size(): void {
		if (!renderer || !canvas) return;
		const r = canvas.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return;
		const dpr = window.devicePixelRatio || 1;
		if (wholeCity) {
			const eng = micropolisReactive.simulator?.micropolisengine;
			const cols = eng?.WORLD_W ?? 120;
			const rows = eng?.WORLD_H ?? 100;
			pixelsPerTile = Math.min(r.width / cols, r.height / rows);
		}
		const w = Math.round(r.width * dpr);
		const h = Math.round(r.height * dpr);
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		}
		renderer.setScreenSize(r.width, r.height, dpr, false);
		renderer.zoomTo((pixelsPerTile * dpr) / (renderer.atlasTileWidth * 4));
		syncViewportScreenScale(renderer, false);
	}

	function draw(): void {
		const sim = micropolisReactive.simulator;
		if (!renderer || !sim || !placed || !current) return;
		if (!sim.syncMapViews()) return;
		renderer.mapData = sim.mapData!;
		renderer.mopData = sim.mopData!;
		const at = followedAt();
		followed = at !== null;
		const eng = sim.micropolisengine;
		centre = at
			? { x: at[0], y: at[1] }
			: wholeCity && eng
				? { x: eng.WORLD_W / 2, y: eng.WORLD_H / 2 }
				: { x: current.x + 0.5, y: current.y + 0.5 };
		renderer.panTo(centre.x, centre.y);
		renderer.render();
		// A new object each frame, so the sprites lay themselves out again over the moved view.
		const r = canvas!.getBoundingClientRect();
		const perPixel = pixelsPerTile / TILE_PX;
		const cx = centre.x * TILE_PX;
		const cy = centre.y * TILE_PX;
		viewport = {
			zoom: perPixel,
			tileWidth: 1,
			tileHeight: 1,
			worldPixelToScreen: ([x, y]: readonly [number, number] | number[]) => [(x! - cx) * perPixel + r.width / 2, (y! - cy) * perPixel + r.height / 2],
		} as unknown as MapViewport;
	}

	// A new disaster or crash is shown as it comes, even while stepping back through earlier
	// notices or following the monster; other news joins the list without taking over.
	let seen = notice.list.length;
	$effect(() => {
		const list = notice.list;
		if (list.length > seen && list.slice(seen).some(takesOver)) notice.newest();
		else if (list.length > seen && notice.following) notice.hold(seen - 1);
		seen = list.length;
	});

	// An earthquake shakes this view too.
	$effect(() => {
		const q = micropolisReactive.quake;
		if (!q.strength || !box) return;
		return shakeElement(box, q.strength, q.at);
	});

	onMount(() => {
		let frame = 0;
		let last = 0;
		let disposed = false;
		const sizer = new ResizeObserver(() => {
			size();
			draw();
		});
		if (box) sizer.observe(box);
		// The panel may open before the simulator is ready: the renderer is made on the first
		// frame that finds one.
		let making = false;
		async function make(): Promise<void> {
			const sim = micropolisReactive.simulator;
			const eng = sim?.micropolisengine;
			if (!canvas || !sim || !eng || !sim.syncMapViews()) return;
			making = true;
			// The software renderer: a small view needs no device of its own.
			const created = createMapTileRenderer(canvas, { prefer: ['canvas'] });
			if (!created) return;
			await created.renderer.initialize(canvas, created.context, sim.mapData!, sim.mopData!, eng.WORLD_W, eng.WORLD_H, TILE_PX, TILE_PX, [{ url: tileAtlas, tileCount: 960, tilesPerSet: 960, rowsPerSet: 32 }]);
			if (disposed) return;
			renderer = created.renderer;
			size();
		}
		const loop = (t: number) => {
			if (!renderer && !making) void make();
			// About 20 frames a second is plenty for a small view.
			if (renderer && t - last > 50) {
				last = t;
				draw();
			}
			frame = requestAnimationFrame(loop);
		};
		frame = requestAnimationFrame(loop);
		return () => {
			disposed = true;
			cancelAnimationFrame(frame);
			sizer.disconnect();
		};
	});

	function goThere(): void {
		micropolisReactive.panMapTo(centre.x, centre.y, true);
	}
	function zoom(e: WheelEvent): void {
		e.preventDefault();
		wholeCity = false;
		pixelsPerTile = Math.max(2, Math.min(64, pixelsPerTile * (e.deltaY > 0 ? 0.9 : 1.1)));
		size();
		draw();
	}
</script>

<div data-panel-body="notice" class="notice">
	{#if current}
		<div class="head">
			<button type="button" class="step" title="Earlier notice" disabled={index <= 0} onclick={() => notice.previous()}>‹</button>
			<span class="count">{index + 1} of {count}</span>
			<button type="button" class="step" title="Later notice" disabled={index >= count - 1} onclick={() => notice.next()}>›</button>
			<span class="when">{monthYear(current.month, current.year)}</span>
		</div>
		<p class="text">{messageText(current.index)}</p>
	{:else}
		<p class="none">No notices yet. Disasters and other news show here, with a view of the place.</p>
	{/if}
	<div class="view" class:hidden={!placed} bind:this={box}>
		<canvas bind:this={canvas} aria-label="A live view of the place; press to take the map there" onpointerdown={goThere} onwheel={zoom}></canvas>
		{#if viewport}
			<div class="sprites" aria-hidden="true">
				{#each sprites as instance (instance.id)}
					<Sprite {instance} {viewport} />
				{/each}
			</div>
		{/if}
		{#if followName}
			<span class="follow">{followed ? `Following ${followName}` : `${followName[0]!.toUpperCase()}${followName.slice(1)} is gone`}</span>
		{/if}
	</div>
</div>

<style>
	.notice {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		min-height: 0;
	}
	.head {
		display: flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.72rem;
	}
	.step {
		min-width: 1.4rem;
		padding: 0 0.3rem;
		font: inherit;
		font-size: 0.9rem;
		line-height: 1.2;
		color: inherit;
		background: rgba(255, 255, 255, 0.08);
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-radius: 4px;
		cursor: pointer;
	}
	.step:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.count {
		opacity: 0.7;
		font-variant-numeric: tabular-nums;
	}
	.when {
		margin-left: auto;
		opacity: 0.65;
		font-variant-numeric: tabular-nums;
	}
	.text {
		margin: 0;
		color: var(--mp-attention-text, #ffd27a);
		font-weight: 600;
	}
	.view {
		position: relative;
		flex: 1 1 9rem;
		min-height: 4rem;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border-radius: 4px;
		border: 1px solid rgba(255, 255, 255, 0.15);
	}
	:global(.body.sized) .view {
		aspect-ratio: auto;
	}
	.view.hidden {
		display: none;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		image-rendering: pixelated;
		cursor: pointer;
	}
	.sprites {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	.follow {
		position: absolute;
		left: 0.3rem;
		bottom: 0.25rem;
		padding: 0 0.3rem;
		font-size: 0.65rem;
		border-radius: 3px;
		background: rgba(0, 0, 0, 0.55);
		pointer-events: none;
	}
</style>
