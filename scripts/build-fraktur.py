#!/usr/bin/env python3
"""Build the DominiumFraktur library: UnifrakturCook, broken in five ways.

    python3 -m venv .venv && .venv/bin/pip install fonttools skia-pathops shapely
    .venv/bin/python scripts/build-fraktur.py && npm run build

FACES lists the fonts. The first one is the default, DominiumFraktur Bold, used for every brand title and app icon.
To change the default, move another drawing to the first line. Bump VERSION on change.
Deterministic: the randomness of each letter is seeded by the letter itself.
Source: fonts/source/UnifrakturCook-Bold.ttf (SIL OFL 1.1). The Reserved Font Name must not be used for the result.
"""
import math, random, sys, unicodedata as U
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import pathops
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from shapely import voronoi_polygons
from shapely.geometry import MultiPoint, Point, Polygon, box
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parent.parent
VERSION='2.000'
SRC = ROOT / 'fonts/source/UnifrakturCook-Bold.ttf'
XH = 1055                                   # x-height
BIG = 4000
WIDTH = 1                                   # crack width: .62 fine, 1 normal, 1.5 wide

# ---------- geometry

def polys(g):
    return [g] if g.geom_type == 'Polygon' else [p for p in getattr(g, 'geoms', []) if p.geom_type == 'Polygon']

def to_path(g):
    p = pathops.Path(); pen = p.getPen()
    for poly in polys(g):
        for ring in [poly.exterior, *poly.interiors]:
            pts = [(round(x), round(y)) for x, y in ring.coords[:-1]]
            if len(pts) > 2:
                pen.moveTo(pts[0]); [pen.lineTo(q) for q in pts[1:]]; pen.closePath()
    p.simplify(fix_winding=True)
    return p

def cut(P, g): return pathops.op(P, to_path(g), pathops.PathOp.DIFFERENCE, fix_winding=True)
def keep(P, g): return pathops.op(P, to_path(g), pathops.PathOp.INTERSECTION, fix_winding=True)
def merge(*ps):
    out = pathops.Path()
    for p in ps: p.draw(out.getPen())
    out.simplify(fix_winding=True); return out
def moved(P, dx, dy, deg=0, c=(0, 0)):
    a = math.radians(deg); co, si = math.cos(a), math.sin(a)
    out = pathops.Path()
    P.draw(TransformPen(out.getPen(), (co, si, -si, co, c[0] - co*c[0] + si*c[1] + dx, c[1] - si*c[0] - co*c[1] + dy)))
    return out

def rough(a, b, r, amount=.16, depth=5):
    """irregular broken line from a to b (midpoint displacement)"""
    pts = [a, b]; amp = math.dist(a, b) * amount
    for _ in range(depth):
        out = [pts[0]]
        for p, q in zip(pts, pts[1:]):
            L = math.dist(p, q) or 1; o = r.uniform(-amp, amp); t = r.uniform(.38, .62)
            out += [(p[0] + (q[0]-p[0])*t - (q[1]-p[1])/L*o, p[1] + (q[1]-p[1])*t + (q[0]-p[0])/L*o), q]
        pts = out; amp *= .52
    return pts

def ribbon(pts, w0, w1, r, jag=.35):
    """crack along pts: w0 wide at the start, w1 at the tip, uneven edges"""
    n = len(pts) - 1; parts = []
    w = [max(5, (w0 + (w1 - w0) * (i/n)**.8) * (1 + r.uniform(-jag, jag))) / 2 for i in range(n + 1)]
    for i in range(n):
        (x0, y0), (x1, y1) = pts[i], pts[i+1]; L = math.dist(pts[i], pts[i+1]) or 1; nx, ny = -(y1-y0)/L, (x1-x0)/L
        parts += [Polygon([(x0+nx*w[i], y0+ny*w[i]), (x1+nx*w[i+1], y1+ny*w[i+1]), (x1-nx*w[i+1], y1-ny*w[i+1]), (x0-nx*w[i], y0-ny*w[i])]).buffer(0),
                  Point(x1, y1).buffer(w[i+1], quad_segs=2)]
    return unary_union(parts)

class Letter:
    """a glyph outline, its box and its own randomness (the same with and without accents)"""
    def __init__(s, P, ref, name, k):
        s.P, s.k, s.name = P, k, name
        s.x0, s.y0, s.x1, s.y1 = ref
        s.w, s.h, s.cx, s.cy = s.x1-s.x0, s.y1-s.y0, (s.x0+s.x1)/2, (s.y0+s.y1)/2
        s.r = random.Random('dominium2' + name)

# ---------- the five drawings

