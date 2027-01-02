"""Setzt Probeklausuren aus den Aufgaben einer Fassung zusammen (Pilot, siehe README.md).

  python probeklausur/bauen.py            alle Pilot-Klausuren als klausur.md + Bilder nach probeklausur/_pilot/
  python probeklausur/bauen.py --pruefe   nur Aufgaben und alle Kürzungen prüfen
"""
import itertools
import json
import random
import re
import shutil
import sys
from pathlib import Path

import yaml

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent))
from aufgaben.core.typografie import schuetze_leerzeichen  # noqa: E402

LB = "analysis__ganzrationale-oekonomische-funktionen__"
FIRMA = {
    "waldkante": "Die **Waldkante GmbH** stellt Zelte, Schlafsäcke und weitere Ausrüstung für Touren her.",
}
# Nur für die ökonomischen Aufgaben, Stochastik mit Firma (firma: kurz) braucht sie nicht
EINHEITEN = ("In allen Aufgaben gilt: ME = Mengeneinheiten, GE = Geldeinheiten. Mit $x$ wird die hergestellte und verkaufte "
             "Menge in ME bezeichnet. Preise werden in GE/ME angegeben, Erlöse, Kosten und Gewinne in GE.")
PUNKTE_JE_MINUTE = 40 / 90  # wie in den Originalprüfungen, siehe Konzept „Punkte und Zeit“
ANTEIL_A = 0.25
FEHLT = 12  # Strafe je gewähltem Check, der nicht vorkommt
NUR_B = {f"{lb}__{nr:02d}" for lb, nummern in yaml.safe_load((HIER / "teile.yml").read_text(encoding="utf-8"))["nur_B"].items() for nr in nummern}
AEHNLICH = 15  # Strafe für zwei Aufgaben mit fast gleichem Gedankengang (`aehnlich` in einer der beiden Dateien)
GROSS_B = 12  # Aufgaben in Teil B sollen mindestens so viele Punkte haben, sonst wirkt die Klausur wie eine Sammlung


LEICHT, SCHWER, MISCHUNG = 0.3, 0.2, 30  # gewünschte Punktanteile der Anforderungsbereiche I und III, Gewicht der Abweichung
AFB = {"I": 1, "II": 2, "III": 3}


def schwere(aufgabe):
    """Mittlerer Anforderungsbereich, nach Punkten gewichtet (1 bis 3); bestimmt die Reihenfolge innerhalb des Teils."""
    teile = aufgabe["teilaufgaben"]
    return sum(AFB[t["afb"]] * t["punkte"] for t in teile) / sum(t["punkte"] for t in teile)


def lade(fassung):
    aufgaben = []
    for pfad in sorted((HIER / "aufgaben" / fassung).glob("*.yml")):
        a = yaml.safe_load(pfad.read_text(encoding="utf-8"))
        a["ordner"] = pfad.parent
        aufgaben.append(a)
    return sorted(aufgaben, key=lambda a: (a["teil"], a.get("firma", True) is True, round(schwere(a), 2)))


def kuerze(aufgabe, gewaehlt):
    """Aufgabe mit den zulässigen Teilaufgaben; None, wenn keine bleibt."""
    teile = [{**t, "drin": set(t["checks"]) <= gewaehlt} for t in aufgabe["teilaufgaben"]]
    if aufgabe.get("fest") and not all(t["drin"] or t.get("optional") for t in teile):
        return None  # Teilaufgaben bauen aufeinander auf: Der Kern kommt ganz oder gar nicht
    return {**aufgabe, "teilaufgaben": teile} if any(t["drin"] for t in teile) else None


def punkte(aufgabe):
    return sum(t["punkte"] for t in aufgabe["teilaufgaben"] if t["drin"])


def im_bereich(aufgabe, afb):
    return sum(t["punkte"] for t in aufgabe["teilaufgaben"] if t["drin"] and t["afb"] == afb)


def checks_in(aufgabe):
    return {c for t in aufgabe["teilaufgaben"] if t["drin"] for c in t["checks"]}


def nur_b(check_id):
    return check_id.split("__", 1)[1] in NUR_B


def anteil_a(gewaehlt):
    """Gewünschter Anteil von Teil A: 25 %, weniger, je mehr Checks nur in Teil B gehören (Finanzmathematik: 0)."""
    return ANTEIL_A * sum(not nur_b(x) for x in gewaehlt) / max(1, len(gewaehlt))


