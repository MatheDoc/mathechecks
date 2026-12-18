"""Arbeitsblätter rendern: PDF (mit Lösungsblatt), Übersichtsbild, optional Material für die unabhängige Prüfung.

Voraussetzung: `bundle exec jekyll build` ist gelaufen (liest `_site/`, kein Server nötig).

    python .claude/skills/arbeitsblatt-erstellen/scripts/render.py [FILTER ...] [--out DIR] [--pruefung]

FILTER: Teil der URL (z. B. `zinseszins`, `02-lgs`); ohne Filter alle Arbeitsblätter aus `_site/arbeitsblaetter.json`.
Ausgabe je Blatt in DIR (Standard: Temp-Ordner `arbeitsblatt-render`):
  <name>.pdf              gedrucktes Blatt samt Lösungsblatt
  <name>-uebersicht.png   alle Seiten verkleinert nebeneinander (Umbrüche, Leerraum auf einen Blick)
  <name>/seite-NN.png     mit --pruefung: Seitenbilder für die Prüf-Instanz
  <name>/blatt.txt        mit --pruefung: Text des Blatts ohne Lösungen, Formeln als TeX in $…$
  <name>/loesungen.txt    mit --pruefung: Text des Lösungsblatts
Meldet je Blatt die Seitenzahl (Blatt + Lösungen), Fehlerhinweise des Aufbaus (.ab-fehlerhinweis) und
Konsolenfehler; beides muss leer sein. Dazu Prüfhinweise (mechanische Prüfung, ändert nichts am Blatt):
verkleinerter Druck (etwas ragt über den Satzspiegel), Formeln und Tabellen über der Satzbreite,
Aufgabe ohne Lösung, fehlender Baustein, Auswahl von Training und Abschlusscheck, Emojis, Satzregeln
und geschützte Leerzeichen in Quelldatei und Fehlerlösung, Widget im Check-Abschnitt des Skripts,
mehr als 8 Seiten ohne Lösungen. Jeden Prüfhinweis beheben oder bewusst stehen lassen (z. B. Widget mit
vorhandener Druckvariante).
Benötigt: playwright (mit Chromium), pymupdf, pillow, in der Projekt-.venv installiert:
    .venv/Scripts/python -m pip install -r .claude/skills/arbeitsblatt-erstellen/scripts/requirements.txt
    .venv/Scripts/python -m playwright install chromium
"""
import argparse
import asyncio
import io
import json
import mimetypes
import pathlib
import re
import sys
import tempfile
import urllib.parse

import pymupdf as fitz
from PIL import Image
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT))
from aufgaben.core.typografie import schuetze_leerzeichen  # noqa: E402
SITE = ROOT / "_site"
BASE = "http://localhost:4123"

# Formeln als TeX zurückschreiben, Werkzeugleiste entfernen, Text lesen.
TEXT_JS = """
(auswahl) => {
  for (const item of MathJax.startup.document.math) {
    const root = item.typesetRoot;
    if (root) root.setAttribute('data-tex', (item.display ? '$$' : '$') + item.math.trim() + (item.display ? '$$' : '$'));
  }
  const clone = document.querySelector(auswahl).cloneNode(true);
  clone.querySelectorAll('mjx-container').forEach(c => c.replaceWith(document.createTextNode(' ' + (c.getAttribute('data-tex') || '[Formel]') + ' ')));
  clone.querySelectorAll('.ab-werkzeug, script, style').forEach(e => e.remove());
  document.body.appendChild(clone);
  clone.style.position = 'absolute';
  const t = clone.innerText;
  clone.remove();
  return t;
}
"""

