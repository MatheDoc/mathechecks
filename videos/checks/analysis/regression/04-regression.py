"""Check 04 – Regression und Bestimmtheitsmaß mit dem Taschenrechner.

Kernidee: Der Taschenrechner rechnet, du wählst die Regressionsart nach dem Verlauf der Punkte und prüfst mit R². Unabhängig vom Rechnermodell.
Beispiel: eigene exponentielle Daten (Werte verdoppeln sich etwa) statt des Musterbeispiels, das schon im Warm-up steht. a, b und R² wie beim Taschenrechner aus der linearen Regression von ln y.
"""
import math

from manim import (
    DOWN,
    UP,
    Create,
    Dot,
    FadeIn,
    FadeOut,
    FunctionGraph,
    GrowFromCenter,
    LaggedStart,
    Line,
    RoundedRectangle,
    VGroup,
    Write,
)

from mcvideo import (
    MCSzene,
    auftritt,
    formel,
    graph_im_bild,
    kurzfassung,
    lichtpunkt,
    reihe,
    schritt,
    tabelle,
    text,
    welle,
    zeichnen,
)
from mcvideo.theme import ACHSE, BLAU, FLAECHE, GRAPH, HERVOR, S_GROSS, TEXT_LEISE

PUNKTE = ((0, 3.2), (1, 5.8), (2, 12.5), (3, 23.4), (4, 49), (5, 94))


def f(x: float) -> float:
    return 3.095 * math.exp(0.6837 * x)


def linear(x: float) -> float:
    return 16.986 * x - 11.148


