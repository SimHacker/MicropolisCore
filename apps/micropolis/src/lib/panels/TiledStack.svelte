<!--
  A stack's tiled host, as the OLPC version tiled its windows: one column beside the map, its
  panels one above another. A strip of the stack's panels opens and closes each; each open panel
  has a title bar to move it up or down or close it; the column's edge drags to resize it. The
  budget opens itself here when the year waits for it.
-->
<script lang="ts">
	import { tick, untrack } from 'svelte';
	import { budgetWaiting } from './budget.svelte';
	import { PANELS } from './registry';
	import { attention, move, reveal, setHeight, setOpen, setShown, setWidth, stack, toggleOpen } from './stack.svelte';

	let column = $state<HTMLElement | null>(null);

	// The year waiting for its budget opens the budget.
	$effect(() => {
		if (budgetWaiting()) untrack(() => reveal('budget'));
	});

	// A panel asking to be seen is scrolled into view and flashed.
	let flashing = $state<string | null>(null);
	$effect(() => {
		const id = attention.panel;
		void attention.at;
		if (!id) return;
		void tick().then(() => {
			column?.querySelector(`[data-stack-panel="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
			flashing = id;
			setTimeout(() => (flashing = null), 1200);
		});
	});

	/** Drag a panel's bottom edge to set its body's height. */
	function startHeightDrag(event: PointerEvent, id: (typeof stack.entries)[number]['panel']) {
		const handle = event.currentTarget as HTMLElement;
		const body = handle.parentElement?.querySelector('.body') as HTMLElement | null;
		if (!body) return;
		event.preventDefault();
		handle.setPointerCapture(event.pointerId);
		const startY = event.clientY;
		const startHeight = body.getBoundingClientRect().height;
		const onMove = (e: PointerEvent) => setHeight(id, startHeight + (e.clientY - startY));
		const onUp = () => {
			handle.removeEventListener('pointermove', onMove);
			handle.removeEventListener('pointerup', onUp);
		};
		handle.addEventListener('pointermove', onMove);
		handle.addEventListener('pointerup', onUp);
	}

	function startResize(event: PointerEvent) {
		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);
		const startX = event.clientX;
		const startWidth = stack.width;
		const onMove = (e: PointerEvent) => setWidth(startWidth + (startX - e.clientX));
		const onUp = () => {
			target.removeEventListener('pointermove', onMove);
			target.removeEventListener('pointerup', onUp);
		};
		target.addEventListener('pointermove', onMove);
		target.addEventListener('pointerup', onUp);
	}
</script>

{#if stack.shown}
	<aside class="stack" style:width="{stack.width}px" aria-label="{stack.name} panels" bind:this={column}>
		<div
			class="resize"
			role="separator"
			aria-orientation="vertical"
			aria-label="Resize panels"
			onpointerdown={startResize}
		></div>
		<nav class="strip" aria-label="Panels">
			{#each stack.entries as e (e.panel)}
				<button type="button" class="chip" aria-pressed={e.open} onclick={() => toggleOpen(e.panel)}>{PANELS[e.panel].title}</button>
			{/each}
			<button type="button" class="chip hide" title="Hide the panels" aria-label="Hide the panels" onclick={() => setShown(false)}>»</button>
		</nav>
		<div class="panels">
			{#each stack.entries as e, i (e.panel)}
				{#if e.open}
					{@const info = PANELS[e.panel]}
					<section class="panel" class:flash={flashing === e.panel} data-stack-panel={e.panel} aria-label={info.title}>
						<header>
							<h2>{info.title}</h2>
							<span class="controls">
								<button type="button" title="Move up" aria-label="Move {info.title} up" disabled={i === 0} onclick={() => move(e.panel, -1)}>▲</button>
								<button type="button" title="Move down" aria-label="Move {info.title} down" disabled={i === stack.entries.length - 1} onclick={() => move(e.panel, 1)}>▼</button>
								<button type="button" title="Close" aria-label="Close {info.title}" onclick={() => setOpen(e.panel, false)}>×</button>
							</span>
						</header>
						<div class="body" class:sized={e.height !== undefined} style:height={e.height !== undefined ? `${e.height}px` : null}>
							<info.body />
						</div>
						<div
							class="edge"
							role="separator"
							aria-orientation="horizontal"
							aria-label="Resize {info.title}"
							title="Drag to resize; double-click for its own height"
							onpointerdown={(ev) => startHeightDrag(ev, e.panel)}
							ondblclick={() => setHeight(e.panel, null)}
						></div>
					</section>
				{/if}
			{/each}
		</div>
	</aside>
{:else}
	<button type="button" class="show" title="Show the panels" aria-label="Show the panels" onclick={() => setShown(true)}>«</button>
{/if}

<style>
	.stack {
		position: relative;
		flex: none;
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: var(--mp-stack-bg, #12141f);
		color: var(--mp-panel-text, #e8eeff);
		border-left: 1px solid var(--mp-panel-border, #3a3a52);
	}
	.resize {
		position: absolute;
		left: -3px;
		top: 0;
		bottom: 0;
		width: 6px;
		cursor: ew-resize;
		z-index: 2;
		touch-action: none;
	}
	.strip {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
		padding: 0.4rem;
		border-bottom: 1px solid var(--mp-panel-border, #3a3a52);
	}
	.chip {
		padding: 0.15rem 0.45rem;
		font-size: 0.72rem;
		border-radius: 999px;
		border: 1px solid var(--mp-panel-border, #4a4a66);
		background: transparent;
		color: inherit;
		cursor: pointer;
	}
	.chip[aria-pressed='true'] {
		background: var(--mp-accent, #34508a);
	}
	.chip.hide {
		margin-left: auto;
	}
	.panels {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		padding: 0.4rem;
	}
	.panel {
		background: var(--mp-panel-bg, #1a1a2e);
		border: 1px solid var(--mp-panel-border, #3a3a52);
		border-radius: 6px;
		transition: box-shadow 0.3s;
	}
	.panel.flash {
		box-shadow: 0 0 0 2px var(--mp-accent-border, #e0a030);
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.2rem 0.3rem 0.2rem 0.55rem;
		border-bottom: 1px solid var(--mp-panel-border, #3a3a52);
	}
	h2 {
		margin: 0;
		font-size: 0.78rem;
		font-weight: 600;
	}
	.controls {
		display: flex;
		gap: 0.1rem;
	}
	.controls button {
		width: 1.3rem;
		height: 1.3rem;
		padding: 0;
		font-size: 0.65rem;
		border: 0;
		border-radius: 3px;
		background: transparent;
		color: inherit;
		opacity: 0.7;
		cursor: pointer;
	}
	.controls button:hover:not(:disabled) {
		opacity: 1;
		background: rgba(255, 255, 255, 0.08);
	}
	.controls button:disabled {
		opacity: 0.25;
		cursor: default;
	}
	.body {
		padding: 0.45rem 0.55rem;
		box-sizing: border-box;
	}
	.body.sized {
		overflow: auto;
		display: flex;
		flex-direction: column;
	}
	/* A sized body's content fills it: the graph grows, the message list stops at the panel. */
	.body.sized > :global([data-panel-body]) {
		flex: 1 0 auto;
	}
	.body.sized > :global([data-panel-body='messages']) {
		max-height: none;
		flex: 1 1 0;
		min-height: 0;
	}
	.edge {
		height: 6px;
		margin-top: -3px;
		margin-bottom: -3px;
		position: relative;
		z-index: 1;
		cursor: ns-resize;
		touch-action: none;
	}
	.edge:hover {
		background: var(--mp-accent-border, #e0a030);
		opacity: 0.5;
	}
	.show {
		flex: none;
		width: 1.4rem;
		border: 0;
		border-left: 1px solid var(--mp-panel-border, #3a3a52);
		background: var(--mp-stack-bg, #12141f);
		color: var(--mp-panel-text, #e8eeff);
		cursor: pointer;
	}
</style>
