<script lang="ts">
	/**
	 * The Infinite Jukebox's map, drawn as Paul Lamere's was: the piece's beats round a circle, each
	 * colored by its timbre, and every jump between two beats that sound alike as an arc across.
	 * The beat playing is lit, the jumps it could take now are brighter, and the last jump taken is
	 * green. Click a beat to go there at the next beat.
	 *
	 * Press in the middle to jump soon. A small circle round the press is the first exit: let go in
	 * it and it plays on to the next beat it can jump from and takes that beat's best jump. Each
	 * light ring further out is one exit more, the second, third and on, round the circle
	 * clockwise; which way you pull does not matter, only how far. The exits counted are drawn as
	 * you pull, the one picked brightest. Exits passed while you hold are not taken, and the count
	 * starts from where it is when you let go. The jump asked for is drawn dashed in yellow until
	 * it sounds.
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
	/** The circle round the press that means the next exit, and each ring past it one more, in CSS pixels. */
	const INNER = 14;
	const PULL = 16;
	/** The pointer's place while pulling, for drawing the rings round the press. */
	let at = { x: 0, y: 0 };
	/** A press in the middle, being pulled out: where it began, and which exit it picks. */
	let pull = $state<{ x: number; y: number; nth: number } | null>(null);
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
		// The exits counted while pulling out from the middle, the one picked brightest; or the jump
		// asked for, until it is taken.
		const beatsTo = (b: number) => (b - st.beat + n) % n;
		if (pull && source) {
			// The rings round the press: the inner circle for the next exit, a ring for each one more.
			const r = canvas.getBoundingClientRect();
			const k = side / (r.width || side);
			const px = (pull.x - r.left) * k, py = (pull.y - r.top) * k;
			const dx = (at.x - pull.x) * k, dy = (at.y - pull.y) * k;
			g.fillStyle = pull.nth === 1 ? 'rgba(255,220,40,0.25)' : 'rgba(255,255,255,0.08)';
			g.beginPath();
			g.arc(px, py, INNER * k, 0, 2 * Math.PI);
			g.fill();
			// The band the pointer is in, filled.
			if (pull.nth > 1) {
				g.fillStyle = 'rgba(255,220,40,0.18)';
				g.beginPath();
				g.arc(px, py, (INNER + (pull.nth - 1) * PULL) * k, 0, 2 * Math.PI);
				g.arc(px, py, (INNER + (pull.nth - 2) * PULL) * k, 0, 2 * Math.PI, true);
				g.fill();
			}
			const rings = Math.max(pull.nth + 2, 4);
			for (let i = 0; i < rings; i++) {
				// The band the pointer is in is the one between rings nth-2 and nth-1: those two lit.
				const lit = i === pull.nth - 1 || i === pull.nth - 2;
				g.lineWidth = lit ? 1.6 : 1;
				g.strokeStyle = lit ? 'rgba(255,220,40,0.8)' : 'rgba(255,255,255,0.4)';
				g.beginPath();
				g.arc(px, py, (INNER + i * PULL) * k, 0, 2 * Math.PI);
				g.stroke();
			}
			g.lineWidth = 1;
			g.strokeStyle = 'rgba(255,255,255,0.35)';
			g.beginPath();
			g.moveTo(px, py);
			g.lineTo(px + dx, py + dy);
			g.stroke();
			g.fillStyle = 'rgb(255,220,40)';
			g.font = 'bold 12px system-ui, sans-serif';
			g.textAlign = 'center';
			g.textBaseline = 'middle';
			g.fillText(String(pull.nth), px + dx, py + dy - 12);
			const plan = source.exits(source.nextBeat(), pull.nth);
			plan.forEach((x, i) => {
				const picked = i === plan.length - 1;
				g.lineWidth = picked ? 4 : 1.5;
				g.strokeStyle = picked ? 'rgba(255,220,40,0.95)' : 'rgba(255,220,40,0.35)';
				arc(g, geo, x.from, x.to);
			});
			const pick = plan[plan.length - 1];
			if (pick) {
				const a = geo.ang(pick.from);
				g.beginPath();
				g.arc(geo.c + (geo.rOut + geo.rIn) / 2 * Math.cos(a), geo.c + (geo.rOut + geo.rIn) / 2 * Math.sin(a), Math.max(3, (geo.rOut - geo.rIn) * 0.4), 0, 2 * Math.PI);
				g.fillStyle = 'rgb(255,220,40)';
				g.fill();
			}
		} else if (st.soon) {
			g.lineWidth = 3;
			g.setLineDash([6, 4]);
			g.strokeStyle = 'rgba(255,220,40,0.9)';
			arc(g, geo, st.soon.from, st.soon.to);
			g.setLineDash([]);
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
		if (pull && source) {
			const plan = source.exits(source.nextBeat(), pull.nth);
			const pick = plan[plan.length - 1];
			c2 = pick ? `exit ${plan.length} · in ${beatsTo(pick.from)}` : 'no exit';
		} else if (st.soon) c2 = `jump in ${beatsTo(st.soon.from)}`;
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
			pull = { x: e.clientX, y: e.clientY, nth: 1 };
			at = { x: e.clientX, y: e.clientY };
			canvas?.setPointerCapture(e.pointerId);
			e.preventDefault();
		} else ringPress = w.ring;
	}

	function move(e: PointerEvent) {
		if (!pull) return;
		at = { x: e.clientX, y: e.clientY };
		const d = Math.hypot(e.clientX - pull.x, e.clientY - pull.y);
		const nth = d < INNER ? 1 : 2 + Math.floor((d - INNER) / PULL);
		if (nth !== pull.nth) pull = { ...pull, nth };
	}

	function up(e: PointerEvent) {
		if (pull) {
			const nth = pull.nth;
			pull = null;
			source?.jumpSoon(nth);
			return;
		}
		if (!ringPress) return;
		ringPress = false;
		const w = where(e);
		if (w?.ring) source?.goTo(w.beat);
	}

	function cancel() {
		pull = null;
		ringPress = false;
	}
</script>

<div class="infinite-room" bind:clientWidth={room}>
<canvas
	bind:this={canvas}
	class="infinite-map"
	style="width: {side}px; height: {side}px"
	onpointerdown={down}
	onpointermove={move}
	onpointerup={up}
	onpointercancel={cancel}
	title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat on the ring to go there. Press in the middle to jump at the next place it can; pull out from there to pick a later one, one more each step out."
></canvas>
{#if line1}<div class="infinite-caption"><b>{line1}</b> · {line2}</div>{/if}
</div>

<style>
	.infinite-room { width: 100%; min-width: 0; }
	.infinite-map { touch-action: none; display: block; margin: 0 auto; cursor: pointer; background: #000; border-radius: 50%; }
	/* One line, its height fixed: what it says changes while you pull, and nothing under the pointer may move. */
	.infinite-caption { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; height: 1.3em; margin-top: 3px; text-align: center; font-size: 11px; line-height: 1.3; opacity: 0.85; font-variant-numeric: tabular-nums; }
	.infinite-caption b { font-weight: 600; }
</style>
