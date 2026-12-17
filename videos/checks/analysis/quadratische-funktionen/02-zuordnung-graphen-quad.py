"""Check 02 – Graphen zuordnen.

Kernidee: Jede Form der Gleichung verrät ein anderes Merkmal des Graphen (Öffnung, y-Achsenabschnitt,
Scheitelpunkt, Nullstellen).
Beispiel: drei Graphen a–c und die Gleichungen aus dem Musterbeispiel, unverändert.
"""
from manim import DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, reihe, text, welle
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE, TUERKIS

# Name: Funktion, Ort der Beschriftung, Richtung der Beschriftung
GRAPHEN = {
    "a": (lambda x: -2 * x**2 - 4 * x + 1, (-2.75, -3.1), LEFT),
    "b": (lambda x: (x + 3) * (x + 1), (-4.4, 4.8), LEFT),
    "c": (lambda x: 0.5 * (x - 2) ** 2 - 3, (5.5, 3.1), RIGHT),
}


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-6, 6, 1), y=(-5, 6, 1), x_zahlen=(-4, -2, 2, 4), y_zahlen=(-4, -2, 2, 4), gitter=True)
        self.add(self.buehne(), achsen)
        graphen, namen = {}, {}
        for name, (f, ort, richtung) in GRAPHEN.items():
            graphen[name] = graph_im_bild(achsen, f, breite=5)
            namen[name] = formel(name, groesse=40).next_to(achsen.c2p(*ort), richtung, buff=0.12)

        self.einstieg(
            "Wie ordnest du Parabeln", "ihre Gleichungen zu?",
            bild=[LaggedStart(*[Create(g) for g in graphen.values()], lag_ratio=0.25),
                  FadeIn(VGroup(*namen.values()))],
        )

        def faerbe(name: str, farbe: str) -> list:
            return [graphen[name].animate.set_color(farbe), namen[name].animate.set_color(farbe)]

        def zuordnung(name: str, farbe: str) -> VGroup:
            return reihe(text("Graph"), formel(name, farbe=farbe, groesse=S_GROSS))

        # ---------- Öffnung ----------
        titel1 = text("Öffnungsfaktor a", farbe=TEXT_LEISE)
        gl2 = formel(r"f_2(x)=", r"-2", r"x^2-4x", r"+1")
        regel1 = reihe(formel(r"a<0", farbe=ROSE), text("→ nach unten geöffnet"))
        erg1 = zuordnung("a", ROSE)
        block1 = self.tafel(titel1, gl2, regel1, erg1, abstand=0.5)
        ort_c = achsen.c2p(0, 1)
        punkt_c = Dot(ort_c, color=ROSE, radius=0.12)

        with self.sprich(
            "Zuerst schauen wir auf den Öffnungsfaktor a, die Zahl vor x Quadrat. Nur hier ist er negativ. "
            "Die Parabel ist also nach unten geöffnet: Das ist Graph a."
        ):
            self.play(auftritt(titel1), Write(gl2), run_time=1)
            self.warte_bis(0.4)
            self.play(gl2[1].animate.set_color(ROSE), run_time=0.4)
            self.warte_bis(0.6)
            self.play(auftritt(regel1), run_time=0.5)
            self.warte_bis(0.85)
            self.play(*faerbe("a", ROSE), auftritt(erg1), run_time=0.6)
        kontrolle = reihe(formel(r"c=1", farbe=ROSE), text("→ y-Achsenabschnitt"))
        kontrolle.move_to(regel1)
        with self.sprich(
            "Zur Kontrolle: In der Normalform ist die Zahl ohne x der y-Achsenabschnitt, hier 1. "
            "Graph a schneidet die y-Achse bei 1. Passt."
        ):
            self.play(FadeOut(regel1), FadeIn(kontrolle), gl2[1].animate.set_color(GRAPH),
                      gl2[3].animate.set_color(ROSE), run_time=0.6)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_c), welle(ort_c, ROSE), run_time=0.6)
        self.play(FadeOut(VGroup(titel1, gl2, kontrolle, erg1), shift=0.25 * UP), run_time=0.4)

        # ---------- Scheitelpunktform ----------
        titel2 = text("Scheitelpunktform", farbe=TEXT_LEISE)
        gl1 = formel(r"f_1(x)=", r"0{,}5", r"(x-", "2", r")^2", r"-3")
        scheitel = formel(r"S(2\mid -3)", farbe=BLAU)
        erg2 = zuordnung("c", BLAU)
        breite = reihe(formel(r"a=0{,}5"), text("→ breitere Parabel"))
        block2 = self.tafel(titel2, gl1, scheitel, erg2, breite, abstand=0.45)
        ort_s = achsen.c2p(2, -3)
        punkt_s = Dot(ort_s, color=BLAU, radius=0.12)

        with self.sprich(
            "Die Scheitelpunktform zeigt den Scheitelpunkt: 2, minus 3. Den tiefsten Punkt genau dort hat Graph c."
        ):
            self.play(auftritt(titel2), Write(gl1), run_time=1)
            self.warte_bis(0.3)
            self.play(gl1[3].animate.set_color(BLAU), gl1[5].animate.set_color(BLAU), Write(scheitel), run_time=0.8)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_s), welle(ort_s, BLAU), run_time=0.6)
            self.play(*faerbe("c", BLAU), auftritt(erg2), run_time=0.6)
        with self.sprich("Und a gleich 0,5 heißt: Die Parabel ist breiter als die Normalparabel."):
            self.warte_bis(0.2)
            self.play(auftritt(breite), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Faktorisierte Form ----------
        titel3 = text("Faktorisierte Form", farbe=TEXT_LEISE)
        gl3 = formel(r"f_3(x)=(x", "+3", ")(x", "+1", ")")
        nullst = formel(r"x_1=-3,\quad x_2=-1", farbe=TUERKIS)
        erg3 = zuordnung("b", TUERKIS)
        block3 = self.tafel(titel3, gl3, nullst, erg3, abstand=0.5)
        orte_n = [achsen.c2p(-3, 0), achsen.c2p(-1, 0)]
        punkte_n = VGroup(*[Dot(ort, color=TUERKIS, radius=0.12) for ort in orte_n])

        with self.sprich(
            "Die faktorisierte Form zeigt die Nullstellen: Die Klammern werden 0 bei minus 3 und bei minus 1. "
            "Dort schneidet Graph b die x-Achse."
        ):
            self.play(auftritt(titel3), Write(gl3), run_time=1)
            self.warte_bis(0.35)
            self.play(gl3[1].animate.set_color(TUERKIS), gl3[3].animate.set_color(TUERKIS), Write(nullst), run_time=0.8)
            self.warte_bis(0.7)
            self.play(*[GrowFromCenter(p) for p in punkte_n], *[welle(ort, TUERKIS) for ort in orte_n], run_time=0.6)
            self.play(*faerbe("b", TUERKIS), auftritt(erg3), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (formel("a", groesse=50), text("Öffnung und Breite")),
            (formel("ax^2+bx+c", groesse=40), text("c an der y-Achse")),
            (formel("a(x-d)^2+e", groesse=40), text("Scheitelpunkt S(d | e)")),
            (formel("a(x-x_1)(x-x_2)", groesse=40), text("Nullstellen")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: a zeigt Öffnung und Breite. Die Normalform zeigt den y-Achsenabschnitt, "
            "die Scheitelpunktform den Scheitelpunkt und die faktorisierte Form die Nullstellen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.55, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
