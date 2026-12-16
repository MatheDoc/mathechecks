"""Check 02 – Polynome ableiten.

Kernidee: Exponent nach vorn, Exponent um 1 kleiner, und das Summand für Summand.
Beispiel: f(x) = 0,5x^4 - 2x^3 + 3x - 7 und g(x) = -(x^2 - 1)(x - 2), unverändert aus dem Musterbeispiel.
"""
from manim import BOLD, DOWN, RIGHT, SEMIBOLD, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, untereinander
from mcvideo.theme import HERVOR, S_GROSS, S_SCHRITT, TEXT_LEISE


def gross(*tex: str) -> object:
    """Formel in der Größe der Tafel ohne tragendes Bild."""
    return formel(*tex, groesse=54)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=2.5)
        regel = self.auf_buehne(formel(r"(x^n)'=n\cdot x^{n-1}", groesse=72))
        self.add(karte)

        self.einstieg(
            "Wie leitest du", "ganzrationale", "Funktionen ab?",
            bild=[Write(regel)],
        )

        # ---------- Potenzregel ----------
        titel = text("Potenzregel", groesse=S_SCHRITT, gewicht=SEMIBOLD)
        vorher = formel("x^4", groesse=S_GROSS)
        pfeil = formel(r"\to", groesse=S_GROSS)
        nachher = formel("4x^3", groesse=S_GROSS)
        beispiel = reihe(vorher, pfeil, nachher, abstand=0.5)
        nachher[0][0].set_color(HERVOR)
        nachher[0][2].set_color(HERVOR)
        merke = VGroup(
            text("Exponent nach vorn,", farbe=TEXT_LEISE),
            text("Exponent um 1 kleiner", farbe=TEXT_LEISE),
        ).arrange(DOWN, buff=0.2)
        block = self.tafel(titel, beispiel, merke, abstand=0.7)

        with self.sprich(
            "Die Potenzregel: Der Exponent kommt als Faktor nach vorn, und der Exponent wird um 1 kleiner. "
            "Aus x hoch 4 wird 4 x hoch 3."
        ):
            self.play(auftritt(titel), run_time=0.5)
            self.play(FadeIn(vorher), run_time=0.4)
            self.warte_bis(0.2)
            self.play(vorher[0][1].animate.set_color(HERVOR), run_time=0.3)
            self.play(
                FadeIn(pfeil), FadeIn(nachher[0][1]), TransformFromCopy(vorher[0][1], nachher[0][0]), run_time=0.9,
            )
            self.play(FadeIn(merke[0]), run_time=0.3)
            self.warte_bis(0.5)
            self.play(TransformFromCopy(vorher[0][1], nachher[0][2]), run_time=0.8)
            self.play(FadeIn(merke[1]), run_time=0.3)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Summe ----------
        term = self.oben_auf_tafel(gross(r"f(x)=0{,}5x^4-2x^3+3x-7"))
        zeilen = untereinander(
            gross(r"0{,}5x^4", r"\to", r"0{,}5\cdot 4x^3=", r"2x^3"),
            gross(r"-2x^3", r"\to", r"-2\cdot 3x^2=", r"-6x^2"),
            gross(r"3x", r"\to", r"3"),
            gross(r"-7", r"\to", r"0"),
            an=r"\to",
        )
        for zeile in zeilen:
            zeile[-1].set_color(HERVOR)
        ergebnis = gross(r"f'(x)=", r"2x^3-6x^2+3")
        ergebnis[1].set_color(HERVOR)
        self.tafel(zeilen, ergebnis, abstand=0.7, unter=term)

        with self.sprich("Bei einer Summe leiten wir jeden Summanden einzeln ab."):
            self.play(Write(term), run_time=1.4)
        with self.sprich("Der Faktor davor bleibt stehen: 0,5 mal 4 ist 2, also 2 x hoch 3."):
            self.play(FadeIn(zeilen[0][:2]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(zeilen[0][2:]), run_time=1.2)
        with self.sprich("Minus 2 mal 3 ergibt minus 6 x Quadrat."):
            self.play(FadeIn(zeilen[1][:2]), run_time=0.5)
            self.play(Write(zeilen[1][2:]), run_time=1.2)
        with self.sprich("Aus 3x wird 3. Und die Konstante minus 7 fällt weg."):
            self.play(FadeIn(zeilen[2]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(FadeIn(zeilen[3]), run_time=0.6)
        with self.sprich("Zusammen: 2 x hoch 3 minus 6 x Quadrat plus 3."):
            self.play(Write(ergebnis), run_time=1.4)
        self.play(FadeOut(term, zeilen, ergebnis, shift=0.25 * UP), run_time=0.4)

        # ---------- Produkt ----------
        titel2 = text("Produkt: erst ausmultiplizieren", groesse=S_SCHRITT, gewicht=SEMIBOLD)
        produkt = untereinander(
            gross(r"g(x)", "=", r"-(x^2-1)(x-2)"),
            gross("=", r"-(x^3-2x^2-x+2)"),
            gross("=", r"-x^3+2x^2+x-2"),
        )
        ableitung = gross(r"g'(x)=", r"-3x^2+4x+1")
        ableitung[1].set_color(HERVOR)
        block3 = self.tafel(titel2, produkt, ableitung, abstand=0.7)

        with self.sprich("Steht da ein Produkt, multiplizieren wir zuerst aus."):
            self.play(auftritt(titel2), Write(produkt[0]), run_time=1.2)
            self.warte_bis(0.45)
            self.play(FadeIn(produkt[1], shift=0.15 * DOWN), run_time=0.6)
            self.play(FadeIn(produkt[2], shift=0.15 * DOWN), run_time=0.6)
        with self.sprich("Dann wieder Summand für Summand: minus 3 x Quadrat plus 4x plus 1."):
            self.warte_bis(0.3)
            self.play(Write(ableitung), run_time=1.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            text("Produkte ausmultiplizieren", groesse=38),
            text("Exponent nach vorn", groesse=38),
            text("Exponent um 1 verkleinern", groesse=38),
            text("Summand für Summand", groesse=38, gewicht=BOLD),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Produkte erst ausmultiplizieren. Dann Exponent nach vorn, Exponent um 1 verkleinern, "
            "und das Summand für Summand."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.35, 0.55, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)

