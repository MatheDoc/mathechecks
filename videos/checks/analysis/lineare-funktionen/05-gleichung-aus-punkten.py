"""Check 05 – Gleichung aus zwei Punkten.

Kernidee: m aus den Differenzen der Koordinaten (Steigungsdreieck), dann b durch Einsetzen eines Punktes.
Beispiel: P1(1 | 4) und P2(4 | -2), unverändert aus dem Musterbeispiel des Checks.
"""
from manim import DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, Write

from mcvideo import (
    MCSzene,
    auftritt,
    bruch,
    formel,
    kurzfassung,
    reihe,
    schritt,
    steigungsdreieck,
    text,
    untereinander,
    welle,
    zeichnen,
)
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS


def f(x: float) -> float:
    return -2 * x + 6


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1, 5, 1), y=(-4, 7, 1), x_zahlen=(1, 2, 3, 4), y_zahlen=(-2, 2, 4, 6), gitter=True)
        self.add(self.buehne(), achsen)
        ort1, ort2 = achsen.c2p(1, 4), achsen.c2p(4, -2)
        p1, p2 = Dot(ort1, color=GRAPH, radius=0.12), Dot(ort2, color=GRAPH, radius=0.12)
        name1 = formel(r"P_1", groesse=36).next_to(p1, LEFT, buff=0.15)
        name2 = formel(r"P_2", groesse=36).next_to(p2, LEFT, buff=0.15)
        kopf = self.kopf(r"P_1(", "1", r"\mid", "4", r"),\quad P_2(4\mid -2)")

        self.einstieg(
            "Wie bestimmst du die Gleichung", "aus zwei Punkten?",
            bild=[LaggedStart(GrowFromCenter(p1), GrowFromCenter(p2), lag_ratio=0.4), FadeIn(name1), FadeIn(name2)],
            kopf=kopf,
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Steigung")
        dreieck = steigungsdreieck(achsen, 1, 4, 4, -2, dx="3", dy="-6", groesse=40)
        allgemein = reihe(formel("m="), bruch(formel("y_2-y_1", farbe=ROSE), formel("x_2-x_1", farbe=BLAU)))
        einsetzen = reihe(
            formel("="), bruch(formel("-2-4", farbe=ROSE), formel("4-1", farbe=BLAU)),
            formel("="), bruch(formel("-6", farbe=ROSE), formel("3", farbe=BLAU)),
            formel("="), formel("-2", farbe=HERVOR),
        )
        zeile = reihe(allgemein, einsetzen)
        block1 = self.tafel(kopf1, zeile, abstand=0.6)

        with self.sprich("Schritt 1: die Steigung. Die beiden Punkte sind die Ecken eines Steigungsdreiecks."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Create(dreieck[0]), FadeIn(dreieck[2]), run_time=0.7)
            self.play(Create(dreieck[1]), FadeIn(dreieck[3]), run_time=0.7)
        with self.sprich(
            "Oben die Differenz der y-Werte, unten die der x-Werte, beide in derselben Reihenfolge: "
            "minus 2 minus 4 durch 4 minus 1."
        ):
            self.play(Write(allgemein), run_time=1.2)
            self.warte_bis(0.55)
            self.play(FadeIn(einsetzen[:2]), run_time=0.8)
        with self.sprich("Das ist minus 6 durch 3, also m gleich minus 2."):
            self.play(FadeIn(einsetzen[2:4]), run_time=0.6)
            self.warte_bis(0.55)
            self.play(FadeIn(einsetzen[4:], shift=0.2 * RIGHT), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(dreieck), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "y-Achsenabschnitt")
        ansatz = formel(r"y=mx+b")
        z1 = formel("4", "=", r"-2\cdot", "1", "+b")
        z2 = formel("4", "=", r"-2+b")
        z3 = formel("b", "=", "6")
        for teil in (z1[0], z1[3]):
            teil.set_color(HERVOR)
        z3[2].set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        block2 = self.tafel(kopf2, ansatz, rechnung, abstand=0.45)

        with self.sprich(
            "Schritt 2: der y-Achsenabschnitt. Jeder Punkt der Geraden erfüllt y gleich m x plus b. "
            "Wir setzen P eins ein: 4 gleich minus 2 mal 1 plus b."
        ):
            self.play(auftritt(kopf2), FadeIn(ansatz), run_time=0.5)
            self.warte_bis(0.45)
            self.play(welle(ort1, HERVOR), kopf[1].animate.set_color(HERVOR), kopf[3].animate.set_color(HERVOR),
                      run_time=0.6)
            self.play(Write(z1), run_time=1.2)
        with self.sprich("Also 4 gleich minus 2 plus b, und damit b gleich 6."):
            self.play(Write(z2), run_time=0.9)
            self.warte_bis(0.55)
            self.play(Write(z3), run_time=0.8)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Funktionsgleichung")
        gleichung = formel(r"f(x)=-2x+6", groesse=S_GROSS, farbe=HERVOR)
        block3 = self.tafel(kopf3, gleichung, abstand=0.6)
        graph = achsen.plot(f, x_range=[-0.5, 5], color=HERVOR, stroke_width=5)

        with self.sprich("Schritt 3: f von x gleich minus 2 x plus 6. Die Gerade geht durch beide Punkte."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.play(Write(gleichung), run_time=1)
            self.warte_bis(0.6)
            self.play(*zeichnen(graph), run_time=1.2)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("m="), bruch(formel("y_2-y_1", farbe=ROSE), formel("x_2-x_1", farbe=BLAU))),
            reihe(text("Punkt einsetzen, nach"), formel("b"), text("auflösen"), grundlinie=True),
            reihe(formel(r"f(x)=mx+b"), text("aufstellen")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Steigung aus den Differenzen, dann einen Punkt einsetzen und nach b auflösen. "
            "Fertig ist die Gleichung."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.35, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
