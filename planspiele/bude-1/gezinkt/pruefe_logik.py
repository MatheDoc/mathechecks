"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B
from functools import lru_cache
from math import comb

sys.stdout.reconfigure(encoding='utf-8')

@lru_cache(None)
def summen(n, a, b):
    """Zähler von P(X <= k) für p = a/b, Nenner b^n; ganze Zahlen, ohne Rundung"""
    s, L = 0, []
    for k in range(n + 1):
        s += comb(n, k) * a**k * (b - a)**(n - k)
        L.append(s)
    return L

def zaehler(n, p, a, b):
    """P(a <= X <= b) mal Nenner^n, ganze Zahl"""
    a, b, S = max(a, 0), min(b, n), summen(n, p.numerator, p.denominator)
    return 0 if a > b else S[b] - (S[a - 1] if a else 0)

@lru_cache(None)
def P(n, p, a, b):
    """P(a <= X <= b)"""
    return B(zaehler(n, p, a, b), p.denominator**n)

def term(x):
    """TeX aus Zahlen, Brüchen, Potenzen und Klammern als Python-Term; sonst None"""
    x = x.replace('\\,\\%', '*0.01').replace('\\,', '').replace('{,}', '.').replace('\\cdot', '*').replace(' ', '').rstrip('.')
    x = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', x)
    x = re.sub(r'\^\{(\d+)\}', r'**\1', x)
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
    n, k0, k1, k2, g, x, q, saal, w = (s[k] for k in ('n', 'k0', 'k1', 'k2', 'g', 'x', 'treffer', 'saal', 'naechte'))
    p0, p1, re_ = B(1, s['q']), B(round(1000 * s['p1']), 1000), s['seite'] == 'oft'
    alpha, beta_max = B(round(100 * s['level']), 100), B(round(100 * s['max2']), 100)
    # Stilllegen heißt: mindestens k Treffer (zu oft) oder höchstens k Treffer (zu selten)
    still = lambda p, k: P(n, p, k, n) if re_ else P(n, p, 0, k)
    weiter = lambda p, k: 1 - still(p, k)
    # dasselbe als ganze Zahlen, damit das Durchprobieren aller Grenzen schnell bleibt
    zs = lambda p, k: zaehler(n, p, k, n) if re_ else zaehler(n, p, 0, k)
    N0, N1 = p0.denominator**n, p1.denominator**n
    alle = range(n + 1)
    # Entscheidung 1: unter allen erlaubten Regeln die, die am meisten Trefferzahlen stilllegt
    erlaubt = [k for k in alle if zs(p0, k) * alpha.denominator <= alpha.numerator * N0]
    pruefe('Entscheidung 1', k1, min(erlaubt) if re_ else max(erlaubt))
    # Entscheidung 2: unter allen sicheren Regeln die, die am wenigsten ehrliche Räder trifft
    sicher = [k for k in alle if (N1 - zs(p1, k)) * beta_max.denominator <= beta_max.numerator * N1]
    pruefe('Entscheidung 2', k2, min(sicher, key=lambda k: zs(p0, k)))
    pruefe('Richtung', (k2 > k1), s['grenze'] == 'hoch')
    genau = lambda p, k: P(n, p, k, k)
    besser = [k for k in alle if zaehler(n, p1, k, k) * N0 > zaehler(n, p0, k, k) * N1]
    a0, b = still(p0, k0), weiter(p1, g)
    soll = {
        'mittel': n * p0, 'chips': n * p0 * s['chip'], 'nieten': n * (1 - p0), 'fehlalarm': 100 * a0, 'freispruch': 100 * (1 - a0),
        'saal': saal * a0, 'naechte': 100 * (1 - (1 - a0)**w), 'schaden': s['drehs'] * abs(p1 - p0) * s['dollar'], 'mittel1': n * p1,
        'durchrutschen': 100 * b, 'auffliegen': 100 * (1 - b), 'alle': saal * b, 'fach': genau(p1, q) / genau(p0, q), 'kreuz': min(besser) if re_ else max(besser),
    }
    for fid, ist, tol, weg in s['fragen']:
        if fid == 'liste':
            pruefe(fid, ist == [i + 1 for i, t in enumerate(s['tag']) if (t >= k0 if re_ else t <= k0)], True)
        else:
            pruefe(fid, ist, soll[fid])
    # Rechenwege: Zahlengleichungen und die Wahrscheinlichkeiten P(…). „ehrlich“ oder „gezinkt“ davor sagt, mit welcher Trefferchance
    for name, weg in [(f[0], f[3]) for f in s['fragen']] + list(zip(('Bericht 1', 'Bericht 2'), s['rechnung'])):
        for m in re.finditer(r'\$([^$]+)\$', weg):
            gl, davor = m[1], weg[:m.start()].lower()
            teile = re.split(r'=(?!\d+\))|\\approx', gl)
            z = re.match(r'P\(X(\\le |\\ge |=)(\d+)\)', gl)
            if z and 'approx' in gl:
                p = p1 if davor.rfind('gezinkt') > davor.rfind('ehrlich') else p0
                k = int(z[2])
                wert = P(n, p, 0, k) if 'le' in z[1] else P(n, p, k, n) if 'ge' in z[1] else genau(p, k)
                wkt += 1
                pruefe(f'{name} Rechenweg {gl}', eval(term(teile[-1])), wert, stellen(teile[-1]))
                continue
            werte = [(t, eval(term(t))) for t in teile if term(t)]
            for t, v in werte[1:]:
                gleichungen += 1
                # Zwischenwerte stehen auf vier Stellen gerundet im Term
                spiel = 1e-6 if 'approx' not in gl else stellen(t) + {'saal': saal, 'alle': saal, 'naechte': w}.get(name, 0) * 5e-5
                pruefe(f'{name} Rechenweg {gl}', werte[0][1], v, spiel)
for f in fehler[:25]:
    print('FEHLER', *f)
print(len(daten), 'Partien nachgerechnet, dazu', gleichungen, 'Gleichungen und', wkt, 'Wahrscheinlichkeiten in den Rechenwegen,', len(fehler), 'Fehler')
sys.exit(bool(fehler))
