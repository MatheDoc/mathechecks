"""Spielt die Kapitel in Edge ohne Fenster durch und misst jeden Bildschirm bei 1366 x 768 (kein Scrollen). Ordner ab dem Hauptordner angeben.
python pruefe_bild.py [ordner ...]            ohne Ordner alle Kapitel auf dem Baustein, höchstens drei Fenster zugleich
python pruefe_bild.py --spiel ordner ...      Startseite, Schlösser und Speichern eines Planspiels (pruefe_spiel.html)
python pruefe_bild.py --bilder ziel ordner    von jedem Schritt eine Aufnahme nach ziel"""
import json, os, subprocess, sys, tempfile, threading
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
HIER = Path(__file__).resolve().parent
WURZEL = HIER.parents[1]   # Hauptordner: Kapitel liegen unter planspiele/ und docs/prototypen/
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' if os.name == 'nt' else os.environ.get('BROWSER_BIN', '/opt/pw-browsers/chromium')
MATHJAX = os.environ.get('MATHJAX')   # Ordner es5 des npm-Pakets mathjax@3, falls das CDN nicht erreichbar ist
tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)

def edge(*arg):
    return [EDGE, '--headless=new', *([] if os.name == 'nt' else ['--no-sandbox']), '--disable-gpu', '--no-first-run', f'--user-data-dir={tempfile.mkdtemp(dir=tmp.name)}', *arg]

def bilder(ziel, ordner):
    ziel = Path(ziel).resolve()
    ziel.mkdir(parents=True, exist_ok=True)
    seite, name = (WURZEL / ordner / 'index.html').as_uri(), Path(ordner).name
    # Startseite, jeder Schritt gut und schlecht vorbelegt, Meldungen (ohne &gelesen) vor den Schritten 5 und 7
    auf = [('start', '')] + [(f'{n:02}-{art}', f'&gelesen{zusatz}#schritt={n}') for n in range(15) for art, zusatz in (('gut', ''), ('falsch', '&falsch')) if art == 'gut' or n in (6, 7, 11, 12, 13)]
    auf += [(f'{n:02}-meldung', f'#schritt={n}') for n in (5, 7, 8, 9)]
    def eins(a):
        subprocess.run(edge('--window-size=1366,768', '--hide-scrollbars', '--virtual-time-budget=9000', f'--screenshot={ziel / (name + "-" + a[0] + ".png")}', f'{seite}?fast&frei{a[1]}'), capture_output=True, timeout=60)
    with ThreadPoolExecutor(3) as p:
        list(p.map(eins, auf))
    print(len(list(ziel.glob(name + '-*.png'))), 'Aufnahmen in', ziel)

def spiele(ordner, seite='pruefe_bild'):
    erg, da = {}, defaultdict(threading.Event)
    teile = 3 if seite == 'pruefe_bild' else 1   # jedes Kapitel in drei Teilen, damit die drei Fenster gleichmäßig zu tun haben
    auftraege = [(o, i) for o in ordner for i in range(teile)]
    class Server(SimpleHTTPRequestHandler):
        def __init__(self, *a):
            super().__init__(*a, directory=str(WURZEL))
        def do_GET(self):
            if MATHJAX and self.path.startswith('/mj/'):
                d = Path(MATHJAX + self.path[3:]).read_bytes(); art = 'font/woff' if self.path.endswith('woff') else 'text/javascript'
            elif MATHJAX and self.path.split('?')[0].endswith('kapitel-baustein/kapitel.js'):
                d = (WURZEL / 'planspiele/kapitel-baustein/kapitel.js').read_text(encoding='utf-8').replace('https://cdn.jsdelivr.net/npm/mathjax@3/es5/', '/mj/').encode(); art = 'text/javascript; charset=utf-8'
            else:
                return super().do_GET()
            self.send_response(200); self.send_header('Content-Type', art); self.send_header('Content-Length', str(len(d))); self.end_headers(); self.wfile.write(d)
        def do_POST(self):
            name = self.path.split('?')[1]
            erg[name] = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
            self.send_response(200)
            self.end_headers()
            da[name].set()
        def log_message(self, *a):
            pass
    ThreadingHTTPServer.request_queue_size = 64   # sonst gehen beim gleichzeitigen Laden Anfragen verloren
    srv = ThreadingHTTPServer(('127.0.0.1', 0), Server)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    def fenster(auftrag):
        o, i = auftrag
        p = subprocess.Popen(edge('--window-size=1400,900', '--remote-debugging-port=0', f'http://127.0.0.1:{srv.server_port}/planspiele/kapitel-baustein/{seite}.html?kapitel={o}&teil={i}&teile={teile}'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        da[f'{o}/{i}'].wait(400)
        p.kill()
        p.wait()
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(fenster, auftraege))
    schlecht = len(erg) < len(auftraege)
    for o in ordner:
        L = [erg[k] for k in (f'{o}/{i}' for i in range(teile)) if k in erg]
        if len(L) < teile:
            print(o, 'ZEITLIMIT in', teile - len(L), 'von', teile, 'Fenstern')
        if not L:
            continue
        if seite != 'pruefe_bild':
            print(f"{o}: {L[0]['gut']} Prüfungen bestanden, {len(L[0]['fehler'])} Fehler, höchster Bildschirm {L[0]['max']} px", *L[0]['fehler'], sep='\n     ')
            schlecht = schlecht or bool(L[0]['fehler'])
            continue
        v = {k: max(e[k] for e in L) if k == 'max' else sum(e[k] for e in L) if k in ('partien', 'bilder', 'luecken') else [x for e in L for x in e[k]] for k in L[0] if k != 'punkte'}
        v['punkte'] = {p: sum(e['punkte'].get(p, 0) for e in L) for p in sorted({p for e in L for p in e['punkte']})}
        print(f"{o}: {v['partien']} Partien, {v['bilder']} Bildschirme, höchster {v['max']} px, Punkte {v['punkte']}" + (f", {v['luecken']} mit fehlender Matrixspalte" if v['luecken'] else ''))
        for k in ('hoch', 'breit', 'text', 'fehler'):
            if v[k]:
                schlecht = True
                print('  ', k, len(v[k]), *v[k][:12], sep='\n     ')
    return schlecht

arg = sys.argv[1:]
if arg[:1] == ['--bilder']:
    bilder(arg[1], arg[2])
elif arg[:1] == ['--spiel']:
    sys.exit(spiele([a.strip('/') for a in arg[1:]], 'pruefe_spiel'))
else:
    alle = sorted(p.parent.relative_to(WURZEL).as_posix() for w in ('planspiele/*/*/index.html', 'docs/prototypen/*/index.html') for p in WURZEL.glob(w) if 'Kapitel.starte(' in (h := p.read_text(encoding='utf-8')) or 'K.starte(' in h)
    sys.exit(spiele([a.strip('/') for a in arg] or alle))
