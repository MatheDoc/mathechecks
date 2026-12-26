"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: nur mit den Preisfunktionen, Mengen durch Halbieren, Flächen mit der Simpson-Regel, die beste Edition durch Eingrenzen.
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, math, sys

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def funktion(k):
    a, b, c, E, w = k
    return lambda x: a * x * x + b * x + c + E * math.exp(-w * x)

def null(h, a=0.0, b=1e5):
    """Nullstelle der monotonen Funktion h; b wird halbiert, bis der Wechsel eingegrenzt ist"""
    auf = h(a) > 0
    while (h(b / 2) > 0) != auf and b > 1: b /= 2
    if (h(b) > 0) == auf: raise ValueError('kein Vorzeichenwechsel')
    for _ in range(80):
        m = (a + b) / 2
        if (h(m) > 0) == auf: a = m
        else: b = m
    return (a + b) / 2

def flaeche(h, b, n=200):
    d = b / n
    return d / 3 * sum((1 if i in (0, n) else 4 if i % 2 else 2) * h(i * d) for i in range(n + 1))

def spitze(h, a, b):
    """Stelle des größten Werts einer Funktion mit einem Gipfel"""
    for _ in range(120):
        l, r = a + (b - a) / 3, b - (b - a) / 3
        if h(l) < h(r): a = l
        else: b = r
    return (a + b) / 2

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['markt']}/{s['edition']}/{nr}"
        (N, A), (N2, A2) = (map(funktion, s[k]) for k in ('h', 'm'))
        xG, yG = null(lambda x: N(x) - A(x)), null(lambda x: N2(x) - A2(x))
        pG, qG = N(xG), N2(yG)
        W = flaeche(N, xG)
        gleich(wo + ' W', s['W'], W)
        gleich(wo + ' KR', s['KR'], W - xG * pG)
        mehr = lambda x: x * (N2(x) - qG)
        x2 = spitze(mehr, 0, yG)
        gleich(wo + ' p2', s['p2'], N2(x2), 1e-5)
        gleich(wo + ' Amax', s['Amax'], mehr(x2))
        if (s['F'] < mehr(x2)) != (s['edition'] == 'lohnt'): fehler.append(wo + ' Kosten passen nicht zum Fall')
        xP = null(lambda x: N2(x) - s['P2'])
        soll = {'bereit': lambda: N(s['x0']), 'grob': lambda: xG * pG - flaeche(A, xG), 'wert': lambda: flaeche(N, s['x1']), 'gleich': lambda: qG,
                'hersteller': lambda: yG * qG - flaeche(A2, yG), 'fans': lambda: xP, 'extra': lambda: xP * (s['P2'] - qG), 'spitze': lambda: N2(0)}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k](), 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
