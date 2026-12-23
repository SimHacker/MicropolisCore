<!--
  Map: the whole city, three pixels to a tile, drawn from the small tiles the Tk version's map
  used (tilessm, one 3×3 picture per tile). A rectangle shows what the big map shows; pressing or
  dragging in it moves the big map there. It fills its panel, so dragging the panel's bottom edge
  makes it bigger or smaller; it keeps its shape and its pixels square.
-->
<script lang="ts">
	import './panel.css';
	import { onMount } from 'svelte';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import tilesUrl from '$lib/images/tilessm.png?url';

	const TILE = 3;
	const LOMASK = 0x3ff;
	/** How often the city's picture is redrawn from the engine's map. */
	const REDRAW_MS = 250;

	let canvas = $state<HTMLCanvasElement | null>(null);
	let worldW = $state(120);
	let worldH = $state(100);

	/** Each small tile's 9 pixels, as packed RGBA words: tile i's pixels at 9i..9i+8. */
	let tilePixels: Uint32Array | null = null;
	let tileCount = 0;
	let city: ImageData | null = null;

	async function loadTiles(): Promise<void> {
		const img = new Image();
		img.src = tilesUrl;
		await img.decode();
		const c = document.createElement('canvas');
		c.width = img.width;
		c.height = img.height;
		const g = c.getContext('2d')!;
		g.drawImage(img, 0, 0);
		const src = new Uint32Array(g.getImageData(0, 0, img.width, img.height).data.buffer);
		tileCount = Math.floor(img.height / TILE);
		tilePixels = new Uint32Array(tileCount * TILE * TILE);
		for (let t = 0; t < tileCount; t++)
			for (let py = 0; py < TILE; py++)
				for (let px = 0; px < TILE; px++) tilePixels[t * 9 + py * TILE + px] = src[(t * TILE + py) * img.width + px]!;
	}

	/** Paint the city from the engine's map: its cells run down each column, x × height + y. */
	function paintCity(): void {
		const map = micropolisReactive.memory.mapU16;
		const bounds = micropolisReactive.memory.bounds();
		if (!map || !bounds || !tilePixels || !canvas) return;
		if (bounds.w !== worldW || bounds.h !== worldH) {
			worldW = bounds.w;
			worldH = bounds.h;
		}
		const w = worldW * TILE;
		const h = worldH * TILE;
		if (!city || city.width !== w || city.height !== h) city = new ImageData(w, h);
		const out = new Uint32Array(city.data.buffer);
		for (let x = 0; x < worldW; x++) {
			for (let y = 0; y < worldH; y++) {
				let t = map[x * worldH + y]! & LOMASK;
				if (t >= tileCount) t = 0;
				const from = t * 9;
				const at = y * TILE * w + x * TILE;
				for (let py = 0; py < TILE; py++)
					for (let px = 0; px < TILE; px++) out[at + py * w + px] = tilePixels[from + py * TILE + px]!;
			}
		}
		draw();
	}

	/** The city, then the big map's view over it. */
	function draw(): void {
		if (!canvas || !city) return;
		if (canvas.width !== city.width || canvas.height !== city.height) {
			canvas.width = city.width;
			canvas.height = city.height;
		}
		const g = canvas.getContext('2d')!;
		g.putImageData(city, 0, 0);
		const v = micropolisReactive.mapView;
		if (v.w <= 0) return;
		const x = (v.x - v.w / 2) * TILE;
		const y = (v.y - v.h / 2) * TILE;
		g.lineWidth = 2;
		g.strokeStyle = 'rgba(0, 0, 0, 0.7)';
		g.strokeRect(x + 1, y + 1, v.w * TILE, v.h * TILE);
		g.lineWidth = 1.5;
		g.strokeStyle = '#ffffff';
		g.strokeRect(x, y, v.w * TILE, v.h * TILE);
	}

	// The view rectangle follows the big map as it pans and zooms.
	$effect(() => {
		micropolisReactive.mapView;
		draw();
	});
	// A new or loaded city is painted at once, not at the next redraw.
	$effect(() => {
		micropolisReactive.mapRevision;
		paintCity();
	});

	/**
	 * Shown larger than its pixels, they stay square and sharp; shown smaller, the browser blends
	 * them, as nearest-pixel shrinking would drop rows of tiles and shimmer as traffic moves.
	 */
	let shrunk = $state(false);

	onMount(() => {
		const sizer = new ResizeObserver(() => {
			if (!canvas || !canvas.width) return;
			const r = canvas.getBoundingClientRect();
			shrunk = Math.min(r.width / canvas.width, r.height / canvas.height) < 1;
		});
		if (canvas) sizer.observe(canvas);
		let timer = 0;
		void loadTiles().then(() => {
			paintCity();
			timer = window.setInterval(paintCity, REDRAW_MS);
		});
		return () => {
			clearInterval(timer);
			sizer.disconnect();
		};
	});

	/** The tile under a point, from where the canvas's picture sits in its box (object-fit: contain). */
	function tileAt(e: PointerEvent): [number, number] | null {
		if (!canvas) return null;
		const r = canvas.getBoundingClientRect();
		const scale = Math.min(r.width / canvas.width, r.height / canvas.height);
		if (scale <= 0) return null;
		const left = r.left + (r.width - canvas.width * scale) / 2;
		const top = r.top + (r.height - canvas.height * scale) / 2;
		const x = (e.clientX - left) / scale / TILE;
		const y = (e.clientY - top) / scale / TILE;
		return [Math.max(0, Math.min(worldW, x)), Math.max(0, Math.min(worldH, y))];
	}

	let dragging = false;
	function moveTo(e: PointerEvent): void {
		const t = tileAt(e);
		if (t) micropolisReactive.panMapTo(t[0], t[1]);
	}
	function down(e: PointerEvent): void {
		if (e.button !== 0) return;
		dragging = true;
		canvas?.setPointerCapture(e.pointerId);
		moveTo(e);
	}
	function move(e: PointerEvent): void {
		if (dragging) moveTo(e);
	}
	function up(e: PointerEvent): void {
		dragging = false;
		canvas?.releasePointerCapture(e.pointerId);
	}
</script>

<div data-panel-body="map" class="map" style:aspect-ratio="{worldW} / {worldH}">
	<canvas
		bind:this={canvas}
		class:shrunk
		aria-label="The whole city; press or drag to move the map there"
		onpointerdown={down}
		onpointermove={move}
		onpointerup={up}
		onpointercancel={up}
	></canvas>
</div>

<style>
	.map {
		display: flex;
		min-height: 3rem;
		width: 100%;
	}
	/* Given a height by its panel, it fills that, and the picture keeps its shape inside. */
	:global(.body.sized) > .map {
		aspect-ratio: auto !important;
		height: 100%;
	}
	canvas {
		flex: 1 1 auto;
		min-width: 0;
		min-height: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		image-rendering: pixelated;
		cursor: crosshair;
	}
	canvas.shrunk {
		image-rendering: auto;
		touch-action: none;
	}
</style>
