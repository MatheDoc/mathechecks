"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (Durchprobieren und Abtasten statt Formeln).
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, sys

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(ist - soll) > tol * max(1, abs(soll)):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {soll}')

def null(g, lo, hi):   # Vorzeichenwechsel durch Halbieren
    s = g(lo) > 0
    for _ in range(80):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if (g(m) > 0) == s else (lo, m)
    return (lo + hi) / 2

def tief(g, lo, hi):   # Tiefpunkt durch Dritteln (dort fällt g erst und steigt dann)
    for _ in range(200):
        u, v = lo + (hi - lo) / 3, hi - (hi - lo) / 3
        lo, hi = (lo, v) if g(u) < g(v) else (u, hi)
    return (lo + hi) / 2

for datei in sys.argv[1:]:
    for s in json.load(open(datei, encoding='utf-8')):
        a, b, c, d = s['f']
        p, p2, cap, q, x0, (n1, n2, n3) = s['p'], s['p2'], s['cap'], s['q'], s['x0'], s['n']
        K = lambda x: a * x**3 - b * x**2 + c * x + d
        k, kv, G = (lambda x: K(x) / x), (lambda x: (K(x) - d) / x), (lambda x: p * x - K(x))
        grenz = lambda x: (K(x + 1e-3) - K(x - 1e-3)) / 2e-3   # Grenzkosten als Differenzenquotient
        # beste Stückzahlen durch Probieren
        gleich(s['wo'] + ' Stückzahl', s['best']['x'], max(range(cap + 1), key=G))
        gleich(s['wo'] + ' Gewinn', s['best']['G'], max(map(G, range(cap + 1))))
        D = lambda n: q * n - K(x0 + n) + K(x0)
        gleich(s['wo'] + ' zusätzlich', s['extra']['n'], max(range(cap - x0 + 1), key=D))
        gleich(s['wo'] + ' Zusatzgewinn', s['extra']['G'], max(map(D, range(cap - x0 + 1))))
        plus = [x for x in range(cap + 1) if G(x) > 0]
        xo, xm = tief(k, 1, 4 * cap), tief(kv, 1, 4 * cap)
        soll = {'fest': K(0), 'kosten': K(n1), 'einnahme': p * n1, 'preis': p, 'ergebnis': G(n2), 'budget': null(lambda x: K(x) - s['geld'], 0, cap),
                'schwelle': null(G, plus[0] - 1, plus[0]), 'voll': p * cap, 'vollkosten': K(cap), 'zusatz': grenz(n3), 'neupreis': p2, 'lohnt': max(range(cap + 1), key=lambda x: p2 * x - K(x)),
                'wende': tief(grenz, 0, 2 * cap), 'optimum': xo, 'minimum': xm, 'bleibt': p2 - grenz(n3), 'kurz': kv(xm), 'lang': k(xo)}
        if plus[-1] < cap:
            soll['grenze'] = null(G, plus[-1], plus[-1] + 1)
        for i, v, _ in s['fragen']:
            if i in ('budget', 'schwelle', 'grenze', 'wende', 'lohnt', 'minimum', 'optimum'):   # Stückzahlen: im Spiel auf ganze gerundet
                gleich(f"{s['wo']} {i}", v, v if abs(v - soll[i]) < .505 else soll[i])
            else:
                gleich(f"{s['wo']} {i}", v, soll[i], 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
