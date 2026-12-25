/**
 * A piece's analysis (tools/music-analysis/analyze.py, Essentia): its beats, downbeats, curves and
 * sections, checked in beside its sidecar. `musicAt` reads it at a moment of the piece, for a page
 * that dances or plays along.
 */
export interface MusicAnalysis {
	format: 'music-analysis';
	version: 1;
	piece: string;
	seconds: number;
	tempo: { bpm: number; confidence: number };
	beats: number[];
	downbeats: number[];
	curves: { hz: number; energy: number[]; loudness_db: number[]; brightness: number[]; onset_density: number[]; onset_density_hz: number; danceability?: number[]; danceability_hz?: number };
	onsets: number[];
	sections: number[];
	danceability: number;
	key: { key: string; scale: string; strength: number };
	/** The Infinite Jukebox's beats and jumps (infinite.ts), when the analysis has them. */
	infinite?: import('./infinite.js').InfiniteGraph | null;
}

/** The music at one moment: for dancers, lights and a music engine playing along. */
export interface MusicNow {
	/** Seconds into the piece. */
	t: number;
	/** The beat just passed (0-based), how far into the next it is (0 to 1), and the tempo there. */
	beat: number;
	beatPhase: number;
	bpm: number;
	/** The beat just passed began a bar, and which beat of the bar it is (0 on a downbeat). */
	downbeat: boolean;
	barBeat: number;
	/** 0 to 1, over the piece. */
	energy: number;
	brightness: number;
	/** Note attacks a second, near now. */
	density: number;
	/** Essentia's danceability over the last few seconds (0 to about 3; the piece's own in `analysis.danceability`). */
	danceability: number;
	/** Loudness in decibels, near now. */
	loudnessDb: number;
	/** Which section (0-based), and seconds since it began. */
	section: number;
	sectionTime: number;
	analysis: MusicAnalysis;
}

/** The index of the last value in sorted `xs` at or before `t`, or -1. */
function before(xs: number[], t: number): number {
	let lo = 0, hi = xs.length - 1, at = -1;
	while (lo <= hi) {
		const mid = (lo + hi) >> 1;
		if (xs[mid]! <= t) { at = mid; lo = mid + 1; } else hi = mid - 1;
	}
	return at;
}

export function musicAt(a: MusicAnalysis, t: number): MusicNow {
	const b = before(a.beats, t);
	const t0 = a.beats[b] ?? 0;
	const t1 = a.beats[b + 1] ?? t0 + 60 / (a.tempo.bpm || 120);
	const span = Math.max(1e-3, t1 - t0);
	// The tempo here, from the neighbouring beats: a piece that speeds up or slows down is followed.
	const near = a.beats.slice(Math.max(0, b - 4), Math.max(0, b - 4) + 9);
	const gaps = near.slice(1).map((x, i) => x - near[i]!).sort((x, y) => x - y);
	const bpm = gaps.length ? 60 / gaps[gaps.length >> 1]! : a.tempo.bpm;
	const d = before(a.downbeats, t0 + 1e-3);
	const downbeat = d >= 0 && Math.abs(a.downbeats[d]! - t0) < 1e-3;
	const firstDown = a.downbeats[d] ?? 0;
	const barBeat = d >= 0 ? Math.max(0, b - before(a.beats, firstDown + 1e-3)) % 4 : b % 4;
	const i = Math.min(a.curves.energy.length - 1, Math.max(0, Math.floor(t * a.curves.hz)));
	const j = Math.min(a.curves.onset_density.length - 1, Math.max(0, Math.floor(t * a.curves.onset_density_hz)));
	const s = before(a.sections, t);
	return {
		t,
		beat: Math.max(0, b),
		beatPhase: b < 0 ? 0 : Math.min(1, (t - t0) / span),
		bpm,
		downbeat,
		barBeat,
		energy: a.curves.energy[i] ?? 0,
		brightness: a.curves.brightness[i] ?? 0,
		density: a.curves.onset_density[j] ?? 0,
		danceability: a.curves.danceability?.[Math.min((a.curves.danceability?.length ?? 1) - 1, Math.max(0, Math.floor((t - 4) * (a.curves.danceability_hz ?? 0.5))))] ?? a.danceability,
		loudnessDb: a.curves.loudness_db[i] ?? -60,
		section: s + 1,
		sectionTime: t - (a.sections[s] ?? 0),
		analysis: a,
	};
}
