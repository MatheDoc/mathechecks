"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    S, p, n0, G, n, rc, k, m, K, P, Z, W, vor = (s[x] for x in ['S', 'p', 'n0', 'G', 'n', 'rc', 'k', 'm', 'K', 'P', 'Z', 'W', 'vor'])
    topf = konto(0.0, p, n0, S)
    gleich(wo + ' G', G, topf, fest=0.0051)
    r = suche(lambda x: -konto(G, p, n, -x, vor), 0, G)
    gleich(wo + ' E1', s['E1'], r, 1e-7); gleich(wo + ' rc', rc, r, fest=0.0051)
    gleich(wo + ' E2', s['E2'], heute(p, m, P, not vor))
    gleich(wo + ' E2 läuft leer', konto(s['E2'], p, m, -P, not vor), 0, fest=1e-3)
    soll = {'eingezahlt': n0 * S, 'erste': konto(S, p, n0 - 1), 'topf': topf, 'sparrate': suche(lambda x: konto(0.0, p, n0, x) - Z, 0, Z) if 'sparrate' in f else 0, 'wunschzeit': reicht(G, p, W, vor), 'zinsjahr': G * p / 100, 'geschenkt': topf - n0 * S,
            'nochda': heute(p, m, rc, vor), 'reichtneu': reicht(K, p, P, not vor), 'renteneu': suche(lambda x: -konto(K, p, m, -x, not vor), 0, K) if 'renteneu' in f else 0, 'mehrpreis': P - rc, 'prozent': 100 * (P - rc) / rc, 'monat': P / 12}
    # der Topf vom Anfang, k Jahre lang ausgezahlt, ist der Barwert der übrigen Zahlungen
    gleich(wo + ' nach k Jahren', K, konto(G, p, k, -rc, vor), fest=0.5)
    vergleiche(wo, f, soll)
schluss()
