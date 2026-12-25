"""Analyse an album's audio with Essentia into tracks the dancers and the music engine can follow.

The audio stays out of git: point this at the folder of WAVs (or MP3s) on your own disk. What it
writes is checked in, one JSON file per piece, in the album's analysis/ folder under content/music:

  beats        every beat, in seconds, and the tempo (RhythmExtractor2013, multifeature)
  downbeats    the first beat of each bar, estimated: of the four ways to group the beats in fours,
               the one whose first beats are loudest in the bass
  energy       a curve, twice a second: RMS level, 0 to 1 over the piece
  loudness     the same frames in decibels
  brightness   spectral centroid, twice a second, 0 to 1 over the piece
  onsets       every note attack, in seconds, and a density curve (attacks a second)
  sections     where the music changes, in seconds (BIC segmentation of MFCCs)
  danceability Essentia's measure (0 to about 3), for the whole piece and as a curve: over an
               eight-second window, every two seconds
  key          key, scale and how sure
  infinite     for the Infinite Jukebox (after Paul Lamere's, on The Echo Nest's analysis): each
               beat's timbre (MFCCs), harmony (HPCP chroma) and loudness, and the jumps: pairs of
               beats that sound alike, at the same place in the bar, with what came before them
               alike too, so the music can leave one and carry on from the other without a seam.
               Each beat also has a colour from its timbre, to draw the map.

  python3 tools/music-analysis/analyze.py <audio-dir> <album-dir-in-content/music>
  python3 tools/music-analysis/analyze.py ~/Music/BeTonal-wavs content/music/jerry-martin/be-tonal
"""
import hashlib, json, os, re, sys
import numpy as np
import essentia
import essentia.standard as es

SR = 44100
FRAME_HZ = 2  # curves are sampled twice a second


def sha1(path):
    h = hashlib.sha1()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def norm(xs):
    xs = np.asarray(xs, dtype=float)
    lo, hi = float(np.percentile(xs, 2)), float(np.percentile(xs, 98))
    if hi <= lo:
        return [0.0] * len(xs)
    return [round(float(min(1.0, max(0.0, (x - lo) / (hi - lo)))), 3) for x in xs]


def beat_features(audio, beats):
    """Per beat (from one beat to the next): mean MFCC (timbre, without the first, loudness,
    coefficient), mean HPCP chroma (harmony), and loudness in dB."""
    window, spectrum = es.Windowing(type='blackmanharris62'), es.Spectrum()
    mfcc_alg = es.MFCC(numberCoefficients=13)
    peaks = es.SpectralPeaks(orderBy='magnitude', magnitudeThreshold=1e-5, maxPeaks=60, minFrequency=40, maxFrequency=5000)
    hpcp_alg = es.HPCP(size=12)
    rms_alg = es.RMS()
    hop, size = 1024, 2048
    frames_t, mfccs, chromas, rmss = [], [], [], []
    for k, frame in enumerate(es.FrameGenerator(audio, frameSize=size, hopSize=hop, startFromZero=True)):
        spec = spectrum(window(frame))
        mfccs.append(mfcc_alg(spec)[1][1:])
        f, m = peaks(spec)
        chromas.append(hpcp_alg(f, m))
        rmss.append(rms_alg(frame))
        frames_t.append((k * hop + size / 2) / SR)
    frames_t = np.asarray(frames_t)
    mfccs, chromas, rmss = np.asarray(mfccs), np.asarray(chromas), np.asarray(rmss)
    out = []
    for i in range(len(beats) - 1):
        sel = (frames_t >= beats[i]) & (frames_t < beats[i + 1])
        if not sel.any():
            sel = np.abs(frames_t - beats[i]) == np.min(np.abs(frames_t - beats[i]))
        out.append((mfccs[sel].mean(0), chromas[sel].mean(0), 20 * np.log10(float(rmss[sel].mean()) + 1e-9)))
    return out


