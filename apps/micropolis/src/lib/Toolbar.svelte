<script lang="ts">
	import { GAME_TOOL_GROUPS, toolMenuLabel, toolPrice, type ToolId } from '$lib/gameTools';
	import { toolState } from '$lib/ToolState.svelte';
	import { PALETTE_MIN, openToolPie, setToolPaletteWidth, toggleToolPalette, toolPalette } from '$lib/toolPalette.svelte';
	import { sayThanks } from '$lib/micropolisSound.svelte';

	function selectTool(id: ToolId) {
		toolState.setActiveTool(id);
	}

	// Its toggle stays in the top left corner, the same size open or closed, as the panels' does in
	// the top right; only its arrow turns.

	/** Past its narrowest by this much, letting go closes it: it says so at once. */
	const CLOSE_PAST = 4;
	let closing = $state(false);
	let palette = $state<HTMLElement | null>(null);

	/**
	 * Drag the palette's right edge to set its width, as the panels' left edge does. Crushing it
	 * well past its narrowest arms a close, shown on the palette; letting go then closes it, and
	 * it opens again at the width it had. Double-click gives it back its own width.
	 */
	function startResize(event: PointerEvent) {
		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);
		const startX = event.clientX;
		const startWidth = toolPalette.width;
		const from = palette?.getBoundingClientRect().width ?? PALETTE_MIN;
		const onMove = (e: PointerEvent) => {
			const wanted = from + (e.clientX - startX);
			closing = wanted < PALETTE_MIN - CLOSE_PAST;
			setToolPaletteWidth(wanted);
		};
		const onUp = () => {
			target.removeEventListener('pointermove', onMove);
			target.removeEventListener('pointerup', onUp);
			target.removeEventListener('pointercancel', onUp);
			if (closing) {
				closing = false;
				setToolPaletteWidth(startWidth);
				toggleToolPalette();
			}
		};
		target.addEventListener('pointermove', onMove);
		target.addEventListener('pointerup', onUp);
		target.addEventListener('pointercancel', onUp);
	}

	/**
	 * Pressing the palette's empty background is pressing its edge: drag to make it wider or
	 * narrower, or crush it closed. The tools and buttons keep their own presses.
	 */
	function grabBackground(event: PointerEvent) {
		const t = event.target as HTMLElement;
		if (event.button !== 0 || (t !== event.currentTarget && !t.classList.contains('tools'))) return;
		event.preventDefault();
		startResize(event);
	}

	/**
	 * Pull the closed palette out from the screen's left edge, as the panels come out from the
	 * right: "Release to Close" until pulled far enough, then it stays at its own width.
	 */
	function startOpen(event: PointerEvent) {
		if (toolPalette.shown) return;
		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);
		const startX = event.clientX;
		toggleToolPalette();
		closing = true;
		const onMove = (e: PointerEvent) => {
			closing = e.clientX - startX < PALETTE_MIN - 40;
		};
		const onUp = () => {
			target.removeEventListener('pointermove', onMove);
			target.removeEventListener('pointerup', onUp);
			target.removeEventListener('pointercancel', onUp);
			if (closing) toggleToolPalette();
			closing = false;
		};
		target.addEventListener('pointermove', onMove);
		target.addEventListener('pointerup', onUp);
		target.addEventListener('pointercancel', onUp);
	}
</script>

<!-- Closed, the palette leaves a thin edge along the screen's left side to pull it out by. -->
<div class="grip" class:open={toolPalette.shown} role="separator" aria-orientation="vertical" aria-label="Pull out the tools" title="Pull out the tools" onpointerdown={startOpen}></div>

<button
	type="button"
	class="toggle"
	data-shake
	aria-expanded={toolPalette.shown}
	title={toolPalette.shown ? 'Hide the tools (the tool pie has them all)' : 'Show the tools'}
	aria-label={toolPalette.shown ? 'Hide the tools' : 'Show the tools'}
	onclick={toggleToolPalette}>{toolPalette.shown ? '«' : '»'}</button
>

