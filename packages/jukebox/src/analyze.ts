/**
 * A piece's analysis made in the browser, from its decoded audio, with no service and no library:
 * the same `MusicAnalysis` that tools/music-analysis/analyze.py writes with Essentia, so the
 * Infinite Jukebox, the heads-up display and the dancers read it alike. It runs in a worker or in
 * Node; a four-minute piece takes a second or two.
 *
 * What it measures, and how it differs from analyze.py:
 *   - beats: an onset envelope (spectral flux over mel bands), its tempo from autocorrelation,
 *     and the beats by dynamic programming (Ellis, "Beat Tracking by Dynamic Programming", 2007),
 *     where analyze.py uses Essentia's RhythmExtractor2013;
 *   - downbeats: as analyze.py, the grouping in fours whose first beats carry the most bass;
 *   - per-beat timbre (MFCC), harmony (a 12-bin chroma from the spectrum) and loudness, and the
 *     jump graph from them: `infiniteGraph` is analyze.py's `infinite()` line for line;
 *   - curves twice a second (energy, loudness, brightness), onsets and their density, sections
 *     from a novelty curve over the MFCCs (analyze.py uses SBic), and the key from the chroma by
 *     the Krumhansl profiles. Danceability is not measured: 0, with no curve.
 */
import type { MusicAnalysis } from './analysis.js';
import type { InfiniteGraph } from './infinite.js';

/** Decoded audio: one channel, or channels averaged, at its own sample rate. */
export interface Pcm {
	samples: Float32Array;
	rate: number;
}

const CURVE_HZ = 2;

// ---------------------------------------------------------------- the spectrum

/** In-place radix-2 FFT of re and im, length a power of two. */
function fft(re: Float64Array, im: Float64Array): void {
	const n = re.length;
	for (let i = 1, j = 0; i < n; i++) {
		let bit = n >> 1;
		for (; j & bit; bit >>= 1) j ^= bit;
		j ^= bit;
		if (i < j) {
			[re[i], re[j]] = [re[j]!, re[i]!];
			[im[i], im[j]] = [im[j]!, im[i]!];
		}
	}
	for (let len = 2; len <= n; len <<= 1) {
		const ang = (-2 * Math.PI) / len;
		const wr = Math.cos(ang), wi = Math.sin(ang);
		for (let i = 0; i < n; i += len) {
			let cr = 1, ci = 0;
			for (let k = 0; k < len / 2; k++) {
				const a = i + k, b = a + len / 2;
				const tr = re[b]! * cr - im[b]! * ci, ti = re[b]! * ci + im[b]! * cr;
				re[b] = re[a]! - tr;
				im[b] = im[a]! - ti;
				re[a] = re[a]! + tr;
				im[a] = im[a]! + ti;
				const ncr = cr * wr - ci * wi;
				ci = cr * wi + ci * wr;
				cr = ncr;
			}
		}
	}
}

/** Magnitude spectra of frames of `size`, every `hop` samples, through `window`; frame k is centered at k*hop + size/2. */
function spectra(x: Float32Array, size: number, hop: number, window: Float64Array): Float64Array[] {
	const out: Float64Array[] = [];
	const re = new Float64Array(size), im = new Float64Array(size);
	for (let start = 0; start + size <= x.length || (start === 0 && x.length > 0); start += hop) {
		for (let i = 0; i < size; i++) {
			re[i] = (x[start + i] ?? 0) * window[i]!;
			im[i] = 0;
		}
		fft(re, im);
		const mag = new Float64Array(size / 2 + 1);
		for (let i = 0; i <= size / 2; i++) mag[i] = Math.hypot(re[i]!, im[i]!);
		out.push(mag);
		if (start + size > x.length) break;
	}
	return out;
}

const hann = (n: number): Float64Array => Float64Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
const blackmanHarris = (n: number): Float64Array =>
	Float64Array.from({ length: n }, (_, i) => {
		const t = (2 * Math.PI * i) / (n - 1);
		return 0.35875 - 0.48829 * Math.cos(t) + 0.14128 * Math.cos(2 * t) - 0.01168 * Math.cos(3 * t);
	});