# Mechanische Prüfung am fertigen Blatt (Lösungen eingeblendet, Formeln gesetzt). Gibt Hinweise zurück.
PRUEF_JS = r"""
() => {
  const h = [];
  const kurz = (s) => String(s).replace(/\s+/g, ' ').trim().slice(0, 80);
  const mm = (px) => (px * 25.4 / 96).toFixed(0);
  const ort = (e) => {
    const lsg = e.closest('#ab-loesungsblatt') ? 'Lösungen, ' : '';
    const k = e.closest('.ab-loesungsabschnitt, section, .ab-beispiel, .ab-szenario, .ab-info');
    const t = k?.querySelector('h3')?.textContent.trim()
      || (k?.classList.contains('ab-szenario') ? 'Szenario/Einstieg' : k?.classList.contains('ab-info') ? 'Infotext' : 'ohne Überschrift');
    return lsg + t;
  };
  // 1. Satzbreite: abgesetzte Formeln, Tabellen, Diagramme
  for (const item of MathJax.startup.document.math) {
    const c = item.typesetRoot;
    if (!item.display || !c?.isConnected || !c.closest('.ab-blatt') || c.parentElement.closest('mjx-container')) continue;
    const m = c.querySelector('mjx-math');
    if (!m) continue;
    const ueber = m.getBoundingClientRect().width - c.getBoundingClientRect().width;
    if (ueber > 1) h.push(`Formel ${mm(ueber)} mm breiter als die Satzbreite (${ort(c)}): ${kurz(item.math)}`);
  }
  document.querySelectorAll('.ab-blatt table, .ab-blatt .js-plotly-plot').forEach((e) => {
    const p = e.parentElement;
    const rechts = p.getBoundingClientRect().right - parseFloat(getComputedStyle(p).paddingRight);
    const ueber = e.getBoundingClientRect().right - rechts;
    if (ueber > 1) h.push(`${e.tagName === 'TABLE' ? 'Tabelle' : 'Diagramm'} ragt ${mm(ueber)} mm über die Satzbreite (${ort(e)})`);
  });
  // 2. Bausteine und Lösungen
  const blatt = document.querySelector('.ab-blatt:not(.ab-loesungsblatt)');
  const bausteine = {
    'Szenario/Einstieg (.ab-szenario)': '.ab-szenario', 'Überblick (.ab-ueberblick)': '.ab-ueberblick',
    'Musterbeispiel (data-ab-beispiel)': '[data-ab-beispiel]', 'Trainingsaufgabe (data-ab-training)': '[data-ab-training]',
    'Fehler finden (data-ab-fehler)': '[data-ab-fehler]', 'Sternchenaufgabe (.ab-zusatz)': '.ab-zusatz',
    'Abschlusscheck (data-ab-test)': '[data-ab-test]',
  };
  for (const [name, sel] of Object.entries(bausteine)) if (!blatt.querySelector(sel)) h.push(`Baustein fehlt: ${name}`);
  const lsgTitel = [...document.querySelectorAll('#ab-loesungen .ab-loesungsabschnitt > h3')].map((e) => e.textContent.trim());
  blatt.querySelectorAll('section.ab-aufgabe > h3').forEach((h3) => {
    const t = h3.textContent.trim();
    if (!lsgTitel.includes(t)) h.push(`Keine Lösung mit dem Titel „${t}“ im Lösungsblatt`);
  });
  const liste = (raw) => String(raw).split(',').map((s) => s.trim()).filter(Boolean);
  let gewaehlt = 0;
  blatt.querySelectorAll('[data-ab-training]').forEach((host) => {
    const raw = host.dataset.abTraining;
    if (raw === 'auto') { h.push('Trainingsaufgabe mit „auto“ gewählt: Index nennen (Regeldokument, Baustein 9)'); gewaehlt += 1; return; }
    const idx = liste(raw);
    gewaehlt += idx.length;
    const da = host.querySelectorAll('.ab-training').length;
    if (da !== idx.length) h.push(`Trainingsaufgabe: ${idx.length} gewählt (${raw}), ${da} im Blatt (Index außerhalb des Pools?)`);
  });
  const eigene = document.querySelectorAll('#ab-loesungen .ab-training-loesung').length;
  if (eigene < gewaehlt) h.push(`Trainingsaufgaben: ${gewaehlt} gewählt, aber nur ${eigene} mit eigener Lösung (.ab-training-loesung, data-aufgabe = Index)`);
  blatt.querySelectorAll('[data-ab-test]').forEach((host) => {
    const raw = host.dataset.abTest;
    if (raw === 'auto') { h.push('Abschlusscheck mit „auto“ gewählt: Fragen je Blatt wählen (Baustein 12)'); return; }
    const idx = liste(raw);
    const da = host.querySelectorAll('.ab-sc > li').length;
    if (idx.length !== 5 || new Set(idx).size !== 5 || da !== 5) h.push(`Abschlusscheck: 5 verschiedene Fragen erwartet, gewählt „${raw}“, ${da} im Blatt`);
  });
  // 3. Emojis und Häkchen (auch aus Beispiel, Training, Test)
  const zeichen = new Set((document.querySelector('.ab-blatt').parentElement.innerText.match(/[\u2705\u2713\u2714\u2717\u2718\u274C\u26A0\u{1F300}-\u{1FAFF}]/gu) || []));
  if (zeichen.size) h.push(`Emoji oder Häkchen im Blatt: ${[...zeichen].join(' ')}`);
  return h;
}
"""

