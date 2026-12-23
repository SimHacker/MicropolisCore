<!--
  Speed: a slider over the notches in speeds.ts, slowest at the left. Each notch sets the engine's
  speed, its passes and the tick rate together. Pause keeps the speed for when the city goes on.
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { SPEEDS, speedById, stepsPerSecond } from '$lib/speeds';

	const current = $derived(speedById(micropolisReactive.speedId));
	const index = $derived(SPEEDS.indexOf(current));

	const choose = (i: number) => {
		const s = SPEEDS[i];
		if (s && s.id !== micropolisReactive.speedId) void commandBus.dispatch(`sim.speed.${s.id}`, { source: 'panel' });
	};
	const togglePause = () => void commandBus.dispatch('sim.toggle-pause', { source: 'panel' });
</script>

<div data-panel-body="speed">
	<section class="group">
		<h3 class="group-title">Speed</h3>
		<label class="indent speed">
			<span class="name">{current.label}</span>
			<span class="rate" title="Simulation steps a second">{Math.round(stepsPerSecond(current))} steps/s</span>
			<kbd title="Its key">{current.key}</kbd>
			<input
				type="range"
				min="0"
				max={SPEEDS.length - 1}
				step="1"
				value={index}
				aria-valuetext={current.label}
				oninput={(e) => choose(Number(e.currentTarget.value))}
			/>
			<span class="notches" aria-hidden="true">
				{#each SPEEDS as s, i (s.id)}<span class:on={i === index} title={s.label}>{s.key}</span>{/each}
			</span>
		</label>
	</section>
	<label class="pause">
		<input type="checkbox" checked={micropolisReactive.simPaused} onchange={togglePause} />
		Pause
		<kbd>0</kbd>
	</label>
</div>

<style>
	/* The name, rate and key on one line; the slider below, the whole width; its keys under it. */
	.speed {
		display: grid;
		grid-template-columns: 1fr auto auto;
		align-items: baseline;
		column-gap: 0.45rem;
	}
	.speed input {
		grid-area: 2 / 1 / 3 / 4;
		width: 100%;
		margin: 0.2rem 0 0;
		accent-color: var(--mp-accent, #3b82f6);
	}
	.notches {
		grid-area: 3 / 1 / 4 / 4;
		display: flex;
		justify-content: space-between;
		padding: 0 0.2rem;
		font-size: 0.62rem;
		opacity: 0.5;
		font-variant-numeric: tabular-nums;
	}
	.notches .on {
		opacity: 1;
		font-weight: 700;
	}
	.pause {
		display: grid;
		grid-template-columns: auto 1fr 1.2rem;
		align-items: start;
		gap: 0.45rem;
		margin-left: 0.5rem;
	}
	.rate {
		opacity: 0.55;
		font-size: 0.7rem;
		font-variant-numeric: tabular-nums;
	}
	kbd {
		font: inherit;
		font-size: 0.68rem;
		text-align: center;
		padding: 0 0.2rem;
		border-radius: 3px;
		border: 1px solid rgba(255, 255, 255, 0.18);
		opacity: 0.7;
	}
</style>
