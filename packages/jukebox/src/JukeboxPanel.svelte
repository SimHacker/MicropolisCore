<script lang="ts">
	/**
	 * The Jukebox, as a panel any page can show: what is playing with its credits and links, the
	 * controls, the list with a checkbox on each piece, a field for a URL (a YouTube video or
	 * playlist, a Bandcamp embed, an audio file), and the box YouTube's and Bandcamp's players show in.
	 * Give it a Jukebox, or it makes one with the starting playlist.
	 */
	import { onMount } from 'svelte';
	// From the package's build, as the pie menu's component does, so a page compiles only this file.
	import { Jukebox, itemsFromPlaylist, sharedJukebox, ALBUMS, STARTING_PLAYLIST, type JukeboxView, type Item } from '../dist/index.js';

	/** Without a jukebox given, the page's shared one (sharedJukebox), so the game can interrupt it. */
	let { jukebox = null, compact = false }: { jukebox?: Jukebox | null; compact?: boolean } = $props();

	let box: HTMLDivElement | undefined = $state();
	let view = $state<JukeboxView | null>(null);
	let url = $state('');
	let jb: Jukebox | null = null;

	onMount(() => {
		jb = jukebox ?? sharedJukebox(() => itemsFromPlaylist(STARTING_PLAYLIST, ALBUMS));
		jb.setHost(box ?? null);
		const off = jb.subscribe((v) => (view = v));
		return () => {
			off();
			jb?.setHost(null);
		};
	});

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
	const STATE_TEXT: Record<string, string> = {
		stopped: 'Stopped', loading: 'Loading…', playing: 'Playing', paused: 'Paused', waiting: 'Buffering…', offline: 'Offline', failed: 'Nothing would play',
	};
</script>

<div class="jukebox" class:compact>
	<!-- Always here, so the Jukebox has it before its first state arrives: YouTube's and Bandcamp's players show in it. -->
	<div class="player" bind:this={box} class:shown={!!view?.current && (view.current.kind === 'youtube' || view.current.kind === 'youtube-list' || view.current.kind === 'bandcamp')}></div>
	{#if view}
		{@const t = track(view.current)}
		{@const name = view.current ? (t ? t.track.title : view.items[view.index]?.label) : 'Nothing playing'}
		<div class="now">
			{#if t?.album.cover}<img class="cover" src={t.album.cover} alt="{t.album.title} cover" />{/if}
			<div class="what">
				<div class="title" title={name}>{name}</div>
				{#if t}<div class="by" title="{t.track.artist}, {t.album.title} ({t.album.year}), track {t.track.track}">{t.track.artist} · <i>{t.album.title}</i> ({t.album.year}) · track {t.track.track}</div>{/if}
				<!-- The time first, in figures of one width, then the state, on one line that never wraps, so
				     nothing below moves when the state changes. -->
				<div class="state" title="{STATE_TEXT[view.state] ?? view.state}{view.interrupted === 'pause' ? ', held by the game' : view.interrupted === 'duck' ? ', quietened by the game' : ''}">
					<span class="clock">{time(view.position)} / {time(view.duration)}</span>
					· {STATE_TEXT[view.state] ?? view.state}{view.interrupted === 'pause' ? ' (held)' : view.interrupted === 'duck' ? ' (quiet)' : ''}
				</div>
			</div>
		</div>

		<div class="controls">
			<button type="button" title="Back: the start of this piece, or the one before" onclick={() => void jb?.prev()}>⏮</button>
			<button type="button" class="big" title={playingish(view) ? 'Pause' : 'Play'} onclick={() => jb?.toggle()}>{playingish(view) ? '⏸' : '▶'}</button>
			<button type="button" title="Next piece" onclick={() => void jb?.next()}>⏭</button>
			<button type="button" class:on={view.automatic} aria-pressed={view.automatic} title={view.automatic ? 'Automatic: on to the next piece by itself. Press for manual.' : 'Manual: stops at the end of each piece. Press for automatic.'} onclick={() => jb?.setAutomatic(!view?.automatic)}>{view.automatic ? 'Auto' : 'Manual'}</button>
			<button type="button" class:on={view.shuffle} aria-pressed={view.shuffle} title={view.shuffle ? 'At random. Press for in turn.' : 'In turn. Press for at random.'} onclick={() => jb?.setShuffle(!view?.shuffle)}>🔀</button>
			<input type="range" min="0" max="1" step="0.01" value={view.volume} aria-label="Volume" title="Volume" oninput={(e) => jb?.setVolume((e.currentTarget as HTMLInputElement).valueAsNumber)} />
		</div>
		{#if view.note}<p class="note">{view.note}</p>{/if}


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

		<ol class="list">
			{#each view.items as it, i (i)}
				<li class:current={i === view.index}>
					<input type="checkbox" checked={it.on} aria-label="Play {it.label}" onchange={(e) => jb?.setOn(i, (e.currentTarget as HTMLInputElement).checked)} />
					<button type="button" class="pick" title="Play {it.label}" onclick={() => void jb?.playAt(i)}>{it.label}</button>
					{#if it.item.kind !== 'track'}<button type="button" class="x" title="Take it off the list" onclick={() => jb?.remove(i)}>×</button>{/if}
				</li>
			{/each}
		</ol>

		<form class="add" onsubmit={(e) => { e.preventDefault(); addUrl(); }}>
			<input type="url" placeholder="A YouTube video or playlist, a Bandcamp embed, an MP3…" bind:value={url} aria-label="Add music by its address" />
			<button type="submit">Add</button>
		</form>
		<p class="tribute">
			The Infinite Jukebox is named for Paul Lamere's
			<a href="https://musicmachinery.com/2012/11/12/the-infinite-jukebox/" target="_blank" rel="noopener">Infinite Jukebox</a>
			(2012), built on The Echo Nest's analysis of music by Tristan Jehan, Brian Whitman and their colleagues.
		</p>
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
	.tribute { margin: 2px 0 0; opacity: 0.6; font-size: 10.5px; line-height: 1.35; }
	.tribute a { color: inherit; }
	.player { display: none; width: 100%; aspect-ratio: 16 / 9; background: #000; border-radius: 4px; overflow: hidden; }
	.player.shown { display: block; }
	.musicians { display: flex; flex-wrap: wrap; gap: 4px 10px; }
	.links { display: flex; flex-direction: column; gap: 2px; margin-top: 4px; }
	.links a { color: inherit; }
	.tnote, .perm { opacity: 0.85; }
	details p { margin: 4px 0; }
	.list { margin: 0; padding: 0 0 0 4px; list-style: none; max-height: 220px; overflow: auto; }
	.list li { display: flex; align-items: flex-start; gap: 4px; }
	.list li input[type='checkbox'] { margin-top: 3px; flex: 0 0 auto; }
	.list li.current .pick { font-weight: 700; color: #7fdcff; }
	.pick { flex: 1; text-align: left; background: none; border: 0; color: inherit; cursor: pointer; padding: 2px 0; }
	.x { background: none; border: 0; color: inherit; cursor: pointer; opacity: 0.6; }
	.add { display: flex; gap: 4px; }
	.add input { flex: 1; min-width: 0; }
</style>
