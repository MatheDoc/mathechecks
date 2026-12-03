"""Sachkontexte für die MPP-Trainingsaufgaben.

Wie in den Abituraufgaben heißen die Güter nach ihrer Gattung im Kontext:
Anfangsbuchstabe und Nummer, z. B. Kunststoffe K1, K2 → Luftkammern L1, L2 →
Schlauchboote S1, S2. Die Wörter „Rohstoff“, „Zwischenprodukt“ und
„Endprodukt“ sowie die Namen R, Z, E kommen in den Aufgaben nicht vor.

Die Produktionsmatrizen heißen nach dem Buchstabenpaar ihrer Stufen
(Zeile = Input, Spalte = Output), also wie RZ, ZE, RE im Skript: KL, LS, KS.

Die Kontextwahl läuft über einen eigenen Zufallsgenerator, damit die Zahlen
der Aufgaben vom Kontext unabhängig sind.
"""

from __future__ import annotations

import random
from dataclasses import dataclass

# Buchstabenpaare, die als Matrixname missverständlich wären
_VERBOTENE_PAARE = {"ME", "GE", "DB", "KG"}

# interner Schlüssel der Matrix -> (Input-Stufe, Output-Stufe)
_MATRIX_STUFEN = {"RZ": (0, 1), "ZE": (1, 2), "RE": (0, 2)}


@dataclass(frozen=True)
class Stufe:
    buchstabe: str
    plural: str  # Nominativ Plural ohne Adjektiv, z. B. „Kunststoffe“

    @property
    def dativ(self) -> str:
        """Dativ Plural, z. B. „(aus den) Kunststoffen“."""
        return self.plural if self.plural.endswith(("n", "s")) else self.plural + "n"

    def name(self, i: int) -> str:
        """Name des i-ten Guts (0-basiert), z. B. „K2“."""
        return f"{self.buchstabe}{i + 1}"

    def namen(self, n: int) -> list[str]:
        return [self.name(i) for i in range(n)]


@dataclass(frozen=True)
class Kontext:
    betrieb: str  # Satzanfang, z. B. „Ein Bootshersteller“
    stufen: tuple[Stufe, Stufe, Stufe]

    def matrix(self, schluessel: str) -> str:
        """Anzeigename der Matrix zum internen Schlüssel RZ, ZE oder RE."""
        i, j = _MATRIX_STUFEN[schluessel]
        return self.stufen[i].buchstabe + self.stufen[j].buchstabe

    def prozess_text(self, n1: int, n2: int, n3: int) -> str:
        """Einleitungssatz zum zweistufigen Prozess mit allen Gütern."""
        s1, s2, s3 = self.stufen
        return (
            f"{self.betrieb} fertigt in einem zweistufigen Produktionsprozess "
            f"aus den {s1.dativ} {aufzaehlung(s1.namen(n1))} zunächst die "
            f"{s2.plural} {aufzaehlung(s2.namen(n2))} und daraus die "
            f"{s3.plural} {aufzaehlung(s3.namen(n3))}."
        )


def _k(betrieb: str, *stufen: tuple[str, str]) -> Kontext:
    return Kontext(betrieb, tuple(Stufe(b, p) for b, p in stufen))  # type: ignore[arg-type]


