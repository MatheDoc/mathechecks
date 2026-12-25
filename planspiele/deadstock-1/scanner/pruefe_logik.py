"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig mit Brüchen nach: Alle Paare werden einzeln nach Quelle, Echtheit und Alarm ausgezählt.
Dazu die Gleichungen in den Rechenwegen. python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def b(x): return B(str(round(x, 6)))
def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def zaehle(n, f, s, a):
    """Anzahlen {(gefälscht, Alarm): n}"""
    return {(True, True): n * f * s, (True, False): n * f * (1 - s), (False, True): n * (1 - f) * a, (False, False): n * (1 - f) * (1 - a)}
def bedingt(Z, was, wenn): return sum(v for k, v in Z.items() if was(k) and wenn(k)) / sum(v for k, v in Z.items() if wenn(k))

def tex(t):
    """TeX-Term zu Python-Ausdruck"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t).replace('^', '**').replace(' ', '')
    return t if re.fullmatch(r'[0-9.+\-*/()]+', t) else None

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['quelle']}/{s['scanner']}/{nr}"
        V, N, f, e, a, M = (b(s[k]) for k in ('V', 'N', 'f', 's', 'a', 'M'))
        Z = zaehle(N, f, e, a)
        falsch, echt, piep, still = (lambda k: k[0]), (lambda k: not k[0]), (lambda k: k[1]), (lambda k: not k[1])
        Q = [zaehle(M * b(x), b(y), b(t), a) for x, y, t in s['Q']]
        durch = [q[True, False] for q in Q]
        X, schaden = sum(durch), b(s['schaden'])
        gleich(wo + ' X', s['X'], X)
        gleich(wo + ' Grenze', s['grenze'], bedingt(Z, echt, piep) * V)
        gleich(wo + ' Forderung', s['soll'], durch[2] / X * schaden)
        fH = b(s['Q'][1][1])
        zwei = {True: fH * e * e, False: (1 - fH) * a * a}
        soll = {'echt': 100 * bedingt(Z, piep, echt), 'falsch': 100 * bedingt(Z, still, falsch), 'tisch': Z[True, True] + Z[False, True], 'karton': Z[True, False] + Z[False, False],
                'haftung': Z[True, False], 'umsatz': (Z[False, True] + Z[False, False]) * V, 'schild': 100 * bedingt(Z, echt, still), 'einzeln': schaden / X, 'ricopaare': sum(Q[2].values()),
                'zweimal': 100 * zwei[True] / sum(zwei.values()), 'hafenfalsch': Q[1][True, True] + Q[1][True, False], 'ricofalsch': Q[2][True, True] + Q[2][True, False], 'fehlalarm': 100 * bedingt(Q[s['H']], echt, piep)}
        for k, wer, v, weg in s['fragen']:
            soll['durch'] = durch[{'nord': 0, 'hafen': 1}.get(wer, 2)]
            gleich(f'{wo} {k}', v, soll[k])
            # jede Gleichung im Rechenweg: links und rechts von = und ≈
            for formel in re.findall(r'\$([^$]+)\$', weg):
                teile = re.split(r'(=|\\approx)', formel)
                for i in range(1, len(teile), 2):
                    l, r = tex(teile[i - 1]), tex(teile[i + 1])
                    if l and r:
                        gleich(f'{wo} {k} Weg {formel}', eval(l), eval(r), 1e-6 if teile[i] == '=' else 6e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
