<script>
	/**
	 * Layer 4: a pie drawn and tracked. It opens where it is told (`at`, in client pixels), by a
	 * press (track until the button is let go) or already clicked, and tracks the window's pointer
	 * through the tracker (tracker.ts): the pointer's position from the centre, or under pointer
	 * lock its raw motion. The keypad picks by direction, 8 up and 5 the centre; Escape cancels.
	 *
	 * Pinned, it stays up and its slices take clicks themselves, and an empty slice is drawn as a
	 * dashed outline with `data-slot`, a place for an editor to drop an item.
	 *
	 * What is drawn is what is hit: once drawn, every label and list entry (`data-target`) is
	 * measured and given to the tracker as a target, so pointing at a label that reaches into the
	 * next slice picks that label, and a list inside a slice picks entry by entry.
	 */
	import { onDestroy, untrack } from 'svelte';
	import { CENTER, Tracker, hitDirection, itemOf, placeLabel, slicePath } from '../dist/index.js';

	/**
	 * @type {{
	 *   pie: import('../dist/index.js').Pie,
	 *   at: { x: number, y: number } | null,
	 *   pressed?: boolean,
	 *   pinned?: boolean,
	 *   policy?: Partial<import('../dist/index.js').Policy>,
	 *   radius?: number,
	 *   onchoose?: (id: string, item: import('../dist/index.js').Item | undefined) => void,
	 *   oncancel?: () => void,
	 *   onhighlight?: (id: string | null) => void
	 * }}
	 */
	let { pie, at, pressed = true, pinned = false, policy = {}, radius, onchoose, oncancel, onhighlight } = $props();

	/** @type {Tracker | null} */
	let tracker = null;
	let current = $state(/** @type {string | null} */ (null));
	let visible = $state(false);
	let frame = 0;
	/** @type {HTMLElement | undefined} */
	let root = $state();

	const labelRadius = $derived(pie.labels?.radius ?? 60);
	const drawRadius = $derived(radius ?? labelRadius + 44);
	const centerRadius = $derived(pie.shape.center.radius);

	/** Keypad digits as directions, 5 the centre. @type {Record<string, number | 'center'>} */
	const KEYPAD = { Numpad8: 0, Numpad9: 45, Numpad6: 90, Numpad3: 135, Numpad2: 180, Numpad1: 225, Numpad4: 270, Numpad7: 315, Numpad5: 'center' };

	function sync() {
		if (!tracker) return;
		if (tracker.current !== current) {
			current = tracker.current;
			onhighlight?.(current);
		}
		visible = pinned || tracker.visible;
	}

	/** @param {import('../dist/index.js').Outcome} outcome */
	function settle(outcome) {
		sync();
		if (!outcome) return;
		stop();
		if ('chosen' in outcome) onchoose?.(outcome.chosen, outcome.chosen === CENTER ? undefined : itemOf(pie, outcome.chosen));
		else oncancel?.();
	}

	/** @param {PointerEvent} e */
	function move(e) {
		if (!tracker || !at) return;
		if (document.pointerLockElement) tracker.motion(e.movementX, e.movementY, e.timeStamp);
		else tracker.pointer(e.clientX - at.x, e.clientY - at.y, e.timeStamp);
		sync();
	}

	/** @param {PointerEvent} e */
	function down(e) {
		if (!tracker || pinned) return;
		e.preventDefault();
		tracker.press(e.timeStamp);
		sync();
	}

	/** @param {PointerEvent} e */
	function up(e) {
		if (!tracker || pinned) return;
		e.preventDefault();
		settle(tracker.release(e.timeStamp));
	}

	/** @param {KeyboardEvent} e */
	function key(e) {
		if (!tracker) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			settle(tracker.cancel());
			return;
		}
		const d = KEYPAD[e.code];
		if (d === undefined) return;
		e.preventDefault();
		const id = d === 'center' ? (pie.shape.center.target ? CENTER : null) : hitDirection(pie.shape, d);
		if (id && (id === CENTER || (pie.items[id] && !pie.items[id]?.disabled))) {
			stop();
			onchoose?.(id, id === CENTER ? undefined : pie.items[id]);
		}
	}

	function tick() {
		if (!tracker) return;
		tracker.tick(performance.now());
		sync();
		if (!visible) frame = requestAnimationFrame(tick);
	}

	function start() {
		stop();
		if (!at) return;
		tracker = new Tracker(pie, policy);
		const t = performance.now();
		if (pressed && !pinned) tracker.press(t);
		else tracker.openClicked(t);
		sync();
		window.addEventListener('pointermove', move, true);
		window.addEventListener('pointerdown', down, true);
		window.addEventListener('pointerup', up, true);
		window.addEventListener('keydown', key, true);
		if (!visible) frame = requestAnimationFrame(tick);
	}

	function stop() {
		tracker = null;
		current = null;
		visible = false;
		cancelAnimationFrame(frame);
		window.removeEventListener('pointermove', move, true);
		window.removeEventListener('pointerdown', down, true);
		window.removeEventListener('pointerup', up, true);
		window.removeEventListener('keydown', key, true);
	}

	$effect(() => {
		// Opened, moved or given another pie: track afresh. Only those restart it; the tracker's
		// own state, which start writes, must not.
		void at;
		void pie;
		void pinned;
		untrack(start);
		return () => untrack(stop);
	});
	onDestroy(stop);

	// Once drawn, measure each label and list entry, from the centre, for the tracker.
	$effect(() => {
		if (!visible || !root || !at) return;
		const el = root;
		const origin = at;
		const f = requestAnimationFrame(() => {
			if (!tracker) return;
			tracker.targets = [...el.querySelectorAll('[data-target]')].map((t) => {
				const r = t.getBoundingClientRect();
				return { id: /** @type {HTMLElement} */ (t).dataset.target ?? '', x: r.left - origin.x, y: r.top - origin.y, w: r.width, h: r.height };
			});
		});
		return () => cancelAnimationFrame(f);
	});

	/** A slice, or an entry of its list, is the current one. @param {string} id */
	const lit = (id) => current === id || (!!current && current.startsWith(`${id}.`));

	/** A pinned slice or entry clicked. @param {string} id */
	function pick(id) {
		const item = itemOf(pie, id);
		if (!pinned || !item || item.disabled) return;
		onchoose?.(id, item);
	}
