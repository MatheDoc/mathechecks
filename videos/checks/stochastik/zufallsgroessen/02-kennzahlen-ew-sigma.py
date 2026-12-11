"""Check 02 – Erwartungswert und Standardabweichung einer Zufallsgröße berechnen.

Kernidee: E(X) ist die mit den Wahrscheinlichkeiten gewichtete Summe der Werte; σ(X) gewichtet ebenso die quadrierten
Abweichungen vom Erwartungswert und zieht danach die Wurzel. Bei n Durchführungen erwartet man n · E(X).
Beispiel: Musterbeispiel des Checks (Onlineshop, Gewinn −5 / 8 / 12 € mit 0,1 / 0,3 / 0,6, 2 000 Bestellungen),
gleiche Zahlen.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write

from mcvideo import (
    MCSzene, Verteilungstabelle, auftritt, aufzaehlung, betrag, formel, reihe, text, untereinander,
)
from mcvideo.theme import HERVOR, TEXT, TEXT_LEISE

G = 48


def titel(inhalt: str):
    return text(inhalt, groesse=40, gewicht=BOLD)


def notiz(inhalt: str):
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.0)
        tab = Verteilungstabelle(["-5", "8", "12"], ["0{,}1", "0{,}3", "0{,}6"], groesse=46, spaltenbreite=2.1)
        namen = VGroup(*[
            text(name, groesse=24, farbe=TEXT_LEISE).next_to(tab.zelle(1, j), DOWN, buff=0.45)
            for j, name in enumerate(("Rücksendung", "Standard", "Express"))
        ])
        self.auf_buehne(VGroup(tab, namen))
        self.add(karte)

        self.einstieg(
            "Wie berechnest du Erwartungswert", "und Standardabweichung?",
            bild=tab.aufbau(),
        )

        # ---------- Erwartungswert ----------
        t_e = titel("Erwartungswert")
        e1 = formel("E(X)", "=", r"(-5)\cdot 0{,}1", "+", r"8\cdot 0{,}3", "+", r"12\cdot 0{,}6", groesse=G)
        e2 = formel("=", r"-0{,}5+2{,}4+7{,}2", groesse=G)
        e3 = formel("=", "9{,}1", groesse=G)
        e3[1].set_color(HERVOR)
        n_e = notiz("Wert mal Wahrscheinlichkeit, alles addieren")
        rechnung_e = untereinander(e1, e2, e3, abstand=0.4)
        block_e = self.tafel(t_e, n_e, rechnung_e, abstand=0.55)
        with self.sprich(
            "Ein Onlineshop verdient an einer Bestellung 8 oder 12 Euro, je nach Versand. "
            "Bei einer Rücksendung verliert er 5 Euro. X ist der Gewinn pro Bestellung."
        ):
            self.play(FadeIn(namen, shift=0.15 * UP), run_time=0.7)
            self.warte_bis(0.6)
            self.play(tab.betone(0), namen[0].animate.set_color(TEXT), run_time=0.7)
            self.play(namen[0].animate.set_color(TEXT_LEISE), run_time=0.3)
        with self.sprich(
            "Der Erwartungswert: Jeden Wert mal seine Wahrscheinlichkeit, dann alles addieren. "
            "Minus 5 mal 0,1 plus 8 mal 0,3 plus 12 mal 0,6. Das ergibt 9,1."
        ):
            self.play(auftritt(t_e), auftritt(n_e), run_time=0.6)
            self.warte_bis(0.3)
            self.play(FadeIn(VGroup(e1[0], e1[1])), run_time=0.4)
            for j, teil in enumerate((2, 4, 6)):
                farben = {(z, k): (HERVOR if k == j else TEXT) for z in (0, 1) for k in range(3)}
                self.play(
                    tab.faerbe(farben), TransformFromCopy(tab.spalte(j), e1[teil]),
                    *([FadeIn(e1[teil - 1])] if teil > 2 else []), run_time=0.7,
                )
                self.warte_bis(0.45 + 0.12 * j)
            self.play(tab.faerbe({(z, k): TEXT for z in (0, 1) for k in range(3)}), FadeIn(e2, shift=0.2 * UP),
                      run_time=0.6)
            self.warte_bis(0.88)
            self.play(auftritt(e3), run_time=0.5)
        self.wait(0.2)
        with self.sprich("Im Mittel verdient der Shop also 9,10 Euro pro Bestellung."):
            self.play(e3[1].animate(rate_func=lambda a: 1 - abs(2 * a - 1)).scale(1.25), run_time=0.8)
        self.wait(0.3)

        # ---------- Standardabweichung ----------
        merke = formel("E(X)", "=", "9{,}1", groesse=44)
        merke[2].set_color(HERVOR)
        self.oben_auf_tafel(merke)
        t_s = titel("Standardabweichung")

        def abweichung(x: str, p: str, ergebnis: str):
            zeile = formel(f"({x}-", "9{,}1", rf")^2\cdot {p}", "=", ergebnis, groesse=G)
            zeile[1].set_color(HERVOR)
            return zeile

        a1 = abweichung("-5", "0{,}1", "19{,}881")
        a2 = abweichung("8", "0{,}3", "0{,}363")
        a3 = abweichung("12", "0{,}6", "5{,}046")
        varianz = formel(r"\sigma^2(X)", "=", "25{,}29", groesse=G)
        sigma = formel(r"\sigma(X)", "=", r"\sqrt{25{,}29}\approx", "5{,}03", groesse=G)
        sigma[3].set_color(HERVOR)
        rechnung_s = untereinander(a1, a2, a3, varianz, abstand=0.38)
        sigma.next_to(rechnung_s, DOWN, buff=0.45)
        sigma.shift((varianz[1].get_x() - sigma[1].get_x()) * RIGHT)
        n_v = notiz("Varianz").next_to(varianz, LEFT, buff=0.5)
        self.tafel(t_s, VGroup(rechnung_s, sigma, n_v), unter=merke, abstand=0.5)
        with self.sprich(
            "Für die Standardabweichung nehmen wir die Abweichungen vom Erwartungswert, "
            "quadrieren sie und gewichten sie mit den Wahrscheinlichkeiten."
        ):
            self.play(
                FadeOut(VGroup(t_e, n_e, e1, e2), shift=0.25 * UP), FadeOut(e3[0]),
                TransformFromCopy(e3[1], merke[2]), FadeIn(merke[:2]), run_time=0.7,
            )
            self.remove(e3[1])
            self.play(auftritt(t_s), run_time=0.5)
            for j, zeile in enumerate((a1, a2, a3)):
                farben = {(z, k): (HERVOR if k == j else TEXT) for z in (0, 1) for k in range(3)}
                self.play(
                    tab.faerbe(farben), TransformFromCopy(merke[2], zeile[1]),
                    Write(VGroup(zeile[0], zeile[2], zeile[3], zeile[4])), run_time=0.9,
                )
        self.wait(0.2)
        with self.sprich(
            "Die Summe, 25,29, heißt Varianz. Die Wurzel daraus ist die Standardabweichung: rund 5,03 Euro."
        ):
            self.play(tab.faerbe({(z, k): TEXT for z in (0, 1) for k in range(3)}), auftritt(varianz), run_time=0.6)
            self.play(FadeIn(n_v), run_time=0.4)
            self.warte_bis(0.45)
            self.play(Write(sigma), run_time=0.9)
        self.wait(0.4)

        # ---------- Hochrechnung ----------
        t_h = titel("Bei 2 000 Bestellungen")
        h1 = betrag(r"2\,000\cdot", "9{,}1", "=", r"18\,200", groesse=G)
        h1[0][1].set_color(HERVOR)
        n_h = notiz("bei n Durchführungen: n · E(X)")
        self.tafel(t_h, h1, n_h, unter=merke, abstand=0.55)
        with self.sprich("Und bei 2.000 Bestellungen? Wir erwarten 2.000 mal 9,1, also 18.200 Euro Gewinn."):
            self.play(FadeOut(VGroup(t_s, rechnung_s, sigma, n_v), shift=0.25 * UP), auftritt(t_h), run_time=0.6)
            self.warte_bis(0.35)
            self.play(FadeIn(h1[0][0]), TransformFromCopy(merke[2], h1[0][1]), run_time=0.8)
            self.warte_bis(0.7)
            self.play(FadeIn(VGroup(h1[0][2], h1[0][3], h1[1]), shift=0.2 * LEFT), auftritt(n_h), run_time=0.6)
        self.wait(0.4)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie) -> VGroup:
            return VGroup(text(was, groesse=32, gewicht=BOLD), wie).arrange(DOWN, buff=0.15, aligned_edge=LEFT)

        uebersicht = aufzaehlung(
            punkt("Erwartungswert", formel(r"E(X)=\sum x_i\cdot P(X=x_i)", groesse=42)),
            punkt("Standardabweichung", formel(r"\sigma(X)=\sqrt{\sum (x_i-E(X))^2\cdot P(X=x_i)}", groesse=42)),
            punkt("Varianz", text("Ausdruck unter der Wurzel", groesse=30, farbe=TEXT_LEISE)),
            punkt("Bei n Durchführungen", formel(r"n\cdot E(X)", groesse=42)),
            abstand=0.45,
        )
        self.tafel(uebersicht)
        self.play(FadeOut(VGroup(merke, t_h, h1, n_h), shift=0.25 * UP), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Erwartungswert heißt Wert mal Wahrscheinlichkeit, alles addieren. "
            "Die Standardabweichung macht dasselbe mit den quadrierten Abweichungen, dann kommt die Wurzel. "
            "Und bei n Durchführungen erwartest du n mal E von X."
        ):
            for i, anteil in enumerate((0.0, 0.3, 0.55, 0.75)):
                self.warte_bis(anteil)
                self.play(auftritt(uebersicht[i]), run_time=0.5)
        self.wait(1.5)
