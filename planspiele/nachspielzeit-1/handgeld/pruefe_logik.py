"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: Konten laufen Jahr für Jahr mit Dezimalzahlen, Laufzeit und Zinssatz werden durch Einschachteln gesucht.
Dazu jede Gleichung in den Rechenwegen. python pruefe_logik.py zahlen.json"""
import json, math, re, sys
from decimal import Decimal as D, getcontext

getcontext().prec = 40
sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-9, fest=0.0):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > max(tol * max(1, abs(float(soll))), fest):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def konto(k, *phasen):
    """k Euro, dann je Phase (Jahre, Zinssatz in Prozent) Jahr für Jahr"""
    k = D(str(k))
    for jahre, p in phasen:
        for _ in range(jahre):
            k += k * D(str(p)) / 100
    return k

def suche(f, lo, hi):
    """Nullstelle der wachsenden Funktion f"""
    for _ in range(200):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if f(m) < 0 else (lo, m)
    return lo

def tex(t):
    """TeX-Term zu Python-Ausdruck, sonst None"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(' ', '')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
    t = re.sub(r'\\log_\{([^{}]*)\}\((.*)\)$', r'math.log(\2,\1)', t)
    t = re.sub(r'\\sqrt\[(\d+)\]\{(.*)\}$', r'(\2)**(1/\1)', t)
    t = re.sub(r'\^\{?(\d+)\}?', r'**\1', t)
    return t if re.fullmatch(r'[0-9.+\-*/(),]+', t.replace('math.log', '')) else None

def wege(wo, text):
    for formel in re.findall(r'\$([^$]+)\$', text):
        teile = re.split(r'(=|\\approx)', formel)
        for i in range(1, len(teile), 2):
            l, r = tex(teile[i - 1]), tex(teile[i + 1])
            if l and r:
                stellen = len(r.split('.')[1]) if re.fullmatch(r'-?\d+\.\d+', r) else 0
                # ein auf Cent gerundeter Zwischenwert links wächst mit: höchstens 0,005 · 1,0525^13 + 0,005
                gleich(f'{wo} {formel}', eval(l), eval(r), 1e-9, 0.015 if teile[i] != '=' and stellen <= 2 else 0.51 * 10 ** -stellen if teile[i] != '=' else 1e-7)

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['zins']}/{nr}"
    n, m, p1, p2, A = s['n'], s['m'], s['p1'], s['p2'], s['A']
    gleich(wo + ' K0', konto(round(s['K0'], 8), (n, p1)), s['Z'], 1e-9)
    gleich(wo + ' Ralle', s['bauch'], s['Z'] - s['Z'] * n * p1 / 100)
    gleich(wo + ' Zusage', s['soll'], konto(A, (m, p1), (n - m, p2)))
    Km, W = konto(A, (m, p1)), konto(s['W'], (n, p1))
    f = 1 + p1 / 100
    soll = {'zinsen': s['X'] * p1 / 100, 'einjahr': konto(s['X'], (1, p1)), 'faktor': f, 'satz': s['pA'], 'wunsch': W, 'wunschzins': W - s['W'],
            'doppelt': suche(lambda x: f ** x - 2, 0, 200), 'dauer': suche(lambda x: s['a'] * f ** x - s['b'], 0, 200), 'zwischen': Km, 'naechstes': Km * D(str(p2)) / 100,
            'unterschied': abs(Km * D(str(p2)) / 100 - Km * D(str(p1)) / 100), 'zinssatz': suche(lambda x: s['c'] * (1 + x / 100) ** s['k'] - s['d'], 0, 100), 'bisher': Km - A}
    for k, v, weg in s['fragen']:
        gleich(f'{wo} {k}', v, soll[k])
        wege(f'{wo} {k}', weg)
    for t in s['rechnung']:
        wege(wo + ' Bericht', t)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
