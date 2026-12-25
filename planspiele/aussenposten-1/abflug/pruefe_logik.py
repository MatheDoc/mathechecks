"""Rechnet die Partien aus pruefe_logik.js unabhängig und exakt nach: python pruefe_logik.py zahlen.json"""
import json, re, sys
from fractions import Fraction as B

sys.stdout.reconfigure(encoding='utf-8')
ROH, MOD = ['Erz', 'Eis', 'Silikat'], ['Wohn', 'Labor', 'Solar', 'Dock']
ZAHL = r'\d+(?:\u00a0\d{3})*'
mz = lambda a, b: sum(x * y for x, y in zip(a, b))
z = lambda text: [int(x.replace('\u00a0', '')) for x in re.findall(ZAHL, text)]
sorten = lambda text: [MOD.index(x) for x in re.findall('Wohn|Labor|Solar|Dock', text)]
rohstoff = lambda text: next(i for i, x in enumerate(ROH) if x in text)

def programme(RE, r):
    """alle Programme mit leeren Tanks: Dock und Solar durchprobieren, Wohn und Labor aus zwei Zeilen, mit der dritten prüfen"""
    paare = [(i, j) for i in range(3) for j in range(i) if RE[i][0] * RE[j][1] != RE[j][0] * RE[i][1]]
    i, j = paare[0]
    D, L = RE[i][0] * RE[j][1] - RE[j][0] * RE[i][1], []
    for t in range(min(b // a[3] for a, b in zip(RE, r)) + 1):
        for s in range(min([(b - a[3] * t) // a[2] for a, b in zip(RE, r) if a[2]]) + 1):
            p, q = r[i] - RE[i][2] * s - RE[i][3] * t, r[j] - RE[j][2] * s - RE[j][3] * t
            w, l = p * RE[j][1] - q * RE[i][1], RE[i][0] * q - RE[j][0] * p
            if w % D == 0 and l % D == 0 and w // D >= 0 and l // D >= 0:
                v = [w // D, l // D, s, t]
                if all(mz(a, v) == b for a, b in zip(RE, r)):
                    L.append(v)
    return L

def bedingung(text, k):
    """Bedingung in Worten zu einer Prüfung für ein Programm"""
    if m := re.search(r'(genauso|doppelt so|dreimal so) viele (\w+)- wie (\w+)modul', text):
        q, i, j = ['genauso', 'doppelt so', 'dreimal so'].index(m[1]) + 1, MOD.index(m[2]), MOD.index(m[3])
        return lambda v: v[i] == q * v[j]
    n = z(re.search('genau ' + ZAHL, text)[0])[0]
    return (lambda v: mz(k, v) == n) if 'Baukosten' in text else (lambda v: sum(v) == n)

def soll(s, L, fid, f):
    RE, g, k = s['RE'], s['g'], s['k']
    n, mit = z(f), {v[3]: v for v in L}
    t = n[0] if n else 1
    stueck = lambda: [(int(a), MOD.index(b)) for a, b in re.findall(r'(\d+) (Wohn|Labor|Solar|Dock)modul', f)]
    if fid == 'verbrauch':
        return [stueck()[0][0] * RE[rohstoff(f)][stueck()[0][1]]]
    if fid == 'gewicht':
        return [sum(x[sorten(f)[0]] for x in RE)]
    if fid == 'ladung':
        return [sum(a * g[b] for a, b in stueck())]
    if fid in ('rest', 'bedarf'):
        i = rohstoff(f.split('Wie viel ')[1])
        weg = mz(RE[i], n[:4])
        return [s['r'][i] - weg if fid == 'rest' else weg]
    if fid == 'leer':
        return mit[t][:3]
    if fid == 'tausch':
        i = sorten(f.split('Wie viele ')[1])[0]
        d = (L[1][i] - L[0][i]) * t
        return [d if f.endswith('mehr?') else -d]
    if fid == 'bereich':
        return [min(mit), max(mit)]
    if fid in ('wert', 'baukosten', 'anzahl'):
        return [mz({'wert': g, 'baukosten': k, 'anzahl': [1] * 4}[fid], mit[t])]
    if fid == 'haendler':
        ok = bedingung(f, k)
        return next(v for v in L if ok(v))
    if fid == 'platz':
        i, x = sorten(f)[0], n[0] if n else 1
        T = [v[3] for v in L if v[i] >= x]
        return [max(T) if 'höchstens' in f else min(T)]

def term(tex, t=0):
    """Wert eines TeX-Terms mit eingesetztem t"""
    x = tex.replace('\\,', '').replace(' ', '')
    x = re.sub(r'(\d*)\\frac\{(\d+)\}\{(\d+)\}', lambda m: f"(@{m[1] or 0})+@{m[2]},{m[3]}))", x)
    x = re.sub(r'(\d)([t(])', r'\1*\2', x).replace('@', 'B(')
    if not re.fullmatch(r'[\d+\-*(),Bt]+', x):
        raise ValueError(tex)
    return eval(x, {'B': B, 't': t})

def wege(text, s, L):
    """prüft jede Formel eines Rechenwegs, gibt (Zahl der Prüfungen, falsche) zurück"""
    F, n, falsch = [f.replace('\\cdot ', '*') for f in re.findall(r'\$([^$]+)\$', text)], 0, []
    for i, f in enumerate(F):
        nach = re.fullmatch(r't(=|\\le |\\ge )(-?[\d\\,]*(?:\\frac\{\d+\}\{\d+\})?)', F[i + 1]) if i + 1 < len(F) else None
        if f == 't' or f.startswith('RE') or re.fullmatch(r't(=|\\le |\\ge ).*', f):
            continue
        if f.startswith('\\vec m(t)'):
            T = f.split('=', 1)[1].strip('()').split('\\mid ')
            ok = all([term(x, v[3]) for x in T] == v for v in L)
        elif '\\mid' in f:
            ok = [term(x) for x in f.strip('()').split('\\mid ')] in L
        elif m := re.fullmatch(r'(\d+)\\le t\\le (\d+)', f):
            ok = [int(m[1]), int(m[2])] == [L[0][3], L[-1][3]]
        elif re.search(r'=|\\ge', f):
            a, b = re.split(r'=|\\ge ', f)
            t = term(nach[2]) if nach and 't' in f else 0
            ok = term(a, t) == term(b, t) and ('t' not in f or nach is not None)
        elif 't' in f and '*' in f:
            ok = all(term(f, v[3]) == mz(s['k'], v) for v in L)
        elif 'Ladung bringt $' + f in text:
            ok = all(term(f, v[3]) == mz(s['g'], v) for v in L)
        else:
            ok = f.replace('\\,', '').isdigit()
        n += 1
        if not ok:
            falsch.append(f)
    return n, falsch

fehler = formeln = 0
daten = json.load(open(sys.argv[1], encoding='utf-8'))
for s in daten:
    L = sorted(programme(s['RE'], s['r']), key=lambda v: v[3])
    G = [mz(s['g'], v) for v in L]
    ok = bedingung(s['bed'], s['k'])
    paare = [(f[0], f[1], soll(s, L, f[0], f[2])) for f in s['fragen']]
    paare += [('beste Ladung', s['best'], L[G.index(max(G))]), ('schlechteste', s['schlecht'], L[G.index(min(G))]), ('Kolonie', s['zusage'], next((v for v in L if ok(v)), [-1] * 4))]
    for name, text in [(f[0], f[3]) for f in s['fragen']] + [('Bericht', w) for w in s['wege']]:
        n, falsch = wege(text, s, L)
        formeln += n
        paare += [(name + ' Rechenweg', x, 'falsch') for x in falsch]
    for name, ist, richtig in paare:
        if ist != richtig:
            fehler += 1
            print('FEHLER', name, ist, richtig) if fehler < 25 else None
print(len(daten), 'Partien nachgerechnet, dazu', formeln, 'Formeln in Rechenwegen und Berichten,', fehler, 'Fehler')
sys.exit(fehler > 0)
