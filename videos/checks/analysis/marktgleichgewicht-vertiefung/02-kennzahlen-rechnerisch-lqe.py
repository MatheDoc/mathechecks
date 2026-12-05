"""Check 02 – Kennzahlen des Marktgleichgewichts bei beliebigen Funktionen berechnen.

Kernidee: Die Ansätze sind dieselben wie bei Geraden (x = 0 einsetzen, p_N(x) = 0, p_N(x) = p_A(x), p_N(x) = P).
Neu: Die Gleichungen löst das CAS, und es zählen nur Lösungen mit x >= 0.
Beispiel: Musterbeispiel des Checks (p_N(x) = 80e^(-0,04x) - 10, p_A(x) = 0,02x^2 + 0,5x + 5, festgelegter Preis
40 GE/ME), ohne Abweichung. Der Graph begleitet auf einer flachen Bühne.
Farben: berechnete Punkte und Ergebnisse orange; beim festgelegten Preis x_N blau und x_A rose.
"""
import math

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
    Rectangle,
    VGroup,
    Write,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE

X_MAX, Y_MAX = 57, 78
PREIS = 40


def p_n(x):
    return 80 * math.exp(-0.04 * x) - 10


def p_a(x):
    return 0.02 * x**2 + 0.5 * x + 5


def loese(f, a, b):
    """Nullstelle von f in [a; b] (Bisektion), anstelle des CAS."""
    for _ in range(200):
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2


X_S = loese(p_n, 0, 60)
X_G = loese(lambda x: p_n(x) - p_a(x), 0, 50)
P_G = p_n(X_G)
X_N = loese(lambda x: p_n(x) - PREIS, 0, 50)
X_A = (-0.5 + math.sqrt(0.25 + 4 * 0.02 * (PREIS - 5))) / 0.04
X_A_NEG = (-0.5 - math.sqrt(0.25 + 4 * 0.02 * (PREIS - 5))) / 0.04
assert p_n(0) == 70 and p_a(0) == 5
assert f"{X_S:.2f}" == "51.99" and f"{X_G:.2f}" == "21.08" and f"{P_G:.2f}" == "24.43"
assert f"{X_G * P_G:.2f}" == "514.91"
assert f"{X_N:.2f}" == "11.75" and f"{X_A:.2f}" == "31.16" and f"{X_A_NEG:.2f}" == "-56.16"
assert f"{X_A - X_N:.2f}" == "19.41" and PREIS > P_G
A_ENDE = (-0.5 + math.sqrt(0.25 + 4 * 0.02 * (Y_MAX - 6 - 5))) / 0.04


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str):
    return text(inhalt, groesse=34, farbe=TEXT_LEISE)


