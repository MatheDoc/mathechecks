"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    p, A, R, m, w, v, S, j, l, F, p2, Av, L, letzte = (s[x] for x in ['p', 'A', 'R', 'm', 'w', 'v', 'S', 'j', 'l', 'F', 'p2', 'Av', 'L', 'letzte'])
    gleich(wo + ' Restlaufzeit', reicht(R, p, A), m, fest=0.001)
    x = suche(lambda x: -konto(R - x, p, w, -A), 0, R)
    gleich(wo + ' E1', s['E1'], x, 1e-7)
    gleich(wo + ' E2', s['E2'], suche(lambda x: -konto(F, p2, l, -x), 0, F * 2), 1e-7)
    D_ = round(R - x, 2)
    gleich(wo + ' F', F, konto(D_, p, j, -A), fest=0.02); gleich(wo + ' L', L, konto(F, p2, l - 1, -Av), fest=0.0051); gleich(wo + ' letzte', letzte, L * (1 + p2 / 100), fest=0.0051)
    soll = {'pause': konto(R, p, 1), 'tilgung': R - konto(R, p, 1, -A), 'ohneschatz': konto(R, p, v, -A), 'hoechstens': heute(p, w, A), 'halberschatz': S * p / 100, 'nachschatz': R - S, 'restf': konto(D_, p, j, -A), 'zinsneu': konto(F, p2, 1) - F, 'altebleibt': reicht(F, p2, A), 'zinsbisher': sum((konto(D_, p, x, -A) * p / 100 for x in range(j)))}
    vergleiche(wo, f, soll, fest=0.02)
schluss()