def waehle(aufgaben, gewaehlt, minuten=None, hilfsmittel="beides", pflicht=(), mischung=1):
    """Beste Kombination ganzer Aufgaben: Pflicht, Umfang, Abdeckung, Anteil Teil A, wenig Doppelung.

    minuten=None bedeutet „alles“: jeder gewählte Check mindestens einmal, sonst so kurz wie möglich.
    Gleiche Angaben ergeben dieselbe Klausur; `mischung` entscheidet zwischen fast gleich guten.
    """
    teile = {"ohne": "A", "mit": "B", "beides": "AB"}[hilfsmittel]
    kandidaten = [k for a in aufgaben if a["teil"] in teile and (k := kuerze(a, gewaehlt))]
    moeglich = set().union(*(checks_in(k) for k in kandidaten)) if kandidaten else set()
    ziel = minuten * PUNKTE_JE_MINUTE if minuten else None
    pflicht, anteil = set(pflicht) & moeglich, anteil_a(gewaehlt)
    daten = [(punkte(k), frozenset(checks_in(k)), k["teil"]) for k in kandidaten]
    leicht, schwer = ([im_bereich(k, b) for k in kandidaten] for b in ("I", "III"))
    paare = [{j for j, l in enumerate(kandidaten) if l["id"] in k.get("aehnlich", ()) or k["id"] in l.get("aehnlich", ())} for k in kandidaten]
    bewertet, beste = [], float("inf")

    def gehe(start, kombi, summe, in_a, abgedeckt, fest):
        """Erweitert die Kombination. `fest` (doppelte Checks, ähnliche und kleine B-Aufgaben) und die Überlänge wachsen mit
        jeder weiteren Aufgabe nur an; sind sie allein schon zu hoch, lohnt kein weiterer Schritt."""
        nonlocal beste
        for i in range(start, len(daten)):
            p, checks, teil = daten[i]
            s, a, c = summe + p, in_a + p * (teil == "A"), abgedeckt | checks
            f = fest + AEHNLICH * len(paare[i] & set(kombi)) + 2 * len(abgedeckt & checks) + (1.5 * max(0, GROSS_B - p) if teil == "B" else 0)
            lang = 0.1 * s if ziel is None else 2 * max(0, s - ziel - 1) + 20 * max(0, s - 1.1 * ziel)  # Zeit geht vor Kann-Checks, Pflicht vor Zeit
            if f + lang > beste + 1:
                continue
            strafe = f + lang + 10000 * len(pflicht - c) + (1000 if ziel is None else FEHLT) * len(moeglich - c)
            if ziel is not None:
                strafe += 2 * max(0, ziel - s - 1)
            if hilfsmittel == "beides":
                strafe += 80 * abs(a / s - anteil)
            strafe += MISCHUNG * sum(abs(sum(l[j] for j in (*kombi, i)) / s - soll) for l, soll in ((leicht, LEICHT), (schwer, SCHWER)))
            strafe = round(strafe, 6)
            if strafe <= beste + 1:
                bewertet.append((strafe, (*kombi, i)))
                beste = min(beste, strafe)
            gehe(i + 1, (*kombi, i), s, a, c, f)

    gehe(0, (), 0, 0, frozenset(), 0)
    if not bewertet:
        return [], moeglich
    gute = [[kandidaten[i] for i in k] for k in sorted((k for s, k in bewertet if s <= beste + 1), key=lambda k: (len(k), k))]
    return list(random.Random(mischung).choice(gute)), moeglich



def mindestpunkte(aufgaben, pflicht, hilfsmittel="beides"):
    """(Punkte, nicht abdeckbare Checks) der kürzesten Klausur, in der jeder Pflichtcheck vorkommt.

    Die Zeit steckt in den Punkten der Aufgaben, je Check ist keine Angabe nötig. Kann-Checks sind dafür
    weggekürzt, der Anteil von Teil A bleibt außer Acht: Es ist eine Untergrenze für die Prüfung vorab.
    """
    pflicht = set(pflicht)
    teile = {"ohne": "A", "mit": "B", "beides": "AB"}[hilfsmittel]
    kandidaten = [k for a in aufgaben if a["teil"] in teile and (k := kuerze(a, pflicht))]
    beste = {frozenset(): 0}  # abgedeckte Checks -> wenigste Punkte
    for k in kandidaten:
        for abgedeckt, summe in list(beste.items()):
            neu = abgedeckt | checks_in(k)
            beste[neu] = min(beste.get(neu, 10**6), summe + punkte(k))
    alle = max(beste, key=len)
    return beste[alle], pflicht - alle