def infinite(audio, beats, downbeats):
    """The jump graph. Beat i can be left for beat j (play j where i would have played) when the
    two sound alike and so do the beats before them, they fall at the same place in the bar, and
    they are far enough apart for the jump to be heard as a change."""
    n = len(beats) - 1
    if n < 16:
        return None
    feats = beat_features(audio, beats)
    timbre = np.array([f[0] for f in feats])
    chroma = np.array([f[1] for f in feats])
    loud = np.array([f[2] for f in feats])

    def z(x):
        sd = x.std(0)
        sd[sd == 0] = 1
        return (x - x.mean(0)) / sd
    tz, lz = z(timbre), z(loud[:, None])
    cz = chroma / (np.linalg.norm(chroma, axis=1, keepdims=True) + 1e-9)

    # Distances: timbre (Euclidean over z-scored MFCCs, per coefficient), harmony (cosine), loudness.
    dt = np.sqrt(((tz[:, None, :] - tz[None, :, :]) ** 2).mean(2))
    dc = 1 - cz @ cz.T
    dl = np.abs(lz - lz.T)
    d = dt + 2.0 * dc + 0.5 * dl
    # With the beat before alike too, so the way into the jump sounds as it would have.
    dd = d.copy()
    dd[1:, 1:] = 0.6 * d[1:, 1:] + 0.4 * d[:-1, :-1]
    dd[0, :] = dd[:, 0] = np.inf

    # Place in the bar, from the estimated downbeats.
    first = beats.index(downbeats[0]) if downbeats and downbeats[0] in beats else 0
    bar = [(i - first) % 4 for i in range(n)]

    MIN_GAP, PER_BEAT = 8, 4
    cand = []
    for i in range(1, n):
        for j in range(1, n):
            if abs(i - j) >= MIN_GAP and bar[i] == bar[j] and np.isfinite(dd[i, j]):
                cand.append(dd[i, j])
    if not cand:
        return None
    threshold = float(np.percentile(cand, 6))
    jumps = []
    for i in range(1, n):
        js = [j for j in range(1, n) if abs(i - j) >= MIN_GAP and bar[i] == bar[j] and dd[i, j] <= threshold]
        js.sort(key=lambda j: dd[i, j])
        for j in js[:PER_BEAT]:
            jumps.append([i, j, round(float(1 - dd[i, j] / threshold) if threshold else 0.0, 3)])

    # Make sure the piece can go on past its end: the last beat with a jump back.
    back = [jp for jp in jumps if jp[1] < jp[0]]
    last = max((jp[0] for jp in back), default=None)

    # A colour per beat from its timbre: the first three principal components, to 0..255.
    u, sv, vt = np.linalg.svd(tz - tz.mean(0), full_matrices=False)
    pcs = tz @ vt[:3].T
    lo, hi = np.percentile(pcs, 3, axis=0), np.percentile(pcs, 97, axis=0)
    rgb = np.clip((pcs - lo) / np.where(hi > lo, hi - lo, 1), 0, 1)
    colours = ['#%02x%02x%02x' % tuple(int(60 + 195 * c) for c in row) for row in rgb]

    return {
        'beats': n,
        'bar': bar,
        'loudness_db': [round(float(x), 1) for x in loud],
        'colours': colours,
        'jumps': jumps,
        'threshold': round(threshold, 4),
        'last_jump_back': last,
    }


