#!/usr/bin/env python3
"""DominiumFraktur 2, études : plusieurs façons de fendre UnifrakturCook, à comparer dans index.html.

    .venv/bin/pip install fonttools skia-pathops shapely brotli
    .venv/bin/python experiments/dominiumfraktur2/build.py

Chaque étude part de fonts/source/UnifrakturCook-Bold.ttf (SIL OFL 1.1), jamais de la DominiumFraktur actuelle.
Le résultat est toujours le même : le hasard de chaque lettre est fixé par son nom.
"""
import base64, copy, io, json, math, random, unicodedata as U
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import pathops
from fontTools import subset
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from shapely import voronoi_polygons
from shapely.geometry import LineString, MultiPoint, Point, Polygon, box
from shapely.ops import unary_union

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
SRC = ROOT / 'fonts/source/UnifrakturCook-Bold.ttf'
XH = 1055                                   # hauteur d'x
WIDTHS = {'fin': .62, 'normal': 1, 'large': 1.5}
BIG = 4000

# ---------- géométrie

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
    """ligne brisée irrégulière de a vers b (déplacement du point milieu)"""
    pts = [a, b]; amp = math.dist(a, b) * amount
    for _ in range(depth):
        out = [pts[0]]
        for p, q in zip(pts, pts[1:]):
            L = math.dist(p, q) or 1; o = r.uniform(-amp, amp); t = r.uniform(.38, .62)
            out += [(p[0] + (q[0]-p[0])*t - (q[1]-p[1])/L*o, p[1] + (q[1]-p[1])*t + (q[0]-p[0])/L*o), q]
        pts = out; amp *= .52
    return pts

def ribbon(pts, w0, w1, r, jag=.35):
    """fissure le long de pts : largeur w0 au départ, w1 à la pointe, bords irréguliers"""
    n = len(pts) - 1; parts = []
    w = [max(5, (w0 + (w1 - w0) * (i/n)**.8) * (1 + r.uniform(-jag, jag))) / 2 for i in range(n + 1)]
    for i in range(n):
        (x0, y0), (x1, y1) = pts[i], pts[i+1]; L = math.dist(pts[i], pts[i+1]) or 1; nx, ny = -(y1-y0)/L, (x1-x0)/L
        parts += [Polygon([(x0+nx*w[i], y0+ny*w[i]), (x1+nx*w[i+1], y1+ny*w[i+1]), (x1-nx*w[i+1], y1-ny*w[i+1]), (x0-nx*w[i], y0-ny*w[i])]).buffer(0),
                  Point(x1, y1).buffer(w[i+1], quad_segs=2)]
    return unary_union(parts)

class Letter:
    """contour d'un glyphe, sa boîte et son hasard propre (celui de la lettre sans accent)"""
    def __init__(s, P, ref, name, k):
        s.P, s.k, s.name = P, k, name
        s.x0, s.y0, s.x1, s.y1 = ref
        s.w, s.h, s.cx, s.cy = s.x1-s.x0, s.y1-s.y0, (s.x0+s.x1)/2, (s.y0+s.y1)/2
        s.r = random.Random('dominium2' + name)

# ---------- les études

def diagonale(L):
    # du coin haut gauche au coin bas droit, sans dépasser 58° pour ne pas fendre i et l dans la longueur
    a = min(math.atan2(L.h, L.w), math.radians(58)); dx, dy = math.cos(a)*BIG, -math.sin(a)*BIG
    return cut(L.P, LineString([(L.cx-dx, L.cy-dy), (L.cx+dx, L.cy+dy)]).buffer(29*L.k, cap_style='flat'))

def horizontale(L):
    y = XH * .5                              # même hauteur partout : le trait traverse tout le mot
    return cut(L.P, box(-BIG, y-27*L.k, BIG, y+27*L.k))

def coupe(L):
    return cut(L.P, box(L.cx-25*L.k, -BIG, L.cx+25*L.k, BIG))

