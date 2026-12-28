"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: Kredite laufen Jahr für Jahr mit Dezimalzahlen, Annuitäten und die Laufzeit werden durch Einschachteln gesucht.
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

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['zuerst']}/{nr}"
    K0, n, k, m, p, A, R, S, j, M = (s[v] for v in ['K0', 'n', 'k', 'm', 'p', 'A', 'R', 'S', 'j', 'M'])
    a, b = s['T']
    g = s['zuerst'] == 'gut'
    ann = lambda r, z: suche(lambda x: -float(rest(r, x, p, z)), 0, K0)
    gleich(wo + ' Annuität', A, ann(K0, n), fest=0.0051)
    gleich(wo + ' heute', R, rest(K0, A, p, k), fest=0.0051)
    gleich(wo + ' offen 1', a['offen'], R - S if g else R)
    gleich(wo + ' Zahlungen 1', a['n'], n - k if g else n - k - 1)
    gleich(wo + ' Entscheidung 1', a['soll'], ann(a['offen'], a['n']), fest=0.0051)
    spaeter = rest(a['offen'], a['soll'], p, j)
    gleich(wo + ' offen 2', b['offen'], float(spaeter) - (0 if g else S), fest=0.0051)
    gleich(wo + ' Zahlungen 2', b['n'], m - j - 1)
    gleich(wo + ' Entscheidung 2', b['soll'], ann(b['offen'], b['n']), fest=0.0051)
    gleich(wo + ' Ralle 1', a['rat'], A - S / m if g else R / (m - 1))
    gleich(wo + ' Ralle 2', b['rat'], b['offen'] / M if g else a['soll'] - S / M)
    schluss = rest(b['offen'], b['soll'], p, M - 1)
    gleich(wo + ' Schluss', s['schluss'], schluss, fest=0.0051)
    cent = lambda x: x.quantize(D('0.01'), ROUND_HALF_UP)
    zins = D(str(p)) / 100
    letzte = D(repr(s['schluss'])) + cent(D(repr(s['schluss'])) * zins)
    r1, z0 = R - S, R * p / 100
    gleich(wo + ' letzte Zahlung', s['letzte'], letzte, 1e-12)
    soll = {'nochzahlungen': M, 'heute': b['offen']}
    if g:
        N = suche(lambda x: (1 + p / 100) ** x - A / (A - r1 * p / 100), 0, 200)
        soll |= {'nachsonder': r1, 'gespart': z0 - r1 * p / 100, 'zinsen': r1 * p / 100, 'dauer': N, 'frueher': m - N, 'ohnesonder': sum([A] * m), 'pausenzins': b['offen'] * p / 100, 'ohnepause': rest(b['offen'], a['soll'], p, 1), 'ausfall': b['offen'] - float(rest(b['offen'], a['soll'], p, 1))}
    else:
        soll |= {'nachpause': m - 1, 'pausenzins': z0, 'endestand': rest(R, A, p, m - 1), 'ausfall': R - float(rest(R, A, p, 1)), 'mitalter': sum([A] * (m - 1)), 'gespart': S * p / 100, 'ohnesonder': sum([a['soll']] * M), 'zinsen': b['offen'] * p / 100}
    for i_, v, weg in s['fragen']:
        gleich(f'{wo} {i_}', v, soll[i_], 1e-7)
        wege(f'{wo} {i_}', weg)
    for t_ in s['rechnung']:
        wege(wo + ' Bericht', t_)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
