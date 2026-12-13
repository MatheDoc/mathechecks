"""Arbeitsblätter rendern: PDF (mit Lösungsblatt), Übersichtsbild, optional Material für die unabhängige Prüfung.

Voraussetzung: `bundle exec jekyll build` ist gelaufen (liest `_site/`, kein Server nötig).

    python .claude/skills/arbeitsblatt-erstellen/scripts/render.py [FILTER ...] [--out DIR] [--pruefung]

FILTER: Teil der URL (z. B. `zinseszins`, `02-lgs`); ohne Filter alle Arbeitsblätter aus `_site/arbeitsblaetter.json`.
Ausgabe je Blatt in DIR (Standard: Temp-Ordner `arbeitsblatt-render`):
  <name>.pdf              gedrucktes Blatt samt Lösungsblatt
  <name>-uebersicht.png   alle Seiten verkleinert nebeneinander (Umbrüche, Leerraum auf einen Blick)
  <name>/seite-NN.png     mit --pruefung: Seitenbilder für die Prüf-Instanz
  <name>/text.txt         mit --pruefung: Text, Formeln als TeX in $…$
Meldet je Blatt Fehlerhinweise des Aufbaus (.ab-fehlerhinweis) und Konsolenfehler; beides muss leer sein.
Benötigt: playwright (mit Chromium), pymupdf, pillow.
"""
import argparse
import asyncio
import io
import json
import mimetypes
import pathlib
import tempfile
import urllib.parse

import fitz  # PyMuPDF
from PIL import Image
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[4]
SITE = ROOT / "_site"
BASE = "http://localhost:4123"

# Formeln als TeX zurückschreiben, Werkzeugleiste entfernen, Text lesen.
TEXT_JS = """
() => {
  for (const item of MathJax.startup.document.math) {
    const root = item.typesetRoot;
    if (root) root.setAttribute('data-tex', (item.display ? '$$' : '$') + item.math.trim() + (item.display ? '$$' : '$'));
  }
  const clone = document.body.cloneNode(true);
  clone.querySelectorAll('mjx-container').forEach(c => c.replaceWith(document.createTextNode(' ' + (c.getAttribute('data-tex') || '[Formel]') + ' ')));
  clone.querySelectorAll('.ab-werkzeug, script, style').forEach(e => e.remove());
  document.body.appendChild(clone);
  clone.style.position = 'absolute';
  const t = clone.innerText;
  clone.remove();
  return t;
}
"""


async def lokal(route):
    """Liefert Anfragen an BASE aus `_site/` aus."""
    pfad = urllib.parse.unquote(urllib.parse.urlparse(route.request.url).path)
    f = SITE / pfad.lstrip("/")
    if f.is_dir():
        f = f / "index.html"
    if not f.exists():
        await route.fulfill(status=404, body="")
        return
    typ = "text/javascript" if f.suffix == ".js" else (mimetypes.guess_type(str(f))[0] or "application/octet-stream")
    await route.fulfill(status=200, body=f.read_bytes(), content_type=typ)


def blattname(url):
    teile = url.split("/")
    return teile[-1].removesuffix(".html") + "-" + teile[-3]


def uebersicht(pdf, ziel, spalten=5):
    seiten = [Image.open(io.BytesIO(p.get_pixmap(dpi=40).tobytes("png"))) for p in fitz.open(pdf)]
    w, h = seiten[0].size
    bild = Image.new("RGB", (w * spalten, h * (-(-len(seiten) // spalten))), "white")
    for i, s in enumerate(seiten):
        bild.paste(s, ((i % spalten) * w, (i // spalten) * h))
    bild.save(ziel)
    return len(seiten)


def seitenbilder(pdf, ordner):
    for i, p in enumerate(fitz.open(pdf), 1):
        p.get_pixmap(dpi=110).save(ordner / f"seite-{i:02d}.png")


async def main(filter_, out, pruefung):
    urls = json.loads((SITE / "arbeitsblaetter.json").read_text(encoding="utf-8")).values()
    urls = [u for u in urls if not filter_ or any(f in u for f in filter_)]
    if not urls:
        raise SystemExit("Kein Arbeitsblatt passt zum Filter (Jekyll gebaut?).")
    out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for url in urls:
            name = blattname(url)
            pg = await browser.new_page(viewport={"width": 1000, "height": 1400})
            await pg.route(BASE + "/**", lokal)
            meldungen = []
            pg.on("pageerror", lambda e: meldungen.append("Fehler: " + str(e)))
            pg.on("console", lambda m: meldungen.append(m.type + ": " + m.text) if m.type in ("error", "warning") else None)
            await pg.goto(BASE + url)
            await pg.wait_for_selector("body.ab-bereit", timeout=60000)
            await pg.click("#ab-loesungen-schalter")
            await pg.wait_for_timeout(1500)
            pdf = out / f"{name}.pdf"
            await pg.pdf(path=str(pdf), format="A4", print_background=True)
            hinweise = await pg.eval_on_selector_all(".ab-fehlerhinweis", "els => els.map(e => e.textContent)")
            if pruefung:
                ordner = out / name
                ordner.mkdir(exist_ok=True)
                (ordner / "text.txt").write_text(await pg.evaluate(TEXT_JS), encoding="utf-8")
                seitenbilder(pdf, ordner)
            await pg.close()
            n = uebersicht(pdf, out / f"{name}-uebersicht.png")
            print(f"{name}: {n} Seiten", "| Fehlerhinweise:", hinweise or "keine", "| Konsole:", meldungen or "ok")
        await browser.close()
    print("Ausgabe:", out)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("filter", nargs="*")
    ap.add_argument("--out", type=pathlib.Path, default=pathlib.Path(tempfile.gettempdir()) / "arbeitsblatt-render")
    ap.add_argument("--pruefung", action="store_true", help="Seitenbilder und Text für die unabhängige Prüfung")
    a = ap.parse_args()
    asyncio.run(main(a.filter, a.out, a.pruefung))
