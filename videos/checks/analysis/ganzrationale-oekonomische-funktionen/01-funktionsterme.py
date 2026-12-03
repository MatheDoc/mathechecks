"""Check 01 – Funktionsgleichungen ökonomischer Funktionen aufstellen.

Kernidee: Zwei Gleichungen verbinden die vier Funktionen, E(x) = p(x) · x und G(x) = E(x) − K(x);
die gesuchte Funktion ergibt sich durch Umstellen (beim Abziehen die ganze Klammer).
Beispiel: Musterbeispiel des Checks (Polypol: E und G gegeben, Monopol: p und K gegeben, zum Schluss p aus E
durch Division). Abweichung: p(x) = -4x + 84 statt -6x + 84, damit sich in G keine x²-Glieder zufällig aufheben. Die übrigen Kombinationen des Trainings folgen denselben Umstellungen.
"""
from manim import BOLD, DOWN, UP, FadeIn, FadeOut, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle
from mcvideo.theme import HERVOR, TEXT_LEISE

G_BUEHNE = 64
G_RECHNUNG = 56
G_GEGEBEN = 46


def k(x: float) -> float:
    return 0.5 * x**3 - 6 * x**2 + 30 * x + 48


# Musterbeispiel nachrechnen
for _x in (0.0, 1.0, 2.5, 7.0):
    _g_poly = -0.5 * _x**3 + 6 * _x**2 + 2 * _x - 48
    assert abs(32 * _x - _g_poly - k(_x)) < 1e-9
    _e_mono = (-4 * _x + 84) * _x
    assert abs(_e_mono - (-4 * _x**2 + 84 * _x)) < 1e-9
    assert abs(_e_mono - k(_x) - (-0.5 * _x**3 + 2 * _x**2 + 54 * _x - 48)) < 1e-9


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 30):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def gesucht(*tex: str, teil: int = 0):
    """Formel, deren erster Teil (die gesuchte Funktion) orange ist."""
    zeile = formel(*tex, groesse=G_RECHNUNG)
    zeile[teil].set_color(HERVOR)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.6)
        erloes = formel("E(x)", "=", "p(x)", r"\cdot", "x", groesse=G_BUEHNE)
        gewinn = formel("G(x)", "=", "E(x)", "-", "K(x)", groesse=G_BUEHNE)
        grund = self.auf_buehne(VGroup(erloes, gewinn).arrange(DOWN, buff=0.55))
        self.add(karte)

        self.einstieg(
            "Wie stellst du ökonomische", "Funktionen auf?",
            bild=[Write(erloes), Write(gewinn)],
        )

        # ---------- Idee ----------
        idee = self.tafel(
            reihe(*[formel(f, groesse=64) for f in "pEKG"], abstand=0.8),
            text("2 bekannt, 2 gesucht", groesse=48, gewicht=BOLD, farben={"2 gesucht": HERVOR}),
            abstand=0.6,
        )
        with self.sprich(
            "Zwei Gleichungen verbinden die vier Funktionen: Erlös ist Preis mal Menge, Gewinn ist Erlös minus Kosten. "
            "Kennst du zwei, stellst du nach den anderen um."
        ):
            self.play(welle(erloes.get_center(), HERVOR), erloes.animate(rate_func=lambda a: 4 * a * (1 - a)).scale(1.12),
                      run_time=0.9)
            self.warte_bis(0.3)
            self.play(welle(gewinn.get_center(), HERVOR), gewinn.animate(rate_func=lambda a: 4 * a * (1 - a)).scale(1.12),
                      run_time=0.9)
            self.warte_bis(0.62)
            self.play(auftritt(idee[0]), run_time=0.5)
            self.play(auftritt(idee[1]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Polypol ----------
        e_poly = formel(r"E(x)=32x", groesse=G_GEGEBEN, farbe=TEXT_LEISE)
        g_poly = formel(r"G(x)=-0{,}5x^3+6x^2+2x-48", groesse=G_GEGEBEN, farbe=TEXT_LEISE)
        preis = gesucht(r"p(x)", r"=32")
        umgestellt = gesucht(r"K(x)", r"=E(x)-G(x)")
        eingesetzt = formel(r"=32x", r"-(", r"-0{,}5x^3+6x^2+2x-48", r")", groesse=G_RECHNUNG)
        eingesetzt[1].set_color(HERVOR)
        eingesetzt[3].set_color(HERVOR)
        aufgeloest = formel(r"=32x", r"+0{,}5x^3-6x^2-2x+48", groesse=G_RECHNUNG)
        aufgeloest[1].set_color(HERVOR)
        kosten = gesucht(r"K(x)", r"=0{,}5x^3-6x^2+30x+48")
        poly = self.tafel(titel("Angebotspolypol"), e_poly, g_poly, preis, umgestellt, eingesetzt, aufgeloest, kosten,
                          abstand=0.3)
        with self.sprich(
            "Im Polypol ist E eine Gerade, etwa 32 x. Der Preis ist ihre Steigung: p von x gleich 32."
        ):
            self.play(auftritt(poly[0]), run_time=0.4)
            self.play(auftritt(VGroup(e_poly, g_poly)), run_time=0.5)
            self.warte_bis(0.55)
            self.play(Write(preis), welle(erloes[2].get_center(), HERVOR), run_time=0.8)
        with self.sprich(
            "Für die Kosten stellen wir um: K gleich E minus G. "
            "Das Minus vor der Klammer dreht alle Vorzeichen um, auch das der 48."
        ):
            self.play(Write(umgestellt), welle(gewinn[4].get_center(), HERVOR), run_time=0.9)
            self.warte_bis(0.38)
            self.play(Write(eingesetzt), run_time=1.0)
            self.warte_bis(0.62)
            self.play(Write(aufgeloest), run_time=1.0)
        with self.sprich("Zusammengefasst: 0,5 x hoch 3 minus 6 x Quadrat plus 30 x plus 48."):
            self.play(Write(kosten), run_time=1.1)
        self.wait(0.3)
        self.play(FadeOut(poly, shift=0.25 * UP), run_time=0.4)

        # ---------- Monopol ----------
        p_mono = formel(r"p(x)=-4x+84", groesse=G_GEGEBEN, farbe=TEXT_LEISE)
        k_mono = formel(r"K(x)=0{,}5x^3-6x^2+30x+48", groesse=G_GEGEBEN, farbe=TEXT_LEISE)
        erl = gesucht(r"E(x)", r"=(-4x+84)\cdot x")
        erl2 = formel(r"=-4x^2+84x", groesse=G_RECHNUNG)
        gew1 = formel(r"G(x)", r"=-4x^2+84x", groesse=G_RECHNUNG)
        gew1b = formel(r"-(", r"0{,}5x^3-6x^2+30x+48", r")", groesse=G_RECHNUNG)
        gew1[0].set_color(HERVOR)
        gew1b[0].set_color(HERVOR)
        gew1b[2].set_color(HERVOR)
        gew3 = gesucht(r"G(x)", r"=-0{,}5x^3+2x^2+54x-48")
        mono = self.tafel(titel("Angebotsmonopol"), p_mono, k_mono, erl, erl2, gew1, gew1b, gew3, abstand=0.3)
        with self.sprich(
            "Im Monopol fällt der Preis mit der Menge. Erlös ist p mal x: eine Parabel."
        ):
            self.play(auftritt(mono[0]), run_time=0.4)
            self.play(auftritt(VGroup(p_mono, k_mono)), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(erl), welle(erloes[2].get_center(), HERVOR), run_time=1.0)
            self.play(Write(erl2), run_time=0.7)
        with self.sprich(
            "Gewinn ist E minus K, wieder mit Klammer. Dann fassen wir gleiche Potenzen zusammen."
        ):
            self.play(Write(gew1), Write(gew1b), welle(gewinn.get_center(), HERVOR), run_time=1.2)
            self.warte_bis(0.55)
            self.play(Write(gew3), run_time=1.0)
        self.wait(0.3)
        self.play(FadeOut(mono, shift=0.25 * UP), run_time=0.4)

        # ---------- Rückweg: p aus E ----------
        rueck = self.tafel(
            titel("Preis aus dem Erlös"),
            formel(r"E(x)=-4x^2+84x", groesse=G_GEGEBEN, farbe=TEXT_LEISE),
            gesucht(r"p(x)", r"=\frac{E(x)}{x}=\frac{-4x^2+84x}{x}"),
            formel(r"=-4x+84", groesse=G_RECHNUNG),
            abstand=0.45,
        )
        with self.sprich("Ist E gegeben, teilst du durch x und erhältst den Preis."):
            self.play(auftritt(rueck[0]), auftritt(rueck[1]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(rueck[2]), welle(erloes.get_center(), HERVOR), run_time=1.0)
            self.play(Write(rueck[3]), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(rueck, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def regel(tex: str):
            return formel(tex, groesse=48)

        punkte = aufzaehlung(
            (stichwort("Erlös"), regel(r"E(x)=p(x)\cdot x")),
            (stichwort("Preis"), regel(r"p(x)=\frac{E(x)}{x}")),
            (stichwort("Gewinn"), regel(r"G(x)=E(x)-K(x)")),
            (stichwort("Kosten"), regel(r"K(x)=E(x)-G(x)")),
            (stichwort("Erlös"), regel(r"E(x)=G(x)+K(x)")),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Erlös ist Preis mal Menge, Preis ist Erlös durch Menge. "
            "Gewinn ist Erlös minus Kosten, umgestellt nach Kosten oder Erlös."
        ):
            for zeile, beginn in zip(punkte, (0.05, 0.25, 0.48, 0.7, 0.85)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
