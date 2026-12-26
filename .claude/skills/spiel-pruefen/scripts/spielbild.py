"""Zeigt einen Bildschirm eines Spiels so, wie ihn ein Spieler sieht, und misst ihn aus.

Lädt die Seite in Edge ohne Fenster, führt optional Bedienschritte aus (Felder füllen, klicken)
und schreibt in den Ausgabeordner:

  <name>.png        Bildschirmfoto im Fenster (Standard 1366 x 768, Schul-Laptop)
  <name>-ganz.png   ganze Seite, falls sie höher ist als das Fenster
  <name>.txt        sichtbarer Text
  <name>.json       Messwerte: Schriftgrößen, Wörter, Bedienelemente unter dem Fensterrand,
                    Überläufe, leere Diagramme, ungesetzte Formeln, Skriptfehler

Aufruf aus dem Repo-Wurzelverzeichnis:

  python .claude/skills/spiel-pruefen/scripts/spielbild.py "planspiele/velotec-1/lehrjahr/index.html?fast&seed=7&wahl=kolibri#schritt=1" --out <ordner> --name plan1
  python ... "planspiele/velotec-1/lehrjahr/index.html?fast&seed=7&wahl=kolibri#schritt=1" --schritte schritte.json --out <ordner> --name bericht1

schritte.json ist eine Liste, die der Reihe nach ausgeführt wird:
  {"setze": "#e-x", "wert": "8,7"}     Feld füllen (löst input und change aus)
  {"klick": "[data-act=los]"}          klicken
  {"klick": "button", "text": "Zum Quartalsbericht"}   klicken nach Beschriftung
  {"zeiger": "#cp", "x": 0.6, "y": 0.5}   Zeiger über ein Element bewegen (Anteil der Breite und Höhe)
  {"warte": 3000}                      Millisekunden warten (z. B. bis ein Lauf fertig ist)
Jeder Aufruf beginnt mit der frisch geladenen Seite; wer weiterspielt, hängt Schritte an.
Zufall ist je Aufruf derselbe (--zufall), damit Foto und Messung dasselbe zeigen.
"""
import argparse
import base64
import functools
import html as html_mod
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[4]
EDGE_ORTE = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]

# Wird in jede ausgelieferte HTML-Seite gesetzt: Fehler sammeln, Zufall festlegen.
VORSPANN = """<script>
window.__fehler = [];
window.addEventListener('error', e => window.__fehler.push(String(e.message || e)));
/* Ohne Fenster kommen keine Bildtakte: Animationen über die Uhr antreiben, damit Läufe ablaufen. */
window.requestAnimationFrame = fn => setTimeout(() => fn(performance.now()), 16);
window.cancelAnimationFrame = id => clearTimeout(id);
window.addEventListener('unhandledrejection', e => window.__fehler.push('Promise: ' + String(e.reason)));
(function () { let s = __SAAT__ >>> 0; Math.random = function () { s = (s + 0x6D2B79F5) >>> 0; let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
</script>"""

