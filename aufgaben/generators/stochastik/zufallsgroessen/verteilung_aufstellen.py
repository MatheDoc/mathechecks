"""Wahrscheinlichkeitsverteilung einer Zufallsgröße aus einem Baumdiagramm aufstellen.

Jede Aufgabe zeigt ein vollständiges Baumdiagramm (Visual ``baum``, Werte an den Ästen)
und beschreibt, welcher Wert der Zufallsgröße zu welchem Ergebnis gehört. Darunter steht
die leere Verteilungstabelle (``spec.verteilung``, Kopfzeile mit den Ergebnisgruppen in
Worten, nicht als Pfade: das Zuordnen der Pfade ist Teil der Aufgabe); Wert von X und
Wahrscheinlichkeit werden je Gruppe direkt in die Tabelle eingetragen. Mindestens eine
Gruppe fasst mehrere Pfade zusammen (Pfadadditionsregel), Werte sind oft negativ oder
nicht ganzzahlig.

Szenarien (reihum):
  1. Produktion mit zwei unabhängigen Fehlern: A-Ware, B-Ware (genau ein Fehler), Ausschuss;
     X = Deckungsbeitrag pro Stück
  2. Gewinnspiel mit zwei Glücksrädern; X = Gewinn = Auszahlung − Einsatz
  3. Fachhandel: Produktart, dann Kategorie; Gewinn bei einer Produktart unabhängig von der
     Kategorie; X = Gewinn pro verkauftem Gerät
  4. Ungleich lange Pfade (eine Gruppe ohne zweite Stufe); X = Mittelwert bzw. Umsatz je Gruppe
"""

from __future__ import annotations

import random
from fractions import Fraction

from aufgaben.core.models import Task
from aufgaben.core.placeholders import numerical, numerical_stochastik_calc
from aufgaben.generators.base import TaskGenerator

_STRICH = "̅"  # Überstrich für Gegenereignisse im Baum


def _q(hundertstel: int) -> Fraction:
    return Fraction(hundertstel, 100)


def _dez(x: Fraction | float, stellen: int = 2) -> str:
    """Zahl mit Dezimalkomma, ohne überflüssige Nullen (für Kanten und Fließtext)."""
    text = f"{float(x):.{stellen}f}".rstrip("0").rstrip(".")
    return text.replace(".", ",") if text not in ("", "-0") else "0"


def _euro(x: Fraction | float) -> str:
    """Geldbetrag im Fließtext: ganze Euro ohne, sonst mit zwei Nachkommastellen."""
    if float(x) == int(x):
        return str(int(x))
    return f"{float(x):.2f}".replace(".", ",")


def _kante(label: str, p: Fraction, kinder: list[dict] | None = None) -> dict:
    knoten: dict = {"label": label, "kante": _dez(p)}
    if kinder:
        knoten["children"] = kinder
    return knoten


_AUFTRAG = "Vervollständige die Tabelle zur Wahrscheinlichkeitsverteilung von $ X $."


def _task(einleitung: str, kinder: list[dict], gruppen: list[tuple[str, Fraction, Fraction]]) -> Task:
    """Baum mit leerer Verteilungstabelle; ``gruppen``: (Ergebnis in Worten, Wert von X, Wahrscheinlichkeit)."""
    antworten: list[str] = []
    felder: dict[str, int] = {}
    for k, (_, wert, p) in enumerate(gruppen):
        felder[f"x{k}"] = len(antworten)
        antworten.append(numerical(float(wert), tolerance=0.01, decimals=2))
        felder[f"p{k}"] = len(antworten)
        antworten.append(numerical_stochastik_calc(float(p)))
    n = len(gruppen)
    spec = {
        "type": "baum",
        "baum": {"children": kinder},
        "verteilung": {"ergebnisse": [g for g, _, _ in gruppen], "x": [None] * n, "p": [None] * n},
        "felder": felder,
    }
    return Task(einleitung=einleitung, fragen=[""] * len(antworten), antworten=antworten,
                visual={"type": "plot", "spec": spec}, auftrag=_AUFTRAG)


