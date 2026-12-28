"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: Kredite laufen Jahr für Jahr mit Dezimalzahlen, Annuitäten und Laufzeiten werden durch Einschachteln gesucht.
Dazu jede Gleichung in den Rechenwegen. python pruefe_logik.py zahlen.json"""
import json, math, re, sys
from decimal import Decimal as D, ROUND_HALF_UP, getcontext

getcontext().prec = 40
sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-9, fest=0.0):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > max(tol * max(1, abs(float(soll))), fest):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def rest(k, a, p, n):
    """Restschuld nach n Jahren ohne Runden"""
    k, a, f = D(repr(k)), D(repr(a)), 1 + D(str(p)) / 100
    for _ in range(n):
        k = k * f - a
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

def dauer(k, a, p):
    """Laufzeit ohne Logarithmus: q^n = A / T1 durch Einschachteln, dazu das Jahr der letzten Zahlung aus dem Tilgungsplan"""
    r, jahr = D(repr(k)), 1
    while r * (1 + D(str(p)) / 100) > D(repr(a)):
        r, jahr = r * (1 + D(str(p)) / 100) - D(repr(a)), jahr + 1
    return suche(lambda n: (1 + p / 100) ** n - a / (a - k * p / 100), 0, 200), jahr

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['zins']}/{nr}"
    K0, n, k, m, p, p2, A, R, j = (s[v] for v in ['K0', 'n', 'k', 'm', 'p', 'p2', 'A', 'R', 'j'])
    gleich(wo + ' Restlaufzeit', m, n - k)
    gleich(wo + ' alte Annuität', A, suche(lambda a: -float(rest(K0, a, p, n)), 0, K0), fest=0.0051)
    gleich(wo + ' Restschuld', R, rest(K0, A, p, k), fest=0.0051)
    A2 = suche(lambda a: -float(rest(R, a, p2, m)), 0, K0)
    gleich(wo + ' neue Annuität', s['A2'], A2, 1e-8)
    N, letztes = dauer(R, A, p2)
    gleich(wo + ' Laufzeit', s['N'], N, 1e-8)
    gleich(wo + ' letztes Jahr', math.ceil(s['N']), letztes)
    gleich(wo + ' Ralle', s['rat1'], D(repr(A)) * D(str(p2)) / D(str(p)))
    gleich(wo + ' Ralle 2', s['rat2'], D(repr(R)) / D(repr(A)))
    alt, neu, c = R * p / 100, R * p2 / 100, round(A2, 2)
    soll = {'nochjahre': n - k, 'gezahlt': sum([A] * k), 'tilgungalt': K0 - float(rest(K0, A, p, 1)), 'restschuld': R, 'zinsneu': neu, 'unterschied': abs(neu - alt),
            'abstand': abs(A - A2), 'summeneu': sum([c] * m), 'zwischenstand': rest(R, A, p2, j), 'tilgungneu': R - float(rest(R, A, p2, 1)), 'tilgungdanach': float(rest(R, A, p2, 1)) - float(rest(R, A, p2, 2))}
    for i_, v, weg in s['fragen']:
        gleich(f'{wo} {i_}', v, soll[i_], 1e-7)
        wege(f'{wo} {i_}', weg)
    for t_ in s['rechnung']:
        wege(wo + ' Bericht', t_)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
