"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig mit Brüchen nach. Gerechnet wird nur mit den Angaben, die links im Spiel stehen:
Die Kartenquote kommt aus den Rücksendungen vom letzten Monat, der höchste Anteil auf Rechnung wird durchprobiert. Dazu alle Gleichungen in Rechenwegen und Berichten.
python pruefe_logik.py zahlen.json [weitere.json ...]; je Sneaker ein Aufruf, dann laufen alle drei gleichzeitig"""
import json, math, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0
PORTO = 6

def b(x): return B(str(round(x, 9)))
def runde(x): return math.floor(x + B(1, 2))
def gleich(wo, ist, soll, tol=1e-7):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def monat(n, anteile, quoten):
    """Bestellungen und Rücksendungen je Zahlungsart: Rechnung, Karte, Vorkasse"""
    n_je = [n * x for x in anteile]
    return n_je, [x * y for x, y in zip(n_je, quoten)]

def tex(t):
    """TeX-Term zu exaktem Python-Ausdruck, None bei Termen mit x"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    return re.sub(r'\d+(\.\d+)?', lambda m: f"B('{m[0]}')", t) if re.fullmatch(r'[0-9.+\-*/()]+', t) else None

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['aktion']}/{s['gruppen']}/{s['deckel']}/{nr}"
        V, N, M, O = (s[k] for k in 'VNMO')
        p, q, v, v2, r, w, a, c, D = (B(s[k], 100) for k in ('p', 'q', 'v', 'v2', 'r', 'w', 'a', 'b', 'D'))
        # Kartenquote nur aus dem, was links steht
        karten = N * (1 - p - v)
        k = (s['alt'] - N * p * r - N * v * w) / karten
        gleich(wo + ' Kartenquote', s['k'], 100 * k)
        quoten = (r, k, w)
        n_alt, z_alt = monat(N, (p, 1 - p - v, v), quoten)
        n_neu, z_neu = monat(M, (q, 1 - q - v2, v2), quoten)
        S = sum(z_neu)
        gleich(wo + ' Entscheidung 1', s['S'], S)
        gleich(wo + ' Rat', s['rat'], B(s['alt'], N) * M)
        # Entscheidung 2: größter Anteil in Zehntelprozent, bei dem der Deckel hält
        je, sockel = (r - k) / 1000, (1 - v2) * k + v2 * w   # Quote = sockel + x * je
        nenner = math.lcm(je.denominator, sockel.denominator, D.denominator)
        je_ganz, platz = int(je * nenner), int((D - sockel) * nenner)
        hoechst = max(x for x in range(0, 1001 - int(1000 * v2)) if x * je_ganz <= platz)
        gleich(wo + ' Entscheidung 2', s['soll'], B(hoechst, 10))
        gleich(wo + ' ohne Eingriff', s['ohne'], O * S / M)
        if (hoechst < 1000 * q) != (s['deckel'] == 'verletzt'):
            fehler.append(wo + ' Fall passt nicht')
        for x, zur in s['laeufe']:
            gleich(f'{wo} Monat mit {x} %', zur, runde(sum(monat(O, (b(x) / 100, 1 - b(x) / 100 - v2, v2), quoten)[1])))
        soll = {'rechnungen': n_neu[0], 'ohnerechnung': n_neu[1] + n_neu[2], 'aufrechnung': z_alt[0], 'kartenquote': 100 * k, 'erstattet': sum(z_alt) * V, 'behalten': N - sum(z_alt),
                'erlaubt': O * D, 'getragen': z_neu[0] * a + z_neu[1] * c, 'porto': S * PORTO, 'geblieben': M - S, 'genau': 100 * (r * (1 - k) + (1 - r) * k), 'mindestens': 100 * (1 - (1 - r) * (1 - k)), 'spart': 100 * r - 100 * k, 'dazu': 100 * r - 100 * k}
        for name, wert, _ in s['fragen']:
            gleich(f'{wo} {name}', wert, soll[name])
        # jede Gleichung: links und rechts von =
        for name, text in [(n, t) for n, _, t in s['fragen']] + [('Bericht', t) for t in s['rechnung']]:
            for formel in re.findall(r'\$([^$]+)\$', text):
                teile = [tex(t) for t in formel.split('=')]
                for l, t in zip(teile, teile[1:]):
                    if l and t:
                        gleich(f'{wo} {name} Weg {formel}', eval(l), eval(t), 1e-9)
        # die Gleichung mit x: Lösung einsetzen
        links, rechts = re.search(r'Gleichung: \$([^$]+)\$', s['rechnung'][1])[1].split('=')
        term = links.replace('{,}', '.').replace('\\cdot', '*').replace(' ', '')
        term = re.sub(r'\d+(\.\d+)?', lambda m: f"B('{m[0]}')", re.sub(r'(?<=\d)x', '*X', term).replace('x', 'X'))
        gleich(wo + ' Gleichung', eval(term, {'B': B, 'X': b(s['soll']) / 100}), eval(tex(rechts)))
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
