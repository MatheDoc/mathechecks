"""Gemeinsamer Szenario-Pool der Finanzmathematik (privat und Unternehmen).

Alle Texte sind ohne Zahlenwerte; die Zahlen kommen in den Teilfragen.
Sätze in den Generatoren beginnen stets mit ``subjekt`` (Nominativ, Singular);
mitten im Satz stehen ``subjekt_im_satz`` (Nominativ) bzw. ``subjekt_akk`` (Akkusativ).
Danach wird nur das Pronomen ``pron`` benötigt.
"""

from __future__ import annotations

import random
from dataclasses import dataclass

from aufgaben.generators.finanzmathematik.shared import STUFEN, Stufe


@dataclass(frozen=True)
class Szenario:
    subjekt: str
    pron: str
    stufe_name: str
    zweck_anlage: str
    zweck_darlehen: str
    verkauf_akk: str
    kauf_akk: str
    intro_anlage: str
    intro_darlehen: str
    # Plausibler Rahmen für ein Darlehen zum Zweck ``zweck_darlehen``: Betrag (von, bis, Schritt) und Laufzeit
    # in Jahren (von, bis). Tilgungsgeneratoren ziehen nur innerhalb dieser Grenzen (kein Kleinwagen über 20 Jahre).
    darlehen_betrag: tuple[int, int, int]
    darlehen_jahre: tuple[int, int]
    # Plausibler Rahmen für eine Einmalanlage zum Zweck ``zweck_anlage``: Anlagedauer in Jahren (von, bis) und,
    # wo die Stufe zu groß ist, das Kapital (von, bis, Schritt). Bisher nur in den Sachaufgaben zum Zinseszins genutzt.
    anlage_jahre: tuple[int, int] = (3, 25)
    anlage_kapital: tuple[int, int, int] | None = None
    # Höchster plausibler Kaufpreis für ``kauf_akk``, wo die Stufe zu groß ist (Kapitalvergleich mit Renten).
    kauf_max: float | None = None

    @property
    def stufe(self) -> Stufe:
        return STUFEN[self.stufe_name]

    def darlehen(self, rng: random.Random) -> float:
        lo, hi, step = self.darlehen_betrag
        return float(rng.randrange(lo, hi + step, step))

    def anlagekapital(self, rng: random.Random) -> float:
        lo, hi, step = self.anlage_kapital or self.stufe.kapital
        return float(rng.randrange(lo, hi + step, step))

    def anlagedauer(self, rng: random.Random) -> int:
        return rng.randint(*self.anlage_jahre)

    def passt_laufzeit(self, lo: int, hi: int) -> bool:
        return max(lo, self.darlehen_jahre[0]) <= min(hi, self.darlehen_jahre[1])

    def laufzeit(self, rng: random.Random, lo: int, hi: int) -> int:
        """Darlehenslaufzeit im Schnitt aus dem Bedarf des Generators (lo, hi) und dem plausiblen Rahmen."""
        von, bis = max(lo, self.darlehen_jahre[0]), min(hi, self.darlehen_jahre[1])
        if von > bis:
            raise ValueError(f"{self.subjekt}: keine Laufzeit in {lo}–{hi} plausibel")
        return rng.randint(von, bis)

    @property
    def subjekt_im_satz(self) -> str:
        """Subjekt im Nominativ mitten im Satz: Artikel klein („sollte sich die Bäckerei …“)."""
        artikel, _, rest = self.subjekt.partition(" ")
        if artikel in _ARTIKEL_AKK:
            return f"{artikel.lower()} {rest}"
        return self.subjekt

    @property
    def subjekt_akk(self) -> str:
        """Subjekt im Akkusativ mitten im Satz („für den Sportverein …“, „für Herrn Nowak“)."""
        artikel, _, rest = self.subjekt.partition(" ")
        if artikel in _ARTIKEL_AKK:
            return f"{_ARTIKEL_AKK[artikel]} {rest}"
        if artikel == "Herr":
            return f"Herrn {rest}"
        return self.subjekt


_ARTIKEL_AKK = {"Der": "den", "Die": "die", "Das": "das"}


