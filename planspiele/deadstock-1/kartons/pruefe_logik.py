"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: zählt die Liste aus, füllt die Garage Paar für Paar und probiert beide Entscheidungen durch.
Dazu die Gleichungen in den Rechenwegen und Berichten. python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl, formeln = [], 0, 0

def gleich(wo, ist, soll):
    global zahl
    zahl += 1
    if ist != soll:
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {soll}')
def wahr(wo, bedingung):
    gleich(wo, bool(bedingung), True)

def tex(t):
    """TeX-Term zu einer exakten Zahl, None bei Ereignissen und Mengen"""
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\cdot', '*').replace(':', '/')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t).replace(' ', '')
    return eval(re.sub(r'\d+(\.\d+)?', lambda m: f"B('{m[0]}')", t)) if re.fullmatch(r'[0-9.+\-*/()]+', t) else None
def pruefe_formeln(wo, text):
    global formeln
    wahr(wo + ' ungerade Zahl von $', text.count('$') % 2 == 0)
    for formel in re.findall(r'\$([^$]+)\$', text):
        werte = [w for w in map(tex, formel.split('=')) if w is not None]
        for x, y in zip(werte, werte[1:]):
            formeln += 1
            gleich(f'{wo} {formel}', x, y)

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['auftrag']}/{s['annahme']}/{nr}"
        V, N = s['V'], s['N']
        # Mengen von Nummern
        alle = {p[0] for p in s['liste']}
        K, E, G = {p[0] for p in s['liste'] if p[2]}, {p[0] for p in s['liste'] if p[3]}, {p[0] for p in s['liste'] if p[1] >= 42}
        gleich(wo + ' Paare', len(alle), 25)
        wahr(wo + ' Größen', all(38 <= p[1] <= 45 for p in s['liste']))
        # Garage Paar für Paar: aus den drei Zetteln die vier Felder suchen
        F, S, h = (s[k] * N // 100 for k in 'FSh')
        beide = next(b for b in range(N + 1) if (F - b) + (S - b) + b + h == N)
        garage = [(1, 1)] * beide + [(1, 0)] * (F - beide) + [(0, 1)] * (S - beide) + [(0, 0)] * h
        gleich(wo + ' Garage', (len(garage), sum(f for f, _ in garage), sum(l for _, l in garage)), (N, F, S))
        # Entscheidung 1
        wunsch = {'und': G & K & E, 'oder': G & (K | E), 'weder': G - K - E}[s['auftrag']]
        def zusage(g):
            return sum(V if i < len(wunsch) else V - B(str(s['ersatz'])) for i in range(g))
        gleich(wo + ' Trainer', s['soll1'], len(wunsch))
        gleich(wo + ' Nummern', s['nummern'], sorted(wunsch))
        gleich(wo + ' beste Zusage', max(range(26), key=zusage), len(wunsch))
        gleich(wo + ' Ricos Rat', s['rat1'], {'und': len(K & E), 'oder': len(G & K) + len(G & E), 'weder': len(G - K) + len(G - E)}[s['auftrag']])
        fehl = {'und': [K & E, G & (K | E), G & K, G & E], 'oder': [K | E, K | (E & G), (G & K) | E, G & K & E, G & (K ^ E)], 'weder': [alle - K - E, G - (K & E), G - K, G - E, G & K & E]}[s['auftrag']]
        wahr(wo + ' Fehler 1 in der Wertung', all(abs(len(m) - len(wunsch)) >= 2 for m in fehl) and abs(s['rat1'] - len(wunsch)) >= 2 and s['rat1'] <= 25)
        # Entscheidung 2
        passt = sum(f + l == (1 if s['annahme'] == 'genau' else 2) for f, l in garage)
        def anmeldung(k):
            return min(k, passt) * (V - s['rest']) - k * s['platz']
        gleich(wo + ' Werkstatt', s['soll2'], passt)
        gleich(wo + ' beste Anmeldung', max(range(N + 1), key=anmeldung), passt)
        f, l = B(s['F'], 100), B(s['S'], 100)
        u = 1 - B(s['h'], 100)
        b = f + l - u
        fehl = [u, f + l - f * l, f + l - 2 * f * l, u - f * l, f + l, b, f - b, l - b, f, l, 1 - u, B(1, 2)] if s['annahme'] == 'genau' else [f * l, u, f + l, u - b, abs(f - l), f - b, l - b, f, l, 1 - u, B(1, 2)]
        wahr(wo + ' Fehler 2 in der Wertung', all(abs(N * x - passt) > max(1, B(11, 100) * passt) for x in fehl) and passt >= 8)
        wahr(wo + ' Mias Rat', abs(s['rat2'] - N * (f + l if s['annahme'] == 'genau' else f * l)) <= B(1, 2))
        for liste, rechne in zip(s['bleibt'], (zusage, anmeldung)):
            for k, geld in liste:
                gleich(f'{wo} bleibt bei {k}', B(str(geld)), rechne(k))
        # Fragen
        rf, rl, rb = s['rico']
        soll = {'karton': len(K), 'senkel': len(E), 'nurkarton': sorted(K - E), 'nursenkel': sorted(E - K), 'genau': 4 * len(K ^ E), 'fehlt': 4 * len(alle - (K & E)), 'ohnekarton': len(alle - K) * V, 'ohnesenkel': len(alle - E) * V,
                'schaden': B(100 * sum(1 for p in garage if any(p)), N), 'ricosware': 100 - (rf - rb) - (rl - rb) - rb, 'kleber': S * s['kleber'], 'spray': F * s['spray']}
        for kennung, wert, weg in s['fragen']:
            if kennung == 'grau':
                wahr(wo + ' grau', wert == N - (S if '\\overline{L}' in weg else F))
            else:
                gleich(f'{wo} {kennung}', wert, soll[kennung])
            if kennung.startswith('nur'):
                gleich(f'{wo} {kennung} Menge', [int(x) for x in re.search(r'\\\{(.*)\\\}', weg)[1].replace('\\,', '').split(';')], soll[kennung])
            pruefe_formeln(f'{wo} {kennung} Weg', weg)
        for i, text in enumerate(s['rechnung']):
            pruefe_formeln(f'{wo} Bericht {i + 1}', text)
            wahr(f'{wo} Bericht {i + 1} Ergebnis', re.search(rf'={s["soll" + str(i + 1)]}\$', text))
print(zahl, 'Werte nachgerechnet, davon', formeln, 'Gleichungen,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