/** Triangular mel filters over the bins of an FFT of `size` at `rate`. */
function melBank(bands: number, size: number, rate: number, lo: number, hi: number): Float64Array[] {
	const mel = (f: number): number => 2595 * Math.log10(1 + f / 700);
	const hz = (m: number): number => 700 * (10 ** (m / 2595) - 1);
	const pts = Array.from({ length: bands + 2 }, (_, i) => hz(mel(lo) + ((mel(hi) - mel(lo)) * i) / (bands + 1)));
	const bin = (f: number): number => (f * size) / rate;
	return Array.from({ length: bands }, (_, b) => {
		const w = new Float64Array(size / 2 + 1);
		const [l, c, r] = [bin(pts[b]!), bin(pts[b + 1]!), bin(pts[b + 2]!)];
		for (let i = Math.floor(l); i <= Math.ceil(r) && i <= size / 2; i++) {
			if (i < 0) continue;
			w[i] = i < c ? Math.max(0, (i - l) / (c - l || 1)) : Math.max(0, (r - i) / (r - c || 1));
		}
		return w;
	});
}

const dot = (a: Float64Array, b: Float64Array): number => {
	let s = 0;
	for (let i = 0; i < a.length; i++) s += a[i]! * b[i]!;
	return s;
};

/** 13 MFCCs (log mel energies through a DCT-II), as Essentia's MFCC gives them. */
function mfcc(mag: Float64Array, bank: Float64Array[]): number[] {
	const logs = bank.map((w) => {
		let e = 0;
		for (let i = 0; i < w.length; i++) e += w[i]! * mag[i]! * mag[i]!;
		return Math.log10(e + 1e-10);
	});
	const n = logs.length;
	return Array.from({ length: 13 }, (_, k) => {
		let s = 0;
		for (let i = 0; i < n; i++) s += logs[i]! * Math.cos((Math.PI * k * (i + 0.5)) / n);
		return s * Math.sqrt((k === 0 ? 1 : 2) / n);
	});
}

/**
 * 12 pitch classes, C first, each bin's power to its nearest semitone; the largest is 1. From 250
 * Hz, where a bin of a 2048-point FFT is narrower than a semitone, to 5000 Hz.
 */
function chroma(mag: Float64Array, size: number, rate: number): number[] {
	const c = new Array(12).fill(0) as number[];
	for (let i = 1; i < mag.length; i++) {
		const f = (i * rate) / size;
		if (f < 250 || f > 5000) continue;
		const pc = ((Math.round(12 * Math.log2(f / 440)) + 9) % 12 + 12) % 12;
		c[pc]! += mag[i]! * mag[i]!;
	}
	const top = Math.max(...c);
	return top > 0 ? c.map((x) => x / top) : c;
}

// ---------------------------------------------------------------- beats

/** The onset envelope: half-wave rectified flux of log mel bands, every `hop` samples, with its slow trend taken out. */
function onsetEnvelope(x: Float32Array, rate: number, hop: number): Float64Array {
	const size = 2048;
	const specs = spectra(x, size, hop, hann(size));
	const bank = melBank(40, size, rate, 30, Math.min(8000, rate / 2));
	let prev: number[] | null = null;
	const env = new Float64Array(specs.length);
	specs.forEach((mag, k) => {
		const bands = bank.map((w) => Math.log10(1 + 1000 * dot(w, mag)));
		if (prev) {
			let s = 0;
			for (let b = 0; b < bands.length; b++) s += Math.max(0, bands[b]! - prev[b]!);
			env[k] = s;
		}
		prev = bands;
	});
	// Take out a moving mean of about a second, and scale to unit deviation.
	const w = Math.max(1, Math.round(rate / hop / 2));
	const out = new Float64Array(env.length);
	let sum = 0;
	for (let i = 0; i < env.length; i++) {
		sum += env[i]! - (i - 2 * w - 1 >= 0 ? env[i - 2 * w - 1]! : 0);
		const n = Math.min(i + 1, 2 * w + 1);
		out[i] = Math.max(0, env[Math.max(0, i - w)]! - sum / n);
	}
	// The window above is centered w frames back; shift so frame i is time i.
	const shifted = new Float64Array(env.length);
	for (let i = 0; i < env.length; i++) shifted[i] = out[Math.min(env.length - 1, i + w)]!;
	let m = 0, v = 0;
	for (const e of shifted) m += e;
	m /= shifted.length || 1;
	for (const e of shifted) v += (e - m) ** 2;
	const sd = Math.sqrt(v / (shifted.length || 1)) || 1;
	return shifted.map((e) => e / sd);
}