SZENARIEN: tuple[Szenario, ...] = (
    # ── privat, kleine Beträge ───────────────────────────────────────────
    Szenario(
        subjekt="Familie Berger",
        pron="sie",
        stufe_name="privat_klein",
        zweck_anlage="für ein Auslandsjahr der Tochter",
        zweck_darlehen="für die Anschaffung eines Kleinwagens",
        verkauf_akk="ihren gebrauchten Wohnwagen",
        kauf_akk="ein E-Bike mit Zubehör",
        intro_anlage="Familie Berger möchte für ein Auslandsjahr der Tochter Geld zurücklegen und lässt sich bei der Bank verschiedene Sparmöglichkeiten erklären.",
        intro_darlehen="Familie Berger benötigt für die Anschaffung eines Kleinwagens ein Darlehen und vergleicht die Konditionen ihrer Hausbank.",
        darlehen_betrag=(8_000, 20_000, 1_000),
        darlehen_jahre=(3, 8),
        anlage_jahre=(3, 15),
    ),
    Szenario(
        subjekt="Herr Nowak",
        pron="er",
        stufe_name="privat_klein",
        zweck_anlage="für seine Weiterbildung zum Meister",
        zweck_darlehen="für eine neue Einbauküche",
        verkauf_akk="seinen Gebrauchtwagen",
        kauf_akk="einen gebrauchten Kleinwagen",
        intro_anlage="Herr Nowak möchte seine Weiterbildung zum Meister aus eigenen Ersparnissen finanzieren und überlegt, wie er sein Geld am besten anlegt.",
        intro_darlehen="Herr Nowak plant den Kauf einer neuen Einbauküche und möchte dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(6_000, 20_000, 1_000),
        darlehen_jahre=(3, 10),
        anlage_jahre=(3, 10),
    ),
    Szenario(
        subjekt="Frau Lindqvist",
        pron="sie",
        stufe_name="privat_klein",
        zweck_anlage="für eine Weltreise nach dem Studium",
        zweck_darlehen="für die Einrichtung ihrer ersten eigenen Wohnung",
        verkauf_akk="ihre professionelle Fotoausrüstung",
        kauf_akk="ein gebrauchtes Motorrad",
        intro_anlage="Frau Lindqvist spart für eine Weltreise nach dem Studium und rechnet verschiedene Anlagevarianten durch.",
        intro_darlehen="Frau Lindqvist richtet ihre erste eigene Wohnung ein und prüft, welches Darlehen dafür infrage kommt.",
        darlehen_betrag=(5_000, 12_000, 1_000),
        darlehen_jahre=(3, 8),
        anlage_jahre=(3, 8),
    ),
    Szenario(
        subjekt="Der Sportverein Blau-Weiß Hartmannsdorf",
        pron="er",
        stufe_name="privat_klein",
        zweck_anlage="für die Sanierung des Vereinsheims",
        zweck_darlehen="für einen neuen Rasentraktor",
        verkauf_akk="den alten Vereinsbus",
        kauf_akk="eine gebrauchte Flutlichtanlage",
        intro_anlage="Der Sportverein Blau-Weiß Hartmannsdorf legt Geld für die Sanierung des Vereinsheims zurück und berät in der Vorstandssitzung über die Geldanlage.",
        intro_darlehen="Der Sportverein Blau-Weiß Hartmannsdorf benötigt einen neuen Rasentraktor und holt Angebote für ein Darlehen ein.",
        darlehen_betrag=(8_000, 25_000, 1_000),
        darlehen_jahre=(3, 8),
        anlage_jahre=(3, 15),
    ),
    Szenario(
        subjekt="Die Schülerfirma „Grüne Kiste“",
        pron="sie",
        stufe_name="privat_klein",
        zweck_anlage="für die Anschaffung eines Lastenrads",
        zweck_darlehen="für einen Kühlschrank am Verkaufsstand",
        verkauf_akk="ihren gebrauchten Verkaufsanhänger",
        kauf_akk="einen Lastenanhänger",
        intro_anlage="Die Schülerfirma „Grüne Kiste“ verkauft Gemüsekisten und möchte ihre Überschüsse für die Anschaffung eines Lastenrads anlegen.",
        intro_darlehen="Die Schülerfirma „Grüne Kiste“ braucht einen Kühlschrank für den Verkaufsstand und überlegt, ihn über ein kleines Darlehen zu finanzieren.",
        darlehen_betrag=(5_000, 8_000, 500),
        darlehen_jahre=(2, 5),
        kauf_max=3_000,
        anlage_jahre=(2, 6),
        anlage_kapital=(1_000, 4_000, 250),
    ),
    Szenario(
        subjekt="Familie Yilmaz",
        pron="sie",
        stufe_name="privat_klein",
        zweck_anlage="für die Hochzeitsfeier der Tochter",
        zweck_darlehen="für eine Photovoltaikanlage",
        verkauf_akk="ihren Zweitwagen",
        kauf_akk="ein gebrauchtes Wohnmobil",
        intro_anlage="Familie Yilmaz möchte rechtzeitig für die Hochzeitsfeier der Tochter vorsorgen und vergleicht Sparangebote.",
        intro_darlehen="Familie Yilmaz möchte eine Photovoltaikanlage auf dem Dach installieren und sie teilweise über ein Darlehen finanzieren.",
        darlehen_betrag=(10_000, 30_000, 1_000),
        darlehen_jahre=(8, 20),
        anlage_jahre=(5, 20),
    ),
    Szenario(
        subjekt="Der Musiker Jonas Reuter",
        pron="er",
        stufe_name="privat_klein",
        zweck_anlage="für die Aufnahme eines eigenen Albums",
        zweck_darlehen="für ein neues Klavier",
        verkauf_akk="seine bisherige Bühnentechnik",
        kauf_akk="einen gebrauchten Konzertflügel",
        intro_anlage="Der Musiker Jonas Reuter spart auf die Aufnahme eines eigenen Albums und überlegt, wie er seine Einnahmen anlegt.",
        intro_darlehen="Der Musiker Jonas Reuter möchte ein neues Klavier kaufen und dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(5_000, 25_000, 1_000),
        darlehen_jahre=(4, 10),
        anlage_jahre=(3, 10),
    ),
    # ── privat, große Beträge ────────────────────────────────────────────
    Szenario(
        subjekt="Familie Osterloh",
        pron="sie",
        stufe_name="privat_gross",
        zweck_anlage="für den Kauf eines Eigenheims",
        zweck_darlehen="für den Kauf einer Eigentumswohnung",
        verkauf_akk="ihr Ferienhaus an der Küste",
        kauf_akk="ein Baugrundstück",
        intro_anlage="Familie Osterloh spart Eigenkapital für ein Eigenheim an und lässt sich verschiedene Anlageformen vorrechnen.",
        intro_darlehen="Familie Osterloh möchte eine Eigentumswohnung kaufen und vergleicht Darlehensangebote.",
        darlehen_betrag=(150_000, 400_000, 10_000),
        darlehen_jahre=(15, 30),
        anlage_jahre=(3, 15),
    ),
    Szenario(
        subjekt="Frau Dr. Ahrens",
        pron="sie",
        stufe_name="privat_gross",
        zweck_anlage="für ihre private Altersvorsorge",
        zweck_darlehen="für die Modernisierung ihres Hauses",
        verkauf_akk="eine geerbte Wohnung",
        kauf_akk="ein Ferienhaus in den Bergen",
        intro_anlage="Frau Dr. Ahrens kümmert sich um ihre private Altersvorsorge und prüft, wie sich verschiedene Anlagen entwickeln.",
        intro_darlehen="Frau Dr. Ahrens plant die Modernisierung ihres Hauses und möchte dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(50_000, 200_000, 10_000),
        darlehen_jahre=(10, 25),
        anlage_jahre=(10, 25),
    ),
    Szenario(
        subjekt="Herr Brandt",
        pron="er",
        stufe_name="privat_gross",
        zweck_anlage="für das Studium seiner Kinder",
        zweck_darlehen="für den Ausbau des Dachgeschosses",
        verkauf_akk="sein Segelboot",
        kauf_akk="ein Grundstück am See",
        intro_anlage="Herr Brandt möchte das Studium seiner Kinder finanziell absichern und vergleicht dafür Geldanlagen.",
        intro_darlehen="Herr Brandt möchte das Dachgeschoss seines Hauses ausbauen und benötigt dafür ein Darlehen.",
        darlehen_betrag=(50_000, 150_000, 10_000),
        darlehen_jahre=(8, 20),
        anlage_jahre=(5, 18),
    ),
    Szenario(
        subjekt="Frau Kowalski",
        pron="sie",
        stufe_name="privat_gross",
        zweck_anlage="für eine Weltumsegelung im Ruhestand",
        zweck_darlehen="für den Anbau eines Wintergartens",
        verkauf_akk="ihren Oldtimer",
        kauf_akk="eine Ferienwohnung",
        intro_anlage="Frau Kowalski träumt von einer Weltumsegelung im Ruhestand und legt dafür Geld an.",
        intro_darlehen="Frau Kowalski möchte einen Wintergarten anbauen lassen und holt dafür Darlehensangebote ein.",
        darlehen_betrag=(30_000, 80_000, 5_000),
        darlehen_jahre=(5, 20),
        anlage_jahre=(5, 25),
    ),
    Szenario(
        subjekt="Herr Petersen",
        pron="er",
        stufe_name="privat_gross",
        zweck_anlage="für einen vorzeitigen Ruhestand",
        zweck_darlehen="für den Kauf einer Ferienwohnung",
        verkauf_akk="sein kleines Mietshaus",
        kauf_akk="einen Bauplatz am Stadtrand",
        intro_anlage="Herr Petersen möchte vorzeitig in den Ruhestand gehen und rechnet aus, wie sich seine Ersparnisse entwickeln.",
        intro_darlehen="Herr Petersen möchte eine Ferienwohnung kaufen und dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(150_000, 400_000, 10_000),
        darlehen_jahre=(10, 30),
        anlage_jahre=(5, 20),
    ),
    # ── Unternehmen ──────────────────────────────────────────────────────
    Szenario(
        subjekt="Die Bäckerei Konrad",
        pron="sie",
        stufe_name="unternehmen",
        zweck_anlage="für einen neuen Backofen",
        zweck_darlehen="für den Umbau der Backstube",
        verkauf_akk="eine ihrer Filialen",
        kauf_akk="ein Ladenlokal",
        intro_anlage="Die Bäckerei Konrad bildet Rücklagen für einen neuen Backofen und lässt sich von ihrer Bank Anlagemöglichkeiten vorrechnen.",
        intro_darlehen="Die Bäckerei Konrad plant den Umbau der Backstube und prüft verschiedene Finanzierungsangebote.",
        darlehen_betrag=(100_000, 600_000, 50_000),
        darlehen_jahre=(5, 15),
        anlage_jahre=(3, 10),
        anlage_kapital=(30_000, 150_000, 5_000),
    ),
    Szenario(
        subjekt="Die Möbelmanufaktur Lindner",
        pron="sie",
        stufe_name="unternehmen",
        zweck_anlage="für die Erweiterung der Ausstellungsfläche",
        zweck_darlehen="für eine CNC-Fräse",
        verkauf_akk="ein nicht mehr genutztes Werkstattgebäude",
        kauf_akk="eine Lackieranlage",
        intro_anlage="Die Möbelmanufaktur Lindner möchte ihre Ausstellungsfläche erweitern und legt dafür Gewinne zurück.",
        intro_darlehen="Die Möbelmanufaktur Lindner will eine CNC-Fräse anschaffen und diese über ein Darlehen finanzieren.",
        darlehen_betrag=(100_000, 500_000, 50_000),
        darlehen_jahre=(4, 10),
        anlage_jahre=(3, 12),
    ),
    Szenario(
        subjekt="Das Start-up „Solvia Energy“",
        pron="es",
        stufe_name="unternehmen",
        zweck_anlage="für die Entwicklung eines neuen Speichersystems",
        zweck_darlehen="für die Einrichtung eines Prüflabors",
        verkauf_akk="ein Patent für eine Ladeelektronik",
        kauf_akk="eine Testanlage",
        intro_anlage="Das Start-up „Solvia Energy“ hat eine Finanzierungsrunde abgeschlossen und möchte einen Teil des Geldes bis zur Entwicklung eines neuen Speichersystems anlegen.",
        intro_darlehen="Das Start-up „Solvia Energy“ richtet ein Prüflabor ein und verhandelt mit der Bank über ein Darlehen.",
        darlehen_betrag=(200_000, 1_500_000, 50_000),
        darlehen_jahre=(5, 12),
        anlage_jahre=(2, 8),
    ),
    Szenario(
        subjekt="Die Spedition Rademacher",
        pron="sie",
        stufe_name="unternehmen",
        zweck_anlage="für die Erneuerung der Fahrzeugflotte",
        zweck_darlehen="für den Bau einer Lagerhalle",
        verkauf_akk="ein nicht mehr genutztes Betriebsgelände",
        kauf_akk="eine gebrauchte Lagerhalle",
        intro_anlage="Die Spedition Rademacher spart auf die Erneuerung ihrer Fahrzeugflotte und vergleicht Anlageangebote.",
        intro_darlehen="Die Spedition Rademacher plant den Bau einer Lagerhalle und benötigt dafür ein Darlehen.",
        darlehen_betrag=(500_000, 3_000_000, 50_000),
        darlehen_jahre=(10, 25),
        anlage_jahre=(3, 10),
    ),
    Szenario(
        subjekt="Das Hotel Seeblick",
        pron="es",
        stufe_name="unternehmen",
        zweck_anlage="für die Renovierung der Zimmer",
        zweck_darlehen="für den Bau eines Wellnessbereichs",
        verkauf_akk="ein nicht mehr genutztes Nebengebäude",
        kauf_akk="ein benachbartes Gästehaus",
        intro_anlage="Das Hotel Seeblick legt Rücklagen für die Renovierung der Zimmer an und lässt verschiedene Anlagevarianten durchrechnen.",
        intro_darlehen="Das Hotel Seeblick möchte einen Wellnessbereich bauen und prüft die Konditionen eines Darlehens.",
        darlehen_betrag=(300_000, 2_000_000, 50_000),
        darlehen_jahre=(10, 25),
        anlage_jahre=(3, 12),
    ),
    Szenario(
        subjekt="Die Gärtnerei Wendland",
        pron="sie",
        stufe_name="unternehmen",
        zweck_anlage="für den Neubau eines Gewächshauses",
        zweck_darlehen="für eine Bewässerungsanlage",
        verkauf_akk="ein nicht mehr benötigtes Grundstück",
        kauf_akk="ein Nachbargrundstück",
        intro_anlage="Die Gärtnerei Wendland plant den Neubau eines Gewächshauses und legt dafür Geld an.",
        intro_darlehen="Die Gärtnerei Wendland möchte eine Bewässerungsanlage anschaffen und dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(100_000, 400_000, 50_000),
        darlehen_jahre=(5, 12),
        anlage_jahre=(3, 15),
    ),
    Szenario(
        subjekt="Das Architekturbüro Feld & Vogt",
        pron="es",
        stufe_name="unternehmen",
        zweck_anlage="für den Umzug in größere Räume",
        zweck_darlehen="für neue Büroausstattung und Software",
        verkauf_akk="die bisher genutzten Büroräume",
        kauf_akk="eine größere Bürofläche",
        intro_anlage="Das Architekturbüro Feld & Vogt spart auf den Umzug in größere Räume und rechnet verschiedene Sparvarianten durch.",
        intro_darlehen="Das Architekturbüro Feld & Vogt benötigt neue Büroausstattung und Software und will die Investition über ein Darlehen finanzieren.",
        darlehen_betrag=(100_000, 300_000, 50_000),
        darlehen_jahre=(3, 8),
        anlage_jahre=(3, 10),
        anlage_kapital=(50_000, 400_000, 10_000),
    ),
    Szenario(
        subjekt="Die Zahnarztpraxis Dr. Steinbach",
        pron="sie",
        stufe_name="unternehmen",
        zweck_anlage="für die Erweiterung der Praxis",
        zweck_darlehen="für zwei neue Behandlungseinheiten",
        verkauf_akk="ihre bisherigen Praxisräume",
        kauf_akk="ein 3D-Röntgengerät",
        intro_anlage="Die Zahnarztpraxis Dr. Steinbach bildet Rücklagen für die Erweiterung der Praxis und vergleicht Anlageformen.",
        intro_darlehen="Die Zahnarztpraxis Dr. Steinbach möchte zwei neue Behandlungseinheiten anschaffen und dafür ein Darlehen aufnehmen.",
        darlehen_betrag=(100_000, 300_000, 50_000),
        darlehen_jahre=(5, 10),
        anlage_jahre=(3, 12),
        anlage_kapital=(50_000, 600_000, 10_000),
    ),
)


