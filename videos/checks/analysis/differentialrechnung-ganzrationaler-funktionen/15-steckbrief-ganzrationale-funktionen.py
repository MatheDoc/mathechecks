"""Check 15 – Steckbriefaufgaben.

Kernidee: Jede Information wird zu einer Gleichung; ein Extrem- oder Wendepunkt liefert zwei.
Beispiel: Teil a des Musterbeispiels (Grad 3, H(0|3), W(1|1), f(x) = x^3 - 3x^2 + 3); Symmetrie nur als Ansatz.
"""
from manim import DOWN, LEFT, RIGHT, SEMIBOLD, UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, kurzfassung, reihe, schritt, text, untereinander, welle, wortlaut, zeichnen
from mcvideo.theme import GRAPH, HERVOR, ROSE, S_GROSS, S_KLEIN, TEXT_LEISE, TUERKIS


def f(x: float) -> float:
    return x**3 - 3 * x**2 + 3


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1.5, 3.5, 1), y=(-2, 4, 1), x_zahlen=(-1, 1, 2, 3), y_zahlen=(-1, 1, 2))
        graph = achsen.plot(f, x_range=[-1.09, 3.09], color=GRAPH, stroke_width=6)
        ort_h, ort_w = achsen.c2p(0, 3), achsen.c2p(1, 1)
        punkt_h, punkt_w = Dot(ort_h, color=GRAPH, radius=0.13), Dot(ort_w, color=GRAPH, radius=0.13)
        name_h = formel("H", groesse=40).next_to(punkt_h, UP + RIGHT, buff=0.1)
        name_w = formel("W", groesse=40).next_to(punkt_w, UP + RIGHT, buff=0.1)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie stellst du eine Funktion", "aus Bedingungen auf?",
            bild=[GrowFromCenter(punkt_h), GrowFromCenter(punkt_w), FadeIn(name_h), FadeIn(name_w)],
        )

        # ---------- Aufgabe ----------
        aufgabe = self.tafel(
            wortlaut(
                "Funktion dritten Grades,", "Hochpunkt H(0 | 3),", "Wendepunkt W(1 | 1)",
                signal=("Hochpunkt", "Wendepunkt"), groesse=38,
            ),
        )
        with self.sprich("Gesucht ist eine Funktion dritten Grades mit Hochpunkt bei 0, 3 und Wendepunkt bei 1, 1."):
            self.play(auftritt(aufgabe), run_time=0.6)
            self.warte_bis(0.45)
            self.play(punkt_h.animate.set_color(ROSE), name_h.animate.set_color(ROSE), welle(ort_h, ROSE), run_time=0.6)
            self.warte_bis(0.75)
            self.play(punkt_w.animate.set_color(TUERKIS), name_w.animate.set_color(TUERKIS), welle(ort_w, TUERKIS), run_time=0.6)
        self.play(FadeOut(aufgabe, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Ansatz")
        ansatz = untereinander(
            formel("f(x)", "=", "ax^3+bx^2+cx+d"),
            formel("f'(x)", "=", "3ax^2+2bx+c"),
            formel("f''(x)", "=", "6ax+2b"),
        )
        hinweis = text("4 Unbekannte: 4 Gleichungen nötig", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block1 = self.tafel(kopf1, ansatz, hinweis, abstand=0.55)
        with self.sprich("Schritt 1: der Ansatz mit seinen Ableitungen."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(Write(ansatz[0]), run_time=1.1)
            self.play(FadeIn(ansatz[1:], shift=0.15 * DOWN), run_time=0.6)
        with self.sprich("4 Unbekannte, also brauchen wir 4 Gleichungen."):
            self.play(auftritt(hinweis), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Bedingungen übersetzen")
        zeile_h = VGroup(
            formel(r"H(0\mid 3){:}", farbe=ROSE),
            VGroup(
                reihe(formel("f(0)=3"), text("Punkt", groesse=S_KLEIN, farbe=TEXT_LEISE), abstand=0.4),
                reihe(formel("f'(0)=0"), text("Steigung 0", groesse=S_KLEIN, farbe=TEXT_LEISE), abstand=0.4),
            ).arrange(DOWN, buff=0.3, aligned_edge=LEFT),
        ).arrange(RIGHT, buff=0.5)
        zeile_w = VGroup(
            formel(r"W(1\mid 1){:}", farbe=TUERKIS),
            VGroup(
                reihe(formel("f(1)=1"), text("Punkt", groesse=S_KLEIN, farbe=TEXT_LEISE), abstand=0.4),
                reihe(formel("f''(1)=0"), text("Wendestelle", groesse=S_KLEIN, farbe=TEXT_LEISE), abstand=0.4),
            ).arrange(DOWN, buff=0.3, aligned_edge=LEFT),
        ).arrange(RIGHT, buff=0.5)
        block2 = self.tafel(kopf2, zeile_h, zeile_w, abstand=0.65)
        with self.sprich(
            "Schritt 2: übersetzen. Der Hochpunkt liefert 2 Gleichungen: "
            "Der Punkt liegt auf dem Graphen, und die Steigung ist dort 0."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.25)
            self.play(FadeIn(zeile_h[0]), welle(ort_h, ROSE), run_time=0.5)
            self.warte_bis(0.5)
            self.play(FadeIn(zeile_h[1][0]), run_time=0.5)
            self.warte_bis(0.78)
            self.play(FadeIn(zeile_h[1][1]), run_time=0.5)
        with self.sprich("Der Wendepunkt auch: Punkt auf dem Graphen, und die zweite Ableitung ist dort 0."):
            self.play(FadeIn(zeile_w[0]), welle(ort_w, TUERKIS), run_time=0.5)
            self.warte_bis(0.3)
            self.play(FadeIn(zeile_w[1][0]), run_time=0.5)
            self.warte_bis(0.65)
            self.play(FadeIn(zeile_w[1][1]), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Gleichungssystem")
        system = untereinander(
            formel("f(0)=3", r"\Rightarrow", "d=3"),
            formel("f'(0)=0", r"\Rightarrow", "c=0"),
            formel("f(1)=1", r"\Rightarrow", "a+b+c+d=1"),
            formel("f''(1)=0", r"\Rightarrow", "6a+2b=0"),
            an=r"\Rightarrow",
        )
        block3 = self.tafel(kopf3, system, abstand=0.55)
        with self.sprich("Schritt 3: einsetzen. d ist 3, c ist 0."):
            self.play(auftritt(kopf3), FadeIn(VGroup(*[zeile[:2] for zeile in system])), run_time=0.7)
            self.warte_bis(0.35)
            self.play(FadeIn(system[0][2]), run_time=0.4)
            self.warte_bis(0.7)
            self.play(FadeIn(system[1][2]), run_time=0.4)
        with self.sprich("Bleiben 2 Gleichungen für a und b."):
            self.play(FadeIn(system[2][2]), FadeIn(system[3][2]), run_time=0.7)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Lösen")
        rest = untereinander(formel("a+b", "=", "-2"), formel("3a+b", "=", "0"))
        loesung = formel(r"a=1,\quad b=-3", farbe=HERVOR)
        ergebnis = formel("f(x)=x^3-3x^2+3", groesse=S_GROSS, farbe=HERVOR)
        block4 = self.tafel(kopf4, rest, loesung, ergebnis, abstand=0.55)
        with self.sprich("Schritt 4: lösen. a ist 1, b ist minus 3."):
            self.play(auftritt(kopf4), FadeIn(rest), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Write(loesung), run_time=1)
        with self.sprich("Die Funktion: x hoch 3 minus 3 x Quadrat plus 3."):
            self.play(auftritt(ergebnis), *zeichnen(graph), run_time=1.6)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Symmetrie ----------
        symmetrie = aufzaehlung(
            (text("achsensymmetrisch"), formel("ax^4+bx^2+c")),
            (text("punktsymmetrisch"), formel("ax^3+bx")),
            abstand=0.5,
        )
        kopf5 = text("Symmetrie: kürzerer Ansatz", groesse=36, gewicht=SEMIBOLD)
        block5 = self.tafel(kopf5, symmetrie, abstand=0.6)
        with self.sprich(
            "Ist der Graph symmetrisch, wird der Ansatz kürzer: "
            "achsensymmetrisch nur gerade Exponenten, punktsymmetrisch nur ungerade."
        ):
            self.play(auftritt(kopf5), run_time=0.5)
            self.warte_bis(0.4)
            self.play(FadeIn(symmetrie[0], shift=0.3 * RIGHT), run_time=0.5)
            self.warte_bis(0.75)
            self.play(FadeIn(symmetrie[1], shift=0.3 * RIGHT), run_time=0.5)
        self.play(FadeOut(block5, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Ansatz aufstellen"),
            text("Bedingungen übersetzen"),
            text("Gleichungssystem aufstellen"),
            text("lösen"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Ansatz aufstellen, Bedingungen übersetzen, Gleichungssystem aufstellen und lösen."
        ):
            for zeile, beginn in zip(liste, (0.12, 0.35, 0.58, 0.88)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
