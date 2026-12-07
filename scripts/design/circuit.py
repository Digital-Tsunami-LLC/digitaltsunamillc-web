# Generates circuit-board SVG backgrounds in the style of the Digital Tsunami truck wrap.
import random, sys

def traces(rnd, W, H, n, xmin, step=24, pad=16):
    out = []
    for _ in range(n):
        x = rnd.randrange(xmin // step, W // step) * step
        y = rnd.randrange(1, H // step) * step
        pts = [(x, y)]
        for seg in range(rnd.randint(2, 4)):
            kind = rnd.choice(['h', 'h', 'v', 'd'])
            L = rnd.randint(2, 7) * step
            dx = rnd.choice([-1, 1])
            if kind == 'h': x += dx * L
            elif kind == 'v': y += rnd.choice([-1, 1]) * L
            else:
                dy = rnd.choice([-1, 1]); x += dx * L; y += dy * L
            x = max(pad, min(W - pad, x)); y = max(pad, min(H - pad, y))
            pts.append((x, y))
        out.append(pts)
    return out

def svg_paths(tr, rnd, color, w=(1.4, 2.4)):
    s = []
    for pts in tr:
        d = 'M' + ' L'.join(f'{x},{y}' for x, y in pts)
        sw = round(rnd.uniform(*w), 1)
        op = round(rnd.uniform(.35, .9), 2)
        s.append(f'<path d="{d}" stroke="{color}" stroke-width="{sw}" stroke-opacity="{op}" fill="none"/>')
        ex, ey = pts[-1]
        r = rnd.choice([4, 5, 6])
        s.append(f'<circle cx="{ex}" cy="{ey}" r="{r}" fill="#0a2a5c" stroke="{color}" stroke-width="2" stroke-opacity="{op}"/>')
        if rnd.random() < .5:
            sx, sy = pts[0]
            s.append(f'<circle cx="{sx}" cy="{sy}" r="2.5" fill="{color}" fill-opacity="{op}"/>')
    return '\n'.join(s)

def hero(seed=7):
    rnd = random.Random(seed); W, H = 1600, 700
    panels = (
        '<polygon points="900,0 1250,0 820,700 470,700" fill="#3fa9f5" fill-opacity=".07"/>'
        '<polygon points="1300,0 1420,0 990,700 870,700" fill="#7fd3ff" fill-opacity=".06"/>'
        '<polygon points="1480,0 1600,0 1600,320 1290,700 1170,700" fill="#3fa9f5" fill-opacity=".08"/>'
    )
    glow = '<filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
    back = svg_paths(traces(rnd, W, H, 70, 500), rnd, '#2a7fd0', (1, 1.8))
    front = svg_paths(traces(rnd, W, H, 45, 760), rnd, '#6fd0ff', (1.6, 2.6))
    # A few big arcs echoing the logo
    arcs = ''.join(f'<path d="M{1330-r},{560} A{r},{r} 0 0 1 {1330+r},{560}" stroke="{c}" stroke-width="{sw}" stroke-opacity=".35" fill="none"/>' for r, c, sw in [(250, '#6fd0ff', 3), (215, '#2a9fd0', 6), (180, '#6fd0ff', 2)])
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMaxYMid slice"><defs>{glow}</defs>{panels}<g>{back}</g>{arcs}<g filter="url(#g)">{front}</g></svg>'

def tile(seed=11):
    rnd = random.Random(seed); W = H = 480
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">{svg_paths(traces(rnd, W, H, 16, 0), rnd, "#4fb8ef", (1, 1.6))}</svg>'

open(sys.argv[1] + '/circuit-hero.svg', 'w').write(hero())
open(sys.argv[1] + '/circuit-tile.svg', 'w').write(tile())
