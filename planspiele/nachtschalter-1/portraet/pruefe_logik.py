"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    M, p, G, t, X, W1, W2, n1, n2, o = (s[k] for k in ['M', 'p', 'G', 't', 'X', 'W1', 'W2', 'n1', 'n2', 'oben'])
    wert = lambda W, n: suche(lambda x: konto(x, p, n) - W, 0, W)
    gleich(wo + ' E1', s['E1'], wert(W1, n1) + wert(W2, n2), 1e-8)
    gleich(wo + ' E2', s['E2'], suche(lambda x: konto(G, x, t) - X, 0, 50), 1e-7)
    soll = {'papier': o['W'] - M, 'heutewert': wert(o['W'], o['n']), 'spaeterwert': konto(M, p, o['n']), 'gebote': [g['nr'] for g in s['gebote'] if konto(M, p, g['n']) < g['W']], 'erste': wert(W1, n1),
            'zuwachs': 100 * (X - G) / G, 'dauer': zeit(p, X, G), 'beiuns': konto(G, p, t), 'rueckstand': X - konto(G, p, t), 'zinsen1': konto(G, p, 1) - G}
    wahr(wo + ' höchste Summe', o['W'] == max(g['W'] for g in s['gebote']))
    vergleiche(wo, f, soll)
schluss()
