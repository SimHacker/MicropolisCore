<script>
	/**
	 * Layer 4: a pie drawn and tracked. It opens where it is told (`at`, in client pixels), by a
	 * press (track until the button is let go) or already clicked, and tracks the window's pointer
	 * through the tracker (tracker.ts): the pointer's position from the centre, or under pointer
	 * lock its raw motion. From the keyboard: the arrows aim (two held together aim between them),
	 * Tab and Shift-Tab step through every choice, list entries too, Enter or Space chooses, the
	 * keypad picks by direction at once (8 up, 5 the centre), and Escape cancels. What is current
	 * is spoken to a screen reader, and its `about`, when it has one, is shown below the pie (the
	 * pie's `note` while nothing is current), so the menu explains itself as it is read. From top to
	 * bottom: the pie's name (`title`, on by default), the pie, the description. The pie keeps all
	 * three on screen, with the description's whole room reserved, so it never moves as the
	 * description changes. Near the window's edge it is drawn moved in, or with `edgeSlide` slides
	 * there, carrying the cursor with it so a gesture begun during the slide is kept.
	 *
	 * Letting go on information (or clicking it, or Enter) reads the whole of it aloud through a
	 * polite live region and `onread`, and the menu stays up, so a person listening can browse it
	 * item by item; submenus are marked `aria-haspopup`, information `aria-roledescription`.
	 *
	 * Choices are rounded white labels; information (an item's `info` or `readout`, the title,
	 * the description) is square and grey, so it never looks like something to choose. A newline
	 * in a label breaks it there. A label that opens a submenu ends with a small mark (`marks`:
	 * 🥧 for a pie, ☰ for a linear menu, nothing for a command by default; `false` for none).
	 *
	 * Pinned, it stays up and its slices take clicks themselves, and an empty slice is drawn as a
	 * dashed outline with `data-slot`, a place for an editor to drop an item.
	 *
	 * What is drawn is what is hit: once drawn, every label and list entry (`data-target`) is
	 * measured and given to the tracker as a target, so pointing at a label that reaches into the
	 * next slice picks that label, and a list inside a slice picks entry by entry.
	 *
	 * An item whose submenu is a pie opens it where the pointer is, laid out as the submenu says,
	 * whatever parent it was opened from: the same pie wherever it is reused, and dense, with no
	 * slice given up. Releasing in its centre (choosing nothing) pops it and goes back to the
	 * parent, again where the pointer is; Escape cancels the whole tree. With `backSlice`, a way
	 * back is also pinned opposite the direction it was chosen in (withBack), as Kando does. Only a
	 * choice with no submenu reaches `onchoose`.
	 */
	import { onDestroy, untrack } from 'svelte';
	import { BACK, CENTER, Tracker, colorVars, angleOf, hitDirection, hitTarget, isPie, itemOf, placeLabel, fitRadius, vectorOf, slicePath, whyDisabled, withBack } from '../dist/index.js';

	/** The mark after a label for what letting go on it does; `marks` replaces any of them, `false` drops them all. */
	const MARKS = { pie: '🥧', menu: '☰', command: '' };
	/**
	 * @type {{
	 *   pie: import('../dist/index.js').Pie,
	 *   at: { x: number, y: number } | null,
	 *   pressed?: boolean,
	 *   pinned?: boolean,
	 *   policy?: Partial<import('../dist/index.js').Policy>,
	 *   radius?: number,
	 *   edge?: number,
	 *   shadow?: { radius?: number, opacity?: number },
	 *   lock?: boolean,
	 *   backSlice?: boolean,
	 *   title?: boolean,
	 *   describe?: boolean,
	 *   edgeSlide?: boolean,
	 *   marks?: false | { pie?: string, menu?: string, command?: string },
	 *   layout?: import('../dist/index.js').LabelPolicy,
	 *   colors?: import('../dist/index.js').ColorProfile,
	 *   onchoose?: (id: string, item: import('../dist/index.js').Item | undefined) => void,
	 *   onread?: (id: string, item: import('../dist/index.js').Item | undefined) => void,
	 *   oncancel?: () => void,
	 *   onhighlight?: (id: string | null, item?: import('../dist/index.js').Item) => void
	 * }}
	 */
	let { pie, at, pressed = true, pinned = false, policy = {}, radius, edge, shadow = {}, lock = false, backSlice = false, title = true, describe = true, edgeSlide = false, marks = MARKS, layout = {}, colors, onchoose, onread, oncancel, onhighlight } = $props();

	/** @type {Tracker | null} */
	let tracker = null;
	/** @param {import('../dist/index.js').Item} item */
	const markOf = (item) => {
		if (!marks) return '';
		const m = { ...MARKS, ...marks };
		if (item.submenu) return isPie(item.submenu) ? m.pie : m.menu;
		return item.info || item.readout || item.disabled ? '' : m.command;
	};
	/** The submenus open, deepest last, each where it was opened. @type {{ pie: import('../dist/index.js').Pie, at: { x: number, y: number } }[]} */
	let path = $state([]);
	/** The pie shown: the deepest submenu open, or the menu itself. */
	const shown = $derived(path.length ? path[path.length - 1].pie : pie);
	const shownAt = $derived(path.length ? path[path.length - 1].at : at);
	/** Where the pointer last was, on the page. */
	let pointerAt = { x: 0, y: 0 };
	let current = $state(/** @type {string | null} */ (null));
	let visible = $state(false);
	/** How many notches the current item is pulled out. */
	let pulled = $state(0);
	/** Where its notches begin, along its slice. */
	let pullFrom = $state(0);
	let frame = 0;
	/** @type {HTMLElement | undefined} */
	let root = $state();

	/** The label radius `labels.fit` pushed out to, for this pie (null until measured, or without fit). */
	/** Raw, so it holds the pie itself, not a proxy of it, to compare with. @type {{ pie: unknown, radius: number } | null} */
	let fitted = $state.raw(null);
	const baseRadius = $derived(shown.labels?.radius ?? 60);
	const labelRadius = $derived(fitted && fitted.pie === shown ? fitted.radius : baseRadius);
	const drawRadius = $derived(radius ?? labelRadius + 44);
	const centerRadius = $derived(shown.shape.center.radius);
	/**
	 * How the pie is drawn, every pixel counting: no outline round the outside, since there is no
	 * edge out there (a flick goes as far as it likes); a short line on each boundary between
	 * slices, out from the centre that chooses nothing, because those lines are where moving the
	 * pointer changes what it chooses; the current slice lit just outside the centre; and a
	 * dark shadow under it all, solid out past the labels (`shadow.radius`, unless given) so the
	 * labels stand out against whatever is behind the pie, then fading out over a wider ring.
	 */
	const edgeEnd = $derived(edge ?? centerRadius + Math.max(12, (labelRadius - centerRadius) * 0.55));
	/**
	 * The shadow: solid out past most labels (`shadow.radius`, unless given), then fading out over
	 * a wide ring, so labels stand out deep in the dark and only the ends of long ones reach past it.
	 */
	const shadowFrom = $derived(shadow.radius ?? labelRadius + 64);
	const shadowTo = $derived(shadowFrom + 96);
	const shadowOpacity = $derived(shadow.opacity ?? 0.72);
	/**
	 * Lighter in the middle, so what is under the pie (the map, an overlay on it) shows through
	 * where the pointer aims; darkest out at the labels' ring, where it sets them off.
	 */
	const shadowCentre = $derived(shadowOpacity * 0.55);
	/** The gap between the labels and the title above them, and the description below. */
	const GAP = $derived(shown.linear ? 4 : 10);
	/** Linear menus: no slices or centre drawn, and only the items' boxes choose. */
	const linear = $derived(!!shown.linear);
	/** The description's most height and width: room for it is kept on screen even while it is shorter. */
	const DESC_MAX_H = 96;
	const DESC_MAX_W = 416;
	/** Where the labels' ring ends, above and below the centre, once measured. */
	let ring = $state({ top: -(labelRadius + 24), bottom: labelRadius + 24 });
	/** A point `r` out at `deg` degrees clockwise from up. @param {number} deg @param {number} r */
	const polar = (deg, r) => {
		const a = (deg * Math.PI) / 180;
		return { x: +(Math.sin(a) * r).toFixed(3), y: +(-Math.cos(a) * r).toFixed(3) };
	};
	/** The boundaries between slices: each slice's leading edge, unless it is the only one. */
	const edges = $derived(shown.shape.slices.length < 2 ? [] : shown.shape.slices.map((s) => s.direction - s.subtend / 2));
	/** The current slice, lit from the centre out to the end of the edges. One with nothing in it stays dark: there is nothing there to choose. */
	const litSlice = $derived(current && current !== CENTER ? shown.shape.slices.find((s) => (s.id === current || current.startsWith(`${s.id}.`)) && !!shown.items[s.id]) : undefined);
	/** A unique id for this pie's shadow gradient. */
	const shadowId = `pie-shadow-${Math.random().toString(36).slice(2, 9)}`;

	/** Keypad digits as directions, 5 the centre. @type {Record<string, number | 'center'>} */
	const KEYPAD = { Numpad8: 0, Numpad9: 45, Numpad6: 90, Numpad3: 135, Numpad2: 180, Numpad1: 225, Numpad4: 270, Numpad7: 315, Numpad5: 'center' };

	/** The item now showing what choosing it would do. @type {{ item: import('../dist/index.js').Item, n: number } | null} */
	let previewing = null;
	/** Show what an item would do, putting back what another did. @param {import('../dist/index.js').Item | undefined} item @param {number} n */
	function preview(item, n) {
		if (previewing && previewing.item !== item) unpreview();
		if (!item?.preview || item.disabled || previewing?.n === n) return;
		previewing = { item, n };
		item.preview(n);
	}
	function unpreview() {
		const was = previewing;
		previewing = null;
		was?.item.preview?.(null);
	}

	function sync() {
		if (!tracker) return;
		pulled = tracker.pulled;
		if (tracker.open) {
			const item = tracker.current && tracker.current !== CENTER ? itemOf(shown, tracker.current) : undefined;
			if (item?.pull) pullFrom = tracker.pullFrom(/** @type {string} */ (tracker.current));
			preview(item, pulled);
		}
		if (tracker.current !== current) {
			current = tracker.current;
			onhighlight?.(current, current ? itemOf(shown, current) : undefined);
		}
		visible = pinned || tracker.visible;
	}

	/**
	 * A choice, or a cancel. Released in a submenu's centre, choosing nothing goes back to its
	 * parent, as Don's ActiveX pies did (DoSuperPieMenu); Escape (`byKey`) closes them all.
	 * @param {import('../dist/index.js').Outcome} outcome @param {boolean} [byKey]
	 */
	function settle(outcome, byKey = false) {
		sync();
		if (!outcome) return;
		if ('read' in outcome) {
			readAloud(outcome.read);
			return;
		}
		// A tap item was tapped: the menu stays up for the next tap.
		if ('tapped' in outcome) return;
		if ('cancelled' in outcome && !byKey && path.length) outcome = { chosen: BACK };
		if ('chosen' in outcome) {
			const id = outcome.chosen;
			const item = id === CENTER ? undefined : itemOf(shown, id);
			// What it shows is what was chosen: it stays. The keypad chooses one it has not shown.
			if (item?.preview) {
				if (previewing?.item !== item) preview(item, 1);
				previewing = null;
			}
			if (id === BACK && path.length) {
				path = path.slice(0, -1).map((p, i, all) => (i === all.length - 1 ? { ...p, at: { ...pointerAt } } : p));
				if (!path.length) reopenRootAt = { ...pointerAt };
				start(false);
				return;
			}
			if (item && isPie(item.submenu)) {
				const slice = shown.shape.slices.find((s) => s.id === id.split('.')[0]);
				path = [...path, { pie: backSlice ? withBack(item.submenu, slice?.direction ?? 0) : item.submenu, at: { ...pointerAt } }];
				start(false);
				return;
			}
			stop();
			path = [];
			releaseLock();
			onchoose?.(id, item);
			return;
		}
		stop();
		path = [];
		releaseLock();
		oncancel?.();
	}

	/** Back at the top from a submenu: the menu itself, opened where the pointer is. @type {{ x: number, y: number } | null} */
	let reopenRootAt = $state(null);
	const rootAt = $derived(reopenRootAt ?? at);
	/**
	 * How far the pie shown is drawn from where it was opened, to keep its labels inside the
	 * window. The real pointer can't be moved, so while a press is held the tracker follows the
	 * pointer's motion, as if it had been warped to the drawn centre, and a ring shows where that
	 * is; once the pie is clicked up it follows the pointer's real place again, so a label is
	 * picked where it is drawn.
	 */
	let shift = $state({ x: 0, y: 0 });
	/** Where the pie shown is drawn. */
	const drawnAt = $derived.by(() => {
		const o = (path.length ? shownAt : rootAt) ?? at;
		return o ? { x: o.x + shift.x, y: o.y + shift.y } : null;
	});
	/** The pointer as the tracker has it, on the page, while it differs from the real one. */
	let virtualAt = $state(/** @type {{ x: number, y: number } | null} */ (null));
	let lastPointer = /** @type {{ x: number, y: number } | null} */ (null);
	/** The press that opened the pie is still held: the one press tracked by motion when shifted. */
	let opening = false;
	/**
	 * Pointer lock for the pie (`lock`, for a pie opened by a mouse press): the page takes the
	 * pointer as the pie opens, tracks pure motion from the drawn centre with a cursor of its own,
	 * so the pie can be drawn wherever it fits, and lets go when the pie closes, when the system
	 * pointer comes back where the press was (`home`, kept for drawing the way back, later).
	 * Refused, or lost to Escape, the pie goes on as it does without one.
	 */
	let lockedByPie = false;
	/** Where the press that opened the pie was, on the page. @type {{ x: number, y: number } | null} */
	let home = null;
	const lockedNow = () => typeof document !== 'undefined' && !!document.pointerLockElement;
	function takeLock() {
		if (lockedNow() || typeof document === 'undefined') return;
		const el = document.documentElement;
		try {
			const p = /** @type {any} */ (el.requestPointerLock)?.call(el);
			lockedByPie = true;
			p?.catch?.(() => (lockedByPie = false));
		} catch {
			lockedByPie = false;
		}
	}
	function releaseLock() {
		if (!lockedByPie) return;
		lockedByPie = false;
		if (typeof document !== 'undefined' && document.pointerLockElement === document.documentElement) document.exitPointerLock();
	}

	/** Under a lock the system's cursor is hidden at once, before any motion: draw the pie's own where the tracker has it. */
	function showCursor() {
		const o = drawnAt;
		if (tracker && o && lockedNow()) virtualAt = { x: o.x + tracker.x, y: o.y + tracker.y };
	}
	// The lock comes some time after it is asked for, and the pie may be moved in from an edge once measured.
	$effect(() => {
		void drawnAt;
		untrack(showCursor);
		document.addEventListener('pointerlockchange', showCursor);
		return () => document.removeEventListener('pointerlockchange', showCursor);
	});

	/** @param {PointerEvent} e */
	function move(e) {
		pointerAt = { x: e.clientX, y: e.clientY };
		const o = drawnAt;
		const last = lastPointer;
		lastPointer = { x: e.clientX, y: e.clientY };
		if (!tracker || !o) return;
		const isLocked = !!document.pointerLockElement;
		// Under a lock, pure motion from the drawn centre, with the pie's own cursor (the system's is
		// hidden): the pie can be anywhere and the motion never meets the screen's edge. Without one,
		// the real pointer, wherever the pie is drawn: one cursor, never two.
		if (isLocked) tracker.motion(e.movementX, e.movementY, e.timeStamp);
		else tracker.pointer(e.clientX - o.x, e.clientY - o.y, e.timeStamp);
		virtualAt = isLocked ? { x: o.x + tracker.x, y: o.y + tracker.y } : null;
		void last;
		sync();
	}

	/** A press, release or click while the pie is up is the pie's, not the page's under it. @param {Event} e */
	function swallow(e) {
		if (!tracker || pinned) return;
		e.preventDefault();
		e.stopPropagation();
	}

	/** The click the browser makes after the release that chose: the page under the pie doesn't get it either. */
	function swallowNextClick() {
		/** @param {Event} e */
		const eat = (e) => {
			e.preventDefault();
			e.stopPropagation();
			done();
		};
		const done = () => {
			window.removeEventListener('click', eat, true);
			clearTimeout(timer);
		};
		window.addEventListener('click', eat, true);
		const timer = setTimeout(done, 400);
	}

	/** @param {PointerEvent} e */
	function down(e) {
		if (!tracker || pinned) return;
		e.preventDefault();
		e.stopPropagation();
		tracker.press(e.timeStamp);
		sync();
	}

	/** @param {PointerEvent} e */
	function up(e) {
		if (!tracker || pinned) return;
		e.preventDefault();
		e.stopPropagation();
		opening = false;
		if (!lockedNow()) virtualAt = null;
		settle(tracker.release(e.timeStamp));
		if (!tracker) swallowNextClick();
	}

	/** The arrows held down, as directions, to aim between two of them. @type {Set<string>} */
	const arrows = new Set();
	/** @type {Record<string, [number, number]>} */
	const ARROWS = { ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0] };

	/** @param {KeyboardEvent} e */
	function keyUp(e) {
		arrows.delete(e.key);
	}

	/** @param {KeyboardEvent} e */
	function key(e) {
		if (!tracker) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			settle(tracker.cancel(), true);
			return;
		}
		if (ARROWS[e.key] && linear) {
			// Linear menus: the arrows step through the items, down and right on, up and left back.
			e.preventDefault();
			e.stopPropagation();
			tracker.step(e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1, e.timeStamp);
			sync();
			return;
		}
		if (ARROWS[e.key]) {
			e.preventDefault();
			e.stopPropagation();
			arrows.add(e.key);
			let x = 0;
			let y = 0;
			for (const a of arrows) {
				x += ARROWS[a][0];
				y += ARROWS[a][1];
			}
			if (x || y) tracker.aim(angleOf(x, y), e.timeStamp);
			sync();
			return;
		}
		if (e.key === 'Tab') {
			e.preventDefault();
			e.stopPropagation();
			tracker.step(e.shiftKey ? -1 : 1, e.timeStamp);
			sync();
			return;
		}
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			e.stopPropagation();
			settle(tracker.choose(e.timeStamp), true);
			return;
		}
		if ((e.key === '+' || e.key === '=' || e.key === '-') && current && itemOf(shown, current)?.pull) {
			e.preventDefault();
			e.stopPropagation();
			tracker.nudge(e.key === '-' ? -1 : 1);
			sync();
			return;
		}
		const d = KEYPAD[e.code];
		if (d === undefined) return;
		e.preventDefault();
		const id = d === 'center' ? (shown.shape.center.target ? CENTER : null) : hitDirection(shown.shape, d);
		if (id && (id === CENTER || (shown.items[id] && !shown.items[id]?.disabled))) settle({ chosen: id });
	}

	function tick() {
		if (!tracker) return;
		tracker.tick(performance.now());
		sync();
		if (!visible) frame = requestAnimationFrame(tick);
	}

	/** Track the pie shown afresh: pressed when opened by a press, clicked in a submenu. */
	function start(byPress = pressed) {
		stop();
		if (!at) return;
		shift = { x: 0, y: 0 };
		virtualAt = null;
		// Motion is counted from where the pie was opened: the press, or the pointer for a submenu.
		lastPointer = path.length || reopenRootAt ? { ...pointerAt } : { ...at };
		tracker = new Tracker(shown, policy);
		const t = performance.now();
		opening = byPress && !pinned;
		if (opening && !path.length && !reopenRootAt) {
			home = { ...at };
			if (lock) takeLock();
		}
		if (byPress && !pinned) tracker.press(t);
		else tracker.openClicked(t);
		sync();
		showCursor();
		window.addEventListener('pointermove', move, true);
		window.addEventListener('pointerdown', down, true);
		window.addEventListener('pointerup', up, true);
		window.addEventListener('keydown', key, true);
		window.addEventListener('keyup', keyUp, true);
		for (const t of ['mousedown', 'mouseup', 'click', 'auxclick', 'contextmenu']) window.addEventListener(t, swallow, true);
		if (!visible) frame = requestAnimationFrame(tick);
	}

	function stop() {
		unpreview();
		tracker = null;
		current = null;
		pulled = 0;
		visible = false;
		// Also run on the server, when a page rendered there is done with it: nothing to stop there.
		if (typeof window === 'undefined') return;
		cancelAnimationFrame(frame);
		window.removeEventListener('pointermove', move, true);
		window.removeEventListener('pointerdown', down, true);
		window.removeEventListener('pointerup', up, true);
		window.removeEventListener('keydown', key, true);
		window.removeEventListener('keyup', keyUp, true);
		for (const t of ['mousedown', 'mouseup', 'click', 'auxclick', 'contextmenu']) window.removeEventListener(t, swallow, true);
		arrows.clear();
	}

	$effect(() => {
		// Opened, moved or given another pie: track afresh. Only those restart it; the tracker's
		// own state, which start writes, must not.
		void at;
		void pie;
		void pinned;
		untrack(() => {
			path = [];
			reopenRootAt = null;
			start();
		});
		return () => untrack(stop);
	});
	onDestroy(() => {
		stop();
		releaseLock();
	});

	// Once drawn, measure each label and list entry, from the centre, for the tracker.
	$effect(() => {
		if (!visible || !root || !at) return;
		const el = root;
		const origin = drawnAt ?? at;
		// Measured again whenever the fitted radius changes it.
		const radiusNow = labelRadius;
		const f = requestAnimationFrame(() => {
			if (!tracker) return;
			// labels.fit: push the labels out until none overlap, then measure them where they land.
			const fit = shown.labels?.fit;
			if (fit && !linear) {
				const boxes = [.../** @type {NodeListOf<HTMLElement>} */ (el.querySelectorAll('.group[data-dir]'))].map((g) => {
					const r = g.getBoundingClientRect();
					const v = vectorOf(Number(g.dataset.dir));
					return { left: r.left - origin.x, right: r.right - origin.x, top: r.top - origin.y, bottom: r.bottom - origin.y, dx: v.x, dy: v.y };
				});
				const opts = typeof fit === 'object' ? fit : {};
				const want = fitRadius(boxes, radiusNow, baseRadius, opts);
				if (want !== radiusNow) {
					fitted = { pie: shown, radius: want };
					return;
				}
			}
			// The labels' ring: the title goes above it and the description below.
			const groups = [...el.querySelectorAll('.group')].map((t) => t.getBoundingClientRect());
			if (groups.length) {
				// Never inside the centre and its lines, even with nothing above or below them (a dropdown).
				const clear = linear ? -Infinity : edgeEnd;
				const top = Math.round(Math.min(-clear, ...groups.map((r) => r.top - origin.y)));
				const bottom = Math.round(Math.max(clear, ...groups.map((r) => r.bottom - origin.y)));
				if (top !== ring.top || bottom !== ring.bottom) ring = { top, bottom };
			}
			// Inside the window, once: the labels, the title above them, and the description's whole
			// room below them, whether or not it is showing, so a description appearing while the
			// pointer moves never needs the pie moved again.
			if (groups.length && !shift.x && !shift.y && !sliding && typeof innerWidth === 'number') {
				const m = 4;
				const t = el.querySelector('.title')?.getBoundingClientRect();
				// Room for a description only if this pie can show one: a pie with no notes or abouts
				// is kept on screen by its own labels, not moved in for a box it never draws.
				const describes = describe && (!!shown.note || Object.values(shown.items).some((it) => it?.about || (it?.disabled && it?.whyDisabled)));
				// Across, the description slides along the window's edge on its own (aboutShift), so
				// only its height counts here: the pie moves in for its labels and title alone.
				const rects = describes ? [...groups, { left: origin.x, right: origin.x, top: origin.y + ring.bottom + GAP, bottom: origin.y + ring.bottom + GAP + DESC_MAX_H }] : [...groups];
				if (t) rects.push({ left: origin.x - t.width / 2, right: origin.x + t.width / 2, top: origin.y + ring.top - GAP - t.height, bottom: origin.y + ring.top - GAP });
				const left = Math.min(...rects.map((r) => r.left));
				const right = Math.max(...rects.map((r) => r.right));
				const top = Math.min(...rects.map((r) => r.top));
				const bottom = Math.max(...rects.map((r) => r.bottom));
				const dx = left < m ? m - left : right > innerWidth - m ? innerWidth - m - right : 0;
				const dy = top < m ? m - top : bottom > innerHeight - m ? innerHeight - m - bottom : 0;
				if (dx || dy) {
					const to = { x: Math.round(dx), y: Math.round(dy) };
					if (edgeSlide) slideTo(to);
					else shift = to;
					return;
				}
			}
			tracker.targets = [...el.querySelectorAll('[data-target]')].map((t) => {
				const r = t.getBoundingClientRect();
				return { id: /** @type {HTMLElement} */ (t).dataset.target ?? '', x: r.left - origin.x, y: r.top - origin.y, w: r.width, h: r.height };
			});
		});
		return () => cancelAnimationFrame(f);
	});

	/**
	 * `edgeSlide`: instead of appearing moved in from the edge, the pie slides there. The tracker
	 * measures the pointer from the drawn centre, so the cursor slides with the pie, and motion
	 * made during the slide is kept: when it settles, the gesture is where the hand left it.
	 */
	let sliding = false;
	/** @param {{ x: number, y: number }} to */
	function slideTo(to) {
		sliding = true;
		const t0 = performance.now();
		const ms = 180;
		const step = (/** @type {number} */ now) => {
			const k = Math.min(1, (now - t0) / ms);
			const e = 1 - (1 - k) ** 3;
			shift = { x: Math.round(to.x * e), y: Math.round(to.y * e) };
			const o = drawnAt;
			if (tracker && o && lockedNow()) virtualAt = { x: o.x + tracker.x, y: o.y + tracker.y };
			if (k < 1 && tracker) requestAnimationFrame(step);
			else sliding = false;
		};
		requestAnimationFrame(step);
	}

	/** The title, and while a pull-out is pulled, what it is set to now, so the value shows where the eye is. */
	const titleText = $derived.by(() => {
		const item = current && current !== CENTER ? itemOf(shown, current) : undefined;
		return item?.pull?.text && pulled ? `${shown.label}: ${item.pull.text(pulled)}` : shown.label;
	});
	/** An item's label: a pull-out's says how far it is pulled. @param {import('../dist/index.js').Item | undefined} item @param {string} id */
	const labelOf = (item, id) => (item?.pull?.text && current === id && pulled ? item.pull.text(pulled) : item?.label);
	/** The current pull-out's notches, along its slice: those passed, and those still to come that are near. */
	const notches = $derived.by(() => {
		const item = current && current !== CENTER ? itemOf(shown, current) : undefined;
		const slice = item?.pull && shown.shape.slices.find((s) => s.id === current?.split('.')[0]);
		if (!item?.pull || !slice) return [];
		const { step, most = Infinity } = item.pull;
		return Array.from({ length: Math.max(0, Math.min(most, Math.floor(pulled) + Math.ceil(120 / step), 400) - 1) }, (_, i) => {
			const p = polar(slice.direction, pullFrom + (i + 1) * step);
			const [dx, dy] = [polar(slice.direction + 90, 1).x, polar(slice.direction + 90, 1).y];
			const w = (i + 2) % 10 && step < 10 ? 4 : 9;
			return { x1: p.x - dx * w, y1: p.y - dy * w, x2: p.x + dx * w, y2: p.y + dy * w, passed: i + 2 <= pulled };
		});
	});

	/** How far a smooth pull-out is out, drawn as a rod from the centre. */
	const rod = $derived.by(() => {
		const item = current && current !== CENTER ? itemOf(shown, current) : undefined;
		const slice = item?.pull?.smooth && shown.shape.slices.find((s) => s.id === current?.split('.')[0]);
		if (!item?.pull || !slice) return null;
		return { a: polar(slice.direction, centerRadius), b: polar(slice.direction, pulled <= 1 ? centerRadius + (pullFrom - centerRadius) * pulled : pullFrom + (pulled - 1) * item.pull.step) };
	});

	/**
	 * The description, kept inside the window: centred under the pie where it fits, else slid
	 * along the edge, so the pie itself is never moved in for it.
	 */
	let aboutEl = $state(/** @type {HTMLElement | null} */ (null));
	let aboutShift = $state(0);
	$effect(() => {
		void description;
		void drawnAt;
		void shift;
		const el = aboutEl;
		if (!el || typeof innerWidth !== 'number') return;
		const f = requestAnimationFrame(() => {
			const r = el.getBoundingClientRect();
			const m = 4;
			const left = r.left - aboutShift;
			const right = r.right - aboutShift;
			aboutShift = left < m ? m - left : right > innerWidth - m ? innerWidth - m - right : 0;
		});
		return () => cancelAnimationFrame(f);
	});

	/** What the current item says about itself. */
	// A disabled item says why it is, in place of what it would do (Item.whyDisabled).
	const about = $derived(current && current !== CENTER ? (whyDisabled(itemOf(shown, current)) || (itemOf(shown, current)?.about ?? '')) : '');
	/** What the description shows: the current item's, or the pie's note while nothing is current. */
	const description = $derived(about || (!current ? (shown.note ?? '') : ''));

	/** A slice, or an entry of its list, is the current one. @param {string} id */
	const lit = (id) => current === id || (!!current && current.startsWith(`${id}.`));

	/** A pinned slice or entry clicked: a choice, or an information item read aloud. @param {string} id */
	function pick(id) {
		const item = itemOf(shown, id);
		if (!pinned || !item || item.disabled) return;
		if ((item.info || item.readout) && !item.submenu) readAloud(id);
		else onchoose?.(id, item);
	}

	/**
	 * Where a slice's group sits on its point, as placeLabel says: across by its anchor, up and
	 * down by its justification, turning (when rotated) about the point; its items lined up
	 * along their flow. @param {import('../dist/index.js').Placement} p
	 */
	function groupStyle(p) {
		const x = { start: ['0', '0'], middle: ['-50%', '50%'], end: ['-100%', '100%'] }[p.anchor];
		const y = { first: ['-0.7em', '0.7em'], top: ['0', '0'], middle: ['-50%', '50%'], bottom: ['-100%', '100%'] }[p.justify];
		const rows = p.flow === 'up' || p.flow === 'down';
		const align = rows ? { start: 'flex-start', middle: 'center', end: 'flex-end' }[p.anchor] : { first: 'flex-start', top: 'flex-start', middle: 'center', bottom: 'flex-end' }[p.justify];
		return { translate: `${x[0]} ${y[0]}`, origin: `${x[1]} ${y[1]}`, align };
	}

	/** A label as spoken: its line breaks are only for the eye. @param {string | undefined} text */
	const said = (text) => (text ?? '').replace(/\s*\n\s*/g, ' ');
	/** What kind of item a screen reader is told it is on, after its label. @param {import('../dist/index.js').Item | undefined} item */
	const kindOf = (item) =>
		!item
			? ''
			: item.submenu
				? ', submenu'
				: item.info || item.readout
					? ', information'
					: item.disabled
						? ', unavailable'
						: item.radio || item.checked !== undefined
							? item.checked
								? ', checked'
								: ', not checked'
							: '';
	/** What is read aloud when an information item is let go on: the whole of it, label and description. */
	let reading = $state('');
	/**
	 * Read an information item aloud, all of it, through a live region (a screen reader, or the
	 * browser's own reader), and tell the page (`onread`), which can speak it its own way. The menu
	 * stays up, to go on browsing. @param {string} id
	 */
	function readAloud(id) {
		const item = itemOf(shown, id);
		const why = whyDisabled(item);
		const text = [said(item?.label), why ? `unavailable: ${why}` : item?.about].filter(Boolean).join('. ');
		// The same text twice in a row is not announced again; a trailing space that alternates makes it new.
		reading = reading === text ? `${text} ` : text;
		onread?.(id, item);
	}
