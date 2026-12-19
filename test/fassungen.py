"""Fassungen einer Testfrage: Vorlage mit Platzhaltern ``[[name]]`` und Wertezeilen (``varianten``).

Eine Frage ohne ``vorlage`` hat genau eine Fassung (``frage``/``antworten``).
Format und Regeln: test/README.md, Abschnitt „Varianten“.
"""

from __future__ import annotations

import math
import re

PLATZHALTER = re.compile(r"\[\[([A-Za-z_][A-Za-z0-9_]*)\]\]")
MAX_ANSWER_LENGTH = 90
EINZELWERT = re.compile(r"(?:\\\()?\[\[([A-Za-z_][A-Za-z0-9_]*)\]\](?:\\\))?")



def zahltext(x: float) -> str:
    """Zahl in LaTeX-Schreibweise der Wertezeilen: ganzzahlig ohne Komma, sonst höchstens 4 Nachkommastellen."""
    x = round(float(x), 6)
    if abs(x - round(x)) < 1e-9:
        return str(int(round(x)))
    return f"{x:.4f}".rstrip("0").replace(".", "{,}")


def term(*koeffizienten: float) -> str:
    """Polynomterm in x aus Koeffizienten (höchste Potenz zuerst): term(2, -6) -> '2x-6', term(1, 0, -4) -> 'x^2-4'."""
    teile = []
    grad = len(koeffizienten) - 1
    for i, c in enumerate(koeffizienten):
        k = grad - i
        if abs(c) < 1e-12:
            continue
        potenz = "" if k == 0 else "x" if k == 1 else f"x^{k}"
        betrag = "" if potenz and math.isclose(abs(c), 1) else zahltext(abs(c))
        teile.append(("-" if c < 0 else "+" if teile else "") + betrag + potenz)
    return "".join(teile) or "0"


def vz(x: float) -> str:
    """Zahl mit Vorzeichen, zum Anhängen an einen Term: vz(3) -> '+3', vz(-2) -> '-2'."""
    return ("-" if x < 0 else "+") + zahltext(abs(x))


RECHENNAMEN = {"sqrt": math.sqrt, "floor": math.floor, "ceil": math.ceil, "round": round, "abs": abs, "min": min, "max": max, "term": term, "vz": vz}


def fuelle(text: str, zeile: dict) -> str:
    return PLATZHALTER.sub(lambda m: str(zeile.get(m.group(1), m.group(0))), text)


def fassungen(frage: dict) -> list[dict]:
    """Alle Fassungen einer Frage als Liste von {frage, antworten, fehler}."""
    fehler = frage.get("fehler") if isinstance(frage.get("fehler"), list) else []
    vorlage, varianten = frage.get("vorlage"), frage.get("varianten")
    if not vorlage or not varianten:
        return [{"frage": frage.get("frage"), "antworten": frage.get("antworten"), "fehler": fehler}]
    return [
        {
            "frage": fuelle(vorlage["frage"], zeile),
            "antworten": [fuelle(a, zeile) for a in vorlage["antworten"]],
            "fehler": [fuelle(f, zeile) for f in vorlage["fehler"]] if isinstance(vorlage.get("fehler"), list) else fehler,
        }
        for zeile in varianten
    ]


def zahlwert(text: str) -> float:
    """Wert einer Wertezeile: deutsche Zahl (LaTeX oder Fließtext), \\sqrt{…} oder \\frac{…}{…}."""
    t = text.strip().replace("{,}", ".").replace("\\,", "").replace("−", "-")
    t = re.sub(r"(\d),(\d)", r"\1.\2", t)  # Dezimalkomma im Fließtext (Fehlertexte)
    t = re.sub(r"\\sqrt\{([^{}]+)\}", r"sqrt(\1)", t)
    t = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"((\1)/(\2))", t)
    if not re.fullmatch(r"[-+*/().0-9sqrt ]+", t):
        raise ValueError(f"kein Zahlwert: {text!r}")
    return float(eval(t, {"__builtins__": {}}, {"sqrt": math.sqrt}))


