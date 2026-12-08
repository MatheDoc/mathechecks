"""Kennzahlen diskreter Zufallsgrößen im Sachkontext.

Jede Aufgabe beschreibt einen Sachkontext und zeigt die Verteilung als ``wkt-tabelle``
(``None`` = leere Zelle; x-Werte als LaTeX-Strings, damit Dezimalkomma und Terme wie
``p-12`` möglich sind).

Generatoren (je eine Sammlung):
    KennzahlenEWSigmaGenerator   – volle Tabelle: E(X), σ(X) und (falls sinnvoll) Hochrechnung
    KennzahlenFehlWskGenerator   – ein fehlender Wert (Hauptgewinn, Preis, Einsatz) und eine
                                   fehlende Wahrscheinlichkeit aus einer Bedingung an E(X)
    KennzahlenFehlWsk2Generator  – zwei fehlende Wahrscheinlichkeiten aus Summe 1 und E(X)

Alle Wahrscheinlichkeiten sind Hundertstel, alle Werte ganz oder mit höchstens zwei
Nachkommastellen; gerechnet wird exakt mit ``Fraction``.
"""

from __future__ import annotations

import random
from dataclasses import dataclass
from fractions import Fraction
from math import sqrt

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator


# -- Hilfsfunktionen ---------------------------------------------------------------------

def _q(h: int) -> Fraction:
    return Fraction(h, 100)


def _txt(x: Fraction | float, stellen: int = 2) -> str:
    """Zahl für Fließtext: Dezimalkomma, ohne überflüssige Nullen."""
    text = f"{float(x):.{stellen}f}"
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return "0" if text == "-0" else text.replace(".", ",")


def _euro(x: Fraction | float) -> str:
    return str(int(x)) if float(x) == int(x) else f"{float(x):.2f}".replace(".", ",")


def _tex(x: Fraction | float) -> str:
    """Zahl für LaTeX (Tabellenzelle): Dezimalkomma als {,}."""
    return _txt(x).replace(",", "{,}")


def _anteile(rng: random.Random, bereiche: list[tuple[int, int]]) -> list[Fraction]:
    """Hundertstel in den Bereichen (in Prozent), Summe genau 100."""
    for _ in range(10_000):
        h = [rng.randint(lo, hi) for lo, hi in bereiche[:-1]]
        rest = 100 - sum(h)
        lo, hi = bereiche[-1]
        if lo <= rest <= hi:
            return [_q(v) for v in h + [rest]]
    raise RuntimeError("keine passenden Anteile gefunden")


def _ew(x: list[Fraction], p: list[Fraction]) -> Fraction:
    return sum((a * b for a, b in zip(x, p)), Fraction(0))


def _sigma(x: list[Fraction], p: list[Fraction]) -> float:
    e = _ew(x, p)
    return sqrt(float(sum(((a - e) ** 2 * b for a, b in zip(x, p)), Fraction(0))))


def _tabelle(x: list, p: list) -> dict:
    return {"type": "plot", "spec": {"type": "wkt-tabelle", "x": x, "p": p}}


def _p_zelle(p: Fraction | None) -> float | None:
    return None if p is None else round(float(p), 2)


def _num(x: Fraction | float, tol: float = 0.01, dec: int = 2) -> str:
    return numerical(float(x), tolerance=tol, decimals=dec)


# -- Sachkontexte mit vollständiger Verteilung (Check 2) ---------------------------------

@dataclass
class Kontext:
    einleitung: str
    x: list[Fraction]
    p: list[Fraction]
    einheit: str                     # "€", "" …
    hochrechnung: str | None = None  # Arbeitsauftrag mit {n}
    n: int = 0


