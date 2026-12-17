"""Generator 11 – Bögen und Flugbahnen (quadratisch).

Vier Formen, jeweils mit vorgegebener Lage des Koordinatenursprungs:
- bogen:     nach unten geöffnet, Fußpunkte am Boden (Ursprung Mitte am Boden, linker Fußpunkt oder höchster Punkt)
- flug:      Flugbahn mit Abwurfhöhe und höchstem Punkt (Ursprung am Boden unter dem Abwurf oder unter dem höchsten Punkt)
- seil:      durchhängendes Seil zwischen zwei Masten, nach oben geöffnet (Ursprung am Fuß des linken Masts oder Mitte)
- rinne:     Parabolrinne, nach oben geöffnet (Ursprung im tiefsten Punkt oder in der Mitte des oberen Rands)

Gefragt: Gleichung in Normalform im vorgegebenen Koordinatensystem, dann wechselnde Teilfragen
(Höhe an einer Stelle, Stellen oder Breite zu einer Höhe, Aufprallpunkt, passt etwas hindurch).
Alle Zahlen geprüft: a mit höchstens 2 Nachkommastellen, Antworten gerundet auf 2 Nachkommastellen.
"""

from __future__ import annotations

import math
import random

from aufgaben.core.models import Task
from aufgaben.core.placeholders import mc, numerical_analysis_calc as num
from aufgaben.generators.base import TaskGenerator
from aufgaben.generators.analysis.quadratische_funktionen.shared import (
    fmt,
    ist_glatt,
    nf_antwort,
    zyklus,
)

_JA_NEIN = ["ja", "nein"]


def _z(v: float) -> str:
    """Zahl im Fließtext."""
    return fmt(v, 2)


def _m(v: float) -> str:
    return f"{num(v)}\u00a0m"


# ---------------------------------------------------------------------------
# Kontexte
# ---------------------------------------------------------------------------

_BOGEN = [
    {
        "text": "Eine Brücke überspannt einen Fluss mit einem parabelförmigen Bogen. Die beiden Fußpunkte des Bogens liegen an den Ufern {B} m auseinander, der höchste Punkt liegt {H} m über dem Wasser.",
        "nom": "der Bogen", "akk": "den Bogen", "gen": "des Bogens",
        "auf": "auf Höhe der Wasseroberfläche", "ueber": "über dem Wasser",
        "links": "im linken Fußpunkt des Bogens", "vom_links": "vom linken Fußpunkt",
        "durch": "Ein Ausflugsschiff ist {w} m breit und ragt {h} m aus dem Wasser. Gib an, ob es genau in der Mitte unter dem Bogen hindurchpasst.",
        "B": [20, 40], "H": [6, 8, 10, 12],
    },
    {
        "text": "Das Tor einer Lagerhalle hat die Form eines Parabelbogens. Es ist am Boden {B} m breit und in der Mitte {H} m hoch.",
        "nom": "das Tor", "akk": "das Tor", "gen": "des Tors",
        "auf": "auf dem Boden", "ueber": "über dem Boden",
        "links": "am linken Rand des Tors auf dem Boden", "vom_links": "vom linken Rand des Tors",
        "durch": "Ein Lkw ist {w} m breit und {h} m hoch. Gib an, ob er genau in der Mitte durch das Tor passt.",
        "B": [10, 8], "H": [5, 6, 7, 8],
    },
    {
        "text": "Ein Straßentunnel hat einen parabelförmigen Querschnitt. Am Boden ist er {B} m breit, in der Mitte {H} m hoch.",
        "nom": "der Tunnel", "akk": "den Querschnitt des Tunnels", "gen": "des Tunnels",
        "auf": "auf dem Boden", "ueber": "über dem Boden",
        "links": "am linken Rand des Tunnels auf dem Boden", "vom_links": "vom linken Rand des Tunnels",
        "durch": "Ein Sondertransport ist {w} m breit und {h} m hoch. Gib an, ob er genau in der Mitte durch den Tunnel passt.",
        "B": [10, 20], "H": [6, 7, 8, 9],
    },
    {
        "text": "Ein Folien-Gewächshaus hat einen parabelförmigen Querschnitt. Es ist am Boden {B} m breit und in der Mitte {H} m hoch.",
        "nom": "das Gewächshaus", "akk": "den Querschnitt des Gewächshauses", "gen": "des Gewächshauses",
        "auf": "auf dem Boden", "ueber": "über dem Boden",
        "links": "am linken Rand des Gewächshauses auf dem Boden", "vom_links": "vom linken Rand",
        "durch": "Ein Regal ist {w} m breit und {h} m hoch und soll genau in der Mitte stehen. Gib an, ob es in das Gewächshaus passt.",
        "B": [8, 10], "H": [2, 3, 4],
    },
]

