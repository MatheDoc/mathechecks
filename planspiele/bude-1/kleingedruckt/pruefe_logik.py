"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from concurrent.futures import ProcessPoolExecutor
from fractions import Fraction as B
from functools import lru_cache
from math import comb

@lru_cache(4000)
def summen(n, a, b):
    """Zähler von P(X <= k) für p = a/b, Nenner b^n; ganze Zahlen, ohne Rundung"""
    s, L, c = 0, [], b - a
    A, C = [1], [1]
    for _ in range(n):
        A.append(A[-1] * a)
        C.append(C[-1] * c)
    for k in range(n + 1):
        s += comb(n, k) * A[k] * C[n - k]
        L.append(s)
    return L

def zaehler(n, p, a, b):
    """P(a <= X <= b) mal Nenner^n, ganze Zahl"""
    a, b, S = max(a, 0), min(b, n), summen(n, p.numerator, p.denominator)
    return 0 if a > b else S[b] - (S[a - 1] if a else 0)

def P(n, p, a, b):
    return B(zaehler(n, p, a, b), p.denominator**n)

def hoechstens(n, p, a, b, L):
    """P(a <= X <= b) <= L, mit ganzen Zahlen"""
    return zaehler(n, p, a, b) * L.denominator <= L.numerator * p.denominator**n

def zahl(x):
    return float(x.replace('\\,\\%', '').replace('\\,', '').replace('{,}', '.').strip('. '))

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

