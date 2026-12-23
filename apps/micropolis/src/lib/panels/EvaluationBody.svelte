<!--
  The evaluation's body: public opinion, the worst problems, and the city's statistics, grouped
  as the Tcl/Tk version's evaluation window grouped them.
-->
<script lang="ts">
	import './panel.css';
	import { readEvaluation } from './evaluation.svelte';
	import { money, number, signed } from './format';

	const e = $derived(readEvaluation());
</script>

<div data-panel-body="evaluation">
	<section class="group">
		<h3 class="group-title">Public opinion</h3>
		<p class="question indent">Is the mayor doing a good job?</p>
		<dl class="rows">
			<dt>Yes</dt>
			<dd>{e.yes}%</dd>
			<dt>No</dt>
			<dd>{e.no}%</dd>
		</dl>
	</section>

	<section class="group">
		<h3 class="group-title">Worst problems</h3>
		{#if e.problems.length}
			<dl class="rows">
				{#each e.problems as p (p.name)}
					<dt>{p.name}</dt>
					<dd>{p.percent}%</dd>
				{/each}
			</dl>
		{:else}
			<p class="none">No complaints yet.</p>
		{/if}
	</section>

	<section class="group">
		<h3 class="group-title">Statistics</h3>
		<dl class="rows">
			<dt>Population</dt>
			<dd>{number(e.population)}</dd>
			<dt>Net migration</dt>
			<dd class:positive={e.migration > 0} class:negative={e.migration < 0}>{signed(e.migration)}</dd>
			<dt>Assessed value</dt>
			<dd>{money(e.assessedValue)}</dd>
			<dt>Category</dt>
			<dd>{e.cityClass}</dd>
			<dt>Game level</dt>
			<dd>{e.gameLevel}</dd>
		</dl>
	</section>

	<section class="group">
		<h3 class="group-title">Score</h3>
		<dl class="rows">
			<dt>Overall</dt>
			<dd>{number(e.score)}</dd>
			<dt>Annual change</dt>
			<dd class:positive={e.scoreChange > 0} class:negative={e.scoreChange < 0}>{signed(e.scoreChange)}</dd>
		</dl>
	</section>
</div>
