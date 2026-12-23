<!--
  The graph's body: the six histories over ten or 120 years, each line shown or hidden from the
  legend, on the Tk graph window's light grey ground in its colours.
-->
<script lang="ts">
	import './panel.css';
	import { SERIES, SCALE_LABEL, readHistory, type HistoryScale, type SeriesId } from './history.svelte';

	let scale = $state<HistoryScale>('ten');
	let shown = $state<Record<SeriesId, boolean>>({ res: true, com: true, ind: true, money: true, crime: true, pollution: true });

	const series = $derived(readHistory(scale));
	const W = 240;
	const H = 128;

	function points(values: number[]): string {
		const step = values.length > 1 ? W / (values.length - 1) : W;
		return values.map((v, i) => `${(i * step).toFixed(1)},${(H - v * H).toFixed(1)}`).join(' ');
	}
</script>

<div class="graph" data-panel-body="graph">
	<div class="scales" role="radiogroup" aria-label="Time span">
		{#each Object.entries(SCALE_LABEL) as [id, label] (id)}
			<label>
				<input type="radio" name="graph-scale" value={id} checked={scale === id} onchange={() => (scale = id as HistoryScale)} />
				{label}
			</label>
		{/each}
	</div>

	<svg viewBox="0 0 {W} {H}" preserveAspectRatio="none" role="img" aria-label="City history graph">
		<rect width={W} height={H} fill="#bfbfbf" />
		{#each [0.25, 0.5, 0.75] as f (f)}
			<line x1="0" x2={W} y1={H * f} y2={H * f} stroke="#a0a0a0" stroke-width="0.5" vector-effect="non-scaling-stroke" />
		{/each}
		{#each series as s (s.info.id)}
			{#if shown[s.info.id]}
				<polyline points={points(s.values)} fill="none" stroke={s.info.colour} stroke-width="2" vector-effect="non-scaling-stroke" />
			{/if}
		{/each}
	</svg>

	<div class="legend">
		{#each SERIES as info (info.id)}
			<label class="key">
				<input type="checkbox" checked={shown[info.id]} onchange={(e) => (shown[info.id] = e.currentTarget.checked)} />
				<span class="swatch" style:background={info.colour}></span>
				{info.label}
			</label>
		{/each}
	</div>
</div>

<style>
	.graph {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.75rem;
	}
	.scales,
	.legend {
		flex: none;
	}
	.scales {
		display: flex;
		gap: 0.8rem;
	}
	.scales label,
	.key {
		display: flex;
		align-items: center;
		gap: 0.3rem;
	}
	/* The graph gives way first when the panel is made short; the choices and legend keep theirs. */
	svg {
		width: 100%;
		flex: 1 1 8rem;
		min-height: 1.5rem;
		border: 1px solid var(--mp-panel-border, #5a5a78);
		border-radius: 3px;
	}
	.legend {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 0.15rem 0.4rem;
	}
	.swatch {
		width: 0.7rem;
		height: 0.7rem;
		border: 1px solid rgba(0, 0, 0, 0.5);
		border-radius: 2px;
	}
</style>
