"""Generator 12 – Optimierung mit quadratischen Funktionen.

Größter oder kleinster Wert über den Scheitelpunkt, Max und Min etwa gleich häufig.
Allgemein verständliche Kontexte, keine betriebswirtschaftlichen Fachbegriffe.

Zielfunktion aufstellen:
- zaun:      Rechteck an einer Wand mit fester Zaunlänge (max)
- eintritt:  Eintrittspreis und Besucherzahl, Einnahmen (max)
- quadrat:   Quadrat in einem Quadrat, Eckpunkte wandern (min)
- draht:     Draht in zwei Stücke, zwei Quadrate, Gesamtfläche (min)
Zielfunktion gegeben (mit Frage, ob größter oder kleinster Wert):
- gegeben:   Flughöhe, Besucherzahl (max); Verbrauch, Temperatur, Wasserstand (min)
"""

from __future__ import annotations

import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_analysis_calc as num
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    display_eq,
    fmt,
    ist_glatt,
    nf_antwort,
    nf_latex,
    spf_to_nf,
    zyklus,
)

_GROESSTER = ["größten Wert", "kleinsten Wert"]


def _z(v: float) -> str:
    return fmt(v, 2)


def _einheit(feld: str, einheit: str) -> str:
    return f"{feld}\u00a0{einheit}" if einheit else feld


# ---------------------------------------------------------------------------
# Zielfunktion gegeben
# ---------------------------------------------------------------------------

_GEGEBEN = [
    {
        "max": True,
        "text": "Ein Feuerwerkskörper wird senkrecht nach oben geschossen. Seine Höhe über dem Boden wird näherungsweise beschrieben durch",
        "fn": "h", "var": "t", "bed": "mit der Zeit $ t $ in Sekunden nach dem Start und der Höhe $ h(t) $ in Metern.",
        "a": [-5], "d": [2, 2.5, 3, 4], "e": [21, 32, 46, 82], "c_min": 0.5,
        "frage_stelle": "Bestimme den Zeitpunkt, zu dem die Höhe diesen Wert annimmt.",
        "frage_wert": "Bestimme die Höhe zu diesem Zeitpunkt.",
        "e_stelle": "s", "e_wert": "m",
    },
    {
        "max": True,
        "text": "Die Anzahl der Gäste in einem Freibad an einem Sommertag wird näherungsweise beschrieben durch",
        "fn": "G", "var": "t", "bed": "mit der Uhrzeit $ t $ in Stunden ($ 8 \\le t \\le 20 $, z.\u00a0B. $ t=9{,}5 $ für 9:30\u00a0Uhr) und der Anzahl der Gäste $ G(t) $.",
        "a": [-20, -25, -30, -40], "d": [14, 14.5], "e": [900, 1200, 1500, 1800], "c_min": None,
        # morgens und abends höchstens 40 % der größten Gästezahl
        "plausibel": lambda f, e: 50 <= f(8) <= 0.4 * e and 50 <= f(20) <= 0.4 * e,
        "frage_stelle": "Bestimme die Uhrzeit, zu der die Anzahl der Gäste diesen Wert annimmt.",
        "frage_wert": "Bestimme die Anzahl der Gäste zu dieser Uhrzeit.",
        "e_stelle": "Uhr", "e_wert": "",
    },
    {
        "max": True,
        "text": "Eine Wasserrakete startet vom Boden. Ihre Flugbahn wird näherungsweise beschrieben durch",
        "fn": "h", "var": "x", "bed": "mit der waagerechten Entfernung $ x $ vom Startpunkt in Metern und der Höhe $ h(x) $ in Metern.",
        "a": [-0.05, -0.1, -0.2, -0.04, -0.08], "d": [10, 15, 20], "e": [8, 10, 16, 20], "c_min": None,
        "frage_stelle": "Bestimme die waagerechte Entfernung vom Startpunkt, in der die Höhe diesen Wert annimmt.",
        "frage_wert": "Bestimme die Flughöhe an dieser Stelle.",
        "e_stelle": "m", "e_wert": "m",
    },
    {
        "max": False,
        "text": "Der Kraftstoffverbrauch eines Autos bei konstanter Geschwindigkeit wird näherungsweise beschrieben durch",
        "fn": "V", "var": "v", "bed": "mit der Geschwindigkeit $ v $ in km/h ($ 40 \\le v \\le 130 $) und dem Verbrauch $ V(v) $ in Litern je 100 km.",
        "a": [0.002, 0.001, 0.0025], "d": [60, 70, 80], "e": [4.5, 5, 5.5, 6], "c_min": None,
        "plausibel": lambda f, e: f(130) <= 12,
        "frage_stelle": "Bestimme die Geschwindigkeit, bei der der Verbrauch diesen Wert annimmt.",
        "frage_wert": "Bestimme den Verbrauch bei dieser Geschwindigkeit.",
        "e_stelle": "km/h", "e_wert": "l je 100 km",
    },
    {
        "max": False,
        "text": "Die Temperatur an einem Wintermorgen wird näherungsweise beschrieben durch",
        "fn": "T", "var": "t", "bed": "mit der Zeit $ t $ in Stunden nach Mitternacht ($ 0 \\le t \\le 10 $) und der Temperatur $ T(t) $ in °C.",
        "a": [0.5, 0.25, 0.4, 0.2], "d": [4, 5, 6], "e": [-6, -4, -3, -2], "c_min": None,
        "plausibel": lambda f, e: max(f(0), f(10)) <= e + 10,
        "frage_stelle": "Bestimme den Zeitpunkt, zu dem die Temperatur diesen Wert annimmt.",
        "frage_wert": "Bestimme die Temperatur zu diesem Zeitpunkt.",
        "e_stelle": "h", "e_wert": "°C",
    },
    {
        "max": False,
        "text": "Der Wasserstand eines Stausees über ein Jahr wird näherungsweise beschrieben durch",
        "fn": "W", "var": "t", "bed": "mit der Zeit $ t $ in Monaten seit Jahresbeginn ($ 0 \\le t \\le 12 $) und dem Wasserstand $ W(t) $ in Metern.",
        "a": [0.2, 0.25, 0.1, 0.4], "d": [7, 7.5, 8, 8.5], "e": [14, 16, 18, 20], "c_min": None,
        "plausibel": lambda f, e: f(0) <= e + 13,
        "frage_stelle": "Bestimme den Zeitpunkt, zu dem der Wasserstand diesen Wert annimmt.",
        "frage_wert": "Bestimme den Wasserstand zu diesem Zeitpunkt.",
        "e_stelle": "Monate", "e_wert": "m",
    },
]

