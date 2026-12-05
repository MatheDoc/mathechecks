"""Check 02 – Kennzahlen des Marktgleichgewichts berechnen (linear).

Kernidee: Jede Kennzahl hat ihren Ansatz: Preise auf der y-Achse mit x = 0, die Sättigungsmenge mit p_N(x) = 0, das
Gleichgewicht mit p_N(x) = p_A(x), der Gleichgewichtspreis durch Einsetzen von x_G (Probe mit der anderen Funktion).
Beispiel: Musterbeispiel des Checks (p_N(x) = -2x + 42, p_A(x) = 1,5x + 14), ohne den Umsatz im Marktgleichgewicht,
den das Training nicht abfragt. Der Graph begleitet auf einer flachen Bühne, der berechnete Punkt leuchtet orange auf.
"""
from fractions import Fraction

from manim import BOLD, RIGHT, UP, UR, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, untereinander, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 22.5, 47


def p_n(x):
    return -2 * x + 42


def p_a(x):
    return Fraction(3, 2) * x + 14


X_S, X_G, P_G = 21, 8, 26
assert p_n(0) == 42 and p_a(0) == 14 and p_n(X_S) == 0
assert Fraction(42 - 14) / Fraction(7, 2) == X_G and p_n(X_G) == p_a(X_G) == P_G
A_ENDE = (Y_MAX - 1.5 - 14) / 1.5


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def merkmal(*teile):
    return reihe(*teile, abstand=0.2, grundlinie=True)


def leise(inhalt: str):
    return text(inhalt, groesse=36, farbe=TEXT_LEISE)


def leise_formel(tex: str):
    return formel(tex, groesse=44, farbe=TEXT_LEISE)


