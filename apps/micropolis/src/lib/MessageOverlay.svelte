<script lang="ts">
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { messageText } from '$lib/engineMessages';
	import { isNotice, notice } from '$lib/panels/notice.svelte';
	import { reveal } from '$lib/panels/stack.svelte';

	/** The bar opens what it says in the side panel: an important message as its notice, with its view; any other in the message log. */
	function open(): void {
		const i = micropolisReactive.messageIndex;
		if (i < 0) return;
		if (isNotice({ index: i, important: micropolisReactive.messageImportant }) && notice.show(i)) reveal('notice');
		else reveal('messages');
	}

	const DEFAULT_MESSAGE = 'Welcome to Micropolis.';

	const displayText = $derived(
		micropolisReactive.messageIndex >= 0
			? messageText(micropolisReactive.messageIndex)
			: DEFAULT_MESSAGE,
	);

	const showCoords = $derived(
		micropolisReactive.messageIndex >= 0 && micropolisReactive.messageX >= 0,
	);
</script>

<div
	class="message-bar"
	data-shake
	class:important={micropolisReactive.messageImportant}
	aria-live="polite"
	role="status"
>
	<button type="button" class="open" title="Show in the side panel" disabled={micropolisReactive.messageIndex < 0} onclick={open}>
		<span class="message-text">{displayText}</span>
		{#if showCoords}
			<span class="coords">({micropolisReactive.messageX}, {micropolisReactive.messageY})</span>
		{/if}
	</button>
</div>

<style>
	.open {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.65rem;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		cursor: pointer;
		pointer-events: auto;
	}
	.open:disabled {
		cursor: default;
	}
	.open:not(:disabled):hover .message-text {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.message-bar {
		flex-shrink: 0;
		z-index: 25;
		height: var(--message-bar-height, 2.5rem);
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.65rem;
		width: 100%;
		padding: 0 0.75rem;
		box-sizing: border-box;
		background: rgba(20, 24, 36, 0.94);
		border-top: 1px solid rgba(255, 255, 255, 0.18);
		color: #f5f5f5;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.78rem;
		line-height: 1.25;
		text-align: center;
		pointer-events: none;
	}

	.message-bar.important {
		border-top-color: rgba(255, 120, 80, 0.75);
		background: rgba(48, 16, 12, 0.94);
	}

	.message-text {
		flex: 0 1 auto;
	}

	.coords {
		flex: 0 0 auto;
		font-size: 0.72rem;
		color: #ffc840;
	}
</style>