KONTEXTE: tuple[Kontext, ...] = (
    _k("Ein Bootshersteller", ("K", "Kunststoffe"), ("L", "Luftkammern"), ("S", "Schlauchboote")),
    _k("Ein Kofferhersteller", ("G", "Granulate"), ("F", "Formteile"), ("K", "Koffer")),
    _k("Ein Textilunternehmen", ("F", "Fasern"), ("G", "Garne"), ("S", "Stoffe")),
    _k("Eine Großbäckerei", ("M", "Mehlsorten"), ("T", "Teige"), ("B", "Brote")),
    _k("Ein Möbelhersteller", ("H", "Hölzer"), ("P", "Platten"), ("S", "Schränke")),
    _k("Ein Fahrradhersteller", ("W", "Werkstoffe"), ("B", "Baugruppen"), ("F", "Fahrräder")),
    _k("Ein Müslihersteller", ("G", "Getreidesorten"), ("F", "Flockenmischungen"), ("M", "Müslis")),
    _k("Ein Getränkehersteller", ("A", "Aromen"), ("S", "Sirupe"), ("L", "Limonaden")),
    _k("Ein Farbenhersteller", ("P", "Pigmente"), ("B", "Basisfarben"), ("L", "Lacke")),
    _k("Eine Schokoladenfabrik", ("K", "Kakaosorten"), ("S", "Schokoladenmassen"), ("T", "Tafeln")),
    _k("Ein Spielwarenhersteller", ("B", "Bausteine"), ("M", "Module"), ("S", "Sets")),
    _k("Ein Kosmetikhersteller", ("P", "Pflanzenextrakte"), ("G", "Grundmischungen"), ("C", "Cremes")),
    _k("Ein Tierfutterhersteller", ("N", "Nährstoffe"), ("V", "Vormischungen"), ("F", "Futtersorten")),
    _k("Ein Elektronikhersteller", ("B", "Bauelemente"), ("P", "Platinen"), ("S", "Steuergeräte")),
    _k("Ein Sportartikelhersteller", ("G", "Garne"), ("W", "Webstoffe"), ("T", "Trikots")),
    _k("Ein Düngemittelhersteller", ("N", "Nährsalze"), ("K", "Konzentrate"), ("D", "Dünger")),
    _k("Ein Teehersteller", ("K", "Kräuter"), ("M", "Mischungen"), ("T", "Teesorten")),
    _k("Ein Papierhersteller", ("F", "Faserstoffe"), ("P", "Papiere"), ("K", "Kartonagen")),
    _k("Ein Safthersteller", ("F", "Früchte"), ("D", "Direktsäfte"), ("S", "Smoothies")),
    _k("Ein Pharmaunternehmen", ("W", "Wirkstoffe"), ("G", "Granulate"), ("T", "Tabletten")),
)

for _kontext in KONTEXTE:
    _buchstaben = [s.buchstabe for s in _kontext.stufen]
    assert len(set(_buchstaben)) == 3, _kontext.betrieb
    assert not set(_buchstaben) & set("REIOQ"), _kontext.betrieb
    assert all(s.plural.startswith(s.buchstabe) for s in _kontext.stufen), _kontext.betrieb
    assert not {_kontext.matrix(m) for m in _MATRIX_STUFEN} & _VERBOTENE_PAARE, _kontext.betrieb


def kontext_folge(seed: int | None, anzahl: int, abstand: int = 1) -> list[Kontext]:
    """Folge von Kontexten: jeder gleich oft, in zufälliger Reihenfolge.

    Bei bis zu 20 Aufgaben kommt jeder Kontext höchstens einmal vor.
    ``abstand`` aufeinanderfolgende Kontexte sind immer verschieden
    (für Aufgaben, die mehrere Kontexte nebeneinander verwenden).
    """
    rng = random.Random(f"mpp-kontext-{seed}")
    folge: list[Kontext] = []
    while len(folge) < anzahl:
        runde = rng.sample(KONTEXTE, len(KONTEXTE))
        if abstand > 1 and set(folge[-(abstand - 1):]) & set(runde[: abstand - 1]):
            continue
        folge.extend(runde)
    return folge[:anzahl]


def aufzaehlung(teile: list[str]) -> str:
    """Deutsche Aufzählung: „K1, K2 und K3“."""
    if len(teile) <= 1:
        return teile[0] if teile else ""
    return ", ".join(teile[:-1]) + " und " + teile[-1]


def mengen_text(namen: list[str], werte: list[int]) -> str:
    """Mengenangabe im Fließtext: „5 ME S1 und 10 ME S2“."""
    return aufzaehlung([f"{w} ME {n}" for n, w in zip(namen, werte)])
