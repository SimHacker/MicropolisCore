<!--
  Options: the city's options from the Tcl/Tk version's Options menu, and its game level. Each
  change is a command (options.set, options.level).
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { GAME_LEVELS, OPTIONS } from '$lib/options';
	import { TILE_SETS, saveTileSet } from '$lib/tileSets';
	import { resetInterface, resetOptions } from '$lib/settingsReset';
	import { RENDERER_LABELS, RENDERER_PARAMS, rendererInfo, type RendererName } from '$lib/rendererInfo.svelte';

	/** This page's address with `?renderer=` set to `name`, or taken away for the best available. */
	function rendererUrl(name: RendererName | null): string {
		const url = new URL(location.href);
		if (name) url.searchParams.set('renderer', RENDERER_PARAMS[name]);
		else url.searchParams.delete('renderer');
		return url.toString();
	}

	/** The city's options to their starting values, and the tile set to Classic. */
	function onResetOptions() {
		const s = micropolisReactive.attachedSimulator;
		if (!s?.micropolis) return;
		resetOptions(s.micropolis);
		s.setTileSet(0);
		saveTileSet(0);
		micropolisReactive.bumpOptions();
	}

	/** Everything this browser keeps for you, cleared, after asking; saved games are kept. */
	function onResetInterface() {
		if (confirm('Reset the interface? The panels, the tool palette, the overlay, sound and the voice go back to how a new player finds them. Your saved games are kept.')) resetInterface();
	}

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

	<section class="group">
		<h3 class="group-title">Map drawing</h3>
		<div class="indent">
			<p class="renderer-now">
				{#if rendererInfo.backend}
					Drawn with {RENDERER_LABELS[rendererInfo.backend]}{rendererInfo.forced ? ', as the address asks' : ', the best this browser offers'}.
				{:else}
					Not drawn yet.
				{/if}
			</p>
			<p class="renderer-try">Try another in a new tab; this city stays here.</p>
			<div class="renderer-links">
				<a href={rendererUrl(null)} target="_blank" rel="noopener" title="WebGPU, else WebGL 2, else Canvas 2D">Best</a>
				{#each Object.keys(RENDERER_LABELS) as RendererName[] as name (name)}
					<a href={rendererUrl(name)} target="_blank" rel="noopener" title={`?renderer=${RENDERER_PARAMS[name]}: ${RENDERER_LABELS[name]} only, no fallback`}>{RENDERER_LABELS[name]}</a>
				{/each}
			</div>
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Start fresh</h3>
		<div class="indent resets">
			<button type="button" onclick={onResetOptions} title="The options above to their starting values, and the tile set to Classic; the level stays">Reset Options</button>
			<button type="button" onclick={onResetInterface} title="Panels, tool palette, overlay, sound and voice as a new player finds them; saved games are kept. Adding ?reset to the address does the same.">Reset Interface</button>
		</div>
	</section>
</div>

<style>
	.renderer-now,
	.renderer-try {
		margin: 0 0 0.3rem;
	}
	.renderer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 0.9rem;
	}
	.renderer-links a {
		color: inherit;
	}
	.resets {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}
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
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.35rem;
	}
</style>