# -- 1. Produktion mit zwei unabhängigen Fehlern ------------------------------------------

_PRODUKTE = [
    # (Plural, Singular mit Artikel „eine/ein …“, Fehler 1 (Label), Fehler 2 (Label), Preisbereich, Kostenanteil)
    ("Keramiktassen", "eine Tasse", ("einen Glasurfehler", "G"), ("einen Formfehler", "F"), (12, 20)),
    ("Rucksäcke", "ein Rucksack", ("einen Nahtfehler", "N"), ("einen Druckfehler", "D"), (40, 60)),
    ("Fahrradhelme", "ein Helm", ("einen Lackfehler", "L"), ("einen Polsterfehler", "P"), (50, 80)),
    ("Holzspielzeuge", "ein Spielzeug", ("einen Farbfehler", "F"), ("einen Montagefehler", "M"), (20, 35)),
]


def _produktion(rng: random.Random, idx: int) -> Task:
    plural, singular, (f1_text, f1), (f2_text, f2), (pmin, pmax) = _PRODUKTE[idx % len(_PRODUKTE)]
    p1 = _q(rng.choice([2, 3, 4, 5, 6, 8, 10]))
    p2 = _q(rng.choice([2, 3, 4, 5, 6, 8, 10, 12]))
    preis_a = rng.randint(pmin, pmax)
    preis_b = round(preis_a * rng.choice([0.5, 0.6, 0.7]))
    kosten = Fraction(rng.randint(int(preis_a * 0.25 * 10), int(preis_a * 0.45 * 10)), 10)
    entsorgung = Fraction(rng.choice([0, 0, 5, 10, 15, 20]), 10)

    w_a = (1 - p1) * (1 - p2)
    w_b = p1 * (1 - p2) + (1 - p1) * p2
    w_x = p1 * p2

    baum = [
        _kante(f1, p1, [_kante(f2, p2), _kante(f2 + _STRICH, 1 - p2)]),
        _kante(f1 + _STRICH, 1 - p1, [_kante(f2, p2), _kante(f2 + _STRICH, 1 - p2)]),
    ]

    entsorg_txt = (
        f" Für jedes Stück mit beiden Fehlern entstehen zusätzlich Entsorgungskosten von {_euro(entsorgung)} €."
        if entsorgung else ""
    )
    einleitung = (
        f"Eine Manufaktur stellt {plural} her. In der Produktion hat {singular} mit der Wahrscheinlichkeit "
        f"{_dez(p1)} {f1_text} ($ {f1} $) und unabhängig davon mit der Wahrscheinlichkeit {_dez(p2)} "
        f"{f2_text} ($ {f2} $).<br>"
        f"Einwandfreie Stücke werden für {_euro(preis_a)} € verkauft, Stücke mit genau einem Fehler als "
        f"B-Ware für {_euro(preis_b)} €. Stücke mit beiden Fehlern sind unverkäuflich.{entsorg_txt} "
        f"Die variablen Stückkosten betragen {_euro(kosten)} €.<br>"
        "Die Zufallsgröße $ X $ beschreibt den Deckungsbeitrag pro Stück in € (Erlös minus variable Kosten"
        f"{' und gegebenenfalls Entsorgungskosten' if entsorgung else ''})."
    )
    gruppen = [
        ("einwandfrei", preis_a - kosten, w_a),
        ("genau ein Fehler", preis_b - kosten, w_b),
        ("beide Fehler", -kosten - entsorgung, w_x),
    ]
    return _task(einleitung, baum, gruppen)


# -- 2. Gewinnspiel mit zwei Glücksrädern -------------------------------------------------

_ORTE = ["einem Schulfest", "einem Stadtfest", "einem Weihnachtsmarkt", "einer Kirmes"]