EINHEIT_TEXT = re.compile(r"\\text\{([^{}]{13,})\}")
FORMELBLOCK = re.compile(r"\$\$(.+?)\$\$", re.S)
FORMEL = re.compile(r"\$\$.+?\$\$|\$[^$\n]+\$", re.S)


def quellhinweise(url):
    """Prüft Quelldatei und Fehlerlösung (Satzregeln, geschützte Leerzeichen) und den Check-Abschnitt des Skripts."""
    hinweise = []
    teile = url.strip("/").split("/")  # lernbereiche/<gebiet>/<lb>/arbeitsblatt/<NN>-<sammlung>.html
    lb = ROOT.joinpath(*teile[:3])
    stamm = teile[-1].removesuffix(".html")
    for ordner in ("arbeitsblatt", "fehlerloesungen"):
        datei = lb / ordner / f"{stamm}.md"
        if not datei.exists():
            hinweise.append(f"Datei fehlt: {ordner}/{stamm}.md")
            continue
        text = datei.read_text(encoding="utf-8")
        wo = f"{ordner}/{stamm}.md"
        if "\\underline{\\hspace" in text:
            hinweise.append(f"{wo}: \\underline{{\\hspace…}} statt \\luecke[Breite]")
        for block in FORMELBLOCK.findall(text):
            for m in EINHEIT_TEXT.findall(block):
                hinweise.append(f"{wo}: Erläuterung als \\text{{{m[:40]}}} in abgesetzter Formel (als Fließtext davor oder danach)")
        for formel in FORMEL.findall(text):
            if re.search(r"[A-Za-z]''", formel):
                hinweise.append(f"{wo}: höhere Ableitung mit '' statt ^{{\\prime\\prime}}: {formel[:50]}")
        koerper = text.split("---", 2)[2] if text.startswith("---") else text
        # Liquid-Tags (Graph-Parameter, JSON) zählen nicht als Text; Zeilenzahl bleibt erhalten
        koerper = re.sub(r"\{%.*?%\}", lambda m: "\n" * m.group(0).count("\n"), koerper, flags=re.S)
        for nr, zeile in enumerate(koerper.splitlines(), text.count("\n") - koerper.count("\n") + 1):
            if zeile.lstrip().startswith(("<", "{%", "{:")) and "markdown" not in zeile and ">" not in zeile.strip()[1:-1]:
                continue  # reine HTML-, Liquid- oder Attributzeile
            for formel in re.findall(r"(?<!\$)\$(?!\$)[^$]+\$(?!\$)", zeile):
                if re.search(r"(?<!\\)\\\\(?!\\)", formel):
                    hinweise.append(f"{wo}:{nr}: Zeilenumbruch \\\\ in Inline-Formel (kramdown verschluckt ihn; dort vier Backslashes schreiben): {formel[:50]}")
            soll = schuetze_leerzeichen(zeile)
            if soll != zeile:
                stelle = next(i for i, (a, b) in enumerate(zip(zeile, soll + " ")) if a != b)
                hinweise.append(f"{wo}:{nr}: geschütztes Leerzeichen oder Zahlformat (schuetze_leerzeichen): …{zeile[max(0, stelle - 25):stelle + 15].strip()}…")
    skript = lb / "skript.md"
    if skript.exists():
        zeilen = skript.read_text(encoding="utf-8").splitlines()
        nummer = str(int(stamm[:2]))
        ende = next((i for i, z in enumerate(zeilen) if "check-anker.html" in z and re.search(rf'nummer="0?{nummer}"', z)), None)
        if ende is not None:
            start = max((i for i in range(ende) if zeilen[i].startswith("### ")), default=0)
            widgets = sorted(set(re.findall(r"include widgets/([\w-]+)\.html", "\n".join(zeilen[start:ende]))))
            if widgets:
                hinweise.append(f"Check-Abschnitt im Skript hat Widget ({', '.join(widgets)}): Druckvariante auf dem Blatt ist Pflicht")
    return hinweise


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


