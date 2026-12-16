"""Check 06 – Graphen deuten.

Kernidee: Wo die Funktion eine waagrechte Tangente hat, hat ihre Ableitung eine Nullstelle; steigt die Funktion,
liegt die Ableitung über der x-Achse.
Beispiel: die fünf Graphen a bis e mit g(0) = 1, unverändert aus dem Musterbeispiel des Checks.
"""
import numpy as np
from manim import BOLD, DOWN, LEFT, RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, VGroup

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle
from mcvideo.theme import BLAU, GRAPH, HERVOR, S_GROSS, S_SCHRITT, TEXT_LEISE, TEXT_SCHWACH

FUNKTIONEN = {
    "a": lambda x: 2 * x,
    "b": lambda x: x**2 - 2,
    "c": lambda x: -x**3 + 3 * x + 1,
    "d": lambda x: -3 * x**2 + 3,
    "e": lambda x: x**3 - 3 * x,
}
# Stelle, an der der Name steht, und Richtung vom Graphen weg
NAMEN = {
    "a": (2.85, DOWN + RIGHT),
    "b": (-2.7, LEFT),
    "c": (-2.15, UP + RIGHT),
    "d": (1.65, RIGHT),
    "e": (-2.2, LEFT),
}


def bereich(funktion: object, grenze: float = 5.9) -> list[float]:
    """Größter Bereich um 0, in dem der Graph im Bild bleibt."""
    stellen = np.linspace(-3, 3, 1201)
    innen = stellen[np.abs(funktion(stellen)) <= grenze]
    return [float(innen.min()), float(innen.max())]


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 3, 1), y=(-6, 6, 2), x_zahlen=(-3, 3), y_zahlen=(-4, 4))
        graphen = {
            name: achsen.plot(funktion, x_range=bereich(funktion), color=GRAPH, stroke_width=4.5)
            for name, funktion in FUNKTIONEN.items()
        }
        namen = {
            name: formel(name, groesse=40).next_to(achsen.c2p(x, FUNKTIONEN[name](x)), richtung, buff=0.1)
            for name, (x, richtung) in NAMEN.items()
        }
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie findest du zu einem", "Graphen die Ableitung?",
            bild=[
                LaggedStart(*[Create(graph) for graph in graphen.values()], lag_ratio=0.15),
                *[FadeIn(name) for name in namen.values()],
            ],
            kopf=self.kopf(r"g(0)=1"),
        )

        def zeige(*aktiv: str, farbe: str = HERVOR, fertig: tuple[str, ...] = ()) -> list[object]:
            """Hebt Graphen hervor; die übrigen treten zurück, fertig zugeordnete bleiben gedämpft farbig."""
            animationen = []
            for name, graph in graphen.items():
                if name in aktiv:
                    animationen += [graph.animate.set_stroke(farbe, width=6, opacity=1), namen[name].animate.set_color(farbe)]
                elif name not in fertig:
                    animationen += [graph.animate.set_stroke(GRAPH, width=3.5, opacity=0.3), namen[name].animate.set_color(TEXT_SCHWACH)]
                else:
                    animationen += [graph.animate.set_stroke(width=3.5, opacity=0.3)]
            return animationen

        # ---------- Idee ----------
        idee = self.tafel(
            text("waagrechte Tangente", groesse=44, gewicht=BOLD),
            text("↔", groesse=44, farbe=TEXT_LEISE),
            text("Nullstelle der Ableitung", groesse=44, gewicht=BOLD),
            abstand=0.3,
        )
        with self.sprich(
            "5 Graphen, 2 Funktionen mit ihren Ableitungen und ein Graph zu viel. "
            "Der Schlüssel: Wo eine Funktion eine waagrechte Tangente hat, hat ihre Ableitung eine Nullstelle."
        ):
            self.warte_bis(0.45)
            self.play(auftritt(idee[0]), run_time=0.5)
            self.warte_bis(0.8)
            self.play(FadeIn(idee[1:]), run_time=0.5)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Punkt nutzen ----------
        kopf1 = text("Gegebenen Punkt nutzen", groesse=S_SCHRITT, gewicht=SEMIBOLD)
        angabe = formel("g(0)=1")
        grund1 = text("nur c schneidet die y-Achse bei 1", farbe=TEXT_LEISE)
        ergebnis1 = formel("g=c", groesse=S_GROSS, farbe=HERVOR)
        block1 = self.tafel(kopf1, angabe, grund1, ergebnis1, abstand=0.5)
        ort = achsen.c2p(0, 1)
        punkt = Dot(ort, color=HERVOR, radius=0.12)
        with self.sprich("Zuerst der gegebene Punkt: g von 0 ist 1."):
            self.play(auftritt(kopf1), FadeIn(angabe), run_time=0.6)
            self.play(GrowFromCenter(punkt), welle(ort, HERVOR), run_time=0.6)
        with self.sprich("Nur Graph c schneidet die y-Achse bei 1. Also ist g gleich c."):
            self.play(*zeige("c"), FadeIn(grund1), run_time=0.8)
            self.warte_bis(0.65)
            self.play(auftritt(ergebnis1), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(punkt), run_time=0.4)

        # ---------- Ableitung von g ----------
        kopf2 = reihe(
            text("Ableitung zu", groesse=S_SCHRITT, gewicht=SEMIBOLD), formel("c", groesse=44, farbe=HERVOR),
            text("suchen", groesse=S_SCHRITT, gewicht=SEMIBOLD), grundlinie=True, abstand=0.18,
        )
        zeilen2 = VGroup(
            text("c: waagrecht bei −1 und 1", groesse=36),
            text("Ableitung: dort Nullstellen", groesse=36),
            text("c steigt dazwischen: positiv", groesse=36),
        ).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        ergebnis2 = formel("g'=d", groesse=S_GROSS, farbe=HERVOR)
        block2 = self.tafel(kopf2, zeilen2, ergebnis2, abstand=0.55)
        lote = [self.senkrechte(achsen, x) for x in (-1, 1)]
        with self.sprich("c hat waagrechte Tangenten bei minus 1 und bei 1."):
            self.play(auftritt(kopf2), *[Create(lot) for lot in lote], FadeIn(zeilen2[0]), run_time=0.8)
        with self.sprich("Die Ableitung braucht dort Nullstellen. Dazwischen steigt c, also muss sie dort positiv sein."):
            self.play(FadeIn(zeilen2[1]), run_time=0.5)
            self.warte_bis(0.45)
            self.play(FadeIn(zeilen2[2]), run_time=0.5)
        with self.sprich("Das passt nur zu d."):
            self.play(*zeige("c", "d"), auftritt(ergebnis2), run_time=0.8)
        self.play(FadeOut(block2, shift=0.25 * UP), *[FadeOut(lot) for lot in lote], run_time=0.4)

        # ---------- f und f' ----------
        kopf3 = text("Das zweite Paar", groesse=S_SCHRITT, gewicht=SEMIBOLD)
        zeilen3 = VGroup(
            text("b: waagrecht bei 0", groesse=36),
            text("a: Nullstelle bei 0", groesse=36),
            text("b fällt links: a negativ", groesse=36),
        ).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        ergebnis3 = formel(r"f=b,\quad f'=a", groesse=S_GROSS, farbe=BLAU)
        block3 = self.tafel(kopf3, zeilen3, ergebnis3, abstand=0.55)
        lot0 = self.senkrechte(achsen, 0, BLAU)
        with self.sprich("Bleiben a, b und e. Die Parabel b hat bei 0 eine waagrechte Tangente, die Gerade a hat dort ihre Nullstelle."):
            self.play(auftritt(kopf3), *zeige("a", "b", "e", farbe=GRAPH, fertig=("c", "d")), run_time=0.8)
            self.warte_bis(0.3)
            self.play(FadeIn(zeilen3[0]), Create(lot0), run_time=0.6)
            self.warte_bis(0.7)
            self.play(FadeIn(zeilen3[1]), run_time=0.5)
        with self.sprich("Links fällt b, und a ist dort negativ. Also f gleich b, f Strich gleich a. e bleibt übrig."):
            self.play(FadeIn(zeilen3[2]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(*zeige("a", "b", farbe=BLAU, fertig=("c", "d")), auftritt(ergebnis3), run_time=0.8)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(lot0), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            text("gegebenen Punkt nutzen", groesse=36),
            text("waagrecht ↔ Nullstelle", groesse=36),
            text("steigt ↔ positiv, fällt ↔ negativ", groesse=36),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: gegebenen Punkt nutzen, waagrechte Tangenten mit Nullstellen abgleichen "
            "und mit dem Vorzeichen prüfen."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.35, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
