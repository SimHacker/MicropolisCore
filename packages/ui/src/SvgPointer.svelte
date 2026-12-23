<!--
  A pixel-art pointer drawn as SVG above everything, following the mouse at window level: where a
  pointer drawn in a renderer's own pass would be hidden, as under a pie menu drawn in the page above
  the canvas. The pointer art is rows of characters, `X` dark, `.` light, anything else clear (the
  WebGPU tile renderer's POINTER_SHAPES are this kind of art); it is drawn a CSS pixel per art pixel
  times `scale`, its hotspot on the mouse.
-->
<script lang="ts">
	interface Props {
		rows: readonly string[];
		hotX?: number;
		hotY?: number;
		/** Where to start, before the mouse moves (page coordinates). */
		at?: { x: number; y: number };
		scale?: number;
		dark?: string;
		light?: string;
	}

	let { rows, hotX = 0, hotY = 0, at = { x: 0, y: 0 }, scale = 1, dark = '#000', light = '#fff' }: Props = $props();

	let x = $state(at.x);
	let y = $state(at.y);

	/** Each row's runs of one colour, as rectangles in art pixels. */
	const runs = $derived.by(() => {
		const out: { x: number; y: number; w: number; dark: boolean }[] = [];
		rows.forEach((row, j) => {
			let i = 0;
			while (i < row.length) {
				const c = row[i];
				if (c !== 'X' && c !== '.') {
					i++;
					continue;
				}
				let k = i;
				while (k < row.length && row[k] === c) k++;
				out.push({ x: i, y: j, w: k - i, dark: c === 'X' });
				i = k;
			}
		});
		return out;
	});
	const width = $derived(Math.max(...rows.map((r) => r.length)));

	function follow(e: PointerEvent): void {
		x = e.clientX;
		y = e.clientY;
	}
</script>

<svelte:window onpointermove={follow} onpointerdown={follow} />

<svg
	class="svg-pointer"
	data-part="pointer"
	aria-hidden="true"
	width={width * scale}
	height={rows.length * scale}
	viewBox="0 0 {width} {rows.length}"
	shape-rendering="crispEdges"
	style:left="{x - hotX * scale}px"
	style:top="{y - hotY * scale}px"
>
	{#each runs as r, i (i)}
		<rect x={r.x} y={r.y} width={r.w} height="1" fill={r.dark ? dark : light} />
	{/each}
</svg>

<style>
	.svg-pointer {
		position: fixed;
		/* Above everything: pies, panels, dialogs. */
		z-index: 2147483647;
		pointer-events: none;
	}
</style>
