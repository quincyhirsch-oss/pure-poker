"""Trace the blue 'Cumulative Winnings' line from Lorenzo's graph screenshot (949x518).

Calibration from the screenshot's labels/grid:
  y: $25,000 at y=390, $50,000 at y=259, $75,000 at y=128  -> 131 px per $25K, $0 at y=521
  x: game 500 at x=237, 1000 at x=476, 1500 at x=714       -> 238.5 px per 500 games
Prints a JS array [[game, $], ...].
"""
import sys
from PIL import Image

img = Image.open(sys.argv[1]).convert('RGB')
px = img.load()
W, H = img.size
PER_Y = 25000 / 131
Y0 = 521
PER_X = 500 / 238.5
X0 = 237 - 500 / PER_X  # x pixel of game 0

def blue(r, g, b):  # line ~ (65,135,205); background ~ (204,204,204); trend line is pink
    return b > 150 and b - r > 60 and g < 190

pts = []
for x in range(0, W):
    ys = [y for y in range(20, H) if blue(*px[x, y])]
    if ys:
        pts.append((x, sum(ys) / len(ys)))

out = []
step = 2
for i in range(0, len(pts), step):
    ch = pts[i:i + step]
    x = sum(p[0] for p in ch) / len(ch)
    y = sum(p[1] for p in ch) / len(ch)
    out.append([max(0, round((x - X0) * PER_X)), round((Y0 - y) * PER_Y / 10) * 10])
print(len(pts), len(out), out[0], out[-1], file=sys.stderr)
print('[' + ','.join(f'[{a},{b}]' for a, b in out) + ']')
