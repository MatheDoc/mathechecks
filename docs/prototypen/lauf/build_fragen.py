"""Erzeugt fragen.js für den Prototyp aus den Testfragen eines Lernbereichs.

Aufruf (aus dem Repo-Wurzelverzeichnis):
    python docs/prototypen/lauf/build_fragen.py [gebiet] [lernbereich]
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
gebiet = sys.argv[1] if len(sys.argv) > 1 else "stochastik"
lernbereich = sys.argv[2] if len(sys.argv) > 2 else "binomialverteilung"

checks = json.loads((ROOT / "_data" / "checks.json").read_text(encoding="utf-8"))
out = {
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
    out["titel"] = c["LernbereichAnzeigename"]
    out["checks"].append({
        "id": c["check_id"],
        "nr": c["Nummer"],
        "kurz": c["Schlagwort"],
        "kann": c["Ich kann"],
        "fragen": json.loads(datei.read_text(encoding="utf-8"))["fragen"],
    })

ziel = Path(__file__).with_name("fragen.js")
ziel.write_text(
    "// Erzeugt von build_fragen.py aus test/ und _data/checks.json. Nicht von Hand bearbeiten.\n"
    "window.LAUF_DATEN = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n",
    encoding="utf-8",
)
print(f"{ziel.name}: {len(out['checks'])} Checks, {sum(len(c['fragen']) for c in out['checks'])} Fragen")