_FLUG = [
    {
        "text": "Ein Basketball wird aus {h0} m Höhe in Richtung Korb geworfen. Seine größte Höhe von {H} m erreicht er in {d} m waagerechter Entfernung vom Abwurfpunkt.",
        "objekt": "der Ball", "unter": "unter dem Abwurfpunkt", "von": "vom Abwurfpunkt",
        "hindernis": "Ein Gegenspieler steht {s} m vom Abwurfpunkt entfernt und erreicht mit ausgestreckten Armen {h} m. Gib an, ob der Ball über seine Hände fliegt.",
        "h0": [2], "H": [4, 4.5, 5], "d": [2, 4, 5],
    },
    {
        "text": "Beim Kugelstoßen verlässt die Kugel die Hand in {h0} m Höhe. Ihre größte Höhe von {H} m erreicht sie {d} m (waagerecht gemessen) vom Abstoßpunkt entfernt.",
        "objekt": "die Kugel", "unter": "unter dem Abstoßpunkt", "von": "vom Abstoßpunkt",
        "hindernis": None,
        "h0": [2], "H": [3, 4, 4.5], "d": [4, 5],
    },
    {
        "text": "Ein Gartenschlauch wird {h0} m über dem Boden gehalten. Der Wasserstrahl erreicht seine größte Höhe von {H} m in {d} m waagerechter Entfernung von der Düse.",
        "objekt": "der Wasserstrahl", "unter": "unter der Düse", "von": "von der Düse",
        "hindernis": "In {s} m Entfernung von der Düse steht eine {h} m hohe Hecke. Gib an, ob der Strahl über die Hecke reicht.",
        "h0": [1], "H": [2, 2.5, 3], "d": [2, 4, 5],
    },
    {
        "text": "Ein Volleyball wird beim Aufschlag in {h0} m Höhe getroffen. Er erreicht seine größte Höhe von {H} m in {d} m waagerechter Entfernung vom Aufschlagpunkt.",
        "objekt": "der Ball", "unter": "unter dem Aufschlagpunkt", "von": "vom Aufschlagpunkt",
        "hindernis": "Das Netz ist {h} m hoch und {s} m vom Aufschlagpunkt entfernt. Gib an, ob der Ball über das Netz fliegt.",
        "h0": [2, 2.5], "H": [4, 4.5, 5], "d": [5, 10],
    },
    {
        "text": "Eine Fontäne tritt {h0} m über der Wasseroberfläche aus einer Düse. Der Strahl erreicht seine größte Höhe von {H} m in {d} m waagerechter Entfernung von der Düse.",
        "objekt": "der Strahl", "unter": "unter der Düse", "von": "von der Düse",
        "hindernis": None,
        "h0": [0.5, 1], "H": [3, 3.5, 4.5], "d": [2, 5],
    },
]

_SEIL = [
    {
        "text": "Eine Fußgänger-Hängebrücke hängt an zwei Tragseilen. Die Seile sind an zwei {P} m hohen Pfeilern befestigt, die {B} m voneinander entfernt stehen. In der Mitte hängt das Seil bis auf {t} m über dem Brückenweg durch.",
        "mast": "Pfeiler", "boden": "Brückenweg", "objekt": "das Seil",
        "B": [40, 20], "P": [10, 12, 14], "t": [2, 2.5],
    },
    {
        "text": "Eine Stromleitung hängt zwischen zwei {P} m hohen Masten, die {B} m auseinander stehen. Ihr tiefster Punkt liegt in der Mitte {t} m über dem Boden.",
        "mast": "Mast", "boden": "Boden", "objekt": "die Leitung",
        "B": [40, 20], "P": [20, 24, 26], "t": [14, 16],
    },
    {
        "text": "Eine Absperrkette hängt zwischen zwei {P} m hohen Pfosten, die {B} m auseinander stehen. In der Mitte hängt sie bis auf {t} m über dem Boden durch.",
        "mast": "Pfosten", "boden": "Boden", "objekt": "die Kette",
        "B": [4], "P": [1, 1.2], "t": [0.6, 0.8],
    },
]

