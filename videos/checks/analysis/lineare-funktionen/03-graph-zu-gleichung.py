"""Check 03 – Gleichung aus dem Graphen.

Kernidee: b an der y-Achse ablesen, m mit einem Steigungsdreieck zwischen zwei Gitterpunkten.
Beispiel: weicht vom Musterbeispiel (2x + 1) ab: fallender Graph f(x) = -1,5x + 4, damit Δy < 0 und eine Kommazahl vorkommen.
"""
from manim import DOWN, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, TransformFromCopy, Write

from mcvideo import MCSzene, auftritt, bruch, formel, kurzfassung, reihe, schritt, steigungsdreieck, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return -1.5 * x + 4


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1, 5, 1), y=(-4, 6, 1), x_zahlen=(1, 2, 3, 4), y_zahlen=(-2, 2, 4), gitter=True)
        graph = achsen.plot(f, x_range=[-1, 5], color=GRAPH, stroke_width=6)
        ort_b, ort_p = achsen.c2p(0, 4), achsen.c2p(2, 1)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie liest du die", "Funktionsgleichung ab?",
            bild=zeichnen(graph),
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "y-Achsenabschnitt ablesen")
        wert_b = formel("b=4", groesse=S_GROSS, farbe=HERVOR)
        block1 = self.tafel(kopf1, wert_b, abstand=0.6)
        punkt_b = Dot(ort_b, color=HERVOR, radius=0.12)

        with self.sprich("Schritt 1: Der Graph schneidet die y-Achse bei 4. Das ist der y-Achsenabschnitt b."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.3)
            self.play(GrowFromCenter(punkt_b), welle(ort_b, HERVOR), run_time=0.6)
            self.warte_bis(0.7)
            self.play(Write(wert_b), run_time=0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Steigung ablesen")
        dreieck = steigungsdreieck(achsen, 0, 4, 2, 1, dx="2", dy="-3", groesse=40)
        punkt_p = Dot(ort_p, color=GRAPH, radius=0.12)
        ansatz = reihe(formel("m="), bruch(formel(r"\Delta y", farbe=ROSE), formel(r"\Delta x", farbe=BLAU)))
        rechnung = reihe(
            formel("="), bruch(formel("-3", farbe=ROSE), formel("2", farbe=BLAU)),
            formel("="), formel(r"-1{,}5", farbe=HERVOR),
        )
        zeile = reihe(ansatz, rechnung)
        block2 = self.tafel(kopf2, zeile, abstand=0.6)

        with self.sprich("Schritt 2: Wir wählen einen zweiten Punkt, der genau auf einem Gitterpunkt liegt: 2, 1."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.55)
            self.play(GrowFromCenter(punkt_p), welle(ort_p, GRAPH), run_time=0.6)
        with self.sprich("Von 0, 4 aus geht es 2 nach rechts und 3 nach unten."):
            self.warte_bis(0.25)
            self.play(Create(dreieck[0]), FadeIn(dreieck[2]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Create(dreieck[1]), FadeIn(dreieck[3]), run_time=0.7)
        with self.sprich("Nach unten heißt: Delta y ist negativ, minus 3. Also ist m gleich minus 3 durch 2, minus 1,5."):
            self.play(Write(ansatz), run_time=0.8)
            self.warte_bis(0.3)
            self.play(TransformFromCopy(dreieck[3], rechnung[1][0]), FadeIn(rechnung[0]), run_time=0.7)
            self.play(Create(rechnung[1][1]), TransformFromCopy(dreieck[2], rechnung[1][2]), run_time=0.6)
            self.warte_bis(0.8)
            self.play(FadeIn(rechnung[2:], shift=0.2 * DOWN), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Funktionsgleichung")
        allgemein = formel(r"f(x)=mx+b", farbe=TEXT_LEISE)
        gleichung = formel(r"f(x)=", r"-1{,}5", r"x+", r"4", groesse=S_GROSS)
        gleichung[1].set_color(HERVOR)
        gleichung[3].set_color(HERVOR)
        block3 = self.tafel(kopf3, allgemein, gleichung, abstand=0.5)

        with self.sprich("Schritt 3: m und b in m x plus b einsetzen. f von x gleich minus 1,5 x plus 4."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.play(FadeIn(allgemein), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(gleichung), run_time=1.2)
            self.play(graph.animate.set_color(HERVOR), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeIn(self.kopf(r"f(x)=-1{,}5x+4")), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("b"), text("an der y-Achse ablesen")),
            reihe(formel(r"m=\frac{\Delta y}{\Delta x}"), text("am Steigungsdreieck")),
            reihe(formel(r"f(x)=mx+b"), text("aufstellen")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: b an der y-Achse ablesen, m am Steigungsdreieck zwischen zwei Gitterpunkten, "
            "dann die Gleichung aufstellen."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.35, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