/** The beat period in envelope frames: autocorrelation, weighted toward 120 bpm on a log scale (Ellis). */
function beatPeriod(env: Float64Array, fps: number): number {
	const minLag = Math.floor((fps * 60) / 220), maxLag = Math.ceil((fps * 60) / 40);
	let best = 0, bestLag = Math.round((fps * 60) / 120);
	for (let lag = minLag; lag <= maxLag && lag < env.length; lag++) {
		let s = 0;
		for (let i = lag; i < env.length; i++) s += env[i]! * env[i - lag]!;
		const bpm = (fps * 60) / lag;
		const weight = Math.exp(-0.5 * (Math.log2(bpm / 120) / 0.9) ** 2);
		const score = (weight * s) / (env.length - lag);
		if (score > best) {
			best = score;
			bestLag = lag;
		}
	}
	// Refine to a fraction of a frame from the peak's neighbors.
	const ac = (lag: number): number => {
		let s = 0;
		for (let i = lag; i < env.length; i++) s += env[i]! * env[i - lag]!;
		return s / (env.length - lag);
	};
	const [a, b, c] = [ac(bestLag - 1), ac(bestLag), ac(bestLag + 1)];
	const d = a - 2 * b + c;
	return bestLag + (d < 0 ? (0.5 * (a - c)) / d : 0);
}

/** Beat frames by dynamic programming: each beat's onset strength plus the best earlier beat, penalized by how far its gap is from the period. */
function trackBeats(env: Float64Array, period: number, tightness = 100): number[] {
	const n = env.length;
	const score = new Float64Array(n), back = new Int32Array(n).fill(-1);
	for (let t = 0; t < n; t++) {
		let best = -Infinity, arg = -1;
		const lo = Math.max(0, Math.round(t - 2 * period)), hi = Math.round(t - period / 2);
		for (let p = lo; p <= hi; p++) {
			const s = score[p]! - tightness * Math.log((t - p) / period) ** 2;
			if (s > best) {
				best = s;
				arg = p;
			}
		}
		score[t] = env[t]! + (arg >= 0 ? best : 0);
		back[t] = arg;
	}
	// End on the best-scoring frame in the last period, then follow the chain back.
	let t = n - 1, best = -Infinity;
	for (let i = Math.max(0, Math.floor(n - period)); i < n; i++)
		if (score[i]! > best) {
			best = score[i]!;
			t = i;
		}
	const beats: number[] = [];
	for (; t >= 0; t = back[t]!) beats.push(t);
	return beats.reverse();
}

/** Onset times: peaks of the envelope over its local mean by a margin, at least 50 ms apart. */
function pickOnsets(env: Float64Array, fps: number): number[] {
	const out: number[] = [];
	const w = Math.round(fps * 0.1), gap = Math.round(fps * 0.05);
	let last = -Infinity;
	for (let i = 1; i < env.length - 1; i++) {
		if (env[i]! < env[i - 1]! || env[i]! < env[i + 1]!) continue;
		let m = 0, k = 0;
		for (let j = Math.max(0, i - w); j <= Math.min(env.length - 1, i + w); j++, k++) m += env[j]!;
		if (env[i]! > m / k + 0.6 && i - last >= gap) {
			out.push(i / fps);
			last = i;
		}
	}
	return out;
}

// ---------------------------------------------------------------- the jump graph

const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
const percentile = (xs: number[], p: number): number => {
	const s = [...xs].sort((a, b) => a - b);
	if (!s.length) return 0;
	const at = (p / 100) * (s.length - 1);
	const lo = Math.floor(at), hi = Math.ceil(at);
	return s[lo]! + (s[hi]! - s[lo]!) * (at - lo);
};

/** Per beat (from one beat to the next): mean MFCC without the first coefficient, mean chroma, and loudness in dB. */
function beatFeatures(pcm: Pcm, beats: number[]): { timbre: number[][]; chroma: number[][]; loud: number[] } {
	const size = 2048, hop = 1024;
	const specs = spectra(pcm.samples, size, hop, blackmanHarris(size));
	const bank = melBank(40, size, pcm.rate, 0, Math.min(11000, pcm.rate / 2));
	const times = specs.map((_, k) => (k * hop + size / 2) / pcm.rate);
	const mf = specs.map((m) => mfcc(m, bank).slice(1));
	const ch = specs.map((m) => chroma(m, size, pcm.rate));
	const rms = specs.map((_, k) => {
		let s = 0;
		for (let i = 0; i < size; i++) s += (pcm.samples[k * hop + i] ?? 0) ** 2;
		return Math.sqrt(s / size);
	});
	const timbre: number[][] = [], chromas: number[][] = [], loud: number[] = [];
	for (let i = 0; i + 1 < beats.length; i++) {
		let sel = times.map((t, k) => (t >= beats[i]! && t < beats[i + 1]! ? k : -1)).filter((k) => k >= 0);
		if (!sel.length) {
			let near = 0;
			times.forEach((t, k) => Math.abs(t - beats[i]!) < Math.abs(times[near]! - beats[i]!) && (near = k));
			sel = [near];
		}
		const avg = (rows: number[][]): number[] => rows[0]!.map((_, c) => mean(rows.map((r) => r[c]!)));
		timbre.push(avg(sel.map((k) => mf[k]!)));
		chromas.push(avg(sel.map((k) => ch[k]!)));
		loud.push(20 * Math.log10(mean(sel.map((k) => rms[k]!)) + 1e-9));
	}
	return { timbre, chroma: chromas, loud };
}

