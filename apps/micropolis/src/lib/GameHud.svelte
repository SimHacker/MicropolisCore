<script lang="ts">
	import { toolPalette } from '$lib/toolPalette.svelte';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { toolState } from '$lib/ToolState.svelte';
	import DateAfterimage from '@hyperties/ui/DateAfterimage.svelte';
	import Afterimage from '@hyperties/ui/Afterimage.svelte';
	import DemandBody from '$lib/panels/DemandBody.svelte';
	import { SPEEDS, speedById } from '$lib/speeds';
	import { toggleHelp } from '$lib/help.svelte';
	import { instantTip } from '$lib/quickTips.svelte';
	import { commandBus } from '$lib/commands';
	import { peek } from '$lib/panels/stack.svelte';
	import { budgetWaiting, setTax } from '$lib/panels/budget.svelte';
	import type { PanelId } from '$lib/panels/panelIds';

	const funds = $derived(micropolisReactive.totalFunds);
	const dateLabel = $derived(
		`${micropolisReactive.cityMonth}/${micropolisReactive.cityYear} · ${micropolisReactive.cityName || 'Micropolis'}`
	);
	const simLabel = $derived(micropolisReactive.simPaused ? 'Paused' : speedById(micropolisReactive.speedId).label);
	const taxLabel = $derived(`Tax: ${micropolisReactive.cityTax}%`);

	// Clicks fall through the HUD to the map, so pointing at it shows the map underneath: the
	// background goes nearly clear, the text stays.
	let hud = $state<HTMLElement | null>(null);
	let helpButton = $state<HTMLElement | null>(null);
	let seeThrough = $state(false);
	const inside = (e: PointerEvent, el: HTMLElement | null) => {
		const r = el?.getBoundingClientRect();
		return !!r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
	};
	$effect(() => {
		// The part pointed at (the ?, the money, the tax...) keeps its own background; see .hot.
		const onMove = (e: PointerEvent) => {
			seeThrough = inside(e, hud) || scrub !== null;
		};
		addEventListener('pointermove', onMove, { passive: true });
		return () => removeEventListener('pointermove', onMove);
	});

	/**
	 * The money, the date, the name and the demand bars each bring their panels into view, and a
	 * second click puts things back as they were (stack.svelte.ts, peek).
	 */
	const open = (...ids: PanelId[]) => peek(`hud-${ids.join('+')}`, ids);

	/**
	 * The tax and the speed are each a slider that pops up under them, placed to fit on the screen
	 * with the current value under the pointer. Press and drag: right is more, left is less, the
	 * value changes as you drag, and letting go keeps it. A click without a drag brings up the
	 * panel that sets it (the Budget, the Speed panel), and a second click puts it back.
	 */
	const SCRUB_WIDTH = 240;
	type ScrubKind = 'tax' | 'speed';
	let scrub = $state<{ kind: ScrubKind; left: number; top: number; startX: number; start: number; dragging: boolean; moved: boolean } | null>(null);

	const range = (kind: ScrubKind) => (kind === 'tax' ? { min: 0, max: 20 } : { min: 0, max: SPEEDS.length - 1 });
	const valueOf = (kind: ScrubKind) =>
		kind === 'tax' ? micropolisReactive.cityTax : Math.max(0, SPEEDS.findIndex((x) => x.id === micropolisReactive.speedId));
	function apply(kind: ScrubKind, v: number) {
		if (kind === 'tax') {
			if (v !== micropolisReactive.cityTax) setTax(v);
		} else {
			const sp = SPEEDS[v];
			if (sp && sp.id !== micropolisReactive.speedId) void commandBus.dispatch(`sim.speed.${sp.id}`, { source: 'panel' });
		}
	}
	const scrubValue = $derived(scrub ? valueOf(scrub.kind) : 0);
	const scrubLabel = $derived(!scrub ? '' : scrub.kind === 'tax' ? `${scrubValue}%` : (SPEEDS[scrubValue]?.label ?? ''));

	function startScrub(e: PointerEvent, kind: ScrubKind) {
		if (e.button !== 0) return;
		e.preventDefault();
		const el = e.currentTarget as HTMLElement;
		el.setPointerCapture(e.pointerId);
		const { min, max } = range(kind);
		const v = valueOf(kind);
		const r = el.getBoundingClientRect();
		const left = Math.max(4, Math.min(innerWidth - SCRUB_WIDTH - 4, e.clientX - ((v - min) / (max - min)) * SCRUB_WIDTH));
		scrub = { kind, left, top: r.bottom + 6, startX: e.clientX, start: v, dragging: true, moved: false };
	}
	function moveScrub(e: PointerEvent) {
		if (!scrub?.dragging) return;
		const { min, max } = range(scrub.kind);
		if (Math.abs(e.clientX - scrub.startX) > 3) scrub.moved = true;
		const v = Math.max(min, Math.min(max, Math.round(scrub.start + ((e.clientX - scrub.startX) / SCRUB_WIDTH) * (max - min))));
		apply(scrub.kind, v);
	}
	/** Let go: a drag has set the value; a click without one peeks at the panel that sets it. */
	function endScrub() {
		if (!scrub) return;
		const { kind, moved } = scrub;
		scrub = null;
		// Paused for the year's budget, a click on Paused goes on: the budget kept as it is now.
		if (!moved && kind === 'speed' && micropolisReactive.simPaused && budgetWaiting()) void commandBus.dispatch('sim.toggle-pause', { source: 'hud' });
		else if (!moved) open(kind === 'tax' ? 'budget' : 'speed');
	}
	function closeScrub(e: Event) {
		if (!scrub || scrub.dragging) return;
		if ((e.target as HTMLElement | null)?.closest('.scrub, .hud-tax, .hud-speed')) return;
		scrub = null;
	}
	function scrubKey(e: KeyboardEvent) {
		if (!scrub) return;
		if (e.key === 'Escape') {
			scrub = null;
			return;
		}
		const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
		if (!step) return;
		e.preventDefault();
		e.stopPropagation();
		const { min, max } = range(scrub.kind);
		apply(scrub.kind, Math.max(min, Math.min(max, valueOf(scrub.kind) + step)));
	}
