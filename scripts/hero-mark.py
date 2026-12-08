# The hero's mark: the Silvercore logo redrawn as a dot matrix, in the language of the blog covers
# (scripts/blog-covers.py): the same grid of dots, the shape lit in violet, its core and its six nodes
# in white. The shape is sampled from the real logo file, rendered by rsvg-convert, so the dots follow
# its exact lines. Writes two files:
#   dots.svg      the grid (faint), the lit logo and the white nodes: what the hero shows
#   dots-lit.svg  the lit dots only, in black: the mask the hero's sheen runs through
# Usage: python3 scripts/hero-mark.py public/assets/logo/scoreV2/silvercore_logo.svg public/assets/img/hero
import math, os, struct, subprocess, sys, tempfile, zlib

W = 1000                 # the square canvas
S = 12                   # grid step (the covers use 18 on 1600 wide; finer here so the orbits read as curves)
DOT = 6                  # dot diameter
LOGO = 860               # the logo's size on the canvas
BASE, VIO, WHITE = 'rgb(141 132 255 / .13)', 'rgb(141 132 255 / .85)', '#ffffff'

def read_png(path):
    """RGBA 8-bit PNG (what rsvg-convert writes) to (w, h, rows of bytes)"""
    data = open(path, 'rb').read()
    pos, idat, w, h = 8, b'', 0, 0
    while pos < len(data):
        n, kind = struct.unpack('>I4s', data[pos:pos + 8]); body = data[pos + 8:pos + 8 + n]; pos += 12 + n
        if kind == b'IHDR':
            w, h, depth, ctype = struct.unpack('>IIBB', body[:10])
            assert depth == 8 and ctype == 6, 'expects RGBA 8-bit'
        elif kind == b'IDAT': idat += body
    raw = zlib.decompress(idat); bpp, stride = 4, w * 4
    rows, prev, i = [], bytearray(stride), 0
    for _ in range(h):
        f = raw[i]; line = bytearray(raw[i + 1:i + 1 + stride]); i += 1 + stride
        for x in range(stride):
            a = line[x - bpp] if x >= bpp else 0; b = prev[x]; c = prev[x - bpp] if x >= bpp else 0
            if f == 1: line[x] = (line[x] + a) & 255
            elif f == 2: line[x] = (line[x] + b) & 255
            elif f == 3: line[x] = (line[x] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[x] = (line[x] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        rows.append(line); prev = line
    return w, h, rows

def main(src, out):
    os.makedirs(out, exist_ok=True)
    png = os.path.join(tempfile.mkdtemp(), 'logo.png')
    subprocess.run(['rsvg-convert', '-w', str(LOGO), '-h', str(LOGO), src, '-o', png], check=True)
    lw, lh, rows = read_png(png)
    off = (W - LOGO) / 2
    def alpha(px, py):
        """the logo's coverage around a canvas point: the most of a small square, so thin lines still light"""
        best = 0
        for dy in (-2, 0, 2):
            for dx in (-2, 0, 2):
                x, y = int(px - off + dx), int(py - off + dy)
                if 0 <= x < lw and 0 <= y < lh: best = max(best, rows[y][x * 4 + 3])
        return best
    # the core and the six nodes of the hexagon, in the logo's own 1200 units (centre 600, radius 288)
    k = LOGO / 1200
    nodes = [(600, 600)] + [(600 + 288 * math.cos(math.radians(a)), 600 + 288 * math.sin(math.radians(a))) for a in range(-90, 270, 60)]
    nodes = [(off + x * k, off + y * k) for x, y in nodes]
    layers = {BASE: [], VIO: [], WHITE: []}
    o = (W % S) / 2 + S / 2
    y = o
    while y < W:
        x = o
        while x < W:
            a = alpha(x, y)
            if a > 120:
                near = min(math.hypot(x - nx, y - ny) for nx, ny in nodes)
                c = WHITE if near <= 36 * k * 1.2 else VIO
            else:
                c = BASE
            layers[c].append(f'M{x:.0f} {y:.0f}h0')
            x += S
        y += S
    def svg(paths, label):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {W}" width="{W}" height="{W}"{label}>'
                f'<g fill="none" stroke-width="{DOT}" stroke-linecap="round">{paths}</g></svg>')
    full = ''.join(f'<path stroke="{c}" d="{"".join(d)}"/>' for c, d in layers.items() if d)
    lit = f'<path stroke="#000" d="{"".join(layers[VIO] + layers[WHITE])}"/>'
    open(os.path.join(out, 'dots.svg'), 'w').write(svg(full, ' role="img" aria-label="Le symbole de Silvercore en points violets"'))
    open(os.path.join(out, 'dots-lit.svg'), 'w').write(svg(lit, ' aria-hidden="true"'))
    print({c: len(d) for c, d in layers.items()})

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