_RINNE = [
    {
        "text": "Eine Parabolrinne eines Solarkraftwerks hat einen parabelförmigen Querschnitt. Am oberen Rand ist sie {D} m breit und {T} m tief.",
        "objekt": "die Rinne",
        "D": [4, 6, 2], "T": [0.9, 1, 1.5, 0.5],
    },
    {
        "text": "Ein Bewässerungsgraben hat einen parabelförmigen Querschnitt. An der Oberkante ist er {D} m breit und {T} m tief.",
        "objekt": "der Graben",
        "D": [2, 4], "T": [0.5, 1],
    },
    {
        "text": "Eine Halfpipe für Skater hat einen parabelförmigen Querschnitt. Oben ist sie {D} m breit, ihr tiefster Punkt liegt {T} m unter den Kanten.",
        "objekt": "die Halfpipe",
        "D": [10, 6, 4], "T": [2.5, 1.8, 2],
    },
]

_TYPEN = ["bogen", "bogen", "flug", "flug", "seil", "rinne", "flug", "bogen", "seil", "flug"]


def _glatt_a(a: float) -> bool:
    return ist_glatt(a, 2) and abs(a) >= 0.01


class BoegenFlugbahnenGenerator(TaskGenerator):
    generator_key = "analysis.quadratische_funktionen.boegen_flugbahnen"

    def generate(self, count: int, seed: int | None = None) -> list[Task]:
        rng = random.Random(seed)
        tasks: list[Task] = []
        kontexte = {
            "bogen": zyklus(rng, list(range(len(_BOGEN))), count),
            "flug": zyklus(rng, list(range(len(_FLUG))), count),
            "seil": zyklus(rng, list(range(len(_SEIL))), count),
            "rinne": zyklus(rng, list(range(len(_RINNE))), count),
        }
        zaehler = {k: 0 for k in kontexte}
        for typ in zyklus(rng, _TYPEN, count):
            idx = kontexte[typ][zaehler[typ]]
            zaehler[typ] += 1
            task = None
            while task is None:
                task = getattr(self, "_" + typ)(rng, idx)
            tasks.append(task)
        return tasks

    # -----------------------------------------------------------------
    def _bogen(self, rng: random.Random, idx: int) -> Task | None:
        k = _BOGEN[idx]
        B, H = rng.choice(k["B"]), rng.choice(k["H"])
        w = B / 2
        a = -H / w ** 2
        if not _glatt_a(a):
            return None
        lage = rng.choice(["mitte", "links", "scheitel"])
        if lage == "mitte":
            ursprung = f"Der Ursprung liegt {k['auf']} genau unter dem höchsten Punkt"
            coef, x_links, y_boden = (a, 0.0, float(H)), -w, 0.0
        elif lage == "links":
            ursprung = f"Der Ursprung liegt {k['links']}"
            coef, x_links, y_boden = (a, -a * B, 0.0), 0.0, 0.0
        else:
            ursprung = "Der Ursprung liegt im höchsten Punkt, die $ x $-Achse verläuft waagerecht"
            coef, x_links, y_boden = (a, 0.0, 0.0), -w, -float(H)
        if not all(ist_glatt(v) for v in coef):
            return None

        def hoehe(s: float) -> float:  # Höhe über dem Boden im Abstand s vom linken Rand
            x = s + x_links
            return coef[0] * x * x + coef[1] * x + coef[2] - y_boden

        einleitung = (
            k["text"].format(B=_z(B), H=_z(H))
            + f" Im Koordinatensystem entspricht eine Einheit einem Meter. {ursprung}."
        )
        fragen = [
            f"Bestimme die Gleichung der Funktion $ f $, die {k['akk']} in diesem Koordinatensystem beschreibt, in Normalform."
        ]
        antworten = [nf_antwort(*coef)]

        schritt = 0.5 if B <= 10 else 1
        s = rng.choice([i * schritt for i in range(1, int(w / schritt))])
        fragen.append(f"Berechne die Höhe {k['gen']} {k['ueber']} in {_z(s)} m Abstand {k['vom_links']}.")
        antworten.append(_m(hoehe(s)))

        h = rng.choice([v for v in (H * 0.25, H * 0.5, H * 0.75) if ist_glatt(v, 2)])
        breite = 2 * w * math.sqrt(1 - h / H)
        fragen.append(f"Bestimme, wie breit {k['nom']} in {_z(h)} m Höhe ist.")
        antworten.append(_m(breite))

        # Durchfahrt: Breite wf, Höhe hf; Höhe des Bogens am Rand des Fahrzeugs
        wf = rng.choice([v for v in (B * 0.3, B * 0.4, B * 0.5) if ist_glatt(v, 1)])
        frei = H * (1 - (wf / 2) ** 2 / w ** 2)
        passt = rng.random() < 0.5
        hf = round(frei - 0.3 if passt else frei + 0.3, 1)
        if hf <= 0.5 or abs(hf - frei) < 0.2:
            return None
        fragen.append(k["durch"].format(w=_z(wf), h=_z(hf)))
        antworten.append(mc(_JA_NEIN, 0 if hf < frei else 1))
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)

    # -----------------------------------------------------------------
    def _flug(self, rng: random.Random, idx: int) -> Task | None:
        k = _FLUG[idx]
        h0, H, d = rng.choice(k["h0"]), rng.choice(k["H"]), rng.choice(k["d"])
        a = (h0 - H) / d ** 2
        if not _glatt_a(a) or H <= h0:
            return None
        lage = rng.choice(["start", "start", "scheitel"])
        if lage == "start":
            ursprung = f"Der Ursprung liegt auf dem Boden senkrecht {k['unter']}"
            x0 = 0.0
            coef = (a, -2 * a * d, a * d * d + H)
        else:
            ursprung = "Der Ursprung liegt auf dem Boden senkrecht unter dem höchsten Punkt der Bahn"
            x0 = -float(d)
            coef = (a, 0.0, float(H))
        if not all(ist_glatt(v) for v in coef):
            return None

        def hoehe(s: float) -> float:  # s = waagerechte Entfernung vom Start
            return a * (s - d) ** 2 + H

        objekt = k["objekt"]
        einleitung = (
            k["text"].format(h0=_z(h0), H=_z(H), d=_z(d))
            + f" Die Bahn verläuft in einer senkrechten Ebene. Im Koordinatensystem entspricht eine Einheit einem Meter, die $ x $-Achse liegt auf dem Boden. {ursprung}."
        )
        fragen = [
            f"Bestimme die Gleichung der Funktion $ f $, die die Bahn in diesem Koordinatensystem beschreibt, in Normalform."
        ]
        antworten = [nf_antwort(*coef)]

        weite = d + math.sqrt(H / -a)
        s = rng.choice([v for v in range(1, int(weite)) if v != d] or [1])
        fragen.append(f"Berechne die Höhe, in der sich {objekt} {_z(s)} m (waagerecht gemessen) {k['von']} entfernt befindet.")
        antworten.append(_m(hoehe(s)))

        fragen.append(f"Bestimme, in welcher waagerechten Entfernung {k['von']} {objekt} auf dem Boden auftrifft.")
        antworten.append(_m(weite))

        if k["hindernis"] and rng.random() < 0.6:
            sh = rng.choice([v for v in range(int(d) + 1, int(weite)) if True] or [int(d) + 1])
            frei = hoehe(sh)
            passt = rng.random() < 0.5
            hh = round(frei - 0.4 if passt else frei + 0.4, 1)
            if hh <= 0.5:
                return None
            fragen.append(k["hindernis"].format(s=_z(sh), h=_z(hh)))
            antworten.append(mc(_JA_NEIN, 0 if hh < frei else 1))
        else:
            hz = rng.choice([v for v in (h0 + (H - h0) * t for t in (0.25, 0.5, 0.75)) if ist_glatt(v, 1)] or [(h0 + H) / 2])
            r = math.sqrt((hz - H) / a)
            fragen.append(
                f"Bestimme die beiden waagerechten Entfernungen {k['von']}, in denen {objekt} {_z(hz)} m hoch ist. "
                "Gib sie in aufsteigender Reihenfolge an."
            )
            antworten.append(f"{_m(d - r)} und {_m(d + r)}")
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)

    # -----------------------------------------------------------------
    def _seil(self, rng: random.Random, idx: int) -> Task | None:
        k = _SEIL[idx]
        B, P, t = rng.choice(k["B"]), rng.choice(k["P"]), rng.choice(k["t"])
        w = B / 2
        a = (P - t) / w ** 2
        if not _glatt_a(a) or P <= t:
            return None
        lage = rng.choice(["links", "mitte"])
        if lage == "links":
            ursprung = f"Der Ursprung liegt auf dem {k['boden']} am Fuß des linken {k['mast']}s"
            coef, x_links = (a, -2 * a * w, a * w * w + t), 0.0
        else:
            ursprung = f"Der Ursprung liegt auf dem {k['boden']} genau unter dem tiefsten Punkt"
            coef, x_links = (a, 0.0, float(t)), -w
        if not all(ist_glatt(v) for v in coef):
            return None

        def hoehe(s: float) -> float:
            x = s + x_links
            return coef[0] * x * x + coef[1] * x + coef[2]

        objekt = k["objekt"]
        einleitung = (
            k["text"].format(B=_z(B), P=_z(P), t=_z(t))
            + f" Im Koordinatensystem entspricht eine Einheit einem Meter. {ursprung}."
        )
        schritt = 0.5 if B < 10 else 2
        stellen = [i * schritt for i in range(1, int(B / schritt)) if abs(i * schritt - w) > 1e-9]
        s = rng.choice(stellen)
        hz = round(t + (P - t) * rng.choice([0.25, 0.5, 0.75]), 2)
        r = w * math.sqrt((hz - t) / (P - t))
        fragen = [
            f"Bestimme die Gleichung der Funktion $ f $, die den Verlauf {self._gen(objekt)} in diesem Koordinatensystem beschreibt, in Normalform.",
            f"Berechne, wie hoch {objekt} {_z(s)} m vom linken {k['mast']} entfernt über dem {k['boden']} hängt.",
            (
                f"Bestimme die beiden Abstände vom linken {k['mast']}, in denen {objekt} {_z(hz)} m über dem {k['boden']} hängt. "
                "Gib sie in aufsteigender Reihenfolge an."
            ),
        ]
        antworten = [nf_antwort(*coef), _m(hoehe(s)), f"{_m(w - r)} und {_m(w + r)}"]
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)

    @staticmethod
    def _gen(objekt: str) -> str:
        """Genitiv: „das Seil“ → „des Seils“."""
        return {"das Seil": "des Seils", "die Leitung": "der Leitung", "die Kette": "der Kette"}[objekt]

    # -----------------------------------------------------------------
    def _rinne(self, rng: random.Random, idx: int) -> Task | None:
        k = _RINNE[idx]
        D, T = rng.choice(k["D"]), rng.choice(k["T"])
        w = D / 2
        a = T / w ** 2
        if not _glatt_a(a):
            return None
        lage = rng.choice(["scheitel", "rand"])
        if lage == "scheitel":
            ursprung = "Der Ursprung liegt im tiefsten Punkt, die $ x $-Achse verläuft waagerecht"
            coef, y_tief = (a, 0.0, 0.0), 0.0
        else:
            ursprung = "Der Ursprung liegt in der Mitte der Verbindungslinie der beiden oberen Kanten"
            coef, y_tief = (a, 0.0, -float(T)), -float(T)
        if not all(ist_glatt(v) for v in coef):
            return None
        objekt = k["objekt"]
        einleitung = (
            k["text"].format(D=_z(D), T=_z(T))
            + f" Im Koordinatensystem entspricht eine Einheit einem Meter. {ursprung}."
        )
        r = rng.choice([v for v in (w * 0.25, w * 0.5, w * 0.75) if ist_glatt(v, 2)])
        tiefe = T - a * r * r
        hz = rng.choice([v for v in (T * 0.25, T * 0.5, T * 0.75) if ist_glatt(v, 2)])
        breite = 2 * math.sqrt(hz / a)
        fragen = [
            f"Bestimme die Gleichung der Funktion $ f $, die den Querschnitt in diesem Koordinatensystem beschreibt, in Normalform.",
            f"Berechne, wie tief {objekt} {_z(r)} m von der Mitte entfernt unter der oberen Kante liegt.",
            f"Bestimme die Breite des Querschnitts {_z(hz)} m über dem tiefsten Punkt.",
        ]
        antworten = [nf_antwort(*coef), _m(tiefe), _m(breite)]
        _ = y_tief
        return Task(einleitung=einleitung, fragen=fragen, antworten=antworten)
