<script lang="ts">
	// The R/C/I demand folded: three tiny bars, up for demand and down for none, in the gauge's colors.
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	const d = $derived.by(() => {
		void micropolisReactive.demandR;
		void micropolisReactive.demandC;
		void micropolisReactive.demandI;
		void micropolisReactive.cityTime;
		const m = micropolisReactive.attachedSimulator?.micropolis;
		const v = (m?.getDemands() as { res: number; com: number; ind: number } | undefined) ?? { res: 0, com: 0, ind: 0 };
		return [
			{ key: 'R', value: v.res, color: '#00e600' },
			{ key: 'C', value: v.com, color: '#3c5cff' },
			{ key: 'I', value: v.ind, color: '#ffff00' },
		];
	});
	const H = 7;
</script>

<svg class="summary-graphic" viewBox="0 0 30 {2 * H}" width="30" height="14" role="img" aria-label="Demand: {d.map((x) => `${x.key} ${Math.round(x.value * 100)}`).join(', ')}">
	<line x1="0" x2="30" y1={H} y2={H} stroke="currentColor" stroke-opacity="0.4" stroke-width="0.5" />
	{#each d as x, i (x.key)}
		{@const h = Math.min(1, Math.abs(x.value)) * H}
		<rect x={1 + i * 10} width="8" y={x.value >= 0 ? H - h : H} height={Math.max(0.5, h)} fill={x.color} />
	{/each}
</svg>
