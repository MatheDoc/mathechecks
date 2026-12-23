"""Spielt die Kapitel in Edge ohne Fenster durch und misst jeden Bildschirm bei 1366 x 768 (kein Scrollen).
python pruefe_bild.py [ordner ...]            ohne Ordner alle Prototypen auf dem Baustein
python pruefe_bild.py --bilder ziel ordner    stattdessen von jedem Schritt eine Aufnahme nach ziel"""
import json, subprocess, sys, tempfile, threading
from concurrent.futures import ThreadPoolExecutor
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

sys.stdout.reconfigure(encoding='utf-8')
HIER = Path(__file__).resolve().parent
WURZEL = HIER.parent
EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)

def edge(*arg):
    return [EDGE, '--headless=new', '--disable-gpu', '--no-first-run', f'--user-data-dir={tempfile.mkdtemp(dir=tmp.name)}', *arg]

def bilder(ziel, ordner):
    ziel = Path(ziel).resolve()
    ziel.mkdir(parents=True, exist_ok=True)
    seite = (WURZEL / ordner / 'index.html').as_uri()
    # Startseite, jeder Schritt gut und schlecht vorbelegt, Meldungen (ohne &gelesen) vor den Schritten 5 und 7
    auf = [('start', '')] + [(f'{n:02}-{art}', f'&gelesen{zusatz}#schritt={n}') for n in range(13) for art, zusatz in (('gut', ''), ('falsch', '&falsch')) if art == 'gut' or n in (6, 11, 12)]
    auf += [(f'{n:02}-meldung', f'#schritt={n}') for n in (5, 7)]
    def eins(a):
        subprocess.run(edge('--window-size=1366,768', '--hide-scrollbars', '--virtual-time-budget=9000', f'--screenshot={ziel / (ordner + "-" + a[0] + ".png")}', f'{seite}?fast{a[1]}'), capture_output=True, timeout=60)
    with ThreadPoolExecutor(4) as p:
        list(p.map(eins, auf))
    print(len(list(ziel.glob(ordner + '-*.png'))), 'Aufnahmen in', ziel)

def spiele(ordner):
    erg, da = {}, threading.Event()
    class Server(SimpleHTTPRequestHandler):
        def __init__(self, *a):
            super().__init__(*a, directory=str(WURZEL))
        def do_POST(self):
            erg[self.path.split('?')[1]] = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
            self.send_response(200)
            self.end_headers()
            if len(erg) == len(ordner):
                da.set()
        def log_message(self, *a):
            pass
    ThreadingHTTPServer.request_queue_size = 64   # sonst gehen beim gleichzeitigen Laden Anfragen verloren
    srv = ThreadingHTTPServer(('127.0.0.1', 0), Server)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    ps = [subprocess.Popen(edge('--window-size=1400,900', '--remote-debugging-port=0', f'http://127.0.0.1:{srv.server_port}/kapitel-baustein/pruefe_bild.html?kapitel={o}'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) for o in ordner]
    da.wait(150)
    for p in ps:
        p.kill()
        p.wait()
    schlecht = len(erg) < len(ordner)
    for o in ordner:
        v = erg.get(o)
        if not v:
            print(o, 'ZEITLIMIT')
            continue
        print(f"{o}: {v['partien']} Partien, {v['bilder']} Bildschirme, höchster {v['max']} px, Punkte {v['punkte']}")
        for k in ('hoch', 'breit', 'text', 'fehler'):
            if v[k]:
                schlecht = True
                print('  ', k, len(v[k]), *v[k][:12], sep='\n     ')
    return schlecht

arg = sys.argv[1:]
if arg[:1] == ['--bilder']:
    bilder(arg[1], arg[2])
else:
    sys.exit(spiele(arg or sorted(p.parent.name for p in WURZEL.glob('*/index.html') if 'kapitel-baustein/' in p.read_text(encoding='utf-8'))))