def realiste(L):
    """une fissure principale entre par un bord, s'amincit et meurt dans la lettre ; des branches et des éclats"""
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
    for _ in range(4):                       # éclats le long des lèvres de la fissure
        p = main[int(n*r.uniform(.05, .6))]; s = r.uniform(26, 52)*L.k; o = r.uniform(0, 6.3)
        g.append(Polygon([(p[0]+math.cos(o+j*2.1)*s*r.uniform(.6, 1.2), p[1]+math.sin(o+j*2.1)*s*r.uniform(.6, 1.2)) for j in range(3)]).buffer(0))
    return cut(L.P, unary_union(g))

def glissement(L):
    """cassée net, la moitié haute a glissé le long de la faille"""
    deg = -24; a = math.radians(deg); ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux
    y = XH*.5; c = (L.cx, y)
    side = lambda s: Polygon([(c[0]-ux*BIG, c[1]-uy*BIG), (c[0]+ux*BIG, c[1]+uy*BIG), (c[0]+ux*BIG+nx*BIG*s, c[1]+uy*BIG+ny*BIG*s), (c[0]-ux*BIG+nx*BIG*s, c[1]-uy*BIG+ny*BIG*s)])
    d = 104; gap = 20*L.k
    return merge(moved(keep(L.P, side(1)), ux*d/2 + nx*gap, uy*d/2 + ny*gap), moved(keep(L.P, side(-1)), -ux*d/2 - nx*gap, -uy*d/2 - ny*gap))

def impact(L):
    """un choc en un point : trou, rayons et anneaux brisés, comme une vitre"""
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

def craquelure(L):
    """terre sèche ou vieux vernis : tout le plein est divisé en plaques"""
    r = L.r; step = 265; pts = []
    y = -700
    while y < 2300:
        x = L.x0 - 400
        while x < L.x1 + 400: pts.append((x + r.uniform(-105, 105), y + r.uniform(-105, 105))); x += step
        y += step
    cells = voronoi_polygons(MultiPoint(pts)); w = 15*L.k
    plates = unary_union([c.buffer(-w - r.uniform(0, 5)).buffer(-9).buffer(9, quad_segs=3) for c in cells.geoms])
    return keep(L.P, plates)

def effritement(L):
    """le coin bas droit part en morceaux qui s'éloignent"""
    r = L.r; pts = []; y = L.y0 - 200
    while y < L.y1 + 200:
        x = L.x0 - 200
        while x < L.x1 + 200: pts.append((x + r.uniform(-62, 62), y + r.uniform(-62, 62))); x += 150
        y += 150
    reach = .62; solid = []; out = []
    for c in voronoi_polygons(MultiPoint(pts)).geoms:
        p = c.centroid; t = ((p.x-L.x0)/L.w + (L.y0+min(L.h, 1500)-p.y)/min(L.h, 1500)) / 2   # 0 en haut à gauche, 1 en bas à droite
        f = (t - reach)/(1 - reach) + r.uniform(-.1, .1)
        if f <= 0: solid.append(c); continue
        f = min(f, 1)
        piece = keep(L.P, c.buffer(-(9 + 20*f)*L.k))
        out.append(moved(piece, 95*f*f, -70*f*f, r.uniform(-30, 30)*f, (p.x, p.y)))
    return merge(keep(L.P, unary_union(solid).buffer(1)), *out)

def intacte(L): return L.P

STUDIES = {'base': intacte, 'diagonale': diagonale, 'horizontale': horizontale, 'separateurs': intacte, 'coupe': coupe, 'realiste': realiste,
           'glissement': glissement, 'impact': impact, 'craquelure': craquelure, 'effritement': effritement}

# ---------- fabrication

TEXT = ''.join(chr(c) for c in range(32, 127)) + 'àâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒÆ’‘“”«»–—…·ßſ'

def wanted(ch):
    c = U.category(ch); return ch == '&' or c == 'Nd' or (c[0] == 'L' and c != 'Lm')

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

