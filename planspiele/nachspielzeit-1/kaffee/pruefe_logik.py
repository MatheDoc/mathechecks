"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: Der Tilgungsplan wird neu aufgestellt, Kredite laufen Jahr für Jahr mit Dezimalzahlen, Zahlungen werden durch Einschachteln gesucht.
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

def konto(k, *phasen):
    """k Euro, dann je Phase (Jahre, Zinssatz in Prozent) Jahr für Jahr"""
    k = D(str(k))
    for jahre, p in phasen:
        for _ in range(jahre):
            k += k * D(str(p)) / 100
    return k

cent = lambda x: x.quantize(D('0.01'), ROUND_HALF_UP)

def tilgungsplan(k, a, p, n):
    """n Zeilen, jede Zelle auf Cent gerundet"""
    r, a, zeilen = D(repr(k)), D(repr(a)), []
    for _ in range(n):
        z = cent(r * D(str(p)) / 100)
        zeilen.append([r, z, a - z, a, r - (a - z)])
        r = zeilen[-1][4]
    return zeilen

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

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['fleck']}/{nr}"
    K0, n, p, A, k, m, ziel, B, g = (s[v] for v in ['K0', 'n', 'p', 'A', 'k', 'm', 'ziel', 'B', 'g'])
    # Zahlung: Nach n Jahren ist der Kredit bis auf Rundung getilgt
    gleich(wo + ' Zahlung', A, suche(lambda a: -float(rest(K0, a, p, n)), 0, K0), fest=0.0051)
    P = tilgungsplan(K0, A, p, k)
    Z = P[-3:]
    for i in range(3):
        for j in range(5):
            gleich(f'{wo} Plan {i}{j}', s['Z'][i][j], Z[i][j])
    E = float(Z[2][4])
    gleich(wo + ' heute', s['E'], E)
    E2 = rest(E, A, p, m)
    gleich(wo + ' Ablösesumme', s['E2'], E2)
    gleich(wo + ' Ralle', s['rat1'], K0 * (n - k) / n)
    gleich(wo + ' Ralle 2', s['rat2'], sum([A] * (n - k - m)))
    u = s['fleck'] == 'unten'
    zins = E * p / 100
    soll = {'zahlung': A, 'jahresende': Z[g][4], 'zinssatz': p, 'zeile': [Z[1][1], Z[1][2], Z[1][4]], 'rueckwaerts': Z[0][0], 'zinsen': Z[2][1] if u else Z[0][1], 'mehr': Z[1][2] - Z[0][2], 'getilgt': Z[0][2],
            'nochzahlen': sum([A] * m), 'offen': n - k - m, 'noetig': suche(lambda a: ziel - float(rest(E, a, p, m)), 0, K0) if s['fragen'][5][0] == 'noetig' else 0, 'mehrzahlen': rest(E, B, p, m), 'zinsneu': zins, 'tilgungneu': A - zins, 'geschafft': sum(z[2] for z in P)}
    for i_, v, weg in s['fragen']:
        for a, b in zip(v, soll[i_]) if isinstance(v, list) else [(v, soll[i_])]:
            gleich(f'{wo} {i_}', a, b, 1e-8)
        wege(f'{wo} {i_}', weg)
    for t_ in s['rechnung']:
        wege(wo + ' Bericht', t_)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
