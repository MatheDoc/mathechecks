"""Szenario-Pool für Marktgleichgewicht (Grundlagen und Vertiefung).

Jedes Szenario beschreibt einen Markt mit vielen Anbietern und Nachfragern
(vollständige Konkurrenz). Dazu gehören

- ``markt``: Einleitungssatz zum Markt,
- ``produkt``: Produktbezeichnung nach „für“ (für einen staatlich festgelegten Preis),
- ``teilmarkt``: Satz, mit dem ein Anbieter einen Teilmarkt mit höherem Preis
  bildet (Abschöpfung der Konsumentenrente).

Für Aufgaben mit staatlich festgelegtem Preis gibt es die eigene Liste
``EINGRIFF_SZENARIEN`` (ohne ``teilmarkt``).

Die Sätze enthalten keine Zahlen. Einheiten bleiben abstrakt (ME, GE), wie in
den Abiturprüfungen. Unternehmen und Produkte lehnen sich an den Szenario-Pool
der ganzrationalen ökonomischen Funktionen an.

Damit die Zahlenwerte der Aufgaben nicht vom Szenario abhängen, zieht
``szenario_folge`` aus einem eigenen Zufallsgenerator.
"""

from __future__ import annotations

import random
from dataclasses import dataclass


@dataclass(frozen=True)
class MarktSzenario:
    produkt: str
    markt: str
    teilmarkt: str = ""

    def preis_festgelegt(self, preis: str) -> str:
        """Satz für einen staatlich festgelegten Preis (Preis als fertiger Text)."""
        return f"Der Staat legt den Preis für {self.produkt} auf {preis} GE/ME fest."


SZENARIEN: tuple[MarktSzenario, ...] = (
    MarktSzenario(
        produkt="Espressobohnen",
        markt="Auf dem Markt für Espressobohnen konkurrieren viele Röstereien um zahlreiche Kundinnen und Kunden.",
        teilmarkt="Die Rösterei Bohnenwerk bietet eine limitierte Röstung aus Einzellagen vorab zu einem höheren Preis an.",
    ),
    MarktSzenario(
        produkt="Fahrradanhänger",
        markt="Fahrradanhänger werden von vielen Herstellern angeboten und von vielen Familien gekauft.",
        teilmarkt="Die Velotec GmbH bringt das neue Anhängermodell zunächst als Sonderedition zu einem höheren Preis auf den Markt.",
    ),
    MarktSzenario(
        produkt="Laufschuhe",
        markt="Auf dem Markt für Laufschuhe im mittleren Preissegment gibt es viele Anbieter und Nachfrager.",
        teilmarkt="Die Sprintwerk AG verkauft ihr neues Laufschuhmodell in den ersten Wochen zu einem höheren Preis.",
    ),
    MarktSzenario(
        produkt="Bluetooth-Lautsprecher",
        markt="Viele Hersteller bieten Bluetooth-Lautsprecher an, die sich kaum voneinander unterscheiden.",
        teilmarkt="Die Klangwerk AG bietet ihren neuen Lautsprecher vor dem offiziellen Verkaufsstart zu einem höheren Preis an.",
    ),
    MarktSzenario(
        produkt="Speisekartoffeln",
        markt="Auf dem Markt für Speisekartoffeln treffen viele landwirtschaftliche Betriebe auf viele Großhändler.",
        teilmarkt="Die Agrargenossenschaft Elbtal verkauft einen Teil der Ernte als Frühkartoffeln zu einem höheren Preis.",
    ),
    MarktSzenario(
        produkt="Weizenmehl",
        markt="Weizenmehl wird von vielen Mühlen hergestellt und von vielen Bäckereien gekauft.",
        teilmarkt="Die Mühle Kornblume bietet einen Teil ihres Mehls in einer hochwertigen Geschenkverpackung zu einem höheren Preis an.",
    ),
    MarktSzenario(
        produkt="Fruchtsaft",
        markt="Auf dem Markt für Fruchtsaft konkurrieren viele Keltereien.",
        teilmarkt="Die Frischwerk GmbH verkauft den Saft der neuen Ernte zuerst als Premiumabfüllung zu einem höheren Preis.",
    ),
    MarktSzenario(
        produkt="Solarmodule",
        markt="Standard-Solarmodule werden von vielen Herstellern angeboten und von vielen Installationsbetrieben gekauft.",
        teilmarkt="Die Solaris GmbH liefert die neue Modulgeneration zuerst mit Expressversand zu einem höheren Preis aus.",
    ),
    MarktSzenario(
        produkt="Baumwoll-T-Shirts",
        markt="Auf dem Markt für Baumwoll-T-Shirts gibt es viele Hersteller und sehr viele Käuferinnen und Käufer.",
        teilmarkt="Die Textilfirma Nordfaden bietet ihre neue Kollektion zunächst in einer Designer-Edition zu einem höheren Preis an.",
    ),
    MarktSzenario(
        produkt="Holzbausteine",
        markt="Holzbausteine werden von vielen Spielwarenherstellern angeboten.",
        teilmarkt="Die Spielwaren GmbH Holzwurm verkauft ein neues Bausteinset zuerst als Sammleredition zu einem höheren Preis.",
    ),
    MarktSzenario(
        produkt="Romane",
        markt="Auf dem Buchmarkt konkurrieren viele Verlage mit ihren Romanen um die Leserinnen und Leser.",
        teilmarkt="Der Verlag Seitenwind bringt einen neuen Roman zuerst als gebundene Ausgabe zu einem höheren Preis heraus, bevor das Taschenbuch erscheint.",
    ),
    MarktSzenario(
        produkt="Smartphone-Hüllen",
        markt="Smartphone-Hüllen werden von sehr vielen Anbietern verkauft.",
        teilmarkt="Die Pixelwerk GmbH bietet die Hüllen für ein neues Smartphone schon zum Verkaufsstart des Geräts zu einem höheren Preis an.",
    ),
)


