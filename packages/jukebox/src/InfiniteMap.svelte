<script lang="ts">
	/**
	 * The Infinite Jukebox's map, drawn as Paul Lamere's was: the piece's beats round a circle, each
	 * colored by its timbre, and every jump between two beats that sound alike as an arc across.
	 * The beat playing is lit, the jumps it could take now are brighter, and the last jump taken is
	 * green. Click a beat to go there at the next beat.
	 *
	 * Tap the middle to jump soon: it plays on to the next beat it can jump from and takes that
	 * beat's best jump. Tap again before it jumps and it waits for the exit after that, and so on.
	 * Press and hold the middle to cancel it. While a jump is asked for, a yellow pointer stands
	 * at the beat it will jump from, its arc dashed to where it lands.
	 */
	import type { InfiniteSource } from '../dist/index.js';

	let { source, size = 260 }: { source: InfiniteSource | null; size?: number } = $props();

	let canvas = $state<HTMLCanvasElement | null>(null);
	/** The room it has: it shrinks to fit a narrow panel, up to `size`. */
	let room = $state(0);
	const side = $derived(Math.max(80, Math.floor(room ? Math.min(size, room) : size)));
	let base: HTMLCanvasElement | null = null;
	let baseKey = '';
	let raf = 0;
	/** The caption under the circle: jumps and time played, and the beat. */
	let line1 = $state('');
	let line2 = $state('');
	/** How long a press in the middle is held to cancel the jump asked for, in milliseconds. */
	const HOLD_MS = 450;
	/** A press in the middle: when it began, and whether it was held long enough to cancel. */
	let press: { t: number; cancelled: boolean } | null = null;
	let holdTimer: ReturnType<typeof setTimeout> | null = null;
	/** A press on the ring: a click there goes to its beat. */
	let ringPress = false;

	const geometry = (n: number, s: number) => {
		const c = s / 2;
		const rOut = s / 2 - 2;
		const rIn = rOut - Math.max(8, s * 0.06);
		const ang = (i: number) => -Math.PI / 2 + (2 * Math.PI * (i + 0.5)) / n;
		return { c, rOut, rIn, ang };
	};

	function rgba(hex: string, a: number): string {
		const v = parseInt(hex.slice(1), 16);
		return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`;
	}

	function arc(g: CanvasRenderingContext2D, geo: ReturnType<typeof geometry>, i: number, j: number) {
		const r = geo.rIn - 1;
		const ai = geo.ang(i), aj = geo.ang(j);
		const x1 = geo.c + r * Math.cos(ai), y1 = geo.c + r * Math.sin(ai);
		const x2 = geo.c + r * Math.cos(aj), y2 = geo.c + r * Math.sin(aj);
		// The control point toward the middle, nearer the rim for beats close together.
		let d = Math.abs(ai - aj);
		if (d > Math.PI) d = 2 * Math.PI - d;
		const pull = 0.15 + 0.5 * (1 - d / Math.PI);
		const mx = geo.c + ((x1 + x2) / 2 - geo.c) * pull, my = geo.c + ((y1 + y2) / 2 - geo.c) * pull;
		g.beginPath();
		g.moveTo(x1, y1);
		g.quadraticCurveTo(mx, my, x2, y2);
		g.stroke();
	}

	/** The parts that do not move: the ring of beats and every jump. */
	function drawBase(st: NonNullable<ReturnType<InfiniteSource['state']>>, s: number, dpr: number) {
		const graph = st.graph!;
		base = document.createElement('canvas');
		base.width = base.height = s * dpr;
		const g = base.getContext('2d')!;
		g.scale(dpr, dpr);
		const n = graph.beats;
		const geo = geometry(n, s);
		g.lineWidth = 1;
		// Each beat's best jump, each pair once: every jump at once is a blur.
		const best = new Map<number, [number, number, number]>();
		for (const jp of graph.jumps) {
			const b = best.get(jp[0]);
			if (!b || jp[2] > b[2]) best.set(jp[0], jp);
		}
		const pairs = new Set<string>();
		for (const [i, j, q] of best.values()) {
			const k = i < j ? `${i}:${j}` : `${j}:${i}`;
			if (pairs.has(k)) continue;
			pairs.add(k);
			const grad = g.createLinearGradient(geo.c + geo.rIn * Math.cos(geo.ang(i)), geo.c + geo.rIn * Math.sin(geo.ang(i)), geo.c + geo.rIn * Math.cos(geo.ang(j)), geo.c + geo.rIn * Math.sin(geo.ang(j)));
			grad.addColorStop(0, rgba(graph.colors?.[i] ?? '#888888', 0.25 + 0.45 * q));
			grad.addColorStop(1, rgba(graph.colors?.[j] ?? '#888888', 0.25 + 0.45 * q));
			g.strokeStyle = grad;
			arc(g, geo, i, j);
		}
		const step = (2 * Math.PI) / n;
		for (let i = 0; i < n; i++) {
			const a = geo.ang(i);
			g.beginPath();
			g.arc(geo.c, geo.c, geo.rOut, a - step / 2, a + step / 2 + 0.002);
			g.arc(geo.c, geo.c, geo.rIn, a + step / 2 + 0.002, a - step / 2, true);
			g.closePath();
			g.fillStyle = graph.colors?.[i] ?? '#888';
			g.fill();
		}
	}

	let failed = '';
	function frame() {
		raf = requestAnimationFrame(frame);
		try {
			draw();
		} catch (err) {
			// Said once per kind of failure, not sixty times a second.
			const msg = (err as Error).message;
			if (msg !== failed) { failed = msg; console.error('Infinite Jukebox map:', err); }
		}
	}

	function draw() {
		if (!canvas) return;
		const g = canvas.getContext('2d');
		if (!g) return;
		const dpr = window.devicePixelRatio || 1;
		const s = side;
		if (canvas.width !== s * dpr) { canvas.width = canvas.height = s * dpr; baseKey = ''; }
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.clearRect(0, 0, canvas.width, canvas.height);
		const st = source?.state();
		if (!st?.graph) {
			line1 = line2 = '';
			g.scale(dpr, dpr);
			g.fillStyle = 'rgba(255,255,255,0.5)';
			g.font = '12px system-ui, sans-serif';
			g.textAlign = 'center';
			g.fillText(source ? 'No map for this piece' : 'Play one of our pieces', s / 2, s / 2);
			return;
		}
		const key = `${st.beatTimes.length}:${st.graph.jumps.length}:${st.graph.colors?.[0]}:${s}:${dpr}`;
		if (key !== baseKey || !base) { drawBase(st, s, dpr); baseKey = key; }
		g.drawImage(base!, 0, 0);
		g.scale(dpr, dpr);
		const n = st.graph.beats;
		const geo = geometry(n, s);
		// The jumps it could take from the beat coming up.
		g.lineWidth = 1.6;
		for (const [i, j] of st.graph.jumps) {
			if (i !== st.beat + 1) continue;
			g.strokeStyle = 'rgba(255,255,255,0.55)';
			arc(g, geo, i, j);
		}
		const beatsTo = (b: number) => (b - st.beat + n) % n;
		if (st.soon) {
			// The jump asked for: its arc dashed, and a pointer at the ring at the beat it jumps from.
			g.lineWidth = 3;
			g.setLineDash([6, 4]);
			g.strokeStyle = 'rgba(255,220,40,0.95)';
			arc(g, geo, st.soon.from, st.soon.to);
			g.setLineDash([]);
			const a = geo.ang(st.soon.from);
			const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 120);
			const tip = geo.rIn - 1, len = Math.max(14, s * 0.09), half = Math.max(6, s * 0.035);
			const ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
			const bx = geo.c + (tip - len) * ux, by = geo.c + (tip - len) * uy;
			g.beginPath();
			g.moveTo(geo.c + tip * ux, geo.c + tip * uy);
			g.lineTo(bx + half * vx, by + half * vy);
			g.lineTo(bx - half * vx, by - half * vy);
			g.closePath();
			g.fillStyle = `rgba(255,220,40,${pulse})`;
			g.fill();
			g.strokeStyle = '#000';
			g.lineWidth = 1.5;
			g.stroke();
			const d = geo.ang(st.soon.to);
			g.beginPath();
			g.arc(geo.c + (geo.rIn - 4) * Math.cos(d), geo.c + (geo.rIn - 4) * Math.sin(d), 4, 0, 2 * Math.PI);
			g.fillStyle = 'rgb(255,220,40)';
			g.fill();
		}
		// Holding the middle: a ring filling round it, cancelling the jump when full.
		if (press && !press.cancelled && st.soon) {
			const f = Math.min(1, (performance.now() - press.t) / HOLD_MS);
			g.lineWidth = 4;
			g.strokeStyle = 'rgba(255,90,60,0.9)';
			g.beginPath();
			g.arc(geo.c, geo.c, Math.max(12, s * 0.08), -Math.PI / 2, -Math.PI / 2 + f * 2 * Math.PI);
			g.stroke();
		}
		// The last jump, fading over four seconds.
		if (st.lastJump) {
			const ago = st.played - st.lastJump.played;
			const alpha = Math.max(0.25, 1 - ago / 4);
			g.lineWidth = 4;
			g.strokeStyle = `rgba(60,255,40,${alpha})`;
			arc(g, geo, st.lastJump.from, st.lastJump.to);
		}
		// The beat playing: a hand from the middle, like a clock's, and a bright mark on the ring.
		if (st.beat >= 0 && st.beat < n) {
			const a = geo.ang(st.beat);
			g.lineWidth = 2;
			g.strokeStyle = 'rgba(255,255,255,0.9)';
			g.beginPath();
			g.moveTo(geo.c + geo.rIn * 0.35 * Math.cos(a), geo.c + geo.rIn * 0.35 * Math.sin(a));
			g.lineTo(geo.c + (geo.rIn - 2) * Math.cos(a), geo.c + (geo.rIn - 2) * Math.sin(a));
			g.stroke();
			g.beginPath();
			g.arc(geo.c + (geo.rOut + geo.rIn) / 2 * Math.cos(a), geo.c + (geo.rOut + geo.rIn) / 2 * Math.sin(a), Math.max(3.5, (geo.rOut - geo.rIn) * 0.5 + 1), 0, 2 * Math.PI);
			g.fillStyle = '#ffffff';
			g.fill();
			g.strokeStyle = '#000';
			g.lineWidth = 1.5;
			g.stroke();
		}
		// The count and the beat, under the circle (the caption below), so nothing covers the arcs.
		const mm = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
		const c1 = `${st.jumps} jump${st.jumps === 1 ? '' : 's'} · ${mm(st.played)} played`;
		let c2 = st.ending ? 'heading for the ending' : `beat ${st.beat + 1} of ${n}`;
		if (st.soon) c2 = `jump in ${beatsTo(st.soon.from)}`;
		if (c1 !== line1) line1 = c1;
		if (c2 !== line2) line2 = c2;
	}

	$effect(() => {
		raf = requestAnimationFrame(frame);
		return () => cancelAnimationFrame(raf);
	});

	/** Where a pointer is on the map: its distance from the middle in the map's own units, and the beat under it on the ring. */
	function where(e: PointerEvent) {
		const st = source?.state();
		if (!st?.graph || !canvas) return null;
		const r = canvas.getBoundingClientRect();
		const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
		const dist = Math.hypot(x, y) / (r.width / side);
		const geo = geometry(st.graph.beats, side);
		let a = Math.atan2(y, x) + Math.PI / 2;
		if (a < 0) a += 2 * Math.PI;
		const beat = Math.floor((a / (2 * Math.PI)) * st.graph.beats);
		return { dist, beat, middle: dist < geo.rIn - 12, ring: dist >= geo.rIn - 12 && dist <= geo.rOut + 6 };
	}

	function down(e: PointerEvent) {
		if (e.button !== 0) return;
		const w = where(e);
		if (!w) return;
		if (w.middle) {
			press = { t: performance.now(), cancelled: false };
			canvas?.setPointerCapture(e.pointerId);
			e.preventDefault();
			if (holdTimer) clearTimeout(holdTimer);
			holdTimer = setTimeout(() => {
				holdTimer = null;
				if (!press) return;
				press.cancelled = true;
				source?.cancelJumpSoon();
			}, HOLD_MS);
		} else ringPress = w.ring;
	}

	function up(e: PointerEvent) {
		if (press) {
			if (holdTimer) clearTimeout(holdTimer);
			holdTimer = null;
			const tap = !press.cancelled;
			press = null;
			if (tap) source?.jumpLater();
			return;
		}
		if (!ringPress) return;
		ringPress = false;
		const w = where(e);
		if (w?.ring) source?.goTo(w.beat);
	}

	function cancel() {
		if (holdTimer) clearTimeout(holdTimer);
		holdTimer = null;
		press = null;
		ringPress = false;
	}
</script>

<div class="infinite-room" bind:clientWidth={room}>
<canvas
	bind:this={canvas}
	class="infinite-map"
	style="width: {side}px; height: {side}px"
	onpointerdown={down}
	onpointerup={up}
	onpointercancel={cancel}
	title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat on the ring to go there. Tap the middle to jump at the next place it can, again for the one after; press and hold to cancel."
></canvas>
{#if line1}<div class="infinite-caption"><b>{line1}</b> · {line2}</div>{/if}
</div>

<style>
	.infinite-room { width: 100%; min-width: 0; }
	.infinite-map { touch-action: none; display: block; margin: 0 auto; cursor: pointer; background: #000; border-radius: 50%; }
	/* One line, its height fixed: what it says changes as you tap, and nothing under the pointer may move. */
	.infinite-caption { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; height: 1.3em; margin-top: 3px; text-align: center; font-size: 11px; line-height: 1.3; opacity: 0.85; font-variant-numeric: tabular-nums; }
	.infinite-caption b { font-weight: 600; }
</style>