def zeile(ansatz: str, ergebnis: str, einheit: str, farbe: str = HERVOR, groesse: float = 46):
    """„Ansatz ⇒ Ergebnis Einheit“, das Ergebnis in seiner Farbe."""
    return reihe(formel(ansatz + r"\;\Rightarrow\;", groesse=groesse), formel(ergebnis, groesse=groesse, farbe=farbe),
                 text(einheit, groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.8))
        achsen = self.achsen(
            x=(0, X_MAX, 5), y=(0, Y_MAX, 10), x_zahlen=(20, 40), y_zahlen=(20, 40, 60),
            namen=("x", "p"),
        )
        self.achsen_ = achsen
        kurve_n = achsen.plot(p_n, x_range=[0, X_S], color=GRAPH, stroke_width=5)
        kurve_a = achsen.plot(p_a, x_range=[0, A_ENDE], color=GRAPH, stroke_width=5)
        name_n = formel("p_N", groesse=36).next_to(achsen.c2p(33, p_n(33)), UR, buff=0.1)
        name_a = formel("p_A", groesse=36).next_to(achsen.c2p(A_ENDE, p_a(A_ENDE)), RIGHT, buff=0.12)
        self.add(achsen)

        kopf = self.kopf(r"p_N(x)=80e^{-0{,}04x}-10,\quad p_A(x)=0{,}02x^2+0{,}5x+5")
        self.einstieg(
            "Wie berechnest du das", "Marktgleichgewicht?",
            zusatz="(bei gekrümmten Graphen)",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), *zeichnen(kurve_a), FadeIn(name_a)],
            kopf=kopf,
        )

        # ---------- Preise auf der p-Achse ----------
        ort_ph, ort_pm = achsen.c2p(0, 70), achsen.c2p(0, 5)
        punkt_ph = Dot(ort_ph, color=HERVOR, radius=0.1).set_z_index(3)
        punkt_pm = Dot(ort_pm, color=HERVOR, radius=0.1).set_z_index(3)
        preise = self.tafel(
            titel("Preise auf der p-Achse"),
            leise("x = 0 einsetzen"),
            reihe(formel(r"p_N(0)=80-10=", groesse=50), formel("70", groesse=50, farbe=HERVOR),
                  text("GE/ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            reihe(formel(r"p_A(0)=", groesse=50), formel("5", groesse=50, farbe=HERVOR),
                  text("GE/ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Die Ansätze bleiben wie bei Geraden. Für die Preise auf der p-Achse setzen wir 0 ein: "
            "Der Höchstpreis ist 70, der Mindestangebotspreis 5 GE pro ME."
        ):
            self.play(auftritt(preise[0]), auftritt(preise[1]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_ph), welle(ort_ph, HERVOR), Write(preise[2]), run_time=0.8)
            self.warte_bis(0.82)
            self.play(GrowFromCenter(punkt_pm), welle(ort_pm, HERVOR), Write(preise[3]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(preise, shift=0.25 * UP), FadeOut(punkt_ph), FadeOut(punkt_pm), run_time=0.4)

        # ---------- Gleichungen mit dem CAS ----------
        ort_xs, ort_g = achsen.c2p(X_S, 0), achsen.c2p(X_G, P_G)
        punkt_xs = Dot(ort_xs, color=HERVOR, radius=0.1).set_z_index(3)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.1).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(X_G, 0), ort_g, color=HERVOR, stroke_width=3, dash_length=0.1)
        linie_y = DashedLine(achsen.c2p(0, P_G), ort_g, color=HERVOR, stroke_width=3, dash_length=0.1)
        gleichungen = self.tafel(
            titel("Gleichungen: CAS"),
            leise("nur Lösungen mit x ≥ 0"),
            zeile(r"p_N(x)=0", r"x\approx 51{,}99", "ME"),
            zeile(r"p_N(x)=p_A(x)", r"x_G\approx 21{,}08", "ME"),
            zeile(r"p_N(x_G)", r"p_G\approx 24{,}43", "GE/ME"),
            abstand=0.45,
        )
        with self.sprich(
            "Die Gleichungen löst das CAS. p N gleich 0 liefert die Sättigungsmenge, etwa 51,99 ME. "
            "Gleichsetzen liefert x G, etwa 21,08 ME, eingesetzt in p N dann p G, etwa 24,43 GE pro ME."
        ):
            self.play(auftritt(gleichungen[0]), auftritt(gleichungen[1]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(Write(gleichungen[2]), GrowFromCenter(punkt_xs), welle(ort_xs, HERVOR), run_time=0.9)
            self.warte_bis(0.5)
            self.play(Write(gleichungen[3]), GrowFromCenter(punkt_g), welle(ort_g, HERVOR), Create(linie_x),
                      run_time=0.9)
            self.warte_bis(0.75)
            self.play(Write(gleichungen[4]), Create(linie_y), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(gleichungen, shift=0.25 * UP), FadeOut(punkt_xs), run_time=0.4)

        # ---------- Umsatz ----------
        unten_links = achsen.c2p(0, 0)
        rechteck = Rectangle(
            width=ort_g[0] - unten_links[0], height=ort_g[1] - unten_links[1],
            stroke_width=0, fill_color=HERVOR, fill_opacity=0.3,
        ).move_to((unten_links + ort_g) / 2).set_z_index(1)
        umsatz = self.tafel(
            titel("Umsatz im Marktgleichgewicht"),
            leise("ungerundet weiterrechnen"),
            formel(r"x_G\cdot p_G\approx 21{,}0797\cdot 24{,}4269", groesse=48),
            reihe(formel(r"\approx", groesse=50), formel(r"514{,}91", groesse=50, farbe=HERVOR),
                  text("GE", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich("Der Umsatz ist x G mal p G, mit den ungerundeten Werten: etwa 514,91 GE."):
            self.play(auftritt(umsatz[0]), FadeIn(rechteck), run_time=0.7)
            self.warte_bis(0.35)
            self.play(auftritt(umsatz[1]), Write(umsatz[2]), run_time=0.9)
            self.warte_bis(0.75)
            self.play(Write(umsatz[3]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(umsatz, shift=0.25 * UP), FadeOut(rechteck), FadeOut(linie_x), FadeOut(linie_y),
                  run_time=0.4)

        # ---------- Festgelegter Preis: zwei Mengen ----------
        preislinie = self.preislinie(PREIS)
        marke_n = self.lot(X_N, PREIS, "x_N", BLAU)
        marke_a = self.lot(X_A, PREIS, "x_A", ROSE)
        entfaellt = reihe(formel(r"x\approx -56{,}16", groesse=40, farbe=TEXT_LEISE), leise("entfällt"),
                          abstand=0.25, grundlinie=True)
        mengen = self.tafel(
            titel("Preis 40 GE/ME"),
            zeile(r"p_N(x)=40", r"x_N\approx 11{,}75", "ME", farbe=BLAU),
            zeile(r"p_A(x)=40", r"x_A\approx 31{,}16", "ME", farbe=ROSE),
            entfaellt,
            abstand=0.45,
        )
        with self.sprich(
            "Bei einem festgelegten Preis von 40 ergibt p N gleich 40 die Nachfrage, 11,75 ME. "
            "p A gleich 40 hat zwei Lösungen, nur die positive zählt: 31,16 ME werden angeboten."
        ):
            self.play(auftritt(mengen[0]), Create(preislinie), FadeOut(punkt_g), run_time=0.8)
            self.warte_bis(0.2)
            self.play(Write(mengen[1]), *self.zeige(marke_n), run_time=0.9)
            self.warte_bis(0.5)
            self.play(Write(mengen[2]), *self.zeige(marke_a), run_time=0.9)
            self.warte_bis(0.75)
            self.play(FadeIn(entfaellt, shift=0.2 * UP), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(mengen, shift=0.25 * UP), run_time=0.4)

        # ---------- Angebotsüberschuss ----------
        strecke = Line(achsen.c2p(X_N, PREIS), achsen.c2p(X_A, PREIS), color=HERVOR, stroke_width=8).set_z_index(2)
        ueberschuss = self.tafel(
            reihe(formel(r"x_A", groesse=52, farbe=ROSE), formel(">", groesse=52), formel(r"x_N", groesse=52, farbe=BLAU),
                  abstand=0.3, grundlinie=True),
            titel("Angebotsüberschuss"),
            reihe(formel(r"31{,}16-11{,}75=", groesse=50), formel(r"19{,}41", groesse=50, farbe=HERVOR),
                  text("ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Es wird mehr angeboten als nachgefragt: ein Angebotsüberschuss von 19,41 ME."
        ):
            self.play(auftritt(ueberschuss[0]), run_time=0.5)
            self.warte_bis(0.25)
            self.play(auftritt(ueberschuss[1]), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Write(ueberschuss[2]), Create(strecke), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(ueberschuss, shift=0.25 * UP), FadeOut(strecke), FadeOut(preislinie), FadeOut(marke_n),
                  FadeOut(marke_a), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=32, farbe=TEXT_LEISE)

        def ansatz(tex: str):
            return formel(tex, groesse=44)

        punkte = aufzaehlung(
            (stichwort("Preise"), ansatz(r"p_N(0),\ p_A(0)")),
            (stichwort("Sättigungsmenge"), ansatz(r"p_N(x)=0")),
            (stichwort("Gleichgewicht"), ansatz(r"p_N(x)=p_A(x)")),
            (stichwort("Umsatz"), ansatz(r"x_G\cdot p_G")),
            (stichwort("Überschuss"), ansatz(r"p_N(x)=P,\ p_A(x)=P")),
            abstand=0.45,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Ansätze wie bei Geraden, die Gleichungen löst das CAS, "
            "und es zählen nur Lösungen mit x größer gleich 0."
        ):
            for z, beginn in zip(punkte, (0.1, 0.25, 0.4, 0.55, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def preislinie(self, preis: float) -> VGroup:
        """Waagerechte Gerade p = P, gestrichelt, mit Namen P links über der Geraden."""
        a = self.achsen_
        linie = DashedLine(a.c2p(0, preis), a.c2p(X_MAX - 1, preis), color=TEXT_LEISE, stroke_width=3,
                           dash_length=0.12)
        name = formel("P", groesse=32, farbe=TEXT_LEISE).next_to(a.c2p(2, preis), UP, buff=0.08)
        return VGroup(linie, name)

    def lot(self, x: float, preis: float, name: str, farbe: str) -> VGroup:
        """Schnittpunkt mit der Preisgeraden, Lot zur x-Achse und Name der Menge darunter."""
        a = self.achsen_
        ort = a.c2p(x, preis)
        return VGroup(
            Dot(ort, color=farbe, radius=0.1).set_z_index(3),
            DashedLine(a.c2p(x, 0), ort, color=farbe, stroke_width=3, dash_length=0.1),
            formel(name, groesse=32, farbe=farbe).next_to(a.c2p(x, 0), DOWN, buff=0.12),
        )

    def zeige(self, marke: VGroup):
        punkt, lot, name = marke
        return [GrowFromCenter(punkt), welle(punkt.get_center(), punkt.get_color()), Create(lot), FadeIn(name)]