@dataclass(frozen=True)
class RentenRahmen:
    """Plausibler Rahmen für Renten im Sachkontext eines Szenarios.

    Sparen (Endwert): jährliche Rate ``spar_rate`` über ``anlage_jahre`` des Szenarios, Zweck ``zweck_anlage``.
    Entnehmen (Barwert): jährliche Rate ``entnahme_rate`` über ``entnahme_jahre`` für ``zweck_entnahme``
    (Präpositionalgruppe, passt in „… 5 000 € {zweck_entnahme} entnehmen“).
    ``sparziel_max``: höchster plausibler Betrag, der für ``zweck_anlage`` angespart wird (Startkapital und Raten
    samt Zinsen); bisher nur vom Kapitalaufbau in Check 05 beachtet (keine 39 000 € für eine Hochzeitsfeier).
    """

    spar_rate: tuple[int, int, int]
    zweck_entnahme: str
    entnahme_jahre: tuple[int, int]
    entnahme_rate: tuple[int, int, int]
    sparziel_max: int


RENTEN_RAHMEN: dict[str, RentenRahmen] = {
    "Familie Berger": RentenRahmen((100, 1_500, 50), "für das Studium der Tochter", (3, 6), (3_000, 8_000, 500), 15_000),
    "Herr Nowak": RentenRahmen((300, 2_000, 50), "für den Lebensunterhalt während der Meisterschule", (2, 3), (6_000, 12_000, 500), 15_000),
    "Frau Lindqvist": RentenRahmen((200, 2_400, 50), "für ihr Masterstudium", (2, 4), (4_000, 10_000, 500), 15_000),
    "Der Sportverein Blau-Weiß Hartmannsdorf": RentenRahmen((500, 3_000, 100), "für den Unterhalt des Vereinsheims", (5, 15), (1_000, 5_000, 250), 40_000),
    "Die Schülerfirma „Grüne Kiste“": RentenRahmen((200, 800, 50), "für die Wartung des Lastenrads", (2, 4), (100, 250, 25), 5_000),
    "Familie Yilmaz": RentenRahmen((200, 1_500, 50), "für die Ausbildung des Sohnes", (3, 6), (2_000, 6_000, 500), 25_000),
    "Der Musiker Jonas Reuter": RentenRahmen((300, 2_000, 50), "für die Miete seines Proberaums", (3, 10), (1_200, 4_800, 100), 15_000),
    "Familie Osterloh": RentenRahmen((2_000, 12_000, 500), "für die Instandhaltung des Eigenheims", (10, 20), (1_500, 5_000, 250), 120_000),
    "Frau Dr. Ahrens": RentenRahmen((1_000, 8_000, 500), "als Zusatzrente im Ruhestand", (10, 25), (3_000, 15_000, 500), 300_000),
    "Herr Brandt": RentenRahmen((1_000, 6_000, 500), "für die Miete der Studentenwohnung seines Sohnes", (4, 6), (3_000, 9_000, 500), 80_000),
    "Frau Kowalski": RentenRahmen((1_000, 8_000, 500), "für die laufenden Kosten der Weltumsegelung", (3, 8), (10_000, 30_000, 1_000), 150_000),
    "Herr Petersen": RentenRahmen((2_000, 12_000, 500), "für die Zeit bis zum Beginn der gesetzlichen Rente", (5, 15), (12_000, 30_000, 1_000), 400_000),
    "Die Bäckerei Konrad": RentenRahmen((5_000, 25_000, 1_000), "für die Leasingraten eines Lieferwagens", (3, 6), (5_000, 15_000, 500), 120_000),
    "Die Möbelmanufaktur Lindner": RentenRahmen((10_000, 50_000, 5_000), "für die Miete einer zusätzlichen Lagerhalle", (3, 10), (12_000, 48_000, 1_000), 400_000),
    "Das Start-up „Solvia Energy“": RentenRahmen((20_000, 100_000, 5_000), "für die Gehälter des Entwicklungsteams", (2, 5), (100_000, 400_000, 10_000), 800_000),
    "Die Spedition Rademacher": RentenRahmen((50_000, 200_000, 10_000), "für die Leasingraten neuer Lkw", (3, 8), (50_000, 200_000, 5_000), 1_500_000),
    "Das Hotel Seeblick": RentenRahmen((10_000, 60_000, 5_000), "für die Pacht des Seegrundstücks", (5, 20), (10_000, 40_000, 1_000), 600_000),
    "Die Gärtnerei Wendland": RentenRahmen((10_000, 40_000, 5_000), "für die Heizkosten der Gewächshäuser", (5, 15), (10_000, 40_000, 1_000), 400_000),
    "Das Architekturbüro Feld & Vogt": RentenRahmen((10_000, 50_000, 5_000), "für die Miete der neuen Räume", (3, 10), (24_000, 72_000, 2_000), 300_000),
    "Die Zahnarztpraxis Dr. Steinbach": RentenRahmen((20_000, 80_000, 5_000), "für die Leasingraten der Behandlungseinheiten", (3, 8), (10_000, 40_000, 1_000), 600_000),
}