_EINTRITT = [
    ("Ein Kino", "Kinokarte", "Besucherinnen und Besucher", "je Vorstellung", "Einnahmen je Vorstellung"),
    ("Ein Freibad", "Tageskarte", "Gäste", "am Tag", "Tageseinnahmen"),
    ("Eine Kletterhalle", "Tageskarte", "Gäste", "am Tag", "Tageseinnahmen"),
    ("Ein Schultheater", "Eintrittskarte", "Zuschauerinnen und Zuschauer", "je Aufführung", "Einnahmen je Aufführung"),
]

_ZAUN = [
    ("An einer Hauswand soll ein rechteckiges Gemüsebeet angelegt werden. Die Hauswand bildet eine Seite, für die anderen drei Seiten stehen {L} m Zaun zur Verfügung.", "das Beet", "Wand", [16, 20, 24, 30]),
    ("Für Hühner soll an einer Scheunenwand ein rechteckiges Gehege entstehen. Die Wand bildet eine Seite, für die übrigen drei Seiten gibt es {L} m Zaun.", "das Gehege", "Wand", [16, 20, 24, 30, 36, 40]),
    ("Am Ufer eines geraden Kanals soll eine rechteckige Liegewiese abgesperrt werden. Das Ufer bildet eine Seite, für die übrigen drei Seiten stehen {L} m Absperrband zur Verfügung.", "die Liegewiese", "Ufer", [40, 50, 60, 80]),
]

_ZUR = {"Wand": "zur Wand", "Ufer": "zum Ufer"}


class OptimierungQuadGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.optimierung_quad"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        max_gegeben = zyklus(rng, [i for i, g in enumerate(_GEGEBEN) if g["max"]], count)
        min_gegeben = zyklus(rng, [i for i, g in enumerate(_GEGEBEN) if not g["max"]], count)
        zaehler = {"max": 0, "min": 0}
        # 10 Typen je Durchlauf: 5 max, 5 min
        typen = zyklus(rng, ["zaun", "eintritt", "gegeben_max", "gegeben_max", "eintritt",
                             "quadrat", "draht", "gegeben_min", "gegeben_min", "quadrat"], count)
        used: set = set()
        for typ in typen:
            while True:
                if typ.startswith("gegeben"):
                    art = typ.split("_")[1]
                    pool = max_gegeben if art == "max" else min_gegeben
                    task, key = self._gegeben(rng, _GEGEBEN[pool[zaehler[art]]])
                else:
                    task, key = getattr(self, "_" + typ)(rng)
                if task is not None and key not in used:
                    used.add(key)
                    if typ.startswith("gegeben"):
                        zaehler[typ.split("_")[1]] += 1
                    tasks.append(task)
                    break
        return tasks

    # -----------------------------------------------------------------
    def _gegeben(self, rng: random.Random, g: dict):
        a, d, e = rng.choice(g["a"]), rng.choice(g["d"]), rng.choice(g["e"])
        _, b, c = spf_to_nf(a, d, e)
        if not (ist_glatt(b, 4) and ist_glatt(c, 4)):
            return None, None
        if g["c_min"] is not None and c < g["c_min"]:
            return None, None
        if "plausibel" in g and not g["plausibel"](lambda t: a * (t - d) ** 2 + e, e):
            return None, None
        if g["fn"] == "h" and g["var"] == "x" and abs(c) > 1e-9:
            return None, None
        eq = nf_latex(a, b, c, name=g["fn"], var=g["var"])
        stelle = num(d)
        if g["e_stelle"] == "Uhr":
            stelle_ant = f"{stelle}\u00a0Uhr"
        else:
            stelle_ant = _einheit(stelle, g["e_stelle"])
        return Task(
            einleitung=f"{g['text']}{display_eq(eq)}{g['bed']}",
            fragen=[
                f"Gib an, ob $ {g['fn']} $ am Scheitelpunkt den größten oder den kleinsten Wert annimmt.",
                g["frage_stelle"],
                g["frage_wert"],
            ],
            antworten=[
                mc(_GROESSTER, 0 if g["max"] else 1),
                stelle_ant,
                _einheit(num(e), g["e_wert"]),
            ],
        ), ("g", g["fn"], g["var"], a, d, e)

    # -----------------------------------------------------------------
    def _zaun(self, rng: random.Random):
        text, objekt, rand, laengen = rng.choice(_ZAUN)
        L = rng.choice(laengen)
        # x = Länge der beiden Seiten senkrecht zur Wand, A(x) = x(L - 2x)
        x_opt = L / 4
        return Task(
            einleitung=(
                text.format(L=_z(L))
                + f" Die beiden Seiten, die senkrecht {_ZUR[rand]} stehen, sind jeweils $ x $ Meter lang."
            ),
            fragen=[
                f"Stelle eine Funktion $ A $ auf, die den Flächeninhalt in Quadratmetern in Abhängigkeit von $ x $ angibt. Gib sie in Normalform an.",
                "Bestimme die Länge $ x $, für die der Flächeninhalt am größten ist.",
                f"Bestimme die Länge der Seite, die parallel {_ZUR[rand]} verläuft.",
                "Bestimme den größten Flächeninhalt.",
            ],
            antworten=[
                nf_antwort(-2, L, 0, name="A"),
                _einheit(num(x_opt), "m"),
                _einheit(num(L - 2 * x_opt), "m"),
                _einheit(num(x_opt * (L - 2 * x_opt)), "m²"),
            ],
        ), ("zaun", L, objekt)

    # -----------------------------------------------------------------
    def _eintritt(self, rng: random.Random):
        ort, karte, personen, zeit, einnahmen = rng.choice(_EINTRITT)
        p0 = rng.choice([6, 8, 10, 12, 15])
        n0 = rng.choice([150, 200, 240, 300, 400, 500])
        k = rng.choice([10, 12, 15, 20, 25, 30, 40, 50])
        # B(p) = n0 - k(p - p0); E(p) = p·B(p) = -k p² + (n0 + k p0) p
        b = n0 + k * p0
        p_opt = b / (2 * k)
        # Preis auf 50 ct genau, höchstens 40 % Änderung, ganze Personenzahl
        if not ist_glatt(2 * p_opt, 0) or not 0.5 <= abs(p_opt - p0) <= 0.4 * p0:
            return None, None
        personen_opt = n0 - k * (p_opt - p0)
        if not ist_glatt(personen_opt, 0):
            return None, None
        e_max = p_opt * personen_opt
        richtung = "teurer" if p_opt > p0 else "billiger"
        return Task(
            einleitung=(
                f"{ort} verkauft eine {karte} zurzeit für {_z(p0)} € und hat damit {_z(n0)} {personen} {zeit}. "
                f"Eine Umfrage zeigt: Jeder Euro, um den die {karte} teurer wird, kostet {_z(k)} {personen}; "
                f"jeder Euro, um den sie billiger wird, bringt ebenso viele dazu."
            ),
            fragen=[
                f"Stelle eine Funktion $ E $ auf, die die {einnahmen} in Euro in Abhängigkeit vom Preis $ p $ der {karte} in Euro angibt. Gib sie in Normalform an.",
                f"Bestimme den Preis der {karte}, bei dem die {einnahmen} am größten sind.",
                f"Bestimme die größten {einnahmen}.",
                f"Gib an, ob die {karte} dafür teurer oder billiger werden muss.",
            ],
            antworten=[
                nf_antwort(-k, b, 0, name="E", var="p"),
                _einheit(num(p_opt), "€"),
                _einheit(num(e_max), "€"),
                mc(["teurer", "billiger"], 0 if richtung == "teurer" else 1),
            ],
        ), ("eintritt", p0, n0, k)

    # -----------------------------------------------------------------
    def _quadrat(self, rng: random.Random):
        s = rng.choice([4, 6, 8, 10, 12, 20])
        # A(x) = x² + (s-x)² = 2x² - 2sx + s²
        return Task(
            einleitung=(
                f"Ein Quadrat $ ABCD $ hat die Seitenlänge {_z(s)} cm. Auf jeder Seite wird ein Punkt so gewählt, "
                f"dass er von der vorherigen Ecke (im Umlauf $ A \\to B \\to C \\to D $) jeweils $ x $ cm entfernt ist. "
                f"Die vier Punkte bilden ein kleineres, gedrehtes Quadrat. Nach dem Satz des Pythagoras hat es den Flächeninhalt "
                f"$ A(x) = x^2 + ({fmt(s)}-x)^2 $ (in cm²)."
            ),
            fragen=[
                "Gib $ A(x) $ in Normalform an.",
                "Bestimme $ x $ so, dass das innere Quadrat den kleinsten Flächeninhalt hat.",
                "Bestimme den kleinsten Flächeninhalt.",
                "Gib an, welchen Anteil der Fläche des großen Quadrats das innere Quadrat dann einnimmt.",
            ],
            antworten=[
                nf_antwort(2, -2 * s, s * s, name="A"),
                _einheit(num(s / 2), "cm"),
                _einheit(num(s * s / 2), "cm²"),
                mc(["ein Viertel", "die Hälfte", "drei Viertel"], 1),
            ],
        ), ("quadrat", s)

    # -----------------------------------------------------------------
    def _draht(self, rng: random.Random):
        L = rng.choice([16, 20, 24, 32, 40, 48, 60, 80])
        # Stück x und L-x, je zu einem Quadrat: A(x) = (x/4)² + ((L-x)/4)²
        x_opt = L / 2
        a_min = 2 * (x_opt / 4) ** 2
        return Task(
            einleitung=(
                f"Ein Draht von {_z(L)} cm Länge wird in zwei Stücke geschnitten. Aus jedem Stück wird ein Quadrat gebogen. "
                f"Das erste Stück ist $ x $ cm lang. Die beiden Quadrate haben zusammen den Flächeninhalt (in cm²) "
                f"$$ A(x) = \\left(\\frac{{x}}{{4}}\\right)^2 + \\left(\\frac{{{fmt(L)}-x}}{{4}}\\right)^2 $$"
            ),
            fragen=[
                "Bestimme die Länge des ersten Stücks, für die der gesamte Flächeninhalt am kleinsten ist.",
                "Bestimme den kleinsten gesamten Flächeninhalt.",
                "Bestimme die Seitenlänge des ersten Quadrats in diesem Fall.",
            ],
            antworten=[
                _einheit(num(x_opt), "cm"),
                _einheit(num(a_min), "cm²"),
                _einheit(num(x_opt / 4), "cm"),
            ],
        ), ("draht", L)
