"""Check 01 – Kennzahlen des Marktgleichgewichts bei beliebigen Funktionen graphisch bestimmen.

Kernidee: Die Krümmung ändert nichts: Jede Kennzahl ist ein besonderer Punkt eines Graphen (Achsenabschnitt,
Nullstelle, Schnittpunkt). Neu ist der Umsatz im Marktgleichgewicht als Rechteck mit den Seiten x_G und p_G.
Beispiel: Musterbeispiel des Checks (p_N(x) = -0,81x + 150, p_A(x) = 0,06x^2 + 0,37x + 4,1), ohne Abweichung;
abgelesen wird wie dort mit Näherungswerten.
Farben: Graphen weiß mit Namen; abgelesene Kennzahlen und das Umsatzrechteck orange.
"""
import math

from manim import BOLD, RIGHT, UP, UR, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, Rectangle, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 205, 175


def p_n(x):
    return -0.81 * x + 150


def p_a(x):
    return 0.06 * x**2 + 0.37 * x + 4.1


X_S = 150 / 0.81
X_G = (-(0.37 + 0.81) + math.sqrt((0.37 + 0.81) ** 2 + 4 * 0.06 * (150 - 4.1))) / (2 * 0.06)
P_G = p_n(X_G)
assert abs(X_S - 185.19) < 0.01 and abs(X_G - 40.45) < 0.01 and abs(P_G - 117.24) < 0.01
assert abs(p_a(X_G) - P_G) < 1e-9
A_ENDE = (-0.37 + math.sqrt(0.37**2 + 4 * 0.06 * (165 - 4.1))) / (2 * 0.06)  # p_A endet bei p = 165
ABGELESEN_X, ABGELESEN_P = 40, 117
assert ABGELESEN_X * ABGELESEN_P == 4680


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str):
    return text(inhalt, groesse=34, farbe=TEXT_LEISE)