def renten_rahmen(sz: Szenario) -> RentenRahmen:
    return RENTEN_RAHMEN[sz.subjekt]


def renten_einleitung(sz: Szenario) -> str:
    """Einleitung für Sachaufgaben mit Sparen und Entnehmen: Sparziel und Entnahmezweck."""
    return f"{sz.intro_anlage} Daneben plant {sz.pron} jährliche Entnahmen {renten_rahmen(sz).zweck_entnahme}."


def _ziehe(rng: random.Random, bereich: tuple[int, int, int]) -> float:
    lo, hi, step = bereich
    return float(rng.randrange(lo, hi + step, step))


def ziehe_sparen(rng: random.Random, sz: Szenario) -> tuple[float, int]:
    """Jährliche Sparrate und Laufzeit, passend zum Sparziel des Szenarios."""
    return _ziehe(rng, renten_rahmen(sz).spar_rate), sz.anlagedauer(rng)


def ziehe_entnahme(rng: random.Random, sz: Szenario) -> tuple[float, int]:
    """Jährliche Entnahme und Laufzeit, passend zum Entnahmezweck des Szenarios."""
    rahmen = renten_rahmen(sz)
    return _ziehe(rng, rahmen.entnahme_rate), rng.randint(*rahmen.entnahme_jahre)


def ziehe_startkapital(rng: random.Random, sz: Szenario) -> float:
    """Bereits angespartes Kapital vor einem Sparplan: etwa das 2- bis 4-Fache einer Jahresrate."""
    lo, hi, step = renten_rahmen(sz).spar_rate
    schritt = step * 10
    von = max(schritt, -(-2 * lo // schritt) * schritt)
    bis = max(von, (4 * hi // schritt) * schritt)
    return float(rng.randrange(von, bis + schritt, schritt))


def szenario_folge(
    rng: random.Random, count: int, darlehen_jahre: tuple[int, int] | None = None
) -> list[Szenario]:
    """Liefert ``count`` Szenarien; jedes Szenario kommt erst wieder vor, wenn alle genutzt wurden.

    Mit ``darlehen_jahre`` nur Szenarien, deren plausible Darlehenslaufzeit diesen Bereich trifft.
    """
    pool = [sz for sz in SZENARIEN if darlehen_jahre is None or sz.passt_laufzeit(*darlehen_jahre)]
    folge: list[Szenario] = []
    while len(folge) < count:
        block = list(pool)
        rng.shuffle(block)
        folge.extend(block)
    return folge[:count]