def _losbude(rng: random.Random) -> Kontext:
    einsatz = Fraction(rng.choice([1, 2]))
    preise = sorted(rng.sample([1, 2, 3, 5], 2))
    haupt = rng.choice([10, 20, 25, 50])
    x = [-einsatz] + [Fraction(a) - einsatz for a in preise] + [Fraction(haupt) - einsatz]
    p = _anteile(rng, [(50, 70), (15, 30), (5, 15), (1, 4)])
    return Kontext(
        einleitung=(
            f"Bei einer Losbude kostet ein Los {_euro(einsatz)} €. Es gibt Nieten, zwei kleinere Gewinne von "
            f"{preise[0]} € und {preise[1]} € sowie einen Hauptgewinn von {haupt} €. "
            "Die Zufallsgröße $ X $ beschreibt den Gewinn einer spielenden Person pro Los "
            "(Auszahlung minus Einsatz) in €."
        ),
        x=x, p=p, einheit="€",
        hochrechnung="Bestimme den Gesamtgewinn aller Spielenden, der bei {n} verkauften Losen zu erwarten ist.",
        n=rng.choice([200, 400, 500, 1000]),
    )


def _produktion(rng: random.Random) -> Kontext:
    produkt = rng.choice(["Kopfhörer", "Rucksäcke", "Keramikschalen", "Gartenstühle"])
    preis = rng.randint(30, 80)
    preis_b = round(preis * rng.choice([0.5, 0.6, 0.7]))
    kosten = Fraction(rng.randint(int(preis * 2.5), int(preis * 4.5)), 10)
    entsorgung = Fraction(rng.choice([0, 1, 2, 3]))
    x = [Fraction(preis) - kosten, Fraction(preis_b) - kosten, -kosten - entsorgung]
    p = _anteile(rng, [(82, 94), (4, 12), (1, 6)])
    entsorg_txt = f" und verursacht Entsorgungskosten von {_euro(entsorgung)} €" if entsorgung else ""
    return Kontext(
        einleitung=(
            f"Ein Betrieb stellt {produkt} her. Einwandfreie Stücke werden für {preis} € verkauft, B-Ware für "
            f"{preis_b} €. Ausschussware ist unverkäuflich{entsorg_txt}. Die variablen Stückkosten betragen "
            f"{_euro(kosten)} €. Die Zufallsgröße $ X $ beschreibt den Deckungsbeitrag pro Stück in € "
            "(der Reihe nach: einwandfrei, B-Ware, Ausschuss)."
        ),
        x=x, p=p, einheit="€",
        hochrechnung="Bestimme den Deckungsbeitrag, der bei einer Produktion von {n} Stück zu erwarten ist.",
        n=rng.choice([500, 1000, 2000, 5000]),
    )


def _onlineshop(rng: random.Random) -> Kontext:
    standard = rng.randint(6, 12)
    express = standard + rng.randint(3, 8)
    ruecksendung = rng.randint(3, 9)
    x = [Fraction(-ruecksendung), Fraction(standard), Fraction(express)]
    p = _anteile(rng, [(5, 20), (50, 75), (10, 30)])
    return Kontext(
        einleitung=(
            f"Ein Onlineshop verdient an einer Bestellung mit Standardversand {standard} €, mit Expressversand "
            f"{express} €. Wird die Ware zurückgeschickt, macht der Shop {ruecksendung} € Verlust. "
            "Die Zufallsgröße $ X $ beschreibt den Gewinn pro Bestellung in €."
        ),
        x=x, p=p, einheit="€",
        hochrechnung="Bestimme den Gesamtgewinn, der bei {n} Bestellungen zu erwarten ist.",
        n=rng.choice([1000, 2000, 2500, 4000]),
    )


def _bewertung(rng: random.Random) -> Kontext:
    p = _anteile(rng, [(2, 10), (4, 12), (10, 25), (25, 40), (25, 45)])
    return Kontext(
        einleitung=(
            "Ein Hotel wird in einem Bewertungsportal mit 1 bis 5 Sternen bewertet. Die Zufallsgröße $ X $ "
            "beschreibt die Anzahl der Sterne einer zufällig ausgewählten Bewertung."
        ),
        x=[Fraction(k) for k in range(1, 6)], p=p, einheit="",
    )


