"""Trace the orange (all-in EV) and green (win/loss) lines out of Lorenzo's tracker screenshot.

Axis calibration read off the screenshot (2000x459):
  y: $0 grid line at y=384, $40,000 at y=171   ->  $/px = 40000 / 213
  x: session 51 at x=91, session 1301 at x=1893
Outputs JSON {ev: [[session, $]], won: [[session, $]]}.
"""
import json, sys
from PIL import Image

img = Image.open(sys.argv[1]).convert('RGB')
W, H = img.size
px = img.load()

Y0, Y40 = 384, 171
per_px = 40000 / (Y0 - Y40)
X51, X1301 = 91, 1893
sess = lambda x: 51 + (x - X51) * (1250 / (X1301 - X51))
money = lambda y: (Y0 - y) * per_px

def is_orange(r, g, b):  # ~ (190,115,35)
    return r > 140 and 70 < g < 150 and b < 80 and r - g > 45
def is_green(r, g, b):   # ~ (85,170,45)
    return g > 120 and r < 140 and b < 100 and g - r > 35

ev, won = [], []
for x in range(19, 1928):
    ys_o = [y for y in range(140, 415) if is_orange(*px[x, y])]
    ys_g = [y for y in range(140, 415) if is_green(*px[x, y])]
    if ys_o:
        ev.append((x, sum(ys_o) / len(ys_o)))
    if ys_g:
        won.append((x, sum(ys_g) / len(ys_g)))

def thin(points, step=3):
    out = []
    for i in range(0, len(points), step):
        chunk = points[i:i + step]
        x = sum(p[0] for p in chunk) / len(chunk)
        y = sum(p[1] for p in chunk) / len(chunk)
        out.append([round(sess(x)), round(money(y) / 10) * 10])
    return out

res = {'ev': thin(ev), 'won': thin(won)}
print(len(ev), len(won), '->', len(res['ev']), len(res['won']), file=sys.stderr)
print('first', res['ev'][:2], res['won'][:2], 'last', res['ev'][-1], res['won'][-1], file=sys.stderr)
json.dump(res, open(sys.argv[2], 'w'))