def eingerueckt(text):
    """Folgeabsätze gehören zum Listenpunkt; Teilpunkte wie „(2 P)“ nicht umbrechen."""
    # Am Absatzende rechtsbündig, sonst nur zusammenhalten
    text = re.sub(r"[ ]\((\d+) P\)$", r" \\hspace*{\\fill}\\mbox{(\1 P)}", text.strip(), flags=re.M)
    text = re.sub(r"\((\d+) P\)(?!\})", "(\\1\u00a0P)", text)
    text = text.replace("\n\n$$", "\n$$")  # kein Absatzabstand vor abgesetzten Rechnungen
    return re.sub(r"\n(?=[^\n])", "\n    ", text)


def firmentexte(auswahl, fassung):
    """Wo die Firma und die Einheiten stehen: "" = vor der ersten Aufgabe, sonst Kennung der ersten Aufgabe, die sie braucht."""
    art = [(a["id"], a.get("firma", True)) for a in auswahl]
    if all(f is True for _, f in art):
        return {"": FIRMA[fassung] + " " + EINHEITEN}
    texte = {}
    for marke, text in ((bool, FIRMA[fassung]), (lambda f: f is True, EINHEITEN.replace("In allen Aufgaben", "In den Aufgaben zu Erlös, Kosten und Gewinn"))):
        if ort := next((i for i, f in art if marke(f)), None):
            texte[ort] = f"{texte[ort]} {text}" if ort in texte else text
    return texte


FOLGEFEHLER = "Wer mit einem falschen Zwischenergebnis richtig weiterrechnet, erhält die folgenden Punkte trotzdem. Für Ergebnisse, die zur Kontrolle angegeben sind, gibt es nur mit Rechenweg Punkte."   # steht auch in probeklausur.js


def setze(auswahl, fassung, titel, zeit):
    """klausur.md im Format von klausuren/templates/template.md."""
    kopf = f"---\nfach: Probeklausur Mathematik\nklasse: ……\ndatum: ……\nthema: {titel}\nbearbeitungszeit: {zeit}\n---\n\n\\hypersetup{{hidelinks}}\n"
    auf, loes, nr = [kopf], ["\\newpage\n\n# Lösungen\n", FOLGEFEHLER + "\n"], 0
    beide = len({a["teil"] for a in auswahl}) == 2
    namen = (("A", "Teil A (ohne Hilfsmittel)"), ("B", "Teil B (mit Hilfsmitteln)")) if beide else (
        ("A", "Aufgaben (ohne Hilfsmittel)"), ("B", "Aufgaben (mit Hilfsmitteln)"))
    vorspann = firmentexte(auswahl, fassung)
    for teil, name in namen:
        gruppe = [a for a in auswahl if a["teil"] == teil]
        if not gruppe:
            continue
        if nr:
            auf.append("\\newpage\n")
        auf.append(f"# {name}\n")
        if not nr:
            if "" in vorspann:
                auf.append(vorspann[""] + "\n")
        if beide:
            loes.append(f"## {name}\n")
        for i, a in enumerate(gruppe):
            nr += 1
            if i:
                auf.append("\\newpage\n")
            auf.append(f"## Aufgabe {nr}\n")
            if a["id"] in vorspann:
                auf.append(vorspann[a["id"]] + "\n")
            auf.append(a["einleitung"].strip() + "\n")
            loes.append(f"### Aufgabe {nr}\n")
            buchstabe = iter("abcdefgh")
            for t in a["teilaufgaben"]:
                if not t["drin"]:
                    if t.get("ersatz") and any(u["drin"] for u in a["teilaufgaben"]):
                        auf.append(t["ersatz"].strip() + "\n")
                    continue
                b = next(buchstabe)
                auf.append(f"{b}) {eingerueckt(t['text'])} \\punkte{{{t['punkte']}}}\n")
                loes.append(f"{b}) {eingerueckt(t['loesung'])}\n")
    # Bildbreiten sind keine Prozentangaben im Text
    # abschnittsweise: schuetze_leerzeichen verträgt höchstens 1000 Formeln je Text
    text = "".join(map(schuetze_leerzeichen, re.split(r"(?m)^(?=#)", "\n".join(auf + loes))))
    return re.sub(r"(\{width=\d+)\s*%", r"\1%", text)


