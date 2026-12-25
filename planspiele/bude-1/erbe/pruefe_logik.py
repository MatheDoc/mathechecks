"""Rechnet die Partien aus pruefe_logik.js unabhängig nach: python pruefe_logik.py zahlen.json"""
import json, math, re, sys
from fractions import Fraction as B
from multiprocessing import Pool

sys.stdout.reconfigure(encoding='utf-8')
b = lambda x: B(str(round(x, 9)))

def felder(s, a, t=None):
    """Was jedes einzelne Feld des Rads der Kasse bringt"""
    t = b(s['t']) if t is None else t
    return [b(s['e']) - a] + [b(s['e']) - t] * s['k'] + [b(s['e'])] * (s['N'] - s['k'] - 1)

schnitt = lambda F: sum(F) / len(F)
sigma = lambda F: math.sqrt(sum(x * x for x in F) / len(F) - schnitt(F) ** 2)

def risiko(s, a, n):
    """Wahrscheinlichkeit für Verlust in n Spielen: Verteilung der Kasse Spiel für Spiel, in Cent"""
    F = [int(100 * x) for x in felder(s, a)]
    schritt = {x: F.count(x) / len(F) for x in set(F)}
    d = {0: 1.0}
    for _ in range(n):
        neu = {}
        for x, p in d.items():
            for y, q in schritt.items():
                neu[x + y] = neu.get(x + y, 0) + p * q
        d = {x: p for x, p in neu.items() if p > 1e-15}
    return sum(p for x, p in d.items() if x < 0)

def soll(s, fid, frage):
    e, a0, a1, t = (b(s[k]) for k in ('e', 'a0', 'a1', 't'))
    alt, neu = felder(s, a0), felder(s, a1)
    vor = s['vor'] * e - s['H'] * a1 - s['T'] * t
    worte = {'einen': 1, 'zwei': 2, 'drei': 3, 'vier': 4, 'fünf': 5, 'sechs': 6}
    return {
        'haupt': lambda: e - a0,
        'zehn': lambda: 10 * e - a0 - worte[re.search(r'und (\w+) Trostpreis', frage)[1]] * t,
        'niete': lambda: B(100 * (s['N'] - 1 - s['k']), s['N']),
        'preis': lambda: B(100 * (1 + s['k']), s['N']),
        'schnitt': lambda: schnitt(alt),
        'alle': lambda: s['n'] * schnitt(alt),
        'aus': lambda: s['n'] * (e - schnitt(alt)),
        'vormittag': lambda: vor,
        'weniger': lambda: s['vor'] * schnitt(neu) - vor,
        'sigma': lambda: sigma(neu),
        'unter': lambda: schnitt(neu) - neu[0],
        'ueber': lambda: neu[-1] - schnitt(neu),
        'winter': lambda: b(s['tw']) if schnitt(felder(s, b(s['aw']), b(s['tw']))) == schnitt(neu) else None,
    }[fid]()

def term(x):
    """TeX aus Zahlen, Brüchen, Klammern und Potenzen als Python-Term; sonst None"""
    x = x.replace('\\,', '').replace('{,}', '.').replace('\\left', '').replace('\\right', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    x = re.sub(r'\\sqrt\{(.*)\}', r'math.sqrt(\1)', x)
    x = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', x).replace('^2', '**2')
    return x if re.fullmatch(r'(math\.sqrt)?[\d.+\-*/()]+', x) else None

def pruefe_teil(teil):
    """Prüft einen Teil der Partien, gibt Fehler und Zahl der geprüften Gleichungen zurück"""
    fehler, gleichungen = [], 0
    def pruefe(name, ist, richtig, tol=1e-6):
        if richtig is None or abs(float(ist) - float(richtig)) > tol:
            fehler.append((name, ist, richtig))
    for i, s in teil:
        st, a1 = b(s['st']), b(s['a1'])
        for f in s['fragen']:
            pruefe(f[0], f[1], soll(s, f[0], f[2]))
            for g in re.findall(r'\$([^$]+)\$', f[3]):
                werte = [eval(t) for t in map(term, re.split(r'=|\\approx', g)) if t]
                for w in werte[1:]:
                    gleichungen += 1
                    pruefe(f[0] + ' Rechenweg ' + g, werte[0], w, 0.0051 if 'approx' in g else 1e-6)
        # Entscheidung 1: höchste Stufe, bei der alle Spiele zusammen im Schnitt das Ziel erreichen; Entscheidung 2: dazu das Merkblatt
        reicht = [a for a in (st * j for j in range(1, 160)) if a > b(s['t']) and s['n'] * schnitt(felder(s, a)) >= b(s['ziel'])]
        pruefe('Entscheidung 1', s['a1'], max(reicht))
        pruefe('Entscheidung 2', s['a2'], max(a for a in reicht if sigma(felder(s, a)) <= s['faktor'] * s['e'] + 1e-9))
        pruefe('Vormittag', s['selten'], sum(math.comb(s['vor'], h) * (s['N'] - 1) ** (s['vor'] - h) for h in range(s['H'], s['vor'] + 1)) / s['N'] ** s['vor'])
        if i % 20 == 0:
            pruefe('Risiko vorher', s['risiko'][0], risiko(s, a1, s['nach']), 1e-8)
            pruefe('Risiko nachher', s['risiko'][1], risiko(s, b(s['a2']), s['nach']), 1e-8)
    return fehler, gleichungen

if __name__ == '__main__':
    daten, teile = list(enumerate(json.load(open(sys.argv[1], encoding='utf-8')))), 4
    with Pool(teile) as pool:
        erg = pool.map(pruefe_teil, [daten[j::teile] for j in range(teile)])
    fehler = [f for e in erg for f in e[0]]
    for f in fehler[:25]:
        print('FEHLER', *f)
    print(len(daten), 'Partien nachgerechnet, dazu', sum(e[1] for e in erg), 'Gleichungen in den Rechenwegen,', len(fehler), 'Fehler')
    sys.exit(bool(fehler))
