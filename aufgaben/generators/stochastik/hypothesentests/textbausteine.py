"""Szenarien und Satzbausteine der Hypothesentests.

Eigene Szenarien (nicht die der Binomialverteilung): Ein Test braucht einen Anlass für die Vermutung,
je Richtung einen. Jedes Szenario nennt außerdem einen Bereich für p, der zur Sache passt.
"""

import random
from dataclasses import dataclass

NBSP = "\u00a0"


@dataclass(frozen=True)
class TestSzenario:
    # Satzanfang: „An einem Eisstand“ (… nahmen bisher 46 % der Gäste Streusel)
    ort: str
    # Objekte im Plural nach „der“
    objekte: str
    # Satzaussage: Ergänzung, Verb Präsens Plural, Verb Präteritum Plural
    ergaenzung: str
    verb: str
    verb_frueher: str
    # Anlass bis einschließlich „vermutet …“; es folgt „einen geringeren/höheren Anteil.“
    anlass_links: str
    anlass_rechts: str
    # Umfang der Stichprobe; Platzhalter {n}, muss für etwa 45 bis 200 und für „$n$“ passen
    stichprobe: str
    # Bisheriger Anteil in Prozent, kleinster und größter plausibler Wert
    p_bereich: tuple[int, int]


def prozent(p: float) -> str:
    return f"{round(p * 100)}{NBSP}%"


def bisher_satz(sz: TestSzenario, p0: float) -> str:
    """„An einem Eisstand nahmen bisher 46 % der Gäste Streusel.“"""
    return f"{sz.ort} {sz.verb_frueher} bisher {prozent(p0)} der {sz.objekte} {sz.ergaenzung}."


def bisher_satz_ohne_wert(sz: TestSzenario) -> str:
    """„An einem Eisstand ist $p_0$ der bisherige Anteil der Gäste, die Streusel nehmen.“"""
    return f"{sz.ort} ist $p_0$ der bisherige Anteil der {sz.objekte}, die {sz.ergaenzung} {sz.verb}."


def vermutung_satz(sz: TestSzenario, side: str) -> str:
    if side == "links":
        return f"{sz.anlass_links} einen geringeren Anteil."
    return f"{sz.anlass_rechts} einen höheren Anteil."


def stichprobe_satz(sz: TestSzenario, n: int | None) -> str:
    return sz.stichprobe.format(n="$n$" if n is None else n)


def bedingung(sz: TestSzenario, side: str, k: int) -> str:
    """„Nehmen höchstens 30 der Gäste Streusel“"""
    grenze = "höchstens" if side == "links" else "mindestens"
    return f"{sz.verb.capitalize()} {grenze} {k} der {sz.objekte} {sz.ergaenzung}"


def beobachtung_satz(sz: TestSzenario, x: int) -> str:
    return f"In der Stichprobe {sz.verb} ${x}$ der {sz.objekte} {sz.ergaenzung}."


def tatsaechlich_satz(sz: TestSzenario, p1: float) -> str:
    return f"Tatsächlich {sz.verb} inzwischen {prozent(p1)} der {sz.objekte} {sz.ergaenzung}."


def szenarien_folge(rng: random.Random, count: int) -> list[TestSzenario]:
    """Gemischte Folge, in der sich ein Szenario erst wiederholt, wenn alle vorkamen."""
    folge: list[TestSzenario] = []
    while len(folge) < count:
        folge.extend(rng.sample(SZENARIEN, len(SZENARIEN)))
    return folge[:count]


