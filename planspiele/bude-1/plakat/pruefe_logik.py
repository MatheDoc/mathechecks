"""Rechnet die Partien aus pruefe_logik.js unabhängig nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B
from itertools import product

sys.stdout.reconfigure(encoding='utf-8')
b = lambda x: B(str(round(x, 9)))
schnitt = lambda L: sum(L) / B(len(L))

def term(x):
    """TeX aus Zahlen, Brüchen und Klammern als Python-Term mit Brüchen; sonst None"""
    x = x.replace('\\,', '').replace('{,}', '.').replace('\\left', '').replace('\\right', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    x = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', x)
    return re.sub(r'\d+(\.\d+)?', lambda m: f"B('{m[0]}')", x) if re.fullmatch(r'[\d.+\-*/()]+', x) else None

fehler, gleichungen = [], 0
def pruefe(name, ist, richtig, tol=1e-6):
    if richtig is None or abs(float(ist) - float(richtig)) > tol:
        fehler.append((name, ist, richtig))

daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    e, a, gross, q = (b(s[k]) for k in ('e', 'a', 'b', 'q'))
    N, g, n1, n2 = s['N'], s['g'], s['n1'], s['n2']
    rad = lambda x, y: [a] * x + [gross] * y + [B(0)] * (N - x - y)      # jedes Feld mit seiner Auszahlung
    zahl = lambda N, g: [1] * g + [0] * (N - g)
    paare = [u + v for u, v in product(zahl(N, g), zahl(s['N2'], s['g2']))]   # alle Feldpaare des Doppeldrehs: Zahl der Treffer
    krause = [u + v for u, v in product(zahl(s['Nk'], s['gk']), repeat=2)]
    W = lambda L, k: B(L.count(k), len(L))
    # Entscheidung 1: alle Aufteilungen mit der versprochenen Zahl Gewinnfelder, die genug zurückzahlen; davon die billigste
    geht = [(schnitt(rad(x, g - x)), x) for x in range(g + 1) if schnitt(rad(x, g - x)) >= q * e]
    pruefe('Entscheidung 1', s['x'], min(geht)[1])
    pruefe('Rückzahlung genau', min(geht)[0], q * e)
    pruefe('Summe', s['x'] + s['y'], g)
    # Entscheidung 2: kleinster Preis in Schritten von 0,50 €, dazu derselbe mit nur einem Pfad
    preis = lambda eins: next(B(j, 2) for j in range(1, 2000) if a * eins + B(j, 2) * W(paare, 2) >= q * e)
    pruefe('Entscheidung 2', s['a2'], preis(W(paare, 1)))
    pruefe('nur ein Pfad', s['pfad'], preis(B(g, N) * B(s['N2'] - s['g2'], s['N2'])))
    soll = {
        'gewinnfelder': g, 'nieten': N - g, 'zurueck': n1 * q * e, 'bleibt': n1 * e - n1 * q * e, 'einpreis': q * e * N / g,
        'probe': 100 * schnitt(rad(s['x0'], s['y0'])) / e, 'kbeide': 100 * W(krause, 2), 'kkeiner': 100 * W(krause, 0),
        'keiner': 100 * W(paare, 0), 'beide': 100 * W(paare, 2), 'eins': 100 * W(paare, 1), 'vorrat': n2 * W(paare, 1),
        'kquote': 100 * b(s['X']) * W(krause, 2) / e, 'kpreis': q * e / W(krause, 2),
    }
    for fid, ist, _, weg in s['fragen']:
        pruefe(fid, ist, soll[fid])
    for name, weg in [(f[0], f[3]) for f in s['fragen']] + [('Bericht', r) for r in s['rechnung']]:
        for gl in re.findall(r'\$([^$]+)\$', weg):
            werte = [eval(t) for t in map(term, re.split(r'=|\\approx', gl)) if t]
            for w in werte[1:]:
                gleichungen += 1
                pruefe(name + ' Rechenweg ' + gl, werte[0], w, 0.0051 if 'approx' in gl else 1e-6)
for f in fehler[:25]:
    print('FEHLER', *f)
print(len(daten), 'Partien nachgerechnet, dazu', gleichungen, 'Gleichungen in den Rechenwegen,', len(fehler), 'Fehler')
sys.exit(bool(fehler))