/** analyze.py's `infinite()`: beat i can be left for beat j when the two sound alike and so do the beats before them, at the same place in the bar, at least 8 beats apart. */
export function infiniteGraph(pcm: Pcm, beats: number[], downbeats: number[]): InfiniteGraph | null {
	const n = beats.length - 1;
	if (n < 16) return null;
	const f = beatFeatures(pcm, beats);
	const zscore = (rows: number[][]): number[][] => {
		const cols = rows[0]!.length;
		const mu = Array.from({ length: cols }, (_, c) => mean(rows.map((r) => r[c]!)));
		const sd = Array.from({ length: cols }, (_, c) => Math.sqrt(mean(rows.map((r) => (r[c]! - mu[c]!) ** 2))) || 1);
		return rows.map((r) => r.map((x, c) => (x - mu[c]!) / sd[c]!));
	};
	const tz = zscore(f.timbre);
	const lz = zscore(f.loud.map((l) => [l])).map((r) => r[0]!);
	const cz = f.chroma.map((r) => {
		const len = Math.hypot(...r) + 1e-9;
		return r.map((x) => x / len);
	});
	const d = Array.from({ length: n }, (_, i) =>
		Array.from({ length: n }, (_, j) => {
			let t = 0, c = 0;
			for (let k = 0; k < tz[i]!.length; k++) t += (tz[i]![k]! - tz[j]![k]!) ** 2;
			for (let k = 0; k < 12; k++) c += cz[i]![k]! * cz[j]![k]!;
			return Math.sqrt(t / tz[i]!.length) + 2 * (1 - c) + 0.5 * Math.abs(lz[i]! - lz[j]!);
		}),
	);
	const dd = d.map((row, i) => row.map((x, j) => (i === 0 || j === 0 ? Infinity : 0.6 * x + 0.4 * d[i - 1]![j - 1]!)));

	const first = downbeats.length && beats.includes(downbeats[0]!) ? beats.indexOf(downbeats[0]!) : 0;
	const bar = Array.from({ length: n }, (_, i) => (((i - first) % 4) + 4) % 4);

	const MIN_GAP = 8, PER_BEAT = 4;
	const ok = (i: number, j: number): boolean => Math.abs(i - j) >= MIN_GAP && bar[i] === bar[j] && Number.isFinite(dd[i]![j]!);
	const cand: number[] = [];
	for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) if (ok(i, j)) cand.push(dd[i]![j]!);
	if (!cand.length) return null;
	const threshold = percentile(cand, 6);
	const jumps: [number, number, number][] = [];
	for (let i = 1; i < n; i++) {
		const js: number[] = [];
		for (let j = 1; j < n; j++) if (ok(i, j) && dd[i]![j]! <= threshold) js.push(j);
		js.sort((a, b) => dd[i]![a]! - dd[i]![b]!);
		for (const j of js.slice(0, PER_BEAT)) jumps.push([i, j, round(threshold ? 1 - dd[i]![j]! / threshold : 0, 3)]);
	}
	const back = jumps.filter(([i, j]) => j < i).map(([i]) => i);
	const last = back.length ? Math.max(...back) : null;

	// A color per beat from its timbre: the first three principal components, to 0..255.
	const pcs = principal(tz, 3);
	const lo = [0, 1, 2].map((c) => percentile(pcs.map((r) => r[c]!), 3));
	const hi = [0, 1, 2].map((c) => percentile(pcs.map((r) => r[c]!), 97));
	const colors = pcs.map((r) => '#' + r.map((x, c) => Math.round(60 + 195 * Math.min(1, Math.max(0, (x - lo[c]!) / (hi[c]! > lo[c]! ? hi[c]! - lo[c]! : 1)))).toString(16).padStart(2, '0')).join(''));

	return { beats: n, bar, loudness_db: f.loud.map((x) => round(x, 1)), colors, jumps, threshold: round(threshold, 4), last_jump_back: last };
}

