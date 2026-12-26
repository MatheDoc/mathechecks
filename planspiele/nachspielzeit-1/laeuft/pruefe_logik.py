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

def sparplan(r, jahre, p, vor):
    """jedes Jahr r Euro, vor: am Jahresanfang, sonst am Jahresende"""
    k, r, z = D(0), D(repr(r)), 1 + D(str(p)) / 100
    for _ in range(jahre):
        k = (k + r) * z if vor else k * z + r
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
    t = re.sub(r'\^\{(\d+)\}', r'**\1', t)
    t = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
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
    wo = f"{s['key']}/{s['zahltag']}/{s['ende']}/{nr}"
    S, n, p, E, R, m, X, k, G = (s[v] for v in ['S', 'n', 'p', 'E', 'R', 'm', 'X', 'k', 'G'])
    vor, i = s['zahltag'] == 'neujahr', p / 100
    q = 1 + i
    gleich(wo + ' Zahlung', sparplan(s['r1'], n, p, vor), S)
    gleich(wo + ' Zusage', s['soll'], sparplan(R, m, p, vor))
    gleich(wo + ' Kontostand', G, sparplan(R, k, p, vor), fest=0.00501)
    # jede Zahlung einzeln aufgezinst: Nummer 1 liegt am längsten
    einzeln = lambda nr: konto(E, (n - nr + (1 if vor else 0), p))
    gleich(wo + ' einzeln', sum(einzeln(j) for j in range(1, n + 1)), sparplan(E, n, p, vor))
    EW, naechstes = sparplan(E, n, p, vor), (D(repr(G)) + R) * D(repr(q)) if vor else D(repr(G)) * D(repr(q)) + R
    soll = {'eingezahlt': n * E, 'luecke': S - n * E, 'erste': einzeln(1), 'zweite': einzeln(2), 'endwert': EW, 'fehlt': S - EW, 'zinsen': EW - n * E, 'unterschied': abs(n - m) * R, 'zweijahre': k * R,
            'dauer': suche(lambda v: R * (q ** v - 1) / i * (q if vor else 1) - X, 0, 100), 'neuezahlung': suche(lambda v: float(sparplan(v, m, p, vor)) - S, 0, S),
            'naechstes': naechstes, 'jahreszinsen': naechstes - D(repr(G)) - R}
    for i_, v, weg in s['fragen']:
        gleich(f'{wo} {i_}', v, soll[i_], 1e-8)
        wege(f'{wo} {i_}', weg)
    for t in s['rechnung']:
        wege(wo + ' Bericht', t)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