VERWEIS = re.compile(r"\b(aus|in|siehe|von|nach) [a-h]\)|Teilaufgabe|(?<!nach )\boben\b|vorherig|Kontrollergebnis|Ihre[mnrs]? Ergebnis", re.I)


def bilder(a):
    """Bilder der Einleitung und der Lösungen"""
    return re.findall(r"\]\((.+?\.png)\)", "\n".join([a["einleitung"]] + [t["loesung"] for t in a["teilaufgaben"]]))


def pruefe(aufgaben):
    bekannt = {c["check_id"] for c in __import__("json").loads(
        (HIER.parent / "_data" / "checks.json").read_text(encoding="utf-8"))}
    fehler, kuerzungen, ids = [], 0, {a["id"] for a in aufgaben}
    for a in aufgaben:
        fehler += [f"{a['id']}: unbekannte ähnliche Aufgabe {x}" for x in a.get("aehnlich", ()) if x not in ids]
        for i, t in enumerate(a["teilaufgaben"], 1):
            ort = f"{a['id']} Teil {i}"
            fehler += [f"{ort}: unbekannter Check {c}" for c in t["checks"] if c not in bekannt]
            if t.get("afb") not in AFB:
                fehler.append(f"{ort}: afb fehlt oder ist nicht I, II oder III")
            summe = sum(int(n) for n in re.findall(r"\((\d+) P\)", t["loesung"]))
            if summe != t["punkte"]:
                fehler.append(f"{ort}: Teilpunkte {summe}, angegeben {t['punkte']}")
            if m := VERWEIS.search(t["text"]):
                fehler.append(f"{ort}: Verweis „{m.group()}“")
            if "](" in t["text"]:
                fehler.append(f"{ort}: Bild gehört in die Einleitung")
        for bild in bilder(a):
            if not (a["ordner"] / bild).exists():
                fehler.append(f"{a['id']}: Bild {bild} fehlt")
        alle = sorted({c for t in a["teilaufgaben"] for c in t["checks"]})
        # Jede Kürzung: verwendete Funktionsnamen müssen im sichtbaren Text eingeführt sein
        for r in range(1, len(alle) + 1):
            for kombi in itertools.combinations(alle, r):
                k = kuerze(a, set(kombi))
                if not k:
                    continue
                kuerzungen += 1
                sichtbar = a["einleitung"]
                for t in k["teilaufgaben"]:
                    if t["drin"]:
                        for f in re.findall(r"\b([GEKp](?:_[a-zP])?)'*\(", t["loesung"]):
                            if not re.search(re.escape(f) + r"'?\(x\)|\$" + re.escape(f), sichtbar + t["text"] + t["loesung"]):
                                fehler.append(f"{a['id']} {kombi}: {f} nicht eingeführt")
                        if "$G" in t["loesung"] and "G(x)" not in sichtbar + t["text"] and "$G" not in sichtbar + t["text"] and "G_a(x)" not in sichtbar and "E'" not in sichtbar:
                            fehler.append(f"{a['id']} {kombi}: Gewinnfunktion fehlt")
                        sichtbar += t["text"]
                    else:
                        sichtbar += t.get("ersatz", "")
    return fehler, kuerzungen


def c(*nummern):
    return {f"{LB}{n:02d}" for n in nummern}


def h(*nummern):
    return {f"stochastik__hypothesentests__{n:02d}" for n in nummern}


def k(*nummern):
    return {f"analysis__ertragsgesetzliche-kostenfunktionen__{n:02d}" for n in nummern}


def m(*nummern):
    return {f"lineare-algebra__mehrstufige-produktionsprozesse__{n:02d}" for n in nummern}


def p(*nummern):
    return {f"analysis__produktlebenszyklus__{n:02d}" for n in nummern}


def v(*nummern):
    return {f"stochastik__binomialverteilung__{n:02d}" for n in nummern}