def _notdienst(rng: random.Random) -> Kontext:
    p = _anteile(rng, [(15, 35), (25, 40), (15, 30), (5, 15), (1, 8)])
    return Kontext(
        einleitung=(
            "Ein Heizungsbetrieb bietet einen Notdienst an. Die Zufallsgröße $ X $ beschreibt die Anzahl der "
            "Notfalleinsätze an einem Tag."
        ),
        x=[Fraction(k) for k in range(5)], p=p, einheit="",
        hochrechnung="Bestimme die Anzahl der Notfalleinsätze, die in {n} Tagen zu erwarten ist.",
        n=rng.choice([100, 200, 250, 300]),
    )


def _versicherung(rng: random.Random) -> Kontext:
    werte = [0, rng.choice([200, 300, 500]), rng.choice([1000, 1500, 2000]), rng.choice([5000, 8000, 10000])]
    p = _anteile(rng, [(80, 92), (4, 12), (1, 6), (1, 2)])
    return Kontext(
        einleitung=(
            "Eine Versicherung wertet die Schadenzahlungen für Fahrradversicherungen aus. Die Zufallsgröße $ X $ "
            "beschreibt die Zahlung der Versicherung für einen Vertrag in einem Jahr in €."
        ),
        x=[Fraction(w) for w in werte], p=p, einheit="€",
        hochrechnung="Bestimme die Gesamtzahlung, mit der die Versicherung bei {n} Verträgen pro Jahr rechnen muss.",
        n=rng.choice([1000, 2000, 5000]),
    )


_KONTEXTE = [_losbude, _produktion, _onlineshop, _bewertung, _notdienst, _versicherung]


class KennzahlenEWSigmaGenerator(TaskGenerator):
    """Vollständige Verteilung im Sachkontext: E(X), σ(X), ggf. Hochrechnung."""

    generator_key = "stochastik.zufallsgroessen.kennzahlen_ew_sigma"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        for i in range(count):
            k = _KONTEXTE[i % len(_KONTEXTE)](rng)
            e = _ew(k.x, k.p)
            s = _sigma(k.x, k.p)
            fragen = [
                "Berechne den Erwartungswert von $ X $.",
                "Berechne die Standardabweichung von $ X $ (auf zwei Nachkommastellen gerundet).",
            ]
            einheit = f" {k.einheit}" if k.einheit else ""
            antworten = [_num(e, 0.0001, 4) + einheit, _num(round(s, 2), 0.01, 2) + einheit]
            if k.hochrechnung:
                fragen.append(k.hochrechnung.format(n=f"{k.n:,}".replace(",", " ")))
                antworten.append(_num(k.n * e, 0.01, 2) + einheit)
            tasks.append(Task(
                einleitung=k.einleitung,
                fragen=fragen,
                antworten=antworten,
                visual=_tabelle([_tex(v) for v in k.x], [_p_zelle(v) for v in k.p]),
            ))
        return tasks


# -- Check 4: ein fehlender Wert und eine fehlende Wahrscheinlichkeit --------------------

def _bedingung_betreiber(b: Fraction) -> str:
    if b == 0:
        return "das Spiel fair ist"
    return f"der Betreiber pro Spiel im Mittel {_euro(b)} € einnimmt"