def _gewinnspiel(rng: random.Random, idx: int) -> Task:
    q1 = _q(rng.choice([10, 20, 25, 30, 40, 50]))
    q2 = _q(rng.choice([10, 20, 25, 30, 40, 50]))
    einsatz = Fraction(rng.choice([1, 2, 2, 3, 5]))
    zwei = Fraction(rng.choice([4, 5, 6, 8, 10, 15, 20])) * einsatz
    eins = Fraction(rng.choice([5, 10, 15, 20]), 10) * einsatz
    # Der Stand soll im Mittel verdienen: sonst die größere Gewinnwahrscheinlichkeit senken
    stufen = [_q(h) for h in (10, 20, 25, 30, 40, 50)]
    while zwei * q1 * q2 + eins * (q1 * (1 - q2) + (1 - q1) * q2) > einsatz * Fraction(9, 10) and max(q1, q2) > stufen[0]:
        if q1 >= q2:
            q1 = stufen[stufen.index(q1) - 1]
        else:
            q2 = stufen[stufen.index(q2) - 1]
    if (q1, q2) == (_q(30), _q(40)):
        # Baum des Musterbeispiels (0,3/0,4) meiden, ohne zusätzlichen Zufallszug (Pool bleibt sonst gleich)
        q2 = _q(25)

    baum = [
        _kante("G", q1, [_kante("G", q2), _kante("G" + _STRICH, 1 - q2)]),
        _kante("G" + _STRICH, 1 - q1, [_kante("G", q2), _kante("G" + _STRICH, 1 - q2)]),
    ]
    raeder_txt = (
        f"Bei jedem Rad landet der Zeiger mit der Wahrscheinlichkeit {_dez(q1)} auf einem Gewinnfeld ($ G $).<br>"
        if q1 == q2 else
        f"Beim ersten Rad landet der Zeiger mit der Wahrscheinlichkeit {_dez(q1)} auf einem Gewinnfeld ($ G $), "
        f"beim zweiten mit der Wahrscheinlichkeit {_dez(q2)}.<br>"
    )
    einleitung = (
        f"Bei einem Spiel auf {_ORTE[idx % len(_ORTE)]} werden nacheinander zwei Glücksräder gedreht. "
        f"{raeder_txt}"
        f"Der Einsatz beträgt {_euro(einsatz)} €. Landet der Zeiger zweimal auf einem Gewinnfeld, werden "
        f"{_euro(zwei)} € ausgezahlt, bei genau einem Gewinnfeld {_euro(eins)} €, sonst nichts.<br>"
        "Die Zufallsgröße $ X $ beschreibt den Gewinn einer spielenden Person in € (Auszahlung minus Einsatz)."
    )
    gruppen = [
        ("zwei Gewinnfelder", zwei - einsatz, q1 * q2),
        ("genau ein Gewinnfeld", eins - einsatz, q1 * (1 - q2) + (1 - q1) * q2),
        ("kein Gewinnfeld", -einsatz, (1 - q1) * (1 - q2)),
    ]
    return _task(einleitung, baum, gruppen)


# -- 3. Fachhandel: Gewinn bei einer Produktart unabhängig von der Kategorie --------------

_HANDEL = [
    # (Einleitung, Art 1 (Text, Label), Art 2 (Text, Label), Gewinnbereich Art 1, Gewinnbereiche Art 2 je Kategorie, Stück)
    ("Ein Elektronikfachmarkt verkauft Laptops mit Windows ($ W $) oder macOS ($ M $).",
     ("ein Windows-Laptop", "W"), ("ein macOS-Laptop", "M"), (150, 200), ((110, 140), (190, 230), (260, 320)), "Laptop"),
    ("Ein Fahrradladen verkauft Cityräder ($ C $) und E-Bikes ($ B $).",
     ("ein Cityrad", "C"), ("ein E-Bike", "B"), (90, 130), ((150, 200), (240, 300), (350, 450)), "Rad"),
]
_KATEGORIEN = [("Einsteiger", "E"), ("Mittelklasse", "K"), ("Premium", "P")]


def _drei_anteile(rng: random.Random) -> list[Fraction]:
    while True:
        a = rng.randint(15, 60)
        b = rng.randint(15, 60)
        c = 100 - a - b
        if 10 <= c <= 60:
            return [_q(a), _q(b), _q(c)]


