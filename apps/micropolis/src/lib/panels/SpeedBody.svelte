<!--
  Speed: the speeds from speeds.ts, one choice setting the engine's speed, its passes and the
  tick rate together, and Pause, which keeps the speed for when the city goes on.
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { SPEEDS, stepsPerSecond } from '$lib/speeds';

	const choose = (id: string) => void commandBus.dispatch(`sim.speed.${id}`, { source: 'panel' });
	const togglePause = () => void commandBus.dispatch('sim.toggle-pause', { source: 'panel' });
</script>

<div data-panel-body="speed">
	<section class="group">
		<h3 class="group-title">Speed</h3>
		<div class="indent choices" role="radiogroup" aria-label="Speed">
			{#each SPEEDS as s (s.id)}
				<label class="choice">
					<input type="radio" name="speed" value={s.id} checked={micropolisReactive.speedId === s.id} onchange={() => choose(s.id)} />
					<span class="name">{s.label}</span>
					<span class="rate" title="Simulation steps a second">{Math.round(stepsPerSecond(s))}/s</span>
					<kbd>{s.key}</kbd>
				</label>
			{/each}
		</div>
	</section>
	<label class="pause">
		<input type="checkbox" checked={micropolisReactive.simPaused} onchange={togglePause} />
		Pause
		<kbd>0</kbd>
	</label>
</div>

<style>
	.choices {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}
	.choice,
	.pause {
		display: grid;
		grid-template-columns: auto 1fr auto 1.2rem;
		align-items: center;
		gap: 0.45rem;
	}
	.pause {
		grid-template-columns: auto 1fr 1.2rem;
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