def w(*nummern):
    return {f"stochastik__bedingte-wahrscheinlichkeiten__{n:02d}" for n in nummern}


def z(*nummern):
    return {f"stochastik__mehrstufige-zufallsexperimente__{n:02d}" for n in nummern}


def g(*nummern):
    return {f"analysis__marktgleichgewicht-grundlagen__{n:02d}" for n in nummern}


def r(*nummern):
    return {f"analysis__marktgleichgewicht-vertiefung__{n:02d}" for n in nummern}


def q(*nummern):
    return {f"analysis__quadratische-funktionen__{n:02d}" for n in nummern}


def d(*nummern):
    return {f"analysis__differentialrechnung-ganzrationaler-funktionen__{n:02d}" for n in nummern}


def x(*nummern):
    return {f"stochastik__zufallsgroessen__{n:02d}" for n in nummern}


def t(*nummern):
    return {f"lineare-algebra__matrizenrechnung__{n:02d}" for n in nummern}


def s(*nummern):
    return {f"lineare-algebra__lineare-gleichungssysteme__{n:02d}" for n in nummern}


def n(*nummern):
    return {f"analysis__regression__{i:02d}" for i in nummern}


def y(*nummern):
    return {f"analysis__lineare-funktionen__{i:02d}" for i in nummern}


def e(*nummern):
    return {f"stochastik__zufallsexperimente-und-wahrscheinlichkeiten__{i:02d}" for i in nummern}


def f(lernbereich, *nummern):
    """Finanzmathematik: f("zinseszins", 1, 2), f("renten", 3), f("tilgungs", 7); ohne Nummern alle Checks."""
    anzahl = {"zinseszins": 4, "renten": 6, "tilgungs": 7}[lernbereich]
    return {f"finanzmathematik__{lernbereich}rechnung__{i:02d}" for i in nummern or range(1, anzahl + 1)}


TITEL = {"__quadratische-funktionen__": "Quadratische Funktionen",
         "__ganzrationale-oekonomische-funktionen__": "Ganzrationale ökonomische Funktionen",
         "__ertragsgesetzliche-kostenfunktionen__": "Ertragsgesetzliche Kostenfunktionen", 
         "__produktlebenszyklus__": "Produktlebenszyklus", "__mehrstufige-produktionsprozesse__": "Mehrstufige Produktionsprozesse",
         "__binomialverteilung__": "Binomialverteilung", "__hypothesentests__": "Hypothesentests",
         "__bedingte-wahrscheinlichkeiten__": "Bedingte Wahrscheinlichkeiten",
         "__mehrstufige-zufallsexperimente__": "Mehrstufige Zufallsexperimente",
         "__marktgleichgewicht-grundlagen__": "Grundlagen des Marktgleichgewichts",
         "__marktgleichgewicht-vertiefung__": "Marktgleichgewicht und Renten",
         "__differentialrechnung-ganzrationaler-funktionen__": "Differentialrechnung",
         "__zufallsgroessen__": "Zufallsgrößen",
         "__matrizenrechnung__": "Matrizenrechnung",
         "__lineare-gleichungssysteme__": "Lineare Gleichungssysteme",
         "__regression__": "Regression", "__lineare-funktionen__": "Lineare Funktionen",
         "__zufallsexperimente-und-wahrscheinlichkeiten__": "Zufallsexperimente und Wahrscheinlichkeiten",
         "__zinseszinsrechnung__": "Zinseszinsrechnung", "__rentenrechnung__": "Rentenrechnung",
         "__tilgungsrechnung__": "Tilgungsrechnung"}
