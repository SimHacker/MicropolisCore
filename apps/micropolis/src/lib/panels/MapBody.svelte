<!--
  Map: the whole city, three pixels to a tile, drawn from the small tiles the Tk version's map
  used (tilessm, one 3×3 picture per tile). Over it, at screen pixels: an overlay, if one is
  chosen (population, traffic, pollution...; overlays.ts), dithered at random each time it is
  drawn, and a rectangle for what the big map shows. Pressing or dragging moves the big map there.
  It fills its panel, so dragging the panel's bottom edge makes it bigger or smaller; it keeps its
  shape and its tile pixels square.
-->
<script lang="ts">
	import './panel.css';
	import { onMount } from 'svelte';
	import { shakeElement } from '$lib/shake';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { commandBus } from '$lib/commands';
	import tilesUrl from '$lib/images/tilessm.png?url';
	import { MAX_COVER, OVERLAYS, overlayAmounts, overlayById, packColor, type DataMap } from '$lib/overlays';
	import { mapOverlay, setMapOverlay } from '$lib/mapOverlay.svelte';
	import PieMenu from '@hyperties/pie/PieMenu.svelte';
	import { pie, type Item } from '@hyperties/pie';
	import { pieCancelled, pieChosen, pieHighlight } from '$lib/micropolisSound.svelte';
	import { pieLock, pieOpen } from '$lib/piePointer.svelte';

	/**
	 * The same ten choices as the menu beside it, as a pie: None straight down, the overlays round
	 * the rest, clockwise from the top. Both side by side, so the pie can be compared with the list.
	 */
	const overlayPie = pie({ count: 10, first: 0, clockwise: true, label: 'Overlay', note: 'Point to see one on the map,\nlet go to keep it' }, [
		// Each action is overlay:<id>, so no overlay's id is mistaken for a tool's (fire, police) and
		// spoken with that tool's recording.
		...OVERLAYS.slice(0, 5).map((o): Item => ({ label: o.label, about: o.about, action: `overlay:${o.id}` })),
		{ label: 'None', about: 'Just the city', action: 'overlay:' },
		...OVERLAYS.slice(5).map((o): Item => ({ label: o.label, about: o.about, action: `overlay:${o.id}` })),
	]);
	let pieAt = $state<{ x: number; y: number } | null>(null);
	// The pointer is drawn above this pie while it is up (piePointer.svelte.ts).
	$effect(() => {
		if (pieAt) return pieOpen();
	});
	let piePressed = $state(true);

	/**
	 * The overlay before the pie opened. While the pie tracks, the overlay (and the menu beside it)
	 * shows whichever item is pointed at, live; letting go keeps it, cancelling puts this back.
	 */
	let beforePie = '';
	function previewOverlay(item: Item | undefined) {
		pieHighlight(item);
		setMapOverlay(typeof item?.action === 'string' ? item.action.replace(/^overlay:/, '') : beforePie);
	}

	function openOverlayPie(e: PointerEvent) {
		beforePie = mapOverlay.id;
		e.preventDefault();
		// Every move and the release come here, wherever the pointer goes, for the pie.
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
		piePressed = true;
		pieAt = { x: e.clientX, y: e.clientY };
	}
	function keyOverlayPie(e: KeyboardEvent) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		e.preventDefault();
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		beforePie = mapOverlay.id;
		piePressed = false;
		pieAt = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
	}
	function choseOverlay(_id: string, item: Item | undefined) {
		pieAt = null;
		pieChosen();
		if (typeof item?.action === 'string') setMapOverlay(item.action.replace(/^overlay:/, ''));
	}
	function cancelledOverlay() {
		pieAt = null;
		setMapOverlay(beforePie);
		pieCancelled();
	}

	const TILE = 3;
	const LOMASK = 0x3ff;
	/** How often the city's picture is redrawn from the engine's map. */
	const CITY_MS = 250;
	/** How often the overlay's dither is drawn again. */
	const DITHER_MS = 100;

	let box = $state<HTMLDivElement | null>(null);
	let canvas = $state<HTMLCanvasElement | null>(null);
	let over = $state<HTMLCanvasElement | null>(null);
	let worldW = $state(120);
	let worldH = $state(100);
	/** Where the city's picture sits in the box (object-fit: contain), in CSS pixels. */
	let picture = $state({ left: 0, top: 0, width: 0, height: 0 });

	const overlay = $derived(overlayById(mapOverlay.id));

	/** Each small tile's 9 pixels, as packed RGBA words: tile i's pixels at 9i..9i+8. */
	let tilePixels: Uint32Array | null = null;
	let tileCount = 0;
	let city: ImageData | null = null;

	async function loadTiles(): Promise<void> {
		const img = new Image();
		// Asked for with CORS, so a page that mounts the game from another site can still read its pixels.
		img.crossOrigin = 'anonymous';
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
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
			place();
		}
		canvas.getContext('2d')!.putImageData(city, 0, 0);
	}

	/** Lay the screen-pixel canvas exactly over the city's picture. */
	function place(): void {
		if (!box || !canvas || !over || !canvas.width) return;
		const r = box.getBoundingClientRect();
		const scale = Math.min(r.width / canvas.width, r.height / canvas.height);
		const width = canvas.width * scale;
		const height = canvas.height * scale;
		picture = { left: (r.width - width) / 2, top: (r.height - height) / 2, width, height };
		shrunk = scale < 1;
		const dpr = window.devicePixelRatio || 1;
		const bw = Math.max(1, Math.round(width * dpr));
		const bh = Math.max(1, Math.round(height * dpr));
		if (over.width !== bw || over.height !== bh) {
			over.width = bw;
			over.height = bh;
		}
		drawOver();
	}

	let amounts: Float32Array | null = null;
	let cells: DataMap | null = null;
	let dither: ImageData | null = null;
	let seed = 0x9e3779b9;
	/** A fast random number in [0, 1) (xorshift32). */
	function random(): number {
		seed ^= seed << 13;
		seed ^= seed >>> 17;
		seed ^= seed << 5;
		return (seed >>> 0) / 4294967296;
	}

	/** Copy the chosen overlay's amounts out of the engine. */
	function readOverlay(): void {
		const m = micropolisReactive.simulator?.micropolis as unknown as { getDataMap?: (which: number) => DataMap } | undefined;
		if (!overlay || !m?.getDataMap) {
			amounts = null;
			return;
		}
		const map = m.getDataMap(overlay.which);
		if (!map?.data) return;
		cells = { data: [], blockSize: map.blockSize, width: map.width, height: map.height };
		amounts = overlayAmounts(overlay, map);
	}

	/** The overlay, dithered afresh at screen pixels, then the big map's view. */
	function drawOver(): void {
		if (!over || !over.width) return;
		const g = over.getContext('2d')!;
		const W = over.width;
		const H = over.height;
		g.clearRect(0, 0, W, H);
		if (overlay && amounts && cells) {
			if (!dither || dither.width !== W || dither.height !== H) dither = new ImageData(W, H);
			const out = new Uint32Array(dither.data.buffer);
			out.fill(0);
			const pos = packColor(overlay.color);
			const neg = packColor(overlay.negative ?? overlay.color);
			const bs = cells.blockSize;
			const ch = cells.height;
			const tilesPerX = worldW / W;
			const tilesPerY = worldH / H;
			for (let py = 0; py < H; py++) {
				const cy = Math.floor((py + 0.5) * tilesPerY / bs);
				const row = py * W;
				for (let px = 0; px < W; px++) {
					const cx = Math.floor((px + 0.5) * tilesPerX / bs);
					const a = amounts[cx * ch + cy]!;
					if (a === 0) continue;
					if (random() < Math.abs(a) * MAX_COVER) out[row + px] = a > 0 ? pos : neg;
				}
			}
			g.putImageData(dither, 0, 0);
		}
		const v = micropolisReactive.mapView;
		if (v.w <= 0) return;
		const sx = W / worldW;
		const sy = H / worldH;
		const dpr = window.devicePixelRatio || 1;
		const x = (v.x - v.w / 2) * sx;
		const y = (v.y - v.h / 2) * sy;
		g.lineWidth = 2 * dpr;
		g.strokeStyle = 'rgba(0, 0, 0, 0.7)';
		g.strokeRect(x + dpr, y + dpr, v.w * sx, v.h * sy);
		g.lineWidth = 1.5 * dpr;
		g.strokeStyle = '#ffffff';
		g.strokeRect(x, y, v.w * sx, v.h * sy);
	}

	// The view rectangle follows the big map as it pans and zooms.
	$effect(() => {
		micropolisReactive.mapView;
		drawOver();
	});
	// A new or loaded city is painted at once, not at the next redraw.
	$effect(() => {
		micropolisReactive.mapRevision;
		paintCity();
		readOverlay();
	});
	// A new overlay is shown at once.
	$effect(() => {
		void mapOverlay.id;
		readOverlay();
		drawOver();
	});

	/**
	 * Shown larger than its pixels, the tiles stay square and sharp; shown smaller, the browser
	 * blends them, as nearest-pixel shrinking would drop rows of tiles and shimmer as traffic moves.
	 */
	let shrunk = $state(false);

	// An earthquake shakes this view too.
	$effect(() => {
		const q = micropolisReactive.quake;
		if (!q.strength || !box) return;
		return shakeElement(box, q.strength, q.at);
	});

	onMount(() => {
		const sizer = new ResizeObserver(place);
		if (box) sizer.observe(box);
		let cityTimer = 0;
		let ditherTimer = 0;
		void loadTiles().then(() => {
			paintCity();
			readOverlay();
			place();
			cityTimer = window.setInterval(() => {
				paintCity();
				readOverlay();
			}, CITY_MS);
			ditherTimer = window.setInterval(() => {
				if (overlay) drawOver();
			}, DITHER_MS);
		});
		return () => {
			clearInterval(cityTimer);
			clearInterval(ditherTimer);
			sizer.disconnect();
		};
	});

	/** The tile under a point. */
	function tileAt(e: PointerEvent): [number, number] | null {
		if (!box || picture.width <= 0) return null;
		const r = box.getBoundingClientRect();
		const x = ((e.clientX - r.left - picture.left) / picture.width) * worldW;
		const y = ((e.clientY - r.top - picture.top) / picture.height) * worldH;
		return [Math.max(0, Math.min(worldW, x)), Math.max(0, Math.min(worldH, y))];
	}

	/** The wheel or a trackpad over the minimap zooms the big map, as it does over the big map. */
	function wheel(e: WheelEvent): void {
		e.preventDefault();
		const factor = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015));
		const f = Math.max(0.8, Math.min(1.25, factor));
		void commandBus.dispatch(f > 1 ? 'view.zoom-in' : 'view.zoom-out', { source: 'panel', args: { factor: f } });
	}

	let dragging = false;
	function moveTo(e: PointerEvent): void {
		const t = tileAt(e);
		if (t) micropolisReactive.panMapTo(t[0], t[1]);
	}
	function down(e: PointerEvent): void {
		if (e.button !== 0) return;
		dragging = true;
		box?.setPointerCapture(e.pointerId);
		moveTo(e);
	}
	function move(e: PointerEvent): void {
		if (dragging) moveTo(e);
	}
	function up(e: PointerEvent): void {
		dragging = false;
		box?.releasePointerCapture(e.pointerId);
	}
