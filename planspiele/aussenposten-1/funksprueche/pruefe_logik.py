"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B

def mv(A, v):
    return [sum(a * b for a, b in zip(z, v)) for z in A]

def mal(A, C):
    return [[sum(A[i][k] * C[k][j] for k in range(len(C))) for j in range(len(C[0]))] for i in range(len(A))]

ROH = ['Erz', 'Eis', 'Silikat']
TEILE = [('Träger', 'Träger'), ('Zelle', 'Zellen'), ('Paneel', 'Paneele')]
MOD = ['Wohnmodul', 'Labormodul']

def erster(namen, text):
    """Index des Namens, der im Text zuerst vorkommt"""
    da = [(text.find(n), i) for i, n in enumerate(namen) if n in text]
    return min(da)[1]

def soll(s, fid, frage):
    """Antwort nur aus Rohdaten und dem Wortlaut der Frage"""
    RZ, ZE, m, v0, v1 = s['RZ'], s['ZE'], s['m'], s['v0'], s['v1']
    RE = mal(RZ, ZE)
    # über die Bauteile, nicht über RE
    bedarf = mv(RZ, mv(ZE, m))
    satz0, satz1 = mv(RZ, mv(ZE, v0)), mv(RZ, mv(ZE, v1))
    platz = sum(a * b for a, b in zip(s['platz'], m))
    zahlen = [int(x.replace('\u00a0', '')) for x in re.findall(r'\d+(?:\u00a0\d{3})*', frage)]
    r = next((i for i, n in enumerate(ROH) if n in frage), None)
    k = next((i for i, (_, n) in enumerate(TEILE) if n in frage), None)
    j = erster(MOD, frage) if any(n in frage for n in MOD) else None
    return {
        'spalte': lambda: [z[j] for z in ZE],
        'ersatz': lambda: zahlen[0] * ZE[k][j],
        'probe': lambda: zahlen[0] * RZ[r][k],
        'gewicht': lambda: zahlen[0] * sum(z[k] for z in RZ),
        'platz': lambda: platz,
        'leer': lambda: zahlen[0] - platz,
        'fracht': lambda: zahlen[0] * platz,
        'steckt': lambda: RE[r][j],
        'mehr': lambda: RE[r][j] - RE[r][1 - j],
        'masse': lambda: sum(z[j] for z in RE),
        'teile': lambda: mv(ZE, m),
        'bedarf': lambda: bedarf[r],
        'rest': lambda: s['lager'][r] - bedarf[r],
        'satzteile': lambda: mv(ZE, v0)[k],
        'satzroh': lambda: satz0[r],
        'satzplatz': lambda: sum(a * b for a, b in zip(s['platz'], v0)),
        'saetze': lambda: s['T0'][r] // satz0[r],
        'zuviel': lambda: zahlen[0] * satz0[r] - s['T0'][r],
        'danach': lambda: s['T1'][r] - zahlen[0] * satz1[r],
        'vorab': lambda: zahlen[0] * satz1[r],
    }[fid]()

fehler = spalten = 0
daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    bedarf, satz1 = mv(s['RZ'], mv(s['ZE'], s['m'])), mv(s['RZ'], mv(s['ZE'], s['v1']))
    satz0 = mv(s['RZ'], mv(s['ZE'], s['v0']))
    q = [B(t, b) for t, b in zip(s['T1'], satz1)]
    paare = [(f[0], f[1], soll(s, f[0], f[2])) for f in s['fragen']]
    paare += [('Fehlmenge', s['fehlt'], [max(0, b - l) for b, l in zip(bedarf, s['lager'])]),
              ('Zusage', s['soll'], min(q).__floor__()), ('Engpass', s['eng'], q.index(min(q))),
              ('vorher', s['vorher'], min(B(t, b) for t, b in zip(s['T0'], satz0)).__floor__())]
    # Fehlende Spalte: Welches Modul gemeint ist, steht nur in der Frage. Bis zur Lösung fehlt genau diese Spalte, der Rechenweg nennt sie Pfeil für Pfeil.
    fid, _, frage, weg = s['fragen'][0]
    j = erster(MOD, frage) if fid == 'spalte' else None
    paare.append(('Lücke', s['offen'], [[None if k == j else x for k, x in enumerate(z)] for z in s['ZE']]))
    if fid == 'spalte':
        im_weg = [0 if x == 'keiner' else int(x) for x in re.findall(r'(\d+|keiner) vo[nm] ', weg)]
        in_klammer = [int(x) for x in re.search(r'begin\{pmatrix\}(.*?)\\end', weg)[1].split('\\\\')]
        paare += [('Pfeile im Rechenweg', im_weg, s['fragen'][0][1]), ('Spalte im Rechenweg', in_klammer, s['fragen'][0][1])]
        spalten += 1
    # Rechenwege: jede Gleichung aus Summen und Produkten muss stimmen
    for f in s['fragen']:
        for g in re.findall(r'\$([^$]+)\$', f[3]):
            if 'pmatrix' in g or 'approx' in g:
                continue
            g = g.replace('\\cdot', '*').replace('\\,', '').replace(' ', '')
            if '=' in g and re.fullmatch(r'[\d+\-*=]+', g):
                werte = [eval(t) for t in g.split('=')]
                paare.append((f[0] + ' Rechenweg ' + g, werte[0], werte[-1]))
    for name, ist, richtig in paare:
        a, b = (x if isinstance(x, list) else [x] for x in (ist, richtig))
        if a != b:
            fehler += 1
            print('FEHLER', name, a, b) if fehler < 25 else None
print(len(daten), 'Partien nachgerechnet, darin', spalten, 'fehlende Spalten,', fehler, 'Fehler')
sys.exit(fehler > 0)