def analyse(path):
    audio = es.MonoLoader(filename=path, sampleRate=SR)()
    seconds = len(audio) / SR

    bpm, beats, confidence, _, _ = es.RhythmExtractor2013(method='multifeature')(audio)
    beats = [float(b) for b in beats]

    # Frames for the curves: half a second each.
    hop = SR // FRAME_HZ
    size = 2048
    window, spectrum = es.Windowing(type='hann'), es.Spectrum()
    centroid = es.Centroid(range=SR / 2)
    rms_alg, loud_alg = es.RMS(), es.Loudness()
    energy, loudness, bright = [], [], []
    for start in range(0, max(1, len(audio) - hop), hop):
        block = audio[start:start + hop]
        if len(block) < size:
            block = np.pad(block, (0, size - len(block)))
        energy.append(float(rms_alg(block)))
        l = float(loud_alg(block))
        loudness.append(round(10 * np.log10(l + 1e-12), 2))
        frame = block[:size]
        bright.append(float(centroid(spectrum(window(frame)))))

    # Downbeats: of the four ways to group beats in fours, the one whose first beats carry the most bass.
    downbeats = []
    if len(beats) >= 8:
        bands = es.BeatsLoudness(beats=beats, frequencyBands=[20, 150, 400, 3200, 7000, 22000], sampleRate=SR)(audio)[1]
        bass = np.asarray(bands)[:, 0] if len(bands) else np.zeros(len(beats))
        best = max(range(4), key=lambda k: float(np.mean(bass[k::4])) if len(bass[k::4]) else 0)
        downbeats = beats[best::4]

    onsets, onset_rate = es.OnsetRate()(audio)
    onsets = [float(o) for o in onsets]
    bins = int(np.ceil(seconds / 2))
    density = np.histogram(onsets, bins=bins, range=(0, bins * 2))[0] / 2.0

    # Sections: BIC over MFCC frames.
    mfcc_alg = es.MFCC(numberCoefficients=13)
    feats = []
    for frame in es.FrameGenerator(audio, frameSize=2048, hopSize=1024, startFromZero=True):
        feats.append(mfcc_alg(spectrum(window(frame)))[1])
    feats = essentia.array(np.array(feats).T)
    cuts = es.SBic(cpw=1.5, inc1=60, inc2=20, minLength=40, size1=300, size2=200)(feats)
    sections = sorted({round(float(c) * 1024 / SR, 2) for c in cuts if 5 < float(c) * 1024 / SR < seconds - 5})

    dance_alg = es.Danceability(sampleRate=SR)
    dance, _ = dance_alg(audio)
    win, step = 8 * SR, 2 * SR
    dance_curve = []
    for start in range(0, max(1, len(audio) - win + 1), step):
        dance_curve.append(round(float(dance_alg(audio[start:start + win])[0]), 3))
    key, scale, strength = es.KeyExtractor(sampleRate=SR)(audio)

    return {
        'seconds': round(seconds, 2),
        'tempo': {'bpm': round(float(bpm), 2), 'confidence': round(float(confidence), 2)},
        'beats': [round(b, 3) for b in beats],
        'downbeats': [round(b, 3) for b in downbeats],
        'curves': {
            'hz': FRAME_HZ,
            'energy': norm(energy),
            'loudness_db': loudness,
            'brightness': norm(bright),
            'onset_density': [round(float(d), 2) for d in density],
            'onset_density_hz': 0.5,
            'danceability': dance_curve,
            'danceability_hz': 0.5,
            'danceability_window_seconds': 8,
        },
        'onsets': [round(o, 3) for o in onsets],
        'onset_rate': round(float(onset_rate), 2),
        'sections': sections,
        'danceability': round(float(dance), 3),
        'key': {'key': key, 'scale': scale, 'strength': round(float(strength), 3)},
        'infinite': infinite(audio, beats, downbeats),
    }


def main():
    audio_dir, album_dir = sys.argv[1], sys.argv[2]
    out = os.path.join(album_dir, 'analysis')
    os.makedirs(out, exist_ok=True)
    sidecars = {re.match(r'(\d+)-', f).group(1): f[:-4] for f in os.listdir(album_dir) if re.match(r'\d+-.*\.yml$', f)}
    for name in sorted(os.listdir(audio_dir)):
        m = re.match(r'(\d+)\D', name)
        if not m or not re.search(r'\.(wav|mp3|flac)$', name, re.I):
            continue
        slug = sidecars.get(m.group(1).zfill(2))
        if not slug:
            print('no sidecar for', name)
            continue
        path = os.path.join(audio_dir, name)
        a = analyse(path)
        doc = {
            'format': 'music-analysis', 'version': 1, 'piece': slug,
            'made_by': f'Essentia {essentia.__version__}, tools/music-analysis/analyze.py',
            'source': {'file': name, 'sha1': sha1(path)},
            **a,
        }
        with open(os.path.join(out, slug + '.json'), 'w') as f:
            json.dump(doc, f, separators=(',', ':'))
        print(f"{slug}: {a['tempo']['bpm']} bpm ({a['tempo']['confidence']}), {len(a['beats'])} beats, {len(a['sections'])} sections, danceability {a['danceability']}, {a['key']['key']} {a['key']['scale']}, {len((a['infinite'] or {}).get('jumps', []))} jumps")


if __name__ == '__main__':
    essentia.log.warningActive = False
    essentia.log.infoActive = False
    main()
