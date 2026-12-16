"""Check 13 – Globale Extrema.

Kernidee: Kandidaten sind die lokalen Extremstellen im Inneren und die Ränder; verglichen werden die Funktionswerte.
Beispiel: f(x) = -x^2 + 2x + 3 auf D = [-2; ∞), unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, SEMIBOLD, UP, Arrow, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, schritt, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_KLEIN, TEXT_LEISE


def f(x: float) -> float:
    return -x**2 + 2 * x + 3


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 5, 1), y=(-6.5, 5, 1), x_zahlen=(-2, 1, 2, 4), y_zahlen=(-4, -2, 4))
        graph = achsen.plot(f, x_range=[-2, 4], color=GRAPH, stroke_width=6)
        ort_r, ort_h = achsen.c2p(-2, -5), achsen.c2p(1, 4)
        rand = Dot(ort_r, color=GRAPH, radius=0.12)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie bestimmst du", "globale Extrema?",
            bild=[*zeichnen(graph), FadeIn(rand)],
            kopf=self.kopf(r"f(x)=-x^2+2x+3,\quad D=[-2;\infty)"),
        )

        # ---------- Idee ----------
        idee = self.tafel(
            text("Global:", farbe=TEXT_LEISE),
            text("größter oder kleinster Wert", groesse=44, gewicht=BOLD),
            text("im ganzen Definitionsbereich", farbe=TEXT_LEISE),
            text("lokale Extremstelle oder Rand", farben={"Rand": HERVOR, "Extremstelle": HERVOR}),
            abstand=0.35,
        )
        punkt_h = Dot(ort_h, color=HERVOR, radius=0.12)
        with self.sprich(
            "Global heißt: der größte oder kleinste Funktionswert im ganzen Definitionsbereich. "
            "Er kann an einer lokalen Extremstelle liegen oder am Rand."
        ):
            self.play(auftritt(idee[:3]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(idee[3]), GrowFromCenter(punkt_h), welle(ort_h, HERVOR), run_time=0.6)
            self.warte_bis(0.85)
            self.play(rand.animate.set_color(HERVOR), welle(ort_r, HERVOR), run_time=0.6)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Kandidaten sammeln")
        ableitung = formel(r"f'(x)=-2x+2=0")
        innen = reihe(text("im Inneren:", farbe=TEXT_LEISE), formel("x=1", farbe=HERVOR))
        aussen = reihe(text("am Rand:", farbe=TEXT_LEISE), formel("x=-2", farbe=HERVOR))
        block1 = self.tafel(kopf1, ableitung, innen, aussen, abstand=0.5)
        with self.sprich("Schritt 1: Kandidaten sammeln. Im Inneren f Strich gleich 0, das ergibt x gleich 1."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(ableitung), run_time=1.2)
            self.warte_bis(0.75)
            self.play(FadeIn(innen), run_time=0.5)
        with self.sprich("Dazu der Randpunkt minus 2."):
            self.play(FadeIn(aussen), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Funktionswerte berechnen")
        wert_r = formel(r"f(-2)=-4-4+3=", "-5")
        wert_h = formel(r"f(1)=-1+2+3=", "4")
        block2 = self.tafel(kopf2, wert_r, wert_h, abstand=0.55)
        name_r = formel(r"(-2\mid -5)", groesse=34).next_to(rand, DOWN, buff=0.12).shift(0.55 * RIGHT)
        name_h = formel(r"(1\mid 4)", groesse=34).next_to(punkt_h, UP + RIGHT, buff=0.08)
        with self.sprich("Schritt 2: Funktionswerte berechnen. f von minus 2 ist minus 5, f von 1 ist 4."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(wert_r), FadeIn(name_r), run_time=1.2)
            self.warte_bis(0.75)
            self.play(Write(wert_h), FadeIn(name_h), run_time=1.2)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Offenes Ende prüfen")
        verhalten = formel(r"x\to\infty{:}\quad f(x)\to-\infty")
        grund = text("der Graph fällt immer weiter", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block3 = self.tafel(kopf3, verhalten, grund, abstand=0.5)
        pfeil = Arrow(achsen.c2p(4, f(4)), achsen.c2p(4.3, f(4.3)), color=BLAU, stroke_width=6, buff=0, max_tip_length_to_length_ratio=0.45)
        with self.sprich("Schritt 3: Nach rechts ist der Bereich offen. Dort fällt der Graph immer weiter, gegen minus unendlich."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(verhalten), Create(pfeil), run_time=1.3)
            self.play(FadeIn(grund), run_time=0.4)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Ergebnis ----------
        maximum = reihe(text("globales Maximum:", farbe=ROSE, gewicht=SEMIBOLD), formel("4"), text("bei"), formel("x=1"))
        minimum = reihe(text("globales Minimum:", farbe=BLAU, gewicht=SEMIBOLD), text("gibt es nicht"))
        ergebnis = self.tafel(maximum, minimum, abstand=0.6)
        with self.sprich("Das globale Maximum ist 4 an der Stelle 1. Ein globales Minimum gibt es nicht."):
            self.play(auftritt(maximum), punkt_h.animate.set_color(ROSE), name_h.animate.set_color(ROSE), welle(ort_h, ROSE), run_time=0.7)
            self.warte_bis(0.6)
            self.play(auftritt(minimum), run_time=0.5)
        self.play(FadeOut(ergebnis, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("Kandidaten:"), formel("f'(x)=0"), text("und Ränder")),
            text("Funktionswerte vergleichen"),
            reihe(text("offenes Ende:"), formel(r"x\to\pm\infty")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Kandidaten im Inneren und am Rand sammeln, Funktionswerte vergleichen, "
            "bei offenen Enden das Verhalten im Unendlichen beachten."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.42, 0.62)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