def _fachhandel(rng: random.Random, idx: int) -> Task:
    intro, (t1, l1), (t2, l2), (g1min, g1max), bereiche2, stueck = _HANDEL[idx % len(_HANDEL)]
    p_art1 = _q(rng.randint(35, 65))
    anteile1 = _drei_anteile(rng)
    anteile2 = _drei_anteile(rng)
    g_art1 = Fraction(rng.randint(g1min // 5, g1max // 5) * 5)
    g_art2 = [Fraction(rng.randint(lo // 5, hi // 5) * 5) for lo, hi in bereiche2]
    while g_art1 in g_art2:
        g_art1 += 5

    def zweig(anteile: list[Fraction]) -> list[dict]:
        return [_kante(lab, a) for (_, lab), a in zip(_KATEGORIEN, anteile)]

    baum = [
        _kante(l1, p_art1, zweig(anteile1)),
        _kante(l2, 1 - p_art1, zweig(anteile2)),
    ]
    kat_txt = ", ".join(f"{name} ($ {lab} $)" for name, lab in _KATEGORIEN)
    einleitung = (
        f"{intro} Außerdem wird die Preisklasse erfasst: {kat_txt}. "
        "Das Baumdiagramm zeigt die Anteile an den Verkäufen.<br>"
        f"Der Gewinn beträgt für {t1} unabhängig von der Preisklasse {_euro(g_art1)} €. "
        f"Für {t2} beträgt er {_euro(g_art2[0])} € (Einsteiger), {_euro(g_art2[1])} € (Mittelklasse) "
        f"und {_euro(g_art2[2])} € (Premium).<br>"
        f"Die Zufallsgröße $ X $ beschreibt den Gewinn pro verkauftem {stueck} in €."
    )
    art1, art2 = t1.removeprefix("ein "), t2.removeprefix("ein ")
    gruppen = [(art1, g_art1, p_art1)] + [
        (f"{art2}, {name}", g, (1 - p_art1) * a)
        for (name, _), g, a in zip(_KATEGORIEN, g_art2, anteile2)
    ]
    return _task(einleitung, baum, gruppen)


# -- 4. Ungleich lange Pfade ---------------------------------------------------------------

def _lernapp(rng: random.Random) -> Task:
    pro, starter = _q(rng.randint(15, 30)), _q(rng.randint(30, 45))
    keine = 1 - pro - starter
    v_pro, v_starter = _q(rng.randint(40, 80)), _q(rng.randint(30, 70))
    pkt_pro = Fraction(rng.randint(108, 122), 10)
    pkt_starter = Fraction(rng.randint(98, 107), 10)
    pkt_hausaufgaben = Fraction(rng.randint(85, 95), 10)
    pkt_keine = Fraction(rng.randint(68, 80), 10)
    baum = [
        _kante("P", pro, [_kante("V", v_pro), _kante("H", 1 - v_pro)]),
        _kante("S", starter, [_kante("V", v_starter), _kante("H", 1 - v_starter)]),
        _kante("K", keine),
    ]
    einleitung = (
        "In einer Befragung gaben Abiturientinnen und Abiturienten an, ob sie die Pro-Version ($ P $) oder die "
        "Starter-Version ($ S $) einer Lern-App nutzen oder keine Lern-App ($ K $). Wer eine App nutzt, wurde gefragt, "
        "ob er sie vor allem zur Vorbereitung auf Prüfungen ($ V $) oder für die Hausaufgaben ($ H $) verwendet.<br>"
        f"In der Abiturprüfung erreichen Personen, die mit der Pro-Version gezielt lernen, im Mittel "
        f"{_dez(pkt_pro, 1)} Punkte, mit der Starter-Version {_dez(pkt_starter, 1)} Punkte. Wer die App "
        f"(egal welche Version) für die Hausaufgaben nutzt, erreicht im Mittel {_dez(pkt_hausaufgaben, 1)} Punkte, "
        f"wer keine App nutzt, {_dez(pkt_keine, 1)} Punkte.<br>"
        "Die Zufallsgröße $ X $ ordnet jeder befragten Person die mittlere Punktzahl ihrer Gruppe zu."
    )
    gruppen = [
        ("Pro-Version zur Vorbereitung", pkt_pro, pro * v_pro),
        ("Starter-Version zur Vorbereitung", pkt_starter, starter * v_starter),
        ("für die Hausaufgaben", pkt_hausaufgaben, pro * (1 - v_pro) + starter * (1 - v_starter)),
        ("keine Lern-App", pkt_keine, keine),
    ]
    return _task(einleitung, baum, gruppen)


def _fitness(rng: random.Random) -> Task:
    komfort, basis = _q(rng.randint(20, 40)), _q(rng.randint(35, 55))
    probe = 1 - komfort - basis
    kurs_k, kurs_b = _q(rng.randint(40, 75)), _q(rng.randint(15, 45))
    beitrag_k = Fraction(rng.randint(40, 50))
    kurs = Fraction(rng.choice([8, 10, 12, 15]))
    beitrag_b = beitrag_k - kurs  # Basis mit Kurspaket kostet so viel wie Komfort ohne
    probe_wert = Fraction(rng.choice([0, 5, 10]))
    baum = [
        _kante("K", komfort, [_kante("Z", kurs_k), _kante("Z" + _STRICH, 1 - kurs_k)]),
        _kante("B", basis, [_kante("Z", kurs_b), _kante("Z" + _STRICH, 1 - kurs_b)]),
        _kante("T", probe),
    ]
    probe_txt = "zahlen nichts" if probe_wert == 0 else f"zahlen {_euro(probe_wert)} €"
    einleitung = (
        "Ein Fitnessstudio wertet die Verträge seiner Mitglieder aus: Komfort-Tarif ($ K $), Basis-Tarif ($ B $) oder "
        "Probemonat ($ T $). Mitglieder mit Komfort- oder Basis-Tarif können ein Kurspaket ($ Z $) dazubuchen.<br>"
        f"Der Komfort-Tarif kostet {_euro(beitrag_k)} € im Monat, der Basis-Tarif {_euro(beitrag_b)} €. "
        f"Das Kurspaket kostet bei beiden Tarifen zusätzlich {_euro(kurs)} €. Mitglieder im Probemonat "
        f"{probe_txt}.<br>"
        "Die Zufallsgröße $ X $ beschreibt die monatliche Zahlung eines zufällig ausgewählten Mitglieds in €."
    )
    gruppen = [
        ("Komfort mit Kurspaket", beitrag_k + kurs, komfort * kurs_k),
        ("Komfort ohne Kurspaket", beitrag_k, komfort * (1 - kurs_k)),
        ("Basis mit Kurspaket", beitrag_b + kurs, basis * kurs_b),
        ("Basis ohne Kurspaket", beitrag_b, basis * (1 - kurs_b)),
        ("Probemonat", probe_wert, probe),
    ]
    # Gleiche Zahlungen zusammenfassen: Basis mit Kurspaket = Komfort ohne Kurspaket
    zusammen: dict[Fraction, list] = {}
    for name, wert, p in gruppen:
        if wert in zusammen:
            zusammen[wert][0] += f" oder {name}"
            zusammen[wert][1] += p
        else:
            zusammen[wert] = [name, p]
    return _task(einleitung, baum, [(n, w, p) for w, (n, p) in zusammen.items()])


# -- Generator -----------------------------------------------------------------------------

class VerteilungAufstellenGenerator(TaskGenerator):
    generator_key = "stochastik.zufallsgroessen.verteilung_aufstellen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        bauer = [
            lambda i: _produktion(rng, i),
            lambda i: _gewinnspiel(rng, i),
            lambda i: _fachhandel(rng, i),
            lambda i: _lernapp(rng) if i % 2 == 0 else _fitness(rng),
        ]
        tasks: list[Task] = []
        for i in range(count):
            task = bauer[i % len(bauer)](i // len(bauer))
            tasks.append(task)
        return tasks
