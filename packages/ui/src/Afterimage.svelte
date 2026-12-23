<!--
  A value with afterimages, like phosphor: every value it leaves behind, and any it skipped over
  (`ghosts`), stays drawn faintly under it and fades out over `linger` milliseconds, each from
  the moment it was left. Fast change smears; slow change stays sharp with a brief fade. After
  the Tcl/Tk SimCity's date display, which overprinted the months passed in dark grey.

  Generic: any text, counter or readout. Skin with --mp-afterimage-ghost (the ghosts' colour,
  default the text's) and --mp-afterimage-ghost-opacity (the newest ghost's opacity).
-->
<script lang="ts">
	import { untrack } from 'svelte';

	interface Props {
		/** What to show now. */
		value: string;
		/** Values skipped over since the last change, oldest first; shown as left at the same moment. */
		ghosts?: readonly string[];
		/** How long a ghost takes to fade out, in milliseconds. */
		linger?: number;
	}

	let { value, ghosts = [], linger = 240 }: Props = $props();

	type Ghost = { text: string; at: number; id: number };
	let trail = $state<Ghost[]>([]);
	let now = $state(0);
	let previous: string | null = null;
	let nextId = 0;

	// When the value changes, what it was, and what it skipped, become ghosts.
	$effect(() => {
		const v = value;
		const skipped = ghosts;
		if (previous !== null && previous !== v) {
			const at = performance.now();
			const left = [previous, ...skipped].filter((t) => t !== v);
			const kept = untrack(() => trail.filter((g) => at - g.at < linger));
			trail = [...kept, ...left.map((text) => ({ text, at, id: nextId++ }))];
		}
		previous = v;
	});

	// While any ghost is fading, count frames.
	$effect(() => {
		if (!trail.length) return;
		let frame = requestAnimationFrame(function tick(t) {
			now = t;
			if (trail.some((g) => t - g.at < linger)) frame = requestAnimationFrame(tick);
			else trail = [];
		});
		return () => cancelAnimationFrame(frame);
	});

	const fade = (g: Ghost) => Math.max(0, 1 - (now - g.at) / linger);
</script>

<span class="afterimage" data-part="afterimage">
	{#each trail as g (g.id)}
		<span class="ghost" aria-hidden="true" style:--fade={fade(g)}>{g.text}</span>
	{/each}
	<span class="now">{value}</span>
</span>

<style>
	.afterimage {
		display: inline-grid;
	}
	.afterimage > span {
		grid-area: 1 / 1;
	}
	.ghost {
		color: var(--mp-afterimage-ghost, currentColor);
		opacity: calc(var(--mp-afterimage-ghost-opacity, 0.35) * var(--fade, 1));
		pointer-events: none;
	}
	.now {
		position: relative;
	}
</style>
