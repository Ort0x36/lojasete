"""Redesenho vetorial do logo da Loja Sete Modas (sem rebrand: mesmo desenho do perfil do Instagram).
Gera ../logo-*.svg. Uso: python3 logo_build.py"""
import math, pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent

def enso(cx, cy, rx, ry, a0, a1, wmax, wmin=0.6, rot=-8, n=140):
    """Pincelada oval (ensō): espessura varia ao longo do traço, afinando nas pontas."""
    pts_o, pts_i = [], []
    for k in range(n + 1):
        t = k / n
        a = math.radians(a0 + (a1 - a0) * t)
        # mais grossa no lado esquerdo do traço, afinando nas duas pontas
        w = wmin + (wmax - wmin) * (math.sin(math.pi * min(1, t * 1.15)) ** 0.7) * (0.75 + 0.25 * math.cos(a - math.pi))
        r = math.radians(rot)
        for sgn, lst in ((1, pts_o), (-1, pts_i)):
            x = (rx + sgn * w / 2) * math.cos(a); y = (ry + sgn * w / 2) * math.sin(a)
            lst.append((cx + x * math.cos(r) - y * math.sin(r), cy + x * math.sin(r) + y * math.cos(r)))
    pts = pts_o + pts_i[::-1]
    return "M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + "Z"

def simbolo(cx, cy, s=1.0, cor="currentColor"):
    """O 7 dentro da pincelada oval. Caixa aproximada: 76x88 * s, centro (cx, cy)."""
    e = enso(cx, cy, 34 * s, 39 * s, -58, 258, 8.6 * s, 0.9 * s)
    sw = 6.0 * s
    def P(x, y): return f"{cx + x * s:.2f} {cy + y * s:.2f}"
    sete = (f'<path d="M{P(-15,-17)} C{P(-15,-21)} {P(-11,-22)} {P(-7,-20.5)} L{P(13,-20)} '
            f'C{P(8,-6)} {P(1,8)} {P(-5,25)}" fill="none" stroke="{cor}" stroke-width="{sw:.2f}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{P(-6,2.5)} L{P(11,2.5)}" stroke="{cor}" stroke-width="{sw*0.85:.2f}" stroke-linecap="round"/>')
    return f'<path d="{e}" fill="{cor}"/>' + sete

from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
FONTS = pathlib.Path(__file__).resolve().parent / "fonts-src"

def texto(arquivo, s, cap, baseline, x=None, x_fim=None, centro=None, track=0.0):
    """Texto em curvas (sem depender de fonte instalada). cap = altura da maiúscula em unidades do SVG."""
    f = TTFont(str(FONTS / arquivo)); gs = f.getGlyphSet(); cmap = f.getBestCmap()
    k = cap / f["OS/2"].sCapHeight
    larg = sum(gs[cmap[ord(c)]].width for c in s) * k + track * (len(s) - 1)
    x0 = x if x is not None else (x_fim - larg if x_fim is not None else centro - larg / 2)
    pen = SVGPathPen(gs); cur = x0
    for c in s:
        g = cmap[ord(c)]
        gs[g].draw(TransformPen(pen, (k, 0, 0, -k, cur, baseline)))
        cur += gs[g].width * k + track
    return pen.getCommands(), (x0, x0 + larg)

GOLD = "#E0C48C"
FONT = "<style>@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&amp;family=Montserrat:wght@500&amp;display=swap');.w{font-family:'Bebas Neue',sans-serif}.m{font-family:Montserrat,sans-serif;font-weight:500}</style>"

FONTE_NOME = "oswald-600.ttf"
def palavra(cx, base, cap, cor, x=None):
    """LOJA SETE + MODAS alinhado à direita, como no original."""
    if x is not None:
        d1, (a, b) = texto(FONTE_NOME, "LOJA SETE", cap, base, x=x, track=cap * 0.008)
    else:
        d1, (a, b) = texto(FONTE_NOME, "LOJA SETE", cap, base, centro=cx, track=cap * 0.008)
    d2, _ = texto("montserrat-600.ttf", "MODAS", cap * 0.21, base + cap * 0.34, x_fim=b - cap * 0.01, track=cap * 0.09)
    return f'<path d="{d1}" fill="{cor}"/><path d="{d2}" fill="{cor}"/>'

def selo(fundo="#0B0B0C", cor=GOLD):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">'
            f'<circle cx="150" cy="150" r="150" fill="{fundo}"/><circle cx="150" cy="150" r="145" fill="none" stroke="{cor}" stroke-width="3.4"/>'
            + simbolo(152, 104, 0.95, cor) + palavra(151, 205, 41, cor) + '</svg>')

def horizontal(cor=GOLD, fundo=None):
    """Assinatura sem o círculo: símbolo + nome, para cabeçalho do site."""
    bg = f'<rect width="420" height="100" fill="{fundo}"/>' if fundo else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 100">{bg}' + simbolo(46, 50, 0.98, cor)
            + palavra(0, 70, 46, cor, x=100) + '</svg>')

def empilhado(cor=GOLD, fundo=None):
    bg = f'<rect width="240" height="200" fill="{fundo}"/>' if fundo else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 200">{bg}' + simbolo(120, 52, 0.95, cor)
            + palavra(120, 160, 46, cor) + '</svg>')

(OUT / "logo-selo.svg").write_text(selo(), encoding="utf-8")
(OUT / "logo-horizontal-dourado.svg").write_text(horizontal(), encoding="utf-8")
(OUT / "logo-horizontal-preto.svg").write_text(horizontal("#0B0B0C"), encoding="utf-8")
(OUT / "logo-empilhado-dourado.svg").write_text(empilhado(), encoding="utf-8")
print("ok")