# Märkte, auf denen ein staatlich festgelegter Preis denkbar ist (Grundnahrungsmittel, Energie, Gesundheit).
EINGRIFF_SZENARIEN: tuple[MarktSzenario, ...] = (
    MarktSzenario(
        produkt="Speisekartoffeln",
        markt="Auf dem Markt für Speisekartoffeln treffen viele landwirtschaftliche Betriebe auf viele Großhändler.",
    ),
    MarktSzenario(
        produkt="Weizenmehl",
        markt="Weizenmehl wird von vielen Mühlen hergestellt und von vielen Bäckereien gekauft.",
    ),
    MarktSzenario(
        produkt="Milch",
        markt="Milch wird von vielen Bauernhöfen angeboten und von vielen Molkereien gekauft.",
    ),
    MarktSzenario(
        produkt="Brot",
        markt="Auf dem Markt für Brot gibt es viele Bäckereien und sehr viele Kundinnen und Kunden.",
    ),
    MarktSzenario(
        produkt="Reis",
        markt="Auf dem Markt für Reis treffen viele Anbaubetriebe auf viele Großhändler.",
    ),
    MarktSzenario(
        produkt="Zucker",
        markt="Zucker wird von vielen Herstellern angeboten und von vielen Lebensmittelbetrieben gekauft.",
    ),
    MarktSzenario(
        produkt="Speiseöl",
        markt="Auf dem Markt für Speiseöl konkurrieren viele Ölmühlen um zahlreiche Kundinnen und Kunden.",
    ),
    MarktSzenario(
        produkt="Heizöl",
        markt="Heizöl wird von vielen Händlern angeboten und von vielen Haushalten gekauft.",
    ),
    MarktSzenario(
        produkt="Strom",
        markt="Auf dem Strommarkt gibt es viele Anbieter und sehr viele Haushalte, die Strom kaufen.",
    ),
    MarktSzenario(
        produkt="Atemschutzmasken",
        markt="Atemschutzmasken werden von vielen Herstellern angeboten und von vielen Apotheken gekauft.",
    ),
)


def szenario_folge(
    seed: int | None, count: int, szenarien: tuple[MarktSzenario, ...] = SZENARIEN
) -> list[MarktSzenario]:
    """Liefert ``count`` Szenarien, möglichst ohne Wiederholung hintereinander.

    Eigener Zufallsgenerator, damit die übrigen Zufallszahlen eines Generators
    unverändert bleiben.
    """
    rng = random.Random(f"marktgleichgewicht-szenario-{seed}")
    folge: list[MarktSzenario] = []
    while len(folge) < count:
        runde = list(szenarien)
        rng.shuffle(runde)
        folge.extend(runde)
    return folge[:count]
