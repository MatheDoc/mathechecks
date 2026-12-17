"""Check 02 – Graphen zuordnen.

Kernidee: Erst grenzt der y-Achsenabschnitt b die Kandidaten ein, dann entscheidet die Steigung m (Vorzeichen, Betrag).
Beispiel: fünf Graphen a–e und f(x) = -2x + 3 aus dem Musterbeispiel; dazu 0,5x + 3 gegen 2x + 3 (Graphen a und e).
"""
from manim import DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, schritt, steigungsdreieck, text, welle
from mcvideo.theme import GRAPH, HERVOR, S_GROSS, TEXT_LEISE

Y_MIN, Y_MAX = -6, 7
# Name, Steigung, Achsenabschnitt, Stelle der Beschriftung, Richtung der Beschriftung
GRAPHEN = {
    "a": (0.5, 3, 4.5, UP),
    "b": (1, -1, 4.6, RIGHT),
    "c": (-2, 3, -1.4, RIGHT),
    "d": (-1, -2, -3.6, UP),
    "e": (2, 3, 1.75, LEFT),
}


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-4, 5, 1), y=(Y_MIN, Y_MAX, 1), x_zahlen=(-4, -2, 2, 4), y_zahlen=(-4, -2, 2, 4, 6), gitter=True)
        self.add(self.buehne(), achsen)
        graphen, namen = {}, {}
        for name, (m, b, xs, richtung) in GRAPHEN.items():
            links = max(-4, (Y_MIN - b) / m if m > 0 else (Y_MAX - b) / m)
            rechts = min(5, (Y_MAX - b) / m if m > 0 else (Y_MIN - b) / m)
            graphen[name] = achsen.plot(lambda x, m=m, b=b: m * x + b, x_range=[links, rechts], color=GRAPH,
                                        stroke_width=5)
            namen[name] = formel(name, groesse=38).next_to(achsen.c2p(xs, m * xs + b), richtung, buff=0.15)
        ort_b = achsen.c2p(0, 3)
        kopf = self.kopf(r"f(x)=", r"-2", r"x", r"+3")

        self.einstieg(
            "Wie findest du den", "Graphen zur Gleichung?",
            bild=[LaggedStart(*[Create(g) for g in graphen.values()], lag_ratio=0.2),
                  FadeIn(VGroup(*namen.values()))],
            kopf=kopf,
        )

        def dimmen(*welche: str, wert: float = 0.2) -> list:
            return [graphen[n].animate.set_stroke(opacity=wert) for n in welche] + \
                   [namen[n].animate.set_opacity(wert) for n in welche]

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "y-Achsenabschnitt")
        wert_b = formel("b=3", groesse=S_GROSS, farbe=HERVOR)
        kandidaten = reihe(text("Kandidaten:", farbe=TEXT_LEISE), formel(r"a,\ c,\ e"))
        block1 = self.tafel(kopf1, wert_b, kandidaten, abstand=0.5)
        punkt_b = Dot(ort_b, color=HERVOR, radius=0.12)

        with self.sprich("Schritt 1: Die Zahl ohne x ist der y-Achsenabschnitt, hier 3."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.45)
            self.play(kopf[3].animate.set_color(HERVOR), Write(wert_b), run_time=0.8)
            self.play(GrowFromCenter(punkt_b), welle(ort_b, HERVOR), run_time=0.6)
        with self.sprich("Durch den Punkt 0, 3 gehen nur a, c und e."):
            self.play(*dimmen("b", "d"), run_time=0.8)
            self.warte_bis(0.45)
            self.play(auftritt(kandidaten), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Steigung")
        vorzeichen = reihe(formel("m=-2<0", farbe=HERVOR), text("→ Graph fällt"))
        ergebnis = reihe(text("Graph"), formel("c", farbe=HERVOR, groesse=S_GROSS))
        block2 = self.tafel(kopf2, vorzeichen, ergebnis, abstand=0.5)
        dreieck = steigungsdreieck(achsen, 0, 3, 1, 1, dx="1", dy="-2", groesse=32)

        with self.sprich("Schritt 2: Die Steigung ist minus 2, also negativ. Der Graph fällt."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.35)
            self.play(kopf[1].animate.set_color(HERVOR), Write(vorzeichen), run_time=1)
        with self.sprich("Pro Schritt nach rechts geht es 2 nach unten. Nur c fällt: c gehört zu f."):
            self.play(Create(dreieck[0]), FadeIn(dreieck[2]), run_time=0.6)
            self.play(Create(dreieck[1]), FadeIn(dreieck[3]), run_time=0.6)
            self.warte_bis(0.55)
            self.play(*dimmen("a", "e"), graphen["c"].animate.set_color(HERVOR), namen["c"].animate.set_color(HERVOR),
                      run_time=0.6)
            self.play(auftritt(ergebnis), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(dreieck), FadeOut(punkt_b), run_time=0.4)

        # ---------- Wie steil? ----------
        neuer_kopf = self.kopf(r"0{,}5x+3", r"\quad\text{oder}\quad", r"2x+3")
        titel = text("Beide steigen, beide durch (0 | 3)", farbe=TEXT_LEISE)
        regel = text("Je größer der Betrag von m,\ndesto steiler der Graph")
        zuordnung = VGroup(
            reihe(formel(r"2x+3"), formel(r"\rightarrow"), formel("e", farbe=HERVOR)),
            reihe(formel(r"0{,}5x+3"), formel(r"\rightarrow"), formel("a", farbe=HERVOR)),
        ).arrange(DOWN, buff=0.3)
        block3 = self.tafel(titel, regel, zuordnung, abstand=0.5)
        dreieck_e = steigungsdreieck(achsen, 0, 3, 1, 5, dx="1", dy="2", groesse=32)
        dreieck_a = steigungsdreieck(achsen, 2, 4, 3, 4.5, dx="1", dy=r"0{,}5", groesse=32)

        with self.sprich(
            "Und wenn sich zwei Gleichungen nur in der Steigung unterscheiden? 0,5 x plus 3 oder 2 x plus 3? "
            "Beide Graphen steigen und gehen durch 0, 3."
        ):
            self.play(
                FadeOut(kopf), FadeIn(neuer_kopf),
                graphen["c"].animate.set_color(GRAPH).set_stroke(opacity=0.2),
                namen["c"].animate.set_color(GRAPH).set_opacity(0.2),
                *dimmen("a", "e", wert=1), run_time=0.8,
            )
            self.warte_bis(0.7)
            self.play(auftritt(titel), run_time=0.5)
        with self.sprich("Je größer der Betrag von m, desto steiler der Graph. Also gehört 2 x plus 3 zu e und 0,5 x plus 3 zu a."):
            self.play(Create(dreieck_e), Create(dreieck_a), run_time=1)
            self.play(auftritt(regel), run_time=0.5)
            self.warte_bis(0.6)
            self.play(FadeIn(zuordnung[0]), welle(namen["e"].get_center(), HERVOR), run_time=0.6)
            self.warte_bis(0.85)
            self.play(FadeIn(zuordnung[1]), welle(namen["a"].get_center(), HERVOR), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (formel("b", groesse=52), text("Schnitt mit der y-Achse")),
            (formel("m", groesse=52), text("+ steigt, − fällt, 0 waagerecht")),
            (formel(r"|m|", groesse=52), text("je größer, desto steiler")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: b zeigt, wo der Graph die y-Achse schneidet. Das Vorzeichen von m sagt, ob er steigt, "
            "fällt oder waagerecht verläuft. Und je größer der Betrag von m, desto steiler."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.35, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
