"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig mit Brüchen nach. Gerechnet wird nur mit den Angaben, die links im Spiel stehen:
Beschlagnahmungsquote, Angabe der Spedition oder des Lagers, Belegzahlen des Angebots. Dazu alle Gleichungen in Rechenwegen und Berichten.
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, math, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def b(x): return B(str(round(x, 9)))
def runde(x): return math.floor(x + B(1, 2))
def gleich(wo, ist, soll, tol=1e-7):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def baum(n, zoll, kaputt):
    """n Paare durch Zoll und Transport; kaputt ist der Anteil an den geladenen. Ergebnis (beschlagnahmt, beschädigt, heil)"""
    weg = n * zoll
    geladen = n - weg
    return weg, geladen * kaputt, geladen - geladen * kaputt

def tex(t):
    """TeX-Term zu exaktem Python-Ausdruck"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    return re.sub(r'\d+(\.\d+)?', lambda m: f"B('{m[0]}')", t) if re.fullmatch(r'[0-9.+\-*/()]+', t) else None

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['angabe']}/{s['angebot']}/{nr}"
        z, V, EK, bastler, N, T, n0, M, angabe, h, c, foto = (b(s[k]) for k in ('z', 'V', 'EK', 'B', 'N', 'T', 'n0', 'M', 'angabeWert', 'h', 'c', 'foto'))
        ast = angabe if s['angabe'] == 'ast' else angabe / (1 - z)
        q = B(s['treffer'], s['probe'])
        test, drop = baum(n0, z, ast), baum(M, z, ast)
        neu = baum(M, z, q) if s['angebot'] == 'transport' else baum(M, q, ast)
        # Entscheidungen
        gleich(wo + ' Vorbestellungen', T, baum(N, z, ast)[2])
        gleich(wo + ' Rico', s['rico'], runde(T * (1 + z + angabe)))
        gleich(wo + ' Aufpreis', s['soll'], (neu[2] - drop[2]) * V / M)
        for name, soll in (('alt', drop), ('neu', neu)):
            for k, v in zip(('zoll', 'kaputt', 'heil'), soll):
                gleich(f'{wo} {name} {k}', s[name][k], v)
        for x, weg, kaputt, heil in s['laeufe']:
            L = baum(B(x), z, ast)
            gleich(f'{wo} Lauf {x} beschlagnahmt', weg, runde(L[0]))
            gleich(f'{wo} Lauf {x} heil', heil, runde(L[2]))
            gleich(f'{wo} Lauf {x} beschädigt', kaputt, x - weg - heil)
            if abs(kaputt - L[1]) > 1:
                fehler.append(f'{wo} Lauf {x}: beschädigt {kaputt} statt rund {float(L[1])}')
        # Fragen
        soll = {'laden': n0 - test[0], 'pfadende': 100 * test[1] / n0, 'ast': 100 * test[1] / (test[1] + test[2]), 'konkurrenz': 100 * (1 - h / (1 - c)), 'verlust': test[0] * EK, 'bastler': test[1] * bastler,
                'quote': 100 * q, 'fotos': 100 * foto / drop[2], 'verloren': 100 * (drop[0] + drop[1]) / M, 'umsatz': (drop[0] + drop[1]) * V, 'schweiz': 100 * baum((M - drop[0]), z, ast)[2] / M}
        for k, v, _ in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k])
        # jede Gleichung: links und rechts von =
        for k, text in [(k, w) for k, _, w in s['fragen']] + [('Bericht', r) for r in s['rechnung']]:
            for formel in re.findall(r'\$([^$]+)\$', text):
                teile = [tex(t) for t in formel.split('=')]
                for l, r in zip(teile, teile[1:]):
                    if l and r:
                        gleich(f'{wo} {k} Weg {formel}', eval(l), eval(r), 1e-9)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
