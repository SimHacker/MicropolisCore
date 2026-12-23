<!--
  Eggs: hidden things (egg.ts). Zap runs SimCity's hidden cellular automata: Melt runs the city
  together, Eco makes patterns that crawl; while one runs, its controls show under it (the flow,
  the tile map offset, the speed, the edges, a 🎲 where a random value is worth trying), and
  its button turns into Stop, which goes back to the city simulation. Money has SimCity's FUND cheat and plain gifts. Mayhem
  has every disaster at once and the mega earthquake.
-->
<script lang="ts">
	import './panel.css';
	import { commandBus } from '$lib/commands';
	import { instantTip } from '$lib/quickTips.svelte';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { EDGES, FLOW_MAX, GIFTS, OFFSETS, RULES, STEPS_MAX, egg as eggNow, onEgg, readEgg, type MeltEdges, type MeltRule } from '$lib/egg';

	/** The eggs' state, kept here as a rune: egg.ts is plain so its commands run in the CLI too. */
	let egg = $state({ ...eggNow });
	$effect(() => onEgg((e) => (egg = e)));
	$effect(() => readEgg(micropolisReactive.simulator));

	let said = $state('');

	/** The mega earthquake's tooltip: the browser's own, slow to appear, which the slow rise gives it time to. */
	const MEGA_APOLOGY = [
		'An apology.',
		'Nothing in physics can stop an earthquake halfway, and we regret any impression to the contrary. Press this button again while it shakes and the earthquake stops at once, as if nothing had happened, except for everything it broke and set on fire.',
		'We make this concession to reality for the sake of usability and accessibility. As Will Wright said of SimCity, "I just kind of optimized for game play."',
		"Any suggestion that a ruler who promises total annihilation, starts it, calls it off halfway and declares a great victory has anything to do with President Trump's war in Iran is fake news. Totally false. Very unfair. Many people are saying so. Nobody has ever stopped an earthquake better.",
	].join('\n\n');
	const run = async (id: string, args: Record<string, unknown> = {}) => {
		const r = await commandBus.dispatch(id, { source: 'panel', args });
		said = r.message ?? '';
	};
	const zap = (rule: MeltRule) => run('egg.zap', { rule });
	/** A flow worth trying: mostly small, which flows slowly, sometimes large, which boils. */
	const diceFlow = () => run('egg.flow', { flow: Math.round((Math.random() * 2 - 1) * (Math.random() < 0.75 ? 4 : 100)) });
	const diceOffset = () => run('egg.offset', { offset: Math.floor(Math.random() * OFFSETS) });
</script>

