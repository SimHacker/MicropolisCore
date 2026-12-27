<script lang="ts">
	/**
	 * The heads-up display of the music: whose piece is playing, and what Essentia hears in it, live,
	 * with a little graph for each measure of what was heard in the last twenty seconds, now at the
	 * right, carried on across the Infinite Jukebox's jumps. Worded for musicians and everyone else: the term, then what it means.
	 */
	import type { MusicNow, InfiniteSource } from '@hyperties/jukebox';
	import InfiniteMap from '@hyperties/jukebox/InfiniteMap.svelte';

	let { m, title, artist, album, year, infinite = null }: { m: MusicNow | null; title: string; artist: string; album: string; year?: number; infinite?: InfiniteSource | null } = $props();

	const SPAN = 20;
	const W = 92, H = 18;

	/**
	 * What was heard, not what the piece's analysis has around the playhead: each measure's value
	 * as it played, every twentieth of a second, for the last SPAN seconds of listening. A jump of
	 * the Infinite Jukebox, or a seek, just goes on from there, as the ear does; a new piece starts
	 * a new log.
	 */
	type Heard = { at: number; energy: number; brightness: number; density: number; danceability: number; loudness: number };
	let heard: Heard[] = [];
	let heardOf = '';
	let now = $state(0);
	$effect(() => {
		const mm = m;
		if (!mm) return;
		const t = performance.now() / 1000;
		const piece = `${title}\u0000${artist}`;
		if (piece !== heardOf) {
			heard = [];
			heardOf = piece;
		}
		const last = heard[heard.length - 1];
		if (last && t - last.at < 0.05) return;
		heard.push({ at: t, energy: mm.energy, brightness: mm.brightness, density: mm.density, danceability: mm.danceability, loudness: mm.loudnessDb });
		while (heard.length && heard[0]!.at < t - SPAN) heard.shift();
		now = t;
	});

	/** One measure's log as an SVG polyline, scaled `floor` to `top`, now at the right. */
	function spark(key: Exclude<keyof Heard, 'at'>, top: number, floor = 0, _now = now): string {
		return heard
			.map((h) => {
				const v = Math.max(0, Math.min(1, (h[key] - floor) / (top - floor || 1)));
				return `${(((h.at - (_now - SPAN)) / SPAN) * W).toFixed(1)},${(H - 1 - v * (H - 2)).toFixed(1)}`;
			})
			.join(' ');
	}
	const pct = (v: number) => `${Math.round(Math.max(0, Math.min(1, v)) * 100)}%`;
</script>

<div class="music-hud" aria-label="The music playing, and what is heard in it">
	{#if m}
		{@const a = m.analysis}
		<div class="hud-what"><b>{title}</b> — {artist} <span class="hud-album"><i>{album}</i>{year ? ` (${year})` : ''}</span></div>
		<div class="hud-line">
			<b>{Math.round(m.bpm)} BPM</b> (beats per minute) · key <b>{a.key.key} {a.key.scale}</b>
		</div>
		<div class="hud-line hud-bar">
			<span class="hud-beats">
				{#each [0, 1, 2, 3] as b (b)}
					<span class="hud-beat" class:down={b === 0} style="opacity: {b === m.barBeat ? 1 - m.beatPhase * 0.7 : 0.2}"></span>
				{/each}
			</span>
			beat <b>{m.barBeat + 1}</b> of 4 · section <b>{m.section + 1}</b> of {a.sections.length + 1}
		</div>
		<div class="hud-gloss hud-small">a new section starts where the music changes</div>
		{#each [
			{ name: 'Energy', gloss: 'RMS level: how hard it plays', value: pct(m.energy), path: spark('energy', 1, 0, now) },
			{ name: 'Brightness', gloss: 'spectral centroid: treble', value: pct(m.brightness), path: spark('brightness', 1, 0, now) },
			{ name: 'Onsets', gloss: 'note attacks a second', value: `${m.density.toFixed(1)}/s`, path: spark('density', 10, 0, now) },
			{ name: 'Danceability', gloss: 'steady beat, last 8 s', value: `${m.danceability.toFixed(2)}`, sub: `song ${a.danceability.toFixed(2)}`, path: spark('danceability', 2, 0, now) },
			{ name: 'Loudness', gloss: 'decibels', value: `${m.loudnessDb.toFixed(0)} dB`, path: spark('loudness', -5, -45, now) },
		] as row (row.name)}
			<div class="hud-row" title="{row.name}: {row.gloss}">
				<span class="hud-name">{row.name}<span class="hud-gloss hud-small">{row.gloss}</span></span>
				<svg class="hud-spark" viewBox="0 0 {W} {H}" width={W} height={H} aria-hidden="true">
					<polyline points={row.path} />
					<line x1={W - 0.5} y1="0" x2={W - 0.5} y2={H} />
				</svg>
				<span class="hud-val">{row.value}{#if row.sub}<span class="hud-gloss hud-small">{row.sub}</span>{/if}</span>
			</div>
		{/each}
		{#if infinite}
			<div class="hud-map"><InfiniteMap source={infinite} size={170} /></div>
		{/if}
		<div class="hud-foot">Heard by Essentia (Music Technology Group, Barcelona)</div>
	{:else}
		<div class="hud-line">Play a song to see what is heard in it.</div>
	{/if}
</div>

<style>
	.music-hud {
		position: absolute;
		left: 12px;
		bottom: 12px;
		width: 310px;
		padding: 7px 10px 6px;
		background: rgba(0, 0, 0, 0.6);
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-radius: 8px;
		color: #e8eef5;
		font: 11px/1.35 system-ui, sans-serif;
		z-index: 5;
		pointer-events: none;
		font-variant-numeric: tabular-nums;
	}
	.hud-what {
		font-size: 13px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		margin-bottom: 2px;
	}
	.hud-album { opacity: 0.7; font-size: 11px; }
	.hud-line { margin: 1px 0; }
	.hud-bar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
	.hud-beats { display: inline-flex; gap: 4px; }
	.hud-beat { width: 10px; height: 10px; border-radius: 5px; background: #7fdcff; }
	.hud-beat.down { background: #ffd166; }
	.hud-gloss { opacity: 0.6; }
	.hud-row {
		display: grid;
		grid-template-columns: 1fr 92px 54px;
		gap: 6px;
		align-items: center;
		margin: 2px 0;
	}
	.hud-name, .hud-val { line-height: 1.15; }
	.hud-small { display: block; font-size: 9.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.hud-val { text-align: right; white-space: nowrap; }
	.hud-spark polyline { fill: none; stroke: #7fdcff; stroke-width: 1.3; }
	.hud-spark line { stroke: #ffd166; stroke-width: 1; }
	.hud-map { margin: 4px 0 2px; pointer-events: auto; }
	.hud-foot { margin-top: 3px; opacity: 0.45; font-size: 9.5px; }
</style>
