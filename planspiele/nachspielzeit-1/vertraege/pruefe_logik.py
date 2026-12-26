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
                # ein auf Cent gerundeter Zwischenwert links wächst mit: hier höchstens 0,005 + 0,005
                gleich(f'{wo} {formel}', eval(l), eval(r), 1e-9, 0.015 if teile[i] != '=' and stellen <= 2 else 0.51 * 10 ** -stellen if teile[i] != '=' else 1e-7)

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['besser']}/{nr}"
    b0, b1, n, p, G, so, m, w, k, y, h, x = (s[v] for v in ['b0', 'b1', 'n', 'p', 'G', 'so', 'm', 'w', 'k', 'y', 'h', 'x'])
    f, off = 1 + p / 100, G - so
    # heutiger Wert durch Einschachteln: Welcher Betrag wird bis dahin zu genau der späteren Zahlung?
    heute = lambda betrag, jahre: suche(lambda v: float(konto(v, (jahre, p))) - betrag, 0, betrag)
    gleich(wo + ' Grenze', s['K'], b0 + heute(b1, n))
    gleich(wo + ' Umschlag', 1, (s['a0'] > s['K']) == (s['besser'] == 'a'))
    # zweimal zahlen ist so gut wie einmal: beide Wege über m Jahre
    gleich(wo + ' Restzahlung', konto(so, (m, p)) + D(repr(s['soll'])), konto(G, (m, p)))
    W0 = heute(w, k)
    soll = {'summe': b0 + b1, 'mehr': b1 - b0, 'auf': konto(b0, (n, p)), 'aufzins': konto(b0, (n, p)) - b0, 'heute': W0, 'abschlag': w - W0, 'abstand': abs(y - W0), 'offen': off,
            'zinssatz': suche(lambda v: off * (1 + v / 100) ** h - x, 0, 100), 'dauer': suche(lambda v: off * f ** v - x, 0, 200), 'einjahr': konto(off, (1, p)), 'entgeht': konto(off, (1, p)) - off}
    for i, v, weg in s['fragen']:
        gleich(f'{wo} {i}', v, soll[i])
        wege(f'{wo} {i}', weg)
    for t in s['rechnung']:
        wege(wo + ' Bericht', t)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