def crumble(L, reach=.62):
    """the bottom right corner breaks into pieces that drift away"""
    r = random.Random('dominium2' + L.name); pts = []; y = L.y0 - 200
    while y < L.y1 + 200:
        x = L.x0 - 200
        while x < L.x1 + 200: pts.append((x + r.uniform(-62, 62), y + r.uniform(-62, 62))); x += 150
        y += 150
    solid = []; out = []
    for c in voronoi_polygons(MultiPoint(pts)).geoms:
        p = c.centroid; t = ((p.x-L.x0)/L.w + (L.y0+min(L.h, 1500)-p.y)/min(L.h, 1500)) / 2   # 0 top left, 1 bottom right
        f = (t - reach)/(1 - reach) + r.uniform(-.1, .1)
        if f <= 0: solid.append(c); continue
        f = min(f, 1)
        piece = keep(L.P, c.buffer(-(9 + 20*f)*L.k))
        out.append(moved(piece, 95*f*f, -70*f*f, r.uniform(-30, 30)*f, (p.x, p.y)))
    whole = merge(keep(L.P, unary_union(solid).buffer(1)), *out)
    # letters with no ink in that corner (f): the crumbling reaches further up
    return whole if abs(whole.area) < .985 * abs(L.P.area) or reach < .3 else crumble(L, reach - .06)

def impact(L):
    """one blow: a hole, rays and broken rings, like a window pane"""
    r = L.r; ink = polys(L.shape); x, y = L.x0 + L.w*r.uniform(.3, .7), L.y0 + L.h*r.uniform(.4, .68)
    c = min((p.exterior.interpolate(p.exterior.project(Point(x, y))) for p in ink), key=lambda q: q.distance(Point(x, y))) if not L.shape.contains(Point(x, y)) else Point(x, y)
    x, y = c.x, c.y; o = r.uniform(0, 6.3); n = 9; g = []; rays = []
    for i in range(n):
        a = o + 2*math.pi*i/n + r.uniform(-.2, .2); d = r.uniform(.65, 1.15)*max(L.w, L.h)*.75
        e = (x+math.cos(a)*d, y+math.sin(a)*d); rays.append(a); g.append(ribbon(rough((x, y), e, r, .05, 4), 46*L.k, 9*L.k, r, .25))
    for rad in (190, 390):
        for i in range(n):
            if r.random() < .3: continue
            p, q = rays[i], rays[(i+1) % n] + (2*math.pi if i == n-1 else 0); s = rad*r.uniform(.85, 1.15)
            g.append(ribbon([(x+math.cos(p)*s, y+math.sin(p)*s), (x+math.cos(q)*s, y+math.sin(q)*s)], 22*L.k, 16*L.k, r, .2))
    g.append(Polygon([(x+math.cos(j*.9)*r.uniform(42, 74)*L.k, y+math.sin(j*.9)*r.uniform(42, 74)*L.k) for j in range(7)]).buffer(0))
    return cut(L.P, unary_union(g))

def slide(L):
    """a clean break, the upper half slid along the fault"""
    deg = -24; a = math.radians(deg); ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux
    y = XH*.5; c = (L.cx, y)
    side = lambda s: Polygon([(c[0]-ux*BIG, c[1]-uy*BIG), (c[0]+ux*BIG, c[1]+uy*BIG), (c[0]+ux*BIG+nx*BIG*s, c[1]+uy*BIG+ny*BIG*s), (c[0]-ux*BIG+nx*BIG*s, c[1]-uy*BIG+ny*BIG*s)])
    d = 104; gap = 20*L.k
    return merge(moved(keep(L.P, side(1)), ux*d/2 + nx*gap, uy*d/2 + ny*gap), moved(keep(L.P, side(-1)), -ux*d/2 - nx*gap, -uy*d/2 - ny*gap))

def realist(L):
    """one main crack enters at an edge, thins out and dies inside the letter, with branches and chips"""
    r = L.r; up = r.random() < .5; side = r.random() < .5
    a = (L.x0 + L.w*r.uniform(.12, .5), L.y1 + 30) if up else (L.x0 - 30, L.y0 + L.h*r.uniform(.58, .85))
    b = (L.x0 + L.w*r.uniform(.6, .95), L.y0 + L.h*r.uniform(.0, .16))
    if side: a, b = (2*L.cx - a[0], a[1]), (2*L.cx - b[0], b[1])
    main = rough(a, b, r); g = [ribbon(main, 78*L.k, 16*L.k, r)]
    n = len(main)
    for t in r.sample([.24, .38, .52, .66], 3):
        i = int(n*t); p, q = main[i], main[min(n-1, i+3)]
        ang = math.atan2(q[1]-p[1], q[0]-p[0]) + r.choice((1, -1))*r.uniform(.6, 1.15); d = r.uniform(.2, .42)*min(L.h, 1200)
        g.append(ribbon(rough(p, (p[0]+math.cos(ang)*d, p[1]+math.sin(ang)*d), r, depth=4), (46-26*t)*L.k, 7, r))
    for _ in range(4):                       # chips along the lips of the crack
        p = main[int(n*r.uniform(.05, .6))]; s = r.uniform(26, 52)*L.k; o = r.uniform(0, 6.3)
        g.append(Polygon([(p[0]+math.cos(o+j*2.1)*s*r.uniform(.6, 1.2), p[1]+math.sin(o+j*2.1)*s*r.uniform(.6, 1.2)) for j in range(3)]).buffer(0))
    return cut(L.P, unary_union(g))

