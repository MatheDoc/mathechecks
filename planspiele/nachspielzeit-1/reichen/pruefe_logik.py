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

def plan(g, r, jahre, p, vor):
    """Guthaben g, jedes Jahr kommt r dazu (negativ: Entnahme), vor: am Jahresanfang, sonst am Jahresende"""
    k, r, z = D(repr(g)), D(repr(r)), 1 + D(str(p)) / 100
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
    wo = f"{s['key']}/{s['entnahme']}/{s['zahltag']}/{nr}"
    K, R, p, N, Z, G, M, A, Z2 = (s[v] for v in ['K', 'R', 'p', 'N', 'Z', 'G', 'M', 'A', 'Z2'])
    vor, vor2, i = s['zahltag'] == 'neujahr', s['vor2'], p / 100
    q = 1 + i
    E, E2 = plan(K, -R, N, p, vor), plan(G, A, M, p, vor2)
    gleich(wo + ' Rest', s['E'], E)
    gleich(wo + ' Guthaben', s['E2'], E2)
    gleich(wo + ' Kontostand beim Wechsel', G, plan(K, -R, s['k'], p, vor), fest=0.50001)
    # Kontostand als Funktion der Zeit, Laufzeit durch Einschachteln
    stand = lambda n: K * q ** n - R * (q if vor else 1) * (q ** n - 1) / i
    z = 1 if Z > K else -1
    t = suche(lambda n: z * (stand(n) - Z), 0, 60)
    gleich(wo + ' Laufzeit', s['t'], t, 1e-8)
    eins, neu = plan(K, -R, 1, p, vor), plan(G, A, 1, p, vor2)
    art = s['fragen'][5][0]
    soll = {'anteil': 100 * R / K, 'nurzinsen': konto(K, (1, p)) - K, 'stand1': eins, 'aenderung': abs(eins - K), 'laufzeit': t, 'alter': 34 + t, 'davor': N - t, 'wechsel': R + A, 'einzahlungen': M * A,
            'zahlung': suche(lambda v: float(plan(G, v, M, p, vor2)) - Z2, 0, Z2) if art == 'zahlung' else 0, 'startkapital': suche(lambda v: float(plan(v, A, M, p, vor2)) - Z2, 0, Z2) if art == 'startkapital' else 0,
            'neuesjahr': neu, 'nurheute': konto(G, (M, p)), 'fehltnoch': Z2 - G}
    for i_, v, weg in s['fragen']:
        gleich(f'{wo} {i_}', v, soll[i_], 1e-8)
        wege(f'{wo} {i_}', weg)
    for t_ in s['rechnung']:
        wege(wo + ' Bericht', t_)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
