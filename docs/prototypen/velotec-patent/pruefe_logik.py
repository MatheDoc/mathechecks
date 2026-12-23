"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (exakt, Durchprobieren statt Formeln).
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

S = 10000   # alle Koeffizienten haben höchstens vier Nachkommastellen: exakt in ganzen Zahlen, schneller als Brüche

class Markt:
    def __init__(self, w):
        self.a, self.b, self.c, self.d, self.n, self.m = k = [round(v * S) for v in w]
        assert all(abs(v * S - r) < 1e-6 for v, r in zip(w, k)), w
        self.xmax = self.n // self.m
        self.Kl = [((self.a * x - self.b) * x + self.c) * x + self.d for x in range(self.xmax + 1)]
    def K(self, x): return B(self.Kl[x], S)
    def p(self, x): return B(self.n - self.m * x, S)
    def G(self, x): return B(self.g(x), S)
    def g(self, x): return (self.n - self.m * x) * x - self.Kl[x]
    def bei(self, v):
        x = max(0, (self.n - v * S) // self.m)
        return x, v * x, self.K(x), v * x - self.K(x)
    def ganz(self, v):   # Ergebnis zum Preis v, S-fach
        x = max(0, (self.n - v * S) // self.m)
        return v * x * S - self.Kl[x]
    def preise(self): return range(1, self.n // S + 1)

def gleich(wo, ist, soll):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > 1e-6 * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['ereignis']}/{s['richtung']}/{nr}"
        f, g = Markt(s['f']), Markt(s['g'])
        n0, n1, n2 = s['n']
        # genau eine Zahl ändert sich, und zwar die richtige um den richtigen Betrag
        stelle = {'miete': 3, 'material': 2, 'nachfrage': 4}[s['ereignis']]
        for i, (u, v) in enumerate(zip(s['f'], s['g'])):
            gleich(f'{wo} Zahl {i}', v - u, (s['dl'] if s['richtung'] == 'rauf' else -s['dl']) if i == stelle else 0)
        # bester ganzer Preis durch Probieren
        for M, e in ((f, s['best']), (g, s['best2'])):
            best = max(M.preise(), key=M.ganz)
            gleich(wo + ' bester Preis', e['p'], best)
        for M, e in ((f, s['best']), (g, s['best2']), (g, s['alt']), (f, s['erl'])):
            for k, v in zip('xEKG', M.bei(int(e['p']))):
                gleich(f'{wo} {k}', e[k], v)
        pa = int(s['best']['p'])
        xa, _, Ka, Ga = g.bei(pa)
        plus = [x for x in range(f.xmax + 1) if f.g(x) > 0]
        plus2 = [x for x in range(g.xmax + 1) if g.g(x) > 0]
        soll = {'steigung': (f.p(0) - f.p(n0)) / n0, 'absatz': f.bei(int(f.p(n1)))[0], 'preis': f.p(n1), 'einnahme': f.p(n1) * n1,
                'fest': f.K(0), 'schaetzen': f.K(n2), 'reicht': n2, 'schnitt': f.K(n2) / n2, 'ergebnis': f.G(n2), 'schwelle': plus[0], 'erloes': max(f.preise(), key=lambda v: v * max(0, (f.n - v * S) // f.m)),
                'term': B([g.a, g.b, g.c, g.d, g.n][stelle], S), 'ergebnis2': Ga, 'absatz2': xa, 'kosten2': Ka, 'grenze2': plus2[-1], 'schwelle2': plus2[0]}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k])

# das Beispiel aus dem Auftrag (Pendler, Material +150 €)
f, g = Markt([.0005, .3, 200, 30000, 790, .5]), Markt([.0005, .3, 350, 30000, 790, .5])
for M, v, G in ((f, 395, 64760.5), (f, 536, 152558.94), (g, 536, 76358.94), (g, 578, 82492.29), (g, 686, 48367.74)):
    gleich(f'Beispiel {v}', round(float(M.bei(v)[3]), 2), G)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
