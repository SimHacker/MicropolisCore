<script lang="ts">
	/**
	 * The Infinite Jukebox's map, drawn as Paul Lamere's was: the piece's beats round a circle, each
	 * colored by its timbre, and every jump between two beats that sound alike as an arc across.
	 * The beat playing is lit, the jumps it could take now are brighter, and the last jump taken is
	 * green. Click a beat to go there at the next beat.
	 */
	import type { InfiniteSource } from '../dist/index.js';

	let { source, size = 260 }: { source: InfiniteSource | null; size?: number } = $props();

	let canvas = $state<HTMLCanvasElement | null>(null);
	let base: HTMLCanvasElement | null = null;
	let baseKey = '';
	let raf = 0;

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
		const s = size;
		if (canvas.width !== s * dpr) { canvas.width = canvas.height = s * dpr; baseKey = ''; }
		g.setTransform(1, 0, 0, 1, 0, 0);
		g.clearRect(0, 0, canvas.width, canvas.height);
		const st = source?.state();
		if (!st?.graph) {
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
		// The last jump, fading over four seconds.
		if (st.lastJump) {
			const ago = st.played - st.lastJump.played;
			const alpha = Math.max(0.25, 1 - ago / 4);
			g.lineWidth = 4;
			g.strokeStyle = `rgba(60,255,40,${alpha})`;
			arc(g, geo, st.lastJump.from, st.lastJump.to);
		}
		// The beat playing.
		if (st.beat >= 0 && st.beat < n) {
			const a = geo.ang(st.beat);
			const step = (2 * Math.PI) / n;
			g.beginPath();
			g.arc(geo.c, geo.c, geo.rOut + 1, a - step, a + step);
			g.arc(geo.c, geo.c, geo.rIn - 3, a + step, a - step, true);
			g.closePath();
			g.fillStyle = '#ffffff';
			g.fill();
		}
		g.fillStyle = 'rgba(255,255,255,0.75)';
		g.font = '11px system-ui, sans-serif';
		g.textAlign = 'center';
		const mm = (x: number) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
		g.fillText(`${st.jumps} jump${st.jumps === 1 ? '' : 's'} · ${mm(st.played)} played`, s / 2, s / 2 - 2);
		g.fillStyle = 'rgba(255,255,255,0.5)';
		g.fillText(st.ending ? 'heading for the ending' : `beat ${st.beat + 1} of ${n}`, s / 2, s / 2 + 13);
	}

	$effect(() => {
		raf = requestAnimationFrame(frame);
		return () => cancelAnimationFrame(raf);
	});

	function click(e: MouseEvent) {
		const st = source?.state();
		if (!st?.graph || !canvas) return;
		const r = canvas.getBoundingClientRect();
		const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
		const dist = Math.hypot(x, y) / (r.width / size);
		const geo = geometry(st.graph.beats, size);
		if (dist < geo.rIn - 12 || dist > geo.rOut + 6) return;
		let a = Math.atan2(y, x) + Math.PI / 2;
		if (a < 0) a += 2 * Math.PI;
		source?.goTo(Math.floor((a / (2 * Math.PI)) * st.graph.beats));
	}
</script>

<canvas
	bind:this={canvas}
	class="infinite-map"
	style="width: {size}px; height: {size}px"
	onclick={click}
	title="The Infinite Jukebox's map: the piece's beats round the circle, colored by their sound, and the jumps between beats that sound alike. Click a beat to go there."
></canvas>

<style>
	.infinite-map { display: block; margin: 0 auto; cursor: pointer; background: #000; border-radius: 50%; }
</style>
