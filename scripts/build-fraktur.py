#!/usr/bin/env python3
"""Build fonts/DominiumFraktur-Bold.ttf: UnifrakturCook with ONE crack in every letter, digit and "&".

    python3 -m venv .venv && .venv/bin/pip install fonttools skia-pathops shapely
    .venv/bin/python scripts/build-fraktur.py && npm run build

Deterministic: each letter aims at its own slope, position and height (golden-ratio sequence, plus AIM),
then takes the nearest clean break across a real stem. Tune W0/W1 (crack width) and AIM. Bump VERSION on change.
Source: fonts/source/UnifrakturCook-Bold.ttf (SIL OFL 1.1). The Reserved Font Name must not be used for the result.
"""
import math,random,sys,unicodedata as U
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
import pathops
from shapely.geometry import Polygon,LineString,MultiPolygon
from shapely.ops import unary_union
from shapely import affinity
ROOT=Path(__file__).resolve().parent.parent;VERSION='1.000'
SRC=ROOT/'fonts/source/UnifrakturCook-Bold.ttf'
W0,W1=84,30       # crack width at the mouth / at the exit (font units, 2048 per em)
f=TTFont(SRC,recalcTimestamp=False);gs=f.getGlyphSet();cm=f.getBestCmap();glyf=f['glyf']
def path(n):
    p=pathops.Path();gs[n].draw(p.getPen(glyphSet=gs));return p
def shape(p):
    q=pathops.Path(p);q.simplify(fix_winding=True)
    polys=[]
    for c in q.contours:
        pts=[];cur=None
        for v,a in c.segments:
            if v in('moveTo','lineTo'):cur=a[0];pts.append(cur)
            elif v=='qCurveTo':
                off=list(a[:-1]);end=a[-1]
                for i,o in enumerate(off):
                    e=end if i==len(off)-1 else((o[0]+off[i+1][0])/2,(o[1]+off[i+1][1])/2)
                    for k in range(1,9):
                        t=k/8;pts.append(((1-t)**2*cur[0]+2*t*(1-t)*o[0]+t*t*e[0],(1-t)**2*cur[1]+2*t*(1-t)*o[1]+t*t*e[1]))
                    cur=e
        if len(pts)>2:polys.append(Polygon(pts).buffer(0))
    out=Polygon()
    for p in polys:out=out.symmetric_difference(p)
    return out.buffer(0)
def polysof(g):return [g] if g.geom_type=='Polygon' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='Polygon' and x.area>5]
def crack(a,b,seed):
    """one lightning wedge from a to b (wide mouth, thin exit), overshooting both edges into the white"""
    r=random.Random(seed)
    if r.random()<.5:a,b=b,a                       # the mouth can open on either side
    dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy);ux,uy=dx/L,dy/L;nx,ny=-uy,ux
    over=40;amp=min(62,L*r.uniform(.12,.18))*r.choice((1,-1));m=r.uniform(.40,.60);g=r.uniform(.07,.10)
    ts=[-over/L,m-g,m+g,1+over/L];off=[0,-amp,amp,0]
    top=[];bot=[]
    for t,o in zip(ts,off):
        w=(W0+(W1-W0)*min(1,max(0,t)))/2;x=a[0]+ux*L*t;y=a[1]+uy*L*t
        top.append((x+nx*(o+w),y+ny*(o+w)));bot.append((x+nx*(o-w),y+ny*(o-w)))
    return Polygon(top+bot[::-1])
def lines(S,deg):
    """every stroke crossing of the glyph by parallel lines at this slope"""
    x0,y0,x1,y1=S.bounds;H=y1-y0;u=math.radians(deg);ux,uy=math.cos(u),math.sin(u);c=(x0+x1)/2;span=(x1-x0)+H
    for i in range(-60,160,2):
        y=y0+H*i/100;g=LineString([(c-ux*span,y-uy*span),(c+ux*span,y+uy*span)]).intersection(S)
        for s in getattr(g,'geoms',[g]):
            if s.geom_type=='LineString' and 180<=s.length<=560:yield s.coords[0],s.coords[-1],s.length
def candidates(S,seed,goal):
    """clean breaks only, ranked by distance to a target (slope, x, y) that differs for every letter"""
    x0,y0,x1,y1=S.bounds;W,H=x1-x0,y1-y0;area=S.area;res=[];gd,gx,gy=goal
    for deg in range(-48,49,8):
        u=math.radians(deg);ux,uy=math.cos(u),math.sin(u);nx,ny=-uy,ux
        for a,b,L in lines(S,deg):
            mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2;t=(my-y0)/H;fx=(mx-x0)/W
            if not .14<t<.86:continue
            pen=0;run=LineString([(a[0]-ux*30,a[1]-uy*30),(b[0]+ux*30,b[1]+uy*30)])
            for d in(-120,-60,60,120):                # same thickness on both sides: a stem, not a joint
                pen=max(pen,abs(affinity.translate(run,nx*d,ny*d).intersection(S).length-L)/L)
            if pen>.34:continue
            # across the stroke, not along it
            short=min(LineString([(mx-math.cos(v)*400,my-math.sin(v)*400),(mx+math.cos(v)*400,my+math.sin(v)*400)]).intersection(S).length for v in(u-.5,u+.5))
            if short<L*.72:continue
            score=1.5*pen+1.4*abs(t-gy)+1.4*abs(fx-gx)+.004*abs(deg-gd)
            res.append((score,a,b,t,deg))
    res.sort(key=lambda r:r[0])
    for score,a,b,t,deg in res:                       # expensive checks, best first
        cr=crack(a,b,seed);ps=polysof(cr.intersection(S))
        if len(ps)!=1 or ps[0].interiors:continue
        if cr.difference(S).geom_type!='MultiPolygon':continue
        if min(p.area for p in polysof(S.difference(cr)))<min(.07*area,.9*min(p.area for p in polysof(S))):continue
        return [(score,cr,t,deg)]
    return []
