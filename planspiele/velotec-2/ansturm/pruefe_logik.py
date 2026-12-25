"""Rechnet die Sollwerte aus pruefe_logik.js unabhängig nach: nur mit a(t) selbst, Ableitungen numerisch, Stellen durch Abtasten und Halbieren.
python pruefe_logik.py zahlen.json [weitere.json ...]"""
import cmath, json, math, sys

sys.stdout.reconfigure(encoding='utf-8')
fehler, zahl = [], 0

def gleich(wo, ist, soll, tol=1e-6):
    global zahl
    zahl += 1
    if ist is None or soll is None:
        if ist is not soll: fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {soll}')
    elif abs(float(ist) - float(soll)) > tol * max(1, abs(float(soll))):
        fehler.append(f'{wo}: Spiel {ist}, nachgerechnet {float(soll)}')

def halbiere(h, a, b):
    links = h(a) > 0
    for _ in range(60):
        m = (a + b) / 2
        if (h(m) > 0) == links: a = m
        else: b = m
    return (a + b) / 2

def wechsel(h, bis=30, n=300):
    """alle Vorzeichenwechsel in (0, bis): [(Stelle, wechselt von + nach -)]"""
    t = [bis * i / n for i in range(n + 1)]
    w = [h(x) for x in t]
    return [(halbiere(h, t[i], t[i + 1]), w[i] > 0) for i in range(n) if (w[i] > 0) != (w[i + 1] > 0)]

class Kurve:
    def __init__(self, k):
        u, v, w, c, d = (k[i] for i in 'uvwcd')
        self.a = lambda t: (u * t * t + v * t + w) * cmath.exp(-c * t) + d if isinstance(t, complex) else (u * t * t + v * t + w) * math.exp(-c * t) + d
        self.a1 = lambda t: self.a(complex(t, 1e-20)).imag / 1e-20   # Ableitung ohne Formel
        self.a2 = lambda t: (8 * (self.a1(t + .01) - self.a1(t - .01)) - (self.a1(t + .02) - self.a1(t - .02))) / .12
        ex, we = wechsel(self.a1), wechsel(self.a2)
        self.hoch = [t for t, ab in ex if ab]; self.tief = [t for t, ab in ex if not ab]
        self.auf = [t for t, ab in we if ab]; self.ab = [t for t, ab in we if not ab]
        self.lang = self.a(400.0)

for datei in sys.argv[1:]:
    for nr, s in enumerate(json.load(open(datei, encoding='utf-8'))):
        wo = f"{s['key']}/{s['start']}/{s['programm']}/{nr}"
        f, g = Kurve(s['f']), Kurve(s['g'])
        for n, q, k in (('f', f, s['f']), ('g', g, s['g'])):
            gleich(f'{wo} {n} Anzahl', len(q.hoch) + 10 * len(q.auf) + 100 * len(q.ab), 111)
            gleich(f'{wo} {n} tH', k['tH'], q.hoch[0]); gleich(f'{wo} {n} tT', k['tT'], q.tief[0] if q.tief else None)
            gleich(f'{wo} {n} tW1', k['tW1'], q.auf[0], 1e-5); gleich(f'{wo} {n} tW2', k['tW2'], q.ab[0], 1e-5)
            # Klammern der Ableitungen, wie sie auf dem Bildschirm stehen
            for t in (0.5, 4.0, 11.0):
                for K, h in ((k['k1'], q.a1), (k['k2'], q.a2)):
                    gleich(f'{wo} {n} Term', (K[0] * t * t + K[1] * t + K[2]) * math.exp(-k['c'] * t), h(t), 1e-5)
        tP, K0, rate, B = (s[k] for k in ('tP', 'K0', 'rate', 'B'))
        noetig = max([g.a(float(tP)), g.lang] + [g.a(t) for t in g.hoch if t > tP])   # größter Absatz ab dem Programmstart
        gleich(wo + ' nötig', s['noetig'], noetig)
        G, v = max(((B if v >= noetig else 0) - rate * (v - K0), -v) for v in range(K0, int(1.3 * g.a(g.hoch[0]))))
        gleich(wo + ' beste Kapazität', s['best'], -v); gleich(wo + ' bestes Ergebnis', s['G2'], G)
        letzte = lambda y: max(t for t, ab in wechsel(lambda x: f.a1(x) - y) if ab)
        erste = lambda y: min(t for t, ab in wechsel(lambda x: g.a(x) - y) if not ab)
        soll = {'tempo': lambda: f.a1(s['t0']), 'zuletzt': lambda: letzte(s['y1']), 'zuwachs': lambda: f.auf[0], 'einbruch': lambda: f.ab[0], 'beginn': lambda: g.a(0.0), 'einsetzen': lambda: g.a(float(s['n'])),
                'lager': lambda: erste(s['S']), 'lang': lambda: g.lang, 'rabatt': lambda: g.ab[0], 'schwung': lambda: g.a(g.auf[0])}
        for k, v in s['fragen']:
            gleich(f'{wo} {k}', v, soll[k](), 1e-5)
print(zahl, 'Werte nachgerechnet,', len(fehler), 'Abweichungen')
print(*fehler[:20], sep='\n')
sys.exit(bool(fehler))