RAHMEN = r"""<!doctype html><meta charset="utf-8"><title>lädt</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#fff}iframe{border:0;width:100vw;height:100vh;display:block}#out{display:none}</style>
<iframe id="f"></iframe><pre id="out"></pre>
<script>
const ZIEL = __ZIEL__, SCHRITTE = __SCHRITTE__, ENDE = __ENDE__;
const warte = ms => new Promise(r => setTimeout(r, ms));
const f = document.getElementById('f'), protokoll = [];
async function schritte(d) {
  for (const s of SCHRITTE) {
    if (s.warte) { await warte(s.warte); continue; }
    const sel = s.setze || s.klick || s.zeiger;
    let el = s.text ? [...d.querySelectorAll(sel)].find(e => e.textContent.trim().includes(s.text)) : d.querySelector(sel);
    if (!el) { protokoll.push('nicht gefunden: ' + JSON.stringify(s)); continue; }
    if (s.zeiger) { const r = el.getBoundingClientRect(); el.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: r.left + r.width * (s.x ?? 0.5), clientY: r.top + r.height * (s.y ?? 0.5) })); await warte(200); continue; }
    if (s.setze) { el.focus(); el.value = s.wert; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
    else { if (el.disabled) protokoll.push('gesperrt: ' + JSON.stringify(s)); el.click(); }
    await warte(400);
  }
}
function messe(w, d) {
  const vw = w.innerWidth, vh = w.innerHeight, de = d.documentElement;
  const sichtbar = el => { const cs = w.getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.05 && el.getClientRects().length > 0; };
  const groessen = {}, klein = [], formeln = [];
  let zeichen = 0;
  const tw = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());) {
    const t = n.nodeValue.replace(/\s+/g, ' ').trim(), el = n.parentElement;
    if (!t || !el || el.closest('script,style,mjx-assistive-mml') || !sichtbar(el)) continue;
    const mathe = !!el.closest('mjx-container');
    if (!mathe && /\$[^$]+\$|\\\(|\\frac/.test(t)) formeln.push(t.slice(0, 80));
    if (mathe) continue;
    const px = Math.round(parseFloat(w.getComputedStyle(el).fontSize) * 10) / 10;
    groessen[px] = (groessen[px] || 0) + t.length; zeichen += t.length;
    if (px < 14 && klein.length < 12) klein.push({ px, text: t.slice(0, 70) });
  }
  const unter14 = Object.entries(groessen).filter(([p]) => +p < 14).reduce((a, [, n]) => a + n, 0);
  const bedien = [...d.querySelectorAll('input,button,select,textarea,a[href]')].filter(sichtbar).map(el => {
    const r = el.getBoundingClientRect();
    return { was: (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.dataset && el.dataset.act ? '[data-act=' + el.dataset.act + ']' : '') + ' ' + (el.textContent || el.placeholder || '').trim().slice(0, 40)).trim(), oben: Math.round(r.top + w.scrollY), hoehe: Math.round(r.height), breite: Math.round(r.width) };
  });
  const ueber = [...d.body.querySelectorAll('*')].filter(el => sichtbar(el) && el.getBoundingClientRect().right > vw + 2).slice(0, 8)
    .map(el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
  const bilder = [...d.querySelectorAll('canvas')].filter(c => c.id !== 'kulisse').map(c => {
    const r = c.getBoundingClientRect(); let leer = null;
    try { const x = c.getContext('2d'), p = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < p.length; i += 16) if (p[i]) n++; leer = n < 20; } catch (e) { leer = 'nicht lesbar'; }
    return { id: c.id, breite: Math.round(r.width), hoehe: Math.round(r.height), oben: Math.round(r.top + w.scrollY), leer, sichtbar: sichtbar(c) };
  });
  const text = d.body.innerText.replace(/\n{3,}/g, '\n\n').trim();
  return {
    fenster: [vw, vh], seitenhoehe: Math.max(de.scrollHeight, d.body.scrollHeight), seitenbreite: de.scrollWidth,
    woerter: text.split(/\s+/).filter(Boolean).length,
    schrift: { zeichen_je_px: groessen, kleinste_px: Math.min(...Object.keys(groessen).map(Number)), anteil_unter_14px: zeichen ? Math.round(unter14 / zeichen * 100) / 100 : 0, beispiele_klein: klein },
    bedienelemente: bedien.map(b => b.was),
    bedienelemente_unter_fensterrand: bedien.filter(b => b.oben + b.hoehe > vh).map(b => b.was + ' (oben ' + b.oben + ')'),
    kleine_bedienelemente: bedien.filter(b => b.hoehe < 28 && b.hoehe > 0).map(b => b.was + ' (' + b.breite + 'x' + b.hoehe + ')').slice(0, 12),
    ragt_rechts_hinaus: ueber, diagramme: bilder, ungesetzte_formeln: formeln.slice(0, 8),
    skriptfehler: w.__fehler || [], schritte: protokoll, text
  };
}
let fertig = false;
f.addEventListener('load', async () => {
  if (fertig) return; fertig = true;
  let aus;
  try {
    await warte(1500);
    await schritte(f.contentDocument);
    await warte(ENDE);
    aus = messe(f.contentWindow, f.contentDocument);
  } catch (e) { aus = { rahmenfehler: String(e && e.stack || e), schritte: protokoll }; }
  document.getElementById('out').textContent = JSON.stringify(aus);
  document.title = 'fertig';
});
f.src = ZIEL;
</script>"""


class Handler(SimpleHTTPRequestHandler):
    rahmen = ""
    saat = 1

    def log_message(self, *a):
        pass

    def do_GET(self):
        teile = urlsplit(self.path)
        if teile.path == "/__rahmen.html":
            return self._sende(self.rahmen.encode("utf-8"))
        pfad = Path(self.translate_path(teile.path))
        if pfad.is_dir():
            pfad = pfad / "index.html"
        if pfad.suffix == ".html" and pfad.is_file():
            text = pfad.read_text(encoding="utf-8")
            vor = VORSPANN.replace("__SAAT__", str(self.saat))
            text, n = re.subn(r"(<head[^>]*>)", lambda m: m.group(1) + vor, text, count=1, flags=re.I)
            if not n:
                text = vor + text
            return self._sende(text.encode("utf-8"))
        return super().do_GET()

    def _sende(self, daten):
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(daten)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(daten)


