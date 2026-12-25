<script lang="ts">
	/**
	 * The heads-up display of the music: whose piece is playing, and what Essentia hears in it, live,
	 * with a little history graph for each measure (the last twenty seconds, from the piece's analysis,
	 * the playhead at the right). Worded for musicians and everyone else: the term, then what it means.
	 */
	import type { MusicNow, InfiniteSource } from '@hyperties/jukebox';
	import InfiniteMap from '@hyperties/jukebox/InfiniteMap.svelte';

	let { m, title, artist, album, year, infinite = null }: { m: MusicNow | null; title: string; artist: string; album: string; year?: number; infinite?: InfiniteSource | null } = $props();

	const SPAN = 20;
	const W = 92, H = 18;

	/** A curve's last SPAN seconds as an SVG polyline, scaled 0 to `top`. */
	function spark(curve: number[] | undefined, hz: number, t: number, top: number, floor = 0): string {
		if (!curve?.length) return '';
		const n = Math.max(2, Math.round(SPAN * hz));
		const end = Math.floor(t * hz);
		const pts: string[] = [];
		for (let k = 0; k < n; k++) {
			const i = end - (n - 1) + k;
			if (i < 0 || i >= curve.length) continue;
			const v = Math.max(0, Math.min(1, (curve[i]! - floor) / (top - floor || 1)));
			pts.push(`${((k / (n - 1)) * W).toFixed(1)},${(H - 1 - v * (H - 2)).toFixed(1)}`);
		}
		return pts.join(' ');
	}
	const pct = (v: number) => `${Math.round(Math.max(0, Math.min(1, v)) * 100)}%`;
</script>

<div class="music-hud" aria-label="The music playing, and what is heard in it">
	{#if m}
		{@const a = m.analysis}
		{@const c = a.curves}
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
			{ name: 'Energy', gloss: 'RMS level: how hard it plays', value: pct(m.energy), path: spark(c.energy, c.hz, m.t, 1) },
			{ name: 'Brightness', gloss: 'spectral centroid: treble', value: pct(m.brightness), path: spark(c.brightness, c.hz, m.t, 1) },
			{ name: 'Onsets', gloss: 'note attacks a second', value: `${m.density.toFixed(1)}/s`, path: spark(c.onset_density, c.onset_density_hz, m.t, 10) },
			{ name: 'Danceability', gloss: 'steady beat, last 8 s', value: `${m.danceability.toFixed(2)}`, sub: `song ${a.danceability.toFixed(2)}`, path: spark(c.danceability, c.danceability_hz ?? 0.5, Math.max(0, m.t - 4), 2) },
			{ name: 'Loudness', gloss: 'decibels', value: `${m.loudnessDb.toFixed(0)} dB`, path: spark(c.loudness_db, c.hz, m.t, -5, -45) },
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
		<div class="hud-line">Play a song from the Jukebox to see what is heard in it.</div>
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