</script>

<svelte:window onpointerdown={closeScrub} onkeydowncapture={scrubKey} />

<div class="game-hud" data-shake class:beside-toggle={!toolPalette.shown} class:see-through={seeThrough} aria-live="polite" bind:this={hud}>
	<div class="hud-row hud-row-primary">
		<button type="button" class="hot hud-funds" use:instantTip={"Money: click to see the Budget; click again to put it away"} onclick={() => open('budget')}><Afterimage value={`$${funds.toLocaleString()}`} /></button>
		<span class="hud-date" title={dateLabel}>
			<button type="button" class="hot" use:instantTip={"The date: click to see the Graphs; click again to put them away"} onclick={() => open('graph')}><DateAfterimage month={micropolisReactive.cityMonth} year={micropolisReactive.cityYear} /></button>
			·
			<button type="button" class="hot" use:instantTip={"The city: click to see how it is doing, its Evaluation; click again to put it away"} onclick={() => open('evaluation')}>{micropolisReactive.cityName || 'Micropolis'}</button>
		</span>
	</div>
	<div class="hud-row hud-meta">
		<button type="button" class="hot hud-rci" use:instantTip={"Demand for residential, commercial and industrial zones: click to see the Demand panel"} onclick={() => open('demand')}><DemandBody compact /></button>
		<button type="button" class="hot hud-tax" use:instantTip={"Tax: press and drag right for higher, left for lower. Click to see the Budget; click again to put it away"} onpointerdown={(e) => startScrub(e, 'tax')} onpointermove={moveScrub} onpointerup={endScrub} onpointercancel={endScrub}>{taxLabel}</button>
		<button type="button" class="hot hud-speed" class:paused={micropolisReactive.simPaused} use:instantTip={"Speed: press and drag right for faster, left for slower. Click to see the Speed panel; click again to put it away. Paused for the year's budget, click to go on with the budget as it is"} onpointerdown={(e) => startScrub(e, 'speed')} onpointermove={moveScrub} onpointerup={endScrub} onpointercancel={endScrub}>{simLabel}</button>
		<button bind:this={helpButton} type="button" class="hot hud-help" use:instantTip={"Keys and help (or press ?)"} aria-label="Keys and help" onclick={toggleHelp}>?</button>
	</div>
	{#if scrub}
		{@const r = range(scrub.kind)}
		<div class="scrub" style:left="{scrub.left}px" style:top="{scrub.top}px" style:width="{SCRUB_WIDTH}px" role="group" aria-label={scrub.kind === 'tax' ? 'Tax rate' : 'Speed'}>
			<div class="scrub-head"><span>{scrub.kind === 'tax' ? 'Tax' : 'Speed'}</span><span class="scrub-value">{scrubLabel}</span></div>
			<input
				type="range"
				min={r.min}
				max={r.max}
				step="1"
				value={scrubValue}
				aria-label={scrub.kind === 'tax' ? 'Tax rate' : 'Speed'}
				oninput={(e) => scrub && apply(scrub.kind, Number(e.currentTarget.value))}
			/>
			<div class="scrub-ends"><span>{scrub.kind === 'tax' ? 'lower' : 'slower'}</span><span>{scrub.kind === 'tax' ? 'higher' : 'faster'}</span></div>
		</div>
	{/if}
	{#if toolState.lastToolFeedback}
		<div class="hud-feedback">{toolState.lastToolFeedback}</div>
	{/if}
</div>

<style>
	.game-hud {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 20;
		pointer-events: none;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.85rem;
		line-height: 1.35;
		color: #f4f4f0;
		background: rgba(8, 12, 20, 0.82);
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-radius: 6px;
		padding: 0.45rem 0.65rem;
		width: 20.5rem;
		box-sizing: border-box;
		backdrop-filter: blur(4px);
		transition: background-color 0.15s, border-color 0.15s, backdrop-filter 0.15s;
	}

	.game-hud.see-through {
		background: rgba(8, 12, 20, 0.12);
		border-color: rgba(255, 255, 255, 0.08);
		backdrop-filter: none;
		text-shadow:
			0 0 2px #000,
			0 0 3px #000,
			1px 1px 0 #000;
	}

	.hud-row {
		display: grid;
		gap: 0.5rem;
	}

	.hud-row-primary {
		grid-template-columns: 7.25rem 1fr;
		align-items: baseline;
	}

	.hud-meta {
		margin-top: 0.25rem;
		grid-template-columns: 1fr auto auto 1.35rem;
		align-items: center;
		font-size: 0.75rem;
		color: #dce4f8;
	}

	/*
	 * The HUD lets clicks through to the map, all but these: the money, the date, the name, the
	 * demand bars, the tax, the speed and the ?. Each keeps its own background when the HUD goes
	 * see-through, and lights up when pointed at.
	 */
	.hot {
		pointer-events: auto;
		margin: 0;
		padding: 0 0.25rem;
		border: 0;
		border-radius: 4px;
		background: transparent;
		color: inherit;
		font: inherit;
		text-align: inherit;
		cursor: pointer;
	}
	.hot:hover {
		background: rgba(255, 255, 255, 0.12);
	}
	.game-hud.see-through .hot:hover {
		background: rgba(8, 12, 20, 0.92);
		box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.2);
		text-shadow: none;
	}
	.scrub {
		position: fixed;
		z-index: 30;
		pointer-events: auto;
		padding: 0.35rem 0.55rem 0.3rem;
		border-radius: 6px;
		border: 1px solid rgba(255, 255, 255, 0.25);
		background: rgba(8, 12, 20, 0.95);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
		text-shadow: none;
		box-sizing: border-box;
	}
	.scrub input {
		width: 100%;
		margin: 0.25rem 0 0.1rem;
		accent-color: #5b92ff;
	}
	.scrub-head,
	.scrub-ends {
		display: flex;
		justify-content: space-between;
	}
	.scrub-value {
		font-weight: 700;
		color: #fff;
	}
	.scrub-ends {
		font-size: 0.65rem;
		opacity: 0.6;
	}
	.hud-help {
		justify-self: end;
		/* The ? in the middle of its circle, whatever the font's metrics. */
		display: inline-grid;
		place-items: center;
		text-align: center;
		box-sizing: border-box;
		width: 1.35rem;
		height: 1.35rem;
		padding: 0;
		border-radius: 50%;
		border: 1px solid rgba(255, 255, 255, 0.35);
		background: rgba(255, 255, 255, 0.08);
		color: inherit;
		font: inherit;
		font-weight: 700;
		line-height: 1;
		cursor: pointer;
	}
	.hud-help:hover,
	.game-hud.see-through .hud-help:hover {
		background: rgba(8, 12, 20, 0.92);
	}

	.hud-rci {
		display: flex;
		align-items: center;
	}

	.hud-funds,
	.hud-date,
	.hud-tax,
	.hud-speed {
		font-variant-numeric: tabular-nums;
	}

	.hud-date {
		text-align: right;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.hud-tax,
	/* One line always: a longer speed name widens the HUD rather than making it taller. */
	.hud-speed {
		text-align: right;
		white-space: nowrap;
	}

	.hud-feedback {
		margin-top: 0.35rem;
		padding-top: 0.3rem;
		border-top: 1px solid rgba(255, 255, 255, 0.2);
		font-size: 0.78rem;
		font-weight: 600;
		color: #ffc840;
	}

	.hud-funds {
		font-weight: 700;
		color: #9cf59c;
	}

	.paused {
		color: #ffb347;
	}
	/* With the palette closed, its toggle sits in the map's corner: the HUD moves over beside it. */
	.game-hud.beside-toggle {
		left: 2.6rem;
	}
</style>
