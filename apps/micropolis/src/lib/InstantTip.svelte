<!-- The one instant tooltip (quickTips.svelte.ts): under the element pointed at, on the screen. -->
<script lang="ts">
	import { tip } from './quickTips.svelte';

	let box = $state<HTMLElement | null>(null);
	let left = $state(0);
	let top = $state(0);
	$effect(() => {
		void tip.text;
		void tip.x;
		void tip.y;
		if (!box || !tip.text) return;
		const r = box.getBoundingClientRect();
		left = Math.max(6, Math.min(innerWidth - r.width - 6, tip.x - r.width / 2));
		// Below the element, or above it if there is no room below.
		top = tip.y + r.height > innerHeight - 6 ? Math.max(6, tip.below - r.height - 6) : tip.y;
	});
</script>

{#if tip.text}
	<div class="instant-tip" role="tooltip" bind:this={box} style:left="{left}px" style:top="{top}px">{tip.text}</div>
{/if}

<style>
	.instant-tip {
		position: fixed;
		z-index: 2147483000;
		max-width: 19rem;
		padding: 0.35rem 0.55rem;
		border-radius: 5px;
		border: 1px solid rgba(255, 255, 255, 0.25);
		background: rgba(8, 12, 20, 0.97);
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
		color: #f4f4f0;
		font: 0.75rem/1.4 system-ui, sans-serif;
		pointer-events: none;
		white-space: pre-line;
	}
</style>
