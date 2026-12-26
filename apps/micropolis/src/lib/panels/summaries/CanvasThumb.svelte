<script lang="ts">
	// A folded panel's own picture, small: its canvas, which keeps drawing while the panel is folded,
	// copied into the header twice a second.
	import { onMount } from 'svelte';
	let { panel, selector = 'canvas', width = 44, height = 14 }: { panel: string; selector?: string; width?: number; height?: number } = $props();
	let thumb: HTMLCanvasElement | undefined = $state();
	onMount(() => {
		const copy = () => {
			const src = document.querySelector<HTMLCanvasElement>(`[data-stack-panel="${panel}"] .body ${selector}`);
			const ctx = thumb?.getContext('2d');
			if (!src || !ctx || !src.width || !src.height) return;
			// Fit the whole picture, centered, keeping its shape.
			const s = Math.min(thumb!.width / src.width, thumb!.height / src.height);
			const w = src.width * s, h = src.height * s;
			ctx.clearRect(0, 0, thumb!.width, thumb!.height);
			ctx.imageSmoothingEnabled = true;
			ctx.drawImage(src, (thumb!.width - w) / 2, (thumb!.height - h) / 2, w, h);
		};
		copy();
		const t = setInterval(copy, 500);
		return () => clearInterval(t);
	});
</script>

<canvas class="summary-graphic" bind:this={thumb} width={width * 2} height={height * 2} style:width="{width}px" style:height="{height}px" aria-hidden="true"></canvas>
