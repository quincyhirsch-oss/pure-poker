"""Rebuild quincyGraphData in graphData.js from the Full History CSV: one point per day."""
import csv, re, sys, datetime, calendar

csv_path, js_path = sys.argv[1], sys.argv[2]
M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

rows = list(csv.reader(open(csv_path, encoding='utf-8-sig')))[1:]
pts = []
for r in rows:
    m = re.match(r'([A-Za-z]{3})\s+(\d+)', r[0] or '')
    if not m or not r[2].strip():
        continue
    pts.append([M.index(m.group(1)), int(m.group(2)), float(r[2].replace('$', '').replace(',', ''))])

# years: infer from Dec->Jan rollovers, anchored so the last entry is in 2026
y = 2026
dated = []
for i in range(len(pts) - 1, -1, -1):
    if i < len(pts) - 1 and pts[i][0] > pts[i + 1][0] + 6:
        y -= 1
    dated.append((datetime.date(y, pts[i][0] + 1, pts[i][1]), pts[i][2]))
dated.reverse()

# last running total of each day
daily = {}
for d, s in dated:
    daily[d] = s

def xval(d):
    dim = calendar.monthrange(d.year, d.month)[1]
    return (d.year - 2022) * 12 + (d.month - 10) + (d.day - 1) / dim

lines = [f'  [{xval(d):.3f}, {round(s)}],' for d, s in sorted(daily.items())]
first, last = min(daily), max(daily)
block = (
    "// --- Quincy ---\n"
    "// Real lifetime results from 'Poker Log Condensed - Full History.csv'\n"
    "// (old log + Results Tracker: poker + rakeback + agency, no coaching). "
    f"{first:%b %d %Y} - {last:%b %d %Y}.\n"
    "// X = months since Oct 1 2022 (fraction = day of month). Y = cumulative profit in USD.\n"
    f"// One point per day played ({len(lines)} days). Regenerate with gen_daily.py after new logging.\n"
    "export const quincyGraphData = [\n  [0, 0],\n" + "\n".join(lines) + "\n]\n"
)

src = open(js_path, encoding='utf-8').read()
start = src.index('export const quincyGraphData')
end = src.index('\n]\n', start) + 3
# drop the old header comment lines above the array
head_start = src.rfind('// --- Quincy ---', 0, start)
if head_start == -1:
    head_start = start
out = src[:head_start] + block + src[end:]
open(js_path, 'w', encoding='utf-8').write(out)
print(len(lines), 'daily points;', first, '->', last, 'final', round(dated[-1][1]))
