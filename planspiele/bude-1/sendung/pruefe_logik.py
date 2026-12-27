"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B
from functools import lru_cache
from itertools import permutations
from math import ceil, comb, sqrt

sys.stdout.reconfigure(encoding='utf-8')

@lru_cache(None)
def anzahl(n, h):
    """Zahl der günstigen Feldfolgen je Trefferzahl, Nenner 12^n"""
    return [comb(n, k) * h**k * (12 - h)**(n - k) for k in range(n + 1)]

@lru_cache(None)
def P(n, h, a, b):
    return B(sum(anzahl(n, h)[max(a, 0):min(b, n) + 1]), 12**n)

@lru_cache(None)
def ziehen(L, G, z, art):
    """Verlosung durch Aufzählen aller Reihenfolgen der gezogenen Lose"""
    alle = [sum(i < G for i in t) for t in permutations(range(L), z)]
    gut = {'alle': lambda t: t == z, 'keiner': lambda t: t == 0, 'einer': lambda t: t > 0}[art]
    return B(sum(map(gut, alle)), len(alle))

def term(x):
    """TeX aus Zahlen, Brüchen, Wurzeln und Klammern als Python-Term; sonst None"""
    x = x.replace('\\,\\%', '*0.01').replace('\\,', '').replace('{,}', '.').replace('\\cdot', '*').replace(':', '/').replace('^', '**').replace(' ', '').rstrip('.')
    x = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', x)
    x = re.sub(r'\\sqrt\{([^{}]*)\}', r'((\1)**0.5)', x)
    return x if re.fullmatch(r'[\d.+\-*/()]+', x) else None

def stellen(x):
    """halbe Einheit der letzten angegebenen Stelle, bei Prozent durch 100"""
    m = re.search(r'\{,\}(\d+)', x)
    return 0.501 * 10**-(len(m[1]) if m else 0) * (0.01 if '%' in x else 1)

fehler, gleichungen, wkt = [], 0, 0
def pruefe(name, ist, richtig, tol=1e-6):
    if richtig is None or abs(float(ist) - float(richtig)) > tol:
        fehler.append((name, ist, float(richtig) if richtig is not None else None))

daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    n, h, mu, g, n0, nk, d0 = (s[k] for k in ('n', 'hit', 'mu', 'g', 'n0', 'nk', 'd0'))
    q, q2 = B(int(s['sicherheit']), 100), B(round(100 * s['level2']), 100)
    um = lambda d: P(n, h, mu - d, mu + d)
    mind = lambda N, H=h: P(N, H, g, N)
    pruefe('Durchschnitt', mu, B(n * h, 12))
    # Entscheidung 1: kleinste Zusage in Stück oder ganzen Prozent, bei der alle erlaubten Trefferzahlen zusammen das Niveau erreichen
    erlaubt = lambda r: sum(P(n, h, k, k) for k in range(n + 1) if 100 * abs(k - mu) <= r * mu)
    d = next(d for d in range(n) if um(d) >= q)
    pruefe('Spanne in Stück', s['dw'], d)
    if s['spanne'] == 'prozent':
        pruefe('Spanne in Prozent', s['soll1'], next(r for r in range(ceil(100 * (d - 1) / mu), 200) if erlaubt(r) >= q))
        pruefe('Entwurf in Prozent', d0, max(k - mu for k in range(mu, n + 1) if 100 * (k - mu) <= s['r0'] * mu))
    else:
        pruefe('Entscheidung 1', s['soll1'], d)
    # Entscheidung 2: von der geplanten Zahl an hochzählen
    x = next(x for x in range(400) if mind(n0 + x) >= q2)
    pruefe('Entscheidung 2', s['soll2'], x)
    nw = next(N for N in range(g, 400) if mind(N) >= q2)
    pruefe('nötige Drehs', s['nw'], nw)
    a, lo = s['alt'], s['lo']
    ha = min(range(1, a['N']), key=lambda k: abs(sqrt(a['mu'] * (1 - k / a['N'])) - a['sd']))   # Zahl der Felder, die am besten zum Zettel passt
    los = ziehen(lo['L'], lo['G'], lo['z'], lo['art'])
    soll = {
        'mittel': B(n * h, 12), 'tueten': B(n * h, 12), 'nieten': B(n * (12 - h), 12), 'schwankung': sqrt(n * h * (12 - h)) / 12,
        'abweichung': B(100 * abs(s['x'] - mu), mu), 'untergrenze': next(k for k in range(n) if 100 * (mu - k) <= s['rk'] * mu),
        'felder': ha, 'drehs': B(a['mu'] * a['N'], ha), 'umgebung': 100 * um(d0), 'berichtigung': 100 * (P(n, h, 0, mu - d0 - 1) + P(n, h, mu + d0 + 1, n)),
        'live': B(n0 * h, 12), 'minuten': B(n0 * s['sek'], 60), 'dreisatz': B(12 * g, h), 'verlosung': 100 * los,
        'chance': 100 * mind(n0), 'rad': next(H for H in range(1, 12) if mind(nk, H) >= q2),
    }
    for fid, ist, tol, weg in s['fragen']:
        pruefe(fid, ist, soll[fid])
    # Rechenwege: Zahlengleichungen und die Wahrscheinlichkeiten P(…) mit den Angaben, die dabeistehen
    for name, weg in [(f[0], f[3]) for f in s['fragen']] + list(zip(('Bericht 1', 'Bericht 2'), s['rechnung'])):
        N, H = (n0 if name == 'chance' else nk if name == 'rad' else n), h
        for gl in re.findall(r'\$([^$]+)\$', weg):
            m = re.fullmatch(r'p=\\frac\{(\d+)\}\{12\}', gl)
            if m:
                H = int(m[1])
            teile = re.split(r'=|\\approx', gl)
            w = re.match(r'P\(((\d+)\\le )?X\\(le|ge) (\d+)\)', gl)
            if w and 'approx' in gl:
                wert = P(N, H, int(w[2] or 0), int(w[4])) if w[3] == 'le' else P(N, H, int(w[4]), N)
                wkt += 1
                pruefe(f'{name} Rechenweg {gl}', eval(term(teile[-1])), wert, stellen(teile[-1]))
                continue
            werte = [(t, eval(term(t))) for t in teile if term(t)]
            for t, v in werte[1:]:
                gleichungen += 1
                pruefe(f'{name} Rechenweg {gl}', werte[0][1], v, stellen(t) if 'approx' in gl else 1e-6)
for f in fehler[:25]:
    print('FEHLER', *f)
print(len(daten), 'Partien nachgerechnet, dazu', gleichungen, 'Gleichungen und', wkt, 'Wahrscheinlichkeiten in den Rechenwegen,', len(fehler), 'Fehler')
sys.exit(bool(fehler))