def wert(tex: str, einheit: str):
    return reihe(formel(tex, groesse=50, farbe=HERVOR), text(einheit, groesse=32, farbe=TEXT_LEISE), abstand=0.2,
                 grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 10), y=(0, Y_MAX, 10), x_zahlen=(50, 100, 150, 200), y_zahlen=(50, 100, 150),
            namen=("x", "p"),
        )
        self.achsen_ = achsen
        kurve_n = achsen.plot(p_n, x_range=[0, X_S], color=GRAPH, stroke_width=5)
        kurve_a = achsen.plot(p_a, x_range=[0, A_ENDE], color=GRAPH, stroke_width=5)
        name_n = formel("p_N", groesse=40).next_to(achsen.c2p(110, p_n(110)), UR, buff=0.12)
        name_a = formel("p_A", groesse=40).next_to(achsen.c2p(A_ENDE, p_a(A_ENDE)), RIGHT, buff=0.15)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie liest du das", "Marktgleichgewicht ab?",
            zusatz="(bei gekrümmten Graphen)",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), *zeichnen(kurve_a), FadeIn(name_a)],
        )

        # ---------- Achsenabschnitte und Nullstelle ----------
        orte = [achsen.c2p(0, 150), achsen.c2p(0, 4.1), achsen.c2p(X_S, 0)]
        punkte = [Dot(ort, color=HERVOR, radius=0.12).set_z_index(3) for ort in orte]
        achsenpunkte = self.tafel(
            titel("besondere Punkte"),
            legende(
                (text("Höchstpreis", groesse=36), wert("150", "GE/ME")),
                (text("Mindestangebotspreis", groesse=36), wert(r"\approx 4", "GE/ME")),
                (text("Sättigungsmenge", groesse=36), wert(r"\approx 185", "ME")),
                abstand=0.4,
            ),
            abstand=0.5,
        )
        with self.sprich(
            "Auch bei gekrümmten Graphen sind die Kennzahlen besondere Punkte. "
            "p N startet beim Höchstpreis, 150 GE pro ME, p A beim Mindestangebotspreis, etwa 4. "
            "Wo p N die x-Achse trifft, liegt die Sättigungsmenge, etwa 185 ME."
        ):
            self.play(auftritt(achsenpunkte[0]), run_time=0.5)
            for punkt, ort, zeile, beginn in zip(punkte, orte, achsenpunkte[1], (0.3, 0.55, 0.8)):
                self.warte_bis(beginn)
                self.play(GrowFromCenter(punkt), welle(ort, HERVOR), auftritt(zeile), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(achsenpunkte, shift=0.25 * UP), *[FadeOut(p) for p in punkte], run_time=0.4)

        # ---------- Schnittpunkt ----------
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.12).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(X_G, 0), ort_g, color=HERVOR, stroke_width=3, dash_length=0.12)
        linie_y = DashedLine(achsen.c2p(0, P_G), ort_g, color=HERVOR, stroke_width=3, dash_length=0.12)
        gleich = self.tafel(
            titel("Schnittpunkt"),
            legende(
                (text("Gleichgewichtsmenge", groesse=36), wert(r"\approx 40", "ME")),
                (text("Gleichgewichtspreis", groesse=36), wert(r"\approx 117", "GE/ME")),
                abstand=0.4,
            ),
            leise("abgelesene Werte sind Näherungen"),
            abstand=0.5,
        )
        with self.sprich(
            "Im Schnittpunkt liegt das Marktgleichgewicht: etwa 40 ME zu etwa 117 GE pro ME. "
            "Abgelesene Werte sind immer Näherungen."
        ):
            self.play(auftritt(gleich[0]), GrowFromCenter(punkt_g), welle(ort_g, HERVOR), run_time=0.7)
            self.warte_bis(0.25)
            self.play(Create(linie_x), auftritt(gleich[1][0]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Create(linie_y), auftritt(gleich[1][1]), run_time=0.7)
            self.warte_bis(0.75)
            self.play(auftritt(gleich[2]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(gleich, shift=0.25 * UP), run_time=0.4)

        # ---------- Umsatz ----------
        unten_links = achsen.c2p(0, 0)
        rechteck = Rectangle(
            width=ort_g[0] - unten_links[0], height=ort_g[1] - unten_links[1],
            stroke_width=0, fill_color=HERVOR, fill_opacity=0.3,
        ).move_to((unten_links + ort_g) / 2).set_z_index(1)
        rechnung = reihe(formel(r"x_G\cdot p_G\approx 40\cdot 117=", groesse=50), formel("4680", groesse=50, farbe=HERVOR),
                         text("GE", groesse=32, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True)
        umsatz = self.tafel(
            titel("Umsatz im Marktgleichgewicht"),
            leise("Menge mal Preis: Rechteck"),
            rechnung,
            abstand=0.5,
        )
        with self.sprich(
            "Der Umsatz im Marktgleichgewicht ist Menge mal Preis, also das Rechteck unter dem Gleichgewichtspunkt: "
            "40 mal 117, etwa 4680 GE."
        ):
            self.play(auftritt(umsatz[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(FadeIn(rechteck), auftritt(umsatz[1]), run_time=0.9)
            self.warte_bis(0.65)
            self.play(Write(rechnung), run_time=1.0)
        self.wait(0.3)
        self.play(FadeOut(umsatz, shift=0.25 * UP), FadeOut(rechteck), FadeOut(linie_x), FadeOut(linie_y),
                  FadeOut(punkt_g), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(tex: str):
            return formel(tex, groesse=50)

        def merkmale(inhalt: str):
            return text(inhalt, groesse=34)

        punkte = aufzaehlung(
            (stichwort("p_N"), merkmale("Höchstpreis, Sättigungsmenge")),
            (stichwort("p_A"), merkmale("Mindestangebotspreis")),
            (stichwort(r"(x_G\,|\,p_G)"), merkmale("Schnittpunkt")),
            (stichwort(r"x_G\cdot p_G"), merkmale("Umsatz, Rechteck")),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Auf p N Höchstpreis und Sättigungsmenge, auf p A der Mindestangebotspreis, "
            "im Schnittpunkt das Marktgleichgewicht und darunter das Rechteck für den Umsatz."
        ):
            for zeile, beginn in zip(punkte, (0.1, 0.4, 0.6, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
