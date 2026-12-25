"""Compile content/music (ALBUM.yml, the track sidecars, JUKEBOX.yml) into src/catalog.generated.ts,
so the Jukebox carries its credits with it: the MP3s are on hyperties.org, which other sites can play
from but not read. Run after changing content/music:  pnpm --filter @hyperties/jukebox catalog"""
import json, os, yaml

HERE = os.path.dirname(os.path.abspath(__file__))
MUSIC = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'content', 'music'))
COVER_BASE = 'https://raw.githubusercontent.com/SimHacker/MicropolisCore/main/content/music/'

albums = []
for root, _, files in sorted(os.walk(MUSIC)):
    if 'ALBUM.yml' not in files:
        continue
    a = yaml.safe_load(open(os.path.join(root, 'ALBUM.yml')))
    rel = os.path.relpath(root, MUSIC)
    tracks = []
    for name in a.get('tracks', []):
        t = yaml.safe_load(open(os.path.join(root, name)))
        tracks.append({
            'id': t['id'], 'title': t['title'], 'artist': t['artist'], 'album': t['album'],
            'track': t.get('track'), 'year': t.get('year'), 'seconds': t.get('seconds'),
            'audio': t['audio'], 'musicians': t.get('musicians', []), 'note': t.get('note'),
            'links': t.get('links', []),
            'analysis': (COVER_BASE + rel + '/analysis/' + name[:-4] + '.json') if os.path.exists(os.path.join(root, 'analysis', name[:-4] + '.json')) else None,
        })
    albums.append({
        'id': a['id'], 'title': a['title'], 'artist': a['artist'], 'year': a.get('year'),
        'genre': a.get('genre'), 'cover': COVER_BASE + rel + '/' + a['cover'] if a.get('cover') else None,
        'about': (a.get('about') or '').strip(), 'permission': (a.get('permission') or '').strip(),
        'links': a.get('links', []), 'tracks': tracks,
    })
playlist = yaml.safe_load(open(os.path.join(MUSIC, 'JUKEBOX.yml')))
out = ('// Made by scripts/catalog.py from content/music: do not edit by hand.\n'
       "import type { Album, PlaylistEntry } from './types.js';\n\n"
       f'export const ALBUMS: Album[] = {json.dumps(albums, indent=1, ensure_ascii=False)};\n\n'
       f"export const STARTING_PLAYLIST: PlaylistEntry[] = {json.dumps(playlist['entries'], indent=1)};\n")
open(os.path.join(HERE, '..', 'src', 'catalog.generated.ts'), 'w').write(out)
print(f'{len(albums)} albums, {sum(len(a["tracks"]) for a in albums)} tracks')
