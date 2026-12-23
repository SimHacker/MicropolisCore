<script lang="ts">
	import { GAME_TOOL_GROUPS, toolMenuLabel, toolPrice, type ToolId } from '$lib/gameTools';
	import { toolState } from '$lib/ToolState.svelte';
	import { toggleToolPalette, toolPalette } from '$lib/toolPalette.svelte';
	import { sayThanks } from '$lib/micropolisSound.svelte';

	function selectTool(id: ToolId) {
		toolState.setActiveTool(id);
	}

	// Its toggle stays in the top left corner, the same size open or closed, as the panels' does in
	// the top right; only its arrow turns.
</script>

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
<nav class="toolbar" aria-label="City tools" data-shake>
	<h2 class="title">Tools</h2>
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
				<span class="tool-key">{tool.shortcut ? `${tool.shortcut}:` : '\u00a0\u00a0'}</span>
				<span class="tool-name">{tool.label}</span>
				<span class="tool-price">{toolPrice(tool)}</span>
			</button>
		{/each}
	{/each}
	<a class="support" onclick={sayThanks} href="https://www.patreon.com/DonHopkins" target="_blank" rel="noopener noreferrer" title="Don Hopkins on Patreon: Micropolis is free software">Please Support<br />Free Software <span class="heart" aria-hidden="true">♥</span></a>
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

	.tool-group-label {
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
		display: flex;
		flex-direction: row;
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
		gap: 0.2rem;
	}

	.tool-key {
		flex: 0 0 auto;
		font-weight: 700;
		color: #ffc840;
	}

	.tool-name {
		flex: 1 1 auto;
		text-align: left;
	}

	/* Prices right-justified in one column: every row is as wide as the palette, and the figures
	   are fixed width, so the dollar signs, commas and digits line up. */
	.tool-price {
		flex: 0 0 auto;
		margin-left: 0.8rem;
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

	/* At the foot of the palette, below every tool: a quiet button as wide as the tools make the
	   palette, never wider. Its own text does not count toward the palette's width (inline-size
	   containment), so it wraps to fit instead. */
	.support {
		display: block;
		contain: inline-size;
		margin: auto 0.35rem 0.3rem;
		padding: 0.3rem 0.4rem;
		border-radius: 5px;
		border: 1px solid rgba(255, 200, 64, 0.45);
		background: rgba(255, 200, 64, 0.1);
		font-family: system-ui, sans-serif;
		font-size: 0.62rem;
		font-weight: 700;
		line-height: 1.2;
		text-align: center;
		color: #ffd166;
		text-decoration: none;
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
