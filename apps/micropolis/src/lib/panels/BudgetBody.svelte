<!--
  The budget's body: the tax rate, the three services' funding, the year's money, auto-budget,
  and while the year waits, Accept and Cancel. No frame of its own: a stack, a dialog, an
  outliner node or a window puts one round it.
-->
<script lang="ts">
	import './panel.css';
	import {
		SERVICES,
		SERVICE_LABEL,
		acceptBudget,
		cancelBudget,
		readBudget,
		setAutoBudget,
		setFunding,
		setTax,
	} from './budget.svelte';
	import { money } from './format';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';

	const b = $derived(readBudget());
	const paused = $derived(micropolisReactive.simPaused);

	const togglePause = () => void commandBus.dispatch('sim.toggle-pause', { source: 'panel' });

	/** Accept the budget if the year is waiting for it, then let the city run. */
	function carryOn() {
		if (b.waiting) acceptBudget();
		if (micropolisReactive.simPaused) togglePause();
	}
</script>

<div data-panel-body="budget">
	{#if b.waiting}
		<p class="waiting" role="status">The year is waiting for its budget.</p>
	{/if}

	<section class="group">
		<h3 class="group-title">Taxes</h3>
		<label class="slider indent">
			<span class="name">Tax rate:</span>
			<input type="range" min="0" max="20" step="1" value={b.tax} oninput={(e) => setTax(Number(e.currentTarget.value))} />
			<span class="num">{b.tax}%</span>
		</label>
	</section>

	<section class="group">
		<h3 class="group-title">Funding</h3>
		{#each SERVICES as s (s)}
			{@const v = b[s]}
			<div class="service indent">
				<label class="slider">
					<span class="name">{SERVICE_LABEL[s]}:</span>
					<input
						type="range"
						min="0"
						max="100"
						step="1"
						value={Math.round(v.percent * 100)}
						oninput={(e) => setFunding(s, Number(e.currentTarget.value) / 100)}
					/>
					<span class="num">{Math.round(v.percent * 100)}%</span>
				</label>
				<div class="detail">{money(v.granted)} of {money(v.requested)} requested</div>
			</div>
		{/each}
	</section>

	<section class="group">
		<h3 class="group-title">This year</h3>
		<dl class="rows">
			<dt>Taxes collected</dt>
			<dd>{money(b.collected)}</dd>
			<dt>Cash flow</dt>
			<dd class:negative={b.cashFlow < 0} class:positive={b.cashFlow > 0}>{money(b.cashFlow)}</dd>
			<dt>Previous funds</dt>
			<dd>{money(b.previous)}</dd>
			<dt>Current funds</dt>
			<dd>{money(b.current)}</dd>
		</dl>
	</section>

	<div class="controls">
		<label class="check">
			<input type="checkbox" checked={b.auto} onchange={(e) => setAutoBudget(e.currentTarget.checked)} />
			Auto-budget
		</label>
		<label class="check">
			<input type="checkbox" checked={paused} onchange={togglePause} />
			Pause
		</label>
	</div>

	<div class="actions">
		{#if b.waiting}
			<button type="button" onclick={cancelBudget}>Cancel</button>
		{/if}
		<button type="button" class="continue" disabled={!paused && !b.waiting} onclick={carryOn}>
			{b.waiting ? 'Accept and continue' : 'Continue'}
		</button>
	</div>
</div>

<style>
	.waiting {
		margin: 0;
		padding: 0.35rem 0.5rem;
		border-radius: 5px;
		background: var(--mp-attention-bg, rgba(255, 196, 64, 0.16));
		border: 1px solid var(--mp-attention-border, rgba(255, 196, 64, 0.35));
		color: var(--mp-attention-text, #ffd27a);
	}
	/* The label and value on one line; the slider below, the whole width, for precision. */
	.slider {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: baseline;
		column-gap: 0.4rem;
	}
	.slider .name {
		grid-area: 1 / 1;
	}
	.slider .num {
		grid-area: 1 / 2;
	}
	.slider input {
		grid-area: 2 / 1 / 3 / 3;
		width: 100%;
		margin: 0.15rem 0 0;
		accent-color: var(--mp-accent, #3b82f6);
	}
	.name {
		opacity: 0.85;
	}
	.num {
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	.service + .service {
		margin-top: 0.25rem;
	}
	.detail {
		margin-left: 0.6rem;
		font-size: 0.72rem;
		opacity: 0.65;
		font-variant-numeric: tabular-nums;
	}
	.controls {
		display: flex;
		gap: 1rem;
		margin-left: 0.5rem;
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: 0.35rem;
	}
	.actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.4rem;
	}
	button {
		padding: 0.25rem 0.8rem;
		border-radius: 4px;
		border: 1px solid var(--mp-panel-border, #5a5a78);
		background: rgba(255, 255, 255, 0.04);
		color: inherit;
		cursor: pointer;
	}
	.continue {
		flex: 1;
		padding: 0.45rem 0.8rem;
		font-weight: 600;
		background: var(--mp-accent, #34508a);
		border-color: var(--mp-accent-border, #e0a030);
	}
	.continue:disabled {
		opacity: 0.35;
		cursor: default;
		border-color: var(--mp-panel-border, #5a5a78);
	}
</style>
