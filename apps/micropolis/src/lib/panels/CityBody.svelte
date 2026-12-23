<!--
  City: what the Tcl/Tk version's File menu did, for a browser. Save the city in this browser and
  load it again, download it as a .cty file and open one, start from a bundled city or scenario,
  or make a new random one. The library browser (many cities, pictures, the server's) grows here.
-->
<script lang="ts">
	import './panel.css';
	import { onMount } from 'svelte';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { loadCityBytes, saveCityBytes } from '$lib/wasm/cityBytes';
	import { cityFileName, deleteCity, downloadBytes, getCity, listCities, saveCity, type SavedCityInfo } from '$lib/cityLibrary';
	import { money, monthYear, number } from './format';

	let saved = $state<SavedCityInfo[]>([]);
	let name = $state('');
	let note = $state<string | null>(null);
	let upload = $state<HTMLInputElement | null>(null);
	let bundled = $state('');

	const sim = () => micropolisReactive.attachedSimulator;

	/** The bundled cities and scenarios, by their file names: scenarios first, then cities. */
	const bundledCities = $derived(
		(sim()?.cityFileNames ?? [])
			.map((path) => {
				const file = path.split('/').pop()!.replace(/\.cty$/, '');
				const scenario = file.startsWith('scenario_');
				const name = file.replace(/^scenario_/, '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
				return { path, name, scenario };
			})
			.sort((a, b) => Number(b.scenario) - Number(a.scenario) || a.name.localeCompare(b.name)),
	);
	const scenarios = $derived(bundledCities.filter((c) => c.scenario));
	const cities = $derived(bundledCities.filter((c) => !c.scenario));

	async function refresh() {
		try {
			saved = await listCities();
		} catch {
			note = 'This browser will not keep cities.';
		}
	}

	onMount(() => {
		void refresh();
		name = micropolisReactive.cityName || '';
	});

	/** After any load: the map views rebound, the city redrawn, every panel told. */
	function loaded(what: string, cityName?: string) {
		const s = sim();
		if (!s) return;
		// Loading names the city after the file it came through; give it its own name back.
		if (cityName && s.micropolis) s.micropolis.setCityName(cityName);
		s.syncMapViews();
		s.render();
		micropolisReactive.syncFromEngine();
		micropolisReactive.poke.bumpMap();
		name = micropolisReactive.cityName || name;
		note = `Loaded ${what}.`;
	}

	async function saveHere() {
		const s = sim();
		if (!s?.micropolis || !s.micropolisengine) return;
		const m = s.micropolis;
		const cityName = name.trim() || micropolisReactive.cityName || 'My City';
		await saveCity({
			name: cityName,
			year: micropolisReactive.cityYear,
			month: micropolisReactive.cityMonth,
			population: Number(m.cityPop),
			funds: Number(m.totalFunds),
			bytes: saveCityBytes(s.micropolisengine, m),
		});
		note = `Saved ${cityName} in this browser.`;
		await refresh();
	}

	async function loadSaved(id: string) {
		const s = sim();
		const city = await getCity(id);
		if (!s?.micropolis || !s.micropolisengine || !city) return;
		if (loadCityBytes(s.micropolisengine, s.micropolis, city.bytes)) loaded(city.name, city.name);
		else note = `Could not load ${city.name}.`;
	}

	async function downloadSaved(id: string) {
		const city = await getCity(id);
		if (city) downloadBytes(city.bytes, cityFileName(city.name));
	}

	async function forget(id: string) {
		await deleteCity(id);
		await refresh();
	}

	function downloadCurrent() {
		const s = sim();
		if (!s?.micropolis || !s.micropolisengine) return;
		downloadBytes(saveCityBytes(s.micropolisengine, s.micropolis), cityFileName(name || micropolisReactive.cityName || 'city'));
	}

	async function openFile(file: File | undefined) {
		const s = sim();
		if (!file || !s?.micropolis || !s.micropolisengine) return;
		const bytes = new Uint8Array(await file.arrayBuffer());
		if (loadCityBytes(s.micropolisengine, s.micropolis, bytes)) loaded(file.name, file.name.replace(/\.cty$/i, '').replace(/[_-]+/g, ' '));
		else note = `${file.name} is not a city file.`;
	}

	function loadBundled(path: string) {
		const s = sim();
		if (!s?.micropolis || !path) return;
		const c = bundledCities.find((b) => b.path === path);
		const what = c ? (c.scenario ? `the ${c.name} scenario` : c.name) : path;
		if (s.micropolis.loadCity(path)) loaded(what, c?.name);
		else note = `Could not load ${path}.`;
		bundled = '';
	}

	async function random() {
		await commandBus.dispatch('city.generate-random', { source: 'panel' });
		loaded('a new random city');
	}
</script>

<div data-panel-body="city">
	<section class="group">
		<h3 class="group-title">This city</h3>
		<div class="indent stack">
			<label class="name-row">
				<span>Name:</span>
				<input type="text" bind:value={name} placeholder={micropolisReactive.cityName || 'My City'} />
			</label>
			<div class="buttons">
				<button type="button" class="primary" onclick={saveHere}>Save in browser</button>
				<button type="button" onclick={downloadCurrent}>Download</button>
				<button type="button" onclick={() => upload?.click()}>Open file…</button>
			</div>
			<input bind:this={upload} type="file" accept=".cty,application/octet-stream" hidden onchange={(e) => openFile(e.currentTarget.files?.[0])} />
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Saved in this browser</h3>
		{#if saved.length}
			<ul class="saved">
				{#each saved as c (c.id)}
					<li>
						<button type="button" class="open" title="Load {c.name}" onclick={() => loadSaved(c.id)}>
							<span class="city-name">{c.name}</span>
							<span class="facts">{monthYear(c.month, c.year)} · pop. {number(c.population)} · {money(c.funds)}</span>
						</button>
						<span class="actions">
							<button type="button" title="Download {c.name}" aria-label="Download {c.name}" onclick={() => downloadSaved(c.id)}>⤓</button>
							<button type="button" title="Forget {c.name}" aria-label="Forget {c.name}" onclick={() => forget(c.id)}>×</button>
						</span>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="none">No cities saved yet.</p>
		{/if}
	</section>

	<section class="group">
		<h3 class="group-title">Start over</h3>
		<div class="indent stack">
			<select bind:value={bundled} onchange={() => loadBundled(bundled)} aria-label="Load scenario or city">
				<option value="">Load scenario or city…</option>
				<optgroup label="Scenarios">
					{#each scenarios as c (c.path)}
						<option value={c.path}>{c.name}</option>
					{/each}
				</optgroup>
				<hr />
				<optgroup label="Cities">
					{#each cities as c (c.path)}
						<option value={c.path}>{c.name}</option>
					{/each}
				</optgroup>
			</select>
			<button type="button" onclick={random}>New random city</button>
		</div>
	</section>

	{#if note}
		<p class="note" role="status">{note}</p>
	{/if}
</div>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}
	.name-row {
		display: grid;
		grid-template-columns: auto 1fr;
		align-items: center;
		gap: 0.4rem;
	}
	input[type='text'],
	select {
		font: inherit;
		color: inherit;
		background: rgba(0, 0, 0, 0.25);
		border: 1px solid var(--mp-panel-border, #4a4a66);
		border-radius: 4px;
		padding: 0.2rem 0.35rem;
		user-select: text;
		-webkit-user-select: text;
	}
	.buttons {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}
	button {
		padding: 0.22rem 0.55rem;
		border-radius: 4px;
		border: 1px solid var(--mp-panel-border, #5a5a78);
		background: rgba(255, 255, 255, 0.04);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	button:hover {
		background: rgba(255, 255, 255, 0.1);
	}
	button.primary {
		background: var(--mp-accent, #34508a);
	}
	.saved {
		list-style: none;
		margin: 0 0 0 0.6rem;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}
	.saved li {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 0.3rem;
	}
	.open {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		text-align: left;
		border-color: transparent;
	}
	.city-name {
		font-weight: 600;
	}
	.facts {
		font-size: 0.7rem;
		opacity: 0.65;
		font-variant-numeric: tabular-nums;
	}
	.actions {
		display: flex;
		gap: 0.15rem;
	}
	.actions button {
		width: 1.5rem;
		padding: 0.15rem 0;
	}
	.note {
		margin: 0 0 0 0.5rem;
		font-size: 0.72rem;
		opacity: 0.75;
	}
</style>
