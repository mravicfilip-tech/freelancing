# split the five renders into the unlit field and what each light adds; usage: layers.py <prefix> <outdir>
import sys, numpy as np
from PIL import Image, ImageFilter
pre, out = sys.argv[1:3]
im = {s: Image.open(f'{pre}_{s}.png').convert('RGBA') for s in ('off', 'r1', 'r2', 'r3', 'land')}
a = {s: np.asarray(i).astype('f4') for s, i in im.items()}
off = im['off']; off.resize((1200, 448), Image.LANCZOS).save(f'{out}/field-s.webp', quality=74, method=6, alpha_quality=80)
W, H = off.size
prev = a['off'][..., :3]
for n, s, w, bloom in ((1, 'r1', 1200, .5), (2, 'r2', 1200, .5), (3, 'r3', 1200, .5), (4, 'land', 1200, .3)):
    cur = a[s][..., :3]; d = np.clip(cur - prev - 2.5, 0, 255); prev = cur
    hot = Image.fromarray(np.clip(d - 60, 0, 255).astype('u1'))
    g = sum(np.asarray(hot.filter(ImageFilter.GaussianBlur(r))).astype('f4') * k for r, k in ((5, .5), (16, .5), (44, .45))) * bloom
    d = np.clip(d + g, 0, 255); d[d < 1.5] = 0
    i = Image.fromarray(d.astype('u1'))
    if w < W: i = i.resize((w, round(H * w / W)), Image.LANCZOS)
    i.save(f'{out}/field-{n}-s.webp', quality=76, method=6)
