"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (exakt, mit Einsetzen und Durchprobieren statt der Formeln im Spiel).
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0
b_ = lambda v: B(str(v))

def gleich(wo, ist, soll):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > 1e-6 * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def null(f):
    """Nullstelle einer linearen Funktion aus zwei Werten"""
    return -f(0) / (f(1) - f(0))

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['halle']}/{s['umbau']}/{nr}"
        A, b, l, d = (b_(s[k]) for k in ('A', 'b', 'l', 'd'))
        x0, q, p, a1, a2, x1, x2, P, Bo, rate = (s[k] for k in ('x0', 'q', 'p', 'a1', 'a2', 'x1', 'x2', 'P', 'B', 'rate'))
        K = lambda a, x: A * x**3 - b * x**2 + (l + a) * x + d
        c = l + s['aFest']
        kv = lambda t, x: A * x**2 - t * x + c
        # Ableitung einer Funktion dritten Grades exakt aus Differenzen
        def ab(f, x): return (8 * (f(x + 1) - f(x - 1)) - (f(x + 2) - f(x - 2))) / B(12)
        fremd = q * x0 + (d if s['halle'] == 'bleibt' else 0)
        grenz = null(lambda a: K(a, x0) - fremd)
        gleich(wo + ' Grenze', s['aGrenz'], grenz)
        falsch = null(lambda a: K(a, x0) - (q * x0 + (0 if s['halle'] == 'bleibt' else d)))
        gleich(wo + ' feste Kosten falsch', s['aFix'], falsch)
        for a, (eigen, G) in zip(s['pfad'], s['wochen']):
            selbst, weg = p * x0 - K(a, x0), p * x0 - fremd
            gleich(wo + ' Woche', G, max(selbst, weg))
            gleich(wo + ' Woche selbst', eigen, selbst > weg)
        # Alles in Hundertsteln, damit exakt mit ganzen Zahlen gerechnet wird: k_v,t(x) = A x^2 - t x + c mit t = h/100
        A100 = int(A * 100)
        guenstig = lambda h: min(range(1, 120), key=lambda x: (A100 * x - h) * x)
        # Mit x = t/(2A) ist der Tiefpunkt c - t^2/(4A). Er liegt höchstens bei P, wenn h^2 mindestens 4A(c - P)*10^4 beträgt
        noetig = 400 * A100 * (c - P)
        best, tb = None, None
        for h in range(round(s['b'] * 100), round(s['tMax'] * 100) + 1):   # Ergebnis in Hundertsteln
            G = (100 * Bo if h * h >= noetig else 0) - rate * (h - round(s['b'] * 100))
            if best is None or G > best:
                best, tb = G, h
        best, tb = B(best, 100), B(tb, 100)
        gleich(wo + ' bester Ausbau', s['tBest'], tb)
        gleich(wo + ' Ergebnis Ausbau', s['G2'], best)
        am = s['kurven'][1]
        xm, x_1 = guenstig(int(b * 100)), guenstig(round(s['t1'] * 100))
        t1 = b_(s['t1'])
        soll = {'teurer': K(a2, x0) - K(a1, x0), 'woche': K(a1, x0), 'ablesen': K(am, x0), 'ergebnis': p * x0 - K(a2, x0), 'schnitt': K(a2, x0) / x0, 'guenstig': xm,
                'weiterer': ab(lambda x: K(a2, x), x0), 'beste': null(lambda a: ab(lambda x: p * x - K(a, x), x0)), 'null': null(lambda a: p * x0 - K(a, x0)),
                'fest': kv(b, s['x3']) * s['x3'] + d, 'budget': max((x for x in range(1, 200) if kv(b, x) * x + d <= s['v3']), default=0),
                'zurueck': max((x for x in range(1, 200) if kv(b, x) == s['v3']), default=0), 'grenze': kv(b, xm), 'linie': x_1, 'nachher': kv(t1, x_1),
                'auslegung': null(lambda t: ab(lambda x: kv(t, x), x2)), 'vorgabe': null(lambda t: kv(t, x2) - s['v2'])}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k])
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
