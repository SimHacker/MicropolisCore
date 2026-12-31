<!--
  City: what the Tcl/Tk version's File menu did, for a browser. Save the game in this browser and
  load it again; download the city as a standard .cty, which any SimCity plays, or the whole game
  as a zip (gameFile.ts), with how it was being played; open either; start from a bundled city or
  scenario, or make a new random one. The library browser (many cities, pictures, the server's)
  grows here.
-->
<script lang="ts">
	import './panel.css';
	import { onMount } from 'svelte';
	import { commandBus } from '$lib/commands';
	import { micropolisReactive } from '$lib/MicropolisReactive.svelte';
	import { loadCityBytes, saveCityBytes } from '$lib/wasm/cityBytes';
	import { cityFileName, deleteCity, downloadBytes, getCity, listCities, saveCity, type SavedCityInfo } from '$lib/cityLibrary';
	import { CTY_BYTES, gameFileName, gameYaml, gameZip, readGame, type MicropolisGame } from '$lib/gameFile';
	import { isZip } from '$lib/zip';
	import { speedById } from '$lib/speeds';
	import { TILE_SETS } from '$lib/tileSets';
	import { overlayById } from '$lib/overlays';
	import { GAME_LEVELS } from '$lib/options';
	import { applyGame, currentGame } from '$lib/gameState.svelte';
	import { parse } from 'yaml';
	import { money, monthYear, number } from './format';

	let saved = $state<SavedCityInfo[]>([]);
	let name = $state('');
	let note = $state<string | null>(null);
	let upload = $state<HTMLInputElement | null>(null);
	let bundled = $state('');
	/** The Your cities dropdown's choice: a saved game's id, cleared once it loads. */
	let yours = $state('');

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

	/** The game loaded last, so saving it again keeps its identity and what it carries. */
	let lastGame: MicropolisGame | null = null;

	const cityNameNow = () => name.trim() || micropolisReactive.cityName || 'My City';

	/** The game now: the interface as it is, under this name. */
	function gameNow(): MicropolisGame {
		const cityName = cityNameNow();
		const game = currentGame(cityName, lastGame?.id, lastGame);
		lastGame = game;
		return game;
	}

	/**
	 * A name no saved game has yet: the name itself, or with the next number after it ("Haight 2",
	 * "Haight 3"), as the Mac's Finder numbers copies, without the word "copy".
	 */
	function uniqueName(wanted: string, except?: string): string {
		const taken = new Set(saved.filter((c) => c.id !== except).map((c) => c.name.toLowerCase()));
		if (!taken.has(wanted.toLowerCase())) return wanted;
		const base = wanted.replace(/\s+\d+$/, '');
		let n = 2;
		while (taken.has(`${base} ${n}`.toLowerCase())) n++;
		return `${base} ${n}`;
	}

	/** Save the game now in this browser: as a new saved game, or over one (`over`, keeping its name). */
	async function store(over?: SavedCityInfo) {
		const s = sim();
		if (!s?.micropolis || !s.micropolisengine) return;
		const m = s.micropolis;
		const cityName = over ? over.name : uniqueName(cityNameNow());
		const game = { ...gameNow(), name: cityName };
		const info = await saveCity({
			...(over ? { id: over.id } : {}),
			name: cityName,
			year: micropolisReactive.cityYear,
			month: micropolisReactive.cityMonth,
			population: Number(m.cityPop),
			funds: Number(m.totalFunds),
			bytes: gameZip(game, saveCityBytes(s.micropolisengine, m)),
		});
		note = over ? `Saved over ${cityName}.` : `Saved ${cityName} in this browser.`;
		await refresh();
		await select(info.id);
	}

	const saveHere = () => store();

	// One click selects a saved game and shows what it is; a double click, or Load, loads it.
	let selected = $state<string | null>(null);
	let selectedGame = $state<MicropolisGame | null>(null);
	const selectedInfo = $derived(saved.find((c) => c.id === selected) ?? null);

	async function select(id: string) {
		selected = id;
		selectedGame = null;
		const city = await getCity(id);
		if (!city || selected !== id) return;
		selectedGame = city.game ? (parse(city.game) as MicropolisGame) : (await readGame(city.bytes)).game;
	}

	async function removeSelected() {
		if (!selected) return;
		const gone = selectedInfo?.name;
		await deleteCity(selected);
		selected = null;
		selectedGame = null;
		await refresh();
		note = `Deleted ${gone}.`;
	}


	async function loadSaved(id: string) {
		const s = sim();
		const city = await getCity(id);
		if (!s?.micropolis || !s.micropolisengine || !city) return;
		// Saved as a game zip, or (saved before games) the city's bytes with its YAML beside them.
		const read = await readGame(city.bytes);
		const game = read.game ?? (city.game ? (parse(city.game) as MicropolisGame) : null);
		if (!read.city || !loadCityBytes(s.micropolisengine, s.micropolis, read.city)) {
			note = `Could not load ${city.name}.`;
			return;
		}
		loaded(city.name, city.name);
		putBack(game);
	}

	/** After a game's city loads: its interface as it was. */
	function putBack(game: MicropolisGame | null) {
		lastGame = game;
		if (game) applyGame(game);
	}

	async function downloadSaved(id: string) {
		const city = await getCity(id);
		if (!city) return;
		if (isZip(city.bytes)) downloadBytes(city.bytes, gameFileName(city.name));
		else downloadBytes(gameZip(city.game ? (parse(city.game) as MicropolisGame) : currentGame(city.name), city.bytes), gameFileName(city.name));
	}

	async function forget(id: string) {
		await deleteCity(id);
		await refresh();
	}

	/** The city alone, as the standard .cty every SimCity and Micropolis plays. */
	function downloadCity() {
		const s = sim();
		if (!s?.micropolis || !s.micropolisengine) return;
		downloadBytes(saveCityBytes(s.micropolisengine, s.micropolis).slice(0, CTY_BYTES), cityFileName(cityNameNow()));
	}

	/** The whole game: the city, and everything about how it is being played (gameFile.ts). */
	function downloadGame() {
		const s = sim();
		if (!s?.micropolis || !s.micropolisengine) return;
		downloadBytes(gameZip(gameNow(), saveCityBytes(s.micropolisengine, s.micropolis)), gameFileName(cityNameNow()));
	}

	/** Open a game (.zip) or a city file (.cty, .mop). */
	async function openFile(file: File | undefined) {
		const s = sim();
		if (!file || !s?.micropolis || !s.micropolisengine) return;
		let read;
		try {
			read = await readGame(new Uint8Array(await file.arrayBuffer()));
		} catch {
			note = `${file.name} is not a city or a game.`;
			return;
		}
		const cityName = read.game?.name ?? file.name.replace(/(\.micropolis)?\.(zip|cty|mop)$/i, '').replace(/[_-]+/g, ' ');
		if (!read.city || !loadCityBytes(s.micropolisengine, s.micropolis, read.city)) {
			note = `${file.name} is not a city or a game.`;
			return;
		}
		loaded(file.name, cityName);
		putBack(read.game);
	}

	function loadBundled(path: string) {
		const s = sim();
		if (!s?.micropolis || !path) return;
		const c = bundledCities.find((b) => b.path === path);
		const what = c ? (c.scenario ? `the ${c.name} scenario` : c.name) : path;
		lastGame = null;
		if (s.micropolis.loadCity(path)) loaded(what, c?.name);
		else note = `Could not load ${path}.`;
		bundled = '';
	}

	/** One of your saved cities, chosen from its dropdown. */
	async function loadYours(id: string) {
		if (!id) return;
		await loadSaved(id);
		yours = '';
	}

	async function random() {
		lastGame = null;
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
				<button type="button" class="primary" onclick={saveHere} title="Save the game in this browser, as a new saved game">Save in browser</button>
				<button type="button" onclick={downloadCity} title="The city as a standard .cty file, which any SimCity plays">Download City</button>
				<button type="button" onclick={downloadGame} title="The whole game as a zip: the city, the panels, the view and the rest, as you have it now">Download Game</button>
				<button type="button" onclick={() => upload?.click()}>Open file…</button>
			</div>
			<input bind:this={upload} type="file" accept=".cty,.mop,.zip,application/zip,application/octet-stream" hidden onchange={(e) => openFile(e.currentTarget.files?.[0])} />
		</div>
	</section>

	<section class="group">
		<h3 class="group-title">Saved in this browser</h3>
		{#if saved.length}
			<ul class="saved" role="listbox" aria-label="Saved games">
				{#each saved as c (c.id)}
					<li>
						<button
							type="button"
							class="open"
							class:selected={selected === c.id}
							role="option"
							aria-selected={selected === c.id}
							title="Click to see it; double-click to load it"
							onclick={() => select(c.id)}
							ondblclick={() => loadSaved(c.id)}
						>
							<span class="city-name">{c.name}</span>
							<span class="facts">{monthYear(c.month, c.year)} · pop. {number(c.population)} · {money(c.funds)}</span>
						</button>
					</li>
				{/each}
			</ul>
			{#if selectedInfo}
				<div class="detail">
					<dl class="rows">
						<dt>Saved</dt>
						<dd>{new Date(selectedInfo.savedAt).toLocaleString()}</dd>
						{#if selectedGame}
							{@const g = selectedGame}
							{#if g.city.score !== undefined}<dt>Score</dt><dd>{number(g.city.score)}</dd>{/if}
							{#if g.city.level !== undefined}<dt>Level</dt><dd>{GAME_LEVELS.find((l) => l.value === g.city.level)?.label ?? g.city.level}</dd>{/if}
							{#if g.ui?.speed}<dt>Speed</dt><dd>{speedById(g.ui.speed).label}{g.ui.paused ? ', paused' : ''}</dd>{/if}
							{#if g.ui?.tile_set !== undefined}<dt>Tile set</dt><dd>{TILE_SETS[g.ui.tile_set]?.label ?? g.ui.tile_set}</dd>{/if}
							{#if g.ui?.overlay}<dt>Overlay</dt><dd>{overlayById(g.ui.overlay)?.label ?? g.ui.overlay}</dd>{/if}
							{#if g.messages?.length}<dt>Messages</dt><dd>{number(g.messages.length)}</dd>{/if}
						{/if}
					</dl>
					<div class="buttons">
						<button type="button" class="primary" onclick={() => loadSaved(selectedInfo.id)}>Load</button>
						<button type="button" onclick={() => store(selectedInfo)} title="Save the game as it is now over {selectedInfo.name}">Overwrite</button>
						<button type="button" onclick={() => downloadSaved(selectedInfo.id)}>Download</button>
						<button type="button" class="danger" onclick={removeSelected}>Delete</button>
					</div>
				</div>
			{/if}
		{:else}
			<p class="none">No games saved yet.</p>
		{/if}
	</section>

	<section class="group">
		<h3 class="group-title">Start over</h3>
		<div class="indent stack">
			<select bind:value={bundled} onchange={() => loadBundled(bundled)} aria-label="Load a scenario">
				<option value="">Load scenario…</option>
				{#each scenarios as c (c.path)}
					<option value={c.path}>{c.name}</option>
				{/each}
			</select>
			<select bind:value={bundled} onchange={() => loadBundled(bundled)} aria-label="Load a city">
				<option value="">Load city…</option>
				{#each cities as c (c.path)}
					<option value={c.path}>{c.name}</option>
				{/each}
			</select>
			{#if saved.length}
				<!-- The games saved in this browser, each under its own name, as the cities above are. -->
				<select bind:value={yours} onchange={() => loadYours(yours)} aria-label="Load one of your cities">
					<option value="">Your cities…</option>
					{#each saved as c (c.id)}
						<option value={c.id}>{c.name}</option>
					{/each}
				</select>
			{/if}
			<button type="button" onclick={random}>New random city</button>
		</div>
	</section>

	{#if note}
		<p class="note" role="status">{note}</p>
	{/if}
</div>

<style>
	.open.selected {
		background: var(--mp-accent-bg, rgba(59, 130, 246, 0.22));
		outline: 1px solid var(--mp-accent, #3b82f6);
	}
	.detail {
		margin-top: 0.4rem;
		padding: 0.4rem 0.5rem;
		border-radius: 5px;
		background: rgba(255, 255, 255, 0.04);
	}
	.detail .buttons {
		margin-top: 0.4rem;
	}
	.danger {
		color: #ffb4b4;
	}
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
	.note {
		margin: 0 0 0 0.5rem;
		font-size: 0.72rem;
		opacity: 0.75;
	}
</style>