def make(job):
    study, wname = job; k = WIDTHS[wname]
    f = TTFont(SRC, recalcTimestamp=False)
    o = subset.Options(); o.hinting = False; o.layout_features = ['kern', 'mark']; o.name_IDs = ['*']; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(text=TEXT); s.subset(f)
    gs = f.getGlyphSet(); cm = f.getBestCmap(); glyf = f['glyf']; todo = {}
    for u, n in cm.items():
        if wanted(chr(u)): todo.setdefault(n, chr(u))
    new = {}
    for n, ch in todo.items():
        P = outline(gs, n); base = U.normalize('NFD', ch)[0]; bn = cm.get(ord(base), n)
        L = Letter(P, outline(gs, bn).bounds, base, k); L.shape = shape_of(P)
        out = STUDIES[study](L); tp = TTGlyphPen(None); out.draw(tp); new[n] = tp.glyph()
    for n, g in new.items():
        adv, _ = f['hmtx'][n]; glyf[n] = g; g.recalcBounds(glyf); f['hmtx'][n] = (adv, getattr(g, 'xMin', 0))
    if study == 'separateurs':
        # le trait n'apparaît qu'ENTRE deux lettres : ligature contextuelle, rien après la dernière lettre d'un mot
        order = f.getGlyphOrder(); names = sorted(todo); w = 26*k
        for n in names:
            adv, lsb = f['hmtx'][n]; extra = round(60 + 2*w); x = adv + extra/2
            P = merge(outline(gs, n) if n not in new else outline(f.getGlyphSet(), n), to_path(box(x-w, -120, x+w, 1500)))
            tp = TTGlyphPen(None); P.draw(tp); g = tp.glyph(); alt = n + '.sep'
            glyf[alt] = g; g.recalcBounds(glyf); f['hmtx'][alt] = (adv + extra, g.xMin)
        order = f.getGlyphOrder()
        cls = lambda suffix: '[' + ' '.join(n + suffix for n in names) + ']'
        gpos = f['GPOS'] if 'GPOS' in f else None
        if gpos is not None: del f['GPOS']   # le crénage déplacerait le trait
        if 'GSUB' in f: del f['GSUB']
        addOpenTypeFeaturesFromString(f, f"@a={cls('')};@b={cls('.sep')};feature calt {{ sub @a' @a by @b; }} calt;")
    title = f'DF2 {study} {wname}'; nm = f['name']
    for r in list(nm.names):
        v = {1: title, 3: 'Dominium : ' + title, 4: title, 6: title.replace(' ', '-')}.get(r.nameID)
        if v: r.string = v
    f.flavor = 'woff2'; b = io.BytesIO(); f.save(b)
    return study, wname, base64.b64encode(b.getvalue()).decode()

def current():
    f = TTFont(ROOT/'fonts/DominiumFraktur-Bold.ttf', recalcTimestamp=False); o = subset.Options(); o.hinting = False
    s = subset.Subsetter(o); s.populate(text=TEXT); s.subset(f); f.flavor = 'woff2'; b = io.BytesIO(); f.save(b); return base64.b64encode(b.getvalue()).decode()

if __name__ == '__main__':
    jobs = [(s, w) for s in STUDIES for w in (WIDTHS if s != 'base' else ['normal'])]
    with ProcessPoolExecutor(6) as ex: done = list(ex.map(make, jobs))
    css = [f"@font-face{{font-family:'df2-{s}-{w}';src:url(data:font/woff2;base64,{d}) format('woff2')}}" for s, w, d in done]
    css += [f"@font-face{{font-family:'df2-actuelle-normal';src:url(data:font/woff2;base64,{current()}) format('woff2')}}",
            "@font-face{font-family:'Inter';font-weight:100 900;src:url(data:font/woff2;base64," + base64.b64encode((ROOT/'fonts/web/inter-latin.woff2').read_bytes()).decode() + ") format('woff2')}"]
    page = (HERE/'template.html').read_text().replace('/*FONTS*/', '\n'.join(css))
    (HERE/'index.html').write_text(page)
    print(f'{len(done)} polices, index.html {len(page)//1024} Ko')