SZENARIEN: list[TestSzenario] = [
    TestSzenario(
        "An einem Eisstand", "Gäste", "Streusel", "nehmen", "nahmen",
        "Seit die Streusel extra kosten, vermutet der Besitzer",
        "Seit es bunte Streusel gibt, vermutet der Besitzer",
        "Er beobachtet {n} zufällig ausgewählte Gäste.", (35, 60),
    ),
    TestSzenario(
        "Bei einer Basketballerin", "Freiwürfe", "im Korb", "landen", "landeten",
        "Nach einer Verletzung vermutet ihre Trainerin",
        "Nach einem Techniktraining vermutet ihre Trainerin",
        "Sie lässt die Spielerin {n}-mal werfen.", (55, 80),
    ),
    TestSzenario(
        "An einer Prüfstelle", "Prüflinge", "durch die Theorieprüfung", "fallen", "fielen",
        "Seit es eine neue Lern-App gibt, vermutet die Leiterin",
        "Seit der Fragenkatalog erweitert wurde, vermutet die Leiterin",
        "Sie wertet die Ergebnisse von {n} zufällig ausgewählten Prüflingen aus.", (35, 50),
    ),
    TestSzenario(
        "In einer Kantine", "Gäste", "das vegetarische Gericht", "wählen", "wählten",
        "Seit dieses Gericht teurer ist, vermutet der Küchenchef",
        "Seit dieses Gericht täglich wechselt, vermutet der Küchenchef",
        "Er notiert die Wahl von {n} zufällig ausgewählten Gästen.", (25, 45),
    ),
    TestSzenario(
        "In einer Bäckerei", "Kunden", "mit Karte", "zahlen", "zahlten",
        f"Seit das erst ab 5{NBSP}€ möglich ist, vermutet der Inhaber",
        "Seit es ein schnelleres Lesegerät gibt, vermutet der Inhaber",
        "Er wertet die Einkäufe von {n} zufällig ausgewählten Kunden aus.", (40, 75),
    ),
    TestSzenario(
        "An einer großen Schule", "Jugendlichen", "mit dem Fahrrad", "kommen", "kamen",
        "Seit ein zusätzlicher Schulbus fährt, vermutet die Schülerzeitung",
        "Seit es einen neuen Radweg gibt, vermutet die Schülerzeitung",
        "Sie befragt {n} zufällig ausgewählte Jugendliche.", (25, 55),
    ),
    TestSzenario(
        "Auf einer Videoplattform", "Werbeclips", "übersprungen", "werden", "wurden",
        "Seit die Clips kürzer sind, vermutet die Betreiberin",
        "Seit die Clips länger sind, vermutet die Betreiberin",
        "Sie wertet {n} zufällig ausgewählte Werbeclips aus.", (60, 85),
    ),
    TestSzenario(
        "Bei einem Onlineshop für Schuhe", "Bestellungen", "zurückgeschickt", "werden", "wurden",
        "Seit die Rücksendung Geld kostet, vermutet die Geschäftsführerin",
        "Seit die Rücksendung kostenlos ist, vermutet die Geschäftsführerin",
        "Sie lässt {n} zufällig ausgewählte Bestellungen auswerten.", (30, 50),
    ),
    TestSzenario(
        "An einem Bahnhof", "Züge", "pünktlich", "sind", "waren",
        "Seit an der Strecke gebaut wird, vermutet ein Fahrgastverband",
        "Seit die Strecke ausgebaut ist, vermutet ein Fahrgastverband",
        "Er erfasst {n} zufällig ausgewählte Züge.", (60, 80),
    ),
    TestSzenario(
        "Beim Kundendienst eines Internetanbieters", "Probleme", "beim ersten Anruf gelöst", "werden", "wurden",
        "Seit viele neue Mitarbeiter dabei sind, vermutet die Leiterin",
        "Nach einer Schulung der Mitarbeiter vermutet die Leiterin",
        "Sie wertet {n} zufällig ausgewählte Probleme aus.", (55, 75),
    ),
    TestSzenario(
        "In einer Gärtnerei", "Paprikasamen", "in der ersten Woche", "keimen", "keimten",
        "Nach einem Wechsel des Lieferanten vermutet der Gärtner",
        "Seit das Gewächshaus wärmer ist, vermutet der Gärtner",
        "Er sät {n} zufällig ausgewählte Samen aus.", (60, 80),
    ),
    TestSzenario(
        "In einem Sportverein", "Mitglieder", "den Newsletter", "lesen", "lasen",
        "Seit der Newsletter jede Woche kommt, vermutet der Vorstand",
        "Seit der Newsletter kürzer ist, vermutet der Vorstand",
        "Er befragt {n} zufällig ausgewählte Mitglieder.", (20, 40),
    ),
    TestSzenario(
        "In einer Regionalbahn", "Fahrgäste", "ein Monatsticket", "haben", "hatten",
        "Seit das Ticket teurer ist, vermutet die Bahngesellschaft",
        "Seit das Ticket billiger ist, vermutet die Bahngesellschaft",
        "Sie befragt {n} zufällig ausgewählte Fahrgäste.", (40, 70),
    ),
    TestSzenario(
        "In einem Kino", "Besucher", "Popcorn", "kaufen", "kauften",
        "Seit das Popcorn teurer ist, vermutet die Betreiberin",
        "Seit es auch kleine Portionen gibt, vermutet die Betreiberin",
        "Sie beobachtet {n} zufällig ausgewählte Besucher.", (35, 60),
    ),
    TestSzenario(
        "In einer Stadt", "Radfahrer", "einen Helm", "tragen", "trugen",
        "Seit es viele Leihräder gibt, vermutet die Stadtverwaltung",
        "Nach einer Kampagne für mehr Sicherheit vermutet die Stadtverwaltung",
        "Sie lässt {n} zufällig ausgewählte Radfahrer erfassen.", (30, 50),
    ),
    TestSzenario(
        "Bei einer Wetter-App", "Nutzer", "das dunkle Design", "verwenden", "verwendeten",
        "Seit das helle Design überarbeitet ist, vermutet die Entwicklerin",
        "Seit das dunkle Design überarbeitet ist, vermutet die Entwicklerin",
        "Sie wertet die Einstellungen von {n} zufällig ausgewählten Nutzern aus.", (50, 80),
    ),
    TestSzenario(
        "In einem Hotel", "Buchungen", "das Frühstück", "enthalten", "enthielten",
        "Seit das Frühstück teurer ist, vermutet der Hotelleiter",
        "Seit das Buffet größer ist, vermutet der Hotelleiter",
        "Er wertet {n} zufällig ausgewählte Buchungen aus.", (55, 80),
    ),
    TestSzenario(
        "Bei einem Paketdienst", "Pakete", "beim ersten Versuch zugestellt", "werden", "wurden",
        "Seit die Pakete schon am Vormittag kommen, vermutet die Leiterin",
        "Seit man die Uhrzeit der Lieferung wählen kann, vermutet die Leiterin",
        "Sie wertet {n} zufällig ausgewählte Pakete aus.", (60, 80),
    ),
    TestSzenario(
        "In einer Stadtbibliothek", "Bücher", "verspätet zurückgegeben", "werden", "wurden",
        "Seit eine Erinnerung per E-Mail kommt, vermutet die Leiterin",
        "Seit es keine Mahngebühren mehr gibt, vermutet die Leiterin",
        "Sie wertet {n} zufällig ausgewählte Ausleihen aus.", (15, 30),
    ),
    TestSzenario(
        "In einem Freibad", "Gäste", "eine Saisonkarte", "haben", "hatten",
        "Seit die Saisonkarte teurer ist, vermutet der Betreiber",
        "Seit es einen Rabatt für Familien gibt, vermutet der Betreiber",
        "Er befragt {n} zufällig ausgewählte Gäste.", (20, 40),
    ),
]
