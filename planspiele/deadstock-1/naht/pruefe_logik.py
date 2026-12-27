"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig mit Brüchen nach: Jede Lieferung wird als Liste von Gruppen (gefälscht, Merkmal) mit Anzahlen angelegt
und ausgezählt, beide Entscheidungen werden durchprobiert. Dazu die Gleichungen in Rechenwegen und Berichten. python pruefe_logik.py zahlen.json [weitere.json ...]"""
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

def lieferung(n, f, bei_f, bei_echt):
    """Anzahlen {(gefälscht, Merkmal): n}"""
    Z = {(True, True): n * f * bei_f, (True, False): n * f * (1 - bei_f), (False, True): n * (1 - f) * bei_echt, (False, False): n * (1 - f) * (1 - bei_echt)}
    for k, v in Z.items():
        if v.denominator != 1 or v < 0:
            fehler.append(f'keine ganzen Paare: {n} {f} {k} {v}')
    return Z
def summe(Z, wenn): return sum(v for k, v in Z.items() if wenn(*k))
def bedingt(Z, was, wenn): return summe(Z, lambda x, y: was(x, y) and wenn(x, y)) / summe(Z, wenn)
falsch, echt, mit, ohne = (lambda x, y: x), (lambda x, y: not x), (lambda x, y: y), (lambda x, y: not y)

def tex(t):
    """TeX-Term zu Python-Ausdruck"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t).replace('^', '**').replace(' ', '')
    return t if re.fullmatch(r'[0-9.+\-*/()]+', t) else None
def gleichungen(wo, text):
    """jede Gleichung: links und rechts von = und ≈"""
    n = 0
    for formel in re.findall(r'\$([^$]+)\$', text):
        teile = re.split(r'(=|\\approx)', formel)
        for i in range(1, len(teile), 2):
            l, r = tex(teile[i - 1]), tex(teile[i + 1])
            if l and r:
                n += 1
                gleich(f'{wo} {formel}', eval(l), eval(r), 1e-6 if teile[i] == '=' else 6e-5)
    if not n:
        fehler.append(f'{wo}: keine Gleichung erkannt')

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['liste']}/{s['groesse']}/{nr}"
        N, c, S, f, k, q, M, u, e, se = (b(s[x]) for x in ('N', 'c', 'S', 'f', 'k', 'q', 'M', 'u', 'e', 'se'))
        naht = lieferung(N, f, q, (k - f * q) / (1 - f))       # aus P(K) = f·q + (1 - f)·x
        gross = lieferung(M, f, (u - (1 - f) * e) / f, e)
        senkel = lieferung(M, f, se, se)                       # unabhängig
        gleich(wo + ' Anteil krumm', summe(naht, mit) / N, k)
        gleich(wo + ' Anteil Übergröße', summe(gross, mit) / M, u)
        if (s['liste'] == 'wertlos') != (bedingt(naht, falsch, mit) == bedingt(naht, falsch, ohne)) or (s['groesse'] == 'gleich') != (bedingt(gross, mit, falsch) == bedingt(gross, mit, echt)):
            fehler.append(wo + ': Fall und Zahlen passen nicht zusammen')
        # Entscheidung 1: alle drei Wege, die Lieferung zu behandeln
        alle, nichts = N * c, summe(naht, falsch) * S
        mit_liste = summe(naht, mit) * c + naht[True, False] * S
        gleich(wo + ' mit Liste', s['mit'], mit_liste)
        gleich(wo + ' Höchstpreis', s['wert'], max(0, min(alle, nichts) - mit_liste))
        gleich(wo + ' Anrufer', s['vorschlag'], summe(naht, ohne) * c)
        # Entscheidung 2: beste Bestellung durchprobieren (zu viele plus zu wenige)
        gleich(wo + ' Ersatz', s['soll'], min(range(int(M * f) + 1), key=lambda n: abs(n - gross[True, True])))
        gleich(wo + ' Großhändler', s['rat'], summe(gross, falsch) * summe(gross, mit) / M)
        soll = {'alle': alle, 'nichts': nichts, 'drauf': naht[True, True], 'echtdrauf': naht[False, True], 'sammlerin': 100 * bedingt(naht, mit, echt), 'blind': summe(naht, mit) * summe(naht, falsch) / N,
                'warten': summe(gross, falsch), 'regal': summe(gross, ohne), 'senkel': 100 * summe(senkel, mit) / M, 'sofort': senkel[False, False], 'beilegen': senkel[False, True], 'sohle': 100 * bedingt(naht, falsch, mit)}
        for name, v, weg in s['fragen']:
            gleich(f'{wo} {name}', v, soll[name])
            gleichungen(f'{wo} {name} Weg', weg)
        for i, r in enumerate(s['rechnung']):
            gleichungen(f'{wo} Bericht {i + 1}', r)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