def _fehl_hauptgewinn(rng: random.Random) -> Task:
    """Losbude: X = Gewinn; Nieten-Wkt und Hauptgewinn fehlen, Bedingung an E(X)."""
    while True:
        einsatz = Fraction(rng.choice([1, 2, 3]))
        preise = sorted(rng.sample([1, 2, 3, 4, 5, 6], 2))
        p = _anteile(rng, [(50, 75), (10, 30), (5, 15), (1, 5)])
        b = Fraction(rng.choice([0, 10, 20, 25, 30, 40, 50]), 100) * einsatz
        # E(X) = −b  ⇒  Gewinn beim Hauptgewinn aus der Erwartungswertgleichung
        rest = -einsatz * p[0] + sum((Fraction(a) - einsatz) * q for a, q in zip(preise, p[1:3]))
        haupt = (-b - rest) / p[3] + einsatz
        if haupt.denominator == 1 and preise[1] + 4 <= haupt <= 80:
            break
    x = [-einsatz] + [Fraction(a) - einsatz for a in preise] + [haupt - einsatz]
    x_zelle = [_tex(v) for v in x[:-1]] + [None]
    p_zelle = [None] + [_p_zelle(v) for v in p[1:]]
    einleitung = (
        f"Bei einem Glücksspiel beträgt der Einsatz {_euro(einsatz)} €. Ausgezahlt werden nichts, {preise[0]} €, "
        f"{preise[1]} € oder ein Hauptgewinn. Die Zufallsgröße $ X $ beschreibt den Gewinn einer spielenden "
        "Person (Auszahlung minus Einsatz) in €. In der Tabelle fehlen die Wahrscheinlichkeit für eine Niete "
        "und der Gewinn beim Hauptgewinn."
    )
    fragen = [
        "Bestimme die Wahrscheinlichkeit für eine Niete.",
        f"Bestimme die Auszahlung beim Hauptgewinn so, dass {_bedingung_betreiber(b)}.",
    ]
    antworten = [numerical_stochastik_calc(float(p[0])), _num(haupt) + " €"]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten, visual=_tabelle(x_zelle, p_zelle))


def _fehl_preis(rng: random.Random) -> Task:
    """Produktion: Preis p steckt in zwei Werten; Wkt für A-Ware fehlt; Ziel-Deckungsbeitrag."""
    produkt = rng.choice(["Smoothies", "Lampen", "Holzspielzeuge", "Notizbücher"])
    rabatt = rng.choice([20, 30, 40, 50])
    faktor = Fraction(100 - rabatt, 100)
    kosten = Fraction(rng.randint(5, 40), 10) * rng.choice([1, 2, 5])
    entsorgung = Fraction(rng.choice([0, 0, 2, 5]), 10)
    p = _anteile(rng, [(85, 95), (3, 10), (1, 5)])
    ziel = Fraction(rng.randint(int(kosten * 3), int(kosten * 12)), 10)
    # E(X) = p·(pA + faktor·pB) − kosten − entsorgung·pX = ziel
    preis = (ziel + kosten + entsorgung * p[2]) / (p[0] + faktor * p[1])
    k = _tex(kosten)
    x_zelle = [f"p-{k}", f"{_tex(faktor)}p-{k}", _tex(-kosten - entsorgung)]
    p_zelle = [None, _p_zelle(p[1]), _p_zelle(p[2])]
    entsorg_txt = (
        f" und verursacht Entsorgungskosten von {_euro(entsorgung)} €" if entsorgung else ""
    )
    einleitung = (
        f"Ein Betrieb stellt {produkt} her. Einwandfreie Ware wird zum Preis $ p $ (in €) verkauft, B-Ware mit "
        f"{rabatt} % Rabatt. Ausschuss ist unverkäuflich{entsorg_txt}. Die variablen Stückkosten betragen "
        f"{_euro(kosten)} €. Die Zufallsgröße $ X $ beschreibt den Deckungsbeitrag pro Stück in € "
        "(der Reihe nach: einwandfrei, B-Ware, Ausschuss)."
    )
    fragen = [
        "Bestimme die Wahrscheinlichkeit für einwandfreie Ware.",
        f"Bestimme den Preis $ p $, bei dem der Deckungsbeitrag pro Stück im Mittel {_euro(ziel)} € beträgt "
        "(auf Cent gerundet).",
    ]
    antworten = [numerical_stochastik_calc(float(p[0])), _num(round(float(preis), 2)) + " €"]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten, visual=_tabelle(x_zelle, p_zelle))


