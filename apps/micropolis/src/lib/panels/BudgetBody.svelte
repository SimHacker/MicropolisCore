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

	const b = $derived(readBudget());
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

	<label class="auto">
		<input type="checkbox" checked={b.auto} onchange={(e) => setAutoBudget(e.currentTarget.checked)} />
		Auto-budget: the city sets its own funding each year
	</label>

	{#if b.waiting}
		<div class="actions">
			<button type="button" onclick={cancelBudget}>Cancel</button>
			<button type="button" class="primary" onclick={acceptBudget}>Accept</button>
		</div>
	{/if}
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
	.slider {
		display: grid;
		grid-template-columns: 6.6rem 1fr 2.4rem;
		align-items: center;
		gap: 0.4rem;
	}
	.slider input {
		width: 100%;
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
	.auto {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-left: 0.2rem;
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
	button.primary {
		background: var(--mp-accent, #34508a);
		border-color: var(--mp-accent-border, #e0a030);
	}
</style>
