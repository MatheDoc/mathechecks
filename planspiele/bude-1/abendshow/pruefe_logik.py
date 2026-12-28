"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, sys
from fractions import Fraction as B
from math import comb, ceil

def P(n, h, a, b):
    return sum(B(comb(n, k) * h**k * (12 - h)**(n - k), 12**n) for k in range(max(a, 0), min(b, n) + 1))

def kleinste(n, h, q):
    s = B(0)
    for k in range(n + 1):
        s += P(n, h, k, k)
        if s >= q:
            return k

fehler = 0
daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    n, h, n2, h2, L = s['n'], s['hit'], s['n2'], s['hit2'], s['lager']
    q = B(round(s['level'] * 100), 100)
    k1, k2 = kleinste(n, h, q), kleinste(n2, h2, q)
    Pg = P(n2, h2, s['g'], n2)
    niete = B(12 - h2, 12) ** s['erste']
    mu, mu2 = B(n * h, 12), B(n2 * h2, 12)
    soll = {
        'mittel': mu, 'nieten': n - mu, 'einer': B(100 * h, 12), 'wert': mu * s['kosten'],
        'liefern': (s['stueck'] * s['karton'] if s['lage'] == 'C' else s['voll'] - L) * s['kosten'],
        'gutschein': s['stueck'] * (s['gut'] - s['kosten']), 'genau': 100 * P(n2, h2, s['k0'], s['k0']),
        'keiner': 100 * niete, 'einmal': 100 * (1 - niete), 'ansage': 100 * P(n, h, s['a'], s['b']),
        'vorrat': 100 * P(n, h, 0, L), 'mehr': mu2 - mu, 'mittel2': mu2, 'sicher2': 100 * P(n2, h2, 0, k1),
        'leer2': 100 * P(n2, h2, k1 + 1, n2), 'neuk': k2,
    }
    paare = [(k, w, soll[k]) for k, w in s['fragen']]
    paare += [('k1', s['k1'], k1), ('k2', s['k2'], k2), ('soll', s['soll'], ceil(B(max(0, k1 - L), s['karton']))),
              ('fair', s['fair'], 100 * (1 - Pg) / Pg), ('ew', s['ew'], Pg * s['pU'] - (1 - Pg) * 100),
              ('summe', s['summe'], round(100 * Pg) * s['pU'] - (100 - round(100 * Pg)) * 100)]
    for name, ist, richtig in paare:
        if abs(ist - float(richtig)) > 1e-6:
            fehler += 1
            print('FEHLER', name, ist, float(richtig), s)
print(len(daten), 'Partien nachgerechnet,', fehler, 'Fehler')
sys.exit(fehler > 0)
