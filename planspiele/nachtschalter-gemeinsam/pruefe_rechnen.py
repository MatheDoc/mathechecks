"""Gemeinsames der Gegenrechnungen von Nachtschalter: Konten laufen Jahr für Jahr mit Dezimalzahlen, gesuchte Größen werden durch Einschachteln gefunden, nie über die Formeln des Spiels.
Dazu wird jede Gleichung in den Rechenwegen nachgerechnet. Aufruf je Kapitel: python pruefe_logik.py zahlen.json"""
import json, math, re, sys
from decimal import Decimal as D, getcontext

getcontext().prec = 40
sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-8, fest=0.0):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > max(tol * max(1, abs(float(soll))), fest):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def wahr(wo, b):
    global zahl
    zahl += 1
    if not b:
        fehler.append(wo)

def konto(k, p, n, zahlung=0, neujahr=False):
    """Guthaben nach n Jahren; zahlung > 0 kommt jedes Jahr dazu, < 0 geht ab"""
    k, f, z = D(repr(k)), 1 + D(repr(p)) / 100, D(repr(zahlung))
    for _ in range(n):
        k = (k + z) * f if neujahr else k * f + z
    return float(k)

def suche(f, lo, hi):
    """Nullstelle der wachsenden Funktion f"""
    for _ in range(100):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if f(m) < 0 else (lo, m)
    return lo

def heute(p, n, zahlung, neujahr=False):
    """Was n Zahlungen heute wert sind: jede einzeln zurückgerechnet"""
    return sum(zahlung / (1 + p / 100) ** (j if neujahr else j + 1) for j in range(n))

def zeit(p, ziel, start=1.0):
    """Jahre, bis aus start das Ziel wird"""
    return suche(lambda t: start * math.exp(t * math.log1p(p / 100)) - ziel, 0, 5000)

def reicht(k, p, z, neujahr=False):
    """Jahre, die k für die Zahlung z reicht, auch gebrochen: q^n so, dass der Barwert stimmt"""
    q = 1 + p / 100
    return suche(lambda n: z * (q if neujahr else 1) * (1 - q ** -n) / (q - 1) - k, 0, 2000)

def tex(t):
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace('\\left', '').replace('\\right', '').replace(' ', '').replace(':', '/')
    t = re.sub(r'\^\{(\d+)\}', r'**\1', t)
    t = re.sub(r'\\sqrt\[(\d+)\]\{\\d?frac\{([^{}]*)\}\{([^{}]*)\}\}', r'((\2)/(\3))**(1/\1)', t)
    t = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
    t = re.sub(r'\\log_\{([^{}]*)\}\((.*)\)$', r'math.log(\2,\1)', t)
    return t if re.fullmatch(r'[0-9.+\-*/(),]+', t.replace('math.log', '')) else None

def wege(wo, text):
    for formel in re.findall(r'\$([^$]+)\$', text):
        teile = re.split(r'(=|\\approx)', formel)
        for i in range(1, len(teile), 2):
            l, r = tex(teile[i - 1]), tex(teile[i + 1])
            if l and r:
                stellen = len(r.split('.')[1]) if re.fullmatch(r'-?\d+\.\d+', r) else 0
                w = eval(r)
                # links stehen auf Cent gerundete Zwischenwerte, der Fehler wächst mit
                gleich(f'{wo} {formel}', eval(l), w, 1e-9, 1e-7 if teile[i] == '=' else max(0.51 * 10 ** -stellen, 0.03 if stellen == 2 and abs(w) > 200 else 0, 4e-6 * abs(w), 0.012 if 'log' in l else 0))

def alle():
    for s in json.load(open(sys.argv[1], encoding='utf-8')):
        for i_, _, weg in s['fragen']:
            wege(f"{s['wo']} {i_}", weg)
        for t in s['rechnung']:
            wege(s['wo'] + ' Bericht', t)
        yield s, s['wo'], {i_: v for i_, v, _ in s['fragen']}

def vergleiche(wo, fragen, soll, tol=1e-7, fest=0.006):
    """soll: je Frage der nachgerechnete Wert. Fragen ohne Gegenrechnung sind ein Fehler"""
    for i_, v in fragen.items():
        if i_ not in soll:
            fehler.append(f'{wo}: keine Gegenrechnung für {i_}')
        elif isinstance(v, list):
            wahr(f'{wo} {i_}: Spiel {v}, nachgerechnet {soll[i_]}', sorted(v) == sorted(soll[i_]))
        else:
            gleich(f'{wo} {i_}', v, soll[i_], tol, fest)

def schluss():
    print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
    print(*fehler[:12], sep='\n')
    sys.exit(bool(fehler))
