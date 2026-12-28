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

def rest(g, r, jahre, p, vor):
    """Guthaben g, jedes Jahr wird r entnommen, vor: am Jahresanfang, sonst am Jahresende"""
    k, r, z = D(repr(g)), D(repr(r)), 1 + D(str(p)) / 100
    for _ in range(jahre):
        k = (k - r) * z if vor else k * z - r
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
    wo = f"{s['key']}/{s['rente']}/{s['werbung']}/{s['bestes']}/{nr}"
    K, W, p, N, M, d, b, a, c1, e, c2 = (s[v] for v in ['K', 'W', 'p', 'N', 'M', 'd', 'b', 'a', 'c1', 'e', 'c2'])
    vor, vorw, i = s['rente'] == 'neujahr', s['werbung'] == 'neujahr', p / 100
    q = 1 + i
    # jede Zahlung einzeln auf heute bezogen
    heute = lambda r, n, v: sum(D(repr(r)) / D(repr(q)) ** (j - 1 if v else j) for j in range(1, n + 1))
    gleich(wo + ' Rente', heute(s['r1'], N, vor), K)
    # Angebote: Pause, dann jährlich; zwei einzelne Zahlungen, jede Jahr für Jahr verzinst
    WB, WC = sparplan(b, M - d, p, vorw), konto(c1, (M - a, p)) + konto(c2, (M - e, p))
    gleich(wo + ' jährlich', s['WB'], WB)
    gleich(wo + ' einzeln', s['WC'], WC)
    gleich(wo + ' hält mit', sparplan(s['rn'], M, p, vorw), max(WB, WC))
    # Konto Jahr für Jahr: am Ende leer
    gleich(wo + ' Konto Rente', K + rest(K, s['r1'], N, p, vor), K, 1e-6)
    # Laufzeit: Endwert der Entnahmen gleich verzinstes Guthaben
    dauer = lambda g, r, v: suche(lambda n: r * (q ** n - 1) / i * (q if v else 1) - g * q ** n, 0, 200)
    t = dauer(K, W, vor)
    gleich(wo + ' Laufzeit', s['t'], t, 1e-8)
    eins = rest(K, W, 1, p, vor)
    # höchste Rente, bei der nach N Jahren nichts fehlt
    rente = suche(lambda v: -float(rest(K, v, N, p, vor)), 0, K)
    soll = {'monat': W / 12, 'nurzinsen': konto(K, (1, p)) - K, 'zinsen1': eins + W - K, 'stand1': eins, 'rente': rente, 'weniger': W - rente, 'anteil': 100 * rente / W, 'einzeln': WC, 'spaeter': WB, 'vorsprung': abs(WB - WC), 'davonzinsen': float(WB) - sum([b] * (M - d)) if WB > WC else float(WC) - c1 - c2}
    for i_, v, weg in s['fragen']:
        gleich(f'{wo} {i_}', v, soll[i_], 1e-8)
        wege(f'{wo} {i_}', weg)
    for t_ in s['rechnung']:
        wege(wo + ' Bericht', t_)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