def ergebnis(symbol: str, wert: str, einheit: str):
    return reihe(formel(symbol + "=", groesse=54), formel(wert, groesse=54, farbe=HERVOR),
                 text(einheit, groesse=36, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True)


def umformung(links: str, rechts: str, schritt: str = ""):
    teile = [links, "=", rechts] + ([r"\quad|\," + schritt] if schritt else [])
    zeile = formel(*teile, groesse=50)
    if schritt:
        zeile[-1].set_color(TEXT_LEISE)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.6))
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 5), x_zahlen=(5, 10, 15, 20), y_zahlen=(20, 40), namen=("x", "p"),
        )
        self.achsen_ = achsen
        gerade_n = achsen.plot(p_n, x_range=[0, X_S], color=GRAPH, stroke_width=5)
        gerade_a = achsen.plot(lambda x: float(p_a(x)), x_range=[0, A_ENDE], color=GRAPH, stroke_width=5)
        name_n = formel("p_N", groesse=36).next_to(achsen.c2p(3, p_n(3)), UR, buff=0.1)
        name_a = formel("p_A", groesse=36).next_to(achsen.c2p(A_ENDE, float(p_a(A_ENDE))), RIGHT, buff=0.12)
        self.add(achsen)

        kopf = self.kopf(r"p_N(x)=-2x+42,\quad p_A(x)=1{,}5x+14")
        self.einstieg(
            "Wie berechnest du", "das Marktgleichgewicht?",
            bild=[*zeichnen(gerade_n), FadeIn(name_n), *zeichnen(gerade_a), FadeIn(name_a)],
            kopf=kopf,
        )

        # ---------- Höchstpreis und Mindestangebotspreis ----------
        ort_ph, ort_pm = achsen.c2p(0, 42), achsen.c2p(0, 14)
        punkt_ph = Dot(ort_ph, color=HERVOR, radius=0.1).set_z_index(3)
        punkt_pm = Dot(ort_pm, color=HERVOR, radius=0.1).set_z_index(3)
        preise = self.tafel(
            titel("y-Achsenabschnitte"),
            merkmal(leise("Stelle"), leise_formel("x=0"), leise("einsetzen")),
            legende(
                (text("Höchstpreis", groesse=38), ergebnis("p_N(0)", "42", "GE/ME")),
                (text("Mindestangebotspreis", groesse=38), ergebnis("p_A(0)", "14", "GE/ME")),
                abstand=0.45,
            ),
            abstand=0.45,
        )
        with self.sprich(
            "Höchstpreis und Mindestangebotspreis sind y-Achsenabschnitte, also setzen wir 0 ein. "
            "p N von 0 ist 42, p A von 0 ist 14, jeweils GE pro ME."
        ):
            self.play(auftritt(preise[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(preise[1]), run_time=0.5)
            self.warte_bis(0.55)
            self.play(GrowFromCenter(punkt_ph), welle(ort_ph, HERVOR), auftritt(preise[2][0]), run_time=0.7)
            self.warte_bis(0.78)
            self.play(GrowFromCenter(punkt_pm), welle(ort_pm, HERVOR), auftritt(preise[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(preise, shift=0.25 * UP), FadeOut(punkt_ph), FadeOut(punkt_pm), run_time=0.4)

        # ---------- Sättigungsmenge ----------
        ort_xs = achsen.c2p(X_S, 0)
        punkt_xs = Dot(ort_xs, color=HERVOR, radius=0.1).set_z_index(3)
        rechnung = untereinander(
            umformung(r"-2x+42", "0", "-42"),
            umformung(r"-2x", "-42", ":(-2)"),
        )
        saettigung = self.tafel(
            titel("Sättigungsmenge"),
            merkmal(leise("Nullstelle von"), leise_formel("p_N")),
            rechnung,
            ergebnis("x_S", "21", "ME"),
            abstand=0.45,
        )
        with self.sprich(
            "Die Sättigungsmenge ist die Nullstelle von p N. Wir setzen p N von x gleich 0 "
            "und lösen nach x auf: 21 ME."
        ):
            self.play(auftritt(saettigung[0]), auftritt(saettigung[1]), run_time=0.6)
            self.warte_bis(0.35)
            self.play(Write(rechnung[0]), run_time=0.9)
            self.play(Write(rechnung[1]), run_time=0.8)
            self.warte_bis(0.85)
            self.play(GrowFromCenter(punkt_xs), welle(ort_xs, HERVOR), auftritt(saettigung[3]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(saettigung, shift=0.25 * UP), FadeOut(punkt_xs), run_time=0.4)

        # ---------- Gleichgewichtsmenge ----------
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.1).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(X_G, 0), ort_g, color=HERVOR, stroke_width=3, dash_length=0.1)
        linie_y = DashedLine(achsen.c2p(0, P_G), ort_g, color=HERVOR, stroke_width=3, dash_length=0.1)
        rechnung = untereinander(
            umformung(r"-2x+42", r"1{,}5x+14", "+2x-14"),
            umformung(r"28", r"3{,}5x", r":3{,}5"),
        )
        menge = self.tafel(
            titel("Gleichgewichtsmenge"),
            merkmal(leise("gleichsetzen:"), leise_formel(r"p_N(x)=p_A(x)")),
            rechnung,
            ergebnis("x_G", "8", "ME"),
            abstand=0.45,
        )
        with self.sprich(
            "Im Gleichgewicht liefern beide Funktionen denselben Preis. Also setzen wir sie gleich "
            "und lösen nach x auf: Die Gleichgewichtsmenge ist 8 ME."
        ):
            self.play(auftritt(menge[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(GrowFromCenter(punkt_g), welle(ort_g, HERVOR), auftritt(menge[1]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Write(rechnung[0]), run_time=1.0)
            self.play(Write(rechnung[1]), run_time=0.8)
            self.warte_bis(0.85)
            self.play(Create(linie_x), auftritt(menge[3]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(menge, shift=0.25 * UP), run_time=0.4)

        # ---------- Gleichgewichtspreis ----------
        einsetzen = formel(r"p_N(8)=-2\cdot 8+42=26", groesse=50)
        probe = merkmal(leise("Probe:"), leise_formel(r"p_A(8)=1{,}5\cdot 8+14=26"))
        preis = self.tafel(
            titel("Gleichgewichtspreis"),
            merkmal(leise_formel("x_G"), leise("einsetzen")),
            einsetzen,
            probe,
            ergebnis("p_G", "26", "GE/ME"),
            abstand=0.45,
        )
        with self.sprich(
            "Den Gleichgewichtspreis liefert x G, eingesetzt in p N: 26 GE pro ME. "
            "p A liefert denselben Wert, das ist die Probe."
        ):
            self.play(auftritt(preis[0]), auftritt(preis[1]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(Write(einsetzen), run_time=1.0)
            self.warte_bis(0.4)
            self.play(Create(linie_y), welle(ort_g, HERVOR), auftritt(preis[4]), run_time=0.7)
            self.warte_bis(0.7)
            self.play(FadeIn(probe, shift=0.2 * UP), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(preis, shift=0.25 * UP), FadeOut(punkt_g), FadeOut(linie_x), FadeOut(linie_y), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def ansatz(tex: str):
            return formel(tex, groesse=46)

        punkte = aufzaehlung(
            (stichwort("Höchstpreis"), ansatz("p_N(0)")),
            (stichwort("Mindestangebotspreis"), ansatz("p_A(0)")),
            (stichwort("Sättigungsmenge"), ansatz("p_N(x)=0")),
            (stichwort("Gleichgewichtsmenge"), ansatz("p_N(x)=p_A(x)")),
            (stichwort("Gleichgewichtspreis"), ansatz("p_N(x_G)")),
            abstand=0.45,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Die Preise auf der y-Achse mit 0, die Sättigungsmenge mit p N gleich 0, "
            "das Gleichgewicht durch Gleichsetzen, und dann x G einsetzen."
        ):
            for zeile, beginn in zip(punkte, (0.1, 0.25, 0.42, 0.62, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
