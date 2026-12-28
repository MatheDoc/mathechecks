"""Schreibt daten.js für den Entwurf der Startseite aus _data/checks.json. Aufruf im Repo-Wurzelordner."""
import json, re, pathlib
W = pathlib.Path('_data/warmup')
d = json.load(open('_data/checks.json', encoding='utf-8'))
d = d if isinstance(d, list) else sum(d.values(), [])
lbs = {}
for c in d:
    lb = lbs.setdefault(c['Lernbereich'], {'gebiet': c['Gebiet'], 'slug': c['Lernbereich'], 'name': c['LernbereichAnzeigename'].replace(' - ', ': '), 'checks': []})
    nr = c['Nummer']
    warm = any((W / c['Gebiet'] / c['Lernbereich']).glob(f'{nr:02d}-*.yml'))
    lb['checks'].append({'nr': nr, 'name': c['Schlagwort'], 'kann': re.sub(r'[$\\{}]', '', c['Ich kann']),
                         'start': 'video' if c.get('video') else 'warmup' if warm else 'skript'})
for lb in lbs.values():
    lb['checks'].sort(key=lambda c: c['nr'])
pathlib.Path(__file__).with_name('daten.js').write_text(
    '// erzeugt von daten.py\nconst LERNBEREICHE = ' + json.dumps(list(lbs.values()), ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
from collections import Counter
print(len(lbs), len(d), Counter(c['start'] for l in lbs.values() for c in l['checks']))
