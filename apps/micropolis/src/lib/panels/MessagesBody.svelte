<!--
  The message log: what the engine has said, newest first, with the month it said it. A message
  about a place goes there when clicked.
-->
<script lang="ts">
	import './panel.css';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { messageText } from '$lib/engineMessages';
	import { monthYear } from './format';

	const log = $derived([...micropolisReactive.messageLog].reverse());
</script>

<div class="messages" data-panel-body="messages">
	{#if log.length}
		<ol>
			{#each log as m, i (log.length - i)}
				<li class:important={m.important}>
					<span class="when">{monthYear(m.month, m.year)}</span>
					{#if m.x >= 0 && m.y >= 0}
						<button type="button" class="text place" title="Go there" onclick={() => micropolisReactive.panMapTo(m.x, m.y, true)}>{messageText(m.index)}</button>
					{:else}
						<span class="text">{messageText(m.index)}</span>
					{/if}
				</li>
			{/each}
		</ol>
	{:else}
		<p class="none">No messages yet.</p>
	{/if}
</div>

<style>
	.messages {
		font-size: 0.75rem;
		max-height: 12rem;
		overflow-y: auto;
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: grid;
		grid-template-columns: 4.6rem 1fr;
		gap: 0.4rem;
		padding: 0.12rem 0;
		border-bottom: 1px solid var(--mp-rule, rgba(255, 255, 255, 0.06));
	}
	.when {
		opacity: 0.65;
		font-variant-numeric: tabular-nums;
	}
	.important .text {
		color: var(--mp-attention-text, #ffd27a);
	}
	.place {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: left;
		text-decoration: underline dotted;
		cursor: pointer;
	}
	.none {
		margin: 0;
		opacity: 0.7;
	}
</style>
