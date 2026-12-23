"""Convert the Tcl/Tk SimCity's sprite XPMs (objN-F.xpm) into one-row PNG sheets with transparency."""
import re, sys
from PIL import Image

def read_xpm(path):
    lines = [m.group(1) for m in re.finditer(r'"((?:[^"\\]|\\.)*)"', open(path).read())]
    w, h, n, cpp = map(int, lines[0].split()[:4])
    colours = {}
    for l in lines[1:1 + n]:
        key = l[:cpp]
        m = re.search(r'\bc\s+(\S+)', l[cpp:])
        v = m.group(1) if m else 'None'
        if v.lower() == 'none':
            colours[key] = (0, 0, 0, 0)
        elif v.startswith('#'):
            hexs = v[1:]
            k = len(hexs) // 3
            colours[key] = tuple(int(hexs[i * k:i * k + 2], 16) for i in range(3)) + (255,)
        else:
            colours[key] = (0, 0, 0, 255)
    img = Image.new('RGBA', (w, h))
    px = img.load()
    for y, row in enumerate(lines[1 + n:1 + n + h]):
        for x in range(w):
            px[x, y] = colours.get(row[x * cpp:(x + 1) * cpp], (0, 0, 0, 0))
    return img

def sheet(src_dir, obj, frames, out):
    imgs = [read_xpm(f'{src_dir}/obj{obj}-{i}.xpm') for i in range(frames)]
    w, h = imgs[0].size
    s = Image.new('RGBA', (w * frames, h))
    for i, im in enumerate(imgs):
        s.paste(im, (i * w, 0))
    s.save(out, optimize=True)
    print(out, s.size)

if __name__ == '__main__':
    src, out_dir = sys.argv[1], sys.argv[2]
    for obj, frames, name in [(2, 8, 'chopper'), (4, 8, 'ship'), (5, 16, 'monster'), (6, 3, 'tornado'), (7, 6, 'explode'), (3, 11, 'plane'), (1, 5, 'train')]:
        sheet(src, obj, frames, f'{out_dir}/x11-sprite-{name}.png')
