"""Rechnet Partien von Luft, Rendezvous und Auftauchen unabhängig nach, nur aus den Angaben, die man im Spiel sieht (exakte Brüche, Entscheidungen durch Ausprobieren):
python gegenrechnen.py zahlen.json     zahlen.json schreibt planspiele/funktionen-gemeinsam/pruefe_logik.js; „Funkstille“ hat ein eigenes Skript."""
import json, sys
from fractions import Fraction as F
sys.stdout.reconfigure(encoding='utf-8')
b = lambda x: F(str(x))
alle, fehler = json.load(open(sys.argv[1], encoding='utf-8')), []
def gerade(p, q):
    m = (b(q[1]) - b(p[1])) / (b(q[0]) - b(p[0]))
    return m, b(p[1]) - m * b(p[0])
nah = lambda x, y, tol=1e-6: abs(float(x) - float(y)) <= tol

def luft(s, f, p, ok):
    m, c = gerade((0, s['b']), (s['tg'], s['pg'])); l = lambda t: m * t + c
    ok([b(x) for x in f['gleichung']] == [m, c], 'Gleichung'); ok(l(b(f['warnung'])) == s['pw'], 'Alarm')
    ok(nah(f['akku'], -c / m - b(s['d']) / b(s['c'])), 'Akku')
    ende, jetzt = s['A'] + s['w'], l(s['t0'])
    ok(p['E1'] == max(x for x in range(1, 1000) if jetzt - F(x, 100) * (ende - s['t0']) >= s['R']) / 100, 'E1')
    m2, c2 = gerade((s['t3'], s['p3']), (s['t4'], s['p4'])); n = lambda t: m2 * t + c2
    ok(b(f['tempo']) == -m2, 'Tempo'); ok(b(f['schicht']) == n(0) - n(4), 'Schicht'); ok([b(x) for x in f['neu']] == [m2, c2], 'neue Gleichung'); ok(b(f['ende']) == n(ende), 'Ende')
    gut = [x for x in range(s['t4'], ende + 1) if n(x) - b(s['q']) * (ende - x) >= s['R']]
    ok(p['E2'] == (max(gut) if s['lage'] == 'leck' else min(gut)), 'E2')

def rendezvous(s, f, p, ok):
    k = lambda t: s['h'] - b(s['v']) * t
    ok(k(b(f['eintauchen'])) == 0, 'Eintauchen')
    m, c = gerade((0, s['bd']), (s['tn'], b(s['bd']) + b(s['md']) * s['tn'])); t, y = f['begegnung']
    ok(b(f['drohne']) == m and k(t) == m * t + c == b(y), 'Drohne')
    for spruch, n in zip('ABC', f['funk']): ok(1 <= n <= 4, 'Funk ' + spruch)
    mu, bu = gerade((s['t1'], s['h1']), (s['t2'], s['h2'])); da = (-s['D'] - bu) / mu
    ok(nah(k(da - b(p['E1'])), -s['D'], float(s['v']) * .051), 'E1')
    u = lambda t: b(s['hu']) + s['dir'] * b(s['s']) * t
    ok(b(f['hoehe']) == u(s['th']), 'Höhe')
    hinten = lambda v, t: (u(t) - (b(s['hk']) + s['dir'] * b(v) * t)) * s['dir']
    ok(sorted(f['nie']) == [q['nr'] for q in s['prog'] if (u(10**6) - (b(s['hk']) + b(q['m']) * 10**6)) * s['dir'] > 0], 'nie')
    ok(b(f['abstand']) == abs(b(s['hu']) - b(s['hk'])), 'Abstand'); ok(hinten(s['v6'], f['einholen']) == 0, 'Einholen')
    grenze = (-b(s['G']) - b(s['hu'])) / (s['dir'] * b(s['s']))
    ok(grenze > 0 and nah(p['E2'], next(x for x in range(1, 10**5) if hinten(F(x, 10), grenze) <= 0) / 10), 'E2')

def auftauchen(s, f, p, ok):
    tp = 4 if s['H'] % 2 else 6; ok(b(f['anfang']) == -s['H'] + sum([b(s['vB'])] * tp), 'Höhe nach einigen Minuten')
    A = gerade((s['a1'], s['hA1']), (s['a2'], s['hA2'])); t, y = f['ueberholen']
    ok([b(x) for x in f['planA']] == list(A), 'Plan A'); ok(nah(A[0] * F(f['oben']) + A[1], 0, 1e-6), 'oben')
    ok(A[0] * t + A[1] == b(s['vB']) * t - s['H'] == b(y), 'Überholen')
    a = F(s['L1'] - s['L0'], s['n']); rest = lambda v: s['L0'] - a * (s['H'] / v + s['p'])
    ok(nah(p['E1'], next(x for x in range(1, 10**5) if rest(F(x, 10)) >= s['R']) / 10), 'E1')
    h = gerade((0, s['hz']), (s['D0'], s['H0'])); ok([b(x) for x in f['sinkflug']] == list(h), 'Sinkflug'); ok(b(f['steil']) == h[0] * 100, 'steil'); ok(s['D0'] > 100, 'Sinkflug länger als 100 m')
    ok(b(f['hindernis']) == h[0] * s['dm'] + h[1], 'Hindernis'); ok(h[0] * f['stelle'] + h[1] == s['yq'], 'Stelle')
    insel = s['hindernis'] == 'insel'; hoehe = lambda x: s['hz'] + F(s['H0'] - s['hz'], x) * s['dm']
    frei = lambda x: hoehe(x) >= s['hm'] + s['ab'] if insel else hoehe(x) <= s['hm'] - s['ab']
    B = [x for x in range(s['dm'] + 1, 4 * int(s['D0']) + 2) if frei(x)]
    ok(abs(p['E2'] - (max(B) if insel else min(B))) <= 1, 'E2'); ok(not frei(int(s['D0'])), 'üblicher Sinkflug reicht nicht')

for name, pruefe in (('luft', luft), ('rendezvous', rendezvous), ('auftauchen', auftauchen)):
    L = alle.get('unter-null-1/' + name, [])
    for p in L:
        pruefe(p['s'], {q['id']: q['soll'] for q in p['fragen']}, p, lambda x, was, wo=p['wo']: x or fehler.append(wo + ' ' + was))
    print(name, len(L), 'Partien nachgerechnet')
print(len(fehler), 'Fehler', *fehler[:12], sep='\n')
sys.exit(bool(fehler))