/** The rows projected on their first `k` principal components, by power iteration on the covariance. */
function principal(rows: number[][], k: number): number[][] {
	const dims = rows[0]!.length;
	const mu = Array.from({ length: dims }, (_, c) => mean(rows.map((r) => r[c]!)));
	const x = rows.map((r) => r.map((v, c) => v - mu[c]!));
	const cov = Array.from({ length: dims }, (_, a) => Array.from({ length: dims }, (_, b) => mean(x.map((r) => r[a]! * r[b]!))));
	const vecs: number[][] = [];
	for (let p = 0; p < k; p++) {
		let v = Array.from({ length: dims }, (_, i) => Math.sin(i + p + 1));
		for (let it = 0; it < 100; it++) {
			let w = cov.map((row) => row.reduce((s, c, j) => s + c * v[j]!, 0));
			for (const u of vecs) {
				const pr = w.reduce((s, c, j) => s + c * u[j]!, 0);
				w = w.map((c, j) => c - pr * u[j]!);
			}
			const len = Math.hypot(...w) || 1;
			v = w.map((c) => c / len);
		}
		vecs.push(v);
	}
	return x.map((r) => vecs.map((v) => r.reduce((s, c, j) => s + c * v[j]!, 0)));
}

// ---------------------------------------------------------------- the rest of the analysis

const round = (x: number, places: number): number => Math.round(x * 10 ** places) / 10 ** places;
const norm = (xs: number[]): number[] => {
	const lo = percentile(xs, 2), hi = percentile(xs, 98);
	return hi <= lo ? xs.map(() => 0) : xs.map((x) => round(Math.min(1, Math.max(0, (x - lo) / (hi - lo))), 3));
};

const MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

/** The key whose Krumhansl profile best correlates with the piece's chroma. */
function keyOf(c: number[]): { key: string; scale: string; strength: number } {
	const corr = (a: number[], b: number[]): number => {
		const ma = mean(a), mb = mean(b);
		let s = 0, sa = 0, sb = 0;
		for (let i = 0; i < 12; i++) {
			s += (a[i]! - ma) * (b[i]! - mb);
			sa += (a[i]! - ma) ** 2;
			sb += (b[i]! - mb) ** 2;
		}
		return s / Math.sqrt(sa * sb || 1);
	};
	let best = { key: 'C', scale: 'major', strength: -1 };
	for (let k = 0; k < 12; k++)
		for (const [scale, prof] of [['major', MAJOR], ['minor', MINOR]] as const) {
			const r = corr(c, prof.map((_, i) => prof[(i - k + 12) % 12]!));
			if (r > best.strength) best = { key: NAMES[k]!, scale, strength: r };
		}
	return { ...best, strength: round(best.strength, 3) };
}

/** Section boundaries: peaks of a checkerboard novelty over the MFCCs' self-similarity, half-second frames, well above the rest (the mean and two deviations), at least 20 s apart and 5 s from either end. */
function sectionsOf(mfccs: number[][], seconds: number): number[] {
	const n = mfccs.length, half = 16;
	const z = mfccs.map((r) => {
		const len = Math.hypot(...r) || 1;
		return r.map((x) => x / len);
	});
	const sim = (i: number, j: number): number => z[i]!.reduce((s, x, k) => s + x * z[j]![k]!, 0);
	const nov = new Array(n).fill(0) as number[];
	for (let t = half; t < n - half; t++) {
		let s = 0;
		for (let a = -half; a < half; a++)
			for (let b = -half; b < half; b++) s += (a < 0 === b < 0 ? 1 : -1) * sim(t + a, t + b);
		nov[t] = s;
	}
	const inner = nov.slice(half, n - half);
	const mu = mean(inner);
	const thresh = mu + 2 * Math.sqrt(mean(inner.map((x) => (x - mu) ** 2)));
	const out: number[] = [];
	for (let t = 1; t < n - 1; t++) {
		const time = t / CURVE_HZ;
		if (nov[t]! < thresh || nov[t]! < nov[t - 1]! || nov[t]! < nov[t + 1]! || time < 5 || time > seconds - 5) continue;
		if (out.length && time - out[out.length - 1]! < 20) {
			if (nov[t]! > nov[Math.round(out[out.length - 1]! * CURVE_HZ)]!) out[out.length - 1] = time;
			continue;
		}
		out.push(time);
	}
	return out.map((t) => round(t, 2));
}

