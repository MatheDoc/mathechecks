"""Rechnet Partien aller Kapitel unabhängig nach, nur aus den Angaben, die man im Spiel sieht (exakte Brüche, Entscheidungen durch Abtasten der Flugbahn statt pq-Formel):
python gegenrechnen.py zahlen.json     zahlen.json schreibt planspiele/funktionen-gemeinsam/pruefe_logik.js"""
import json, re, sys
from fractions import Fraction as F
sys.stdout.reconfigure(encoding='utf-8')
b = lambda x: F(str(x))
alle = json.load(open(sys.argv[1], encoding='utf-8'))
nah = lambda x, y, tol=1e-6: abs(float(x) - float(y)) <= tol

def wechsel(f, von, bis):
    """Nullstelle von f zwischen von und bis durch Halbieren, f wechselt dort genau einmal das Vorzeichen"""
    assert f(von) * f(bis) < 0
    for _ in range(40):
        m = (von + bis) / 2
        von, bis = (m, bis) if f(von) * f(m) > 0 else (von, m)
    return float(von)

def art(h):
    d = [q - p for p, q in zip(h, h[1:])]; dd = {q - p for p, q in zip(d, d[1:])}
    return 'kamera' if dd == {0} else 'nova' if len(dd) == 1 else 'rover'

def riesensatz(s, f, p, ok):
    k, r = b(s['k']), b(s['h0'])
    bahn = lambda x, v, c: -k * x * x + b(v) * x + c
    probe, wett, neu = (lambda x: bahn(x, s['b'], 0)), (lambda x: bahn(x, s['b'], r)), (lambda x: bahn(x, s['B'], r))
    ok(probe(b(s['x1'])) == b(f['hoehe']), 'Höhe')
    arten = [art([b(h) for h in z['h']]) for z in s['reihen']]
    ok(sorted(arten) == ['kamera', 'nova', 'rover'] and [arten.index(w) + 1 for w in ('nova', 'kamera', 'rover')] == f['radar'], 'Radar')
    ok(probe(b(f['landung'])) == 0 and f['landung'] > 0, 'Landung')
    xa, xb = map(b, f['kameras']); ok(0 < xa < xb and probe(xa) == probe(xb) == b(s['hc']), 'Kameras')
    mitte = b(f['landung']) / 2   # höchster Punkt des Wettkampfsprungs, die Rampe verschiebt nur nach oben
    L = wechsel(lambda x: wett(x) - b(s['z']), mitte, mitte * 6); ok(abs(L - p['E1']) <= .0501, 'E1'); ok((s['z'] < 0) == (s['ziel'] == 'krater') and (s['z'] < 0 or s['z'] > r), 'Lage des Ziels')
    xs = b(s['xs']); ok(neu(xs) == b(f['hoechster']) and all(neu(xs + d) < neu(xs) for d in (F(1, 100), F(-1, 100))), 'höchster Punkt'); ok(neu(xs) < s['hs'], 'Scheinwerfer')
    m = (b(s['y2']) - b(s['y1'])) / (b(s['m2']) - b(s['m1'])); c = b(s['y1']) - m * b(s['m1']); ok([b(x) for x in f['seil']] == [m, c], 'Seil')
    seil = lambda x: m * x + c
    ok(seil(b(s['x7'])) == b(f['mikro']), 'Mikrofon'); ok(neu(xs) - seil(xs) == b(f['platz']) > 0, 'Platz')
    d = lambda x: neu(x) - seil(x); U = wechsel(d, xs, xs * 4) if s['griff'] == 'fallen' else wechsel(d, F(0), xs); ok(abs(U - p['E2']) <= .0501, 'E2')
    U2 = wechsel(d, xs, xs * 4); ok(U2 < 2 * xs and all(seil(x) > 0 for x in (F(0), 2 * xs)), 'beide Treffpunkte am Seil')   # sonst hinge die Fackel hinter dem Seilende

def korb(s, f, p, ok):
    K, Hk = b(s['K']), b(s['Hk'])
    probe = lambda x: -b(s['k']) * (x - b(s['S'])) ** 2 + b(s['T'])
    ok(probe(0) == 2 and all(probe(b(f['oben']) + d) < probe(b(f['oben'])) for d in (F(1, 9), F(-1, 9))), 'höchster Punkt'); ok(probe(K) == b(f['amkorb']) != Hk, 'am Korb')
    # Würfe: gezeichneter Graph gegen die Gleichung mit der genannten Nummer
    for w, nr in zip(s['wuerfe'], f['wuerfe']):
        t = s['gleichungen'][nr - 1].replace('{,}', '.').replace('\\cdot', '*').replace('^2', '**2').split('=')[1]
        t = re.sub(r'(?<=[\dx)])(?=[x(])', '*', t); g = lambda x: eval(t, {'x': x})
        ok(all(nah(g(x), w['a'] * x * x + w['b'] * x + w['c']) for x in (0, 1, 7)), 'Wurf ' + w['name']); ok(nah(g(w['sx']), w['sy']), 'Scheitel ' + w['name'])
    ok(b(f['faktor']) * b(s['S2']) ** 2 + b(s['T2']) == 2, 'Faktor')
    # Entscheidung 1: Bahn durch Abwurf und höchsten Punkt, Höhe am Korb
    am = lambda G: (b(s['h']) - G) / b(s['S3']) ** 2 * b(s['v']) ** 2 + G - Hk
    ok(s['S3'] == s['K'] - s['v'] and nah(wechsel(am, Hk, 3 * Hk), p['E1'], .0501), 'E1'); ok(am(Hk) < 0, 'Rat 1')
    a5, b5 = map(b, f['drei']); g = lambda x: a5 * x * x + b5 * x + 2
    ok(g(b(s['x1'])) == b(s['y1']) and g(b(s['x2'])) == b(s['y2']) and a5 < 0, 'Übungswurf'); xq = b(s['xq'])
    ok(g(xq) - b(s['hq']) == b(f['finger']) > 0, 'Finger'); ok(b5 * xq + 2 == b(f['gerade']) and b5 * xq + 2 - g(xq) == b(f['absacken']), 'Gerade')
    xr, hr = b(s['xr']), b(s['hr']); drueber = lambda B: (Hk - 2 - B * K) / K ** 2 * xr ** 2 + B * xr + 2 - hr
    ok(nah(wechsel(drueber, F(-5), F(9)), p['E2'], .00501), 'E2'); ok(drueber((hr - 2) / xr) < 0, 'Rat 2')
    B = wechsel(drueber, F(-5), F(9)); ok(2 * (float(Hk) - 2 - B * float(K)) / float(K) + B < 0, 'Ball fällt am Korb')

