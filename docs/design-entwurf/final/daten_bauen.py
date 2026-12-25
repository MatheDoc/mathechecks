"""Zieht die echten Inhalte von „Quadratische Funktionen“ für den Entwurf nach daten.js (aus dem Hauptordner aufrufen)."""
import json, re, pathlib, yaml
W = pathlib.Path(__file__).resolve().parents[3]
LB = 'quadratische-funktionen'
lade = lambda p: json.loads((W / p).read_text(encoding='utf-8'))
mathe = lambda s: re.sub(r'\\\((.*?)\\\)', r'$\1$', s)
ERLAUBT = {None, 'tabelle', 'polynomial-curves', 'quadratic-function'}
aus = []
for c in sorted((c for c in lade('_data/checks.json') if c['Lernbereich'] == LB), key=lambda c: c['Nummer']):
    n = c['Nummer']
    pool = lade(f'aufgaben/exports/json/analysis/{LB}/{c["Sammlung"]}.json')
    aufg = []
    for i, a in enumerate(pool):
        spec = (a.get('visual') or {}).get('spec') or {}
        if spec.get('type') in ERLAUBT and len(aufg) < 3:
            aufg.append(dict(nr=i + 1, text=a['einleitung'], auftrag=a.get('auftrag', ''), fragen=a['fragen'], antworten=a['antworten'], bild=spec or None))
    test = lade(f'test/analysis/{LB}/analysis__{LB}__{n:02}.json')['fragen'][:5]
    wu = yaml.safe_load(next((W / f'_data/warmup/analysis/{LB}').glob(f'{n:02}-*.yml')).read_text(encoding='utf-8'))
    aus.append(dict(n=n, t=c['Schlagwort'], k=c['Ich kann'], video=c['video'], von=len(pool), tipps=[[t['cue'], t['response'], t['frage']] for t in c['Tipps']],
        aufgaben=aufg, test=[dict(f=mathe(q['frage']), a=[mathe(x) for x in q['antworten']], w=[mathe(x) for x in q['fehler']]) for q in test], warmup=wu['karten']))
(pathlib.Path(__file__).parent / 'daten.js').write_text('// Erzeugt von daten_bauen.py, nicht von Hand ändern\nconst DATEN=' + json.dumps(aus, ensure_ascii=False) + ';\n', encoding='utf-8')
import collections
print('Aufgaben', [len(a['aufgaben']) for a in aus], 'Warm-Up-Karten', [len(a['warmup']) for a in aus])
print(collections.Counter((k.get('visual') or {}).get('typ') for a in aus for k in a['warmup']), collections.Counter(s['typ'] for a in aus for k in a['warmup'] for s in k['schritte']))
print({x for a in aus for k in a['warmup'] for x in (k.get('visual') or {})}, {x for a in aus for k in a['warmup'] for s in k['schritte'] for x in s})
print([f['term'] for a in aus for k in a['warmup'] for f in (k.get('visual') or {}).get('funktionen', [])])
print([(a['n'], k['visual']) for a in aus for k in a['warmup'] if k.get('visual') and k['visual']['typ'] != 'graph'][:3])
print([a['bild'] for a in aus[1]['aufgaben']][1:], [json.dumps(x['bild'],ensure_ascii=False)[:400] for x in aus[0]['aufgaben']+aus[3]['aufgaben']])
