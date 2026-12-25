# Music analysis

Analyses an album's audio with [Essentia](https://essentia.upf.edu/) (the Music Technology Group of
Universitat Pompeu Fabra, Barcelona) into tracks that VitaMoo's dancers and the music engine can
follow: beats, downbeats and tempo; energy, loudness and brightness curves twice a second; note
attacks and their density; sections; danceability; key.

The audio stays out of git. Run this on your own copy, and check in what it writes: one JSON file
per piece in the album's `analysis/` folder under [`content/music/`](../../content/music/). Then
`pnpm --filter @hyperties/jukebox catalog` points the Jukebox's catalog at them.

```
python3 -m venv .venv && .venv/bin/pip install -r tools/music-analysis/requirements.txt
.venv/bin/python tools/music-analysis/analyze.py ~/Music/BeTonal-wavs content/music/jerry-martin/be-tonal
```

Be Tonal's ten pieces take about 40 seconds. The Jukebox fetches a piece's analysis when it plays,
and `jukebox.music()` reads it at the moment the piece is at (`musicAt` in
[`packages/jukebox/src/analysis.ts`](../../packages/jukebox/src/analysis.ts)): the beat and how far
into it, the tempo between the neighbouring beats, the beat of the bar, energy, brightness, density,
and the section. VitaMoo's Follow the music uses it.

The tempo is Essentia's estimate, and for jazz it can be double or half the felt tempo (Space Walk and
Be Tonal read 172); a dancer following the beat list itself is right either way. Downbeats are
estimated (of the four ways to group the beats in fours, the one whose first beats carry the most
bass), and a tapped beat in a piece's sidecar can correct them.
