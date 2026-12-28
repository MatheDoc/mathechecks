"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach (../../nachtschalter-gemeinsam/pruefe_rechnen.py). python pruefe_logik.py zahlen.json"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'nachtschalter-gemeinsam'))
from pruefe_rechnen import *

for s, wo, f in alle():
    K0, p, Z, m, p2, N = (s[k] for k in ['K0', 'p', 'Z', 'm', 'p2', 'N'])
    k, n = K0, 0
    while k < Z: k, n = k * (1 + p / 100), n + 1
    gleich(wo + ' E1', s['E1'], n)
    Km = konto(K0, p, m); k, n = Km, m
    while k < Z: k, n = k * (1 + p2 / 100), n + 1
    gleich(wo + ' E2', s['E2'], n)
    soll = {'zinsen1': K0 * p / 100, 'fehlt': Z - K0, 'stand': konto(K0, p, s['s0']), 'vielfach': zeit(p, 2 + s['wahl'][3]), 'wechsel': Km, 'alterwecker': konto(Km, p2, N - m),
            'noetig': suche(lambda x: konto(Km, x, N - m) - Z, 0, 50) if 'noetig' in f else 0, 'zinsenneu': Km * p2 / 100, 'nochnoetig': Z - Km, 'imschlaf': Km - K0,
            'buecher': [b['nr'] for b in s['buch'] if abs(b['da'] - konto(b['K'], b['p'], b['n'])) > 0.01]}
    vergleiche(wo, f, soll)
schluss()
