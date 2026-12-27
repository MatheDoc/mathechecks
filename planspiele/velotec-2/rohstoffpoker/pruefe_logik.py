"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: nur mit den Preisfunktionen, Mengen und Kunststoffpreise durch Halbieren.
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, math, sys

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def funktion(k):
    a, b, c, E, w = k
    return lambda x: a * x * x + b * x + c + E * math.exp(-w * x)

def null(h, a, b):
    """Nullstelle der monotonen Funktion h zwischen a und b"""
    auf = h(a) > 0
    if (h(b) > 0) == auf: raise ValueError('kein Vorzeichenwechsel')
    for _ in range(80):
        m = (a + b) / 2
        if (h(m) > 0) == auf: a = m
        else: b = m
    return (a + b) / 2

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = '/'.join(s[k] for k in ('key', 'form', 'einkauf', 'kunststoff', 'umschlag')) + f'/{nr}'
        N, A = funktion(s['N']), funktion(s['A'])
        H, w0 = N(0), A(0)
        gleich(wo + ' w0', s['w0'], w0)
        oben = 1.0
        while N(oben) > 0: oben *= 2
        satt = null(N, 0, oben)
        menge = lambda w: null(lambda x: N(x) - (A(x) - w0 + w), 0, satt)   # Gleichgewichtsmenge zum Kunststoffpreis w
        xG, pG = menge(w0), N(menge(w0))
        # höchster Kunststoffpreis, bei dem noch x0 verkauft werden
        ws = null(lambda w: menge(w) - s['x0'], 1e-6, H * (1 - 1e-9))
        gleich(wo + ' ws', s['ws'], ws, 1e-5)
        if (ws < w0) != (s['einkauf'] == 'senken'): fehler.append(wo + ' Einkauf passt nicht zum Fall')
        w1 = null(lambda w: N(menge(w)) - s['P1'], w0, H * (1 - 1e-9))
        gleich(wo + ' w1', s['w1'], w1, 1e-5)
        p2 = N(menge(s['w2']))
        gleich(wo + ' p2', s['p2'], p2)
        if (s['pU'] > p2) != (s['umschlag'] == 'ueber'): fehler.append(wo + ' Umschlag passt nicht zum Fall')
        y1 = menge(w1)
        soll = {'anbieten': A(s['x1']), 'menge': xG, 'preis': pG, 'grenze': H, 'ziel': w1, 'weniger': xG - y1, 'umsatz': y1 * N(y1), 'weiter': 100 * (N(y1) - pG) / (w1 - w0)}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k], 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