def bisvertical(L):
    """one vertical cut through the middle"""
    return cut(L.P, box(L.cx-25*L.k, -BIG, L.cx+25*L.k, BIG))

# ---------- library: suffix -> (drawing, description)

FACES = {
    '': (crumble, 'the bottom right corner of each letter, digit and ampersand crumbles away'),
    'Impact': (impact, 'each letter, digit and ampersand is shattered from one point of impact'),
    'Slide': (slide, 'each letter, digit and ampersand is broken in two halves that slid along the fault'),
    'Realist': (realist, 'a branching crack runs through each letter, digit and ampersand'),
    'BisVertical': (bisvertical, 'each letter, digit and ampersand is cut in two by a vertical line'),
}

def wanted(ch):
    c = U.category(ch); return ch == '&' or c == 'Nd' or (c[0] == 'L' and c != 'Lm' and ch not in 'ªº')

def outline(gs, n):
    p = pathops.Path(); gs[n].draw(p.getPen(glyphSet=gs)); p.simplify(fix_winding=True); return p

def shape_of(P):
    q = pathops.Path(); P.draw(q.getPen()); out = Polygon()
    for c in q.contours:
        pts = []
        for v, a in c.segments:
            if v in ('moveTo', 'lineTo'): pts.append(a[0])
            elif v == 'qCurveTo': pts += list(a)
        if len(pts) > 2: out = out.symmetric_difference(Polygon(pts).buffer(0))
    return out.buffer(0)

def build(suffix):
    draw, about = FACES[suffix]
    f = TTFont(SRC, recalcTimestamp=False); gs = f.getGlyphSet(); cm = f.getBestCmap(); glyf = f['glyf']; todo = {}
    for u, n in cm.items():
        if wanted(chr(u)): todo.setdefault(n, chr(u))
    new = {}; bad = []
    for n, ch in todo.items():
        P = outline(gs, n); base = U.normalize('NFD', ch)[0]
        L = Letter(P, outline(gs, cm.get(ord(base), n)).bounds, base, WIDTH); L.shape = shape_of(P)
        out = draw(L); tp = TTGlyphPen(None); out.draw(tp); new[n] = tp.glyph()
        ratio = abs(out.area) / abs(P.area)      # every letter is marked, none is destroyed
        if not .6 < ratio < 1.02 or out == P: bad.append(f'{ch} {ratio:.2f}')
    for n, g in new.items():
        adv, _ = f['hmtx'][n]; glyf[n] = g; g.recalcBounds(glyf); f['hmtx'][n] = (adv, g.xMin)
    for t in ('fpgm', 'prep', 'cvt '): del f[t]
    for n in f.getGlyphOrder():
        if hasattr(glyf[n], 'program'): glyf[n].removeHinting()
    f['gasp'].gaspRange = {0xffff: 0x0f}
    family = 'DominiumFraktur' + (' ' + suffix if suffix else ''); ps = 'DominiumFraktur-' + (suffix or 'Bold')
    nm = f['name']; new_names = {1: family, 3: f'Dominium : {family} Bold : 2026', 4: family + ' Bold', 5: 'Version ' + VERSION, 6: ps}
    for r in list(nm.names):
        if r.nameID in new_names: r.string = new_names[r.nameID]
    c = nm.getDebugName(0); nm.setName('Modified version, DominiumFraktur: Copyright (c) 2026 Nathan Buache.\n' + c, 0, 3, 1, 0x409)
    nm.setName("Modified from a blackletter by j. 'mach' wust and Peter Wiegel: " + about + '.', 10, 3, 1, 0x409)
    f['head'].fontRevision = float(VERSION)
    path = ROOT / ('fonts/library' if suffix else 'fonts') / (ps + '.ttf'); path.parent.mkdir(exist_ok=True); f.save(path)
    return ps, len(new), bad

if __name__ == '__main__':
    failed = False
    with ProcessPoolExecutor(5) as ex:
        for ps, count, bad in ex.map(build, FACES):
            print(f'{ps} {VERSION}: {count} glyphs' + (f', to check: {", ".join(bad)}' if bad else '')); failed |= bool(bad)
    if failed: sys.exit('some letters are untouched or lose too much ink')
