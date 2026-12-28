"""Rechnet die Partien von Funkstille unabhängig nach (exakte Brüche, Minute für Minute): python gegenrechnen.py zahlen.json
zahlen.json schreibt planspiele/funktionen-gemeinsam/pruefe_logik.js."""
import json, math, sys
from fractions import Fraction as F
sys.stdout.reconfigure(encoding='utf-8')
b = lambda x: F(str(x))
L, fehler = json.load(open(sys.argv[1], encoding='utf-8'))['unter-null-1/funkstille'], []
for p in L:
    s, f = p['s'], {q['id']: q['soll'] for q in p['fragen']}
    def ok(x, name):
        if not x: fehler.append(p['wo'] + ' ' + name)
    # Boot: Gerade durch die Ortungen, Notruf für Notruf ausprobiert
    m = (b(s['h2']) - b(s['h1'])) / (s['t2'] - s['t1'])
    lage = lambda t: b(s['h1']) + m * (t - s['t1'])
    ok(p['E1'] == max(x for x in range(200) if lage(x + s['w']) >= -s['G']), 'E1')
    # Sonde: Gleichung trifft alle drei Messungen
    ms, bs = map(b, f['gleichung'])
    ok(all(ms * t + bs == b(h) for t, h in zip(s['ts'], s['hs'])), 'Sonde')
    ok(b(f['sonde']) == b(s['hs'][0]) - b(s['hs'][1]), 'Weg der Sonde')
    ok(1 + b(f['druck']) / 10 == s['P'], 'Druck')
    glatt = [x['nr'] for x in s['spur'] if len({(b(x['h'][i + 1]) - b(x['h'][i])) / (x['t'][i + 1] - x['t'][i]) for i in range(3)}) == 1]
    ok(glatt == sorted(f['spuren']), 'Spuren')
    # Wachstum: Verhältnis bei doppelter Zeit
    groesse = {'Radius': lambda t: t, 'Durchmesser': lambda t: 2 * t, 'Umfang': lambda t: 2 * math.pi * t, 'Kreisfläche': lambda t: math.pi * t * t, 'Kartenfläche': lambda t: (2 * t) ** 2, 'Tempo': lambda t: 1}
    faktor = 2 if s['frageArt'] == 'linear' else 4
    ok(sorted(f['wachstum']) == [g['nr'] for g in s['gr'] if groesse[g['name']](6) / groesse[g['name']](3) == faktor], 'Wachstum')
    ok(b(f['radius']) == b(s['c']) * b(s['z1']), 'Radius'); ok(b(s['c']) * b(f['riff']) == b(s['c']) * (b(s['z1']) + 2), 'Riff'); ok(math.isclose(f['flaeche'], math.pi * f['radius'] ** 2), 'Fläche')
    zeit = b(s['u']) + F(s['S'], s['V'])
    gebiet = math.pi * float(b(s['c']) * zeit) ** 2
    ok(p['E2'] == next(n for n in range(1, 200) if n * s['A0'] >= gebiet), 'E2')
print(len(L), 'Partien nachgerechnet,', len(fehler), 'Fehler', *fehler[:10], sep='\n')
sys.exit(bool(fehler))
