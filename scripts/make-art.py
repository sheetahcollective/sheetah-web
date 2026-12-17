"""Sheetah stand-in art: celestial illustrated scenes, one per practice, as SVG.
Run: python3 art.py OUTDIR"""
import math, random, sys, os

W, H = 1200, 900
INK = "#1C0F39"; PLUM2 = "#3A1E66"; LILAC = "#D8C9F3"; BLUSH = "#E2AFC3"; ROSE = "#CA7E9A"
PINK = "#D6388C"; LIME = "#D6ED4C"; GOLD = "#C2A14D"; CREAM = "#FAF8F2"; SAND = "#F2ECE3"; GOLDL = "#E8CF86"

NIGHT = [(0, "#120A28"), (0.55, "#2A1650"), (0.85, "#5B2E6E"), (1, "#8E4A7A")]
DUSK = [(0, "#2A1650"), (0.45, "#6B3F8C"), (0.8, "#CA7E9A"), (1, "#F0C6A8")]
LILACSKY = [(0, "#B9A6E6"), (0.55, LILAC), (1, "#F6E3EA")]
BLUSHSKY = [(0, "#E9B7C9"), (0.6, "#F4D7DF"), (1, SAND)]

def grad(id_, stops, x2=0, y2=1):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{id_}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'

def rgrad(id_, color, op=0.8):
    return (f'<radialGradient id="{id_}"><stop offset="0" stop-color="{color}" stop-opacity="{op}"/>'
            f'<stop offset="1" stop-color="{color}" stop-opacity="0"/></radialGradient>')

