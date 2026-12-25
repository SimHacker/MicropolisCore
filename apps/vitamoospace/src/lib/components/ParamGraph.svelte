<script lang="ts">
	/**
	 * A parameter's values over the last eight seconds, oldest at the left, with the limits it moves
	 * between shaded. Drag in it: up and down sets the value (it holds still while you hold it, as
	 * Electropaint's sliders did), and left and right changes how fast it moves.
	 */
	import { onMount } from 'svelte';
	import type { MooShowStage } from 'mooshow';

	let { stage, key }: { stage: MooShowStage; key: string } = $props();

	let canvas: HTMLCanvasElement | undefined = $state();
	let drag: { x: number; rate: number } | null = null;

	function param() {
		return stage.production.params.find((p) => p.key === key);
	}

	function draw() {
		const c = canvas;
		const p = param();
		if (!c || !p) return;
		const dpr = window.devicePixelRatio || 1;
		const w = c.clientWidth, h = c.clientHeight;
		if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
			c.width = Math.round(w * dpr);
			c.height = Math.round(h * dpr);
		}
		const g = c.getContext('2d');
		if (!g) return;
		g.setTransform(dpr, 0, 0, dpr, 0, 0);
		g.clearRect(0, 0, w, h);
		const y = (v: number) => h - 2 - ((v - p.min) / (p.max - p.min || 1)) * (h - 4);
		g.fillStyle = 'rgba(120, 200, 255, 0.10)';
		g.fillRect(0, y(p.hi), w, y(p.lo) - y(p.hi));
		g.strokeStyle = 'rgba(120, 200, 255, 0.45)';
		g.setLineDash([3, 3]);
		g.beginPath();
		g.moveTo(0, y(p.hi)); g.lineTo(w, y(p.hi));
		g.moveTo(0, y(p.lo)); g.lineTo(w, y(p.lo));
		g.stroke();
		g.setLineDash([]);
		const hist = stage.paramHistory(key);
		if (hist.length > 1) {
			g.strokeStyle = '#7fdcff';
			g.lineWidth = 1.5;
			g.beginPath();
			const n = hist.length;
			const dx = w / 239;
			hist.forEach((v, i) => {
				const px = w - (n - 1 - i) * dx;
				if (i === 0) g.moveTo(px, y(v));
				else g.lineTo(px, y(v));
			});
			g.stroke();
		}
		g.fillStyle = drag ? '#ffd166' : '#ffffff';
		g.beginPath();
		g.arc(w - 3, y(p.value), 3, 0, Math.PI * 2);
		g.fill();
	}

	function valueAt(e: PointerEvent): number {
		const p = param()!;
		const r = canvas!.getBoundingClientRect();
		const u = 1 - (e.clientY - r.top - 2) / Math.max(1, r.height - 4);
		return p.min + Math.max(0, Math.min(1, u)) * (p.max - p.min);
	}

	function down(e: PointerEvent) {
		const p = param();
		if (!p || !canvas) return;
		canvas.setPointerCapture(e.pointerId);
		drag = { x: e.clientX, rate: p.rate };
		stage.holdParam(key, true);
		stage.setFormationParam(key, valueAt(e));
		e.preventDefault();
	}

	function move(e: PointerEvent) {
		if (!drag) return;
		stage.setFormationParam(key, valueAt(e));
		stage.setParamRate(key, drag.rate * Math.exp((e.clientX - drag.x) / 60));
	}

	function up(e: PointerEvent) {
		if (!drag) return;
		drag = null;
		canvas?.releasePointerCapture(e.pointerId);
		stage.holdParam(key, false);
	}

	onMount(() => {
		let raf = 0;
		const tick = () => {
			draw();
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});
</script>

<canvas
	bind:this={canvas}
	class="param-graph"
	title="Drag up and down to set the value, left and right to change its speed"
	onpointerdown={down}
	onpointermove={move}
	onpointerup={up}
	onpointercancel={up}
></canvas>

<style>
	.param-graph {
		display: block;
		width: 100%;
		height: 54px;
		margin: 2px 0 6px;
		background: rgba(0, 0, 0, 0.35);
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 4px;
		cursor: ns-resize;
		touch-action: none;
	}
</style>
