"""Check 07 – Funktionswerte und Punktprobe.

Kernidee: x gegeben: einsetzen. y gegeben: Gleichung lösen (zwei, eine oder keine Stelle). Punkt gegeben: vergleichen.
Beispiel: f(x) = 2x² - 4x - 3 mit f(-1,5), f(x) = 3 und P(2 | -2) aus dem Musterbeispiel, unverändert.
"""
from manim import BOLD, UP, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, Line, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, reihe, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return 2 * x**2 - 4 * x - 3


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 5, 1), y=(-6, 9, 1), x_zahlen=(-2, 2, 4), y_zahlen=(-4, -2, 2, 4, 6, 8))
        graph = graph_im_bild(achsen, f)
        self.add(self.buehne(), achsen)
        kopf = self.kopf(r"f(x)=2x^2-4x-3")

        self.einstieg(
            "Wie rechnest du mit den", "Funktionswerten einer Parabel?",
            bild=zeichnen(graph),
            kopf=kopf,
        )

        # ---------- Funktionswert ----------
        titel1 = text("x gegeben: einsetzen", farbe=TEXT_LEISE)
        z1 = formel(r"f(-1{,}5)", "=", r"2\cdot", r"(-1{,}5)", r"^2-4\cdot", r"(-1{,}5)", "-3")
        z2 = formel(r"f(-1{,}5)", "=", r"4{,}5+6-3")
        z3 = formel(r"f(-1{,}5)", "=", r"7{,}5")
        z1[3].set_color(BLAU)
        z1[5].set_color(BLAU)
        z3[2].set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        block1 = self.tafel(titel1, rechnung, abstand=0.55)
        ort_a = achsen.c2p(-1.5, 7.5)
        lot = DashedLine(achsen.c2p(-1.5, 0), ort_a, color=BLAU, stroke_width=3, dash_length=0.12)
        punkt_a = Dot(ort_a, color=HERVOR, radius=0.12)

        with self.sprich("Ist x gegeben, setzen wir ein. Gesucht ist f von minus 1,5. Die negative Zahl kommt in Klammern."):
            self.play(auftritt(titel1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(z1), FadeIn(lot), run_time=1.6)
        with self.sprich(
            "Minus 1,5 zum Quadrat ist 2,25, mal 2 gleich 4,5. Minus 4 mal minus 1,5 ist plus 6. "
            "Zusammen mit minus 3 ergibt das 7,5."
        ):
            self.warte_bis(0.5)
            self.play(Write(z2), run_time=0.9)
            self.warte_bis(0.85)
            self.play(Write(z3), GrowFromCenter(punkt_a), welle(ort_a, HERVOR), run_time=0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(VGroup(lot, punkt_a)), run_time=0.4)

        # ---------- Stellen zu einem Funktionswert ----------
        titel2 = text("y gegeben: Gleichung lösen", farbe=TEXT_LEISE)
        g1 = formel(r"2x^2-4x-3", "=", "3", r"\quad\mid -3")
        g2 = formel(r"2x^2-4x-6", "=", "0", r"\quad\mid :2")
        g3 = formel(r"x^2-2x-3", "=", "0")
        g1[2].set_color(ROSE)
        for z in (g1, g2):
            z[3].set_color(TEXT_LEISE)
        gleichung = untereinander(g1, g2, g3, abstand=0.35)
        pq = formel(r"x_{1,2}=1\pm\sqrt{1+3}=1\pm 2")
        stellen = formel(r"x_1=-1,\quad x_2=3", groesse=54, farbe=HERVOR)
        block2 = self.tafel(titel2, gleichung, pq, stellen, abstand=0.45)
        hoehe = Line(achsen.c2p(-3, 3), achsen.c2p(5, 3), color=ROSE, stroke_width=4)
        orte = [achsen.c2p(-1, 3), achsen.c2p(3, 3)]
        punkte = VGroup(*[Dot(ort, color=HERVOR, radius=0.12) for ort in orte])

        with self.sprich("Ist der Funktionswert gegeben, etwa 3, suchen wir alle Stellen x mit f von x gleich 3."):
            self.play(auftritt(titel2), run_time=0.5)
            self.warte_bis(0.35)
            self.play(FadeIn(hoehe), Write(g1[:3]), run_time=1.2)
        with self.sprich(
            "Wir bringen die 3 nach links und teilen durch 2. Jetzt steht rechts eine 0, "
            "und wir lösen wie bei einer Nullstellenaufgabe."
        ):
            self.play(FadeIn(g1[3]), run_time=0.4)
            self.play(Write(g2), run_time=1)
            self.warte_bis(0.45)
            self.play(Write(g3), run_time=0.8)
        with self.sprich("Die pq-Formel liefert 1 plus minus 2. Die Stellen sind minus 1 und 3."):
            self.play(Write(pq), run_time=1.2)
            self.warte_bis(0.6)
            self.play(Write(stellen), *[GrowFromCenter(p) for p in punkte], *[welle(ort, HERVOR) for ort in orte],
                      run_time=0.9)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(punkte), run_time=0.4)

        # ---------- Anzahl ----------
        anzahl = aufzaehlung(
            (text("über dem Scheitel"), text("zwei Stellen", gewicht=BOLD)),
            (text("am Scheitel"), text("eine Stelle", gewicht=BOLD)),
            (text("unter dem Scheitel"), text("keine Stelle", gewicht=BOLD)),
            abstand=0.5,
        )
        self.tafel(anzahl)
        ort_s = achsen.c2p(1, -5)
        with self.sprich(
            "Wie viele Stellen es gibt, hängt vom Funktionswert ab: Über dem Scheitel sind es zwei, "
            "genau am Scheitel eine, darunter keine."
        ):
            self.warte_bis(0.4)
            self.play(FadeIn(anzahl[0], shift=0.3 * UP), run_time=0.5)
            self.warte_bis(0.62)
            self.play(hoehe.animate.move_to(achsen.c2p(1, -5)), FadeIn(anzahl[1], shift=0.3 * UP), run_time=0.8)
            self.play(welle(ort_s, ROSE), run_time=0.4)
            self.warte_bis(0.88)
            self.play(hoehe.animate.move_to(achsen.c2p(1, -5.7)), FadeIn(anzahl[2], shift=0.3 * UP), run_time=0.6)
        self.play(FadeOut(anzahl, shift=0.25 * UP), FadeOut(hoehe), run_time=0.4)

        # ---------- Punktprobe ----------
        titel3 = text("Punkt gegeben: vergleichen", farbe=TEXT_LEISE)
        punkt_tex = formel(r"P(2\mid", "-2", ")")
        punkt_tex[1].set_color(BLAU)
        wert = formel(r"f(2)=2\cdot 4-8-3=", "-3")
        wert[1].set_color(HERVOR)
        vergleich = formel("-2", ">", "-3", groesse=S_GROSS)
        vergleich[0].set_color(BLAU)
        vergleich[2].set_color(HERVOR)
        urteil = reihe(formel("P"), text("liegt oberhalb des Graphen", gewicht=BOLD))
        block3 = self.tafel(titel3, punkt_tex, wert, vergleich, urteil, abstand=0.45)
        ort_p, ort_f = achsen.c2p(2, -2), achsen.c2p(2, -3)
        dot_p = Dot(ort_p, color=BLAU, radius=0.12)
        dot_f = Dot(ort_f, color=HERVOR, radius=0.12)

        with self.sprich("Bei der Punktprobe ist ein Punkt gegeben, hier P mit x gleich 2 und y gleich minus 2."):
            self.play(auftritt(titel3), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(punkt_tex), GrowFromCenter(dot_p), welle(ort_p, BLAU), run_time=0.8)
        with self.sprich("Wir berechnen den Funktionswert an der Stelle 2: 8 minus 8 minus 3, also minus 3."):
            self.warte_bis(0.2)
            self.play(Write(wert), run_time=1.4)
            self.play(GrowFromCenter(dot_f), welle(ort_f, HERVOR), run_time=0.6)
        with self.sprich(
            "Der Punkt hat den y-Wert minus 2. Das ist größer als minus 3. P liegt also oberhalb des Graphen."
        ):
            self.warte_bis(0.3)
            self.play(Write(vergleich), run_time=0.8)
            self.warte_bis(0.7)
            self.play(auftritt(urteil), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("x gegeben", gewicht=BOLD), text("einsetzen")),
            (text("y gegeben", gewicht=BOLD), text("auf 0 bringen, lösen")),
            (text("Punkt gegeben", gewicht=BOLD), text("f(x) berechnen,\nmit y vergleichen")),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Ist x gegeben, setzt du ein. Ist y gegeben, bringst du die Gleichung auf 0 und löst sie. "
            "Und bei einem Punkt berechnest du den Funktionswert und vergleichst."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
