"""Erwartungswert und Standardabweichung im Sachzusammenhang interpretieren.

Zwei Aufgabentypen im Wechsel:

A) Vergleich zweier Zufallsgrößen (vier MC-Fragen):
  1. Welche der beiden Zufallsgrößen hat den höheren (oder niedrigeren) Erwartungswert?
  2. Welche Zufallsgröße ist konstanter (kleinere Standardabweichung)?
  3./4. Einordnung eines Messwerts für A bzw. B (unter σ, σ bis 2σ, über 2σ)

B) Fair oder lohnend? (Spiel, Versicherung, Garantie, Überbuchung):
  1. Deutung des Erwartungswerts (MC)
  2. Fair bzw. lohnt sich im Mittel? (MC)
  3. Erwarteter Gesamtgewinn des Anbieters bei n Durchführungen (Zahl)
"""

from __future__ import annotations

import random
from dataclasses import dataclass

from aufgaben.core.models import Task
from fractions import Fraction

from aufgaben.core.placeholders import mc, numerical
from aufgaben.generators.base import TaskGenerator


# ── Formatierungshelfer ───────────────────────────────────────────────────

def _fmt(value: float, dec: int) -> str:
    """Zahl → LaTeX-String mit deutschem Dezimalkomma (für $ ... $)."""
    if dec == 0:
        return str(int(round(value)))
    return f"{value:.{dec}f}".replace(".", "{,}")


def _fmt_plain(value: float, dec: int) -> str:
    """Zahl → Text mit deutschem Dezimalkomma (für Fragetexte)."""
    if dec == 0:
        return str(int(round(value)))
    return f"{value:.{dec}f}".replace(".", ",")


def _gen_cat_value(mu: float, sigma: float, cat: int,
                   rng: random.Random, dec: int) -> float:
    """Zufälligen Wert in der angegebenen σ-Abstandskategorie erzeugen.

    Kategorien:
      0 – innerhalb 1σ         (|x – μ| ≤ σ)
      1 – ein bis zwei σ       (σ < |x – μ| ≤ 2σ)
      2 – mehr als zwei σ      (|x – μ| > 2σ)
    """
    fracs = [(0.20, 0.85), (1.15, 1.85), (2.20, 3.00)]
    lo, hi = fracs[cat]
    frac = rng.uniform(lo, hi)
    direction = rng.choice([-1, 1])
    x = round(mu + direction * frac * sigma, dec)
    if x <= 0:
        # Größen wie Anzahlen, Dauern, Mengen sind positiv: Abweichung nach oben
        x = round(mu + frac * sigma, dec)
    return x


# ── MC-Optionen für Q3/Q4 (σ-Abstandskategorien) ─────────────────────────

_Q34_OPTIONEN: tuple[str, str, str] = (
    "Gewöhnlicher Wert, der Abstand zum Erwartungswert ist kleiner als eine"
    " Standardabweichung.",
    "Erhöhte, aber noch übliche Abweichung, der Abstand zum Erwartungswert"
    " liegt zwischen einer und zwei Standardabweichungen.",
    "Ungewöhnlicher Wert, der Abstand zum Erwartungswert ist größer als zwei"
    " Standardabweichungen.",
)


# ── Einleitung ───────────────────────────────────────────────────────────
# Platzhalter: {sym}, {var_text}, {ea}, {eb}, {ia}, {ib}, {ma}, {sa}, {mb}, {sb}

_INTRO_TPL = (
    "Die Zufallsgröße $ {sym} $ beschreibt {var_text}. "
    "Für {ea} gilt $ E({sym}_{ia}) = {ma} $ und $ \\sigma({sym}_{ia}) = {sa} $, "
    "für {eb} gilt $ E({sym}_{ib}) = {mb} $ und $ \\sigma({sym}_{ib}) = {sb} $."
)


def _index(entity: str) -> str:
    """Index der Zufallsgröße aus dem Namen: „Anlage A“ → A, „Filiale Nord“ → N."""
    return entity.split()[-1][0]


# ── Szenario-Datenklasse ─────────────────────────────────────────────────

@dataclass(frozen=True)
class VarScenario:
    var_symbol: str          # LaTeX-Buchstabe, z. B. „S"
    var_text: str            # mit Artikel und Einheit, z. B. „den Stromertrag pro Tag in kWh"
    entity_a: str            # z.B. „Anlage A"
    entity_b: str            # z.B. „Anlage B"
    mu_center: float         # typischer Mittelwert
    mu_step: float           # Schritteinheit für μ-Differenzen
    sigma_base: float        # typischer σ-Wert
    decimals: int            # Nachkommastellen
    q1_seeks_lower: bool     # True → Q1 fragt nach kleinerem E (z.B. Lieferzeit)
    q1_variants: tuple       # Fragevarianten für Q1
    q1_equal_text: str       # MC-Option „beide gleich" für Q1
    q2_variants: tuple       # Fragevarianten für Q2
    q2_equal_text: str       # MC-Option „beide gleich" für Q2
    q3_templates: tuple      # Fragetemplates für Q3 (Platzhalter: {x})
    q4_templates: tuple      # Fragetemplates für Q4 (Platzhalter: {x})


