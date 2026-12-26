"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: nur mit den beiden Preisfunktionen, alle Mengen durch Halbieren.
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

def null(h, a=0.0, b=1e5):
    """Nullstelle der monotonen Funktion h; b wird halbiert, bis der Wechsel eingegrenzt ist"""
    auf = h(a) > 0
    while (h(b / 2) > 0) != auf and b > 1: b /= 2
    if (h(b) > 0) == auf: raise ValueError('kein Vorzeichenwechsel')
    for _ in range(80):
        m = (a + b) / 2
        if (h(m) > 0) == auf: a = m
        else: b = m
    return (a + b) / 2

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['nachfrage']}/{s['deckel']}/{s['form']}/{nr}"
        G = []
        for i, k in enumerate(('h', 'n', 'm')):
            N, A = map(funktion, s[k])
            xG = null(lambda x: N(x) - A(x))
            G.append((N, A, xG, N(xG)))
            gleich(f'{wo} pG {k}', s['pG'][i], N(xG))
        (N0, A0, _, p0), (_, _, _, p1), (N, A, xG, pG) = G
        if (p1 > p0) != (s['nachfrage'] == 'steigt') or s['h'][1] != s['n'][1]: fehler.append(wo + ' neue Saison')
        menge = lambda f, P: null(lambda x: f(x) - P)
        # Der Deckel wirkt nur unter dem Gleichgewichtspreis
        fehlt = menge(N, s['D']) - menge(A, s['D']) if s['D'] < pG else 0
        gleich(wo + ' fehlt', s['fehlt'], fehlt, 1e-5)
        gleich(wo + ' Preis', s['P'], min(s['D'], pG))
        soll = {'oben': lambda: N0(0), 'unten': lambda: A0(0), 'satt': lambda: menge(N0, 0), 'fehlen': lambda: menge(N0, s['P0']) - menge(A0, s['P0']), 'liegen': lambda: menge(A0, s['P0']) - menge(N0, s['P0']),
                'hoechst': lambda: N(0), 'mindest': lambda: A(0), 'bereit': lambda: N(s['x0']), 'gleich': lambda: pG, 'umsatz': lambda: xG * pG, 'rest': lambda: menge(A, s['P1']) - menge(N, s['P1'])}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k](), 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
