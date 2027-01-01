"""Alle Aufgabentexte eines Lernbereichs lesbar ausgeben (für die Textprüfung).

python .claude/skills/plattform-pruefen/scripts/texte.py <gebiet>/<lernbereich> <ausgabeordner>
Je Sammlung eine Datei <sammlung>.txt: Nummer, Einleitung, Fragen mit Lösung.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
quelle = ROOT / "aufgaben" / "exports" / "json" / sys.argv[1]
ziel = Path(sys.argv[2])
ziel.mkdir(parents=True, exist_ok=True)


def loesung(antwort):
    def ersatz(m):
        inhalt = m[2]
        if m[1].startswith("M"):
            return next((o[1:] for o in inhalt.split("~") if o.startswith("=")), inhalt)
        return inhalt.lstrip("=").split(":")[0]

    # Matrizen: Zeilen mit „;“, Einträge mit Leerzeichen trennen
    text = re.sub(r"\}(?=\{\d+:)", "} ", str(antwort))
    text = re.sub(r'</span>\s*<span class="matrix-zeile">', " ; ", text)
    text = re.sub(r'<span class="matrix-eingabe"><span class="matrix-zeile">(.*?)</span></span>', r"(\1)", text)
    return re.sub(r"\{\d+:([A-Z_]+):((?:[^{}]|\{[^{}]*\})*)\}", ersatz, text)


def darstellung(spec):
    """Tabellen und Verflechtungsdiagramme als Text, damit die Aufgabe nachrechenbar ist."""
    if spec.get("type") == "tabelle":
        bloecke = [f"{' | '.join(map(str, b['kopf']))}: {' ; '.join(' | '.join(map(str, z)) for z in b['zeilen'])}"
                   for b in spec.get("bloecke", [])]
        return "(Tabelle) " + " // ".join(bloecke)
    if spec.get("type") == "verflechtungsdiagramm":
        r, z, e = spec["rohstoffe"], spec["zwischenprodukte"], spec["endprodukte"]
        pfeile = [f"{r[i]}→{z[j]}: {w}" for i, j, w in spec["stufe1"]] + [f"{z[i]}→{e[j]}: {w}" for i, j, w in spec["stufe2"]]
        return "(Pfeile im Diagramm) " + ", ".join(pfeile)
    return "(mit Darstellung)"


dateien = sorted(quelle.glob("*.json"))
if not dateien:
    sys.exit(f"Keine Sammlungen unter {quelle}")
for datei in dateien:
    zeilen = []
    for nr, aufgabe in enumerate(json.loads(datei.read_text(encoding="utf-8-sig")), 1):
        auftrag = ((aufgabe.get("visual") or {}).get("spec") or {}).get("auftrag", "")
        zeilen.append(f"## Aufgabe {nr}\n{re.sub(r'</?p>|<br ?/?>', ' ', aufgabe.get('einleitung', ''))} {auftrag}".rstrip())
        if aufgabe.get("visual"):
            zeilen.append(darstellung((aufgabe.get("visual") or {}).get("spec") or {}))
        for frage, antwort in zip(aufgabe.get("fragen", []), aufgabe.get("antworten", [])):
            zeilen.append(f"- {frage}  [Lösung: {loesung(antwort)}]")
        zeilen.append("")
    (ziel / f"{datei.stem}.txt").write_text("\n".join(zeilen), encoding="utf-8")
    print(datei.stem)