def skizze(name: str, g: object, stellen: tuple[float, ...]) -> VGroup:
    """Kleines Bild einer Regressionsart: Verlauf der Punkte mit blassem Graphen, darunter der Name."""
    graph = FunctionGraph(g, x_range=[-1, 1], color=ACHSE, stroke_width=3)
    dots = VGroup(*[Dot([x, g(x), 0], radius=0.07, color=GRAPH) for x in stellen])
    bild = VGroup(graph, dots)
    bild.stretch_to_fit_height(1.1).stretch_to_fit_width(2.2)
    for punkt in dots:  # nach dem Strecken wieder rund
        punkt.become(Dot(punkt.get_center(), radius=0.07, color=GRAPH))
    return VGroup(bild, text(name, groesse=28)).arrange(DOWN, buff=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(0, 6, 1), y=(-20, 110, 20), x_zahlen=(1, 2, 3, 4, 5), y_zahlen=(20, 40, 60, 80, 100))
        self.add(self.buehne(), achsen)
        punkte = VGroup(*[Dot(achsen.c2p(x, y), color=GRAPH, radius=0.11) for x, y in PUNKTE])

        self.einstieg(
            "Wie machst du eine Regression", "mit dem Taschenrechner?",
            bild=[LaggedStart(*[GrowFromCenter(p) for p in punkte], lag_ratio=0.2)],
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Daten eingeben")

        def zahl(wert: float) -> object:
            return formel(str(wert).replace(".", "{,}"), groesse=38)

        listen = tabelle(
            (reihe(text("Liste 1:", groesse=28, farbe=TEXT_LEISE), formel("x")),
             reihe(text("Liste 2:", groesse=28, farbe=TEXT_LEISE), formel("y"))),
            *[(zahl(x), zahl(y)) for x, y in PUNKTE],
            abstand=(1.2, 0.26),
        )
        block1 = self.tafel(kopf1, listen, abstand=0.5)
        with self.sprich("Schritt 1: Daten eingeben. Die x-Werte kommen in die erste Liste, die y-Werte in die zweite."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(LaggedStart(*[FadeIn(z[0]) for z in listen], lag_ratio=0.15), run_time=0.9)
            self.warte_bis(0.75)
            self.play(LaggedStart(*[FadeIn(z[1]) for z in listen], lag_ratio=0.15), run_time=0.9)
        with self.sprich("Dann lässt du dir die Punkte anzeigen."):
            self.play(LaggedStart(*[welle(p.get_center(), HERVOR) for p in punkte], lag_ratio=0.2), run_time=1.3)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Regressionsart wählen")
        stellen = (-0.9, -0.5, -0.1, 0.3, 0.7)
        arten = VGroup(
            skizze("linear", lambda x: 0.6 * x, stellen),
            skizze("quadratisch", lambda x: x * x, stellen),
            skizze("kubisch", lambda x: x**3 - 0.6 * x, (-0.95, -0.45, 0.0, 0.45, 0.95)),
            skizze("exponentiell", lambda x: math.exp(2 * x), (-0.9, -0.4, 0.1, 0.55, 0.95)),
        ).arrange_in_grid(2, 2, buff=(0.9, 0.45))
        block2 = self.tafel(kopf2, arten, abstand=0.5)
        with self.sprich(
            "Schritt 2: die Regressionsart wählen. Der Verlauf der Punkte gibt den Hinweis. "
            "Gleichmäßig steigend oder fallend: linear. Ein Hoch- oder Tiefpunkt: quadratisch."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(arten[0]), run_time=0.5)
            self.warte_bis(0.77)
            self.play(auftritt(arten[1]), run_time=0.5)
        with self.sprich(
            "Wechselt die Krümmung: kubisch. Und wächst oder fällt es immer um etwa denselben Faktor: exponentiell."
        ):
            self.play(auftritt(arten[2]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(auftritt(arten[3]), run_time=0.5)
        with self.sprich("Unsere Werte verdoppeln sich etwa bei jedem Schritt. Wir wählen also exponentiell."):
            self.play(LaggedStart(*[welle(p.get_center(), HERVOR) for p in punkte], lag_ratio=0.2), run_time=1.2)
            self.warte_bis(0.6)
            self.play(arten[3][1].animate.set_color(HERVOR), arten[3][0][0].animate.set_color(HERVOR), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Koeffizienten ablesen")
        form = formel(r"y=a\cdot e^{b\cdot x}")
        wert_a = formel("a=", r"3{,}10")
        wert_b = formel("b=", r"0{,}68")
        wert_r = formel("R^2=", r"0{,}999")
        inhalt = VGroup(form, wert_a, wert_b, wert_r).arrange(DOWN, buff=0.25, aligned_edge=[-1, 0, 0])
        rahmen = RoundedRectangle(width=5.0, height=inhalt.height + 0.6, corner_radius=0.2, color=ACHSE,
                                  fill_color=FLAECHE, fill_opacity=1, stroke_width=2.5)
        inhalt.move_to(rahmen)
        anzeige = VGroup(rahmen, inhalt)
        ergebnis = formel(r"f(x)=", r"3{,}10", r"\cdot e^{", r"0{,}68", r"x}", groesse=54)
        self.tafel(kopf3, anzeige, ergebnis, abstand=0.45)
        graph = graph_im_bild(achsen, f, farbe=HERVOR, breite=5)
        with self.sprich(
            "Schritt 3: die Koeffizienten ablesen. Der Rechner zeigt die Form der Funktion und dazu a und b."
        ):
            self.play(auftritt(kopf3), run_time=0.5)
            self.play(FadeIn(rahmen), run_time=0.4)
            self.warte_bis(0.45)
            self.play(FadeIn(form), run_time=0.5)
            self.warte_bis(0.8)
            self.play(FadeIn(wert_a), FadeIn(wert_b), run_time=0.5)
        with self.sprich("Eingesetzt: f von x gleich 3,10 mal e hoch 0,68 x."):
            self.play(wert_a[1].animate.set_color(HERVOR), wert_b[1].animate.set_color(HERVOR), run_time=0.4)
            ergebnis[1].set_color(HERVOR)
            ergebnis[3].set_color(HERVOR)
            self.play(Write(ergebnis), run_time=1.2)
            self.play(*zeichnen(graph), run_time=1.1)
        self.wait(0.3)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Bestimmtheitsmaß ablesen").move_to(kopf3)
        with self.sprich("Schritt 4: das Bestimmtheitsmaß R Quadrat ablesen. Hier ist es ungefähr 0,999."):
            self.play(FadeOut(kopf3), FadeIn(kopf4), run_time=0.5)
            self.play(wert_a[1].animate.set_color(GRAPH), wert_b[1].animate.set_color(GRAPH), run_time=0.3)
            self.warte_bis(0.6)
            wert_r[1].set_color(HERVOR)
            self.play(FadeIn(wert_r), run_time=0.5)
        self.play(FadeOut(VGroup(kopf4, anzeige, ergebnis), shift=0.25 * UP), run_time=0.4)

        skala = VGroup(
            Line([-3, 0, 0], [3, 0, 0], color=ACHSE, stroke_width=4),
            *[Line([x, -0.12, 0], [x, 0.12, 0], color=ACHSE, stroke_width=4) for x in (-3, 3)],
        )
        null, eins = (formel(z, groesse=38).next_to([x, -0.12, 0], DOWN, buff=0.15) for z, x in (("0", -3), ("1", 3)))
        marke_e = Dot([-3 + 6 * 0.999, 0, 0], color=HERVOR, radius=0.13)
        marke_l = Dot([-3 + 6 * 0.828, 0, 0], color=BLAU, radius=0.13)
        bild = VGroup(skala, null, eins, marke_e, marke_l)
        titel = reihe(text("Je näher", groesse=36), formel("R^2"), text("an 1, desto besser", groesse=36), grundlinie=True)
        zeile_e = reihe(text("exponentiell:", farbe=HERVOR), formel(r"R^2\approx 0{,}999", farbe=HERVOR), grundlinie=True)
        zeile_l = reihe(text("linear:", farbe=BLAU), formel(r"R^2\approx 0{,}828", farbe=BLAU), grundlinie=True)
        block4 = self.tafel(titel, bild, zeile_e, zeile_l, abstand=0.5)
        gerade = graph_im_bild(achsen, linear, farbe=BLAU, breite=5)
        with self.sprich(
            "R Quadrat liegt zwischen 0 und 1. Je näher an 1, desto besser passt die Funktion zu den Daten."
        ):
            self.play(Create(skala), FadeIn(null), FadeIn(eins), run_time=0.7)
            self.warte_bis(0.4)
            self.play(auftritt(titel), run_time=0.5)
            self.play(GrowFromCenter(marke_e), FadeIn(zeile_e), run_time=0.6)
        with self.sprich("Zum Vergleich die lineare Regression: nur 0,828. Die Gerade verfehlt die Punkte deutlich."):
            self.play(Create(gerade), lichtpunkt(gerade.copy()), run_time=1)
            self.play(GrowFromCenter(marke_l), FadeIn(zeile_l), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(block4, shift=0.25 * UP), FadeOut(gerade), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Daten als Listen eingeben"),
            text("Regressionsart wählen"),
            text("Koeffizienten ablesen"),
            reihe(formel("R^2"), text("ablesen: nahe 1 passt gut"), grundlinie=True),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Daten eingeben, Regressionsart wählen, Koeffizienten ablesen und mit R Quadrat prüfen, "
            "wie gut die Funktion passt."
        ):
            for eintrag, beginn in zip(liste, (0.1, 0.25, 0.42, 0.6)):
                self.warte_bis(beginn)
                self.play(FadeIn(eintrag, shift=0.3 * UP), run_time=0.5)
        self.wait(0.8)
