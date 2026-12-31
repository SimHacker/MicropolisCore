<!--
  A stack's tiled host, as the OLPC version tiled its windows: one column beside the map, its
  panels one above another. A strip of the stack's panels opens and closes each; each open panel
  has a title bar to move it up or down or close it; the column's edge drags to resize it. The
  budget opens itself here when the year waits for it.
-->
<script lang="ts">
	import { tick, untrack } from 'svelte';
	import PieMenu from '@hyperties/pie/PieMenu.svelte';
	import { pie, type Item, type Pie } from '@hyperties/pie';
	import { pieCancelled, pieChosen, pieHighlight } from '$lib/micropolisSound.svelte';
	import { pieLock, pieOpen } from '$lib/piePointer.svelte';
	import type { PanelId } from './panelIds';
	import { budgetWaiting } from './budget.svelte';
	import { PANELS } from './registry';
	import { instantTip } from '$lib/quickTips.svelte';
	import { forgetPeek, registerScroller } from './stack.svelte';
	import { MAX_HEIGHT, MIN_HEIGHT, MIN_WIDTH, attention, move, moveTo, openNeighbour, reveal, setFolded, setHeight, setOpen, setShown, setWidth, stack, toggleOpen } from './stack.svelte';

	let column = $state<HTMLElement | null>(null);

	// The year waiting for its budget opens the budget.
	$effect(() => {
		if (budgetWaiting()) untrack(() => reveal('budget'));
	});

	// A panel asking to be seen is scrolled into view, flashed, and swells a little and settles
	// back, so the eye finds it: a scaling cousin of the earthquake's shake.
	let flashing = $state<string | null>(null);
	$effect(() => {
		const id = attention.panel;
		void attention.at;
		if (!id) return;
		void tick().then(() => {
			const el = column?.querySelector<HTMLElement>(`[data-stack-panel="${id}"]`);
			el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
			el?.animate([{ scale: '1' }, { scale: '1.035', offset: 0.4 }, { scale: '1' }], { duration: 650, easing: 'ease-in-out' });
			flashing = id;
			setTimeout(() => (flashing = null), 1200);
		});
	});

	/**
	 * The strip of panel buttons can be dragged shorter by the edge under it, down to hidden: the
	 * buttons scroll in what room is left, and the » stays in its corner. A click on the edge
	 * hides it or brings it back at its own height. Kept across visits.
	 */
	const STRIP_KEY = 'micropolis-strip-height';
	function savedStrip(): number | null {
		try {
			const n = Number(localStorage.getItem(STRIP_KEY));
			return localStorage.getItem(STRIP_KEY) !== null && Number.isFinite(n) && n >= 0 ? n : null;
		} catch {
			return null;
		}
	}
	let stripHeight = $state<number | null>(savedStrip());
	let strip = $state<HTMLElement | null>(null);
	let stripHeld = $state(false);
	function setStrip(h: number | null) {
		stripHeight = h === null ? null : Math.max(0, Math.round(h));
		try {
			if (stripHeight === null) localStorage.removeItem(STRIP_KEY);
			else localStorage.setItem(STRIP_KEY, String(stripHeight));
		} catch {
			/* private mode */
		}
	}
	/**
	 * A press on the strip's edge without a drag toggles it: "Release to Close" while it shows,
	 * "Release to Open" while it is hidden, and letting go closes it all the way or opens it to its
	 * own height. A drag resizes it instead, and the message goes.
	 */
	let stripRelease = $state<'open' | 'close' | null>(null);
	function startStrip(e: PointerEvent) {
		if (e.button !== 0 || !strip) return;
		e.preventDefault();
		const edge = e.currentTarget as HTMLElement;
		edge.setPointerCapture(e.pointerId);
		stripHeld = true;
		const startY = e.clientY;
		const from = strip.getBoundingClientRect().height;
		// Its own height: as tall as its buttons need, and no taller.
		const own = strip.scrollHeight;
		stripRelease = stripHeight === 0 ? 'open' : 'close';
		let moved = false;
		const move = (m: PointerEvent) => {
			if (!moved && Math.abs(m.clientY - startY) < 4) return;
			moved = true;
			stripRelease = null;
			const h = from + (m.clientY - startY);
			setStrip(h >= own ? null : h);
		};
		const up = () => {
			if (stripRelease === 'close') setStrip(0);
			else if (stripRelease === 'open') setStrip(null);
			stripRelease = null;
			stripHeld = false;
			edge.removeEventListener('pointermove', move);
			edge.removeEventListener('pointerup', up);
			edge.removeEventListener('pointercancel', up);
		};
		edge.addEventListener('pointermove', move);
		edge.addEventListener('pointerup', up);
		edge.addEventListener('pointercancel', up);
	}
	const stripLow = $derived(stripHeight !== null && stripHeight < 30);

	// The column's scroll, for a peek to put back; a scroll by hand forgets the peek.
	let panelsBox = $state<HTMLElement | null>(null);
	$effect(() => {
		registerScroller({ get: () => panelsBox?.scrollTop ?? 0, set: (top) => panelsBox?.scrollTo({ top, behavior: 'smooth' }) });
		return () => registerScroller(null);
	});

	// A panel's title bar opens a pie of what can be done to it: up and down, to the top or the
	// bottom, back to its own height, closed. Laid out clockwise from north, Up opposite Down.
	let panelPie = $state<{ id: PanelId; pie: Pie; at: { x: number; y: number }; pressed: boolean } | null>(null);

	function piePosition(id: PanelId): Pie {
		const first = openNeighbour(id, -1) < 0;
		const last = openNeighbour(id, 1) < 0;
		const i = stack.entries.findIndex((e) => e.panel === id);
		// A greyed item still says what it does, then why it is greyed and what would make it go.
		const item = (label: string, action: string, why: string | false, about: string): Item => ({
			label,
			action,
			about,
			...(why ? { disabled: true, whyDisabled: `${about}\n${why}` } : {}),
		});
		const atTop = first && 'Already at the top;\nmove a panel above it first';
		const atBottom = last && 'Already at the bottom;\nmove a panel below it first';
		const sizes = sizesOf(id);
		const now = stack.entries[i]?.height;
		const near = (h: number) => now !== undefined && Math.abs(now - h) <= 2;
		// Size, a submenu: Big up, Small down, its own size to the right, each greyed when it is so.
		const size = pie({ count: 4, first: 0, clockwise: true, label: 'Size', note: 'Make this panel bigger or smaller' }, [
			item('Big', 'big', near(sizes.big) && 'Already big;\nSmall or Own size makes it shorter', 'Taller, to see more of it'),
			item('Own size', 'fit', now === undefined && 'Already its own height;\nBig or Small changes it', 'Back to its own height'),
			item('Small', 'small', near(sizes.small) && 'Already small;\nBig or Own size makes it taller', 'Shorter, to make room for others'),
			undefined,
		]);
		/*
		 * Clockwise from north, eight: Up, with Top beside it above; Down, with Bottom beside it
		 * below; Close; and two submenus opposite each other, Size for this panel on the right,
		 * Panels for all of them on the left (the same menu of panels as the column's background,
		 * for when the panels cover it). The slot after Size is kept for what comes next.
		 */
		return pie({ count: 8, first: 0, clockwise: true, label: PANELS[id].title, note: `${PANELS[id].about}\nMove it, size it, or close it` }, [
			item('Up', 'up', atTop, 'Up past the panel above'),
			item('Close', 'close', false, 'Close this panel'),
			{ label: 'Size', about: 'Big, small, or its own size', submenu: size },
			stack.entries.find((e) => e.panel === id)?.folded
				? item('Unfold', 'fold', false, 'Show the panel again')
				: item('Fold', 'fold', false, 'Down to its header: hidden, but still working, so music plays on'),
			item('Down', 'down', atBottom, 'Down past the panel below'),
			item('Bottom', 'bottom', atBottom, 'To the bottom of the stack'),
			{ label: 'Panels', about: 'Open or close any panel', submenu: panelsMenu },
			item('Top', 'top', atTop, 'To the top of the stack'),
		]);
	}

	/**
	 * A panel's own height (as it lays itself out, unsized), noted whenever it is seen unsized, and
	 * the big and small sizes offered from it: about one and three quarters, and about half.
	 */
	const ownHeights: Partial<Record<PanelId, number>> = {};
	function bodyOf(id: PanelId): HTMLElement | null {
		return column?.querySelector<HTMLElement>(`[data-stack-panel="${id}"] .body`) ?? null;
	}
	function sizesOf(id: PanelId): { own: number; big: number; small: number } {
		const body = bodyOf(id);
		const entry = stack.entries.find((e) => e.panel === id);
		if (body && entry?.height === undefined) ownHeights[id] = body.getBoundingClientRect().height;
		const own = ownHeights[id] ?? entry?.height ?? 200;
		return { own, big: Math.round(Math.min(MAX_HEIGHT, own * 1.75)), small: Math.round(Math.max(MIN_HEIGHT + 20, own * 0.5)) };
	}
	/** After a resize, the panel scrolled to be seen whole, if it can be. */
	function showWhole(id: PanelId) {
		void tick().then(() =>
			column?.querySelector(`[data-stack-panel="${id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }),
		);
	}

	// The pointer is drawn above this pie while it is up (piePointer.svelte.ts).
	$effect(() => {
		if (panelPie) return pieOpen();
	});

	function openPanelPie(event: PointerEvent, id: PanelId) {
		if (event.button !== 0 && event.button !== 2) return;
		if ((event.target as HTMLElement).closest('button')) return;
		event.preventDefault();
		// Every move and the release come here, wherever the pointer goes, for the pie.
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
		panelPie = { id, pie: piePosition(id), at: { x: event.clientX, y: event.clientY }, pressed: true };
	}

	function keyPanelPie(event: KeyboardEvent, id: PanelId) {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		if (event.target !== event.currentTarget) return;
		event.preventDefault();
		const r = (event.currentTarget as HTMLElement).getBoundingClientRect();
		panelPie = { id, pie: piePosition(id), at: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, pressed: false };
	}

	function chosePanelAction(_id: string, item: Item | undefined) {
		const target = panelPie?.id;
		panelPie = null;
		if (!target || typeof item?.action !== 'string') return;
		pieChosen();
		switch (item.action) {
			case 'up':
				move(target, -1);
				break;
			case 'down':
				move(target, 1);
				break;
			case 'top':
				moveTo(target, 'top');
				break;
			case 'bottom':
				moveTo(target, 'bottom');
				break;
			case 'fit':
				setHeight(target, null);
				showWhole(target);
				break;
			case 'big':
				setHeight(target, sizesOf(target).big);
				showWhole(target);
				break;
			case 'small':
				setHeight(target, sizesOf(target).small);
				showWhole(target);
				break;
			default:
				// From the Panels submenu: open or close that panel.
				if (item.action.startsWith('toggle:')) toggleOpen(item.action.slice(7) as PanelId);
				break;
			case 'fold':
				setFolded(target, !stack.entries.find((e) => e.panel === target)?.folded);
				break;
			case 'close':
				setOpen(target, false);
				break;
		}
	}

	function cancelledPanelPie() {
		panelPie = null;
		pieCancelled();
	}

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

	/** How far past its narrowest the column is crushed before letting go closes it. */
	const CLOSE_PAST = 60;
	/** How far out a press at its narrowest has to pull to become a resize, not a close. */
	const PULL_TO_RESIZE = 6;
	/** What letting go now does: open the column, close it, or nothing (a resize). Shown on it. */
	let releaseTo = $state<'open' | 'close' | null>(null);
	/** The edge is held: pressed on it or the background, or pulled from the screen's side. */
	let edgeHeld = $state(false);

	/**
	 * Drag the column's left edge (or its background) to set its width. At its narrowest a press
	 * says "Release to Close" at once, and letting go closes it: a click there toggles it. Pulled
	 * out, it resizes instead. Wider, crushing it well past its narrowest arms the close. Closed,
	 * it opens again at the width it had before the drag.
	 */
	function startResize(event: PointerEvent, fromBackground = false) {
		edgeHeld = true;
		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);
		const startX = event.clientX;
		const startY = event.clientY;
		const startWidth = stack.width;
		const atNarrowest = startWidth <= MIN_WIDTH && !fromBackground;
		releaseTo = atNarrowest ? 'close' : null;
		let moved = false;
		const onMove = (e: PointerEvent) => {
			if (!moved && Math.abs(e.clientX - startX) < 4) return;
			moved = true;
			const wanted = startWidth + (startX - e.clientX);
			releaseTo = atNarrowest ? (wanted > MIN_WIDTH + PULL_TO_RESIZE ? null : 'close') : wanted < MIN_WIDTH - CLOSE_PAST ? 'close' : null;
			setWidth(wanted);
		};
		const onUp = () => {
			target.removeEventListener('pointermove', onMove);
			target.removeEventListener('pointerup', onUp);
			target.removeEventListener('pointercancel', onUp);
			if (releaseTo === 'close') {
				setWidth(startWidth);
				setShown(false);
			}
			releaseTo = null;
			edgeHeld = false;
			// A click on the background, not a drag: the menu of panels, where it was clicked.
			if (fromBackground && !moved) panelsPie = { at: { x: startX, y: startY }, pressed: false };
		};
		target.addEventListener('pointermove', onMove);
		target.addEventListener('pointerup', onUp);
		target.addEventListener('pointercancel', onUp);
	}

	/**
	 * Pressing the column's empty background is pressing its edge: drag left and right to make it
	 * wider or narrower, or crush it closed. Panels, chips and the strip keep their own presses.
	 */
	function grabBackground(event: PointerEvent) {
		const t = event.target as HTMLElement;
		if (t !== event.currentTarget && !t.classList.contains('panels') && !t.closest('.panels-space')) return;
		event.preventDefault();
		// The right button: the menu of panels, pressed, at once.
		if (event.button === 2) {
			(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
			panelsPie = { at: { x: event.clientX, y: event.clientY }, pressed: true };
			return;
		}
		if (event.button !== 0) return;
		startResize(event, true);
	}

	/**
	 * The menu of panels: every panel, in the column's order clockwise from the top, each checked
	 * when it is open; choosing one opens or closes it. On the column's background: a click, or the
	 * right button. As many slices as there are panels, evened out (the pie adds an empty one).
	 */
	let panelsPie = $state<{ at: { x: number; y: number }; pressed: boolean } | null>(null);
	const panelsMenu = $derived(
		pie(
			{
				count: stack.entries.length,
				first: 0,
				clockwise: true,
				label: 'Panels',
				note: 'Check a panel to open it,\nuncheck to close it',
				// So many labels crowd: an even count however many panels there are, and the labels
				// pushed out until none overlap.
				evenify: 'always',
				labels: { radius: 60, fit: true },
			},
			stack.entries.map((e): Item => ({
				label: PANELS[e.panel].title,
				action: `toggle:${e.panel}`,
				checked: e.open,
				about: `${e.open ? 'Close' : 'Open'} ${PANELS[e.panel].title}\n${PANELS[e.panel].about}`,
			})),
		),
	);
	function chosePanelsItem(_id: string, item: Item | undefined) {
		panelsPie = null;
		pieChosen();
		const id = typeof item?.action === 'string' ? item.action.replace(/^toggle:/, '') : '';
		if (id) toggleOpen(id as PanelId);
	}
	function cancelledPanelsPie() {
		panelsPie = null;
		pieCancelled();
	}
	$effect(() => {
		if (panelsPie) return pieOpen();
	});

	/**
	 * Press the edge of the closed column: it comes out at its narrowest, saying "Release to Open",
	 * and letting go leaves it open: a click opens it. Pulled further, it follows the pull.
	 */
	function startOpen(event: PointerEvent) {
		if (stack.shown) return;
		edgeHeld = true;
		const target = event.currentTarget as HTMLElement;
		target.setPointerCapture(event.pointerId);
		const startX = event.clientX;
		setWidth(MIN_WIDTH);
		setShown(true);
		releaseTo = 'open';
		const onMove = (e: PointerEvent) => {
			setWidth(Math.max(MIN_WIDTH, startX - e.clientX));
		};
		const onUp = () => {
			target.removeEventListener('pointermove', onMove);
			target.removeEventListener('pointerup', onUp);
			target.removeEventListener('pointercancel', onUp);
			releaseTo = null;
			edgeHeld = false;
		};
		target.addEventListener('pointermove', onMove);
		target.addEventListener('pointerup', onUp);
		target.addEventListener('pointercancel', onUp);
	}
</script>

<!-- Closed, the column leaves a thin edge along the screen's side to pull it out by. -->
<div class="grip" class:active={edgeHeld} class:open={stack.shown} role="separator" aria-orientation="vertical" aria-label="Pull out the panels" title="Pull out the panels" onpointerdown={startOpen}></div>

{#if stack.shown}
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<aside class="stack" class:closing={releaseTo === 'close'} class:opening={releaseTo === 'open'} style:width="{stack.width}px" aria-label="{stack.name} panels" bind:this={column} onpointerdown={grabBackground}>
		{#if releaseTo}
			<div class="release" role="status">Release<br />to<br />{releaseTo === 'open' ? 'Open' : 'Close'}</div>
		{/if}
		<div
			class="resize"
		class:active={edgeHeld}
			role="separator"
			aria-orientation="vertical"
			aria-label="Resize panels"
			onpointerdown={startResize}
		></div>
		<nav class="strip" class:hidden={stripHeight === 0} class:releasing={stripRelease === 'close'} aria-label="Panels" data-shake bind:this={strip} style:height={stripHeight !== null ? `${stripHeight}px` : null}>
			<span class="corner" aria-hidden="true"></span>
			<button
				type="button"
				class="pie-button"
				use:instantTip={"The panel pie: every panel around the pointer, checked when open. Flick toward one to open or close it.\n• Click a panel's name here to open or close it.\n• Press a panel's title bar for its own pie: move it, size it, close it.\n• Drag this column's edge or empty background to make it wider; drag or click it closed for more map.\n• Click the city's name, money, date or bars at the top to peek at a panel; click again to put it away.\n• Right-click empty space here for this pie anywhere."}
				aria-label="Open the panel pie"
				onpointerdown={(e) => {
					e.preventDefault();
					// Every move and the release come here, wherever the pointer goes, for the pie.
					e.currentTarget.setPointerCapture(e.pointerId);
					panelsPie = { at: { x: e.clientX, y: e.clientY }, pressed: true };
				}}
				oncontextmenu={(e) => e.preventDefault()}
				onkeydown={(e) => {
					if (e.key !== 'Enter' && e.key !== ' ') return;
					e.preventDefault();
					const r = e.currentTarget.getBoundingClientRect();
					panelsPie = { at: { x: r.left + r.width / 2, y: r.top + r.height / 2 }, pressed: false };
				}}>🥧</button
			>
			{#each stack.entries as e (e.panel)}
				<button type="button" class="chip" aria-pressed={e.open} onclick={() => toggleOpen(e.panel)}>{PANELS[e.panel].title}</button>
			{/each}
		</nav>
		{#if stripRelease}
			<div class="strip-release" class:opening={stripRelease === 'open'} role="status">Release to {stripRelease === 'open' ? 'Open' : 'Close'}</div>
		{/if}
		<div
			class="strip-edge"
			class:active={stripHeld}
			role="separator"
			aria-orientation="horizontal"
			aria-label="Make the panel buttons shorter or taller"
			title="Click to hide the panel buttons or bring them back; drag to make them shorter or taller"
			onpointerdown={startStrip}
		></div>
		<div class="panels" class:strip-low={stripLow} bind:this={panelsBox} onwheel={forgetPeek}>
			{#each stack.entries as e, i (e.panel)}
				{#if e.open}
					{@const info = PANELS[e.panel]}
					<!-- Every panel shakes in an earthquake but Eggs, which holds still under the hand that is making the quake, as a pie does. -->
					<section class="panel" data-shake={e.panel !== 'egg' || undefined} class:flash={flashing === e.panel} data-stack-panel={e.panel} aria-label={info.title}>
						<header
							role="button"
							tabindex="0"
							aria-haspopup="menu"
							aria-label="{info.title}: panel menu"
							title="Press for the panel's pie: up, down, top, bottom, fit, close"
							onpointerdown={(ev) => openPanelPie(ev, e.panel)}
							onkeydown={(ev) => keyPanelPie(ev, e.panel)}
							oncontextmenu={(ev) => ev.preventDefault()}
						>
							<button type="button" class="fold" title={e.folded ? 'Unfold' : 'Fold to the header: hidden, but still working, so music plays on'} aria-label="{e.folded ? 'Unfold' : 'Fold'} {info.title}" aria-expanded={!e.folded} onclick={() => setFolded(e.panel, !e.folded)}>{e.folded ? '▸' : '▾'}</button>
							<h2>{info.title}</h2>
							{#if e.folded && info.summary}<span class="summary"><info.summary /></span>{/if}
							<button type="button" class="close" title="Close" aria-label="Close {info.title}" onclick={() => setOpen(e.panel, false)}>×</button>
						</header>
						<div class="body" class:sized={e.height !== undefined} class:folded={e.folded} style:height={e.height !== undefined && !e.folded ? `${e.height}px` : null}>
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
			<div class="panels-space" aria-hidden="true">Click here for the menu of panels</div>
		</div>
	</aside>
{/if}

<!-- One toggle, always in the top right corner, the same size open or closed: only its arrow turns. -->
<button
	type="button"
	class="toggle"
	data-shake
	aria-expanded={stack.shown}
	title={stack.shown ? 'Hide the panels' : 'Show the panels'}
	aria-label={stack.shown ? 'Hide the panels' : 'Show the panels'}
	onclick={() => setShown(!stack.shown)}>{stack.shown ? '»' : '«'}</button
>

{#if panelsPie}
	<PieMenu
		pie={panelsMenu}
		at={panelsPie.at}
		pressed={panelsPie.pressed}
		lock={pieLock && panelsPie.pressed}
		onchoose={chosePanelsItem}
		oncancel={cancelledPanelsPie}
		onhighlight={(_id, item) => pieHighlight(item)}
	/>
{/if}

{#if panelPie}
	<PieMenu
		pie={panelPie.pie}
		at={panelPie.at}
		pressed={panelPie.pressed}
		lock={pieLock && panelPie.pressed}
		onchoose={chosePanelAction}
		oncancel={cancelledPanelPie}
		onhighlight={(_id, item) => pieHighlight(item)}
	/>
{/if}

<style>
	/* The panels tile beside the map: the map ends where they begin, so nothing of it is hidden
	   and its edge autoscroll works. Hidden, they take no room at all. */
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
	.stack.closing {
		border-left: 2px dashed var(--mp-accent-border, #e0a030);
	}
	.stack.opening {
		border-left: 2px dashed var(--mp-accent, #5b92ff);
	}
	.stack.opening .release {
		color: var(--mp-accent, #8ab8ff);
	}
	.stack.closing > :not(.release):not(.resize),
	.stack.opening > :not(.release):not(.resize) {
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
		font-weight: 600;
		letter-spacing: 0.03em;
		line-height: 1.3;
		text-align: center;
		color: var(--mp-accent-border, #e0a030);
		background: rgba(8, 12, 20, 0.35);
		pointer-events: none;
	}
	.grip {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		width: 6px;
		z-index: 24;
		cursor: ew-resize;
		touch-action: none;
		background: linear-gradient(to left, rgba(138, 184, 255, 0.35), transparent);
	}
	.grip:hover,
	.grip.active {
		background: rgba(138, 184, 255, 0.95);
		box-shadow: 0 0 12px 3px rgba(91, 146, 255, 0.6);
	}
	/* Open, the column covers it; it stays, so a pull that opened the column keeps its pointer. */
	.grip.open {
		background: none;
		z-index: 0;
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
	/* The buttons flow round the » in the top corner and use the width under it. */
	.strip {
		flex: none;
		display: block;
		font-size: 0;
		padding: 0.4rem 0.15rem 0.15rem 0.4rem;
		box-sizing: border-box;
		overflow-y: auto;
		border-bottom: 1px solid var(--mp-panel-border, #3a3a52);
	}
	/* About to close: dimmed, as a column about to close is. */
	.strip.releasing > * {
		opacity: 0.35;
		filter: grayscale(0.6);
	}
	.strip.hidden {
		padding: 0;
		border-bottom: 0;
	}
	/* The edge under the strip: drag it to make the strip shorter or taller. */
	.strip-edge {
		flex: none;
		height: 7px;
		margin: -3px 0 -4px;
		position: relative;
		z-index: 2;
		cursor: ns-resize;
		touch-action: none;
	}
	.strip-edge:hover,
	.strip-edge.active {
		background: linear-gradient(to bottom, transparent, rgba(138, 184, 255, 0.95) 40%, rgba(138, 184, 255, 0.95) 60%, transparent);
		box-shadow: 0 0 10px 2px rgba(91, 146, 255, 0.5);
	}
	/* Room at the bottom of the panels, always there to click on for the menu of panels. */
	.panels-space {
		flex: none;
		min-height: 4.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.7rem;
		opacity: 0.35;
		cursor: context-menu;
		user-select: none;
	}
	.panels-space:hover {
		opacity: 0.6;
	}
	/* What letting go of the strip's edge will do, over the top of the column. */
	.strip-release {
		position: absolute;
		top: 0.4rem;
		left: 0.4rem;
		right: 2.6rem;
		z-index: 4;
		padding: 0.25rem 0.5rem;
		border-radius: 5px;
		border: 2px dashed var(--mp-accent-border, #e0a030);
		background: rgba(8, 12, 20, 0.92);
		color: var(--mp-accent-border, #e0a030);
		font-weight: 600;
		text-align: center;
		pointer-events: none;
	}
	.strip-release.opening {
		border-color: var(--mp-accent, #5b92ff);
		color: var(--mp-accent, #8ab8ff);
	}
	/* With the strip pulled low, the first panel's title bar leaves the » its corner. */
	.panels.strip-low > :global(.panel:first-child header) {
		padding-right: 2.6rem;
	}
	.strip .corner {
		float: right;
		width: 2.2rem;
		height: 1.8rem;
	}
	/* The pie button, as on the tool palette's title: big and bold enough to read at a glance. */
	.strip .pie-button {
		display: inline-block;
		vertical-align: middle;
		margin: 0 0.25rem 0.25rem 0;
		padding: 0 0.1rem;
		font-size: 1.3rem;
		line-height: 1;
		background: none;
		border: 0;
		cursor: pointer;
		filter: saturate(1.4) drop-shadow(0 0 2px rgba(255, 200, 64, 0.45));
	}
	.strip .pie-button:hover {
		filter: saturate(1.6) drop-shadow(0 0 4px rgba(255, 200, 64, 0.8));
	}
	.chip {
		display: inline-block;
		vertical-align: middle;
		margin: 0 0.25rem 0.25rem 0;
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
		cursor: context-menu;
		touch-action: none;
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
		text-align: left;
		white-space: nowrap;
	}
	/* Folded: the body is hidden but kept, so what it plays (the Jukebox's video) plays on. */
	.body.folded {
		height: 0;
		min-height: 0;
		padding: 0;
		overflow: hidden;
		visibility: hidden;
	}
	/* A folded panel's summary in its header: a line or a tiny picture, never more than a line high. */
	.summary {
		flex: 1;
		min-width: 0;
		margin-left: 0.6rem;
		display: flex;
		align-items: center;
		gap: 4px;
		font-size: 0.72rem;
		opacity: 0.85;
		overflow: hidden;
		white-space: nowrap;
	}
	.summary :global(.summary-text) {
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.fold {
		width: 1.1rem;
		height: 1.3rem;
		padding: 0;
		font-size: 0.75rem;
		border: 0;
		background: transparent;
		color: inherit;
		opacity: 0.7;
		cursor: pointer;
	}
	.fold:hover {
		opacity: 1;
	}
	/* The × keeps the right end; the name stays at the left, after the fold arrow, as in an outline. */
	.close {
		margin-left: auto;
		width: 1.3rem;
		height: 1.3rem;
		padding: 0;
		font-size: 0.8rem;
		border: 0;
		border-radius: 3px;
		background: transparent;
		color: inherit;
		opacity: 0.6;
		cursor: pointer;
	}
	.close:hover {
		opacity: 1;
		background: rgba(255, 255, 255, 0.08);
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
	/* A sized body's content fills it and may shrink with it: the graph and the demand bars grow
	   and shrink, the message list stops at the panel; what cannot shrink scrolls. */
	.body.sized > :global([data-panel-body]) {
		flex: 1 1 auto;
		min-height: 0;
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
	.toggle {
		position: absolute;
		top: 0.4rem;
		right: 0.4rem;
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

	/* The edge lights up under the pointer, and stays lit while it is held or dragged. */
	.resize:hover,
	.resize.active {
		background: linear-gradient(to right, transparent, rgba(138, 184, 255, 0.95) 45%, rgba(138, 184, 255, 0.95) 55%, transparent);
		box-shadow: 0 0 10px 2px rgba(91, 146, 255, 0.55);
	}
</style>