PILOT = {
    "0-alle-aufgaben": None,
    "1-alles": dict(gewaehlt=c(1, 2, 3, 4, 5, 6), minuten=90),
    "2-ohne-parameter": dict(gewaehlt=c(1, 2, 3, 4, 5), minuten=90),
    "3-ohne-einstieg-ohne-hilfsmittel": dict(gewaehlt=c(2, 3, 4, 5, 6), minuten=90, hilfsmittel="ohne"),
    "4-nur-gewinnanalyse": dict(gewaehlt=c(5), minuten=45),
    "5-quadratisch-alle-aufgaben": dict(gewaehlt=q(*range(1, 13))),
    "6-quadratisch-alles": dict(gewaehlt=q(*range(1, 13)), minuten=90),
    "7-quadratisch-ohne-anwendungen": dict(gewaehlt=q(*range(1, 11)), minuten=90),
    "8-quadratisch-nullstellen-schnittpunkte": dict(gewaehlt=q(5, 6, 8), minuten=45),
    "9-gemischt": dict(gewaehlt=q(9, 11, 12) | c(4, 5), minuten=90),
    "10-hypothesentests-alle-aufgaben": dict(gewaehlt=h(1, 2, 3)),
    "11-hypothesentests-alles": dict(gewaehlt=h(1, 2, 3), minuten=90),
    "12-hypothesentests-ohne-parameter": dict(gewaehlt=h(1, 2), minuten=45),
    "13-hypothesentests-ohne-hilfsmittel": dict(gewaehlt=h(1, 2, 3), minuten=45, hilfsmittel="ohne"),
    "14-gewinnanalyse-und-hypothesentests": dict(gewaehlt=c(5) | h(1, 2), minuten=90),
    "15-binomialverteilung-alle-aufgaben": dict(gewaehlt=v(*range(1, 10))),
    "16-binomialverteilung-alles": dict(gewaehlt=v(*range(1, 10)), minuten=90),
    "17-binomialverteilung-ohne-umkehrung": dict(gewaehlt=v(1, 2, 3, 4, 5, 7), minuten=45),
    "18-binomialverteilung-und-hypothesentests": dict(gewaehlt=v(3, 6, 9) | h(1, 2), minuten=90),
    "19-kostenfunktionen-alle-aufgaben": dict(gewaehlt=k(*range(1, 7))),
    "20-kostenfunktionen-alles": dict(gewaehlt=k(*range(1, 7)), minuten=90),
    "21-kostenfunktionen-ohne-parameter": dict(gewaehlt=k(1, 3, 4, 5), minuten=45),
    "22-kosten-und-gewinn": dict(gewaehlt=k(3, 4) | c(4, 5), minuten=90),
    "23-produktlebenszyklus-alle-aufgaben": dict(gewaehlt=p(*range(1, 6))),
    "24-produktlebenszyklus-alles": dict(gewaehlt=p(*range(1, 6)), minuten=90),
    "25-produktlebenszyklus-ohne-integral": dict(gewaehlt=p(1, 2, 3), minuten=45),
    "26-produktlebenszyklus-und-kosten": dict(gewaehlt=p(3, 5) | k(3, 4), minuten=90),
    "27-produktionsprozesse-alle-aufgaben": dict(gewaehlt=m(*range(1, 7))),
    "28-produktionsprozesse-alles": dict(gewaehlt=m(*range(1, 7)), minuten=90),
    "29-produktionsprozesse-ohne-lagerraeumung": dict(gewaehlt=m(1, 2, 3, 4), minuten=45),
    "30-produktionsprozesse-und-produktlebenszyklus": dict(gewaehlt=m(3, 4, 5) | p(3, 5), minuten=90),
    "31-bedingte-wahrscheinlichkeiten-alle-aufgaben": dict(gewaehlt=w(*range(1, 8))),
    "32-bedingte-wahrscheinlichkeiten-alles": dict(gewaehlt=w(*range(1, 8)), minuten=90),
    "33-bedingte-wahrscheinlichkeiten-ohne-sachtexte": dict(gewaehlt=w(1, 2, 3, 4, 5), minuten=45),
    "34-bedingte-wahrscheinlichkeiten-und-binomialverteilung": dict(gewaehlt=w(5, 6) | v(3, 7), minuten=90),
    "35-zufallsexperimente-alle-aufgaben": dict(gewaehlt=z(*range(1, 6))),
    "36-zufallsexperimente-alles": dict(gewaehlt=z(*range(1, 6)), minuten=90),
    "37-zufallsexperimente-ohne-komplexe": dict(gewaehlt=z(1, 2, 3, 4), minuten=45),
    "38-zufallsexperimente-und-bedingte-wahrscheinlichkeiten": dict(gewaehlt=z(1, 3, 5) | w(3, 5), minuten=90),
    "39-marktgleichgewicht-alle-aufgaben": dict(gewaehlt=g(1, 2, 3)),
    "40-marktgleichgewicht-alles": dict(gewaehlt=g(1, 2, 3), minuten=90),
    "41-marktgleichgewicht-ohne-ueberschuss": dict(gewaehlt=g(1, 2), minuten=45),
    "42-marktgleichgewicht-und-oekonomische-funktionen": dict(gewaehlt=g(1, 2, 3) | c(2, 3, 4), minuten=90),
    "43-renten-alle-aufgaben": dict(gewaehlt=r(1, 2, 3, 4, 5, 6)),
    "44-renten-alles": dict(gewaehlt=r(1, 2, 3, 4, 5, 6), minuten=90),
    "45-renten-ohne-teilmarkt-und-parameter": dict(gewaehlt=r(1, 2, 3, 4), minuten=45),
    "46-marktgleichgewicht-beide-teile": dict(gewaehlt=g(1, 2, 3) | r(2, 4, 6), minuten=90),
    "47-differentialrechnung-alle-aufgaben": dict(gewaehlt=d(*range(1, 16))),
    "48-differentialrechnung-alles": dict(gewaehlt=d(*range(1, 16)), minuten=90),
    "49-differentialrechnung-ohne-spezialfaelle": dict(gewaehlt=d(1, 2, 3, 4, 7, 8, 10, 11), minuten=45),
    "50-differentialrechnung-und-kosten": dict(gewaehlt=d(4, 7, 10, 13, 15) | k(3, 4), minuten=90),
    "51-zufallsgroessen-alle-aufgaben": dict(gewaehlt=x(*range(1, 6))),
    "52-zufallsgroessen-alles": dict(gewaehlt=x(*range(1, 6)), minuten=90),
    "53-zufallsgroessen-ohne-fehlende-werte": dict(gewaehlt=x(1, 2, 3), minuten=45),
    "54-zufallsgroessen-und-binomialverteilung": dict(gewaehlt=x(1, 2, 4) | v(3, 7), minuten=90),
    "55-matrizenrechnung-alle-aufgaben": dict(gewaehlt=t(*range(1, 7))),
    "56-matrizenrechnung-alles": dict(gewaehlt=t(*range(1, 7)), minuten=90),
    "57-matrizenrechnung-ohne-inverse": dict(gewaehlt=t(1, 2, 3), minuten=45),
    "58-matrizenrechnung-und-produktionsprozesse": dict(gewaehlt=t(3, 4, 6) | m(1, 2, 3), minuten=90),
    "59-gleichungssysteme-alle-aufgaben": dict(gewaehlt=s(*range(1, 6))),
    "60-gleichungssysteme-alles": dict(gewaehlt=s(*range(1, 6)), minuten=90),
    "61-gleichungssysteme-eindeutig-loesbar": dict(gewaehlt=s(1, 2), minuten=45),
    "62-gleichungssysteme-und-matrizenrechnung": dict(gewaehlt=s(3, 4) | t(5, 6), minuten=90),
    "63-regression-alle-aufgaben": dict(gewaehlt=n(1, 2, 3, 4)),
    "64-regression-alles": dict(gewaehlt=n(1, 2, 3, 4), minuten=90),
    "65-regression-mit-dem-rechner": dict(gewaehlt=n(3, 4), minuten=45),
    "66-regression-und-gleichungssysteme": dict(gewaehlt=n(2, 4) | s(1), minuten=90),
    "67-lineare-funktionen-alle-aufgaben": dict(gewaehlt=y(*range(1, 11))),
    "68-lineare-funktionen-alles": dict(gewaehlt=y(*range(1, 11)), minuten=90),
    "69-geraden-und-gleichungen": dict(gewaehlt=y(3, 5, 7, 8), minuten=45),
    "70-lineare-funktionen-und-regression": dict(gewaehlt=y(9, 10) | n(1, 3), minuten=90),
    "71-zufallsexperimente-alle-aufgaben": dict(gewaehlt=e(*range(1, 7))),
    "72-zufallsexperimente-alles": dict(gewaehlt=e(*range(1, 7)), minuten=90),
    "73-ereignisse-und-haeufigkeiten": dict(gewaehlt=e(1, 2, 3), minuten=45),
    "74-zufallsexperimente-und-bedingte-wahrscheinlichkeiten": dict(gewaehlt=e(3, 5, 6) | w(4, 5), minuten=90),
    "75-finanzmathematik-alle-aufgaben": dict(gewaehlt=f("zinseszins") | f("renten") | f("tilgungs")),
    "76-finanzmathematik-alles": dict(gewaehlt=f("zinseszins") | f("renten") | f("tilgungs"), minuten=90),
    "77-zinseszinsrechnung": dict(gewaehlt=f("zinseszins"), minuten=45),
    "79-wirtschaft-alles": dict(gewaehlt=c(1, 5) | p(3, 5) | m(2, 3, 4, 5), minuten=90),
    "78-renten-und-tilgung": dict(gewaehlt=f("renten", 3, 5, 6) | f("tilgungs", 1, 3, 4, 7), minuten=90),
}


