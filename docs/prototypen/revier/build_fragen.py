"""Erzeugt fragen.js für den Prototyp „Revier“ aus den Testfragen eines oder mehrerer Lernbereiche.

Aufruf (aus dem Repo-Wurzelverzeichnis):
    python docs/prototypen/revier/build_fragen.py [gebiet/lernbereich ...]

Ohne Argumente: stochastik/zufallsgroessen stochastik/binomialverteilung.
Die Reihenfolge der Argumente ist die Reihenfolge der Kontinente auf der Karte (links nach rechts).
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
auswahl = sys.argv[1:] or ["stochastik/zufallsgroessen", "stochastik/binomialverteilung"]

checks = json.loads((ROOT / "_data" / "checks.json").read_text(encoding="utf-8"))
out = {"lernbereiche": []}
for eintrag in auswahl:
    gebiet, lernbereich = eintrag.split("/")
    lb = {
        "gebiet": gebiet,
        "lernbereich": lernbereich,
        "titel": "",
        "url": f"https://www.mathechecks.de/lernbereiche/{gebiet}/{lernbereich}/",
        "checks": [],
    }
    for c in sorted(checks, key=lambda c: c.get("Nummer", 0)):
        if c.get("Gebiet") != gebiet or c.get("Lernbereich") != lernbereich:
            continue
        datei = ROOT / "test" / gebiet / lernbereich / f"{c['check_id']}.json"
        if not datei.exists():
            continue
        # "kurz": false nimmt eine Frage aus dem Kurzfragen-Pool (test/README.md)
        fragen = [f for f in json.loads(datei.read_text(encoding="utf-8"))["fragen"] if f.get("kurz", True)]
        lb["titel"] = c["LernbereichAnzeigename"]
        lb["checks"].append({
            "id": c["check_id"],
            "nr": c["Nummer"],
            "kurz": c["Schlagwort"],
            "kann": c["Ich kann"],
            "fragen": fragen,
        })
    if not lb["checks"]:
        sys.exit(f"Keine Checks mit Testfragen gefunden: {eintrag}")
    out["lernbereiche"].append(lb)

ziel = Path(__file__).with_name("fragen.js")
ziel.write_text(
    "// Erzeugt von build_fragen.py aus test/ und _data/checks.json. Nicht von Hand bearbeiten.\n"
    "window.REVIER_DATEN = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n",
    encoding="utf-8",
)
for lb in out["lernbereiche"]:
    print(f"{lb['titel']}: {len(lb['checks'])} Checks, {sum(len(c['fragen']) for c in lb['checks'])} Fragen")