/** The whole analysis of a piece, in the form analyze.py writes. */
export function analyzePcm(pcm: Pcm, piece: string): MusicAnalysis & { made_by: string } {
	const { samples, rate } = pcm;
	const seconds = samples.length / rate;

	// Beats.
	const hop = 512, fps = rate / hop;
	const env = onsetEnvelope(samples, rate, hop);
	// The period from autocorrelation, then again from the median gap of a first tracking, which
	// corrects a tempo a percent or two off before it drifts the beats. A frame's time is its
	// window's center (2048 samples, so half of it after the frame's start).
	let period = beatPeriod(env, fps);
	const first = trackBeats(env, period, 60);
	if (first.length > 8) {
		// The mean of the gaps within a tenth of the period: a median would be a whole frame.
		const gaps = first.slice(1).map((f, i) => f - first[i]!).filter((g) => Math.abs(g - period) / period < 0.1);
		if (gaps.length > 8) period = mean(gaps);
	}
	const center = 1024 / rate;
	const beats = trackBeats(env, period, 60).map((f) => round(f / fps + center, 3)).filter((t) => t <= seconds);
	const bpm = (fps * 60) / period;

	// Downbeats: of the four groupings in fours, the one whose first beats have the most bass.
	let downbeats: number[] = [];
	const curveSize = 2048;
	if (beats.length >= 8) {
		const specs = spectra(samples, curveSize, curveSize / 2, hann(curveSize));
		const bassBin = Math.round((150 * curveSize) / rate);
		const bassAt = (t: number): number => {
			const m = specs[Math.min(specs.length - 1, Math.max(0, Math.round((t * rate) / (curveSize / 2))))]!;
			let s = 0;
			for (let i = 1; i <= bassBin; i++) s += m[i]! ** 2;
			return s;
		};
		const bass = beats.map(bassAt);
		let bestK = 0, bestV = -1;
		for (let k = 0; k < 4; k++) {
			const v = mean(bass.filter((_, i) => i % 4 === k));
			if (v > bestV) {
				bestV = v;
				bestK = k;
			}
		}
		downbeats = beats.filter((_, i) => i % 4 === bestK);
	}

	// Curves twice a second.
	const block = Math.floor(rate / CURVE_HZ);
	const energy: number[] = [], loudness: number[] = [], bright: number[] = [], curveMfcc: number[][] = [];
	const win = hann(curveSize), bank = melBank(40, curveSize, rate, 0, Math.min(11000, rate / 2));
	const chromaSum = new Array(12).fill(0) as number[];
	for (let start = 0; start < Math.max(1, samples.length - block); start += block) {
		let s = 0;
		for (let i = 0; i < block; i++) s += (samples[start + i] ?? 0) ** 2;
		energy.push(Math.sqrt(s / block));
		loudness.push(round(10 * Math.log10(s ** 0.67 + 1e-12), 2));
		const [mag] = spectra(samples.subarray(start, start + curveSize), curveSize, curveSize, win);
		let num = 0, den = 0;
		mag!.forEach((m, i) => {
			num += m * ((i * rate) / curveSize);
			den += m;
		});
		bright.push(den ? num / den / (rate / 2) : 0);
		curveMfcc.push(mfcc(mag!, bank));
		chroma(mag!, curveSize, rate).forEach((c, i) => (chromaSum[i]! += c));
	}

	const onsets = pickOnsets(env, fps).map((t) => round(t + center, 3));
	const bins = Math.ceil(seconds / 2);
	const density = Array.from({ length: bins }, (_, b) => onsets.filter((t) => t >= b * 2 && t < b * 2 + 2).length / 2);

	return {
		format: 'music-analysis',
		version: 1,
		piece,
		made_by: 'the browser, packages/jukebox/src/analyze.ts',
		seconds: round(seconds, 2),
		tempo: { bpm: round(bpm, 2), confidence: 0 },
		beats,
		downbeats,
		curves: { hz: CURVE_HZ, energy: norm(energy), loudness_db: loudness, brightness: norm(bright), onset_density: density.map((d) => round(d, 2)), onset_density_hz: 0.5 },
		onsets,
		sections: sectionsOf(curveMfcc, seconds),
		danceability: 0,
		key: keyOf(chromaSum),
		infinite: infiniteGraph(pcm, beats, downbeats),
	};
}