def schreibe_daten(aufgaben):
    """daten.js für die Oberfläche (index.html): Aufgaben und die Checks aus _data/checks.json."""
    alle = json.loads((HIER.parent / "_data" / "checks.json").read_text(encoding="utf-8"))
    genutzt = {x for a in aufgaben for t in a["teilaufgaben"] for x in t["checks"]}
    lernbereiche = {}
    for x in alle:
        if x["check_id"] in genutzt:
            lb = lernbereiche.setdefault(x["Lernbereich"], {"slug": x["Lernbereich"],
                                                             "titel": x["LernbereichAnzeigename"], "checks": []})
            lb["checks"].append({"id": x["check_id"], "nr": x["Nummer"], "kurz": x["Schlagwort"], "kann": x["Ich kann"],
                                 **({"nurB": True} if nur_b(x["check_id"]) else {})})
    for lb in lernbereiche.values():
        lb["checks"].sort(key=lambda x: x["nr"])
    daten = {"punkteJeMinute": PUNKTE_JE_MINUTE, "anteilA": ANTEIL_A, "firma": FIRMA["waldkante"], "einheiten": EINHEITEN,
             "bilder": "aufgaben/waldkante/", "lernbereiche": list(lernbereiche.values()),
             "aufgaben": [{k: v for k, v in a.items() if k != "ordner"} for a in aufgaben]}
    (HIER / "daten.js").write_text("window.PROBEKLAUSUR = " + json.dumps(daten, ensure_ascii=False, indent=1) + ";\n",
                                   encoding="utf-8")


