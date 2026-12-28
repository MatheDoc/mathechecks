"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    K0, n, p, A, k, Zk, Tk, a1, M = (s[x] for x in ['K0', 'n', 'p', 'A', 'k', 'Zk', 'Tk', 'a1', 'M'])
    Aw = suche(lambda x: -konto(K0, p, n, -x), 0, K0)
    gleich(wo + ' E1', s['E1'], Aw, 1e-7); gleich(wo + ' A', A, Aw, fest=0.0051)
    # aus der einen lesbaren Zahl zurückgerechnet, erlaubt ist der Rundungsfehler der Zinsen
    gleich(wo + ' E2', s['E2'], konto(K0, p, k, -A), fest=0.0051 / (p / 100) + 0.02)
    gleich(wo + ' Zinsen', Zk, konto(K0, p, k - 1, -A) * p / 100, fest=0.0051); gleich(wo + ' Zeile', Zk + Tk, A, fest=1e-6)
    falsch, r = [], M['K']
    for c in M['Z']:
        wahr(wo + ' Restschuld im Muster', c['a'] == r and abs(c['e'] - konto(c['a'], M['p'], 1, -M['A'])) <= 0.51)
        r = c['e']
        if abs(c['z'] - c['a'] * M['p'] / 100) > 0.51 or c['z'] + c['t'] != M['A']: falsch.append(c['nr'])
    soll = {'zins1': K0 * p / 100, 'tilgung1': K0 - konto(K0, p, 1, -a1), 'nachjahr': konto(K0, p, 1, -a1), 'zeilen': falsch, 'nurzinsen': n * K0 * p / 100, 'nichts': konto(K0, p, n), 'tilgungk': A - Zk, 'zinsenk': A - Tk,
            'anfangk': Zk * 100 / p, 'gezahlt': k * A, 'tilgungnaechste': Tk + Tk * p / 100, 'gesparte': n - k}
    vergleiche(wo, f, soll)
schluss()
