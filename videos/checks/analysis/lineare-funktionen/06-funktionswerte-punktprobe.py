"""Check 06 – Funktionswerte und Punktprobe.

Kernidee: Ist x gegeben, setzt du ein; ist der Funktionswert gegeben, löst du nach x auf; bei einem Punkt setzt du
die x-Koordinate ein und vergleichst mit der y-Koordinate.
Beispiel: f(x) = -0,5x + 4 mit f(6), f(x) = 7 und P(2 | 5), unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, UP, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, aufzaehlung, auftritt, formel, reihe, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE


def f(x: float) -> float:
    return -0.5 * x + 4


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-8, 8, 1), y=(-1, 9, 1), x_zahlen=(-6, -4, -2, 2, 4, 6), y_zahlen=(2, 4, 6, 8))
        graph = achsen.plot(f, x_range=[-8, 8], color=GRAPH, stroke_width=6)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie rechnest du mit", "Funktionswerten?",
            zusatz="(und machst die Punktprobe)",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=-0{,}5x+4"),
        )

        def strich(a: tuple[float, float], b: tuple[float, float], farbe: str = HERVOR) -> DashedLine:
            return DashedLine(achsen.c2p(*a), achsen.c2p(*b), color=farbe, stroke_width=3, dash_length=0.12)

        # ---------- x gegeben ----------
        titel1 = text("x gegeben: einsetzen", gewicht=BOLD)
        wert = formel(r"f(6)=-0{,}5\cdot 6+4=", "1")
        wert[1].set_color(HERVOR)
        block1 = self.tafel(titel1, wert, abstand=0.6)
        senk = strich((6, 0), (6, 1))
        punkt1 = Dot(achsen.c2p(6, 1), color=HERVOR, radius=0.12)

        with self.sprich("Ist x gegeben, setzen wir ein: f von 6 ist minus 0,5 mal 6 plus 4, also 1."):
            self.play(auftritt(titel1), Create(senk), run_time=0.7)
            self.warte_bis(0.3)
            self.play(Write(wert), run_time=1.6)
            self.play(GrowFromCenter(punkt1), welle(punkt1.get_center(), HERVOR), run_time=0.6)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(senk), run_time=0.4)

        # ---------- y gegeben ----------
        titel2 = text("Funktionswert gegeben: auflösen", gewicht=BOLD)
        z1 = formel(r"-0{,}5x+4", "=", r"7", r"\quad\mid -4")
        z2 = formel(r"-0{,}5x", "=", r"3", r"\quad\mid :(-0{,}5)")
        z3 = formel("x", "=", "-6")
        for z in (z1, z2):
            z[3].set_color(TEXT_LEISE)
        z3[2].set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        block2 = self.tafel(titel2, rechnung, abstand=0.5)
        waag = strich((-8, 7), (-6, 7))
        punkt2 = Dot(achsen.c2p(-6, 7), color=HERVOR, radius=0.12)

        with self.sprich("Ist der Funktionswert gegeben, etwa f von x gleich 7, lösen wir die Gleichung nach x auf."):
            self.play(auftritt(titel2), Create(waag), run_time=0.7)
            self.warte_bis(0.5)
            self.play(Write(z1), run_time=1)
        with self.sprich("Minus 4, dann durch minus 0,5: x gleich minus 6."):
            self.play(Write(z2), run_time=1)
            self.warte_bis(0.55)
            self.play(Write(z3), run_time=0.7)
            self.play(GrowFromCenter(punkt2), welle(punkt2.get_center(), HERVOR), run_time=0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(waag), FadeOut(punkt1), FadeOut(punkt2), run_time=0.4)

        # ---------- Punktprobe ----------
        titel3 = reihe(text("Punktprobe:", gewicht=BOLD), formel(r"P(2\mid 5)", farbe=ROSE))
        probe = formel(r"f(2)=-0{,}5\cdot 2+4=", "3")
        probe[1].set_color(BLAU)
        vergleich = formel("5", ">", "3")
        vergleich[0].set_color(ROSE)
        vergleich[2].set_color(BLAU)
        urteil = text("P liegt oberhalb des Graphen", gewicht=BOLD)
        block3 = self.tafel(titel3, probe, vergleich, urteil, abstand=0.45)
        punkt_p = Dot(achsen.c2p(2, 5), color=ROSE, radius=0.12)
        punkt_f = Dot(achsen.c2p(2, 3), color=BLAU, radius=0.12)
        senk3 = strich((2, 0), (2, 5), TEXT_LEISE)

        with self.sprich("Punktprobe für P von 2, 5: Wir setzen die x-Koordinate 2 ein. f von 2 ist 3."):
            self.play(auftritt(titel3), GrowFromCenter(punkt_p), run_time=0.6)
            self.warte_bis(0.35)
            self.play(Create(senk3), Write(probe), run_time=1.4)
            self.play(GrowFromCenter(punkt_f), welle(punkt_f.get_center(), BLAU), run_time=0.6)
        with self.sprich("Die y-Koordinate 5 ist größer als 3. P liegt also oberhalb des Graphen."):
            self.play(Write(vergleich), run_time=0.8)
            self.warte_bis(0.5)
            self.play(auftritt(urteil), welle(punkt_p.get_center(), ROSE), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("x gegeben"), text("einsetzen")),
            (text("f(x) gegeben"), reihe(text("nach"), formel("x"), text("auflösen"), grundlinie=True)),
            (text("Punktprobe"), reihe(formel(r"f(x_0)"), text("mit"), formel("y_0"), text("vergleichen"))),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Ist x gegeben, setzt du ein. Ist der Funktionswert gegeben, löst du nach x auf. "
            "Bei der Punktprobe vergleichst du f von x null mit der y-Koordinate: gleich heißt auf dem Graphen, "
            "größer oberhalb, kleiner unterhalb."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.2, 0.45)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