</script>

{#if at && visible}
	{@const o = drawnAt ?? at}
	<div class={['pie', { pinned, linear }]} style={colorVars({ ...colors, ...shown.colors })} style:left="{o.x}px" style:top="{o.y}px" role="menu" aria-label={shown.label ?? 'Pie menu'} bind:this={root}>
		<svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" aria-hidden="true">
			<defs>
				<radialGradient id={shadowId} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={shadowTo}>
					<stop offset="0" style:stop-color="var(--pie-shadow)" stop-opacity={shadowCentre} />
					<stop offset={(0.55 * labelRadius) / shadowTo} style:stop-color="var(--pie-shadow)" stop-opacity={shadowCentre} />
					<stop offset={shadowFrom / shadowTo} style:stop-color="var(--pie-shadow)" stop-opacity={shadowOpacity} />
					<stop offset="1" style:stop-color="var(--pie-shadow)" stop-opacity="0" />
				</radialGradient>
			</defs>
			{#if !linear}<circle r={shadowTo} fill="url(#{shadowId})" class="shadow" />{/if}
			{#if pinned && !linear}
				<!-- Pinned, the slices take clicks; they are not drawn. -->
				{#each shown.shape.slices as s (s.id)}
					{@const item = shown.items[s.id]}
					<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
					<path d={slicePath(shown.shape, s, drawRadius)} data-slot={s.id} class={['hit', { off: !item || s.enabled === false || item?.disabled }]} onclick={() => pick(s.id)} />
				{/each}
			{/if}
			{#if litSlice && !linear}
				<path d={slicePath(shown.shape, litSlice, edgeEnd)} class="lit" />
			{/if}
			{#each linear ? [] : edges as deg, i (i)}
				{@const a = polar(deg, centerRadius)}
				{@const b = polar(deg, edgeEnd)}
				<line x1={a.x} y1={a.y} x2={b.x} y2={b.y} class="edge" />
			{/each}
			{#each notches as n, i (i)}<line x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} class={['notch', { passed: n.passed }]} />{/each}
			{#if rod}<line x1={rod.a.x} y1={rod.a.y} x2={rod.b.x} y2={rod.b.y} class="notch passed" />{/if}
			<circle r={linear ? 0 : centerRadius} class={['center', { current: current === CENTER, target: shown.shape.center.target }]} />

		</svg>
		{#each shown.shape.slices as s (s.id)}
			{@const item = shown.items[s.id]}
			{#if item && (item.label || item.list?.length)}
				{@const p = placeLabel(s.direction, labelRadius, shown.labels?.rotate, { ...layout, ...shown.labels, ...item.layout })}
				{@const g = groupStyle(p)}
				<!-- The label, then the slice's list, laid out away from the centre. -->
				<div
					class={['group', `flow-${p.flow}`]}
					data-dir={s.direction}
					style:left="{p.x}px"
					style:top="{p.y}px"
					style:translate={g.translate}
					style:transform-origin={g.origin}
					style:align-items={linear ? 'stretch' : g.align}
					style:transform={p.rotate ? `rotate(${p.rotate}deg)` : undefined}
				>
					{#if item.label}{@render choice(item, s.id, false)}{/if}
					{#each item.list ?? [] as entry, i (i)}{@render choice(entry, `${s.id}.${i}`, true)}{/each}
				</div>
			{/if}
		{/each}
		{#if title && shown.label}<span class="title" style:--t="{ring.top - GAP}px">{titleText}</span>{/if}
		{#if describe && description}
			<span bind:this={aboutEl} class={['about', { note: !about }]} style:--d="{ring.bottom + GAP}px" style:--dw="{DESC_MAX_W}px" style:--dh="{DESC_MAX_H}px" style:--ds="{aboutShift}px">{description}</span>
		{/if}
		<span class="spoken" aria-live="assertive">{current === CENTER ? 'Centre' : current ? `${said(labelOf(itemOf(shown, current), current))}${kindOf(itemOf(shown, current))}${about ? `. ${about}` : ''}` : ''}</span>
		<span class="spoken" aria-live="polite">{reading}</span>
	</div>
{/if}

<!-- One label or list entry: a command, information, a checkbox or a radio button, by its item. -->
{#snippet choice(/** @type {import('../dist/index.js').Item} */ it, /** @type {string} */ id, /** @type {boolean} */ entry)}
	{@const kind = it.radio ? 'menuitemradio' : it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<span
		class={['label', { entry, current: current === id, off: it.disabled, readout: it.readout, info: it.info || it.readout, wrap: it.wrap }]}
		role={kind}
		tabindex="-1"
		aria-checked={kind === 'menuitem' ? undefined : !!it.checked}
		style={colorVars(it.colors)}
		aria-disabled={it.disabled || undefined}
		aria-haspopup={it.submenu ? 'menu' : undefined}
		aria-roledescription={it.info || it.readout ? 'information' : undefined}
		title={whyDisabled(it) || it.about}
		data-target={id}
		onclick={() => pick(id)}
		>{#if kind !== 'menuitem'}<span class="state" aria-hidden="true">{it.radio ? (it.checked ? '◉' : '○') : it.checked ? '☑' : '☐'}</span>{/if}{labelOf(it, id)}{#if markOf(it)}<span class="mark" aria-hidden="true">{markOf(it)}</span>{/if}</span
	>
{/snippet}

<!-- Under a pointer lock the system's cursor is hidden: the pie's own, an arrow above everything. -->
{#if virtualAt}
	<svg class="virtual-pointer" width="13" height="20" viewBox="0 0 13 20" style:left="{virtualAt.x}px" style:top="{virtualAt.y}px" aria-hidden="true">
		<path d="M1 1 L1 16 L5 12 L8 19 L10 18 L7 11 L12 11 Z" fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round" />
	</svg>
{/if}

<style>
	.pie {
		/* A dark shadow, light lines, and black labels on white, so it reads over a light page or a
		   dark screen alike. */
		/* The noir profile (COLOR_PROFILES.noir); `colors` replaces any of them. */
		--pie-shadow: rgb(16 14 11);
		--pie-edge: rgb(245 239 227 / 0.8);
		--pie-hot: rgb(245 198 106 / 0.7);
		--pie-label: #111;
		--pie-label-bg: #fff;
		--pie-label-current: #111;
		--pie-label-current-bg: rgb(245 198 106);
		--pie-info: #111;
		--pie-info-bg: rgb(232 230 224);
		--pie-info-rule: rgb(17 17 17 / 0.55);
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
	.shadow {
		pointer-events: none;
	}
	.edge {
		stroke: var(--pie-edge);
		stroke-width: 1.5;
		stroke-linecap: round;
	}
	.notch {
		stroke: var(--pie-edge);
		stroke-width: 1.5;
		opacity: 0.45;
	}
	.notch.passed {
		stroke: var(--pie-hot);
		stroke-width: 3;
		opacity: 1;
	}
	.lit {
		fill: var(--pie-hot);
	}
	.virtual-pointer {
		position: fixed;
		z-index: 2147483647;
		pointer-events: none;
	}
	.hit {
		fill: transparent;
		cursor: pointer;
	}
	.hit.off {
		cursor: default;
	}
	.center {
		fill: none;
		stroke: var(--pie-edge);
		stroke-width: 1.5;
	}
	.center.target.current {
		fill: var(--pie-hot);
	}
	/* A newline in a label breaks the line there; nothing else wraps it. */
	.label {
		white-space: pre-line;
		width: max-content;
		padding: 0.1rem 0.4rem;
		border-radius: 0.3rem;
		color: var(--pie-label);
		background: var(--pie-label-bg);
	}
	.label.current {
		color: var(--pie-label-current);
		background: var(--pie-label-current-bg);
		outline: 2px solid var(--pie-label);
	}
	/* Information, not a choice (an `info` or `readout` item, the title, the description): square
	   corners, grey, a thin rule, beside the rounded white labels that can be chosen. */
	.label.info,
	.title,
	.about {
		border-radius: 0;
		color: var(--pie-info);
		background: var(--pie-info-bg);
		box-shadow: inset 0 0 0 1px var(--pie-info-rule);
	}
	.label.readout {
		font-variant-numeric: tabular-nums;
	}
	/* What letting go does: a submenu's mark after its label, small. */
	.mark {
		margin-left: 0.35em;
		font-size: 0.8em;
	}
	.label.wrap {
		white-space: normal;
		width: max-content;
		max-width: 18rem;
		line-height: 1.35;
	}
	.label.off {
		opacity: 0.5;
	}
	/* Justified by direction (placeLabel, groupStyle): each group grows away from the centre from
	   its point, and turns, when rotated, about that point. Its list runs down in rows, up at the
	   top, or with `flow: "away"` left or right in a row. */
	.group {
		position: absolute;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.group.flow-up {
		flex-direction: column-reverse;
	}
	.group.flow-right {
		flex-direction: row;
	}
	.group.flow-left {
		flex-direction: row-reverse;
	}
	/* A checkbox's or radio button's state, before its label. */
	.state {
		margin-right: 0.35em;
	}
	.label.entry {
		font-size: 0.75rem;
	}
	.pinned .label {
		pointer-events: auto;
		cursor: pointer;
	}
	/* The description, below the labels: smaller than the title, wide, and never taller than the
	   room kept for it on screen. */
	.about {
		position: absolute;
		left: 0;
		top: var(--d);
		translate: calc(-50% + var(--ds, 0px)) 0;
		width: max-content;
		max-width: min(var(--dw), calc(100vw - 8px));
		white-space: pre-line;
		max-height: var(--dh);
		overflow: hidden;
		padding: 0.2rem 0.5rem;
		color: var(--pie-label);
		font-size: 0.72rem;
		line-height: 1.35;
		text-align: center;
	}
	.about.note {
		text-align: left;
	}
	.spoken {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	/* The pie's name (`title`), large, above the top label with a gap, clear of the centre and its lines. */
	.title {
		position: absolute;
		left: 0;
		top: var(--t);
		translate: -50% -100%;
		padding: 0.15rem 0.55rem;
		color: var(--pie-label);
		font-size: 1.05rem;
		font-weight: 600;
		white-space: pre-line;
		width: max-content;
	}
	/* Linear menus: each list a panel, its items full width and left aligned, a soft drop shadow
	   in the profile's shadow colour in place of the pie's round one. */
	.linear .group {
		width: max-content;
		gap: 0;
		padding: 3px;
		border-radius: 0.35rem;
		background: var(--pie-label-bg);
		box-shadow: 0 6px 24px color-mix(in srgb, var(--pie-shadow) 55%, transparent);
	}
	.linear .label {
		width: auto;
		text-align: left;
		padding: 0.2rem 0.6rem;
		font-size: 0.85rem;
	}
	.linear .label.current {
		outline: none;
	}
</style>
