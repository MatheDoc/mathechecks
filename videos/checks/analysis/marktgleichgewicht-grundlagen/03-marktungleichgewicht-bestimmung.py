"""Check 03 – Bei festgelegtem Preis Nachfrage- oder Angebotsüberschuss feststellen und berechnen.

Kernidee: Die waagerechte Gerade p = P schneidet beide Graphen: Zum festen Preis gehören zwei Mengen, x_N aus p_N und
x_A aus p_A. Die größere Menge gibt dem Überschuss den Namen, die Differenz ist seine Höhe.
Beispiel: Musterbeispiel des Checks (p_N(x) = -3x + 22, p_A(x) = 0,5x + 7, P = 10: Angebotsüberschuss 2 ME). Zusätzlich
ein kurzer Gegenfall P = 8,5 (Nachfrageüberschuss 1,5 ME), damit beide Antworten der Auswahlfrage vorkommen.
Farben: x_N blau, x_A rose (Bild und Rechnung), der Überschuss orange.
"""
from fractions import Fraction

from manim import (
    BOLD,
    DOWN,
    RIGHT,
    UP,
    UR,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    Line,
    Transform,
    VGroup,
    Write,
)

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE

X_MAX, Y_MAX = 10.5, 24


def p_n(x):
    return -3 * x + 22


def p_a(x):
    return Fraction(1, 2) * x + 7


def x_n(preis):
    return (22 - Fraction(preis)) / 3


def x_a(preis):
    return (Fraction(preis) - 7) * 2


P1, P2 = Fraction(10), Fraction(17, 2)
assert x_n(P1) == 4 and x_a(P1) == 6 and x_a(P1) - x_n(P1) == 2
assert x_n(P2) == Fraction(9, 2) and x_a(P2) == 3 and x_n(P2) - x_a(P2) == Fraction(3, 2)
X_GL = Fraction(15) / Fraction(7, 2)
P_GL = p_n(X_GL)
assert p_a(X_GL) == P_GL and P2 < P_GL < P1
N_ENDE = Fraction(22, 3)


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str):
    return text(inhalt, groesse=34, farbe=TEXT_LEISE)


def merkmal(*teile):
    return reihe(*teile, abstand=0.2, grundlinie=True)


def umformung(links: str, rechts: str, schritt: str):
    zeile = formel(links, "=", rechts, r"\quad|\," + schritt, groesse=48)
    zeile[-1].set_color(TEXT_LEISE)
    return zeile


