"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: nur mit a(t) selbst, Flächen mit der Simpsonregel, Stellen durch Abtasten und Halbieren.
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import json, math, sys

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def simpson(h, a, b, n=200):
    w = (b - a) / n
    return w / 3 * (h(a) + h(b) + 4 * sum(h(a + w * i) for i in range(1, n, 2)) + 2 * sum(h(a + w * i) for i in range(2, n, 2)))

def stellen(h, bis=30, n=300):
    """alle Vorzeichenwechsel in (0, bis): [(Stelle, wechselt von + nach -)]"""
    L = []
    for i in range(n):
        a, b = bis * i / n, bis * (i + 1) / n
        auf = h(a) > 0
        if auf == (h(b) > 0): continue
        for _ in range(50):
            m = (a + b) / 2
            if (h(m) > 0) == auf: a = m
            else: b = m
        L.append(((a + b) / 2, auf))
    return L

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['lieferung']}/{s['schluss']}/{nr}"
        a = lambda t: (s['u'] * t * t + s['v'] * t + s['w']) * math.exp(-s['c'] * t)
        A = lambda t: (s['S'][0] * t * t + s['S'][1] * t + s['S'][2]) * math.exp(-s['c'] * t)
        austritt = [t for t, ab in stellen(a) if ab]
        gleich(wo + ' Anzahl', len(austritt), 1)
        gleich(wo + ' tN', s['tN'], austritt[0])
        # Stammfunktion, wie sie auf dem Bildschirm steht
        for p, q in ((0, 3), (4, 11), (0, 14)):
            gleich(wo + ' Stammfunktion', A(q) - A(p), simpson(a, p, q), 1e-5)
        tE = austritt[0] if s['ende'] == 'markt' else s['tE']
        gleich(wo + ' tE', s['tE'], tE)
        if tE > austritt[0] + 1e-9: fehler.append(wo + ' Ende nach dem Marktaustritt')
        gleich(wo + ' Lieferung', s['n1'], math.ceil(simpson(a, s['t1'], s['t2'])), 0)
        n2 = math.ceil(simpson(a, s['tA'], tE))
        gleich(wo + ' Bedarf', s['n2'], n2, 0)
        gleich(wo + ' Auflage', s['best'], max(0, n2 - s['R']), 0)
        if (s['schluss'] == 'reicht') != (n2 <= s['R']): fehler.append(wo + ' Lage')
        # Rechteck: Der Graph liegt im ganzen Zeitraum auf der genannten Seite
        werte = [a(s['p0'] + (s['q0'] - s['p0']) * i / 200) for i in range(201)]
        if (min(werte) <= s['m0']) if s['unten'] else (max(werte) >= s['m0']): fehler.append(wo + ' Rechteck')
        gesamt = simpson(a, 0, s['n'])
        spitze = max((t for t, ab in stellen(lambda t: a(t + 1e-4) - a(t - 1e-4), 20) if ab), key=a)
        soll = {'ablesen': lambda: a(s['t0']), 'kaestchen': lambda: s['sx'] * s['sy'], 'mindestens': lambda: (s['q0'] - s['p0']) * s['m0'], 'hoechstens': lambda: (s['q0'] - s['p0']) * s['m0'],
                'beginn': lambda: a(0), 'einsetzen': lambda: a(s['e1']), 'schicht': lambda: next(t for t, ab in stellen(lambda t: a(t) - s['Sw']) if ab and t > spitze),
                'gesamt': lambda: gesamt, 'kosten': lambda: round(gesamt) * s['preis'], 'schnitt': lambda: simpson(a, s['p'], s['q']) / (s['q'] - s['p'])}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k](), 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
