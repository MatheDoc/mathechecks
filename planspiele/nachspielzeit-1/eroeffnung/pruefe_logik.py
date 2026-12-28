"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: Kredite laufen Jahr für Jahr mit Dezimalzahlen, Kredit, Zahlung und Laufzeit werden durch Einschachteln gesucht.
Dazu jede Gleichung in den Rechenwegen. python pruefe_logik.py zahlen.json"""
import json, math, re, sys
from decimal import Decimal as D, ROUND_HALF_UP, getcontext

getcontext().prec = 30
sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-9, fest=0.0):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > max(tol * max(1, abs(float(soll))), fest):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def rest(k, a, p, n):
    """Restschuld nach n Jahren, am Jahresende kommen Zinsen dazu und die Zahlung geht ab"""
    k, a, f = D(str(k)), D(str(a)), 1 + D(str(p)) / 100
    for _ in range(n):
        k = k * f - a
    return k

def laufzeit(k, a, p):
    """Tilgung wächst jedes Jahr um den Zinsfaktor, bis sie im Jahr nach dem letzten die Zahlung erreicht; dazwischen gleichmäßig in Prozent"""
    t, f, j = a - k * p / 100, 1 + p / 100, 0
    while t * f <= a:
        t, j = t * f, j + 1
    lo, hi = 0.0, 1.0
    for _ in range(80):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if t * f ** m < a else (lo, m)
    return j + lo

cent = lambda x: x.quantize(D('0.01'), ROUND_HALF_UP)

def plan(g, p, a):
    """drei Zeilen, jede Zelle auf Cent gerundet, die letzte tilgt den Rest"""
    r, a, zeilen = D(str(g)), D(str(a)), []
    for j in range(3):
        z = cent(r * D(str(p)) / 100)
        zahlung = a if j < 2 else r + z
        zeilen.append([r, z, zahlung - z, zahlung, r - (zahlung - z)])
        r = zeilen[-1][4]
    return zeilen

def tex(t):
    """TeX-Term zu Python-Ausdruck, sonst None"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\u00a0', '').replace('\\cdot', '*').replace(' ', '')
    t = re.sub(r'\^\{?(\d+)\}?', r'**\1', t)
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
    t = re.sub(r'\\log_\{([^{}]*)\}\((.*)\)$', r'math.log(\2,\1)', t)
    return t if re.fullmatch(r'[0-9.+\-*/(),]+', t.replace('math.log', '')) else None

geprueft = 0
def wege(wo, text):
    global geprueft
    for formel in re.findall(r'\$([^$]+)\$', text):
        teile = re.split(r'(=|\\approx)', formel)
        for i in range(1, len(teile), 2):
            l, r = tex(teile[i - 1]), tex(teile[i + 1])
            if l and r:
                geprueft += 1
                stellen = len(r.split('.')[1]) if re.fullmatch(r'-?\d+\.\d+', r) else 0
                gleich(f'{wo} {formel}', eval(l), eval(r), 1e-9, 0.0051 if teile[i] != '=' and stellen <= 2 else 1e-7)

for nr, s in enumerate(json.load(open(sys.argv[1], encoding='utf-8'))):
    wo = f"{s['key']}/{s['kredit']}/{nr}"
    A, n, p, B, n2, aw, n3, x = (s[k] for k in ['A', 'n', 'p', 'B', 'n2', 'aw', 'n3', 'x'])
    # 1 Cent mehr Kredit bleibt offen, 1 Cent weniger ist vorher getilgt; ebenso bei der Zahlung
    gleich(wo + ' höchster Kredit', 1, rest(s['K0'] + .01, A, p, n) > 0 > rest(s['K0'] - .01, A, p, n))
    gleich(wo + ' Zahlung', 1, rest(B, s['soll'] - .01, p, n2) > 0 > rest(B, s['soll'] + .01, p, n2))
    gleich(wo + ' Ralle', s['bauch1'], n * A)
    gleich(wo + ' Ralle 2', s['bauch2'], B / n2 + B * p / 100)
    Z = plan(s['G'], s['pm'], s['Am'])
    for i in range(3):
        for j in range(5):
            gleich(f'{wo} Plan {i}{j}', s['plan'][i][j], Z[i][j])
    zi = B * p / 100
    soll = {'kosten': s['P'] + s['U'], 'fehlt': s['P'] + s['U'] - s['E'], 'zinsen': Z[0][1], 'tilgung': Z[0][2], 'zeile': [Z[1][1], Z[1][2], Z[1][4]], 'schluss': Z[2][3], 'zinssumme': sum(z[1] for z in Z),
            'zinsen1': zi, 'tilgung1': aw - zi, 'dauer': laufzeit(B, aw, p), 'gesamt': sum([x] * n3) - B, 'rate': x, 'monat': aw / 12}
    for k, v, weg in s['fragen']:
        for a, b in zip(v, soll[k]) if isinstance(v, list) else [(v, soll[k])]:
            gleich(f'{wo} {k}', a, b)
        wege(f'{wo} {k}', weg)
    for t in s['rechnung']:
        vor = geprueft
        wege(wo + ' Bericht', t)
        gleich(wo + ' Bericht ohne Gleichung', geprueft > vor, 1)
print(zahl, 'Werte nachgerechnet,', geprueft, 'davon Gleichungen,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