def druckgroesse(pdf):
    """Maßstab des Drucks: Ragt etwas über den Satzspiegel, verkleinert Chromium das ganze Dokument.
    Gemessen an der Titelzeile des Blatts (.ab-kopf h1, 17 pt)."""
    for b in fitz.open(pdf)[0].get_text("dict")["blocks"]:
        for zeile in b.get("lines", []):
            for s in zeile["spans"]:
                if 12 < s["size"] < 30:
                    return s["size"] / 17
    return 1.0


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
                (ordner / "blatt.txt").write_text(await pg.evaluate(TEXT_JS, ".ab-blatt:not(.ab-loesungsblatt)"), encoding="utf-8")
                (ordner / "loesungen.txt").write_text(await pg.evaluate(TEXT_JS, "#ab-loesungsblatt"), encoding="utf-8")
                seitenbilder(pdf, ordner)
            # Am Bildschirm ist das Papier skaliert (.ab-papier): für die Messung in Druckgröße zurücksetzen.
            await pg.add_style_tag(content=".ab-papier { transform: none !important; }")
            pruefhinweise = await pg.evaluate(PRUEF_JS) + quellhinweise(url)
            await pg.close()
            n = uebersicht(pdf, out / f"{name}-uebersicht.png")
            # Seiten ohne Lösungen: Das Lösungsblatt beginnt auf einer neuen Seite mit der Überschrift „Lösungen: …“.
            ohne = next((i for i, s in enumerate(fitz.open(pdf)) if re.search(r"^Lösungen: ", s.get_text(), re.M)), n)
            if ohne > 8:
                pruefhinweise.insert(0, f"{ohne} Seiten ohne Lösungen (Richtwert 6–8): Inhalt prüfen, Schreibraum nicht kürzen")
            skala = druckgroesse(pdf)
            if skala < 0.995:
                pruefhinweise.insert(0, f"Druck auf {skala:.0%} verkleinert: etwas in Blatt oder Lösungen ragt über den Satzspiegel"
                                        " (Seitenzahlen gelten für den verkleinerten Druck)")
            print(f"{name}: {ohne} + {n - ohne} Seiten", "| Fehlerhinweise:", hinweise or "keine", "| Konsole:", meldungen or "ok")
            for h in pruefhinweise:
                print("   Prüfhinweis:", h)
        await browser.close()
    print("Ausgabe:", out)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("filter", nargs="*")
    ap.add_argument("--out", type=pathlib.Path, default=pathlib.Path(tempfile.gettempdir()) / "arbeitsblatt-render")
    ap.add_argument("--pruefung", action="store_true", help="Seitenbilder und Text für die unabhängige Prüfung")
    a = ap.parse_args()
    asyncio.run(main(a.filter, a.out, a.pruefung))