</script>

<div data-panel-body="map" class="map-panel">
	<label class="choose">
		<span>Overlay:</span>
		<button type="button" class="pie-button" title="Choose an overlay from a pie menu" aria-label="Choose an overlay from a pie menu" onpointerdown={openOverlayPie} oncontextmenu={(e) => e.preventDefault()} onkeydown={keyOverlayPie}>🥧</button>
		<select value={mapOverlay.id} onchange={(e) => setMapOverlay(e.currentTarget.value)}>
			<option value="">None</option>
			{#each OVERLAYS as o (o.id)}
				<option value={o.id}>{o.label}</option>
			{/each}
		</select>
		{#if overlay}
			<span class="swatch" style:background={overlay.color} title="More of it, more of these pixels"></span>
			{#if overlay.negative}<span class="swatch" style:background={overlay.negative} title="Falling"></span>{/if}
		{/if}
	</label>
	<div
		class="map"
		bind:this={box}
		style:aspect-ratio="{worldW} / {worldH}"
		role="img"
		aria-label="The whole city; press or drag to move the map there"
		onpointerdown={down}
		onpointermove={move}
		onpointerup={up}
		onpointercancel={up}
		onwheel={wheel}
	>
		<canvas bind:this={canvas} class="city" class:shrunk></canvas>
		<canvas
			bind:this={over}
			class="over"
			style:left="{picture.left}px"
			style:top="{picture.top}px"
			style:width="{picture.width}px"
			style:height="{picture.height}px"
		></canvas>
	</div>
</div>

{#if pieAt}
	<PieMenu pie={overlayPie} at={pieAt} pressed={piePressed} lock={pieLock && piePressed} onchoose={choseOverlay} oncancel={cancelledOverlay} onhighlight={(_id, item) => previewOverlay(item)} />
{/if}

<style>
	.map-panel {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		min-height: 0;
	}
	.map {
		position: relative;
		flex: 1 1 auto;
		min-height: 3rem;
		width: 100%;
		cursor: crosshair;
		touch-action: none;
	}
	/* Given a height by its panel, it fills that, and the picture keeps its shape inside. */
	:global(.body.sized) .map {
		aspect-ratio: auto !important;
	}
	canvas {
		position: absolute;
		display: block;
	}
	.city {
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
		image-rendering: pixelated;
	}
	.city.shrunk {
		image-rendering: auto;
	}
	.over {
		pointer-events: none;
	}
	.choose {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.72rem;
	}
	.choose select {
		flex: 1 1 auto;
		min-width: 0;
		font: inherit;
	}
	/* A pie button: the pie icon, big and bold enough to read at a glance. */
	.pie-button {
		flex: none;
		padding: 0 0.1rem;
		font-size: 1.3rem;
		line-height: 1;
		background: none;
		border: 0;
		cursor: pointer;
		filter: saturate(1.4) drop-shadow(0 0 2px rgba(255, 200, 64, 0.45));
	}
	.pie-button:hover {
		filter: saturate(1.6) drop-shadow(0 0 4px rgba(255, 200, 64, 0.8));
	}
	.swatch {
		width: 0.7rem;
		height: 0.7rem;
		border-radius: 2px;
		flex: none;
	}
</style>