def pruefe_partie(s):
    fehler, zaehl = [], [0, 0]
    def pruefe(name, ist, richtig, tol=1e-6):
        if abs(float(ist) - float(richtig)) > tol:
            fehler.append((s['key'], s['seite'], s['drehs'], name, ist, float(richtig)))
    na, ka, n1, k1, n2, k2, saal, w, viele, t = (s[k] for k in ('na', 'ka', 'n1', 'k1', 'n2', 'k2', 'saal', 'w', 'viele', 't'))
    tausend = lambda x: B(round(1000 * x), 1000)
    p0, p1, ps, pg, re_ = B(1, s['q']), tausend(s['p1']), tausend(s['ps']), tausend(s['pg']), s['seite'] == 'oft'
    L, M, preis = B(round(100 * s['level']), 100), B(round(100 * s['max2']), 100), B(round(100 * s['preis']), 100)
    d = 1 if re_ else -1
    # Bereiche: stillgelegt wird ab k (zu oft) oder bis k Treffer (zu selten)
    S = lambda n, k: (k, n) if re_ else (0, k)
    A = lambda n, k: (0, k - 1) if re_ else (k + 1, n)
    still, weiter = (lambda n, p, k: P(n, p, *S(n, k))), (lambda n, p, k: P(n, p, *A(n, k)))
    # alle Grenzen, die §1 einhalten; die beste legt am meisten Trefferzahlen still
    def beste(n):
        E = [k for k in range(n + 1) if hoechstens(n, p0, *S(n, k), L)]
        return (min(E) if re_ else max(E)) if E else None
    # Entscheidung 1: kleinste Zahl in Zehnerschritten, zu der es eine Grenze gibt, die beide Paragrafen einhält
    def geht(n):
        k = beste(n)
        return k is not None and hoechstens(n, p1, *A(n, k), M)
    n = 10
    while not geht(n):
        n += 10
    pruefe('Entscheidung 1', n1, n)
    pruefe('Grenze zu Entscheidung 1', k1, beste(n1))
    pruefe('Grenze zum Angebot', ka, beste(na))
    pruefe('Grenze für Entscheidung 2', k2, beste(n2))
    # Entscheidung 2: erste Trefferchance in Zehntelprozent, bei der höchstens M durchrutschen
    p = p0 + d * B(1, 1000)
    while not hoechstens(n2, p, *A(n2, k2), M):
        p += d * B(1, 1000)
    pruefe('Entscheidung 2', s['pg'], p)
    alt = still(n2, p0, k1) if s['streng'] else weiter(n2, p1, k1)
    ba = weiter(na, p1, ka)
    soll = {
        'kosten': saal * na * preis, 'mittel': na * p1, 'abstand': na * abs(p1 - p0), 'grenze': beste(na), 'luecke': 100 * ba,
        'kosten2': saal * n2 * preis, 'mittel2': n2 * ps, 'abstand2': n2 * abs(ps - p0), 'altstill': 100 * alt, 'altdurch': 100 * alt,
        'bande': 100 * (1 - (1 - M)**w), 'schicht': 100 * (1 - (1 - L)**viele),
    }
    # Protokoll: unter allen Werten im Raster passt nur einer zur angegebenen Wahrscheinlichkeit
    def nah(x):
        return abs(x - B(round(10000 * t['P']), 10000)) <= B(1, 20000)
    if t['was'] == 'chance':
        u, f = d * B(round(10 * s['sf']), 1000), lambda p: weiter(t['n'], p, t['k'])
        L_ = [p0 + j * u for j in range(1, 90) if 0 < p0 + j * u < B(9, 10)]
        soll['fleckchance'] = 100 * next(p for p in L_ if nah(f(p)))
        pruefe('Protokoll eindeutig', sum(nah(f(p)) for p in L_[:60]), 1)
    else:
        f = lambda n: still(n, p0, t['k'])
        N = [n for n in range(max(20, t['n'] - 40), t['n'] + 41) if nah(f(n))]
        pruefe('Protokoll eindeutig', len(N), 1)
        soll['fleckdrehs'] = N[0]
    for fid, ist, tol, weg in s['fragen']:
        if fid == 'tafel':
            passt = [i + 1 for i, (a, b) in enumerate(s['tafel']) if round(10 * a) <= 1000 * L and round(10 * b) <= 1000 * M]
            if ist != passt:
                fehler.append((fid, ist, passt))
        else:
            pruefe(fid, ist, soll[fid])
    # Rechenwege: Zahlengleichungen und Wahrscheinlichkeiten P(…). „ehrlich“ oder „gezinkt“ davor sagt, mit welcher Trefferchance, das nächste n=… mit wie vielen Drehs
    for name, weg in [(f[0], f[3]) for f in s['fragen']] + list(zip(('Bericht 1', 'Bericht 2'), s['rechnung'])):
        for was, x, y in re.findall(r'\$(p_1|n)=([^$]+)\$ ergibt \$([^$]+)\$', weg):
            zaehl[1] += 1
            pruefe(f'{name} Probieren {x}', zahl(y), f(tausend(zahl(x))) if was == 'p_1' else f(int(zahl(x))), stellen(y) if '{,}' in y else 1e-4)
        for m in re.finditer(r'\$([^$]+)\$', weg):
            gl, davor = m[1], weg[:m.start()].lower()
            teile = re.split(r'=(?!\d+\))|\\approx', gl)
            z = re.match(r'P\(X(\\le |\\ge )(\d+)\)', gl)
            if z and 'approx' in gl:
                if name.startswith('fleck'):
                    pruefe(name + ' Ansatz', zahl(teile[-1]), t['P'])
                    continue
                N = re.findall(r'n=(\d+)', davor) or re.findall(r'n=(\d+)', weg[m.end():])[:1]
                n, p, k = int(N[-1]), p1 if davor.rfind('gezinkt') > davor.rfind('ehrlich') else p0, int(z[2])
                zaehl[1] += 1
                pruefe(f'{name} Rechenweg {gl}', eval(term(teile[-1])), P(n, p, 0, k) if 'le' in z[1] else P(n, p, k, n), stellen(teile[-1]) if '{,}' in teile[-1] else 5e-3)
                continue
            werte = [(x, eval(term(x))) for x in teile if term(x)]
            for x, v in werte[1:]:
                zaehl[0] += 1
                pruefe(f'{name} Rechenweg {gl}', werte[0][1], v, 1e-6 if 'approx' not in gl else stellen(x))
    return fehler, zaehl

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    daten = json.load(open(sys.argv[1], encoding='utf-8'))
    with ProcessPoolExecutor(4) as pool:
        E = list(pool.map(pruefe_partie, daten, chunksize=25))
    fehler = [f for e, _ in E for f in e]
    for f in fehler[:25]:
        print('FEHLER', *f)
    print(len(daten), 'Partien nachgerechnet, dazu', sum(z[0] for _, z in E), 'Gleichungen und', sum(z[1] for _, z in E), 'Wahrscheinlichkeiten in den Rechenwegen,', len(fehler), 'Fehler')
    sys.exit(bool(fehler))
