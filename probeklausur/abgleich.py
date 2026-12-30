"""Vergleicht die Aufgaben mit Musterprüfungen und privaten Klausuren (beide Repos nur lokal vorhanden).

  python probeklausur/abgleich.py

Meldet gleiche Wortfolgen (Standardfragen sind in Ordnung), gleiche Funktionsterme und Produktnamen.
Ähnliche Szenarien erkennt das Skript nicht, die muss man lesen (siehe README.md).
"""
import re
from pathlib import Path

import yaml

HIER = Path(__file__).resolve().parent
N = 6


def worte(text):
    return re.findall(r"[a-zäöüß#]+", re.sub(r"\$[^$]*\$", " # ", text).lower())


def folgen(text):
    w = worte(text)
    return [tuple(w[i:i + N]) for i in range(len(w) - N + 1)]


def terme(text):
    """Rechte Seiten mit x oder t, ohne Leerzeichen, Malpunkte und Klammern um das Komma."""
    roh = re.findall(r"=\s*([^$=&]*[xt][^$=&]*?)(?=\\q?quad|\\text|\\\\|[$=&]|$)", "$".join(re.findall(r"\$+([^$]+)\$+", text)))
    return {t for r in roh if len(t := re.sub(r"\\cdot|\\[,;!]|[\s{}.]", "", r)) > 4 and "\\" not in t}


quellen = {p: p.read_text(encoding="utf-8", errors="ignore")
           for ordner in ("muster-pruefungen", "klausuren") for p in (HIER.parent / ordner).rglob("*.md")}
index, term_index = {}, {}
for p, t in quellen.items():
    for f in folgen(t):
        index.setdefault(f, set()).add(p)
    for f in terme(t):
        term_index.setdefault(f, set()).add(p)
print(len(quellen), "Vergleichsdateien,", len(term_index), "Terme")
for pfad in sorted((HIER / "aufgaben").glob("*/*.yml")):
    a = yaml.safe_load(pfad.read_text(encoding="utf-8"))
    texte = [a["einleitung"]] + [t["text"] for t in a["teilaufgaben"]]
    print(f"\n{pfad.stem}")
    for text in texte:
        treffer = [f for f in folgen(text) if f in index]
        for i, f in enumerate(treffer):
            if i and treffer[i - 1][1:] == f[:-1]:
                continue
            ende = i
            while ende + 1 < len(treffer) and treffer[ende][1:] == treffer[ende + 1][:-1]:
                ende += 1
            print("  Wortfolge:", " ".join(f + tuple(g[-1] for g in treffer[i + 1:ende + 1])), f"({len(index[f])}x)")
    for t in terme(" ".join(texte)):
        if t in term_index:
            print("  TERM:", t, sorted(p.parent.name for p in term_index[t]))
    for name in re.findall(r"„([^“ ]+)“", " ".join(texte)):
        if wo := [p.parent.name for p, t in quellen.items() if re.search(rf"\b{name}\b", t)]:
            print("  NAME:", name, wo)
