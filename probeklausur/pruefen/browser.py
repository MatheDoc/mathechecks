"""Prüft die Oberfläche im Browser: Skript- und Formelfehler, Seitenbreite, zu breite Formeln.

python pruefen/browser.py <lernbereich> [<zweiter>] [--bilder <ordner>]
z. B. python pruefen/browser.py marktgleichgewicht-vertiefung marktgleichgewicht-grundlagen   Erwartet: überall 0
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

a = argparse.ArgumentParser()
a.add_argument("lernbereiche", nargs="+")
a.add_argument("--bilder", type=Path)
a = a.parse_args()
URL = (Path(__file__).resolve().parent.parent / "index.html").as_uri()
ALLE = """()=>{const s=new Set(PROBEKLAUSUR.lernbereiche.flatMap(l=>l.checks.map(c=>c.id)));Klausur.erstelle=()=>{
const l=Klausur._intern.kandidaten(PROBEKLAUSUR.aufgaben,s,'beides');return{aufgaben:l,punkte:1,minuten:5,dabei:s}}}"""
BREIT = """()=>[...document.querySelectorAll('#blatt mjx-container')].map(m=>{const s=m.closest('section'),
d=m.getAttribute('display')==='true',p=m.closest('.ta > div, section');
const u=d?m.scrollWidth-m.clientWidth:Math.round(m.getBoundingClientRect().right-p.getBoundingClientRect().right);
return u>1?[s.querySelector('h3').textContent+(d?' abgesetzt':' im Text'),u,m.closest('.loesung')?'Lösung':'Text']:null}).filter(Boolean)"""

with sync_playwright() as p:
    try:
        b = p.chromium.launch()
    except Exception:
        b = p.chromium.launch(channel="msedge")
    fehler = []
    for w in (1280, 390):
        def seite():
            pg = b.new_page(viewport={"width": w, "height": 900})
            pg.on("pageerror", lambda e: fehler.append(str(e)))
            pg.goto(URL)
            return pg

        def ansehen(pg):
            pg.evaluate("document.querySelector('#aufbau [data-tut=ansehen]').click()")
            pg.click("[data-tut=loesungen]")
            pg.wait_for_timeout(5000)

        pg = seite()
        for lb in a.lernbereiche:
            pg.click(f'[data-alle="{lb}"]')
        ansehen(pg)
        print(w, "Auswahl: Formelfehler", pg.locator("mjx-merror").count(), "Seite zu breit um",
              pg.evaluate("document.documentElement.scrollWidth-innerWidth"))
        if a.bilder:
            pg.screenshot(path=a.bilder / f"klausur-{w}.png", full_page=True)
        pg = seite()
        pg.evaluate(ALLE)
        pg.click("[data-mittel=beides]")
        ansehen(pg)
        breit = pg.evaluate(BREIT)
        print(w, "alle Aufgaben: Formelfehler", pg.locator("mjx-merror").count(), "zu breite Formeln", len(breit))
        for x in breit:
            print("  ", x)
    print("Skriptfehler:", fehler or 0)
    b.close()
