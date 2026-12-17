"""Check 06 – Nullstellen ohne pq-Formel.

Kernidee: Die Form des Terms bestimmt den schnellsten Weg zu den Nullstellen.
Beispiel: die vier Terme a–d aus dem Musterbeispiel, unverändert; je Fall dasselbe Muster (Term, Weg, Nullstellen).
"""
from manim import BOLD, DOWN, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, NumberLine, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, text, untereinander, welle
from mcvideo.theme import ACHSE, HERVOR, S_GROSS, TEXT_LEISE


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.6))
        strahl = NumberLine(
            x_range=[-6, 8, 1], length=7.2, color=ACHSE, stroke_width=3, include_numbers=True, font_size=28,
            numbers_to_include=range(-6, 9, 2),
        )
        name_x = formel("x", groesse=34, farbe=ACHSE).next_to(strahl.get_end(), UP, buff=0.15)
        term = formel(r"f(x)=3(x+2)(x-5)", groesse=54)
        bild = VGroup(term, VGroup(strahl, name_x)).arrange(DOWN, buff=0.75)
        self.auf_buehne(bild)
        self._strahl, self._term, self._punkte = strahl, term, VGroup()

        self.einstieg(
            "Wie findest du Nullstellen", "ohne pq-Formel?",
            bild=[Create(strahl), FadeIn(name_x), Write(term)],
        )

        # ---------- Faktorisierte Form ----------
        titel = text("Faktorisierte Form: ablesen", farbe=TEXT_LEISE)
        regel = text("Ein Produkt ist 0,\nwenn ein Faktor 0 ist.")
        z1 = formel(r"x+2=0\quad\text{oder}\quad x-5=0")
        erg = formel(r"x_1=-2,\quad x_2=5", groesse=54, farbe=HERVOR)
        block = self.tafel(titel, regel, z1, erg, abstand=0.5)
        with self.sprich(
            "Steht der Term in faktorisierter Form, hilft der Satz vom Nullprodukt: "
            "Ein Produkt ist 0, wenn ein Faktor 0 ist."
        ):
            self.play(auftritt(titel), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(regel), run_time=0.5)
        with self.sprich("Also x plus 2 gleich 0 oder x minus 5 gleich 0. Die Nullstellen lesen wir ab: minus 2 und 5."):
            self.play(Write(z1), run_time=1.2)
            self.warte_bis(0.65)
            self.play(Write(erg), *self._zeige(-2, 5), run_time=0.9)
        self._wechsel(block, r"g(x)=0{,}5(x-3)^2-8")

        # ---------- Scheitelpunktform ----------
        titel = text("Scheitelpunktform: Wurzel ziehen", farbe=TEXT_LEISE)
        s1 = formel(r"0{,}5(x-3)^2-8", "=", "0")
        s2 = formel(r"(x-3)^2", "=", "16")
        s3 = formel(r"x-3", "=", r"\pm 4")
        rechnung = untereinander(s1, s2, s3, abstand=0.35)
        erg = formel(r"x_1=-1,\quad x_2=7", groesse=54, farbe=HERVOR)
        block = self.tafel(titel, rechnung, erg, abstand=0.5)
        with self.sprich(
            "Bei der Scheitelpunktform lösen wir nach dem Quadrat auf: plus 8, dann durch 0,5. "
            "Die Klammer zum Quadrat ist 16."
        ):
            self.play(auftritt(titel), Write(s1), run_time=1.2)
            self.warte_bis(0.75)
            self.play(Write(s2), run_time=0.8)
        with self.sprich("Beim Wurzelziehen gibt es zwei Lösungen: x minus 3 ist plus 4 oder minus 4. Also minus 1 und 7."):
            self.warte_bis(0.25)
            self.play(Write(s3), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(erg), *self._zeige(-1, 7), run_time=0.9)
        self._wechsel(block, r"h(x)=2x^2+10x")

        # ---------- Kein Absolutglied ----------
        titel = text("Kein Absolutglied: x ausklammern", farbe=TEXT_LEISE)
        a1 = formel(r"2x^2+10x", "=", "0")
        a2 = formel(r"2x\cdot(x+5)", "=", "0")
        rechnung = untereinander(a1, a2, abstand=0.35)
        erg = formel(r"x_1=-5,\quad x_2=0", groesse=54, farbe=HERVOR)
        block = self.tafel(titel, rechnung, erg, abstand=0.5)
        with self.sprich(
            "Fehlt die Zahl ohne x, das Absolutglied, klammern wir x aus: 2 x mal Klammer x plus 5. "
            "Wieder ein Produkt. Eine Nullstelle ist 0, die andere minus 5."
        ):
            self.play(auftritt(titel), Write(a1), run_time=1.2)
            self.warte_bis(0.35)
            self.play(Write(a2), run_time=1)
            self.warte_bis(0.75)
            self.play(Write(erg), *self._zeige(-5, 0), run_time=0.9)
        self._wechsel(block, r"k(x)=4x^2-36")

        # ---------- Kein x-Glied ----------
        titel = text("Kein x-Glied: nach x² auflösen", farbe=TEXT_LEISE)
        w1 = formel(r"4x^2-36", "=", "0")
        w2 = formel(r"x^2", "=", "9")
        rechnung = untereinander(w1, w2, abstand=0.35)
        erg = formel(r"x_1=-3,\quad x_2=3", groesse=54, farbe=HERVOR)
        hinweis = text("x² = negative Zahl: keine Nullstelle", farbe=TEXT_LEISE)
        block = self.tafel(titel, rechnung, erg, hinweis, abstand=0.5)
        with self.sprich(
            "Fehlt das Glied mit x, lösen wir nach x Quadrat auf: x Quadrat gleich 9. "
            "Die Wurzel liefert wieder zwei Lösungen, minus 3 und 3."
        ):
            self.play(auftritt(titel), Write(w1), run_time=1.2)
            self.warte_bis(0.4)
            self.play(Write(w2), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(erg), *self._zeige(-3, 3), run_time=0.9)
        with self.sprich("Stünde dort eine negative Zahl, gäbe es keine Nullstelle."):
            self.play(auftritt(hinweis), run_time=0.5)
        self.play(FadeOut(block, shift=0.25 * UP), FadeOut(self._punkte), FadeOut(self._term), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (formel("a(x-x_1)(x-x_2)", groesse=38), text("ablesen")),
            (formel("a(x-d)^2+e", groesse=38), text("nach dem Quadrat\nauflösen")),
            (formel("ax^2+bx", groesse=38), text("x ausklammern")),
            (formel("ax^2+c", groesse=38), text("nach x² auflösen")),
            (text("sonst", gewicht=BOLD), text("pq-Formel")),
            abstand=0.45,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Die Form entscheidet über den schnellsten Weg. Faktorisiert: ablesen. Scheitelpunktform: "
            "nach dem Quadrat auflösen. Ohne Absolutglied: ausklammern. Ohne x-Glied: nach x Quadrat auflösen. "
            "Und in allen anderen Fällen hilft die pq-Formel."
        ):
            for zeile, beginn in zip(liste, (0.2, 0.36, 0.52, 0.66, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)

    def _zeige(self, *stellen: float) -> list:
        """Markiert die Nullstellen auf dem Zahlenstrahl."""
        orte = [self._strahl.n2p(x) for x in stellen]
        self._punkte = VGroup(*[Dot(ort, color=HERVOR, radius=0.13) for ort in orte])
        return [*[GrowFromCenter(p) for p in self._punkte], *[welle(ort, HERVOR) for ort in orte]]

    def _wechsel(self, block: VGroup, tex: str) -> None:
        """Räumt die Rechnung ab und zeigt den nächsten Term über dem Zahlenstrahl."""
        neu = formel(tex, groesse=54).scale(self._term.height / formel("f(x)", groesse=54).height)
        neu.move_to(self._term)
        self.play(FadeOut(block, shift=0.25 * UP), FadeOut(self._punkte), FadeOut(self._term), FadeIn(neu), run_time=0.5)
        self._term = neu