def wanted(ch):
    c=U.category(ch);return ch=='&' or c=='Nd' or(c[0]=='L' and c!='Lm' and ch not in 'ªº')
inv={}
for u,n in cm.items():inv.setdefault(n,chr(u))
todo=[n for n,ch in inv.items() if wanted(ch) and not glyf[n].isComposite()]
todo.sort(key=lambda n:len(U.normalize('NFD',inv[n])))
done={};report={};fail=[]
PHI=(1+5**.5)/2
ORDER='DominufrktueABCEFGHIJKLMNOPQRSTUVWXYZabcdghjlpqsvwxyz0123456789&'
ORDER=''.join(dict.fromkeys(ORDER))
# art direction where the sequence lands on a weak or repetitive spot: (slope, x, y)
AIM={'a':(-20,.72,.35),'m':(-16,.8,.4),'u':(16,.75,.6),'s':(-30,.8,.3),'g':(16,.2,.68),'w':(16,.45,.45),
 'Y':(-16,.75,.6),'9':(16,.85,.4),'p':(-16,.8,.62),'v':(-16,.25,.5),'e':(24,.15,.42),'S':(-16,.05,.45)}
def goal(ch):
    if ch in AIM:return AIM[ch]
    # golden-ratio (low-discrepancy) sequence: consecutive letters never aim at the same place
    i=ORDER.find(ch) if ch in ORDER else ord(ch)
    fr=lambda k:(i*k+.35)%1
    return (-48+96*fr(1/PHI**2*1.7),.05+.9*fr(math.sqrt(2)),.2+.62*fr(1/PHI))
for n in todo:
    ch=inv[n];P=path(n);S=shape(P);base=U.normalize('NFD',ch)[0];cr=None
    if base!=ch and base in done:
        b=done[base];ps=polysof(b.intersection(S))
        if len(ps)==1 and abs(ps[0].area-report[base]['cut'])/report[base]['cut']<.05:cr=b
    where=None
    if cr is None:
        c=candidates(S,'dominium'+base,goal(base))
        if not c:fail.append(ch);continue
        cr=c[0][1];where=(round(c[0][2],2),c[0][3])
    done[ch]=cr
    k=pathops.Path();pen=k.getPen();pts=[(round(x),round(y)) for x,y in list(cr.exterior.coords)[:-1]]
    pen.moveTo(pts[0]);[pen.lineTo(p) for p in pts[1:]];pen.closePath()
    out=pathops.op(P,k,pathops.PathOp.DIFFERENCE,fix_winding=True)
    # keep TrueType orientation (outer = clockwise)
    tp=TTGlyphPen(None);out.draw(tp);g=tp.glyph()
    adv,_=f['hmtx'][n];glyf[n]=g;g.recalcBounds(glyf);f['hmtx'][n]=(adv,g.xMin)
    N=shape(out);diff=S.symmetric_difference(N)
    report[ch]=dict(where=where,cut=polysof(cr.intersection(S))[0].area,pieces=len(polysof(cr.intersection(S))),stray=diff.difference(cr.buffer(2)).area/S.area)
for t in('fpgm','prep','cvt '):del f[t]
for n in f.getGlyphOrder():
    g=glyf[n]
    if hasattr(g,'program'):g.removeHinting()
f['gasp'].gaspRange={0xffff:0x0f}
nm=f['name']
new={1:'DominiumFraktur',3:'Dominium : DominiumFraktur Bold : 2026',4:'DominiumFraktur Bold',5:'Version '+VERSION,6:'DominiumFraktur-Bold'}
for r in list(nm.names):
    if r.nameID in new:r.string=new[r.nameID]
c=nm.getDebugName(0);nm.setName('Modified version, DominiumFraktur: Copyright (c) 2026 Nathan Buache.\n'+c,0,3,1,0x409)
nm.setName('Modified from a blackletter by j. \'mach\' wust and Peter Wiegel: one crack added to each letter, digit and ampersand.',10,3,1,0x409)
f['head'].fontRevision=float(VERSION)
f.recalcTimestamp=False
f.save(ROOT/'fonts/DominiumFraktur-Bold.ttf')
bad=[c for c,r in report.items() if r['pieces']!=1 or r['stray']>.003]
print(f"DominiumFraktur {VERSION}: {len(report)} glyphs, one crack each")
if fail or bad:sys.exit(f"no clean crack: {fail} / more than one cut or other change: {bad}")