def main():
    aufgaben = lade("waldkante")
    fehler, n = pruefe(aufgaben)
    print(f"{len(aufgaben)} Aufgaben, {n} Kürzungen geprüft:", "ok" if not fehler else "")
    print("\n".join(fehler))
    if fehler or "--pruefe" in sys.argv:
        sys.exit(bool(fehler))
    schreibe_daten(aufgaben)
    nummern = {x for x in sys.argv[1:] if x.isdigit()}   # ohne Nummern: alle
    for name, wahl in PILOT.items():
        if nummern and name.split("-")[0] not in nummern:
            continue
        wahl = wahl or dict(gewaehlt=c(1, 2, 3, 4, 5, 6))
        auswahl = ([k for a in aufgaben if (k := kuerze(a, wahl["gewaehlt"]))] if name.endswith("alle-aufgaben")
                   else waehle(aufgaben, **wahl)[0])
        titel = " und ".join(t for schluessel, t in TITEL.items() if any(schluessel in x for x in wahl["gewaehlt"]))
        summe = sum(map(punkte, auswahl))
        a_punkte = sum(punkte(a) for a in auswahl if a["teil"] == "A")
        fehlt = wahl["gewaehlt"] - set().union(*map(checks_in, auswahl))
        minuten = round(summe / PUNKTE_JE_MINUTE / 5) * 5
        print(f"{name}: {summe} P ({a_punkte} in A), {minuten} min, {[a['id'].split('-')[1] for a in auswahl]}, "
              f"nicht dabei: {sorted(x[-2:] for x in fehlt) or '–'}")
        ziel = HIER / "_pilot" / name
        ziel.mkdir(parents=True, exist_ok=True)
        (ziel / "klausur.md").write_text(
            setze(auswahl, "waldkante", titel, f"{minuten} Minuten"), encoding="utf-8")
        for a in auswahl:
            for bild in bilder(a):
                shutil.copy(a["ordner"] / bild, ziel / bild)


if __name__ == "__main__":
    main()