def pruefe(frage: dict) -> list[str]:
    """Prüft Vorlage, Wertezeilen und Rechnung einer Frage; leere Liste = in Ordnung."""
    vorlage, varianten, rechnung = frage.get("vorlage"), frage.get("varianten"), frage.get("rechnung")
    if vorlage is None and varianten is None and rechnung is None:
        return []
    probleme: list[str] = []
    if (
        not isinstance(vorlage, dict)
        or not isinstance(vorlage.get("frage"), str)
        or not isinstance(vorlage.get("antworten"), list)
        or len(vorlage["antworten"]) != 4
        or not all(isinstance(a, str) for a in vorlage["antworten"])
    ):
        return ["'vorlage' braucht 'frage' und genau 4 'antworten'"]
    if not isinstance(varianten, list) or len(varianten) < 2:
        return ["'varianten' braucht mindestens 2 Wertezeilen"]

    namen = set(PLATZHALTER.findall(vorlage["frage"]))
    for a in vorlage["antworten"]:
        namen |= set(PLATZHALTER.findall(a))
    fehlertexte = vorlage.get("fehler")
    if fehlertexte is not None:
        if not isinstance(fehlertexte, list) or len(fehlertexte) > 3 or not all(isinstance(f, str) for f in fehlertexte):
            return ["'vorlage.fehler' braucht höchstens 3 Texte"]
        for f in fehlertexte:
            namen |= set(PLATZHALTER.findall(f))
    gesehen = set()
    for nr, zeile in enumerate(varianten, start=1):
        if not isinstance(zeile, dict) or not all(isinstance(v, str) and v for v in zeile.values()):
            probleme.append(f"Variante {nr}: Wertezeile muss Texte enthalten")
            continue
        hilfswerte = {k for k in zeile if k not in namen}
        ungenutzt = {k for k in hilfswerte if not any(re.search(rf"\b{k}\b", a) for a in (rechnung or {}).values())}
        if not namen <= set(zeile) or ungenutzt:
            probleme.append(f"Variante {nr}: Schlüssel {sorted(zeile)} passen nicht zu den Platzhaltern {sorted(namen)}")
            continue
        antworten = [fuelle(a, zeile) for a in vorlage["antworten"]]
        if len(set(antworten)) != 4:
            probleme.append(f"Variante {nr}: Antworten nicht verschieden")
        if any(len(a) > MAX_ANSWER_LENGTH for a in antworten):
            probleme.append(f"Variante {nr}: Antwort über {MAX_ANSWER_LENGTH} Zeichen")
        schluessel = tuple(sorted(zeile.items()))
        if schluessel in gesehen:
            probleme.append(f"Variante {nr}: doppelte Wertezeile")
        gesehen.add(schluessel)

        if isinstance(rechnung, dict):
            werte = {}
            for name, text in zeile.items():
                try:
                    werte[name] = zahlwert(text)
                except (ValueError, SyntaxError, ZeroDivisionError):
                    pass  # Textplatzhalter (Kontext, Einheit) stehen der Rechnung nicht zur Verfügung
            basis = {k: v for k, v in werte.items() if k not in rechnung}
            for name, ausdruck in rechnung.items():
                try:
                    soll = eval(ausdruck, {"__builtins__": {}}, {**basis, **RECHENNAMEN})
                except Exception as fehler:  # Ausdruck stammt aus der Quelldatei
                    probleme.append(f"Variante {nr}: Rechnung '{name}' nicht auswertbar ({fehler})")
                    continue
                if isinstance(soll, str):  # Term oder Zahl mit Vorzeichen: als Text vergleichen
                    if soll != zeile.get(name):
                        probleme.append(f"Variante {nr}: '{name}' = {zeile.get(name)}, Rechnung {ausdruck} ergibt {soll}")
                    continue
                if name not in werte:
                    probleme.append(f"Variante {nr}: '{name}' = {zeile.get(name)} ist kein Zahlwert")
                    continue
                soll = float(soll)
                if not math.isclose(soll, werte[name], rel_tol=1e-9, abs_tol=1e-9):
                    probleme.append(f"Variante {nr}: '{name}' = {zeile.get(name)}, Rechnung {ausdruck} ergibt {soll:g}")
            # Antworten, die nur aus einem Platzhalter bestehen, müssen auch dem Wert nach verschieden sein
            einzel = [m.group(1) for a in vorlage["antworten"] if (m := EINZELWERT.fullmatch(a.strip()))]
            einzelwerte = [round(werte[k], 9) for k in einzel if k in werte]
            if len(set(einzelwerte)) != len(einzelwerte):
                probleme.append(f"Variante {nr}: zwei Antworten haben denselben Wert")

    erste = fassungen(frage)[0]
    if erste["frage"] != frage.get("frage") or erste["antworten"] != frage.get("antworten"):
        probleme.append("'frage'/'antworten' entsprechen nicht der ersten Variante")
    if fehlertexte is not None and erste["fehler"] != frage.get("fehler"):
        probleme.append("'fehler' entspricht nicht der ersten Variante")
    return probleme