{#snippet controls()}
	<div class="controls">
		<label class="slider">
			<span class="name">Flow: added at every tile, every step</span>
			<output>{egg.flow > 0 ? '+' : ''}{egg.flow}</output>
			<button type="button" class="dice" use:instantTip={'A random flow'} aria-label="A random flow" onclick={diceFlow}>🎲</button>
			<input type="range" min={-FLOW_MAX} max={FLOW_MAX} step="1" value={egg.flow} oninput={(e) => run('egg.flow', { flow: Number(e.currentTarget.value) })} />
			<span class="ends" aria-hidden="true"><span>−{FLOW_MAX}</span><button type="button" onclick={() => run('egg.flow', { flow: 0 })}>0</button><span>+{FLOW_MAX}</span></span>
		</label>
		<label class="slider">
			<span class="name">Tile map offset: shifts every tile number</span>
			<output>{egg.offset}</output>
			<button type="button" class="dice" use:instantTip={'A random offset'} aria-label="A random offset" onclick={diceOffset}>🎲</button>
			<input type="range" min="0" max={OFFSETS - 1} step="1" value={egg.offset} oninput={(e) => run('egg.offset', { offset: Number(e.currentTarget.value) })} />
		</label>
		<label class="slider">
			<span class="name">Speed: steps each tick</span>
			<output>{egg.steps}</output>
			<span></span>
			<input type="range" min="1" max={STEPS_MAX} step="1" value={egg.steps} oninput={(e) => run('egg.steps', { steps: Number(e.currentTarget.value) })} />
		</label>
		<fieldset class="edges">
			<legend>Edges</legend>
			{#each EDGES as e (e.id)}
				<label>
					<input type="radio" name="zap-edges" checked={egg.edges === e.id} onchange={() => run('egg.edges', { edges: e.id as MeltEdges })} />
					<span>{e.label}<small>{e.about}</small></span>
				</label>
			{/each}
		</fieldset>
	</div>
{/snippet}

<div data-panel-body="egg">
	<p class="warn">Most of these change the city for good. Save it first in the City panel if you want it back.</p>
	<section class="group">
		<h3 class="group-title">Zap</h3>
		{#each RULES as r (r.id)}
			{@const on = egg.melting && egg.rule === r.id}
			<div class={['rule', { on }]}>
				<div class="head">
					<!-- While it runs, its own button stops it: Melt becomes Stop, the same size. -->
					<button type="button" class={['go', { stop: on }]} aria-label={on ? 'Stop the zap and go back to simulating the city' : r.label} onclick={() => (on ? run('egg.stop') : zap(r.id))}>{on ? 'Stop' : r.label}</button>
					<span class="about">{r.about}</span>
				</div>
				{#if on}{@render controls()}{/if}
			</div>
		{/each}
	</section>

	<section class="group">
		<h3 class="group-title">Money</h3>
		<div class="row">
			<button type="button" class="fund" onclick={() => run('egg.fund')}>FUND</button>
			<span class="about">SimCity's own cheat, typed on its map: $10,000, and one time in four an earthquake to pay for it</span>
		</div>
		<div class="gifts">
			{#each GIFTS as amount (amount)}
				<button type="button" use:instantTip={'No strings attached'} onclick={() => run('egg.money', { amount })}>+${amount.toLocaleString()}</button>
			{/each}
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Mayhem</h3>
		<div class="row">
			<button type="button" onclick={() => run('egg.all-disasters')}>All Disasters</button>
			<span class="about">The monster, fire, flood, meltdown, tornado and earthquake, at once</span>
		</div>
		<div class="row">
			<!-- Pressed again while it shakes, it stops at once: short shots of quake. -->
			<button
				type="button"
				class={['mega', { quaking: egg.quaking }]}
				title={MEGA_APOLOGY}
				onclick={() => run(egg.quaking ? 'egg.stop-quake' : 'egg.mega-quake')}>Mega Earthquake</button>
			<span class="about">Rises, pounds and falls, scattering fires as it shakes; at full energy nothing solid is left. Press it again to stop it at once</span>
		</div>
		<div class="quake">
			<label class="slider">
				<span class="name">Energy: how hard it shakes, and how much falls</span>
				<output>{egg.quakeEnergy}</output>
				<span></span>
				<input type="range" min="1" max="10" step="1" value={egg.quakeEnergy} oninput={(e) => run('egg.quake-energy', { energy: Number(e.currentTarget.value) })} />
			</label>
			<label class="slider">
				<span class="name">Duration</span>
				<output>{egg.quakeSeconds} s</output>
				<span></span>
				<input type="range" min="3" max="30" step="1" value={egg.quakeSeconds} oninput={(e) => run('egg.quake-duration', { seconds: Number(e.currentTarget.value) })} />
			</label>
		</div>
	</section>
	{#if said}<p class="said" role="status">{said}</p>{/if}
</div>

<style>
	.warn {
		margin: 0 0 0.4rem;
		font-size: 0.72rem;
		opacity: 0.7;
	}
	button {
		font: inherit;
		color: inherit;
		padding: 0.2rem 0.6rem;
		border-radius: 4px;
		border: 1px solid var(--mp-panel-border, #4a4a66);
		background: rgba(0, 0, 0, 0.25);
		cursor: pointer;
	}
	button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.rule {
		margin: 0 0 0.4rem 0.5rem;
	}
	.rule.on {
		padding: 0.3rem;
		border: 1px solid var(--mp-panel-border, #4a4a66);
		border-radius: 5px;
	}
	/* The button on the left, its description flowing round it and under it. */
	.head,
	.row {
		display: flow-root;
	}
	.head > button,
	.row > button {
		float: left;
		margin: 0 0.45rem 0.15rem 0;
	}
	.head > .go {
		width: 4.2rem;
	}
	.about {
		font-size: 0.72rem;
		opacity: 0.7;
	}
	.row {
		margin: 0 0 0.4rem 0.5rem;
	}
	.gifts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
		margin-left: 0.5rem;
	}
	.fund {
		font-family: ui-monospace, monospace;
		letter-spacing: 0.08em;
	}
	.mega {
		border-color: #e88;
	}
	.quake {
		display: grid;
		gap: 0.4rem;
		margin: 0 0 0.4rem 0.5rem;
	}
	.said {
		margin: 0.4rem 0 0;
		font-size: 0.72rem;
		opacity: 0.8;
	}
	.go.stop {
		border-color: #e88;
		background: rgba(200, 60, 60, 0.25);
	}
	.controls {
		display: grid;
		gap: 0.5rem;
		margin-top: 0.45rem;
	}
	/* The name, value and dice on one line; the slider below, the whole width. */
	.slider {
		display: grid;
		grid-template-columns: 1fr auto auto;
		align-items: center;
		column-gap: 0.4rem;
		font-size: 0.75rem;
	}
	.slider input {
		grid-column: 1 / 4;
		width: 100%;
		margin: 0.2rem 0 0;
		accent-color: var(--mp-accent, #3b82f6);
	}
	/* A fixed width for every value, the widest it gets (+128), so a changing number never rewraps its label. */
	output {
		min-width: 4.5ch;
		text-align: right;
		font-variant-numeric: tabular-nums;
	}
	.dice {
		padding: 0 0.25rem;
		font-size: 1rem;
		line-height: 1.2;
	}
	.ends {
		grid-column: 1 / 4;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.62rem;
		opacity: 0.6;
	}
	.ends button {
		padding: 0 0.4rem;
		font-size: 0.62rem;
	}
	.edges {
		display: grid;
		gap: 0.2rem;
		margin: 0;
		padding: 0.2rem 0.4rem 0.3rem;
		border: 1px solid var(--mp-panel-border, #4a4a66);
		border-radius: 4px;
		font-size: 0.75rem;
	}
	.edges label {
		display: flex;
		align-items: flex-start;
		gap: 0.35rem;
	}
	.edges small {
		display: block;
		font-size: 0.68rem;
		opacity: 0.6;
	}
</style>
