"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B

ROH = ['Erz', 'Eis', 'Silikat']
TEILE = [('Träger', 'Träger'), ('Zelle', 'Zellen'), ('Paneel', 'Paneele')]

def mal(A, C):
    return [[sum(A[i][k] * C[k][j] for k in range(len(C))) for j in range(len(C[0]))] for i in range(len(A))]

def je_modul(s, kR):
    """Kosten je Modul über RE = RZ·ZE, nicht über die Kosten je Bauteil"""
    RE = mal(s['RZ'], s['ZE'])
    return [a + b + c for a, b, c in zip(mal([kR], RE)[0], mal([s['kZ']], s['ZE'])[0], s['kE'])]

def je_teil(s, kR):
    return [a + b for a, b in zip(mal([kR], s['RZ'])[0], s['kZ'])]

def zahlen(text):
    return [int(x.replace('\u00a0', '')) for x in re.findall(r'\d+(?:\u00a0\d{3})*', text)]

def soll(s, fid, frage):
    """Antwort nur aus Rohdaten und dem Wortlaut der Frage"""
    neu = [x + s['d'] for x in s['kR']]
    kv, kv2, m, m2, p0 = je_modul(s, s['kR']), je_modul(s, neu), s['m'], s['m2'], s['p0']
    RE = mal(s['RZ'], s['ZE'])
    gewicht = [sum(z[j] for z in RE) for j in (0, 1)]
    bedarf = [z[0] * m2[0] + z[1] * m2[1] for z in s['ZE']]
    n = zahlen(frage)
    r = next((i for i, x in enumerate(ROH) if x in frage), None)
    k = next((i for i, x in enumerate(TEILE) if x[0] in frage), None)
    teil = lambda preise: sum(s['RZ'][i][k] * preise[i] for i in range(3))
    return {
        'fuhre': lambda: n[0] * s['kR'][r],
        'schicht': lambda: n[0] * s['kZ'][k],
        'festpreis': lambda: n[0] * p0,
        'montage': lambda: s['kE'][0] * m[0] + s['kE'][1] * m[1],
        'material': lambda: teil(s['kR']),
        'bauteil': lambda: teil(s['kR']) + s['kZ'][k],
        'stueck': lambda: kv[0],
        'alle': lambda: n[0] * kv[0],
        'spanne': lambda: n[0] - kv[0],
        'spannen': lambda: n[0] * (p0 - kv[0]),
        'gesamt': lambda: kv[0] * m[0] + kv[1] * m[1],
        'labore': lambda: n[0] * kv[1],
        'rest': lambda: m[0] * (p0 - kv[0]) + m[1] * (n[0] - kv[1]),
        'anzahl': lambda: bedarf[k],
        'aufschlag': lambda: abs(teil(neu) - teil(s['kR'])),
        'luft': lambda: round(B(n[0] - kv2[1], gewicht[1]) * 100 + B(1, 10**9)) / 100,
        'frachtgeld': lambda: abs(s['d']) * (gewicht[0] * m2[0] + gewicht[1] * m2[1]),
        'eigen': lambda: teil(neu) + s['kZ'][k],
        'rechnung': lambda: s['A'][k] * bedarf[k],
    }[fid]()

def tex(g):
    """TeX-Gleichung aus ganzen Zahlen, auch mit Zeilen und Spalten, als Python-Term je Seite; sonst None"""
    g = g.replace('\\,', '').replace('\\cdot', '*').replace(':', '/').replace(' ', '')
    return g if '=' in g and re.fullmatch(r'[\d+\-*/()=]+', g) else None

fehler = gleichungen = 0
daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    kv, m, neu = je_modul(s, s['kR']), s['m'], [x + s['d'] for x in s['kR']]
    # Der Auftrag lohnt sich, wenn er mindestens so viel bringt wie ablehnen: nach dem Preis auflösen
    halle = s['F'] if s['halle'] == 'auftrag' else 0
    grenze = B(m[0] * kv[0] + m[1] * kv[1] + halle - m[0] * s['p0'], m[1])
    eigen, bedarf = je_teil(s, neu), [z[0] * s['m2'][0] + z[1] * s['m2'][1] for z in s['ZE']]
    paare = [(f[0], f[1], soll(s, f[0], f[2])) for f in s['fragen']]
    paare += [('Grenze', round(s['grenze'], 6), round(float(grenze), 6)), ('Zukauf', s['zukauf'], [b if a < e else 0 for a, e, b in zip(s['A'], eigen, bedarf)]),
              ('Kosten', s['kosten'], sum(min(a, e) * b for a, e, b in zip(s['A'], eigen, bedarf)))]
    # Bruch im Bericht
    kopf, zaehler, nenner = re.search(r'\$([\d\\,]+)\+\\frac\{([^}]*)\}\{(\d+)\}', s['rechnung'][0]).groups()
    paare.append(('Bruch im Bericht', B(int(kopf.replace('\\,', ''))) + B(eval(zaehler.replace('\\,', '')), int(nenner)), grenze))
    # Rechenwege: jede Gleichung aus ganzen Zahlen und die Zeile mit den Kosten je Bauteil
    for f in s['fragen']:
        for g in re.findall(r'\$([^$]+)\$', f[3]):
            if 'pmatrix' in g:
                v = [[int(x.replace('\\,', '')) for x in z.split('&')] for z in re.findall(r'begin\{pmatrix\}(.*?)\\end', g)]
                paare.append((f[0] + ' Rechenweg Bauteile', v[2], [a + b for a, b in zip(mal([v[0]], s['RZ'])[0], v[1])]))
                gleichungen += 1
            elif tex(g):
                werte = [eval(x) for x in tex(g).split('=')]
                paare.append((f[0] + ' Rechenweg ' + g, werte[0], werte[-1]))
                gleichungen += 1
    for name, ist, richtig in paare:
        if ist != richtig:
            fehler += 1
            print('FEHLER', name, ist, richtig) if fehler < 25 else None
print(len(daten), 'Partien nachgerechnet, dazu', gleichungen, 'Gleichungen in den Rechenwegen,', fehler, 'Fehler')
sys.exit(fehler > 0)
