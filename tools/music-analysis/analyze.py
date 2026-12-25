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
        print(f"{slug}: {a['tempo']['bpm']} bpm ({a['tempo']['confidence']}), {len(a['beats'])} beats, {len(a['sections'])} sections, danceability {a['danceability']}, {a['key']['key']} {a['key']['scale']}")


if __name__ == '__main__':
    essentia.log.warningActive = False
    essentia.log.infoActive = False
    main()
