"""Check 10 – Gleichung aufstellen.

Kernidee: Was gegeben ist, bestimmt den Ansatz: Scheitelpunkt → Scheitelpunktform, Nullstellen → faktorisierte
Form, drei Punkte → Gleichungssystem für a, b, c.
Beispiel: Teil b (S(2 | 5), P(4 | -3)) und Teil a (A, B, C) aus dem Musterbeispiel, unverändert; der Fall mit
zwei Nullstellen wird nur als Ansatz gezeigt.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, lichtpunkt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE


def g(x: float) -> float:
    return -2 * (x - 2) ** 2 + 5


def f(x: float) -> float:
    return 2 * x**2 - x + 3


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2, 5, 1), y=(-4, 10, 2), x_zahlen=(-1, 1, 2, 3, 4), y_zahlen=(-2, 2, 4, 6, 8),
                             gitter=True)
        self.add(self.buehne(), achsen)
        ort_s, ort_p = achsen.c2p(2, 5), achsen.c2p(4, -3)
        dot_s = Dot(ort_s, color=HERVOR, radius=0.13)
        dot_p = Dot(ort_p, color=BLAU, radius=0.13)
        name_s = formel(r"S(2\mid 5)", groesse=34, farbe=HERVOR).next_to(dot_s, UP, buff=0.15)
        name_p = formel(r"P(4\mid -3)", groesse=34, farbe=BLAU).next_to(dot_p, LEFT, buff=0.15)

        self.einstieg(
            "Wie stellst du die Gleichung", "einer Parabel auf?",
            bild=[GrowFromCenter(dot_s), GrowFromCenter(dot_p), FadeIn(name_s), FadeIn(name_p)],
        )

        # ---------- Scheitelpunkt und Punkt ----------
        titel1 = text("Scheitelpunkt und ein Punkt", farbe=TEXT_LEISE, gewicht=BOLD)
        ansatz = formel(r"g(x)=a(x-", "2", ")^2+", "5")
        ansatz[1].set_color(HERVOR)
        ansatz[3].set_color(HERVOR)
        z1 = formel(r"a\cdot(", "4", r"-2)^2+5", "=", "-3")
        z1[1].set_color(BLAU)
        z1[4].set_color(BLAU)
        z2 = formel("4a", "=", "-8")
        z3 = formel("a", "=", "-2")
        z3.set_color(ROSE)
        rechnung = untereinander(z1, z2, z3, abstand=0.33)
        block1 = self.tafel(titel1, ansatz, rechnung, abstand=0.5)

        with self.sprich(
            "Ist der Scheitelpunkt gegeben, setzen wir die Scheitelpunktform an. Mit S bei 2, 5 heißt das: "
            "a mal Klammer x minus 2 zum Quadrat, plus 5."
        ):
            self.play(auftritt(titel1), welle(ort_s, HERVOR), run_time=0.6)
            self.warte_bis(0.45)
            self.play(Write(ansatz), run_time=1.4)
        with self.sprich(
            "Für a setzen wir den zweiten Punkt ein: x gleich 4 und y gleich minus 3. "
            "4 a plus 5 gleich minus 3, also 4 a gleich minus 8 und a gleich minus 2."
        ):
            self.play(welle(ort_p, BLAU), run_time=0.5)
            self.warte_bis(0.25)
            self.play(Write(z1), run_time=1.2)
            self.warte_bis(0.7)
            self.play(Write(z2), run_time=0.7)
            self.warte_bis(0.9)
            self.play(Write(z3), run_time=0.6)
        self.play(FadeOut(rechnung, shift=0.25 * UP), run_time=0.4)

        spf = formel(r"g(x)=", "-2", r"(x-2)^2+5")
        spf[1].set_color(ROSE)
        aus = formel(r"g(x)=-2(x^2-4x+4)+5")
        normal = formel(r"g(x)=-2x^2+8x-3", groesse=54, farbe=HERVOR)
        folge = VGroup(spf, aus, normal).arrange(DOWN, buff=0.4)
        folge.next_to(titel1, DOWN, buff=0.5)
        graph_g = graph_im_bild(achsen, g, farbe=GRAPH)
        with self.sprich("Damit kennen wir die Gleichung. Ausmultipliziert steht sie in Normalform: minus 2 x Quadrat plus 8 x minus 3."):
            self.play(FadeOut(ansatz), FadeIn(spf), Create(graph_g), lichtpunkt(graph_g.copy()), run_time=1.2)
            self.warte_bis(0.35)
            self.play(Write(aus), run_time=1.2)
            self.warte_bis(0.65)
            self.play(Write(normal), run_time=1.2)
        self.play(FadeOut(VGroup(titel1, folge), shift=0.25 * UP), run_time=0.4)

        # ---------- Nullstellen und Punkt ----------
        titel2 = text("Zwei Nullstellen und ein Punkt", farbe=TEXT_LEISE, gewicht=BOLD)
        ansatz2 = formel(r"f(x)=a(x-x_1)(x-x_2)")
        weg2 = text("Punkt einsetzen, a bestimmen")
        block2 = self.tafel(titel2, ansatz2, weg2, abstand=0.55)
        with self.sprich(
            "Sind zwei Nullstellen gegeben, läuft es genauso, nur mit der faktorisierten Form: "
            "Ansatz aufstellen, den weiteren Punkt einsetzen und a bestimmen."
        ):
            self.play(auftritt(titel2), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(ansatz2), run_time=1.2)
            self.warte_bis(0.7)
            self.play(auftritt(weg2), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(VGroup(graph_g, dot_s, dot_p, name_s, name_p)), run_time=0.5)

        # ---------- Drei Punkte ----------
        punkte = {"A": (0, 3, LEFT), "B": (1, 4, RIGHT), "C": (2, 9, LEFT)}
        dots, namen = VGroup(), VGroup()
        for name, (x, y, richtung) in punkte.items():
            dot = Dot(achsen.c2p(x, y), color=BLAU, radius=0.13)
            dots.add(dot)
            namen.add(formel(rf"{name}({x}\mid {y})", groesse=34, farbe=BLAU).next_to(dot, richtung, buff=0.15))
        titel3 = text("Drei Punkte", farbe=TEXT_LEISE, gewicht=BOLD)
        ansatz3 = formel(r"f(x)=ax^2+bx+c")
        p1 = formel(r"f(0)=3:\quad", "c", "=", "3")
        p2 = formel(r"f(1)=4:\quad", "a+b+c", "=", "4")
        p3 = formel(r"f(2)=9:\quad", "4a+2b+c", "=", "9")
        p1[1:].set_color(HERVOR)
        system = untereinander(p1, p2, p3, abstand=0.33)
        block3 = self.tafel(titel3, ansatz3, system, abstand=0.5)

        with self.sprich(
            "Sind drei Punkte gegeben, nehmen wir die Normalform, a x Quadrat plus b x plus c, "
            "und setzen jeden Punkt ein. Das ergibt drei Gleichungen."
        ):
            self.play(auftritt(titel3), *[GrowFromCenter(d) for d in dots], FadeIn(namen), run_time=0.8)
            self.warte_bis(0.25)
            self.play(Write(ansatz3), run_time=1.2)
            self.warte_bis(0.6)
            self.play(Write(p1), run_time=0.7)
            self.play(Write(p2), run_time=0.7)
            self.play(Write(p3), run_time=0.7)
        with self.sprich("Der Punkt auf der y-Achse liefert sofort c gleich 3."):
            self.play(welle(dots[0].get_center(), HERVOR), p1.animate.scale(1.12), run_time=0.6)
        self.play(FadeOut(VGroup(ansatz3, system), shift=0.25 * UP), run_time=0.4)

        g1 = formel(r"\mathrm{I}:\quad", "a+b", "=", "1")
        g2 = formel(r"\mathrm{II}:\quad", "4a+2b", "=", "6")
        g3 = formel(r"\mathrm{II}-2\cdot\mathrm{I}:\quad", "2a", "=", "4")
        g3[0].set_color(TEXT_LEISE)
        zwei = untereinander(g1, g2, g3, abstand=0.33)
        werte = formel(r"a=2,\quad b=1-2=-1", farbe=ROSE)
        ergebnis = formel(r"f(x)=2x^2-x+3", groesse=54, farbe=HERVOR)
        rest = VGroup(zwei, werte, ergebnis).arrange(DOWN, buff=0.45)
        rest.next_to(titel3, DOWN, buff=0.5)
        graph_f = graph_im_bild(achsen, f, farbe=GRAPH)

        with self.sprich(
            "Mit c gleich 3 bleiben zwei Gleichungen: a plus b gleich 1 und 4 a plus 2 b gleich 6."
        ):
            self.warte_bis(0.3)
            self.play(Write(g1), run_time=0.8)
            self.warte_bis(0.65)
            self.play(Write(g2), run_time=0.8)
        with self.sprich(
            "Wir ziehen von der zweiten zweimal die erste ab. Dann fällt b weg: 2 a gleich 4. "
            "Also a gleich 2 und b gleich minus 1."
        ):
            self.warte_bis(0.3)
            self.play(Write(g3), run_time=1)
            self.warte_bis(0.75)
            self.play(Write(werte), run_time=1)
        with self.sprich("Die Gleichung lautet f von x gleich 2 x Quadrat minus x plus 3."):
            self.play(Write(ergebnis), *zeichnen(graph_f), run_time=1.4)
        self.play(FadeOut(VGroup(titel3, rest), shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Scheitelpunkt", gewicht=BOLD), text("Scheitelpunktform")),
            (text("Nullstellen", gewicht=BOLD), text("faktorisierte Form")),
            (text("drei Punkte", gewicht=BOLD), text("Normalform,\nGleichungssystem")),
            abstand=0.55,
        )
        probe = text("Probe: alle Punkte einsetzen", farbe=TEXT_LEISE)
        self.tafel(liste, probe, abstand=0.6)
        with self.sprich(
            "Kurz gesagt: Was gegeben ist, bestimmt den Ansatz. Scheitelpunkt: Scheitelpunktform. Nullstellen: "
            "faktorisierte Form. Drei Punkte: Normalform und Gleichungssystem. Zur Probe setzt du alle Punkte ein."
        ):
            for zeile, beginn in zip([*liste, probe], (0.25, 0.45, 0.62, 0.85)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
