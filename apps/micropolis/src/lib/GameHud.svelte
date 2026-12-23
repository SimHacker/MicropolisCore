<script lang="ts">
	import { toolPalette } from '$lib/toolPalette.svelte';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { toolState } from '$lib/ToolState.svelte';
	import DateAfterimage from '@hyperties/ui/DateAfterimage.svelte';
	import Afterimage from '@hyperties/ui/Afterimage.svelte';
	import DemandBody from '$lib/panels/DemandBody.svelte';
	import { speedById } from '$lib/speeds';
	import { toggleHelp } from '$lib/help.svelte';

	const funds = $derived(micropolisReactive.totalFunds);
	const dateLabel = $derived(
		`${micropolisReactive.cityMonth}/${micropolisReactive.cityYear} · ${micropolisReactive.cityName || 'Micropolis'}`
	);
	const simLabel = $derived(micropolisReactive.simPaused ? 'Paused' : speedById(micropolisReactive.speedId).label);
	const taxLabel = $derived(`Tax ${micropolisReactive.cityTax}%`);

	// Clicks fall through the HUD to the map, so pointing at it shows the map underneath: the
	// background goes nearly clear, the text stays.
	let hud = $state<HTMLElement | null>(null);
	let helpButton = $state<HTMLElement | null>(null);
	let seeThrough = $state(false);
	const inside = (e: PointerEvent, el: HTMLElement | null) => {
		const r = el?.getBoundingClientRect();
		return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
	};
	$effect(() => {
		// Not while pointing at its ? button, which is there to be clicked.
		const onMove = (e: PointerEvent) => {
			seeThrough = inside(e, hud) && !inside(e, helpButton);
		};
		addEventListener('pointermove', onMove, { passive: true });
		return () => removeEventListener('pointermove', onMove);
	});
</script>

<div class="game-hud" data-shake class:beside-toggle={!toolPalette.shown} class:see-through={seeThrough} aria-live="polite" bind:this={hud}>
	<div class="hud-row hud-row-primary">
		<span class="hud-funds"><Afterimage value={`$${funds.toLocaleString()}`} /></span>
		<span class="hud-date" title={dateLabel}>
			<DateAfterimage month={micropolisReactive.cityMonth} year={micropolisReactive.cityYear} />
			· {micropolisReactive.cityName || 'Micropolis'}
		</span>
	</div>
	<div class="hud-row hud-meta">
		<span class="hud-rci"><DemandBody compact /></span>
		<span class="hud-tax">{taxLabel}</span>
		<span class="hud-speed" class:paused={micropolisReactive.simPaused}>{simLabel}</span>
		<button bind:this={helpButton} type="button" class="hud-help" title="Keys and help (?)" aria-label="Keys and help" onclick={toggleHelp}>?</button>
	</div>
	{#if toolState.lastToolFeedback}
		<div class="hud-feedback">{toolState.lastToolFeedback}</div>
	{/if}
</div>

<style>
	.game-hud {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 20;
		pointer-events: none;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.85rem;
		line-height: 1.35;
		color: #f4f4f0;
		background: rgba(8, 12, 20, 0.82);
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-radius: 6px;
		padding: 0.45rem 0.65rem;
		width: 20.5rem;
		box-sizing: border-box;
		backdrop-filter: blur(4px);
		transition: background-color 0.15s, border-color 0.15s, backdrop-filter 0.15s;
	}

	.game-hud.see-through {
		background: rgba(8, 12, 20, 0.12);
		border-color: rgba(255, 255, 255, 0.08);
		backdrop-filter: none;
		text-shadow:
			0 0 2px #000,
			0 0 3px #000,
			1px 1px 0 #000;
	}

	.hud-row {
		display: grid;
		gap: 0.5rem;
	}

	.hud-row-primary {
		grid-template-columns: 7.25rem 1fr;
		align-items: baseline;
	}

	.hud-meta {
		margin-top: 0.25rem;
		grid-template-columns: 1fr 4.25rem 4.5rem 1.35rem;
		align-items: center;
		font-size: 0.75rem;
		color: #dce4f8;
	}

	/* The HUD lets clicks through to the map, all but its ? button. */
	.hud-help {
		pointer-events: auto;
		justify-self: end;
		width: 1.35rem;
		height: 1.35rem;
		padding: 0;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.35);
		background: rgba(255, 255, 255, 0.08);
		color: inherit;
		font: inherit;
		font-weight: 700;
		line-height: 1;
		cursor: pointer;
	}
	.hud-help:hover {
		background: rgba(255, 255, 255, 0.2);
	}

	.hud-rci {
		display: flex;
		align-items: center;
	}

	.hud-funds,
	.hud-date,
	.hud-tax,
	.hud-speed {
		font-variant-numeric: tabular-nums;
	}

	.hud-date {
		text-align: right;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.hud-tax,
	/* One line always: a longer speed name widens the HUD rather than making it taller. */
	.hud-speed {
		text-align: right;
		white-space: nowrap;
	}

	.hud-feedback {
		margin-top: 0.35rem;
		padding-top: 0.3rem;
		border-top: 1px solid rgba(255, 255, 255, 0.2);
		font-size: 0.78rem;
		font-weight: 600;
		color: #ffc840;
	}

	.hud-funds {
		font-weight: 700;
		color: #9cf59c;
	}

	.paused {
		color: #ffb347;
	}
	/* With the palette closed, its toggle sits in the map's corner: the HUD moves over beside it. */
	.game-hud.beside-toggle {
		left: 2.6rem;
	}
</style>