def _fehl_einsatz(rng: random.Random) -> Task:
    """Glücksrad: Einsatz e steckt in allen Werten; Nieten-Wkt fehlt; Bedingung an E(X)."""
    auszahl = [Fraction(0)] + [Fraction(a) for a in sorted(rng.sample([1, 2, 3, 5, 8, 10, 20], 3))]
    p = _anteile(rng, [(40, 70), (15, 35), (5, 20), (1, 8)])
    b = Fraction(rng.choice([0, 10, 20, 25, 30, 50]), 100)
    einsatz = _ew(auszahl, p) + b
    x_zelle = ["-e"] + [f"{_tex(a)}-e" for a in auszahl[1:]]
    p_zelle = [None] + [_p_zelle(v) for v in p[1:]]
    aus_txt = ", ".join(f"{_euro(a)} €" for a in auszahl[1:])
    einleitung = (
        f"Bei einem Glücksrad werden nichts oder {aus_txt} ausgezahlt. Der Einsatz $ e $ (in €) soll noch "
        "festgelegt werden. Die Zufallsgröße $ X $ beschreibt den Gewinn einer spielenden Person "
        "(Auszahlung minus Einsatz) in €."
    )
    fragen = [
        "Bestimme die Wahrscheinlichkeit, dass nichts ausgezahlt wird.",
        f"Bestimme den Einsatz $ e $ so, dass {_bedingung_betreiber(b)}.",
    ]
    antworten = [numerical_stochastik_calc(float(p[0])), _num(einsatz) + " €"]
    return Task(einleitung=einleitung, fragen=fragen, antworten=antworten, visual=_tabelle(x_zelle, p_zelle))


class KennzahlenFehlWskGenerator(TaskGenerator):
    """Ein fehlender Wert (Hauptgewinn, Preis oder Einsatz) und eine fehlende Wahrscheinlichkeit."""

    generator_key = "stochastik.zufallsgroessen.kennzahlen_fehlende_wsk"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        bauer = [_fehl_hauptgewinn, _fehl_einsatz, _fehl_preis]
        return [bauer[i % len(bauer)](rng) for i in range(count)]


# -- Check 5: zwei fehlende Wahrscheinlichkeiten -----------------------------------------

def _zwei_aus(rng: random.Random, x: list[Fraction], p: list[Fraction], erlaubt: list[int]) -> tuple[int, int]:
    """Zwei Indizes mit verschiedenen Werten ungleich 0 (sonst entartet das Gleichungssystem)."""
    kandidaten = [i for i in erlaubt if x[i] != 0]
    i, j = sorted(rng.sample(kandidaten, 2))
    return i, j


def _zwei_bewertung(rng: random.Random):
    x = [Fraction(k) for k in range(1, 6)]
    p = _anteile(rng, [(2, 10), (4, 12), (10, 25), (25, 40), (25, 45)])
    i, j = _zwei_aus(rng, x, p, list(range(5)))
    einleitung = (
        "Ein Restaurant wird in einem Bewertungsportal mit 1 bis 5 Sternen bewertet. Die Zufallsgröße $ X $ "
        f"beschreibt die Anzahl der Sterne einer zufällig ausgewählten Bewertung. Im Mittel erhält das "
        f"Restaurant {_txt(_ew(x, p))} Sterne."
    )
    namen = [(f"eine Bewertung mit {int(x[k])} Stern{'en' if x[k] != 1 else ''}",
              f"{int(x[k])} Stern{'e' if x[k] != 1 else ''}") for k in (i, j)]
    return einleitung, x, p, i, j, namen