def edge():
    for ort in EDGE_ORTE:
        if os.path.exists(ort):
            return ort
    sys.exit("Edge nicht gefunden.")


def lauf(url, breite, hoehe, budget, profil, foto=None):
    cmd = [edge(), "--headless", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--mute-audio",
           f"--user-data-dir={profil}", f"--window-size={breite},{hoehe}", f"--virtual-time-budget={budget}"]
    cmd.append(f"--screenshot={foto}" if foto else "--dump-dom")
    cmd.append(url)
    r = subprocess.run(cmd, capture_output=True, timeout=180)
    return r.stdout.decode("utf-8", "replace")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("ziel", help="Pfad ab Repo-Wurzel mit Schaltern und Sprungmarke")
    p.add_argument("--out", required=True)
    p.add_argument("--name", required=True)
    p.add_argument("--schritte", help="JSON-Datei oder JSON-Text mit Bedienschritten")
    p.add_argument("--breite", type=int, default=1366)
    p.add_argument("--hoehe", type=int, default=768)
    p.add_argument("--ende", type=int, default=2500, help="Wartezeit nach dem letzten Schritt in ms")
    p.add_argument("--zufall", type=int, default=1, help="Startwert des Zufalls")
    p.add_argument("--ohne-foto", action="store_true")
    a = p.parse_args()

    schritte = []
    if a.schritte:
        roh = a.schritte if a.schritte.lstrip().startswith("[") else Path(a.schritte).read_text(encoding="utf-8")
        schritte = json.loads(roh)
    wartezeit = sum(s.get("warte", 400) for s in schritte)
    budget = 6000 + wartezeit + a.ende

    aus = Path(a.out)
    aus.mkdir(parents=True, exist_ok=True)
    ziel = "/" + a.ziel.lstrip("/").replace("\\", "/")
    Handler.saat = a.zufall
    Handler.rahmen = (RAHMEN.replace("__ZIEL__", json.dumps(ziel)).replace("__SCHRITTE__", json.dumps(schritte))
                      .replace("__ENDE__", str(a.ende)))
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_address[1]}/__rahmen.html"

    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profil:
        # Beim Auslesen ist die Seitenfläche kleiner als das Fenster, beim Foto nicht: Fenster so vergrößern, dass beide gleich sind.
        b, h = a.breite, a.hoehe
        for _ in range(2):
            dom = lauf(url, b, h, budget, profil)
            m = re.search(r'<pre id="out">(.*?)</pre>', dom, re.S)
            fenster = re.search(r'"fenster":\[(\d+),(\d+)\]', dom)
            if not fenster or (int(fenster.group(1)), int(fenster.group(2))) == (a.breite, a.hoehe):
                break
            b, h = b + a.breite - int(fenster.group(1)), h + a.hoehe - int(fenster.group(2))
        if not m or not m.group(1).strip():
            server.shutdown()
            sys.exit("Keine Messung erhalten (Seite nicht geladen oder Zeit zu knapp).")
        mess = json.loads(html_mod.unescape(m.group(1)))
        text = mess.pop("text", "")
        (aus / f"{a.name}.txt").write_text(text, encoding="utf-8")
        (aus / f"{a.name}.json").write_text(json.dumps(mess, ensure_ascii=False, indent=2), encoding="utf-8")
        if not a.ohne_foto and "rahmenfehler" not in mess:
            lauf(url, a.breite, a.hoehe, budget, profil, foto=aus / f"{a.name}.png")
            if mess.get("seitenhoehe", 0) > a.hoehe + 8:
                lauf(url, a.breite, mess["seitenhoehe"], budget, profil, foto=aus / f"{a.name}-ganz.png")
    server.shutdown()

    s = mess.get("schrift", {})
    print(f"{a.name}: {mess.get('woerter')} Wörter, Seite {mess.get('seitenhoehe')} px bei Fenster {a.hoehe} px, "
          f"kleinste Schrift {s.get('kleinste_px')} px, unter 14 px: {int(s.get('anteil_unter_14px', 0) * 100)} %")
    for schluessel, titel in [("rahmenfehler", "Rahmenfehler"), ("skriptfehler", "Skriptfehler"), ("schritte", "Schritte"),
                              ("ungesetzte_formeln", "Ungesetzte Formeln"), ("ragt_rechts_hinaus", "Ragt rechts hinaus"),
                              ("bedienelemente_unter_fensterrand", "Unter dem Fensterrand")]:
        if mess.get(schluessel):
            print(f"  {titel}: {mess[schluessel]}")
    leer = [d["id"] for d in mess.get("diagramme", []) if d.get("leer") is True or not d.get("sichtbar")]
    if leer:
        print(f"  Leere oder unsichtbare Diagramme: {leer}")


if __name__ == "__main__":
    main()