# ── Szenario-Pool ────────────────────────────────────────────────────────

SCENARIOS: list[VarScenario] = [

    # 1) Solaranlagen
    VarScenario(
        var_symbol="S",
        var_text="den Stromertrag pro Tag in kWh",
        entity_a="Anlage A",
        entity_b="Anlage B",
        mu_center=400.0, mu_step=20.0, sigma_base=30.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welche Anlage liefert im Mittel mehr Strom?",
            "Bei welcher Anlage ist der durchschnittliche Tagesertrag größer?",
        ),
        q1_equal_text="Beide Anlagen haben den gleichen mittleren Stromertrag.",
        q2_variants=(
            "Welche Anlage arbeitet gleichmäßiger?",
            "Bei welcher Anlage sind die täglichen Schwankungen im Stromertrag geringer?",
        ),
        q2_equal_text="Beide Anlagen haben die gleiche Standardabweichung.",
        q3_templates=(
            "An einem Tag produzierte Anlage A {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
            "Anlage A erzielte an einem Tag einen Ertrag von {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "An einem Tag produzierte Anlage B {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
            "Anlage B erzielte an einem Tag einen Ertrag von {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 2) Investitionsfonds
    VarScenario(
        var_symbol="G",
        var_text="die Rendite pro Tag in €",
        entity_a="Fonds X",
        entity_b="Fonds Y",
        mu_center=800.0, mu_step=50.0, sigma_base=100.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Fonds liefert im Durchschnitt die höhere Rendite?",
            "Bei welchem Fonds ist die mittlere Tagesrendite größer?",
        ),
        q1_equal_text="Beide Fonds haben im Mittel die gleiche Rendite.",
        q2_variants=(
            "Welcher Fonds weist geringere Schwankungen in der Rendite auf?",
            "Welcher Fonds ist die stabilere Anlage?",
        ),
        q2_equal_text="Beide Fonds haben die gleiche Streuung.",
        q3_templates=(
            "Fonds X erzielte an einem Tag eine Rendite von {x} €."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Handelstag erwirtschaftete Fonds X {x} €."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Fonds Y erzielte an einem Tag eine Rendite von {x} €."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Handelstag erwirtschaftete Fonds Y {x} €."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 3) Produktionslinien
    VarScenario(
        var_symbol="P",
        var_text="die Tagesproduktion in Stück",
        entity_a="Linie A",
        entity_b="Linie B",
        mu_center=2500.0, mu_step=100.0, sigma_base=200.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welche Produktionslinie stellt im Mittel mehr Stücke her?",
            "Bei welcher Linie ist die durchschnittliche Tagesproduktion höher?",
        ),
        q1_equal_text="Beide Linien haben die gleiche mittlere Tagesproduktion.",
        q2_variants=(
            "Welche Linie produziert konstanter?",
            "Bei welcher Linie schwankt die Tagesproduktion weniger?",
        ),
        q2_equal_text="Beide Linien haben die gleiche Standardabweichung.",
        q3_templates=(
            "Linie A fertigte an einem Tag {x} Stück."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag produzierte Linie A {x} Stück."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Linie B fertigte an einem Tag {x} Stück."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag produzierte Linie B {x} Stück."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 4) Paketdienstleister (q1_seeks_lower: kürzere Lieferzeit ist besser)
    VarScenario(
        var_symbol="L",
        var_text="die Lieferzeit in h",
        entity_a="Anbieter A",
        entity_b="Anbieter B",
        mu_center=48.0, mu_step=2.0, sigma_base=5.0, decimals=1,
        q1_seeks_lower=True,
        q1_variants=(
            "Bei welchem Anbieter ist die durchschnittliche Lieferzeit kürzer?",
            "Welcher Anbieter liefert im Mittel schneller?",
        ),
        q1_equal_text="Beide Anbieter haben die gleiche durchschnittliche Lieferzeit.",
        q2_variants=(
            "Welcher Anbieter liefert zuverlässiger (geringere Schwankungen)?",
            "Welcher Anbieter ist in seiner Lieferzeit konstanter?",
        ),
        q2_equal_text="Beide Anbieter haben die gleiche Standardabweichung.",
        q3_templates=(
            "Eine Lieferung von Anbieter A traf nach {x} h ein."
            " Wie ist dieser Wert einzuordnen?",
            "Anbieter A hatte bei einer Lieferung eine Lieferzeit von {x} h."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Eine Lieferung von Anbieter B traf nach {x} h ein."
            " Wie ist dieser Wert einzuordnen?",
            "Anbieter B hatte bei einer Lieferung eine Lieferzeit von {x} h."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 5) Filialen – Tagesumsatz
    VarScenario(
        var_symbol="U",
        var_text="den Tagesumsatz in €",
        entity_a="Filiale Nord",
        entity_b="Filiale Süd",
        mu_center=12000.0, mu_step=500.0, sigma_base=1200.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welche Filiale erzielt im Durchschnitt den höheren Tagesumsatz?",
            "Bei welcher Filiale ist der mittlere Tagesumsatz größer?",
        ),
        q1_equal_text="Beide Filialen haben den gleichen mittleren Tagesumsatz.",
        q2_variants=(
            "Bei welcher Filiale schwankt der Tagesumsatz weniger?",
            "Welche Filiale weist gleichmäßigere Umsatzzahlen auf?",
        ),
        q2_equal_text="Beide Filialen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Filiale Nord erzielte an einem Tag einen Umsatz von {x} €."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Verkaufstag erwirtschaftete Filiale Nord {x} €."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Filiale Süd erzielte an einem Tag einen Umsatz von {x} €."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Verkaufstag erwirtschaftete Filiale Süd {x} €."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 6) Museen / Ausstellungsorte – Besucherzahl
    VarScenario(
        var_symbol="B",
        var_text="die Anzahl der Besucher pro Tag",
        entity_a="Standort A",
        entity_b="Standort B",
        mu_center=500.0, mu_step=25.0, sigma_base=60.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Standort verzeichnet im Mittel mehr Besucher?",
            "Bei welchem Standort ist die durchschnittliche Besucherzahl größer?",
        ),
        q1_equal_text="Beide Standorte haben die gleiche mittlere Besucherzahl.",
        q2_variants=(
            "Bei welchem Standort sind die Besucherzahlen stabiler?",
            "Welcher Standort weist geringere Schwankungen in der Besucherzahl auf?",
        ),
        q2_equal_text="Beide Standorte haben die gleiche Standardabweichung.",
        q3_templates=(
            "An einem Tag besuchten {x} Personen Standort A."
            " Wie ist dieser Wert einzuordnen?",
            "Standort A zählte an einem Tag {x} Besucher."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "An einem Tag besuchten {x} Personen Standort B."
            " Wie ist dieser Wert einzuordnen?",
            "Standort B zählte an einem Tag {x} Besucher."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 7) Prüfungsgruppen – Punktzahl
    VarScenario(
        var_symbol="N",
        var_text="die erreichte Punktzahl in einer Prüfung",
        entity_a="Gruppe A",
        entity_b="Gruppe B",
        mu_center=65.0, mu_step=3.0, sigma_base=8.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welche Gruppe erzielt im Schnitt mehr Punkte?",
            "Bei welcher Gruppe ist die mittlere Prüfungspunktzahl höher?",
        ),
        q1_equal_text="Beide Gruppen haben die gleiche mittlere Punktzahl.",
        q2_variants=(
            "Welche Gruppe schneidet gleichmäßiger ab?",
            "Bei welcher Gruppe sind die Prüfungsergebnisse weniger gestreut?",
        ),
        q2_equal_text="Beide Gruppen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Eine Schülerin aus Gruppe A erzielte {x} Punkte."
            " Wie ist dieser Wert einzuordnen?",
            "Ein Schüler aus Gruppe A erreichte {x} Punkte."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Eine Schülerin aus Gruppe B erzielte {x} Punkte."
            " Wie ist dieser Wert einzuordnen?",
            "Ein Schüler aus Gruppe B erreichte {x} Punkte."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 8) Industriemaschinen – Vorgangsdauer (seeks_lower: kürzere Dauer besser)
    VarScenario(
        var_symbol="D",
        var_text="die Dauer eines Arbeitsvorgangs in s",
        entity_a="Maschine A",
        entity_b="Maschine B",
        mu_center=30.0, mu_step=1.0, sigma_base=2.5, decimals=1,
        q1_seeks_lower=True,
        q1_variants=(
            "Welche Maschine hat im Mittel eine kürzere Vorgangsdauer?",
            "Bei welcher Maschine liegt der durchschnittliche Vorgang zeitlich niedriger?",
        ),
        q1_equal_text="Beide Maschinen haben die gleiche mittlere Vorgangsdauer.",
        q2_variants=(
            "Welche Maschine arbeitet präziser (geringere Streuung)?",
            "Bei welcher Maschine ist die Vorgangsdauer konstanter?",
        ),
        q2_equal_text="Beide Maschinen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Ein Vorgang an Maschine A dauerte {x} s."
            " Wie ist dieser Wert einzuordnen?",
            "Maschine A benötigte für einen Vorgang {x} s."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Ein Vorgang an Maschine B dauerte {x} s."
            " Wie ist dieser Wert einzuordnen?",
            "Maschine B benötigte für einen Vorgang {x} s."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 9) Online-Shops – Tagesbestellungen
    VarScenario(
        var_symbol="K",
        var_text="die Anzahl der Bestellungen pro Tag",
        entity_a="Shop A",
        entity_b="Shop B",
        mu_center=850.0, mu_step=40.0, sigma_base=100.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Shop erhält im Mittel mehr Bestellungen pro Tag?",
            "Bei welchem Shop ist die mittlere Anzahl an Tagesbestellungen höher?",
        ),
        q1_equal_text="Beide Shops haben die gleiche mittlere Anzahl an Tagesbestellungen.",
        q2_variants=(
            "Welcher Shop weist konstantere Bestellzahlen auf?",
            "Bei welchem Shop schwankt die Anzahl der Tagesbestellungen weniger?",
        ),
        q2_equal_text="Beide Shops haben die gleiche Standardabweichung.",
        q3_templates=(
            "An einem Tag gingen bei Shop A {x} Bestellungen ein."
            " Wie ist dieser Wert einzuordnen?",
            "Shop A verzeichnete an einem Tag {x} Bestellungen."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "An einem Tag gingen bei Shop B {x} Bestellungen ein."
            " Wie ist dieser Wert einzuordnen?",
            "Shop B verzeichnete an einem Tag {x} Bestellungen."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 10) Landwirtschaftliche Betriebe – Tagesertrag
    VarScenario(
        var_symbol="M",
        var_text="die Erntemenge pro Tag in kg",
        entity_a="Betrieb A",
        entity_b="Betrieb B",
        mu_center=1200.0, mu_step=50.0, sigma_base=150.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Betrieb erntet im Durchschnitt mehr?",
            "Bei welchem Betrieb ist der mittlere Tagesertrag größer?",
        ),
        q1_equal_text="Beide Betriebe haben den gleichen mittleren Tagesertrag.",
        q2_variants=(
            "Bei welchem Betrieb ist der Tagesertrag konstanter?",
            "Welcher Betrieb weist geringere Schwankungen im Ernteertrag auf?",
        ),
        q2_equal_text="Beide Betriebe haben die gleiche Standardabweichung.",
        q3_templates=(
            "Betrieb A erntete an einem Tag {x} kg."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Erntetag brachte Betrieb A {x} kg ein."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Betrieb B erntete an einem Tag {x} kg."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Erntetag brachte Betrieb B {x} kg ein."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 11) Wetterstationen – Tageshöchsttemperatur
    VarScenario(
        var_symbol="T",
        var_text="die Tageshöchsttemperatur in °C",
        entity_a="Station A",
        entity_b="Station B",
        mu_center=18.0, mu_step=0.5, sigma_base=2.5, decimals=1,
        q1_seeks_lower=False,
        q1_variants=(
            "An welcher Station ist die durchschnittliche Tageshöchsttemperatur höher?",
            "Welche Station weist im Mittel wärmere Tageshöchsttemperaturen auf?",
        ),
        q1_equal_text="Beide Stationen haben die gleiche mittlere Tageshöchsttemperatur.",
        q2_variants=(
            "Welche Station hat gleichmäßigere Temperaturen?",
            "Bei welcher Station schwankt die Tageshöchsttemperatur weniger?",
        ),
        q2_equal_text="Beide Stationen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Station A maß an einem Tag eine Höchsttemperatur von {x} °C."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag betrug die Höchsttemperatur an Station A {x} °C."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Station B maß an einem Tag eine Höchsttemperatur von {x} °C."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag betrug die Höchsttemperatur an Station B {x} °C."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 12) Kassenschalter – Wartezeit (seeks_lower: kürzere Wartezeit besser)
    VarScenario(
        var_symbol="W",
        var_text="die Wartezeit in min",
        entity_a="Schalter A",
        entity_b="Schalter B",
        mu_center=8.0, mu_step=0.5, sigma_base=1.5, decimals=1,
        q1_seeks_lower=True,
        q1_variants=(
            "An welchem Schalter ist die durchschnittliche Wartezeit kürzer?",
            "Welcher Schalter hat im Mittel einen niedrigeren Erwartungswert der Wartezeit?",
        ),
        q1_equal_text="Beide Schalter haben die gleiche mittlere Wartezeit.",
        q2_variants=(
            "An welchem Schalter sind die Wartezeiten konstanter?",
            "Welcher Schalter weist geringere Schwankungen in der Wartezeit auf?",
        ),
        q2_equal_text="Beide Schalter haben die gleiche Standardabweichung.",
        q3_templates=(
            "Ein Kunde wartete an Schalter A genau {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "An Schalter A betrug die Wartezeit einmal {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Ein Kunde wartete an Schalter B genau {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "An Schalter B betrug die Wartezeit einmal {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 13) Stromverbrauch – Maschinen
    VarScenario(
        var_symbol="V",
        var_text="den Stromverbrauch pro Tag in kWh",
        entity_a="Maschine X",
        entity_b="Maschine Y",
        mu_center=36.0, mu_step=2.0, sigma_base=4.0, decimals=1,
        q1_seeks_lower=True,
        q1_variants=(
            "Welche Maschine verbraucht im Mittel weniger Strom?",
            "Bei welcher Maschine ist der durchschnittliche Tagesverbrauch geringer?",
        ),
        q1_equal_text="Beide Maschinen haben den gleichen mittleren Stromverbrauch.",
        q2_variants=(
            "Bei welcher Maschine ist der Stromverbrauch gleichmäßiger?",
            "Welche Maschine weist geringere Schwankungen im Tagesverbrauch auf?",
        ),
        q2_equal_text="Beide Maschinen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Maschine X verbrauchte an einem Tag {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag lag der Stromverbrauch von Maschine X bei {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Maschine Y verbrauchte an einem Tag {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag lag der Stromverbrauch von Maschine Y bei {x} kWh."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 14) Wöchentliche Verkäufe – Produkte
    VarScenario(
        var_symbol="V",
        var_text="die Anzahl der verkauften Einheiten pro Woche",
        entity_a="Produkt A",
        entity_b="Produkt B",
        mu_center=850.0, mu_step=30.0, sigma_base=120.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welches Produkt wird im Mittel häufiger verkauft?",
            "Bei welchem Produkt ist die durchschnittliche wöchentliche Verkaufszahl höher?",
        ),
        q1_equal_text="Beide Produkte haben die gleiche mittlere Verkaufszahl.",
        q2_variants=(
            "Bei welchem Produkt ist die Nachfrage konstanter?",
            "Welches Produkt weist geringere Schwankungen in den Verkaufszahlen auf?",
        ),
        q2_equal_text="Beide Produkte haben die gleiche Standardabweichung.",
        q3_templates=(
            "In einer Woche wurden von Produkt A {x} Einheiten verkauft."
            " Wie ist dieser Wert einzuordnen?",
            "Produkt A erzielte in einer Woche {x} Verkäufe."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "In einer Woche wurden von Produkt B {x} Einheiten verkauft."
            " Wie ist dieser Wert einzuordnen?",
            "Produkt B erzielte in einer Woche {x} Verkäufe."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 15) Fahrdienst – Tageskilometer
    VarScenario(
        var_symbol="F",
        var_text="die pro Tag zurückgelegte Strecke in km",
        entity_a="Fahrer A",
        entity_b="Fahrer B",
        mu_center=280.0, mu_step=10.0, sigma_base=35.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Fahrer legt im Mittel mehr Kilometer zurück?",
            "Bei welchem Fahrer ist die durchschnittliche Tagesstrecke länger?",
        ),
        q1_equal_text="Beide Fahrer legen im Mittel die gleiche Tagesstrecke zurück.",
        q2_variants=(
            "Bei welchem Fahrer ist die Tagesstrecke gleichmäßiger?",
            "Welcher Fahrer weist geringere Schwankungen in der täglich gefahrenen Strecke auf?",
        ),
        q2_equal_text="Beide Fahrer haben die gleiche Standardabweichung.",
        q3_templates=(
            "Fahrer A legte an einem Tag {x} km zurück."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag fuhr Fahrer A {x} km."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Fahrer B legte an einem Tag {x} km zurück."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag fuhr Fahrer B {x} km."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 16) Klinik – Behandlungsdauer (seeks_lower: kürzere Dauer besser)
    VarScenario(
        var_symbol="H",
        var_text="die Dauer einer Behandlung in min",
        entity_a="Abteilung A",
        entity_b="Abteilung B",
        mu_center=45.0, mu_step=2.0, sigma_base=8.0, decimals=0,
        q1_seeks_lower=True,
        q1_variants=(
            "In welcher Abteilung ist die durchschnittliche Behandlungsdauer kürzer?",
            "Welche Abteilung behandelt Patienten im Mittel schneller?",
        ),
        q1_equal_text="Beide Abteilungen haben die gleiche mittlere Behandlungsdauer.",
        q2_variants=(
            "In welcher Abteilung sind die Behandlungszeiten gleichmäßiger?",
            "Welche Abteilung weist geringere Schwankungen in der Behandlungsdauer auf?",
        ),
        q2_equal_text="Beide Abteilungen haben die gleiche Standardabweichung.",
        q3_templates=(
            "Eine Behandlung in Abteilung A dauerte {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "In Abteilung A betrug die Behandlungsdauer einmal {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Eine Behandlung in Abteilung B dauerte {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "In Abteilung B betrug die Behandlungsdauer einmal {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 17) Mitarbeiter – bearbeitete Aufträge pro Tag
    VarScenario(
        var_symbol="J",
        var_text="die Anzahl der bearbeiteten Aufträge pro Tag",
        entity_a="Mitarbeiter A",
        entity_b="Mitarbeiter B",
        mu_center=22.0, mu_step=1.0, sigma_base=3.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welcher Mitarbeiter bearbeitet im Mittel mehr Aufträge pro Tag?",
            "Bei welchem Mitarbeiter ist die durchschnittliche Tagesleistung höher?",
        ),
        q1_equal_text="Beide Mitarbeiter bearbeiten im Mittel gleich viele Aufträge.",
        q2_variants=(
            "Welcher Mitarbeiter arbeitet gleichmäßiger?",
            "Bei welchem Mitarbeiter schwankt die Tagesleistung weniger?",
        ),
        q2_equal_text="Beide Mitarbeiter haben die gleiche Standardabweichung.",
        q3_templates=(
            "Mitarbeiter A bearbeitete an einem Tag {x} Aufträge."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag erledigte Mitarbeiter A {x} Aufträge."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Mitarbeiter B bearbeitete an einem Tag {x} Aufträge."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Arbeitstag erledigte Mitarbeiter B {x} Aufträge."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 18) Sportzentrum – Trainingseinheiten pro Tag
    VarScenario(
        var_symbol="R",
        var_text="die Anzahl der Trainingseinheiten pro Tag",
        entity_a="Zentrum A",
        entity_b="Zentrum B",
        mu_center=38.0, mu_step=2.0, sigma_base=5.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welches Zentrum bietet im Mittel mehr Trainingseinheiten an?",
            "Bei welchem Zentrum ist die durchschnittliche Anzahl täglicher Trainingseinheiten höher?",
        ),
        q1_equal_text="Beide Zentren bieten im Mittel gleich viele Trainingseinheiten an.",
        q2_variants=(
            "Bei welchem Zentrum ist das Angebot an Trainingseinheiten gleichmäßiger?",
            "Welches Zentrum weist geringere Schwankungen in der täglichen Anzahl von Trainingseinheiten auf?",
        ),
        q2_equal_text="Beide Zentren haben die gleiche Standardabweichung.",
        q3_templates=(
            "An einem Tag bot Zentrum A {x} Trainingseinheiten an."
            " Wie ist dieser Wert einzuordnen?",
            "Zentrum A verzeichnete an einem Tag {x} Trainingseinheiten."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "An einem Tag bot Zentrum B {x} Trainingseinheiten an."
            " Wie ist dieser Wert einzuordnen?",
            "Zentrum B verzeichnete an einem Tag {x} Trainingseinheiten."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 19) Logistik – täglicher Lagerbestand
    VarScenario(
        var_symbol="Z",
        var_text="den Lagerbestand am Ende eines Tages in Stück",
        entity_a="Lager Nord",
        entity_b="Lager Süd",
        mu_center=3500.0, mu_step=100.0, sigma_base=400.0, decimals=0,
        q1_seeks_lower=False,
        q1_variants=(
            "Welches Lager hat im Mittel einen höheren Bestand?",
            "Bei welchem Lager ist der durchschnittliche Tagesbestand größer?",
        ),
        q1_equal_text="Beide Lager haben im Mittel den gleichen Bestand.",
        q2_variants=(
            "Bei welchem Lager schwankt der Bestand weniger?",
            "Welches Lager weist einen gleichmäßigeren Tagesbestand auf?",
        ),
        q2_equal_text="Beide Lager haben die gleiche Standardabweichung.",
        q3_templates=(
            "Lager Nord verzeichnete an einem Tag einen Bestand von {x} Einheiten."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag lag der Bestand in Lager Nord bei {x} Einheiten."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Lager Süd verzeichnete an einem Tag einen Bestand von {x} Einheiten."
            " Wie ist dieser Wert einzuordnen?",
            "An einem Tag lag der Bestand in Lager Süd bei {x} Einheiten."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),

    # 20) Callcenter – Gesprächsdauer (seeks_lower: kürzere Dauer effizienter)
    VarScenario(
        var_symbol="C",
        var_text="die Dauer eines Gesprächs in min",
        entity_a="Team A",
        entity_b="Team B",
        mu_center=6.5, mu_step=0.2, sigma_base=1.0, decimals=1,
        q1_seeks_lower=True,
        q1_variants=(
            "Welches Team hat im Mittel kürzere Gespräche?",
            "Bei welchem Team ist die durchschnittliche Gesprächsdauer geringer?",
        ),
        q1_equal_text="Beide Teams haben die gleiche mittlere Gesprächsdauer.",
        q2_variants=(
            "Bei welchem Team sind die Gesprächsdauern gleichmäßiger?",
            "Welches Team weist geringere Schwankungen in der Gesprächsdauer auf?",
        ),
        q2_equal_text="Beide Teams haben die gleiche Standardabweichung.",
        q3_templates=(
            "Ein Gespräch in Team A dauerte {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "Team A hatte ein Gespräch mit einer Dauer von {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
        q4_templates=(
            "Ein Gespräch in Team B dauerte {x} min."
            " Wie ist dieser Wert einzuordnen?",
            "Team B hatte ein Gespräch mit einer Dauer von {x} min."
            " Wie ist dieser Wert einzuordnen?",
        ),
    ),
]


# ── Generator ─────────────────────────────────────────────────────────────

def _vergleich(rng: random.Random, sc: VarScenario) -> Task:
    dec = sc.decimals

    # ── Erwartungswerte ────────────────────────────────────────
    mu_a = sc.mu_center + rng.randint(-3, 3) * sc.mu_step
    mu_a = max(mu_a, sc.mu_step)

    # ew_rel: 0=A>B, 1=A<B, 2=A==B
    ew_rel = rng.choices([0, 1, 2], weights=[4, 4, 2])[0]
    diff = rng.randint(1, 4) * sc.mu_step
    if ew_rel == 0:
        mu_b = max(mu_a - diff, sc.mu_step)
    elif ew_rel == 1:
        mu_b = mu_a + diff
    else:
        mu_b = mu_a

    mu_a = round(mu_a, dec)
    mu_b = round(mu_b, dec)

    # ── Standardabweichungen ───────────────────────────────────
    sigma_a = round(
        sc.sigma_base * rng.choice([0.5, 0.75, 1.0, 1.25, 1.5]), dec
    )
    min_sigma = 1 if dec == 0 else round(10 ** (-dec), dec)
    sigma_a = max(sigma_a, min_sigma)

    # sig_rel: 0=σ_A<σ_B (A konstanter), 1=σ_A>σ_B (B konstanter), 2=gleich
    sig_rel = rng.choices([0, 1, 2], weights=[4, 4, 2])[0]
    if sig_rel == 0:
        sigma_b = round(sigma_a * rng.choice([1.5, 2.0, 2.5, 3.0]), dec)
    elif sig_rel == 1:
        sigma_b = max(
            round(sigma_a * rng.choice([0.33, 0.5, 0.67]), dec), min_sigma
        )
    else:
        sigma_b = sigma_a

    # ── Einleitung ─────────────────────────────────────────────
    einleitung = _INTRO_TPL.format(
        sym=sc.var_symbol,
        var_text=sc.var_text,
        ea=sc.entity_a,
        eb=sc.entity_b,
        ia=_index(sc.entity_a),
        ib=_index(sc.entity_b),
        ma=_fmt(mu_a, dec),
        sa=_fmt(sigma_a, dec),
        mb=_fmt(mu_b, dec),
        sb=_fmt(sigma_b, dec),
    )

    # ── Q1: Erwartungswert ─────────────────────────────────────
    q1_text = rng.choice(sc.q1_variants)
    q1_opts = [f"{sc.entity_a}.", f"{sc.entity_b}.", sc.q1_equal_text]
    # Bei seeks_lower: A>B → B ist kürzer → korrekt=1; A<B → A kürzer → korrekt=0
    q1_correct = [1, 0, 2][ew_rel] if sc.q1_seeks_lower else ew_rel

    # ── Q2: Standardabweichung ─────────────────────────────────
    q2_text = rng.choice(sc.q2_variants)
    q2_opts = [f"{sc.entity_a}.", f"{sc.entity_b}.", sc.q2_equal_text]
    q2_correct = sig_rel  # 0=A konstanter, 1=B konstanter, 2=gleich

    # ── Q3: Messwert für A einordnen ───────────────────────────
    cat_a = rng.choices([0, 1, 2], weights=[5, 4, 3])[0]
    x_a = _gen_cat_value(mu_a, sigma_a, cat_a, rng, dec)
    q3_text = rng.choice(sc.q3_templates).format(x=_fmt_plain(x_a, dec))

    # ── Q4: Messwert für B einordnen ───────────────────────────
    cat_b = rng.choices([0, 1, 2], weights=[5, 4, 3])[0]
    x_b = _gen_cat_value(mu_b, sigma_b, cat_b, rng, dec)
    q4_text = rng.choice(sc.q4_templates).format(x=_fmt_plain(x_b, dec))

    return Task(
        einleitung=einleitung,
        fragen=[q1_text, q2_text, q3_text, q4_text],
        antworten=[
            mc(q1_opts, correct_index=q1_correct),
            mc(q2_opts, correct_index=q2_correct),
            mc(list(_Q34_OPTIONEN), correct_index=cat_a),
            mc(list(_Q34_OPTIONEN), correct_index=cat_b),
        ],
    )


# ── Typ B: fair oder lohnend? ─────────────────────────────────────────────

def _euro(x: Fraction | float) -> str:
    return str(int(x)) if float(x) == int(x) else f"{float(x):.2f}".replace(".", ",")


@dataclass(frozen=True)
class FairScenario:
    einleitung: str        # Platzhalter: {preis}, {ew}
    zahl_name: str         # „die Auszahlung“, „die Reparaturkosten“ … (mit Artikel)
    zahl_verb: str         # „beträgt“ / „betragen“
    pro: str               # „pro Spiel“ …
    anbieter: str          # „der Betreiber“, „die Versicherung“ …
    anbieter_akk: str      # „den Betreiber“, „die Versicherung“ …
    einheit_n: str         # „Spielen“, „Verträgen“ …
    spiel: bool            # True: Optionen „fair / zugunsten …“
    preise: tuple          # mögliche Preise (Cent)
    n_werte: tuple


_FAIR_SZENARIEN = [
    FairScenario(
        einleitung=("Bei einer Würfelbude beträgt der Einsatz {preis} €. Die Zufallsgröße $ A $ beschreibt die "
                    "Auszahlung pro Spiel in €. Es gilt $ E(A) = {ew} $."),
        zahl_name="die Auszahlung", zahl_verb="beträgt", pro="pro Spiel", anbieter="der Betreiber", anbieter_akk="den Betreiber",
        einheit_n="Spielen", spiel=True, preise=(50, 100, 150, 200), n_werte=(200, 300, 500),
    ),
    FairScenario(
        einleitung=("Die Abiturstufe betreibt auf dem Schulfest ein Glücksrad, eine Drehung kostet {preis} €. "
                    "Die Zufallsgröße $ A $ beschreibt die Auszahlung pro Drehung in €. Es gilt $ E(A) = {ew} $."),
        zahl_name="die Auszahlung", zahl_verb="beträgt", pro="pro Drehung", anbieter="die Abiturstufe", anbieter_akk="die Abiturstufe",
        einheit_n="Drehungen", spiel=True, preise=(100, 150, 200, 300), n_werte=(150, 250, 400),
    ),
    FairScenario(
        einleitung=("Eine Handyversicherung kostet {preis} € pro Jahr. Die Zufallsgröße $ S $ beschreibt die "
                    "Schadenzahlung der Versicherung für einen Vertrag in einem Jahr in €. Es gilt $ E(S) = {ew} $."),
        zahl_name="die Schadenzahlung", zahl_verb="beträgt", pro="pro Vertrag", anbieter="die Versicherung", anbieter_akk="die Versicherung",
        einheit_n="Verträgen", spiel=False, preise=(6000, 7500, 9000, 12000), n_werte=(1000, 2000, 5000),
    ),
    FairScenario(
        einleitung=("Ein Elektronikhändler verkauft zu Waschmaschinen eine Garantieverlängerung für {preis} €. "
                    "Die Zufallsgröße $ R $ beschreibt die Reparaturkosten, die der Händler pro Garantie in der "
                    "verlängerten Zeit übernimmt, in €. Es gilt $ E(R) = {ew} $."),
        zahl_name="die Reparaturkosten", zahl_verb="betragen", pro="pro Garantie", anbieter="der Händler", anbieter_akk="den Händler",
        einheit_n="verkauften Garantien", spiel=False, preise=(4900, 6900, 7900, 9900), n_werte=(200, 500, 800),
    ),
]


def _fair(rng: random.Random, sc: FairScenario) -> Task:
    preis = Fraction(rng.choice(sc.preise), 100)
    # Beziehung: 0 = Anbieter gewinnt im Mittel, 1 = Anbieter verliert, 2 = ausgeglichen
    rel = rng.choices([0, 1, 2], weights=[5, 3, 2])[0]
    faktor = max(1, int(preis) // 10)
    schritte = [Fraction(c, 100) * faktor for c in (5, 10, 20, 25, 30, 50)]
    schritt = rng.choice([d for d in schritte if d < preis / 2])
    ew = preis - schritt if rel == 0 else preis + schritt if rel == 1 else preis
    sym = sc.einleitung.split("Zufallsgröße $ ")[1][0]
    einleitung = sc.einleitung.format(preis=_euro(preis), ew=_euro(ew).replace(",", "{,}"))

    # Q1: Deutung des Erwartungswerts
    q1 = f"Gib an, welche Aussage den Erwartungswert $ E({sym}) $ richtig deutet."
    z, v = sc.zahl_name, sc.zahl_verb
    q1_opts = [
        f"Auf lange Sicht {v} {z} im Mittel {_euro(ew)} € {sc.pro}.",
        f"In jedem einzelnen Fall {v} {z} genau {_euro(ew)} €.",
        f"{z[0].upper() + z[1:]} {v} höchstens {_euro(ew)} €.",
    ]

    # Q2: fair bzw. lohnend
    if sc.spiel:
        q2 = "Beurteile, ob das Spiel fair ist."
        q2_opts = [
            "Das Spiel ist nicht fair, es begünstigt auf lange Sicht den Betreiber.",
            "Das Spiel ist nicht fair, es begünstigt auf lange Sicht die Spielenden.",
            "Das Spiel ist fair.",
        ]
    else:
        q2 = f"Beurteile, ob sich das Angebot für {sc.anbieter_akk} im Mittel lohnt."
        q2_opts = [
            "Ja, im Mittel ist der Preis höher als die Zahlungen.",
            "Nein, im Mittel sind die Zahlungen höher als der Preis.",
            "Weder noch, Preis und Zahlungen gleichen sich im Mittel aus.",
        ]

    # Q3: Hochrechnung aus Sicht des Anbieters
    n = rng.choice(sc.n_werte)
    gewinn = n * (preis - ew)
    q3 = (f"Bestimme den Gewinn, den {sc.anbieter} bei {n} {sc.einheit_n} im Mittel erzielt "
          "(einen Verlust gibst du als negative Zahl an).")
    return Task(
        einleitung=einleitung,
        fragen=[q1, q2, q3],
        antworten=[
            mc(q1_opts, correct_index=0),
            mc(q2_opts, correct_index=rel),
            numerical(float(gewinn), tolerance=0.01, decimals=2) + " €",
        ],
    )


class InterpretationenGenerator(TaskGenerator):
    generator_key = "stochastik.zufallsgroessen.interpretationen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        for i in range(count):
            if i % 2 == 0:
                tasks.append(_vergleich(rng, SCENARIOS[(i // 2) % len(SCENARIOS)]))
            else:
                tasks.append(_fair(rng, _FAIR_SZENARIEN[(i // 2) % len(_FAIR_SZENARIEN)]))
        return tasks
