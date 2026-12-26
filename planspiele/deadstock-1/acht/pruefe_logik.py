"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig mit Brüchen nach, Entscheidung 2 zusätzlich durch Hochzählen Paar für Paar.
Dazu die Gleichungen in den Rechenwegen und Berichten. python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, math, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl, formeln = [], 0, 0

def b(x): return B(str(x))
def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')
def wahr(wo, bedingung):
    global zahl
    zahl += 1
    if not bedingung:
        fehler.append(wo)

def tex(t):
    """TeX-Term zu Python-Ausdruck"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t).replace(' ', '')
    return t if re.fullmatch(r'[0-9.+\-*/()]+', t) else None

def pruefe_formeln(wo, text):
    """jede Gleichung: links und rechts von = und ≈; gerundet wird auf so viele Stellen, wie rechts stehen"""
    global formeln
    for formel in re.findall(r'\$([^$]+)\$', text):
        teile = re.split(r'(=|\\approx)', formel)
        for i in range(1, len(teile), 2):
            l, r = tex(teile[i - 1]), tex(teile[i + 1])
            if l and r:
                formeln += 1
                stellen = len(r.split('.')[1]) if re.fullmatch(r'\d+\.\d+', r) else 0
                wahr(f'{wo} {formel}', abs(eval(l) - eval(r)) <= (1e-9 if teile[i] == '=' else .5 * 10 ** -stellen + 1e-9))

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['zettel']}/{s['siegel']}/{nr}"
        V, g = s['V'], B(s['G'], 100)
        listen = [s['mai'], s['juni'], s['samstag']]
        n, e = sum(x for x, _ in listen), sum(y for _, y in listen)
        p, gut = B(e, n), s['zettel'] == 'gut'
        (nJ, eJ), (nM, eM), (v, r) = s['juni'], s['mai'], (s['v'], s['r'])
        S, R = sum(v), sum(r)
        # Entscheidung 1: Einkauf gleich Erlös
        gleich(wo + ' Grenze', s['grenze'], p * V)
        gleich(wo + ' Paare', s['N'], 2 * n)
        # Entscheidung 2: Paar für Paar
        k = 0
        while B(R, S + k) > g:
            k += 1
        gleich(wo + ' Siegel', s['soll'], k)
        wahr(wo + ' Lage', (k == 0) == (s['siegel'] == 'sicher') and (s['siegel'] != 'glatt' or B(R, S + k) == g) and (s['siegel'] != 'krumm' or B(R, S + k) < g))
        # Bedingungen der Ziehung
        wahr(wo + ' Mai', B(100 * eM, nM).denominator == 1 and eM >= 3 and nM - eM >= 3 and abs(nM - nJ) >= 5 and 70 <= n <= 160 and 20 <= nJ <= 130)
        wahr(wo + ' Anteil', B(56, 100) < p <= B(75, 100) if gut else B(35, 100) <= p < B(45, 100))
        wahr(wo + ' Listen passen nicht zusammen', all(abs(y / x - p) <= 1.6 * math.sqrt(p * (1 - p) / x) + 1e-9 for x, y in (s['mai'], s['juni'])))
        fehlpreise = [B(eM, nM) * V, B(eJ, nJ) * V, sum(B(y, x) for x, y in listen) / 3 * V, B(V, 2), s['rat'], V if gut else 0]
        wahr(wo + ' Fehler 1 in der Wertung', all(abs(x - p * V) > B(1, 10) * p * V for x in fehlpreise))
        wahr(wo + ' Monate', all(B(100 * r[i], v[i]) <= 6 for i in (0, 1)) and B(v[2], r[2]) in (4, 5, 10) and r[2] >= 2 and sum(B(r[i], v[i]) for i in range(3)) / 3 > B(12, 10) * g)
        if k:
            fehlzahlen = [S + k, math.ceil(R - g * S), max(0, math.ceil(r[2] / g) - v[2]), 0]
            wahr(wo + ' Fehler 2 in der Wertung', 15 <= k <= 60 and all(x < k - 1 or x > B(11, 10) * k for x in fehlzahlen))
        else:
            wahr(wo + ' Abstand zur Grenze', B(8, 10) * g <= B(R, S) <= B(97, 100) * g)
        # Fragen
        zusatz = s['k']
        soll = {'geprueft': nJ, 'umsatz': eJ * V, 'echt': B(100 * eJ, nJ), 'falsch': 100 - B(100 * eJ, nJ), 'kaffee': next(x for x in range(eM, 1000) if B(eM, x) == B(eM, nM)) - eM,
                'zettel': B(100 * (8 if gut else zusatz), 8 + zusatz), 'kosten': R * V, 'zufrieden': v[0] - r[0] + v[1] - r[1], 'gewicht': next(x for x in range(1, 1001) if B(100, x) <= b(s['pp'])),
                'hochrechnung': S * B(r[2], v[2]), 'ricosiegel': max(x for x in range(s['ricoN']) if B(x, s['ricoN']) <= g)}
        for kennung, wer, wert, weg in s['fragen']:
            gleich(f'{wo} {kennung}', wert, soll[kennung])
            pruefe_formeln(f'{wo} {kennung} Weg', weg)
        for i, text in enumerate(s['rechnung']):
            pruefe_formeln(f'{wo} Bericht {i + 1}', text)
print(zahl, 'Werte nachgerechnet, davon', formeln, 'Gleichungen,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
