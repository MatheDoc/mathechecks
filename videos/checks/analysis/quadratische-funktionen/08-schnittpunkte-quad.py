"""Check 08 – Schnittpunkte.

Kernidee: Gleichsetzen macht aus zwei Graphen eine quadratische Gleichung; ihre Lösungen sind die Schnittstellen.
Beispiel: f(x) = 0,5x² - x - 2 und g(x) = x + 4 aus dem Musterbeispiel, unverändert.
"""
from manim import BOLD, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, kurzfassung, lichtpunkt, reihe, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT_LEISE


def f(x: float) -> float:
    return 0.5 * x**2 - x - 2


def g(x: float) -> float:
    return x + 4


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-4, 8, 1), y=(-4, 14, 2), x_zahlen=(-2, 2, 4, 6), y_zahlen=(4, 8, 12))
        self.add(self.buehne(), achsen)
        graph_f = graph_im_bild(achsen, f)
        graph_g = graph_im_bild(achsen, g)
        name_f = formel("f", groesse=40, farbe=ROSE).next_to(achsen.c2p(-3.0, 5.5), RIGHT, buff=0.2)
        name_g = formel("g", groesse=40, farbe=BLAU).next_to(achsen.c2p(-3.2, 0.8), UP, buff=0.15)
        kopf = self.kopf(r"f(x)=0{,}5x^2-x-2", r",\quad", r"g(x)=x+4")
        orte = [achsen.c2p(-2, 2), achsen.c2p(6, 10)]

        self.einstieg(
            "Wie berechnest du die", "Schnittpunkte einer Parabel?",
            bild=[*zeichnen(graph_f), Create(graph_g), lichtpunkt(graph_g.copy())],
            kopf=kopf,
        )

        # ---------- Schritte 1 und 2 ----------
        kopf1 = schritt(1, "Gleichsetzen")
        z1 = formel(r"0{,}5x^2-x-2", "=", "x+4", r"\quad\mid -x-4")
        z1[0].set_color(ROSE)
        z1[2].set_color(BLAU)
        kopf2 = schritt(2, "Auf eine Seite bringen")
        z2 = formel(r"0{,}5x^2-2x-6", "=", "0", r"\quad\mid :0{,}5")
        z3 = formel(r"x^2-4x-12", "=", "0")
        for z in (z1, z2):
            z[3].set_color(TEXT_LEISE)
        rechnung = untereinander(z1, z2, z3, abstand=0.38)
        block1 = self.tafel(kopf1, rechnung, abstand=0.5)

        with self.sprich(
            "Schritt 1: In einem Schnittpunkt haben beide Funktionen denselben Wert. Also setzen wir die Terme gleich."
        ):
            self.play(auftritt(kopf1), graph_f.animate.set_color(ROSE), graph_g.animate.set_color(BLAU),
                      kopf[0].animate.set_color(ROSE), kopf[2].animate.set_color(BLAU),
                      FadeIn(name_f), FadeIn(name_g), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Write(z1[:3]), run_time=1.2)
        with self.sprich(
            "Schritt 2: Wir bringen alles auf eine Seite: minus x und minus 4. Dann teilen wir durch 0,5, "
            "damit vor x Quadrat eine 1 steht."
        ):
            kopf2.move_to(kopf1)
            self.play(FadeOut(kopf1), FadeIn(kopf2), FadeIn(z1[3]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(z2), run_time=1)
            self.warte_bis(0.7)
            self.play(Write(z3), run_time=0.9)
        self.play(FadeOut(VGroup(kopf2, z1, z2), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "x-Werte berechnen")
        z3_ziel = z3.copy()
        pq1 = formel(r"x_{1,2}", "=", r"2\pm\sqrt{4+12}")
        pq2 = formel(r"x_{1,2}", "=", r"2\pm 4")
        pq = untereinander(pq1, pq2, abstand=0.35)
        stellen = formel(r"x_1=-2,\quad x_2=6", farbe=HERVOR)
        block3 = self.tafel(kopf3, z3_ziel, pq, stellen, abstand=0.45)

        with self.sprich("Schritt 3: Die pq-Formel mit p gleich minus 4 und q gleich minus 12 liefert 2 plus minus Wurzel aus 16."):
            self.play(auftritt(kopf3), z3.animate.move_to(z3_ziel), run_time=0.6)
            self.warte_bis(0.5)
            self.play(Write(pq1), run_time=1.2)
        with self.sprich("Das ist 2 plus minus 4. Die Schnittstellen sind minus 2 und 6."):
            self.play(Write(pq2), run_time=0.7)
            self.warte_bis(0.5)
            self.play(Write(stellen), run_time=0.9)
        self.play(FadeOut(VGroup(kopf3, z3, pq), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "y-Werte durch Einsetzen")
        stellen_ziel = stellen.copy()
        y1 = formel(r"g(-2)=-2+4=", "2")
        y2 = formel(r"g(6)=6+4=", "10")
        punkte_tex = formel(r"S_1(-2\mid 2)", r",\quad", r"S_2(6\mid 10)", farbe=HERVOR)
        block4 = self.tafel(kopf4, stellen_ziel, y1, y2, punkte_tex, abstand=0.45)
        dots = VGroup(*[Dot(ort, color=HERVOR, radius=0.13) for ort in orte])

        with self.sprich(
            "Schritt 4: Für die y-Werte setzen wir die Schnittstellen in eine der beiden Gleichungen ein. "
            "Mit der Geraden geht es am schnellsten."
        ):
            self.play(auftritt(kopf4), stellen.animate.move_to(stellen_ziel), run_time=0.6)
        with self.sprich("g von minus 2 ist 2, g von 6 ist 10."):
            self.play(Write(y1), run_time=0.9)
            self.warte_bis(0.55)
            self.play(Write(y2), run_time=0.9)
        with self.sprich("Die Schnittpunkte sind S 1 bei minus 2, 2 und S 2 bei 6, 10."):
            self.play(Write(punkte_tex[0]), GrowFromCenter(dots[0]), welle(orte[0], HERVOR), run_time=0.8)
            self.warte_bis(0.6)
            self.play(Write(punkte_tex[1:]), GrowFromCenter(dots[1]), welle(orte[1], HERVOR), run_time=0.8)
        self.play(FadeOut(VGroup(kopf4, stellen, y1, y2, punkte_tex), shift=0.25 * UP), run_time=0.4)

        # ---------- Anzahl, zwei Parabeln ----------
        titel5 = text("Zwei Parabeln: derselbe Weg", farbe=TEXT_LEISE)
        anzahl = aufzaehlung(
            (text("zwei Lösungen"), text("zwei Schnittpunkte", gewicht=BOLD)),
            (text("eine Lösung"), text("ein Berührpunkt", gewicht=BOLD)),
            (text("keine Lösung"), text("kein Schnittpunkt", gewicht=BOLD)),
            abstand=0.45,
        )
        block5 = self.tafel(titel5, anzahl, abstand=0.6)
        with self.sprich(
            "Bei zwei Parabeln gehst du genauso vor. Je nachdem, wie viele Lösungen die Gleichung hat, "
            "gibt es zwei Schnittpunkte, einen Berührpunkt oder keinen Schnittpunkt."
        ):
            self.play(auftritt(titel5), run_time=0.5)
            for zeile, beginn in zip(anzahl, (0.55, 0.72, 0.86)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.play(FadeOut(block5, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel(r"f(x)=g(x)"), text("ansetzen")),
            text("alles auf eine Seite bringen"),
            text("x-Werte berechnen"),
            text("einsetzen: y-Werte"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: gleichsetzen, alles auf eine Seite bringen, die x-Werte berechnen "
            "und durch Einsetzen die y-Werte bestimmen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.25, 0.5, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
