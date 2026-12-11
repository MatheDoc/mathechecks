"""Check 04 – Gesetz der großen Zahlen.

Kernidee: Bei wenigen Versuchen schwankt die relative Häufigkeit stark, bei vielen stabilisiert sie sich in der
Nähe der Wahrscheinlichkeit. Deshalb ist die lange Reihe der verlässlichere Schätzwert; Vorhersagen sind ungefähr.
Beispiel: Legostein wie im Musterbeispiel (13 von 40, 594 von 1500; 500 · 0,396 = 198). Die Verläufe der beiden
Reihen sind simuliert (fester Zufallsstart), enden aber genau bei diesen Werten. Die Wurfanzahl ist logarithmisch
aufgetragen, damit die Schwankung am Anfang sichtbar wird. Alle Teilaufgaben des Trainings kommen vor.
"""
import math

import numpy as np
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, VGroup, VMobject, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, wortlaut
from mcvideo.theme import ACHSE, BLAU, HERVOR, ROSE, TEXT_LEISE

G_FORMEL = 60
G_TEXT = 40
START = 10  # erster gezeichneter Wurf


def verlauf(n: int, treffer: int, start: int) -> np.ndarray:
    """Relative Häufigkeiten h_1 … h_n einer Reihe mit genau so vielen Treffern."""
    wuerfe = np.zeros(n, dtype=int)
    wuerfe[:treffer] = 1
    np.random.default_rng(start).shuffle(wuerfe)
    return np.cumsum(wuerfe) / np.arange(1, n + 1)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne()
        achsen = self.achsen(x=(1, 3.3, 1), y=(0, 0.8, 0.2), x_zahlen=(), y_zahlen=(), namen=("n", "h_n"))
        for exponent in (1, 2, 3):
            achsen.add(text(str(10 ** exponent), groesse=24, farbe=ACHSE).next_to(achsen.c2p(exponent, 0), DOWN,
                                                                                    buff=0.1))
        for wert in (0.2, 0.4, 0.6):
            achsen.add(formel(f"0{{,}}{int(wert * 10)}", groesse=30, farbe=ACHSE).next_to(achsen.c2p(1, wert),
                                                                                          LEFT, buff=0.15))
        self.achsen_ = achsen
        kurz = self.kurve(verlauf(40, 13, 0), ROSE)
        lang = self.kurve(verlauf(1500, 594, 102), BLAU)
        self.add(karte)

        self.einstieg(
            "Wie gut schätzt du", "Wahrscheinlichkeiten", "durch Versuche?",
            bild=[Create(achsen)],
        )

        # ---------- Zwei Versuchsreihen ----------
        reihen = legende(
            (text("Reihe 1", groesse=G_TEXT, farbe=ROSE, gewicht=BOLD), text("13-mal bei 40 Würfen", groesse=G_TEXT)),
            (text("Reihe 2", groesse=G_TEXT, farbe=BLAU, gewicht=BOLD),
             text("594-mal bei 1500 Würfen", groesse=G_TEXT)),
            abstand=0.5,
        )
        block = self.tafel(text("Legostein: Noppen oben?", groesse=46, gewicht=BOLD), reihen, abstand=0.7)
        with self.sprich(
            "Ein Legostein wird immer wieder geworfen. Wie oft landet er mit den Noppen nach oben? "
            "Reihe 1: 13-mal bei 40 Würfen. Reihe 2: 594-mal bei 1500 Würfen."
        ):
            self.play(auftritt(block[0]), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(reihen[0]), Create(kurz), run_time=1.2)
            self.warte_bis(0.75)
            self.play(auftritt(reihen[1]), Create(lang), run_time=2.0)
        self.wait(0.4)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Relative Häufigkeiten ----------
        h40 = formel(r"h_{40}=\frac{13}{40}=", "0{,}325", groesse=G_FORMEL)
        h1500 = formel(r"h_{1500}=\frac{594}{1500}=", "0{,}396", groesse=G_FORMEL)
        h40[1].set_color(ROSE)
        h1500[1].set_color(BLAU)
        punkt40 = Dot(achsen.c2p(math.log10(40), 0.325), radius=0.09, color=ROSE)
        punkt1500 = Dot(achsen.c2p(math.log10(1500), 0.396), radius=0.09, color=BLAU)
        block = self.tafel(text("relative Häufigkeit", groesse=G_TEXT, gewicht=BOLD, farbe=TEXT_LEISE), h40, h1500,
                           abstand=0.5)
        with self.sprich(
            "Die relative Häufigkeit ist Treffer durch Würfe: In Reihe 1 sind das 0,325, in Reihe 2 0,396."
        ):
            self.play(auftritt(block[0]), run_time=0.4)
            self.warte_bis(0.4)
            self.play(Write(h40), FadeIn(punkt40, scale=0.4), run_time=0.9)
            self.warte_bis(0.7)
            self.play(Write(h1500), FadeIn(punkt1500, scale=0.4), run_time=0.9)
        self.wait(0.4)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Verlässlicher Schätzwert ----------
        schaetzung = formel(r"P(\text{Noppen oben})\approx", "0{,}396", groesse=G_FORMEL)
        schaetzung[1].set_color(BLAU)
        block = self.tafel(
            text("verlässlicher: Reihe 2", groesse=46, gewicht=BOLD),
            text("viele Würfe, wenig Schwankung", groesse=G_TEXT, farbe=TEXT_LEISE),
            schaetzung,
            abstand=0.5,
        )
        with self.sprich(
            "Am Anfang schwanken beide Reihen stark, mit vielen Würfen pendelt sich die relative Häufigkeit ein: "
            "das Gesetz der großen Zahlen. Reihe 2 ist also verlässlicher."
        ):
            self.warte_bis(0.45)
            self.play(auftritt(block[0]), auftritt(block[1]), kurz.animate.set_stroke(opacity=0.35),
                      punkt40.animate.set_opacity(0.35), run_time=0.6)
            self.warte_bis(0.8)
            self.play(Write(schaetzung), run_time=0.8)
        self.wait(0.5)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Vorhersage ----------
        vorhersage = formel(r"500\cdot 0{,}396=", "198", groesse=G_FORMEL)
        vorhersage[1].set_color(HERVOR)
        block = self.tafel(
            text("500 weitere Würfe", groesse=46, gewicht=BOLD),
            vorhersage,
            text("ungefähr, nicht genau", groesse=G_TEXT, farbe=TEXT_LEISE),
            abstand=0.5,
        )
        with self.sprich(
            "Bei 500 weiteren Würfen rechnest du mit ungefähr 500 mal 0,396, also 198-mal Noppen oben. "
            "Die tatsächliche Anzahl weicht etwas davon ab."
        ):
            self.play(auftritt(block[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(vorhersage), run_time=1.0)
            self.warte_bis(0.7)
            self.play(auftritt(block[2]), run_time=0.5)
        self.wait(0.5)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Kein Gedächtnis ----------
        aussage = wortlaut("Nach 5-mal ‚nicht oben‘ ist", "‚oben‘ jetzt wahrscheinlicher.", groesse=36)
        block = self.tafel(
            aussage,
            text("Falsch: Der Stein hat kein Gedächtnis.", groesse=G_TEXT, gewicht=BOLD,
                 farben={"Falsch:": HERVOR}),
            abstand=0.6,
        )
        with self.sprich(
            "Und nach 5-mal nicht oben ist oben nicht wahrscheinlicher. "
            "Der Stein hat kein Gedächtnis, die Wahrscheinlichkeit bleibt bei jedem Wurf gleich."
        ):
            self.play(auftritt(aussage), run_time=0.6)
            self.warte_bis(0.4)
            self.play(auftritt(block[1]), run_time=0.5)
        self.wait(0.5)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def inhalt(wort: str) -> VGroup:
            return text(wort, groesse=G_TEXT, farbe=TEXT_LEISE)

        punkte = aufzaehlung(
            (text("wenige Versuche", groesse=G_TEXT, gewicht=BOLD), inhalt("schwankt stark")),
            (text("viele Versuche", groesse=G_TEXT, gewicht=BOLD), inhalt("stabilisiert sich")),
            (text("Vorhersage", groesse=G_TEXT, gewicht=BOLD), inhalt("nur ungefähr")),
            (text("nach Misserfolgen", groesse=G_TEXT, gewicht=BOLD), inhalt("Wahrscheinlichkeit gleich")),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Wenige Versuche schwanken stark, viele stabilisieren sich. "
            "Vorhersagen sind ungefähr, und Misserfolge ändern nichts."
        ):
            for zeile, beginn in zip(punkte, (0.1, 0.35, 0.6, 0.8)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
        self.wait(1.5)

    def kurve(self, h: np.ndarray, farbe: str) -> VMobject:
        """Verlauf von h_n ab Wurf START über log10(n)."""
        punkte = [self.achsen_.c2p(math.log10(n), h[n - 1]) for n in range(START, len(h) + 1)]
        return VMobject(stroke_color=farbe, stroke_width=4).set_points_as_corners(punkte)