{#if toolPalette.shown}
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<nav onpointerdown={grabBackground} class="toolbar" class:closing class:sized={toolPalette.width !== null} style:width={toolPalette.width !== null ? `${toolPalette.width}px` : null} aria-label="City tools" data-shake bind:this={palette}>
	{#if closing}<div class="release" role="status">Release<br />to<br />Close</div>{/if}
	<div
		class="resize"
		role="separator"
		aria-orientation="vertical"
		aria-label="Resize the tools"
		title="Drag to resize; double-click for its own width"
		onpointerdown={startResize}
		ondblclick={() => setToolPaletteWidth(null)}
	></div>
	<h2 class="title">
		<button
			type="button"
			class="pie-button"
			title="The tool pie: every tool, round the pointer. Hold the right button anywhere on the map to pop it up there."
			aria-label="Open the tool pie"
			onpointerdown={(e) => {
				e.preventDefault();
				openToolPie(e.clientX, e.clientY);
			}}
			oncontextmenu={(e) => e.preventDefault()}
			onkeydown={(e) => {
				if (e.key !== 'Enter' && e.key !== ' ') return;
				e.preventDefault();
				const r = e.currentTarget.getBoundingClientRect();
				openToolPie(r.left + r.width / 2, r.top + r.height / 2);
			}}>🥧</button
		>
		Tools
	</h2>
	<div class="tools">
	{#each GAME_TOOL_GROUPS as group (group.id)}
		{#if group.label}
			<div class="tool-group-label">{group.label}</div>
		{/if}
		{#each group.tools as tool (tool.id)}
			<button
				type="button"
				class="tool-item"
				class:active={toolState.activeToolId === tool.id}
				disabled={tool.disabled}
				title={tool.disabled ? `${tool.label}: not yet` : `${tool.shortcut}: ${toolMenuLabel(tool)}`}
				onclick={() => selectTool(tool.id)}
			>
				<span class="tool-key">{tool.shortcut ? `${tool.shortcut}:` : ''}</span>
				<span class="tool-name">{tool.label}</span>
				<span class="tool-price">{toolPrice(tool)}</span>
			</button>
		{/each}
	{/each}
	</div>
	<a class="support" onclick={sayThanks} href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software"><span aria-hidden="true">🙏</span> Please Support<br />Free Software <span class="heart" aria-hidden="true">♥</span></a>
	<div class="info">
		<a href="/about.html" target="_blank" rel="noopener">About</a>
		<a href="/license.html" target="_blank" rel="noopener">License</a>
	</div>
</nav>
{/if}

<style>
	.toggle {
		position: absolute;
		top: 0.4rem;
		left: 0.4rem;
		z-index: 26;
		width: 1.8rem;
		height: 1.8rem;
		padding: 0;
		border-radius: 5px;
		border: 1px solid var(--mp-panel-border, #4a4a66);
		background: rgba(8, 12, 20, 0.88);
		color: var(--mp-panel-text, #e8eeff);
		font-size: 1rem;
		line-height: 1;
		cursor: pointer;
	}

	/* A pie button: the pie icon, big and bold enough to read at a glance. */
	.pie-button {
		margin-right: 0.35rem;
		padding: 0 0.15rem;
		font-size: 1.3rem;
		line-height: 1;
		background: none;
		border: 0;
		cursor: pointer;
		filter: saturate(1.4) drop-shadow(0 0 2px rgba(255, 200, 64, 0.45));
	}
	.pie-button:hover {
		filter: saturate(1.6) drop-shadow(0 0 4px rgba(255, 200, 64, 0.8));
	}

	/* Beside the toggle, on its line. */
	.title {
		margin: -0.2rem 0 0;
		height: 2.6rem;
		padding: 0.4rem 0.6rem 0.4rem 2.6rem;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		font-family: system-ui, sans-serif;
		font-size: 0.8rem;
		font-weight: 700;
		color: #e8eeff;
		user-select: none;
	}

	.toolbar {
		position: relative;
		flex-shrink: 0;
		width: max-content;
		max-width: 40vw;
		height: 100%;
		z-index: 20;
		display: flex;
		flex-direction: column;
		align-items: stretch;
		margin: 0;
		padding: 0.2rem 0;
		overflow-x: hidden;
		overflow-y: auto;
		background: rgba(26, 26, 46, 0.94);
		border: none;
		border-right: 1px solid #5a5a78;
		box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.06);
		font-family: ui-monospace, 'Chicago', 'Geneva', monospace;
		contain: layout style;
		scrollbar-width: thin;
		scrollbar-color: #4a4a68 transparent;
	}

	/*
	 * One grid for every tool: its key, right justified so the colons line up; its name, left
	 * justified; its price, right justified in fixed-width figures. Each row takes the grid's
	 * columns (subgrid), so every key, name and price sits in the same column as the others.
	 */
	.tools {
		display: grid;
		grid-template-columns: auto 1fr auto;
		column-gap: 0.3rem;
		padding-left: 0.3rem;
	}

	.tool-group-label {
		grid-column: 1 / -1;
		padding: 0.28rem 0.45rem 0.05rem;
		font-size: 0.46rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: #8a92b0;
		user-select: none;
	}

	.tool-group-label:not(:first-child) {
		margin-top: 0.08rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		padding-top: 0.32rem;
	}

	.tool-item {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: subgrid;
		align-items: baseline;
		margin: 0;
		padding: 0.1rem 0.45rem;
		border: none;
		border-radius: 0;
		background: transparent;
		color: #e8eeff;
		cursor: pointer;
		font: inherit;
		font-size: 0.54rem;
		font-weight: 500;
		line-height: 1.15;
		text-align: left;
		white-space: nowrap;
		box-sizing: border-box;
		outline: none;
	}

	.tool-key {
		text-align: right;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-weight: 700;
		color: #ffc840;
	}

	.tool-name {
		text-align: left;
		white-space: nowrap;
	}

	/* Prices right-justified in one column: every row is as wide as the palette, and the figures
	   are fixed width, so the dollar signs, commas and digits line up. */
	.tool-price {
		margin-left: 0.5rem;
		text-align: right;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-variant-numeric: tabular-nums;
		color: #b8c4e0;
	}

	.tool-item:hover {
		background: rgba(46, 46, 80, 0.85);
		color: #fff;
	}

	/* Not usable yet, but in its place, so hands learn where it will be. */
	.tool-item:disabled {
		opacity: 0.4;
		cursor: default;
	}

	.tool-item:disabled:hover {
		background: transparent;
	}

	.tool-item.active {
		background: #304878;
		color: #fff;
		box-shadow: inset 2px 0 0 #8ab8ff;
	}

	.grip {
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 6px;
		z-index: 24;
		cursor: ew-resize;
		touch-action: none;
		background: linear-gradient(to right, rgba(138, 184, 255, 0.35), transparent);
	}
	.grip:hover {
		background: linear-gradient(to right, rgba(138, 184, 255, 0.7), transparent);
	}
	.grip.open {
		background: none;
		z-index: 0;
	}

	/* Its right edge drags to resize it, as the panels' left edge does. */
	.resize {
		position: absolute;
		right: 0;
		top: 0;
		bottom: 0;
		width: 6px;
		cursor: ew-resize;
		z-index: 2;
		touch-action: none;
	}
	/* Given a width, names stay whole; narrower than a row, its price is what goes. */
	.toolbar.sized {
		max-width: none;
	}
	.toolbar.sized .tool-price {
		min-width: 0;
		overflow: hidden;
	}
	.toolbar.closing {
		border-right: 2px dashed #e0a030;
	}
	.toolbar.closing > :not(.release):not(.resize) {
		opacity: 0.35;
		filter: grayscale(0.6);
	}
	.release {
		position: absolute;
		inset: 0;
		z-index: 3;
		display: flex;
		align-items: center;
		justify-content: center;
		text-align: center;
		font-family: system-ui, sans-serif;
		font-size: 0.7rem;
		font-weight: 600;
		line-height: 1.3;
		color: #e0a030;
		background: rgba(8, 12, 20, 0.35);
		pointer-events: none;
	}

	/* At the foot of the palette, below every tool: a quiet button as wide as the tools make the
	   palette, never wider. Its own text does not count toward the palette's width (inline-size
	   containment), so it wraps to fit instead. */
	.support {
		display: block;
		contain: inline-size;
		margin: auto 0.35rem 0.3rem;
		padding: 0.35rem 0.4rem;
		border-radius: 5px;
		border: 1px solid rgba(255, 200, 64, 0.45);
		background: rgba(255, 200, 64, 0.1);
		font-family: system-ui, sans-serif;
		font-size: 0.62rem;
		font-weight: 700;
		line-height: 1.5;
		text-align: center;
		color: #ffd166;
		text-decoration: none;
	}

	/* Two small buttons under it, side by side, splitting its width. */
	.info {
		display: flex;
		gap: 0.3rem;
		margin: 0 0.35rem 0.35rem;
		contain: inline-size;
	}
	.info a {
		flex: 1 1 0;
		padding: 0.15rem 0.2rem;
		border-radius: 4px;
		border: 1px solid rgba(255, 255, 255, 0.14);
		font-family: system-ui, sans-serif;
		font-size: 0.55rem;
		text-align: center;
		color: #b8c4e0;
		text-decoration: none;
	}
	.info a:hover {
		background: rgba(46, 46, 80, 0.85);
		color: #fff;
	}

	.heart {
		color: #ff6b8a;
	}

	.support:hover {
		background: rgba(255, 200, 64, 0.2);
		border-color: rgba(255, 200, 64, 0.75);
		color: #ffe9a8;
	}

	.tool-item.active .tool-key {
		color: #ffe566;
	}
</style>
