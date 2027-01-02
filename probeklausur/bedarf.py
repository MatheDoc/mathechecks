"""Bedarf an Aufgaben je Check und Teil: teile.yml gegen den Bestand.

  python bedarf.py                     schreibt docs/plattform/lernformate/probeklausur-bedarf.md
  python bedarf.py produktlebenszyklus nur diesen Lernbereich ausgeben
"""
import collections
import json
import sys

import yaml

import bauen

ZIEL = bauen.HIER.parent / "docs" / "plattform" / "lernformate" / "probeklausur-bedarf.md"


def main():
    teile = yaml.safe_load((bauen.HIER / "teile.yml").read_text(encoding="utf-8"))
    ziel, bestand, bereiche = teile["ziel"], collections.Counter(), collections.Counter()
    for a in bauen.lade("waldkante"):
        for c in {c for t in a["teilaufgaben"] for c in t["checks"]}:
            bestand[c, a["teil"]] += 1
        for t in a["teilaufgaben"]:
            for c in t["checks"]:
                bereiche[c, a["teil"], t["afb"]] += 1
    gruppen = collections.defaultdict(list)
    for c in json.loads((bauen.HIER.parent / "_data" / "checks.json").read_text(encoding="utf-8")):
        lb, nr = c["Lernbereich"], c["Nummer"]
        gehoert = "A" if nr in teile["nur_A"].get(lb, []) else "B" if nr in teile["nur_B"].get(lb, []) else "AB"
        fehlt = {t: max(0, ziel - bestand[c["check_id"], t]) if t in gehoert else 0 for t in "AB"}
        gruppen[lb, c["LernbereichAnzeigename"]].append((nr, c["Schlagwort"], gehoert, c["check_id"], fehlt))
    for teil in ("nur_A", "nur_B"):
        for lb, nummern in teile[teil].items():
            da = {z[0] for (slug, _), zeilen in gruppen.items() if slug == lb for z in zeilen}
            assert set(nummern) <= da, f"{teil}: {lb} {nummern}"
    summe = {k: {t: sum(z[4][t] for z in v) for t in "AB"} for k, v in gruppen.items()}
    ohne_leicht = {k: [f"{z[0]} ({t})" for z in v for t in z[2] if not bereiche[z[3], t, "I"]] for k, v in gruppen.items()}
    aus = ["# Probeklausur: Bedarf an Aufgaben", "",
           "Erzeugt von `probeklausur/bedarf.py`, nicht bearbeiten. Zuordnung der Checks ändern: `probeklausur/teile.yml`.", "",
           f"Ziel: je Check mindestens {ziel} Aufgaben in jedem Teil, in den er gehört. „Fehlt“ zählt Vorkommen von Checks, "
           "nicht Aufgaben: Eine Aufgabe deckt meist mehrere Checks ab. „Ohne leichte Teilaufgabe“ nennt die Checks (mit Teil), zu denen es "
           "keine Teilaufgabe im Anforderungsbereich I gibt. Bei manchen Checks ist das so gewollt, weil sie von sich aus mehr verlangen.", "",
           "| Lernbereich | Checks | fehlt in A | fehlt in B | ohne leichte Teilaufgabe |", "|---|---|---|---|---|"]
    aus += [f"| {name} | {len(v)} | {summe[lb, name]['A']} | {summe[lb, name]['B']} | {', '.join(ohne_leicht[lb, name]) or '–'} |" for (lb, name), v in gruppen.items()]
    aus += [f"| **gesamt** | {sum(map(len, gruppen.values()))} | {sum(s['A'] for s in summe.values())} | {sum(s['B'] for s in summe.values())} | {sum(map(len, ohne_leicht.values()))} |"]
    for (lb, name), zeilen in gruppen.items():
        if len(sys.argv) > 1 and lb not in sys.argv[1:]:
            continue
        block = ["", f"## {name}", "", "| Nr. | Check | gehört in | vorhanden A | vorhanden B | fehlt A | fehlt B | I/II/III in A | I/II/III in B |", "|---|---|---|---|---|---|---|---|---|"]
        for nr, kurz, gehoert, cid, fehlt in zeilen:
            zahl = [str(fehlt[t] or "–") if t in gehoert else "" for t in "AB"]
            je = ["/".join(str(bereiche[cid, t, r]) for r in bauen.AFB) for t in "AB"]
            block.append(f"| {nr} | {kurz} | {' und '.join(gehoert)} | {bestand[cid, 'A']} | {bestand[cid, 'B']} | {zahl[0]} | {zahl[1]} | {je[0]} | {je[1]} |")
        aus += block
        if len(sys.argv) > 1:
            print("\n".join(block))
    if len(sys.argv) == 1:
        ZIEL.write_text("\n".join(aus) + "\n", encoding="utf-8")
        print("\n".join(aus[6:31]))


if __name__ == "__main__":
    main()
