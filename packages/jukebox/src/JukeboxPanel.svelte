<script lang="ts">
	import type { Snippet } from 'svelte';
	/**
	 * The Jukebox, as a panel any page can show: what is playing with its credits and links, the
	 * controls, the list with a checkbox on each piece, a field for a URL (a YouTube video or
	 * playlist, a Bandcamp embed, an audio file), and the box YouTube's and Bandcamp's players show in.
	 * Give it a Jukebox, or it makes one with the starting playlist.
	 */
	import { onMount } from 'svelte';
	// From the package's build, as the pie menu's component does, so a page compiles only this file.
	import { Jukebox, itemsFromPlaylist, sharedJukebox, ALBUMS, STARTING_PLAYLIST, localLibrary, pickFiles, droppedFiles, analyzeFile, type JukeboxView, type Item, type InfiniteSettings, type LocalRecord, type LocalState } from '../dist/index.js';
	import InfiniteMap from './InfiniteMap.svelte';

	/** Without a jukebox given, the page's shared one (sharedJukebox), so the game can interrupt it. */
	/** `controls`: more controls the host page puts in the row with Play and the volume (VitaMoo's Analysis HUD). */
	let { jukebox = null, compact = false, controls }: { jukebox?: Jukebox | null; compact?: boolean; controls?: Snippet } = $props();

	let box: HTMLDivElement | undefined = $state();
	let view = $state<JukeboxView | null>(null);
	let url = $state('');
	let jb: Jukebox | null = null;

	// Your own files (local.ts): their records, and whether each can be read now or is being analyzed.
	const lib = typeof indexedDB !== 'undefined' ? localLibrary() : null;
	let records = $state<Record<string, LocalRecord>>({});
	let states = $state<Record<string, LocalState | 'analyzing'>>({});
	let dropping = $state(false);
	let localNote = $state('');
	const canFindFolders = typeof window !== 'undefined' && 'showDirectoryPicker' in window;

	async function refresh(): Promise<void> {
		if (!lib) return;
		const all = await lib.list();
		records = Object.fromEntries(all.map((r) => [r.id, r]));
		for (const r of all) if (states[r.id] !== 'analyzing') states[r.id] = await lib.state(r);
	}

	onMount(() => {
		jb = jukebox ?? sharedJukebox(() => itemsFromPlaylist(STARTING_PLAYLIST, ALBUMS));
		jb.setHost(box ?? null);
		const off = jb.subscribe((v) => (view = v));
		let offLib = () => {};
		if (lib) {
			offLib = lib.onChange(() => void refresh());
			void lib.list().then((all) => {
				jb?.addLocal(all);
				void refresh();
			});
		}
		return () => {
			off();
			offLib();
			jb?.setHost(null);
		};
	});

	/** Files chosen or dropped: on the list, the first played, and each analyzed that isn't yet. */
	async function addFiles(found: { file: File; handle?: FileSystemFileHandle }[]): Promise<void> {
		if (!lib || !jb) return;
		const added = await lib.add(found);
		const skipped = found.length - added.length;
		localNote = skipped ? `${skipped} of them ${skipped === 1 ? 'is' : 'are'} not music or video, and ${skipped === 1 ? 'was' : 'were'} left out.` : '';
		if (!added.length) return;
		jb.addLocal(added, true);
		for (const r of added) if (!r.analysis?.infinite) await analyze(r);
	}
	async function openFiles(): Promise<void> {
		try {
			await addFiles(await pickFiles());
		} catch (e) {
			if ((e as Error).name !== 'AbortError') localNote = (e as Error).message;
		}
	}
	async function drop(e: DragEvent): Promise<void> {
		e.preventDefault();
		dropping = false;
		if (e.dataTransfer) await addFiles(await droppedFiles(e.dataTransfer));
	}
	/** Analyzes a file for the Infinite Jukebox; the analysis is kept in this browser with its record. */
	async function analyze(r: LocalRecord): Promise<void> {
		if (!lib || !jb) return;
		const file = await lib.file(r.id);
		if (!file) return;
		states[r.id] = 'analyzing';
		try {
			const a = await analyzeFile(file);
			await lib.saveAnalysis(r.id, a);
			jb.markAnalyzed(r.id);
			localNote = a.infinite ? '' : `${r.title} is too short to jump in: it plays straight through.`;
		} catch (e) {
			localNote = `${r.title} could not be analyzed: ${(e as Error).message}`;
		}
		states[r.id] = (await lib.state(r)) ?? 'ready';
	}
	const waiting = (s: LocalState | 'analyzing' | undefined) => s === 'needs-permission';
	const lost = (s: LocalState | 'analyzing' | undefined) => s === 'missing' || s === 'closed';
	async function reconnectAll(): Promise<void> {
		if (!lib) return;
		const n = await lib.reconnect(Object.values(records).filter((r) => waiting(states[r.id])));
		localNote = n ? `${n} file${n === 1 ? '' : 's'} reconnected.` : 'None reconnected.';
	}
	async function findInFolder(): Promise<void> {
		if (!lib) return;
		try {
			const n = await lib.findInFolder(Object.values(records).filter((r) => states[r.id] !== 'ready' && states[r.id] !== 'analyzing'));
			localNote = n ? `Found ${n} there.` : 'None of them are in that folder.';
		} catch (e) {
			if ((e as Error).name !== 'AbortError') localNote = (e as Error).message;
		}
	}
	async function removeLocal(i: number, id: string): Promise<void> {
		jb?.remove(i);
		await lib?.remove(id);
	}
	/** A piece the Infinite Jukebox can play: one of ours, or your own file once analyzed. */
	const infinitable = (item: Item | null) => item?.kind === 'track' || (item?.kind === 'local' && item.analyzed);

	const time = (s: number) => (Number.isFinite(s) && s > 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
	const playingish = (v: JukeboxView) => v.state === 'playing' || v.state === 'loading' || v.state === 'waiting';
	function track(item: Item | null) {
		return item?.kind === 'track' ? item : null;
	}
	function addUrl() {
		if (!url.trim() || !jb) return;
		jb.addUrl(url.trim(), true);
		url = '';
	}
	// The Infinite Jukebox's settings, as the panel shows them.
	let inf = $state<InfiniteSettings | null>(null);
	function setInf(p: Partial<InfiniteSettings>) {
		if (!jb) return;
		inf = structuredClone(jb.infiniteSettings(p));
	}
	function moodOn(key: 'energy' | 'brightness' | 'danceability', on: boolean) {
		setInf({ target: { [key]: on ? 0.5 : null } as InfiniteSettings['target'] });
	}
	const RULES: { key: 'stay' | 'jumpiness' | 'novelty' | 'guide' | 'noise'; label: string; about: string }[] = [
		{ key: 'jumpiness', label: 'Jump', about: 'How strongly it wants to jump: more the longer since the last jump, and more for a closer match' },
		{ key: 'stay', label: 'Stay', about: 'How strongly it wants to carry on as the piece goes' },
		{ key: 'novelty', label: 'Novelty', about: 'How strongly it prefers to land somewhere it has not played lately' },
		{ key: 'guide', label: 'Mood', about: 'How strongly it heads toward the mood set below, looking a few bars ahead on each path' },
		{ key: 'noise', label: 'Noise', about: 'Randomness added to every choice\'s score, so it never settles into a rut' },
	];
	const LENGTHS: [number, string][] = [[0, 'Forever'], [180, '3 min'], [300, '5 min'], [600, '10 min'], [1200, '20 min'], [1800, '30 min'], [3600, '1 hour']];

	const STATE_TEXT: Record<string, string> = {
		stopped: 'Stopped', loading: 'Loading…', playing: 'Playing', paused: 'Paused', waiting: 'Buffering…', offline: 'Offline', failed: 'Nothing would play',
	};
</script>

<div class="jukebox" class:compact class:dropping role="region" aria-label="The Jukebox: drop music or video files here"
	ondragover={(e) => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); dropping = true; } }}
	ondragleave={() => (dropping = false)}
	ondrop={(e) => void drop(e)}>
	<!-- Always here, so the Jukebox has it before its first state arrives: YouTube's and Bandcamp's players show in it. -->
	<div class="player" bind:this={box} class:shown={!!view?.current && (view.current.kind === 'youtube' || view.current.kind === 'youtube-list' || view.current.kind === 'bandcamp' || view.current.kind === 'local')}></div>
	{#if view}
		{@const t = track(view.current)}
		{@const list = view.current?.kind === 'youtube-list' && view.current.videos?.length ? view.current : null}
		{@const name = view.current ? (t ? t.track.title : list ? (list.videos?.[list.at ?? 0]?.title ?? view.items[view.index]?.label) : view.items[view.index]?.label) : 'Nothing playing'}
		<div class="now">
			{#if t?.album.cover}<img class="cover" src={t.album.cover} alt="{t.album.title} cover" />{/if}
			<div class="what">
				<div class="title" title={name}>{name}</div>
				{#if list}<div class="by" title={list.title}>{list.title} · video {(list.at ?? 0) + 1} of {list.videos?.length}</div>{/if}
				{#if t}<div class="by" title="{t.track.artist}, {t.album.title} ({t.album.year}), track {t.track.track}">{t.track.artist} · <i>{t.album.title}</i> ({t.album.year}) · track {t.track.track}</div>{/if}
				<!-- The time first, in figures of one width, then the state, on one line that never wraps, so
				     nothing below moves when the state changes. -->
				<div class="state" title="{STATE_TEXT[view.state] ?? view.state}{view.interrupted === 'pause' ? ', held by the game' : view.interrupted === 'duck' ? ', quieted by the game' : ''}">
					<span class="clock">{time(view.position)} / {time(view.duration)}</span>
					· {STATE_TEXT[view.state] ?? view.state}{view.interrupted === 'pause' ? ' (held)' : view.interrupted === 'duck' ? ' (quiet)' : ''}
				</div>
			</div>
		</div>

		<div class="controls">
			<button type="button" title="Back: the start of this piece, or the one before. Paused, it waits there: cued to begin on the first note." onclick={() => void jb?.prev()}>⏮</button>
			<button type="button" class="big" title={playingish(view) ? 'Pause' : 'Play'} onclick={() => jb?.toggle()}>{playingish(view) ? '⏸' : '▶'}</button>
			<button type="button" title="Next piece. Paused, it waits at its start: cued to begin on the first note." onclick={() => void jb?.next()}>⏭</button>
			<button type="button" class:on={view.automatic} aria-pressed={view.automatic} title={view.automatic ? 'Automatic: on to the next piece by itself. Press for manual.' : 'Manual: stops at the end of each piece. Press for automatic.'} onclick={() => jb?.setAutomatic(!view?.automatic)}>{view.automatic ? 'Auto' : 'Manual'}</button>
			<button type="button" class:on={view.infinite} aria-pressed={view.infinite} title={view.infinite ? 'Infinite: our pieces play on as long as you like, jumping between beats that sound alike. Press to play them straight through.' : 'Press for the Infinite Jukebox: our pieces play on as long as you like, jumping between beats that sound alike'} onclick={() => { jb?.setInfinite(!view?.infinite); if (!inf && jb) inf = structuredClone(jb.infiniteSettings()); }}><span class="inf-sign">∞</span> Infinite</button>
			<button type="button" class:on={view.shuffle} aria-pressed={view.shuffle} title={view.shuffle ? 'At random. Press for in turn.' : 'In turn. Press for at random.'} onclick={() => jb?.setShuffle(!view?.shuffle)}>🔀</button>
			<input type="range" min="0" max="1" step="0.01" value={view.volume} aria-label="Volume" title="Volume" oninput={(e) => jb?.setVolume((e.currentTarget as HTMLInputElement).valueAsNumber)} />
			{@render controls?.()}
		</div>
		{#if view.note}<p class="note">{view.note}</p>{/if}

		{#if view.current?.kind === 'local' && !view.current.analyzed && states[view.current.id] === 'analyzing'}
			<p class="inf-hint">Analyzing this file for the Infinite Jukebox…</p>
		{/if}
		<details class="inf-about">
			<summary>About the Infinite Jukebox</summary>
			<p class="inf-hint">Press <b>∞ Infinite</b> to play a piece on as long as you like: at each beat it may jump to another beat that sounds alike, so the music never has to end. The map shows the piece's beats round a circle and the jumps across it.</p>
			<p class="inf-hint">It plays our own pieces and your own files: <button type="button" class="linkish" onclick={() => void openFiles()}>open your files</button> or drop them here, and press ∞ beside one to analyze it, in this browser. YouTube and Bandcamp play straight through: a page can't hear them, so they can't be analyzed.</p>
			<p class="tribute">
			The Infinite Jukebox is based on the work of
			<a href="https://musicmachinery.com/" target="_blank" rel="noopener">Paul Lamere</a> at
			<a href="https://en.wikipedia.org/wiki/The_Echo_Nest" target="_blank" rel="noopener">The Echo Nest</a>: his
			<a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener">Infinite Jukebox</a>,
			made at the Boston Music Hack Day in November 2012
			(<a href="https://musicmachinery.substack.com/p/the-infinite-jukebox-10-years-later" target="_blank" rel="noopener">ten years later</a>),
			which played a song forever by jumping between beats that sound alike, using The Echo Nest's analysis of music by
			<a href="https://www.media.mit.edu/people/tristan/overview/" target="_blank" rel="noopener">Tristan Jehan</a>,
			<a href="https://variogram.com/" target="_blank" rel="noopener">Brian Whitman</a> and their colleagues.
			Izzy Dahanela's <a href="https://github.com/UnderMybrella/EternalJukebox" target="_blank" rel="noopener">Eternal Jukebox</a>
			carried it on. This one makes its own analysis from the audio with
			<a href="https://essentia.upf.edu/" target="_blank" rel="noopener">Essentia</a>.
		</p>
		</details>
		{#if view.infinite && infinitable(view.current)}
			{@const settings = inf ?? jb?.infiniteSettings() ?? null}
			<div class="infinite">
				<InfiniteMap source={jb?.infinite() ?? null} size={compact ? 180 : 250} />
				{#if settings}
					<div class="inf-row">
						<label title="How long to play before heading for the piece's own ending">Length
							<select value={settings.length} onchange={(e) => setInf({ length: Number((e.currentTarget as HTMLSelectElement).value) })}>
								{#each LENGTHS as [v, l] (v)}<option value={v}>{l}</option>{/each}
							</select>
						</label>
						<label title="Pick at random among the best this many choices, weighted by score (1: always the best)">Best of
							<select value={settings.dither} onchange={(e) => setInf({ dither: Number((e.currentTarget as HTMLSelectElement).value) })}>
								{#each [1, 2, 3, 4, 5] as v (v)}<option value={v}>{v}</option>{/each}
							</select>
						</label>
						<label title="Beats to play after a jump before the next">Gap
							<select value={settings.minBeats} onchange={(e) => setInf({ minBeats: Number((e.currentTarget as HTMLSelectElement).value) })}>
								{#each [4, 8, 16, 32, 64] as v (v)}<option value={v}>{v}</option>{/each}
							</select>
						</label>
					</div>
					<details class="inf-more">
						<summary>How it chooses</summary>
						<p class="inf-gloss">At every beat each choice, carrying on or one of the jumps from here, gets a score from these rules, each as strong as its slider. Noise is added, and one of the best is picked.</p>
						{#each RULES as r (r.key)}
							<label class="inf-slider" title={r.about}><span>{r.label}</span>
								<input type="range" min="0" max="1" step="0.01" value={settings[r.key]} oninput={(e) => setInf({ [r.key]: (e.currentTarget as HTMLInputElement).valueAsNumber })} />
							</label>
						{/each}
						<p class="inf-gloss">The mood to head for (Essentia's measures of the piece, low to high):</p>
						{#each [['energy', 'Energy'], ['brightness', 'Brightness'], ['danceability', 'Danceability']] as [key, label] (key)}
							{@const k = key as 'energy' | 'brightness' | 'danceability'}
							<label class="inf-slider" title="Head for {label.toLowerCase()} this high; unchecked, any">
								<span><input type="checkbox" checked={settings.target[k] !== null} onchange={(e) => moodOn(k, (e.currentTarget as HTMLInputElement).checked)} /> {label}</span>
								<input type="range" min="0" max="1" step="0.01" disabled={settings.target[k] === null} value={settings.target[k] ?? 0.5} oninput={(e) => setInf({ target: { [k]: (e.currentTarget as HTMLInputElement).valueAsNumber } as InfiniteSettings['target'] })} />
							</label>
						{/each}
					</details>
				{/if}
			</div>
		{/if}


		{#if t && !compact}
			<div class="credits">
				<div class="musicians">
					{#each t.track.musicians as m (m.name + m.plays)}<span><b>{m.name}</b> {m.plays}</span>{/each}
				</div>
				{#if t.track.note}<p class="tnote">{t.track.note}</p>{/if}
				<div class="links">
					{#each t.track.links as l (l.url)}<a href={l.url} target="_blank" rel="noopener">{l.title}</a>{/each}
				</div>
				<details>
					<summary>About {t.album.artist} and {t.album.title}</summary>
					<p>{t.album.about}</p>
					<p class="perm">{t.album.permission}</p>
				</details>
			</div>
		{/if}

		<details class="playlist" open>
			<summary>Playlist · {view.items.length} piece{view.items.length === 1 ? '' : 's'}</summary>
		<ol class="list">
			{#each view.items as it, i (i)}
				<li class:current={i === view.index}>
					<input type="checkbox" checked={it.on} aria-label="Play {it.label}" onchange={(e) => jb?.setOn(i, (e.currentTarget as HTMLInputElement).checked)} />
					<button type="button" class="pick" title="Play {it.label} (paused: cue it at its start)" onclick={() => void jb?.choose(i)}>{it.label}</button>
					{#if it.item.kind === 'local'}
						{@const id = it.item.id}
						{@const st = states[id]}
						{#if st === 'analyzing'}<span class="chip">analyzing…</span>
						{:else if waiting(st)}<button type="button" class="chip" title="Let this page read the file again" onclick={() => records[id] && void lib?.reconnect([records[id]!])}>reconnect</button>
						{:else if lost(st)}<span class="chip" title={st === 'missing' ? 'Moved or gone: Find in a folder looks for it' : 'This browser keeps no link to it: open it again, and its analysis is still here'}>{st === 'missing' ? 'missing' : 'open it again'}</span>
						{:else if it.item.analyzed}<span class="chip on" title="Analyzed: the Infinite Jukebox can play it">∞</span>
						{:else}<button type="button" class="chip" title="Analyze it for the Infinite Jukebox" onclick={() => records[id] && void analyze(records[id]!)}>∞?</button>{/if}
						<button type="button" class="x" title="Take it off the list (the file stays where it is)" onclick={() => void removeLocal(i, id)}>×</button>
					{:else if it.item.kind !== 'track'}<button type="button" class="x" title="Take it off the list" onclick={() => jb?.remove(i)}>×</button>{/if}
				</li>
				{#if it.item.kind === 'youtube-list' && it.item.videos?.length}
					{@const list = it.item}
					<li class="sub">
						<ol class="videos" title="The playlist's videos, as YouTube lists them">
							{#each list.videos ?? [] as v, j (v.id + ':' + j)}
								<li class:current={i === view.index && j === list.at}>
									<button type="button" class="pick" title="Play this video, and the playlist on from it" onclick={() => jb?.playInList(i, j)}>{j + 1}. {v.title ?? v.id}</button>
								</li>
							{/each}
						</ol>
					</li>
				{/if}
			{/each}
		</ol>
		</details>

		{#if lib}
			{@const ids = Object.keys(records)}
			<div class="local-row">
				<button type="button" title="Your own music and videos: they stay on your disk; this browser keeps a link to each, and its analysis" onclick={() => void openFiles()}>Open files…</button>
				{#if ids.some((id) => waiting(states[id]))}<button type="button" title="Let this page read your files again: the browser asks once" onclick={() => void reconnectAll()}>Reconnect all</button>{/if}
				{#if canFindFolders && ids.some((id) => lost(states[id]) || waiting(states[id]))}<button type="button" title="Moved them? Pick the folder they are in now" onclick={() => void findInFolder()}>Find in a folder…</button>{/if}
				<span class="drop-hint">or drop them here</span>
			</div>
			{#if localNote}<p class="note">{localNote}</p>{/if}
		{/if}
		<form class="add" onsubmit={(e) => { e.preventDefault(); addUrl(); }}>
			<input type="url" placeholder="Music URL" title="A YouTube video or playlist, a Bandcamp embed, or the address of an MP3 or another sound file" bind:value={url} aria-label="Add music by its address: a YouTube video or playlist, a Bandcamp embed, an MP3" />
			<button type="submit">Add</button>
		</form>

	{/if}
</div>

<style>
	.jukebox { display: flex; flex-direction: column; gap: 6px; font-size: 12px; }
	.now { display: flex; gap: 8px; align-items: center; }
	.cover { width: 64px; height: 64px; object-fit: cover; border-radius: 4px; flex: 0 0 auto; }
	.compact .cover { width: 40px; height: 40px; }
	.title { font-size: 14px; font-weight: 700; }
	.title, .by { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.what { flex: 1; min-width: 0; }
	.by, .state { opacity: 0.8; }
	.state { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.clock { font-variant-numeric: tabular-nums; }
	.controls { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
	.controls button { height: 28px; min-width: 30px; padding: 0 6px; line-height: 1; display: inline-flex; align-items: center; justify-content: center; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.25); background: rgba(255, 255, 255, 0.06); color: inherit; cursor: pointer; }
	.controls button.big { min-width: 38px; }
	.controls button.on { background: rgba(120, 200, 255, 0.35); }
	.controls input[type='range'] { flex: 1; min-width: 60px; }
	.note { margin: 0; opacity: 0.8; font-style: italic; }
	.inf-sign { font-size: 22px; line-height: 0; margin-right: 3px; position: relative; top: 1px; }
	.inf-hint { margin: 0; opacity: 0.7; font-size: 11px; line-height: 1.35; }
	.infinite { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
	.inf-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
	.inf-row label { display: inline-flex; gap: 3px; align-items: center; white-space: nowrap; }
	.inf-about { margin: 2px 0; font-size: 12px; }
	.inf-about summary { cursor: pointer; opacity: 0.8; }
	.playlist > summary { cursor: pointer; opacity: 0.8; margin: 2px 0; }
	.inf-more summary { cursor: pointer; opacity: 0.85; }
	.inf-gloss { margin: 3px 0; opacity: 0.7; font-size: 11px; line-height: 1.35; }
	.inf-slider { display: grid; grid-template-columns: 104px 1fr; gap: 4px; align-items: center; }
	.inf-slider span { display: inline-flex; gap: 3px; align-items: center; white-space: nowrap; }
	.tribute { margin: 2px 0 0; opacity: 0.6; font-size: 10.5px; line-height: 1.35; }
	.tribute a { color: inherit; }
	.player { display: none; width: 100%; aspect-ratio: 16 / 9; background: #000; border-radius: 4px; overflow: hidden; }
	.player.shown { display: block; }
	.musicians { display: flex; flex-wrap: wrap; gap: 4px 10px; }
	.links { display: flex; flex-direction: column; gap: 2px; margin-top: 4px; }
	.links a { color: inherit; }
	.tnote, .perm { opacity: 0.85; }
	details p { margin: 4px 0; }
	.credits details { margin-top: 10px; }
	/* The whole list shows, as long as it is; drag its bottom-right corner to make it shorter or taller. */
	.list { margin: 0; padding: 0 0 0 4px; list-style: none; overflow: auto; resize: vertical; min-height: 3em; }
	.list li { display: flex; align-items: flex-start; gap: 4px; }
	.list li input[type='checkbox'] { margin-top: 3px; flex: 0 0 auto; }
	.list li.current .pick { font-weight: 700; color: #7fdcff; }
	.pick { flex: 1; text-align: left; background: none; border: 0; color: inherit; cursor: pointer; padding: 2px 0; }
	.x { background: none; border: 0; color: inherit; cursor: pointer; opacity: 0.6; }
	.add { display: flex; gap: 4px; }
	.list li.sub { display: block; }
	.videos { margin: 0 0 2px 22px; padding: 0; list-style: none; max-height: 160px; overflow: auto; font-size: 11px; }
	.videos li { display: block; }
	.videos li.current .pick { font-weight: 700; color: #7fdcff; }
	.local-row { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
	.local-row button { padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(255, 255, 255, 0.25); background: rgba(255, 255, 255, 0.06); color: inherit; cursor: pointer; }
	.drop-hint { opacity: 0.7; font-size: 11px; }
	.jukebox.dropping { outline: 2px dashed #7fdcff; outline-offset: 2px; }
	.chip { flex: 0 0 auto; font-size: 10px; padding: 0 4px; border-radius: 3px; border: 1px solid rgba(255, 255, 255, 0.3); background: none; color: inherit; cursor: default; opacity: 0.85; }
	button.chip { cursor: pointer; }
	.chip.on { color: #7fdcff; border-color: #7fdcff; }
	.linkish { background: none; border: 0; padding: 0; color: #7fdcff; text-decoration: underline; cursor: pointer; font: inherit; }
	.add input { flex: 1; min-width: 0; }
</style>
