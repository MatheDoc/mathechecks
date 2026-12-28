"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    G, p, n, Z, m, E, Y, P, N, A, M, ewig = (s[k] for k in ['G', 'p', 'n', 'Z', 'm', 'E', 'Y', 'P', 'N', 'A', 'M', 'ewig'])
    w = round(s['E1'] * .8 / 10) * 10
    gleich(wo + ' E1', s['E1'], suche(lambda x: Z - konto(G, p, n, -x), 0, G), 1e-7)
    gleich(wo + ' E2', s['E2'], heute(p, 4000, P) if ewig else heute(p, N, P), 1e-7)
    if ewig: gleich(wo + ' bleibt für immer gleich', konto(s['E2'], p, 60, -P), s['E2'], 1e-7)
    soll = {'nachjahr': konto(G, p, 1, -w), 'verbrauch': G - Z, 'unberuehrt': konto(G, p, n), 'aufbau': konto(G, p, m, E), 'aufbaurate': suche(lambda x: konto(G, p, m, x) - Y, 0, Y) if 'aufbaurate' in f else 0, 'nurzinsen': G * p / 100,
            'fuerimmer': M * p / 100, 'summe': N * P, 'angebotreicht': reicht(A, p, P), 'angebotzins': A * p / 100, 'angebotluecke': P - A * p / 100, 'naechste': heute(p, 1, P)}
    vergleiche(wo, f, soll)
schluss()
