<!--
  Disasters: the Tcl/Tk version's Disasters menu as buttons, each a command (disaster.<id>), and
  whether disasters also happen on their own.
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { DISASTERS, OPTION_BY_ID } from '$lib/options';

	const onTheirOwn = $derived.by(() => {
		void micropolisReactive.optionsRevision;
		const m = micropolisReactive.attachedSimulator?.micropolis;
		return m ? OPTION_BY_ID['disasters']!.get(m) : false;
	});

	const make = (id: string) => void commandBus.dispatch(`disaster.${id}`, { source: 'panel' });

	async function setOnTheirOwn(on: boolean) {
		await commandBus.dispatch('options.set', { source: 'panel', args: { option: 'disasters', on } });
		micropolisReactive.bumpOptions();
	}
</script>

<div data-panel-body="disasters">
	<section class="group">
		<h3 class="group-title">Make one happen</h3>
		<div class="indent buttons">
			{#each DISASTERS as d (d.id)}
				<button type="button" onclick={() => make(d.id)}>{d.label}</button>
			{/each}
		</div>
	</section>
	<label class="check">
		<input type="checkbox" checked={onTheirOwn} onchange={(e) => setOnTheirOwn(e.currentTarget.checked)} />
		Disasters also happen on their own
	</label>
</div>

<style>
	.buttons {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(5.2rem, 1fr));
		gap: 0.3rem;
	}
	button {
		padding: 0.3rem 0.2rem;
		border-radius: 4px;
		border: 1px solid var(--mp-panel-border, #5a5a78);
		background: rgba(255, 80, 60, 0.1);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	button:hover {
		background: rgba(255, 80, 60, 0.25);
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.4rem;
		margin-left: 0.5rem;
	}
</style>
