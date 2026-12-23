<!--
  The R/C/I demand gauge: residential, commercial and industrial demand from -1 to 1, bars up
  from the middle line for growth wanted and down for too much, as the original game drew them.
  `compact` is the small one in the HUD.
-->
<script lang="ts">
	import './panel.css';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';

	let { compact = false }: { compact?: boolean } = $props();

	const demands = $derived.by(() => {
		void micropolisReactive.demandR;
		void micropolisReactive.demandC;
		void micropolisReactive.demandI;
		void micropolisReactive.cityTime;
		const m = micropolisReactive.attachedSimulator?.micropolis;
		const d = (m?.getDemands() as { res: number; com: number; ind: number } | undefined) ?? { res: 0, com: 0, ind: 0 };
		return [
			{ key: 'R', name: 'Residential', value: d.res, colour: '#00e600' },
			{ key: 'C', name: 'Commercial', value: d.com, colour: '#3c5cff' },
			{ key: 'I', name: 'Industrial', value: d.ind, colour: '#ffff00' },
		];
	});
</script>

<div class="demand" class:compact data-panel-body="demand">
	{#each demands as d (d.key)}
		<div class="gauge" role="meter" aria-label="{d.name} demand" aria-valuemin={-100} aria-valuemax={100} aria-valuenow={Math.round(d.value * 100)}>
			<div class="track">
				<div
					class="bar"
					style:background={d.colour}
					style:height="{Math.abs(d.value) * 50}%"
					style:bottom={d.value >= 0 ? '50%' : `${50 - Math.abs(d.value) * 50}%`}
				></div>
				<div class="zero"></div>
			</div>
			<span class="key">{d.key}</span>
		</div>
	{/each}
</div>

<style>
	.demand {
		display: flex;
		flex-direction: row;
		align-items: stretch;
		justify-content: center;
		gap: 1.2rem;
		font-size: 0.8rem;
	}
	.gauge {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.2rem;
		min-height: 0;
	}
	/* 5rem tall on its own; in a resized panel it takes the room there is, down to 1.2rem. */
	.track {
		position: relative;
		width: 1.1rem;
		flex: 1 1 5rem;
		min-height: 1.2rem;
		background: var(--mp-gauge-bg, rgba(255, 255, 255, 0.07));
		border: 1px solid var(--mp-panel-border, #5a5a78);
		border-radius: 2px;
	}
	.bar {
		position: absolute;
		left: 0;
		right: 0;
		border: 1px solid rgba(0, 0, 0, 0.4);
	}
	.zero {
		position: absolute;
		left: -0.2rem;
		right: -0.2rem;
		top: 50%;
		border-top: 1px solid var(--mp-panel-text, #e8eeff);
	}
	.key {
		font-weight: 700;
	}
	.compact {
		gap: 0.45rem;
		font-size: 0.65rem;
	}
	.compact .gauge {
		flex-direction: row;
		gap: 0.15rem;
	}
	.compact .track {
		width: 0.55rem;
		flex: none;
		height: 1.6rem;
		min-height: 0;
	}
</style>
