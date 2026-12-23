<!--
  Options: the city's options from the Tcl/Tk version's Options menu, and its game level. Each
  change is a command (options.set, options.level).
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { GAME_LEVELS, OPTIONS } from '$lib/options';
	import { TILE_SETS } from '$lib/tileSets';

	const state = $derived.by(() => {
		void micropolisReactive.optionsRevision;
		void micropolisReactive.gameLevel;
		const m = micropolisReactive.attachedSimulator?.micropolis;
		return {
			on: Object.fromEntries(OPTIONS.map((o) => [o.id, m ? o.get(m) : false])) as Record<string, boolean>,
			level: micropolisReactive.gameLevel,
		};
	});

	async function set(option: string, on: boolean) {
		await commandBus.dispatch('options.set', { source: 'panel', args: { option, on } });
		micropolisReactive.bumpOptions();
	}

	async function level(label: string) {
		await commandBus.dispatch('options.level', { source: 'panel', args: { level: label.toLowerCase() } });
		micropolisReactive.syncFromEngine();
	}
</script>

<div data-panel-body="options">
	<section class="group">
		<h3 class="group-title">Options</h3>
		<div class="indent list">
			{#each OPTIONS as o (o.id)}
				<label class="check" title={o.about}>
					<input type="checkbox" checked={state.on[o.id]} onchange={(e) => set(o.id, e.currentTarget.checked)} />
					<span>{o.label}</span>
				</label>
			{/each}
		</div>
	</section>
	<section class="group">
		<h3 class="group-title">Tile set</h3>
		<div class="indent">
			<select
				aria-label="Tile set"
				value={TILE_SETS[micropolisReactive.tileSet]?.id}
				onchange={(e) => void commandBus.dispatch('tile-set.set', { source: 'panel', args: { set: e.currentTarget.value } })}
			>
				{#each TILE_SETS as t (t.id)}
					<option value={t.id}>{t.label}</option>
				{/each}
			</select>
			<span class="keys"><kbd>-</kbd> <kbd>=</kbd></span>
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Game level</h3>
		<div class="indent levels" role="radiogroup" aria-label="Game level">
			{#each GAME_LEVELS as l (l.value)}
				<label class="check">
					<input type="radio" name="game-level" checked={state.level === l.value} onchange={() => level(l.label)} />
					{l.label}
				</label>
			{/each}
		</div>
	</section>
</div>

<style>
	.list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(7.5rem, 1fr));
		gap: 0.15rem 0.6rem;
	}
	.levels {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 0.9rem;
	}
	select {
		font: inherit;
		color: inherit;
		background: rgba(0, 0, 0, 0.25);
		border: 1px solid var(--mp-panel-border, #4a4a66);
		border-radius: 4px;
		padding: 0.15rem 0.3rem;
	}
	.keys {
		margin-left: 0.4rem;
		opacity: 0.6;
		font-size: 0.7rem;
	}
	kbd {
		font: inherit;
		padding: 0 0.25rem;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 3px;
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.35rem;
	}
</style>