def stars(rng, n, ymax=H, light=True, bright=0.9):
    out = []
    col = CREAM if light else INK
    for _ in range(n):
        x, y = rng.uniform(0, W), rng.uniform(0, ymax) ** 1.0
        r = rng.choice([0.9, 1.2, 1.6, 2.2]) * rng.uniform(0.8, 1.3)
        o = rng.uniform(0.35, bright)
        out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.2f}" fill="{col}" opacity="{o:.2f}"/>')
    for _ in range(max(3, n // 25)):
        x, y = rng.uniform(40, W - 40), rng.uniform(30, ymax * 0.8)
        out.append(sparkle(x, y, rng.uniform(7, 14), GOLDL if light else PINK, rng.uniform(0.6, 1)))
    return "".join(out)

def sparkle(x, y, s, c, o=1):
    k = s * 0.22
    d = f"M{x},{y-s} Q{x+k},{y-k} {x+s},{y} Q{x+k},{y+k} {x},{y+s} Q{x-k},{y+k} {x-s},{y} Q{x-k},{y-k} {x},{y-s}Z"
    return f'<path d="{d}" fill="{c}" opacity="{o:.2f}"/>'

def hills(rng, y0, amp, color, op=1, n=5):
    pts = []
    xs = [i * W / n for i in range(n + 1)]
    ys = [y0 + rng.uniform(-amp, amp) for _ in xs]
    d = f"M0,{H} L0,{ys[0]:.0f} "
    for i in range(n):
        cx = (xs[i] + xs[i + 1]) / 2
        d += f"Q{cx:.0f},{min(ys[i], ys[i+1]) - amp*rng.uniform(.3,1):.0f} {xs[i+1]:.0f},{ys[i+1]:.0f} "
    d += f"L{W},{H}Z"
    return f'<path d="{d}" fill="{color}" opacity="{op}"/>'

def moon(cx, cy, r, phase=None, c=CREAM, glow=True):
    s = ""
    if glow:
        s += f'<circle cx="{cx}" cy="{cy}" r="{r*2.6}" fill="url(#glowC)"/>'
    if phase is None:
        s += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/>'
        s += f'<circle cx="{cx-r*.3}" cy="{cy-r*.2}" r="{r*.18}" fill="{LILAC}" opacity=".35"/><circle cx="{cx+r*.35}" cy="{cy+r*.3}" r="{r*.12}" fill="{LILAC}" opacity=".3"/>'
    else:
        s += (f'<mask id="m{int(cx)}{int(cy)}"><rect width="{W}" height="{H}" fill="#fff"/>'
              f'<circle cx="{cx+r*phase}" cy="{cy-r*.15}" r="{r}" fill="#000"/></mask>'
              f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" mask="url(#m{int(cx)}{int(cy)})"/>')
    return s

def pine(x, base, h, c):
    w = h * 0.36
    d = f"M{x},{base-h} L{x+w*.55},{base-h*.55} L{x+w*.3},{base-h*.55} L{x+w*.8},{base-h*.2} L{x+w*.4},{base-h*.2} L{x+w},{base} L{x-w},{base} L{x-w*.4},{base-h*.2} L{x-w*.8},{base-h*.2} L{x-w*.3},{base-h*.55} L{x-w*.55},{base-h*.55}Z"
    return f'<path d="{d}" fill="{c}"/>'

def candle(x, base, w, h, body=CREAM, flame=True):
    s = f'<rect x="{x-w/2}" y="{base-h}" width="{w}" height="{h}" rx="{w*.12}" fill="{body}"/>'
    s += f'<rect x="{x-w/2}" y="{base-h}" width="{w}" height="{h*.12}" rx="{w*.12}" fill="#fff" opacity=".35"/>'
    if flame:
        fy = base - h
        s += f'<circle cx="{x}" cy="{fy-w*.55}" r="{w*1.6}" fill="url(#glowG)"/>'
        s += f'<path d="M{x},{fy-w*1.1} Q{x+w*.32},{fy-w*.5} {x},{fy-w*.08} Q{x-w*.32},{fy-w*.5} {x},{fy-w*1.1}Z" fill="{GOLDL}"/>'
        s += f'<path d="M{x},{fy-w*.75} Q{x+w*.14},{fy-w*.4} {x},{fy-w*.15} Q{x-w*.14},{fy-w*.4} {x},{fy-w*.75}Z" fill="#fff"/>'
    return s

def crystal(x, base, w, h, c1, c2, tilt=0):
    # hexagonal point with facets
    t = f' transform="rotate({tilt} {x} {base})"'
    pts_body = f"{x-w/2},{base} {x-w/2},{base-h*.65} {x},{base-h} {x+w/2},{base-h*.65} {x+w/2},{base}"
    s = f'<g{t}><polygon points="{pts_body}" fill="{c1}"/>'
    s += f'<polygon points="{x-w/2},{base-h*.65} {x},{base-h} {x-w*.08},{base-h*.62} {x-w*.08},{base}" fill="{c2}" opacity=".55"/>'
    s += f'<polygon points="{x-w*.08},{base-h*.62} {x},{base-h} {x+w/2},{base-h*.65}" fill="#fff" opacity=".28"/>'
    s += f'<line x1="{x-w*.08}" y1="{base-h*.62}" x2="{x-w*.08}" y2="{base}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/></g>'
    return s

def sprig(x, y, length, angle, c, leaves=6, lw=4, leaf=26):
    a = math.radians(angle)
    x2, y2 = x + length * math.sin(a), y - length * math.cos(a)
    s = f'<path d="M{x},{y} Q{(x+x2)/2+length*.12},{(y+y2)/2} {x2:.1f},{y2:.1f}" stroke="{c}" stroke-width="{lw}" fill="none" stroke-linecap="round"/>'
    for i in range(1, leaves + 1):
        t = i / (leaves + 1)
        px, py = x + (x2 - x) * t + length * .12 * 4 * t * (1 - t) * .5, y + (y2 - y) * t
        for side in (-1, 1):
            ang = angle + side * 50
            s += (f'<ellipse cx="{px + side*leaf*.55:.1f}" cy="{py - leaf*.25:.1f}" rx="{leaf*.55:.1f}" ry="{leaf*.24:.1f}" '
                  f'fill="{c}" transform="rotate({ang - 90 + (0 if side>0 else 180):.0f} {px + side*leaf*.55:.1f} {py - leaf*.25:.1f})"/>')
    return s

def lavender(x, y, h, c=LILAC, stem="#7FA34A"):
    s = f'<path d="M{x},{y} Q{x+6},{y-h*.5} {x+2},{y-h}" stroke="{stem}" stroke-width="3" fill="none"/>'
    for i in range(9):
        yy = y - h + i * h * .045
        s += f'<ellipse cx="{x+2+(-5 if i%2 else 5)}" cy="{yy}" rx="6" ry="9" fill="{c}"/>'
    return s

def scene(name, sky, body, rng_seed=1, nstars=140, starmax=H*0.7, light_stars=True, extra_defs=""):
    rng = random.Random(rng_seed)
    defs = grad("sky", sky) + rgrad("glowC", CREAM, .45) + rgrad("glowG", GOLDL, .7) + rgrad("glowP", PINK, .45) + rgrad("glowL", LIME, .5) + rgrad("glowLi", LILAC, .7) + extra_defs
    st = stars(rng, nstars, starmax, light_stars) if nstars else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
            f'<defs>{defs}</defs><rect width="{W}" height="{H}" fill="url(#sky)"/>{st}{body(rng)}</svg>')

# ---------- scenes ----------
CX, CY = W / 2, H / 2

def sound_bath(r):
    s = moon(930, 190, 60, phase=.45)
    for i, rr in enumerate([150, 230, 310, 390]):
        s += f'<ellipse cx="{CX}" cy="560" rx="{rr*1.3}" ry="{rr*.42}" fill="none" stroke="{LILAC}" stroke-opacity="{.5-i*.1}" stroke-width="3"/>'
    s += hills(r, 760, 20, "#2A1650", 1)
    # bowl
    s += f'<ellipse cx="{CX}" cy="640" rx="260" ry="40" fill="#120A28" opacity=".45"/>'
    s += f'<path d="M{CX-230},520 Q{CX-210},680 {CX},690 Q{CX+210},680 {CX+230},520Z" fill="{GOLD}"/>'
    s += f'<path d="M{CX-230},520 Q{CX-205},640 {CX-90},675 Q{CX-190},600 {CX-200},520Z" fill="{GOLDL}" opacity=".6"/>'
    s += f'<ellipse cx="{CX}" cy="520" rx="230" ry="44" fill="#8C6E2A"/><ellipse cx="{CX}" cy="516" rx="214" ry="34" fill="#5E4718"/>'
    s += f'<path d="M{CX-205},540 Q{CX},575 {CX+205},540" stroke="{GOLDL}" stroke-width="5" fill="none" opacity=".7"/>'
    s += f'<rect x="{CX+150}" y="600" width="230" height="22" rx="11" fill="#7A3E5C" transform="rotate(-18 {CX+260} 611)"/>'
    s += f'<circle cx="{CX+372}" cy="575" r="20" fill="{BLUSH}"/>'
    s += sparkle(CX-300, 380, 16, LIME) + sparkle(CX+320, 360, 12, LIME)
    return s

def tarot(r):
    s = f'<circle cx="{CX}" cy="440" r="380" fill="url(#glowP)"/>'
    def card(x, y, rot, emblem):
        g = f'<g transform="rotate({rot} {x} {y+180})">'
        g += f'<rect x="{x-120}" y="{y-20}" width="240" height="380" rx="18" fill="#000" opacity=".25" transform="translate(10 14)"/>'
        g += f'<rect x="{x-120}" y="{y-20}" width="240" height="380" rx="18" fill="{INK}" stroke="{GOLD}" stroke-width="6"/>'
        g += f'<rect x="{x-100}" y="{y}" width="200" height="340" rx="10" fill="none" stroke="{GOLDL}" stroke-width="2" opacity=".8"/>'
        g += emblem(x, y + 170) + "</g>"
        return g
    sun = lambda x, y: (f'<circle cx="{x}" cy="{y}" r="44" fill="{GOLDL}"/>' + "".join(
        f'<line x1="{x+60*math.cos(a)}" y1="{y+60*math.sin(a)}" x2="{x+84*math.cos(a)}" y2="{y+84*math.sin(a)}" stroke="{GOLDL}" stroke-width="5" stroke-linecap="round"/>'
        for a in [i * math.pi / 6 for i in range(12)]))
    mn = lambda x, y: moon(x, y, 56, phase=.5, c=LILAC, glow=False) + sparkle(x + 50, y - 70, 12, LIME)
    st = lambda x, y: sparkle(x, y, 70, LIME) + sparkle(x - 60, y + 90, 14, GOLDL) + sparkle(x + 55, y - 90, 12, GOLDL)
    s += card(CX - 230, 250, -14, mn) + card(CX + 230, 250, 14, sun) + card(CX, 220, 0, st)
    s += f'<rect x="0" y="780" width="{W}" height="120" fill="#120A28" opacity=".6"/>'
    return s

def crystals(r):
    s = f'<circle cx="{CX}" cy="500" r="360" fill="url(#glowLi)"/>'
    s += hills(r, 720, 12, "#3A1E66", .9, 3)
    s += f'<ellipse cx="{CX}" cy="735" rx="330" ry="40" fill="#120A28" opacity=".5"/>'
    s += crystal(CX - 180, 740, 110, 300, "#9C7BD6", "#6B4AA8", -16)
    s += crystal(CX + 190, 740, 100, 260, BLUSH, ROSE, 15)
    s += crystal(CX, 745, 150, 440, "#B9A6E6", "#7E61C4", 0)
    s += crystal(CX - 70, 750, 70, 170, "#F4D7DF", ROSE, -8)
    s += crystal(CX + 90, 752, 64, 150, LILAC, "#9C7BD6", 9)
    s += sparkle(CX + 40, 330, 22, LIME) + sparkle(CX - 250, 420, 12, CREAM) + sparkle(CX + 290, 470, 10, CREAM)
    return s

def herbs(r):
    s = f'<circle cx="{CX}" cy="430" r="400" fill="url(#glowC)"/>'
    # shelf + jars
    s += f'<rect x="120" y="640" width="960" height="26" rx="6" fill="#7A5A3A"/>'
    def jar(x, w, h, fill, lid):
        j = f'<rect x="{x-w/2}" y="{640-h}" width="{w}" height="{h}" rx="22" fill="#fff" opacity=".55"/>'
        j += f'<rect x="{x-w/2+10}" y="{640-h*.62}" width="{w-20}" height="{h*.62-10}" rx="16" fill="{fill}"/>'
        j += f'<rect x="{x-w/2+6}" y="{640-h-26}" width="{w-12}" height="30" rx="8" fill="{lid}"/>'
        j += f'<rect x="{x-w/2+14}" y="{640-h+18}" width="10" height="{h*.5}" rx="5" fill="#fff" opacity=".5"/>'
        return j
    s += jar(330, 170, 230, "#B9A6E6", GOLD) + jar(560, 150, 300, "#E8CF86", ROSE) + jar(780, 170, 200, "#E2AFC3", GOLD)
    for i, x in enumerate([300, 330, 360]):
        s += lavender(x, 420, 150)
    s += sprig(560, 330, 170, 8, "#7FA34A", 5, 4, 30)
    s += sprig(990, 640, 230, -12, "#8DB24F", 6, 4, 30) + sprig(180, 640, 200, 14, "#8DB24F", 5, 4, 28)
    for x, y in [(760, 400), (800, 380), (780, 425)]:
        s += f'<circle cx="{x}" cy="{y}" r="16" fill="{CREAM}"/><circle cx="{x}" cy="{y}" r="7" fill="{GOLDL}"/>'
    s += f'<rect x="0" y="666" width="{W}" height="240" fill="#C98FA8" opacity=".55"/>'
    return s

def yoga(r):
    s = f'<circle cx="{CX}" cy="560" r="170" fill="{GOLDL}" opacity=".9"/><circle cx="{CX}" cy="560" r="430" fill="url(#glowG)"/>'
    s += hills(r, 600, 40, "#9C6FA8", 1, 4) + hills(r, 680, 30, "#6B3F8C", 1, 5) + hills(r, 770, 20, "#3A1E66", 1, 6)
    # lotus
    lx, ly = CX, 800
    for ang, sc, c in [(-60, .8, ROSE), (60, .8, ROSE), (-30, .95, BLUSH), (30, .95, BLUSH), (0, 1.05, "#F4D7DF")]:
        s += f'<ellipse cx="{lx}" cy="{ly-70*sc}" rx="{34*sc}" ry="{80*sc}" fill="{c}" transform="rotate({ang} {lx} {ly})"/>'
    s += f'<ellipse cx="{lx}" cy="{ly+6}" rx="150" ry="18" fill="#7FA34A"/>'
    return s

def meditation(r):
    s = moon(CX, 300, 120)
    s += f'<rect x="0" y="560" width="{W}" height="340" fill="#120A28" opacity=".55"/>'
    for i in range(7):
        w = 260 - i * 30
        s += f'<rect x="{CX-w/2}" y="{600+i*30}" width="{w}" height="6" rx="3" fill="{CREAM}" opacity="{.5-i*.06:.2f}"/>'
    s += hills(r, 560, 25, "#2A1650", 1, 4)
    # lotus on water
    lx, ly = CX, 700
    for ang, sc, c in [(-55, .7, ROSE), (55, .7, ROSE), (-28, .85, BLUSH), (28, .85, BLUSH), (0, .95, "#F4D7DF")]:
        s += f'<ellipse cx="{lx}" cy="{ly-60*sc}" rx="{30*sc}" ry="{70*sc}" fill="{c}" transform="rotate({ang} {lx} {ly})"/>'
    s += f'<ellipse cx="{lx-120}" cy="{ly+12}" rx="90" ry="16" fill="#5E8A3A"/><ellipse cx="{lx+130}" cy="{ly+18}" rx="80" ry="14" fill="#5E8A3A"/>'
    return s

def breathwork(r):
    s = f'<circle cx="{CX}" cy="{CY}" r="420" fill="url(#glowLi)"/>'
    for i in range(6):
        y = 260 + i * 80
        amp = 50 - i * 4
        d = f"M-20,{y} " + " ".join(f"Q{x+75},{y-amp if (x//150)%2==0 else y+amp} {x+150},{y}" for x in range(-20, W + 150, 150))
        s += f'<path d="{d}" stroke="{[LILAC, BLUSH, CREAM][i%3]}" stroke-width="{6-i*.6:.1f}" fill="none" opacity="{.85-i*.1:.2f}" stroke-linecap="round"/>'
    # feather
    fx, fy = CX + 40, 470
    s += f'<g transform="rotate(-30 {fx} {fy})"><path d="M{fx},{fy-230} Q{fx+90},{fy-80} {fx+10},{fy+170} Q{fx-80},{fy-60} {fx},{fy-230}Z" fill="{CREAM}" opacity=".95"/>'
    s += f'<path d="M{fx},{fy-220} Q{fx+12},{fy} {fx+6},{fy+230}" stroke="{GOLD}" stroke-width="5" fill="none"/>'
    for k in range(8):
        yy = fy - 170 + k * 40
        s += f'<path d="M{fx+5},{yy} Q{fx+40},{yy-6} {fx+62},{yy-28}" stroke="{LILAC}" stroke-width="3" fill="none"/><path d="M{fx+3},{yy} Q{fx-34},{yy-6} {fx-56},{yy-28}" stroke="{LILAC}" stroke-width="3" fill="none"/>'
    s += "</g>" + sparkle(CX - 300, 300, 16, LIME)
    return s

def cacao(r):
    s = f'<circle cx="{CX}" cy="470" r="420" fill="url(#glowG)"/>'
    s += f'<rect x="0" y="660" width="{W}" height="240" fill="#5B2E2E" opacity=".55"/>'
    s += f'<ellipse cx="{CX}" cy="690" rx="300" ry="40" fill="#3A1E22" opacity=".6"/>'
    # cup
    s += f'<path d="M{CX-190},450 L{CX-160},670 Q{CX},700 {CX+160},670 L{CX+190},450Z" fill="#C98A6A"/>'
    s += f'<path d="M{CX+185},490 Q{CX+290},500 {CX+260},580 Q{CX+230},640 {CX+165},620" stroke="#C98A6A" stroke-width="26" fill="none"/>'
    s += f'<ellipse cx="{CX}" cy="450" rx="190" ry="40" fill="#A8694A"/><ellipse cx="{CX}" cy="452" rx="172" ry="30" fill="#6B3A22"/>'
    s += f'<ellipse cx="{CX-30}" cy="447" rx="70" ry="10" fill="#E8C3A8" opacity=".6"/>'
    s += f'<path d="M{CX-160},560 Q{CX},590 {CX+160},560" stroke="{BLUSH}" stroke-width="10" fill="none" opacity=".7"/>'
    # steam heart
    s += f'<path d="M{CX},380 C{CX-110},300 {CX-60},200 {CX},250 C{CX+60},200 {CX+110},300 {CX},380Z" fill="none" stroke="{CREAM}" stroke-width="6" opacity=".75"/>'
    s += f'<path d="M{CX-70},400 Q{CX-110},340 {CX-70},290" stroke="{CREAM}" stroke-width="5" fill="none" opacity=".45"/><path d="M{CX+70},400 Q{CX+110},340 {CX+70},290" stroke="{CREAM}" stroke-width="5" fill="none" opacity=".45"/>'
    for x, y in [(CX - 330, 690), (CX + 340, 700), (CX - 260, 720)]:
        s += f'<ellipse cx="{x}" cy="{y}" rx="26" ry="14" fill="{PINK}" opacity=".8" transform="rotate(25 {x} {y})"/>'
    s += candle(CX + 380, 690, 46, 120)
    return s

def moon_circle(r):
    s = moon(CX, 250, 130)
    s += hills(r, 600, 30, "#2A1650", 1, 4)
    s += f'<rect x="0" y="640" width="{W}" height="260" fill="#120A28" opacity=".5"/>'
    s += f'<ellipse cx="{CX}" cy="720" rx="360" ry="90" fill="#3A1E66" opacity=".7"/>'
    for i in range(10):
        a = i / 10 * 2 * math.pi
        x, y = CX + 330 * math.cos(a), 720 + 80 * math.sin(a)
        s += candle(x, y, 26 + (y - 640) * .1, 50 + (y - 640) * .35)
    return s

def astrology(r):
    s = f'<circle cx="{CX}" cy="{CY}" r="430" fill="url(#glowP)"/>'
    for rr, w in [(330, 4), (290, 2), (210, 2), (120, 2)]:
        s += f'<circle cx="{CX}" cy="{CY}" r="{rr}" fill="none" stroke="{GOLD}" stroke-width="{w}"/>'
    for i in range(12):
        a = i * math.pi / 6
        s += f'<line x1="{CX+210*math.cos(a)}" y1="{CY+210*math.sin(a)}" x2="{CX+330*math.cos(a)}" y2="{CY+330*math.sin(a)}" stroke="{GOLD}" stroke-width="2"/>'
        am = a + math.pi / 12
        s += sparkle(CX + 250 * math.cos(am), CY + 250 * math.sin(am), 10, [LIME, GOLDL, BLUSH][i % 3])
    for i in range(72):
        a = i * math.pi / 36
        s += f'<line x1="{CX+290*math.cos(a)}" y1="{CY+290*math.sin(a)}" x2="{CX+305*math.cos(a)}" y2="{CY+305*math.sin(a)}" stroke="{GOLDL}" stroke-width="1.5"/>'
    s += f'<circle cx="{CX}" cy="{CY}" r="80" fill="{GOLDL}"/>' + "".join(
        f'<path d="M{CX+90*math.cos(a-.08)},{CY+90*math.sin(a-.08)} L{CX+118*math.cos(a)},{CY+118*math.sin(a)} L{CX+90*math.cos(a+.08)},{CY+90*math.sin(a+.08)}Z" fill="{GOLDL}"/>'
        for a in [i * math.pi / 8 for i in range(16)])
    s += moon(CX + 420, 170, 46, phase=.5, glow=False) + f'<circle cx="{CX-430}" cy="700" r="36" fill="{ROSE}"/><ellipse cx="{CX-430}" cy="700" rx="64" ry="14" fill="none" stroke="{GOLDL}" stroke-width="3"/>'
    return s

def crystal_ball(r):
    s = f'<circle cx="{CX}" cy="400" r="380" fill="url(#glowLi)"/>'
    s += f'<rect x="0" y="690" width="{W}" height="210" fill="#120A28" opacity=".6"/>'
    s += f'<path d="M{CX-150},700 L{CX-110},600 L{CX+110},600 L{CX+150},700Z" fill="{GOLD}"/><rect x="{CX-170}" y="690" width="340" height="28" rx="8" fill="#8C6E2A"/>'
    s += f'<circle cx="{CX}" cy="420" r="210" fill="#9C7BD6" opacity=".55"/><circle cx="{CX}" cy="420" r="210" fill="none" stroke="{CREAM}" stroke-width="4" opacity=".6"/>'
    s += f'<path d="M{CX-120},440 Q{CX-40},330 {CX+40},420 T{CX+140},380" stroke="{CREAM}" stroke-width="8" fill="none" opacity=".75" stroke-linecap="round"/>'
    s += f'<path d="M{CX-100},500 Q{CX},440 {CX+110},500" stroke="{BLUSH}" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/>'
    s += f'<ellipse cx="{CX-80}" cy="330" rx="50" ry="28" fill="#fff" opacity=".45" transform="rotate(-30 {CX-80} 330)"/>'
    s += sparkle(CX + 60, 360, 18, LIME) + sparkle(CX - 30, 480, 10, CREAM)
    return s

def doorway(r):
    s = hills(r, 700, 20, "#3A1E66", 1, 4)
    s += f'<path d="M{CX-170},720 L{CX-170},360 A170,170 0 0 1 {CX+170},360 L{CX+170},720Z" fill="#120A28"/>'
    s += f'<path d="M{CX-140},720 L{CX-140},365 A140,140 0 0 1 {CX+140},365 L{CX+140},720Z" fill="url(#sky2)"/>'
    rng = random.Random(9)
    for _ in range(40):
        x, y = rng.uniform(CX - 130, CX + 130), rng.uniform(250, 700)
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rng.uniform(1,2.4):.1f}" fill="{CREAM}" opacity="{rng.uniform(.4,1):.2f}"/>'
    s += moon(CX, 420, 50, phase=.5, glow=False)
    s += f'<path d="M{CX-170},720 L{CX-170},360 A170,170 0 0 1 {CX+170},360 L{CX+170},720" fill="none" stroke="{GOLD}" stroke-width="10"/>'
    s += f'<path d="M{CX-80},720 L{CX-300},900 L{CX+300},900 L{CX+80},720Z" fill="{GOLDL}" opacity=".25"/>'
    s += sprig(CX - 250, 720, 160, -10, "#8DB24F", 5, 4, 24) + sprig(CX + 250, 720, 150, 12, "#8DB24F", 5, 4, 24)
    return s

def stones(r):
    s = f'<circle cx="{CX}" cy="500" r="400" fill="url(#glowG)"/>'
    s += f'<rect x="0" y="690" width="{W}" height="210" fill="#C98FA8" opacity=".55"/>'
    s += f'<ellipse cx="{CX}" cy="700" rx="280" ry="34" fill="#120A28" opacity=".45"/>'
    for (w, h, y, c) in [(300, 90, 650, "#4A3A5A"), (240, 80, 570, "#6B5A7A"), (180, 66, 500, "#8E7D9C"), (120, 52, 445, "#B9A6C6")]:
        s += f'<ellipse cx="{CX}" cy="{y}" rx="{w/2}" ry="{h/2}" fill="{c}"/><ellipse cx="{CX-w*.15}" cy="{y-h*.18}" rx="{w*.2}" ry="{h*.12}" fill="#fff" opacity=".18"/>'
    s += candle(CX - 330, 700, 70, 170) + candle(CX + 320, 700, 56, 120)
    s += sprig(CX + 430, 700, 200, -8, "#8DB24F", 6, 4, 26)
    for x, y in [(CX - 190, 710), (CX + 170, 715)]:
        s += f'<ellipse cx="{x}" cy="{y}" rx="22" ry="12" fill="{PINK}" opacity=".8"/>'
    return s

def oils(r):
    s = f'<circle cx="{CX}" cy="460" r="420" fill="url(#glowLi)"/>'
    s += f'<rect x="0" y="700" width="{W}" height="200" fill="#9C84D0" opacity=".5"/>'
    def bottle(x, h, c):
        b = f'<rect x="{x-60}" y="{700-h}" width="120" height="{h}" rx="26" fill="{c}"/>'
        b += f'<rect x="{x-26}" y="{700-h-40}" width="52" height="44" rx="6" fill="{INK}"/><ellipse cx="{x}" cy="{700-h-60}" rx="24" ry="30" fill="#2A1650"/>'
        b += f'<rect x="{x-42}" y="{700-h+20}" width="14" height="{h*.6}" rx="7" fill="#fff" opacity=".35"/>'
        b += f'<rect x="{x-50}" y="{700-h*.55}" width="100" height="{h*.3}" rx="6" fill="{CREAM}" opacity=".85"/>'
        return b
    s += bottle(CX - 120, 260, "#B8743A") + bottle(CX + 110, 200, "#9A5A2A")
    for i in range(4):
        s += f'<path d="M{CX-120+i*14},380 Q{CX-60-i*40},{300-i*40} {CX-130+i*30},{220-i*30}" stroke="{CREAM}" stroke-width="5" fill="none" opacity="{.6-i*.12:.2f}" stroke-linecap="round"/>'
    for x in [CX + 280, CX + 310, CX + 340, CX - 320, CX - 290]:
        s += lavender(x, 700, 230)
    s += sprig(CX + 220, 700, 180, 20, "#8DB24F", 5, 4, 24)
    return s

def books(r):
    s = f'<circle cx="{CX}" cy="450" r="400" fill="url(#glowG)"/>'
    s += f'<rect x="0" y="700" width="{W}" height="200" fill="#120A28" opacity=".5"/>'
    y = 700
    for (w, h, c, off) in [(420, 70, "#5B2E6E", 0), (380, 60, ROSE, 20), (400, 64, "#2A1650", -14), (350, 56, "#B9A6E6", 10)]:
        y -= h
        s += f'<rect x="{CX-w/2+off}" y="{y}" width="{w}" height="{h}" rx="8" fill="{c}"/><rect x="{CX-w/2+off+16}" y="{y+h*.4}" width="{w*.5}" height="5" rx="2" fill="{GOLDL}" opacity=".8"/>'
        s += f'<rect x="{CX+w/2+off-14}" y="{y+6}" width="10" height="{h-12}" rx="3" fill="{CREAM}" opacity=".7"/>'
    s += moon(CX + 40, y - 120, 70, phase=.45)
    s += candle(CX - 350, 700, 54, 150) + sparkle(CX + 300, 330, 16, LIME) + sparkle(CX - 220, 300, 10, CREAM)
    return s

def candle_product(r):
    s = f'<circle cx="{CX}" cy="470" r="430" fill="url(#glowG)"/>'
    s += f'<rect x="0" y="700" width="{W}" height="200" fill="#C98FA8" opacity=".55"/>'
    s += f'<rect x="{CX-150}" y="420" width="300" height="290" rx="40" fill="#fff" opacity=".35"/>'
    s += f'<rect x="{CX-136}" y="470" width="272" height="226" rx="30" fill="{BLUSH}"/>'
    s += f'<rect x="{CX-110}" y="540" width="220" height="100" rx="10" fill="{CREAM}"/><circle cx="{CX}" cy="590" r="26" fill="none" stroke="{GOLD}" stroke-width="4"/>' + sparkle(CX, 590, 12, GOLD)
    s += candle(CX, 472, 34, 0.1)
    s += lavender(CX + 260, 710, 220) + lavender(CX + 290, 710, 200) + sprig(CX - 270, 710, 190, -14, "#8DB24F", 5, 4, 26)
    s += f'<circle cx="{CX-200}" cy="690" r="22" fill="{ROSE}"/><circle cx="{CX-165}" cy="700" r="16" fill="{LILAC}"/>'
    return s

def tea(r):
    s = f'<circle cx="{CX}" cy="480" r="420" fill="url(#glowLi)"/>'
    s += f'<rect x="0" y="690" width="{W}" height="210" fill="#9C84D0" opacity=".5"/>'
    s += f'<ellipse cx="{CX}" cy="690" rx="260" ry="34" fill="{CREAM}" opacity=".9"/>'
    s += f'<path d="M{CX-170},520 Q{CX-170},680 {CX},680 Q{CX+170},680 {CX+170},520Z" fill="{CREAM}"/>'
    s += f'<path d="M{CX+165},550 Q{CX+250},555 {CX+230},615 Q{CX+210},655 {CX+150},640" stroke="{CREAM}" stroke-width="22" fill="none"/>'
    s += f'<ellipse cx="{CX}" cy="520" rx="170" ry="30" fill="#C98A3A"/><ellipse cx="{CX}" cy="522" rx="150" ry="22" fill="#E0A85A"/>'
    s += f'<path d="M{CX-150},580 Q{CX},610 {CX+150},580" stroke="{LILAC}" stroke-width="8" fill="none"/>'
    for i in range(3):
        x = CX - 60 + i * 60
        s += f'<path d="M{x},480 Q{x-30},420 {x},370 T{x},260" stroke="{CREAM}" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>'
    s += moon(CX + 330, 230, 60, phase=.45, glow=False)
    for x, y in [(CX - 320, 690), (CX - 280, 705), (CX + 320, 700)]:
        s += f'<circle cx="{x}" cy="{y}" r="16" fill="{CREAM}"/><circle cx="{x}" cy="{y}" r="7" fill="{GOLDL}"/>'
    return s

def retreat(r):
    s = moon(880, 210, 70)
    s += hills(r, 470, 60, "#5B3A86", 1, 3) + hills(r, 520, 40, "#3A1E66", 1, 4)
    s += f'<rect x="0" y="560" width="{W}" height="340" fill="#2A1650"/>'
    s += f'<ellipse cx="880" cy="700" rx="30" ry="140" fill="{CREAM}" opacity=".18"/>'
    for i in range(6):
        s += f'<rect x="{880-60+i*8}" y="{600+i*40}" width="{120-i*16}" height="5" rx="2" fill="{CREAM}" opacity="{.5-i*.07:.2f}"/>'
    for x, h in [(90, 260), (170, 330), (250, 230), (1050, 300), (1130, 240), (330, 180)]:
        s += pine(x, 580, h, "#120A28")
    # sauna hut on dock
    s += f'<rect x="440" y="560" width="320" height="18" fill="#3A2A1A"/>'
    s += f'<rect x="480" y="440" width="190" height="120" fill="#5A3A26"/><path d="M465,445 L575,370 L685,445Z" fill="#3A2A1A"/>'
    s += f'<rect x="540" y="480" width="44" height="40" fill="{GOLDL}"/><circle cx="562" cy="500" r="70" fill="url(#glowG)"/>'
    s += f'<path d="M640,380 Q620,330 650,290 T640,210" stroke="{CREAM}" stroke-width="6" fill="none" opacity=".4"/>'
    return s

def lodging(r):
    s = moon(300, 200, 64, phase=.4)
    s += hills(r, 540, 50, "#3A1E66", 1, 4)
    s += f'<rect x="0" y="640" width="{W}" height="260" fill="#120A28" opacity=".8"/>'
    for x, h in [(80, 300), (170, 360), (1020, 340), (1110, 280), (950, 220)]:
        s += pine(x, 660, h, "#120A28")
    # cabin
    cx = 600
    s += f'<rect x="{cx-200}" y="470" width="400" height="200" fill="#6B3F2A"/>'
    for i in range(6):
        s += f'<rect x="{cx-200}" y="{480+i*32}" width="400" height="3" fill="#3A2016" opacity=".6"/>'
    s += f'<path d="M{cx-240},480 L{cx},300 L{cx+240},480Z" fill="#2A1650"/><path d="M{cx-240},480 L{cx},300 L{cx+240},480" fill="none" stroke="{GOLD}" stroke-width="6"/>'
    s += f'<circle cx="{cx}" cy="560" r="230" fill="url(#glowG)"/>'
    for x in [cx - 130, cx + 70]:
        s += f'<rect x="{x}" y="520" width="70" height="70" rx="4" fill="{GOLDL}"/><line x1="{x+35}" y1="520" x2="{x+35}" y2="590" stroke="#6B3F2A" stroke-width="5"/><line x1="{x}" y1="555" x2="{x+70}" y2="555" stroke="#6B3F2A" stroke-width="5"/>'
    s += f'<rect x="{cx-30}" y="580" width="60" height="90" rx="4" fill="#3A2016"/>'
    s += f'<rect x="{cx+120}" y="330" width="40" height="110" fill="#4A2A1E"/><path d="M{cx+140},320 Q{cx+120},270 {cx+150},230 T{cx+140},150" stroke="{CREAM}" stroke-width="7" fill="none" opacity=".4"/>'
    s += f'<path d="M{cx-60},670 L{cx-130},900 L{cx+130},900 L{cx+60},670Z" fill="{GOLDL}" opacity=".18"/>'
    return s

def energy(r):
    s = f'<circle cx="{CX}" cy="420" r="430" fill="url(#glowL)"/>'
    s += f'<circle cx="{CX}" cy="420" r="120" fill="{CREAM}" opacity=".9"/><circle cx="{CX}" cy="420" r="200" fill="url(#glowC)"/>'
    for i in range(16):
        a = i * math.pi / 8
        s += f'<line x1="{CX+150*math.cos(a)}" y1="{420+150*math.sin(a)}" x2="{CX+(240 if i%2 else 300)*math.cos(a)}" y2="{420+(240 if i%2 else 300)*math.sin(a)}" stroke="{GOLDL}" stroke-width="4" stroke-linecap="round" opacity=".85"/>'
    d = "M%d,420 " % CX + " ".join(f"L{CX+ (6*t)*math.cos(t*0.9):.1f},{420+(6*t)*math.sin(t*0.9):.1f}" for t in range(0, 22))
    s += f'<path d="{d}" stroke="{PINK}" stroke-width="5" fill="none" opacity=".7"/>'
    s += hills(r, 760, 25, "#2A1650", 1, 4)
    s += crystal(CX - 150, 790, 70, 170, "#B9A6E6", "#7E61C4", -12) + crystal(CX + 150, 790, 64, 150, BLUSH, ROSE, 12)
    s += f'<ellipse cx="{CX}" cy="790" rx="240" ry="22" fill="#120A28" opacity=".4"/>'
    return s

def chakra(r):
    s = f'<circle cx="{CX}" cy="{CY}" r="420" fill="url(#glowLi)"/>'
    s += f'<line x1="{CX}" y1="140" x2="{CX}" y2="760" stroke="{GOLDL}" stroke-width="3" opacity=".6"/>'
    cols = ["#C4317E", "#D6388C", "#E8CF86", LIME, "#2BD9F5", "#7E61C4", LILAC]
    for i, c in enumerate(cols):
        y = 740 - i * 96
        s += f'<circle cx="{CX}" cy="{y}" r="70" fill="url(#glowC)"/><circle cx="{CX}" cy="{y}" r="30" fill="{c}"/><circle cx="{CX}" cy="{y}" r="42" fill="none" stroke="{c}" stroke-width="2" opacity=".7"/>'
    s += hills(r, 800, 15, "#2A1650", 1, 3)
    return s

def doula(r):
    s = moon(CX, 400, 190, phase=.55, c=BLUSH)
    s += f'<circle cx="{CX}" cy="400" r="420" fill="url(#glowP)"/>'
    s += sparkle(CX + 40, 380, 34, CREAM) + sparkle(CX + 130, 300, 14, LIME) + sparkle(CX + 110, 470, 10, GOLDL)
    s += hills(r, 720, 30, "#5B3A86", 1, 4) + hills(r, 790, 20, "#2A1650", 1, 5)
    return s

def products(r):
    # gift bundle: crystal, candle, tea pouch on a tray
    s = f'<circle cx="{CX}" cy="460" r="430" fill="url(#glowG)"/>'
    s += f'<rect x="0" y="700" width="{W}" height="200" fill="#C98FA8" opacity=".55"/>'
    s += f'<ellipse cx="{CX}" cy="710" rx="380" ry="46" fill="{CREAM}" opacity=".85"/>'
    s += f'<rect x="{CX+60}" y="470" width="200" height="240" rx="20" fill="{LILAC}"/><path d="M{CX+60},500 L{CX+160},450 L{CX+260},500" fill="none" stroke="{GOLD}" stroke-width="5"/>' + sparkle(CX + 160, 590, 26, GOLD)
    s += f'<rect x="{CX-260}" y="520" width="150" height="190" rx="22" fill="#fff" opacity=".4"/><rect x="{CX-250}" y="550" width="130" height="155" rx="16" fill="{BLUSH}"/>' + candle(CX - 185, 552, 26, .1)
    s += crystal(CX - 30, 715, 80, 230, "#B9A6E6", "#7E61C4", 4)
    s += lavender(CX + 320, 712, 200) + sprig(CX - 340, 712, 170, -14, "#8DB24F", 5, 4, 24)
    return s

def guide(r):
    # open book with constellation for partner growth guides
    s = f'<circle cx="{CX}" cy="480" r="420" fill="url(#glowLi)"/>'
    s += f'<rect x="0" y="720" width="{W}" height="180" fill="#9C84D0" opacity=".5"/>'
    s += f'<path d="M{CX},430 Q{CX-160},380 {CX-330},420 L{CX-330},720 Q{CX-160},680 {CX},730Z" fill="{CREAM}"/><path d="M{CX},430 Q{CX+160},380 {CX+330},420 L{CX+330},720 Q{CX+160},680 {CX},730Z" fill="#F4EEE4"/>'
    for i in range(5):
        s += f'<path d="M{CX-290},{470+i*45} Q{CX-160},{445+i*45} {CX-40},{475+i*45}" stroke="{LILAC}" stroke-width="5" fill="none"/>'
    pts = [(CX + 80, 520), (CX + 150, 470), (CX + 230, 540), (CX + 190, 630), (CX + 100, 620)]
    s += f'<polyline points="{" ".join(f"{x},{y}" for x,y in pts)}" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    for x, y in pts:
        s += sparkle(x, y, 12, PINK)
    pts2 = [(CX - 300, 230), (CX - 180, 160), (CX - 40, 210), (CX + 120, 140), (CX + 280, 220)]
    s += f'<polyline points="{" ".join(f"{x},{y}" for x,y in pts2)}" fill="none" stroke="{CREAM}" stroke-width="2" opacity=".7"/>' + "".join(sparkle(x, y, 10, LIME) for x, y in pts2)
    return s

def portrait_studio(r):
    # partner profile sample: a sunny studio window with plants and a cushion
    s = f'<rect x="300" y="140" width="600" height="520" rx="300" fill="#F6E3EA"/>'
    s += f'<rect x="330" y="170" width="540" height="490" rx="270" fill="url(#sky2)"/>'
    s += moon(600, 330, 60, glow=False)
    s += f'<line x1="600" y1="170" x2="600" y2="660" stroke="#F6E3EA" stroke-width="12"/><line x1="330" y1="430" x2="870" y2="430" stroke="#F6E3EA" stroke-width="12"/>'
    s += f'<rect x="0" y="660" width="{W}" height="240" fill="#C9A88A"/>'
    s += f'<ellipse cx="600" cy="730" rx="170" ry="50" fill="{INK}"/><ellipse cx="600" cy="715" rx="150" ry="36" fill="#3A1E66"/>'
    s += f'<rect x="170" y="560" width="110" height="110" rx="14" fill="{ROSE}"/>' + sprig(225, 570, 240, -6, "#5E8A3A", 6, 5, 34)
    s += f'<rect x="930" y="590" width="90" height="80" rx="12" fill="{LILAC}"/>' + sprig(975, 600, 170, 10, "#5E8A3A", 5, 4, 28)
    s += candle(820, 700, 40, 90)
    return s

SKY2 = grad("sky2", NIGHT)

SCENES = {
    "sound-bath": (sound_bath, NIGHT), "tarot": (tarot, NIGHT), "crystals": (crystals, DUSK), "herbs": (herbs, BLUSHSKY),
    "yoga": (yoga, DUSK), "meditation": (meditation, NIGHT), "breathwork": (breathwork, LILACSKY), "cacao": (cacao, DUSK),
    "moon-circle": (moon_circle, NIGHT), "astrology": (astrology, NIGHT), "psychic": (crystal_ball, NIGHT), "doorway": (doorway, LILACSKY),
    "stones": (stones, BLUSHSKY), "oils": (oils, LILACSKY), "books": (books, DUSK), "candle": (candle_product, BLUSHSKY),
    "tea": (tea, LILACSKY), "retreat": (retreat, NIGHT), "lodging": (lodging, NIGHT), "energy": (energy, DUSK),
    "chakra": (chakra, NIGHT), "doula": (doula, DUSK), "products": (products, BLUSHSKY), "guide": (guide, LILACSKY),
    "studio": (portrait_studio, BLUSHSKY),
}
DARK = {"sound-bath", "tarot", "meditation", "moon-circle", "astrology", "psychic", "retreat", "lodging", "chakra", "crystals", "yoga", "cacao", "books", "energy", "doula"}

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for i, (name, (fn, sky)) in enumerate(SCENES.items()):
        light = name in DARK
        svg = scene(name, sky, fn, rng_seed=i + 3, nstars=150 if light else 40, light_stars=light, extra_defs=SKY2)
        with open(os.path.join(out, f"{name}.svg"), "w") as f:
            f.write(svg)
    print(len(SCENES), "scenes")