def canyon(s, f, p, ok):
    k, w1 = b(s['k']), b(f['breite']); bogen = lambda x: -k * x * (x - b(s['w1']))
    ok(bogen(w1) == 0 and w1 > 0, 'Breite'); ok(bogen(w1 / 2) == b(f['hoehe']), 'Höhe'); a, c = map(b, f['verschoben'])
    ok(all(a * x * x + c == bogen(w1 / 2 + x) for x in (F(0), F(1), F(-3))), 'verschoben'); ok(bogen(w1 / 2 + s['d4']) == b(f['neben']) > 0, 'neben der Mitte')
    ecke = b(s['br']) / (2 if s['spur'] == 'mitte' else 1); halb = b(s['w2']) / 2; fels = b(s['H2']) * (1 - (ecke / halb) ** 2); ok(ecke < halb, 'Ecke unter dem Bogen')
    passt = [x for x in range(1, 1000) if fels - F(x, 10) >= b(s['ab'])]; ok(nah(max(passt) / 10, p['E1']), 'E1'); ok(fels < b(s['H2']) - b(s['ab']), 'Rat 1')
    ok(all(b(f['faktor']) * v * v == b(x) for v, x in zip(s['V'], s['tab'])), 'Testsprünge'); W = lambda v: b(f['faktor']) * v * v
    ok(W(s['v6']) == b(f['test']), 'Test'); ok(W(s['mal'] * 7) == f['vielfach'] * W(7), 'Vielfaches'); v = b(f['bremsen']); ok(b(s['p']) * v * v + b(s['qb']) * v == b(s['A']) and v > 0, 'Bremsen')
    Z = b(s['w']) + b(s['m']); U = wechsel(lambda v: W(v) - Z, F(0), F(500)); ok(nah(U, p['E2'], .0501) and U < v, 'E2')
    rat = b(s['V'][2]) * Z / b(s['tab'][2]); ok((W(rat) > Z) == (s['weite'] == 'lang'), 'Rat 2'); ok(s['weite'] == 'lang' or W(rat) < b(s['w']), 'Rat 2 im Canyon')

def doppel(s, f, p, ok):
    n = lambda x: -b(s['k']) * x * x + b(s['b']) * x + b(s['h0']); D, S = b(s['D']), b(s['S'])
    a, (bj, cj) = b(f['faktor']), map(b, f['normalform']); j = lambda x: a * (x - S) ** 2 + b(s['T'])
    ok(n(b(s['x1'])) == b(f['hoehe']), 'Höhe'); ok(j(D) == s['hj'], 'Faktor'); ok(all(a * x * x + bj * x + cj == j(x) for x in (F(0), F(1), F(-4))), 'Normalform')
    x4 = b(s['x4']); ok(abs(n(x4) - j(x4)) == b(f['platz']), 'Platz'); X = wechsel(lambda x: n(x) - j(x), F(0), D); ok(nah(X, p['E1'], .0501), 'E1')
    ok(n(b(p['E1'])) > 0 and sum((n(D * i / 200) > j(D * i / 200)) != (n(D * (i + 1) / 200) > j(D * (i + 1) / 200)) for i in range(200)) == 1, 'genau ein Treffpunkt')
    m = lambda x: -b(s['k2']) * x * x + b(s['B']) * x + b(s['h0']); l = lambda x: b(s['m']) * x + b(s['q']); db, dc = map(b, f['abstand']); d = lambda x: -b(s['k2']) * x * x + db * x + dc
    ok(l(b(s['x5'])) == b(f['strahl']), 'Strahl'); ok(all(d(x) == m(x) - l(x) for x in (F(0), F(1), F(9))), 'Abstand'); ok(d(b(s['x7'])) == b(f['stelle']) > 0, 'Stelle')
    xs, H = map(b, f['oben']); ok(m(xs) == H and m(xs - 1) == m(xs + 1) < H, 'höchster Punkt')
    best = max(range(1, 2500), key=lambda i: m(F(i, 10)) - l(F(i, 10))) / 10; ok(nah(best, p['E2'], 1e-6) or nah(d(b(best)), d(b(p['E2']))), 'E2'); ok((best < xs) == (s['strahl'] == 'steigt'), 'Rat 2')

schlecht = False
for name, pruefe in (('riesensatz', riesensatz), ('korb', korb), ('canyon', canyon), ('doppel', doppel)):
    L = alle.get('mondspiele-1/' + name); fehler = []
    if L is None: continue
    for p in L:
        pruefe(p['s'], {f['id']: f['soll'] for f in p['fragen']}, p, lambda x, was: x or fehler.append((p['wo'], was)))
    print(f'{name}: {len(L)} Partien nachgerechnet, {len(fehler)} Fehler', *fehler[:12], sep='\n' if fehler else ' '); schlecht |= bool(fehler)
sys.exit(schlecht)
