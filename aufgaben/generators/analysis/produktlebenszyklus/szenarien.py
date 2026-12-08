"""Szenario-Pool für den Produktlebenszyklus.

Jedes Szenario liefert einen Einleitungssatz (Unternehmen bringt ein neues Produkt
auf den Markt) und das Produkt im Genitiv für den folgenden Satz („den monatlichen
Absatz des Fitnessarmbands“). Die Sätze enthalten keine Zahlen und keine
Zeiteinheit, damit sie zu Absatz pro Woche/Monat und Umsatz pro Jahr passen.

Einheiten bleiben abstrakt (ME, GE), wie in den Abiturprüfungen.
"""

from __future__ import annotations

import random
from dataclasses import dataclass


@dataclass(frozen=True)
class Szenario:
    satz: str
    produkt_gen: str


SZENARIEN: tuple[Szenario, ...] = (
    Szenario("Die Klangwerk AG bringt einen kabellosen Kopfhörer mit Geräuschunterdrückung auf den Markt.", "des Kopfhörers"),
    Szenario("Die FitTrack GmbH führt ein neues Fitnessarmband ein.", "des Fitnessarmbands"),
    Szenario("Der Spieleverlag Würfelglück veröffentlicht ein neues Brettspiel.", "des Brettspiels"),
    Szenario("Die Frischwerk GmbH bringt einen Energydrink mit Mate-Geschmack auf den Markt.", "des Energydrinks"),
    Szenario("Die CleanBot AG stellt einen neuen Saugroboter vor.", "des Saugroboters"),
    Szenario("Die Pixelforge GmbH veröffentlicht eine Spielkonsole im Taschenformat.", "der Spielkonsole"),
    Szenario("Die Velotec GmbH führt ein neues E-Bike-Modell ein.", "des E-Bikes"),
    Szenario("Die Laufwerk AG bringt eine Sneaker-Edition aus recyceltem Material heraus.", "der Sneaker-Edition"),
    Szenario("Die Mühle Kornblume bringt einen Proteinriegel auf den Markt.", "des Proteinriegels"),
    Szenario("Die Solaris GmbH bietet erstmals einen faltbaren Solarlader an.", "des Solarladers"),
    Szenario("Die SmartHome AG führt ein per App steuerbares Türschloss ein.", "des Türschlosses"),
    Szenario("Die Spielwaren GmbH Holzwurm bringt eine neue Sammelfigurenreihe heraus.", "der Sammelfiguren"),
)


def szenario_folge(rng: random.Random, count: int) -> list[Szenario]:
    """Liefert ``count`` Szenarien, möglichst ohne Wiederholung hintereinander."""
    folge: list[Szenario] = []
    while len(folge) < count:
        runde = list(SZENARIEN)
        rng.shuffle(runde)
        folge.extend(runde)
    return folge[:count]
