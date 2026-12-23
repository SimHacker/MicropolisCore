<script lang="ts">
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { toolState } from '$lib/ToolState.svelte';
	import { zoneKind, zoneLevel } from '$lib/zoneQuery';

	const zs = $derived(micropolisReactive.zoneStatus);

	function close(): void {
		micropolisReactive.clearZoneStatus();
	}
</script>

{#if zs.visible && toolState.activeToolId === 'query'}
	<div class="zone-panel" data-shake role="dialog" aria-label="Zone query: {zoneKind(zs.tileCategory)}">
		<div class="zone-header">
			<span class="zone-title">{zoneKind(zs.tileCategory)}</span>
			<span class="zone-tile">Tile {zs.x}, {zs.y}</span>
			<button type="button" class="zone-close" onclick={close}>Close</button>
		</div>
		<dl class="zone-stats">
			<div class="stat">
				<dt>Density</dt>
				<dd>{zoneLevel(zs.populationDensity)}</dd>
			</div>
			<div class="stat">
				<dt>Land value</dt>
				<dd>{zoneLevel(zs.landValue)}</dd>
			</div>
			<div class="stat">
				<dt>Crime</dt>
				<dd>{zoneLevel(zs.crimeRate)}</dd>
			</div>
			<div class="stat">
				<dt>Pollution</dt>
				<dd>{zoneLevel(zs.pollution)}</dd>
			</div>
			<div class="stat">
				<dt>Growth</dt>
				<dd>{zoneLevel(zs.growthRate)}</dd>
			</div>
		</dl>
	</div>
{/if}

<style>
	.zone-panel {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 26;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 0.45rem 0.65rem 0.5rem;
		box-sizing: border-box;
		background: rgba(8, 12, 20, 0.94);
		border-top: 1px solid rgba(255, 255, 255, 0.16);
		color: #eef2ff;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.72rem;
		pointer-events: auto;
	}

	.zone-header {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.75rem;
	}

	.zone-title {
		font-weight: 700;
		font-size: 0.76rem;
		white-space: nowrap;
	}

	.zone-tile {
		color: #ffc840;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.zone-close {
		border: 1px solid rgba(255, 255, 255, 0.25);
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.08);
		color: #eef2ff;
		font: inherit;
		font-size: 0.68rem;
		font-weight: 600;
		line-height: 1;
		padding: 0.28rem 0.55rem;
		cursor: pointer;
		white-space: nowrap;
	}

	.zone-close:hover {
		background: rgba(255, 255, 255, 0.16);
	}

	/* Each label and its value at their own width, side by side, wrapping as a line of text
	   does: nothing is cut short, and no column is wider than what is in it. */
	.zone-stats {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.7rem;
		margin: 0;
	}

	.stat {
		display: flex;
		align-items: baseline;
		gap: 0.4rem;
		white-space: nowrap;
	}

	/* A label ends in a colon and is dim; its value is bright and bold; a faint dot parts
	   one pair from the next. */
	dt {
		margin: 0;
		opacity: 0.6;
	}
	dt::after {
		content: ':';
	}

	dd {
		margin: 0;
		font-weight: 700;
		color: #fff;
	}

	.stat + .stat::before {
		content: '·';
		margin-right: 0.7rem;
		opacity: 0.35;
	}
</style>