def menge(symbol: str, wert: str, farbe: str, groesse: float = 52):
    return reihe(formel(symbol + "=" + wert, groesse=groesse, farbe=farbe), text("ME", groesse=34, farbe=TEXT_LEISE),
                 abstand=0.15, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=4.3))
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 2), x_zahlen=(2, 8, 10), y_zahlen=(10, 20), namen=("x", "p"),
        )
        self.achsen_ = achsen
        gerade_n = achsen.plot(lambda x: float(p_n(x)), x_range=[0, float(N_ENDE)], color=GRAPH, stroke_width=5)
        gerade_a = achsen.plot(lambda x: float(p_a(x)), x_range=[0, 10], color=GRAPH, stroke_width=5)
        name_n = formel("p_N", groesse=36).next_to(achsen.c2p(1.2, float(p_n(1.2))), UR, buff=0.1)
        name_a = formel("p_A", groesse=36).next_to(achsen.c2p(10, float(p_a(10))), UP, buff=0.12)
        preislinie = self.preislinie(P1)
        self.add(achsen)

        kopf = self.kopf(r"p_N(x)=-3x+22,\quad p_A(x)=0{,}5x+7")
        self.einstieg(
            "Wie erkennst du Angebots-", "und Nachfrageüberschuss?",
            zusatz="(bei festgelegtem Preis)",
            bild=[*zeichnen(gerade_n), FadeIn(name_n), *zeichnen(gerade_a), FadeIn(name_a), Create(preislinie)],
            kopf=kopf,
        )

        # ---------- Festgelegter Preis ----------
        einstieg = self.tafel(
            titel("Festgelegter Preis"),
            reihe(formel("P=10", groesse=56), text("GE/ME", groesse=36, farbe=TEXT_LEISE), abstand=0.15,
                  grundlinie=True),
            leise("Zu einem Preis gehören zwei Mengen."),
            abstand=0.45,
        )
        with self.sprich(
            "Der Preis ist auf 10 GE pro ME festgelegt. Die waagerechte Gerade schneidet beide Graphen: "
            "Zu diesem Preis gehören zwei Mengen."
        ):
            self.play(auftritt(einstieg[0]), auftritt(einstieg[1]), run_time=0.6)
            self.warte_bis(0.4)
            self.play(welle(achsen.c2p(4, 10), TEXT_LEISE), welle(achsen.c2p(6, 10), TEXT_LEISE), run_time=0.8)
            self.warte_bis(0.7)
            self.play(auftritt(einstieg[2]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(einstieg, shift=0.25 * UP), run_time=0.4)

        # ---------- Nachgefragte Menge ----------
        marke_n = self.lot(x_n(P1), P1, "x_N", BLAU)
        rechnung = untereinander(umformung(r"-3x+22", "10", "-22"), umformung(r"-3x", "-12", ":(-3)"))
        nachfrage = self.tafel(
            titel("nachgefragte Menge"),
            merkmal(leise("aus"), formel(r"p_N(x)=P", groesse=44, farbe=TEXT_LEISE)),
            rechnung,
            menge("x_N", "4", BLAU),
            abstand=0.42,
        )
        with self.sprich(
            "Die nachgefragte Menge kommt aus p N. Wir setzen p N von x gleich 10 und lösen nach x auf: "
            "x N gleich 4 ME."
        ):
            self.play(auftritt(nachfrage[0]), auftritt(nachfrage[1]), run_time=0.6)
            self.warte_bis(0.35)
            self.play(Write(rechnung[0]), run_time=0.9)
            self.play(Write(rechnung[1]), run_time=0.8)
            self.warte_bis(0.82)
            self.play(*self.zeige(marke_n), auftritt(nachfrage[3]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(nachfrage, shift=0.25 * UP), run_time=0.4)

        # ---------- Angebotene Menge ----------
        marke_a = self.lot(x_a(P1), P1, "x_A", ROSE)
        rechnung = untereinander(umformung(r"0{,}5x+7", "10", "-7"), umformung(r"0{,}5x", "3", r":0{,}5"))
        angebot = self.tafel(
            titel("angebotene Menge"),
            merkmal(leise("aus"), formel(r"p_A(x)=P", groesse=44, farbe=TEXT_LEISE)),
            rechnung,
            menge("x_A", "6", ROSE),
            abstand=0.42,
        )
        with self.sprich(
            "Die angebotene Menge kommt aus p A: p A von x gleich 10 ergibt x A gleich 6 ME."
        ):
            self.play(auftritt(angebot[0]), auftritt(angebot[1]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(Write(rechnung[0]), run_time=0.9)
            self.play(Write(rechnung[1]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(*self.zeige(marke_a), auftritt(angebot[3]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(angebot, shift=0.25 * UP), run_time=0.4)

        # ---------- Vergleich: Angebotsüberschuss ----------
        strecke = self.strecke(x_n(P1), x_a(P1), P1)
        ort_gl = achsen.c2p(float(X_GL), float(P_GL))
        punkt_gl = Dot(ort_gl, color=GRAPH, radius=0.09).set_z_index(3)
        vergleich = self.tafel(
            reihe(menge("x_A", "6", ROSE), formel(">", groesse=52), menge("x_N", "4", BLAU), abstand=0.3,
                  grundlinie=True),
            titel("Angebotsüberschuss"),
            reihe(formel(r"x_A-x_N=6-4=", groesse=52), formel("2", groesse=52, farbe=HERVOR),
                  text("ME", groesse=34, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            leise("Preis über dem Gleichgewichtspreis"),
            abstand=0.45,
        )
        with self.sprich(
            "Es wird mehr angeboten als nachgefragt, also liegt ein Angebotsüberschuss vor. "
            "Seine Höhe ist die Differenz: 6 minus 4, also 2 ME. "
            "Der Preis liegt hier über dem Gleichgewichtspreis am Schnittpunkt."
        ):
            self.play(auftritt(vergleich[0]), run_time=0.6)
            self.warte_bis(0.2)
            self.play(auftritt(vergleich[1]), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(vergleich[2]), Create(strecke), run_time=0.9)
            self.warte_bis(0.75)
            self.play(GrowFromCenter(punkt_gl), welle(ort_gl, GRAPH), auftritt(vergleich[3]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(vergleich, shift=0.25 * UP), FadeOut(strecke), run_time=0.4)

        # ---------- Gegenfall: Nachfrageüberschuss ----------
        marke_n2 = self.lot(x_n(P2), P2, "x_N", BLAU)
        marke_a2 = self.lot(x_a(P2), P2, "x_A", ROSE)
        strecke2 = self.strecke(x_a(P2), x_n(P2), P2)
        gegen = self.tafel(
            reihe(formel(r"P=8{,}5", groesse=56), text("GE/ME", groesse=36, farbe=TEXT_LEISE), abstand=0.15,
                  grundlinie=True),
            reihe(menge("x_N", r"4{,}5", BLAU), formel(">", groesse=52), menge("x_A", "3", ROSE), abstand=0.3,
                  grundlinie=True),
            titel("Nachfrageüberschuss"),
            reihe(formel(r"x_N-x_A=4{,}5-3=", groesse=52), formel(r"1{,}5", groesse=52, farbe=HERVOR),
                  text("ME", groesse=34, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich("Liegt der Preis unter dem Gleichgewichtspreis, etwa bei 8,5 GE pro ME, kippt es."):
            self.play(auftritt(gegen[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(
                Transform(preislinie, self.preislinie(P2)),
                Transform(marke_n, marke_n2), Transform(marke_a, marke_a2),
                run_time=1.4,
            )
        with self.sprich(
            "Nachgefragt werden 4,5 ME, angeboten nur 3 ME. Das ist ein Nachfrageüberschuss von 1,5 ME."
        ):
            self.play(auftritt(gegen[1]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(auftritt(gegen[2]), run_time=0.5)
            self.warte_bis(0.7)
            self.play(Write(gegen[3]), Create(strecke2), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(gegen, shift=0.25 * UP), FadeOut(strecke2), run_time=0.4)

        # ---------- Kurzfassung ----------
        def zeile(*teile):
            return reihe(*teile, abstand=0.2, grundlinie=True)

        schritte = kurzfassung(
            zeile(formel("x_N", groesse=48, farbe=BLAU), text("aus", groesse=36), formel(r"p_N(x)=P", groesse=48)),
            zeile(formel("x_A", groesse=48, farbe=ROSE), text("aus", groesse=36), formel(r"p_A(x)=P", groesse=48)),
            text("größere Menge gibt den Namen", groesse=36),
            text("Differenz ist die Höhe in ME", groesse=36),
        )
        self.tafel(schritte)
        with self.sprich(
            "Kurz gesagt: Beide Mengen zum festen Preis bestimmen. "
            "Die größere Menge gibt dem Überschuss den Namen, die Differenz ist seine Höhe."
        ):
            for z, beginn in zip(schritte, (0.1, 0.3, 0.5, 0.78)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def preislinie(self, preis) -> VGroup:
        """Waagerechte Gerade p = P, gestrichelt, mit Namen P links über der Geraden."""
        a = self.achsen_
        linie = DashedLine(a.c2p(0, float(preis)), a.c2p(X_MAX - 0.3, float(preis)), color=TEXT_LEISE,
                           stroke_width=3, dash_length=0.12)
        name = formel("P", groesse=34, farbe=TEXT_LEISE).next_to(a.c2p(0.6, float(preis)), UP, buff=0.08)
        return VGroup(linie, name)

    def lot(self, x, preis, name: str, farbe: str) -> VGroup:
        """Schnittpunkt mit der Preisgeraden, Lot zur x-Achse und Name der Menge darunter."""
        a = self.achsen_
        ort = a.c2p(float(x), float(preis))
        return VGroup(
            Dot(ort, color=farbe, radius=0.1).set_z_index(3),
            DashedLine(a.c2p(float(x), 0), ort, color=farbe, stroke_width=3, dash_length=0.1),
            formel(name, groesse=34, farbe=farbe).next_to(a.c2p(float(x), 0), DOWN, buff=0.15),
        )

    def zeige(self, marke: VGroup):
        punkt, lot, name = marke
        return [GrowFromCenter(punkt), welle(punkt.get_center(), punkt.get_color()), Create(lot), FadeIn(name)]

    def strecke(self, von, bis, preis) -> Line:
        """Der Überschuss als orange Strecke auf der Preisgeraden."""
        a = self.achsen_
        return Line(a.c2p(float(von), float(preis)), a.c2p(float(bis), float(preis)), color=HERVOR,
                    stroke_width=8).set_z_index(2)