def _zwei_gluecksrad(rng: random.Random):
    while True:
        x = [Fraction(0)] + [Fraction(a) for a in sorted(rng.sample([1, 2, 3, 5, 10], 3))]
        p = _anteile(rng, [(35, 65), (15, 35), (5, 20), (2, 10)])
        einsatz = Fraction(rng.choice([100, 150, 200, 250, 300]), 100)
        b = einsatz - _ew(x, p)
        if Fraction(5, 100) <= b <= einsatz / 3:
            break
    i, j = _zwei_aus(rng, x, p, [1, 2, 3])
    einleitung = (
        f"Bei einem Glücksrad beträgt der Einsatz {_euro(einsatz)} €. Die Zufallsgröße $ X $ beschreibt die "
        f"Auszahlung in €. Der Betreiber nimmt pro Spiel im Mittel {_euro(b)} € ein."
    )
    namen = [(f"eine Auszahlung von {_euro(x[k])} €", f"{_euro(x[k])} €") for k in (i, j)]
    return einleitung, x, p, i, j, namen


def _zwei_notdienst(rng: random.Random):
    x = [Fraction(k) for k in range(5)]
    p = _anteile(rng, [(15, 35), (25, 40), (15, 30), (5, 15), (1, 8)])
    i, j = _zwei_aus(rng, x, p, [1, 2, 3, 4])
    einleitung = (
        "Ein Elektrobetrieb bietet einen Notdienst an. Die Zufallsgröße $ X $ beschreibt die Anzahl der "
        f"Notfalleinsätze an einem Tag. Im Mittel sind es {_txt(_ew(x, p))} Einsätze pro Tag."
    )
    namen = [("genau einen Einsatz", "1 Einsatz") if x[k] == 1 else (f"genau {int(x[k])} Einsätze", f"{int(x[k])} Einsätze")
             for k in (i, j)]
    return einleitung, x, p, i, j, namen


def _zwei_nutzung(rng: random.Random):
    kurz = Fraction(rng.choice([30, 40, 45, 60]))
    lang = Fraction(rng.choice([300, 365, 400, 450]))
    p_kurz = _q(rng.randint(55, 92))
    x, p = [kurz, lang], [p_kurz, 1 - p_kurz]
    einleitung = (
        "Ein Hersteller verkauft E-Scooter an Verleihfirmen und an Privatleute. Ein Verleihfahrzeug wird im "
        f"Durchschnitt {int(kurz)} Tage genutzt, ein privater E-Scooter {int(lang)} Tage. Die Zufallsgröße "
        "$ X $ beschreibt die Nutzungsdauer eines zufällig ausgewählten E-Scooters dieses Herstellers in Tagen. "
        f"Die mittlere Nutzungsdauer beträgt {_txt(_ew(x, p))} Tage."
    )
    namen = [("ein Verleihfahrzeug", "Verleihfahrzeug"), ("einen privaten E-Scooter", "privater E-Scooter")]
    return einleitung, x, p, 0, 1, namen


class KennzahlenFehlWsk2Generator(TaskGenerator):
    """Zwei Wahrscheinlichkeiten fehlen; Summe 1 und E(X) liefern das Gleichungssystem."""

    generator_key = "stochastik.zufallsgroessen.kennzahlen_fehlende_wsk_zwei"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        bauer = [_zwei_bewertung, _zwei_gluecksrad, _zwei_notdienst, _zwei_nutzung]
        tasks: list[Task] = []
        for n in range(count):
            einleitung, x, p, i, j, namen = bauer[n % len(bauer)](rng)
            p_zelle = [None if k in (i, j) else _p_zelle(v) for k, v in enumerate(p)]
            (frage1, label1), (frage2, label2) = namen
            fragen = [f"Bestimme die Wahrscheinlichkeiten für {frage1} und für {frage2}."]
            antworten = [
                f"{label1}: {numerical_stochastik_calc(float(p[i]))}, "
                f"{label2}: {numerical_stochastik_calc(float(p[j]))}"
            ]
            tasks.append(Task(
                einleitung=einleitung,
                fragen=fragen,
                antworten=antworten,
                visual=_tabelle([_tex(v) for v in x], p_zelle),
            ))
        return tasks