</script>

{#if at && visible}
	<div class={['pie', { pinned }]} style:left="{at.x}px" style:top="{at.y}px" role="menu" aria-label={pie.label ?? 'Pie menu'} bind:this={root}>
		<svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true">
			{#each pie.shape.slices as s (s.id)}
				{@const item = pie.items[s.id]}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
				<path
					d={slicePath(pie.shape, s, drawRadius)}
					data-slot={s.id}
					class={['slice', { current: lit(s.id), empty: !item, off: s.enabled === false || item?.disabled }]}
					onclick={() => pick(s.id)}
				/>
			{/each}
			<circle r={centerRadius} class={['center', { current: current === CENTER, target: pie.shape.center.target }]} />
		</svg>
		{#each pie.shape.slices as s (s.id)}
			{@const item = pie.items[s.id]}
			{#if item && (item.label || item.list?.length)}
				{@const p = placeLabel(s.direction, labelRadius, pie.labels?.rotate)}
				<!-- The label, then the slice's list, stacked away from the centre. -->
				<div
					class={['group', p.anchor, p.baseline]}
					style:left="{p.x}px"
					style:top="{p.y}px"
					style:transform={p.rotate ? `rotate(${p.rotate}deg)` : undefined}
				>
					{#if item.label}
						<!-- svelte-ignore a11y_click_events_have_key_events -->
						<span
							class={['label', { current: current === s.id, off: item.disabled }]}
							role="menuitem"
							tabindex="-1"
							aria-disabled={item.disabled || undefined}
							title={item.about}
							data-target={s.id}
							onclick={() => pick(s.id)}>{item.label}</span
						>
					{/if}
					{#each item.list ?? [] as entry, i (i)}
						<!-- svelte-ignore a11y_click_events_have_key_events -->
						<span
							class={['label', 'entry', { current: current === `${s.id}.${i}`, off: entry.disabled }]}
							role="menuitem"
							tabindex="-1"
							aria-disabled={entry.disabled || undefined}
							title={entry.about}
							data-target="{s.id}.{i}"
							onclick={() => pick(`${s.id}.${i}`)}>{entry.label}</span
						>
					{/each}
				</div>
			{/if}
		{/each}
		{#if pie.label}<span class="title">{pie.label}</span>{/if}
	</div>
{/if}

<style>
	.pie {
		/* Dark and translucent, so the wedges read over a light page or a dark screen alike. */
		--pie-fill: rgb(26 24 19 / 0.55);
		--pie-empty: rgb(26 24 19 / 0.25);
		--pie-edge: rgb(245 239 227 / 0.55);
		--pie-hot: rgb(245 198 106 / 0.7);
		--pie-label: #f4efe3;
		--pie-label-bg: rgb(26 24 19 / 0.88);
		position: fixed;
		width: 0;
		height: 0;
		z-index: 1000;
		pointer-events: none;
		font: 0.8rem/1.2 system-ui, sans-serif;
	}
	.pie.pinned {
		pointer-events: auto;
	}
	svg {
		position: absolute;
		left: -1px;
		top: -1px;
		overflow: visible;
	}
	.slice {
		fill: var(--pie-fill);
		stroke: var(--pie-edge);
		stroke-width: 1;
	}
	.slice.current {
		fill: var(--pie-hot);
	}
	.slice.empty {
		fill: var(--pie-empty);
		stroke-dasharray: 3 3;
	}
	.slice.off {
		opacity: 0.4;
	}
	.pinned .slice {
		cursor: pointer;
	}
	.center {
		fill: rgb(0 0 0 / 0.35);
		stroke: var(--pie-edge);
	}
	.center.target.current {
		fill: var(--pie-hot);
	}
	.label {
		white-space: nowrap;
		padding: 0.1rem 0.4rem;
		border-radius: 0.3rem;
		color: var(--pie-label);
		background: var(--pie-label-bg);
	}
	.label.current {
		outline: 2px solid rgb(245 198 106);
	}
	.label.off {
		opacity: 0.5;
	}
	/* Justified by direction (placeLabel): each group grows away from the centre from its point,
	   and turns, when rotated, about that point. At the top the list stacks upward, past the
	   label; elsewhere downward. */
	.group {
		position: absolute;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.group.start {
		align-items: flex-start;
	}
	.group.end {
		align-items: flex-end;
	}
	.group.middle {
		align-items: center;
	}
	.group.start.middle {
		translate: 0 -0.7em;
		transform-origin: 0 0.7em;
	}
	.group.end.middle {
		translate: -100% -0.7em;
		transform-origin: 100% 0.7em;
	}
	.group.middle.auto {
		flex-direction: column-reverse;
		translate: -50% -100%;
	}
	.group.middle.hanging {
		translate: -50% 0;
	}
	.label.entry {
		font-size: 0.75rem;
	}
	.pinned .label {
		pointer-events: auto;
		cursor: pointer;
	}
	.title {
		position: absolute;
		translate: -50% calc(-100% - 0.2rem);
		top: 0;
		color: var(--pie-label);
		font-size: 0.7rem;
		opacity: 0.8;
		white-space: nowrap;
	}
</style>
