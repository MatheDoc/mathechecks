"""Check 08 – Schnittpunkte zweier Geraden.

Kernidee: Funktionsterme gleichsetzen; rechts der Schnittstelle liegt die Gerade mit der größeren Steigung oben;
bei gleicher Steigung fällt x heraus, die Geraden sind parallel.
Beispiel: f(x) = x + 1 und g(x) = -2x + 7 aus dem Musterbeispiel; dazu als Abgrenzung h(x) = x + 4 (parallel zu f).
"""
from manim import DOWN, LEFT, RIGHT, UP, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, lichtpunkt, reihe, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE, TUERKIS


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2, 6, 1), y=(-2, 9, 1), x_zahlen=(-1, 1, 2, 3, 4, 5), y_zahlen=(2, 4, 6, 8))
        self.add(self.buehne(), achsen)
        graph_f = achsen.plot(lambda x: x + 1, x_range=[-2, 6], color=GRAPH, stroke_width=6)
        graph_g = achsen.plot(lambda x: -2 * x + 7, x_range=[-1, 4.5], color=GRAPH, stroke_width=6)
        name_f = formel("f", groesse=40).next_to(achsen.c2p(5.5, 6.5), UP + LEFT, buff=0.1)
        name_g = formel("g", groesse=40).next_to(achsen.c2p(-0.6, 8.2), RIGHT, buff=0.15)
        kopf = self.kopf(r"f(x)=x+1", r",\quad", r"g(x)=-2x+7")
        ort_s = achsen.c2p(2, 3)

        self.einstieg(
            "Wie berechnest du den", "Schnittpunkt zweier Geraden?",
            bild=[*zeichnen(graph_f), Create(graph_g), lichtpunkt(graph_g.copy())],
            kopf=kopf,
        )

        # ---------- Schritte 1 und 2 ----------
        kopf1 = schritt(1, "Gleichsetzen")
        z1 = formel(r"x+1", "=", r"-2x+7", r"\quad\mid +2x")
        z1[0].set_color(ROSE)
        z1[2].set_color(BLAU)
        kopf2 = schritt(2, "Nach x auflösen")
        z2 = formel(r"3x+1", "=", "7", r"\quad\mid -1")
        z3 = formel(r"3x", "=", "6", r"\quad\mid :3")
        z4 = formel("x_S", "=", "2")
        for z in (z1, z2, z3):
            z[3].set_color(TEXT_LEISE)
        z4.set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, z4, abstand=0.32)
        block1 = self.tafel(kopf1, rechnung, abstand=0.4)

        with self.sprich(
            "Schritt 1: Im Schnittpunkt haben beide Funktionen denselben Wert. "
            "Also setzen wir die Terme gleich: x plus 1 gleich minus 2 x plus 7."
        ):
            self.play(auftritt(kopf1), graph_f.animate.set_color(ROSE), graph_g.animate.set_color(BLAU),
                      kopf[0].animate.set_color(ROSE), kopf[2].animate.set_color(BLAU),
                      FadeIn(name_f.set_color(ROSE)), FadeIn(name_g.set_color(BLAU)), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Write(z1), run_time=1.2)
        with self.sprich("Schritt 2: nach x auflösen. Plus 2 x, minus 1, durch 3: x S gleich 2."):
            kopf2.move_to(kopf1)
            self.play(FadeOut(kopf1), FadeIn(kopf2), run_time=0.4)
            self.warte_bis(0.35)
            self.play(Write(z2), run_time=0.7)
            self.play(Write(z3), run_time=0.7)
            self.play(Write(z4), run_time=0.6)
        self.play(FadeOut(VGroup(kopf2, rechnung), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "y-Wert")
        wert = formel(r"f(2)=2+1=3")
        punkt = formel(r"S(2\mid 3)", groesse=S_GROSS, farbe=HERVOR)
        block3 = self.tafel(kopf3, wert, punkt, abstand=0.5)
        dot_s = Dot(ort_s, color=HERVOR, radius=0.13)

        with self.sprich("Schritt 3: x S in eine der Gleichungen einsetzen: f von 2 gleich 3. Der Schnittpunkt ist S von 2, 3."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(wert), run_time=1)
            self.warte_bis(0.65)
            self.play(GrowFromCenter(dot_s), welle(ort_s, HERVOR), Write(punkt), run_time=0.8)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Wer liegt oben? ----------
        senk = DashedLine(achsen.c2p(2, -2), achsen.c2p(2, 9), color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        links = reihe(formel(r"x<2:"), formel(r"f(x)", farbe=ROSE), formel("<"), formel(r"g(x)", farbe=BLAU))
        rechts = reihe(formel(r"x>2:"), formel(r"f(x)", farbe=ROSE), formel(">"), formel(r"g(x)", farbe=BLAU))
        regel = text("rechts oben: größere Steigung", farbe=TEXT_LEISE)
        block4 = self.tafel(links, rechts, regel, abstand=0.45)

        with self.sprich(
            "Links der Schnittstelle liegt g oben, rechts davon f. Rechts liegt immer die Gerade mit der größeren "
            "Steigung oben: f mit 1 statt minus 2."
        ):
            self.play(FadeIn(senk), FadeIn(links, shift=0.2 * UP), run_time=0.7)
            self.warte_bis(0.25)
            self.play(FadeIn(rechts, shift=0.2 * UP), run_time=0.6)
            self.warte_bis(0.55)
            self.play(auftritt(regel), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), FadeOut(VGroup(senk, dot_s, graph_g, name_g)), run_time=0.5)

        # ---------- Parallel ----------
        graph_h = achsen.plot(lambda x: x + 4, x_range=[-2, 5], color=TUERKIS, stroke_width=6)
        name_h = formel("h", groesse=40, farbe=TUERKIS).next_to(achsen.c2p(4.2, 8.2), LEFT, buff=0.15)
        neuer_kopf = self.kopf(r"f(x)=x+1", r",\quad", r"h(x)=x+4")
        neuer_kopf[0].set_color(ROSE)
        neuer_kopf[2].set_color(TUERKIS)
        gleich = formel(r"x+1", "=", r"x+4")
        gleich[0].set_color(ROSE)
        gleich[2].set_color(TUERKIS)
        falsch = reihe(formel("1=4"), text("falsch"))
        urteil = text("parallel: kein Schnittpunkt")
        oben = reihe(formel("h", farbe=TUERKIS), text("überall oben (größeres b)"))
        block5 = self.tafel(gleich, falsch, urteil, oben, abstand=0.45)

        with self.sprich(
            "Und bei gleicher Steigung? f von x gleich x plus 1 und h von x gleich x plus 4. "
            "Beim Gleichsetzen fällt x heraus, übrig bleibt 1 gleich 4. Das ist falsch."
        ):
            self.play(FadeOut(kopf), FadeIn(neuer_kopf), *zeichnen(graph_h), FadeIn(name_h), run_time=1)
            self.warte_bis(0.45)
            self.play(Write(gleich), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(falsch), run_time=0.7)
        with self.sprich("Die Geraden sind parallel und schneiden sich nie. h liegt überall oben, wegen des größeren b."):
            self.play(auftritt(urteil), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(oben), run_time=0.5)
        self.play(FadeOut(block5, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel(r"f(x)=g(x)"), text("ansetzen")),
            reihe(text("nach"), formel("x"), text("auflösen"), grundlinie=True),
            reihe(formel("x_S"), text("einsetzen →"), formel("y"), grundlinie=True),
        )
        zusatz = VGroup(
            text("rechts der Schnittstelle oben: größere Steigung", farbe=TEXT_LEISE),
            text("gleiche Steigung: parallel", farbe=TEXT_LEISE),
        ).arrange(DOWN, buff=0.25)
        self.tafel(liste, zusatz, abstand=0.6)
        with self.sprich(
            "Kurz gesagt: Terme gleichsetzen, nach x auflösen, in eine Gleichung einsetzen. Rechts der Schnittstelle "
            "liegt die Gerade mit der größeren Steigung oben. Bei gleicher Steigung sind die Geraden parallel."
        ):
            for zeile, beginn in zip([*liste, zusatz], (0.05, 0.15, 0.3, 0.5)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
