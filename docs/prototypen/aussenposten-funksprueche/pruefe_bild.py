"""Klickt 24 ganze Partien in Edge ohne Fenster durch und misst jede Bildschirmhöhe (Grenze 768 px).
Aufruf: python pruefe_bild.py"""
import sys,subprocess,threading,tempfile,json,collections
from http.server import SimpleHTTPRequestHandler as H,ThreadingHTTPServer
from pathlib import Path
hier=Path(__file__).parent; spiel=hier.resolve(); tmp=tempfile.TemporaryDirectory(ignore_cleanup_errors=True); erg={}; n=3; da=threading.Event()
class S(H):
    def translate_path(s,p):
        p=p.split('?')[0]; return str(spiel/p[3:]) if p.startswith('/x/') else str(hier/p.lstrip('/'))
    def do_POST(s):
        erg[s.path]=json.loads(s.rfile.read(int(s.headers['Content-Length']))); s.send_response(200); s.end_headers()
        if len(erg)==n: da.set()
    def log_message(s,*a): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),S); threading.Thread(target=srv.serve_forever,daemon=True).start()
ps=[]
for t in range(n):
    d=tempfile.mkdtemp(dir=tmp.name)
    ps.append(subprocess.Popen([r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe','--headless=new','--disable-gpu','--no-first-run',f'--user-data-dir={d}','--window-size=1400,900','--remote-debugging-port=0',f'http://127.0.0.1:{srv.server_port}/pruefe_bild.html?teil={t}'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL))
print('fertig' if da.wait(70) else 'ZEITLIMIT')
for p in ps: p.kill(); p.wait()
for k,v in erg.items(): print(k,'gemessen',v['n'],'max',v['max'],'\n zu hoch',v['hoch'],'\n Text',v['text'],'Fehler',v['fehler'][:4],'\n',v['bilanz'])
