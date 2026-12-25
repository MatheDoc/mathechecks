"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B
from math import ceil

sys.stdout.reconfigure(encoding='utf-8')
ROH = ['Erz', 'Eis', 'Silikat']
TEILE = [('Träger', 'Träger'), ('Zelle', 'Zellen'), ('Paneel', 'Paneele')]
MODULE, HECK, FREMD = ['Wohnmodul', 'Labormodul'], ['Frachtmodul', 'Funkmodul'], ['Kern', 'Ring']

def loese(A, C):
    """X mit A·X = C, exakt mit Brüchen (Gauß)"""
    n = len(A)
    M = [[B(x) for x in a] + [B(x) for x in c] for a, c in zip(A, C)]
    for j in range(n):
        p = next(i for i in range(j, n) if M[i][j])
        M[j], M[p] = M[p], M[j]
        M[j] = [x / M[j][j] for x in M[j]]
        M = [M[j] if i == j else [x - M[i][j] * y for x, y in zip(M[i], M[j])] for i in range(n)]
    return [r[n:] for r in M]

def dreh(M):
    return [list(r) for r in zip(*M)]

def z(text):
    return [int(x.replace('\u00a0', '')) for x in re.findall(r'\d+(?:\u00a0\d{3})*', text)]

def welche(namen, text):
    """Nummer des Namens, der im Text zuerst steht"""
    L = [(text.index(x), i) for i, x in enumerate(namen) if x in text]
    return min(L)[1]

def soll(s, ZE, RZ2, fid, f):
    RZ, RE, ZE2, RE2 = s['RZ'], s['RE'], s['ZE2'], s['RE2']
    n, zeile = z(f), lambda r, v: sum(a * b for a, b in zip(r, v))
    r = lambda: welche(ROH, f.split('Wie viel ')[1])
    j = lambda: welche(MODULE, f)
    k = lambda: welche(FREMD, f)
    t = lambda text: welche([x[0] for x in TEILE], text)
    return {
        'scan': lambda: [n[0] * RE[r()][j()]],
        'gewicht': lambda: [sum(x[j()] for x in RE)],
        'bauteil': lambda: [n[0] * RZ[r()][t(f)]],
        'vermutung': lambda: [zeile(RZ[r()], n)],
        'luke': lambda: [zeile(RZ[r()], n)],
        'inhalt': lambda: [x[j()] for x in ZE],
        'ausbeute': lambda: [n[0] * ZE[t(f.split('Wie viele ')[1])][j()]],
        'anzahl': lambda: [sum(x[j()] for x in ZE)],
        'nachbarn': lambda: [max(ceil(B(q) / x[j()]) for q, x in zip(n, ZE))],
        'beute': lambda: [zeile(x, n) for x in ZE],
        'fremd': lambda: [n[0] * ZE2[welche(['Kerne', 'Ringe'], f)][welche(HECK, f)]],
        'heck': lambda: [zeile(RE2[1], n)],
        'stoffe': lambda: [x[k()] for x in RZ2],
        'eis': lambda: RZ2[1],
        'vorrat': lambda: [s['vorrat'][k()] * RZ2[1][k()]],
        'eilig': lambda: [ceil(B(n[0]) / RZ2[1][k()])],
    }[fid]()

def tex(g):
    g = g.replace('\\,', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    return g if '=' in g and re.fullmatch(r'[\d+\-*/()=]+', g) else None

fehler = gleichungen = 0
daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    ZE = loese(s['RZ'], s['RE'])                              # RZ·ZE = RE
    RZ2 = dreh(loese(dreh(s['ZE2']), dreh(s['RE2'])))         # RZ·ZE = RE, transponiert gelöst
    paare = [(f[0], f[1], soll(s, ZE, RZ2, f[0], f[2])) for f in s['fragen']]
    fehlt = [max(0, a - b) for a, b in zip(s['bedarf'], s['depot'])]
    def module(j):
        return next((n for n in range(400) if all(n * x[j] >= f for x, f in zip(ZE, fehlt))), 999)
    a, b = module(0), module(1)
    paare.append(('Wrack', s['beute'], [a, 0] if a <= b else [0, b]))
    e, v = RZ2[1], s['vorrat']
    # für jede Zahl von Ringen die kleinste Zahl von Kernen, davon das Paar mit den wenigsten Teilen
    L = []
    for y in range(v[1] + 1):
        x = max(0, ceil((s['eisSoll'] - s['tank'] - y * e[1]) / e[0]))
        if x <= v[0]:
            L.append((x + y, x, y))
    paare.append(('Eis', s['eis'], list(min(L)[1:])))
    for f in s['fragen']:
        for g in re.findall(r'\$([^$]+)\$', f[3]):
            if tex(g):
                w = [eval(x) for x in tex(g).split('=')]
                paare.append((f[0] + ' Rechenweg ' + g, w[0], w[-1]))
                gleichungen += 1
            elif re.search(r'(ZE|RZ)=R.*pmatrix', g):
                M = [[int(x) for x in q.split('&')] for q in re.search(r'begin\{pmatrix\}(.*?)\\end', g)[1].split('\\\\')]
                paare.append((f[0] + ' Rechenweg Matrix', M, ZE if g.startswith('ZE') else RZ2))
                gleichungen += 1
    for name, ist, richtig in paare:
        if ist != richtig:
            fehler += 1
            print('FEHLER', name, ist, richtig) if fehler < 25 else None
print(len(daten), 'Partien nachgerechnet, dazu', gleichungen, 'Gleichungen in den Rechenwegen,', fehler, 'Fehler')
sys.exit(fehler > 0)
