"""Check 05 – Abgeschöpften Teil der Konsumentenrente berechnen und Teilmarktpreis für maximale Abschöpfung bestimmen.

Kernidee: Abgeschöpft wird das Rechteck mit der Breite x_2 und der Höhe p_2 - p_G. Seine rechte obere Ecke liegt auf
dem Graphen von p_N; deshalb hängt die Fläche nur von x_2 ab: A(x_2) = x_2 · (p_N(x_2) - p_G). Gesucht ist ihr Hochpunkt.
Beispiel: Musterbeispiel des Checks (p_N(x) = -0,02x^2 - 0,5x + 60, p_A(x) = 0,5x + 10, Teilmarktpreis 40 GE/ME),
ohne Abweichung. Das Gleichgewicht wird nur als Ergebnis genannt.
Farben: das abgeschöpfte Rechteck und seine Werte orange; Graphen weiß.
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
    Rectangle,
    ValueTracker,
    Write,
    always_redraw,
    rate_functions,
)

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 46, 66
PREIS = 40


def p_n(x):
    return -0.02 * x**2 - 0.5 * x + 60


def p_a(x):
    return 0.5 * x + 10


X_S = (-0.5 + math.sqrt(0.25 + 4 * 0.02 * 60)) / 0.04
X_G = -25 + math.sqrt(625 + 2500)
P_G = p_a(X_G)
X_2 = (-0.5 + math.sqrt(0.25 + 4 * 0.02 * (60 - PREIS))) / 0.04
ABSCHOEPFUNG = X_2 * (PREIS - P_G)
K = 60 - P_G                                   # A(x) = -0,02x^3 - 0,5x^2 + K x
X_OPT = (-1 + math.sqrt(1 + 4 * 0.06 * K)) / (2 * 0.06)
P_OPT = p_n(X_OPT)
A_2 = -0.12 * X_OPT - 1
assert abs(p_n(X_G) - P_G) < 1e-9
assert f"{X_G:.2f}" == "30.90" and f"{P_G:.2f}" == "25.45"
assert f"{X_2:.2f}" == "21.50" and f"{ABSCHOEPFUNG:.2f}" == "312.86"
assert f"{K:.2f}" == "34.55" and f"{X_OPT:.2f}" == "17.07" and f"{P_OPT:.2f}" == "45.64" and f"{A_2:.2f}" == "-3.05"


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def mit_einheit(tex: str, einheit: str, farbe: str = HERVOR, groesse: float = 48, vorne: str = ""):
    teile = ([formel(vorne, groesse=groesse)] if vorne else []) + [formel(tex, groesse=groesse, farbe=farbe),
                                                                   text(einheit, groesse=30, farbe=TEXT_LEISE)]
    return reihe(*teile, abstand=0.15, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 5), y=(0, Y_MAX, 10), x_zahlen=(10, 20, 30, 40), y_zahlen=(20, 40, 60), namen=("x", "p"),
        )
        self.achsen_ = achsen
        kurve_n = achsen.plot(p_n, x_range=[0, X_S], color=GRAPH, stroke_width=5).set_z_index(2)
        kurve_a = achsen.plot(p_a, x_range=[0, X_MAX - 1], color=GRAPH, stroke_width=5).set_z_index(2)
        name_n = formel("p_N", groesse=40).next_to(achsen.c2p(37, p_n(37)), UR, buff=0.1)
        name_a = formel("p_A", groesse=40).next_to(achsen.c2p(X_MAX - 1, p_a(X_MAX - 1)), UP, buff=0.12)
        self.add(self.buehne(), achsen)

        kopf = self.kopf(r"p_N(x)=-0{,}02x^2-0{,}5x+60,\quad p_A(x)=0{,}5x+10")
        self.einstieg(
            "Wie viel Konsumentenrente", "schöpft ein Teilmarkt ab?",
            zusatz="(und bei welchem Preis am meisten?)",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), *zeichnen(kurve_a), FadeIn(name_a)],
            kopf=kopf,
        )

        # ---------- Marktgleichgewicht ----------
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=GRAPH, radius=0.11).set_z_index(3)
        linie_g = DashedLine(achsen.c2p(0, P_G), ort_g, color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        name_g = formel("p_G", groesse=34, farbe=TEXT_LEISE).next_to(achsen.c2p(4, P_G), DOWN, buff=0.1)
        gleichgewicht = self.tafel(
            titel("Marktgleichgewicht"),
            reihe(leise("Gleichsetzen:"), formel(r"p_N(x)=p_A(x)", groesse=44, farbe=TEXT_LEISE), abstand=0.2,
                  grundlinie=True),
            mit_einheit(r"x_G\approx 30{,}90", "ME", farbe=GRAPH),
            mit_einheit(r"p_G\approx 25{,}45", "GE/ME", farbe=GRAPH),
            abstand=0.4,
        )
        with self.sprich(
            "Zuerst das Marktgleichgewicht: Gleichsetzen liefert etwa 30,90 ME und 25,45 GE pro ME. "
            "Zu diesem Preis kauft der übrige Markt."
        ):
            self.play(auftritt(gleichgewicht[0]), auftritt(gleichgewicht[1]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(GrowFromCenter(punkt_g), welle(ort_g, GRAPH), auftritt(gleichgewicht[2]), run_time=0.7)
            self.warte_bis(0.55)
            self.play(Create(linie_g), FadeIn(name_g), auftritt(gleichgewicht[3]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(gleichgewicht, shift=0.25 * UP), run_time=0.4)

        # ---------- Teilmarktpreis 40 ----------
        x2 = ValueTracker(X_2 / X_G)  # Anteil an x_G, bleibt zwischen 0 und 1 (Randprüfung)
        rechteck = always_redraw(lambda: self.rechteck(X_G * x2.get_value()))
        ecke = always_redraw(lambda: Dot(achsen.c2p(X_G * x2.get_value(), p_n(X_G * x2.get_value())), color=HERVOR,
                                         radius=0.11).set_z_index(3))
        lot = always_redraw(lambda: DashedLine(achsen.c2p(X_G * x2.get_value(), 0), achsen.c2p(X_G * x2.get_value(), P_G),
                                               color=HERVOR, stroke_width=3, dash_length=0.1))
        preislinie = DashedLine(achsen.c2p(0, PREIS), achsen.c2p(X_2, PREIS), color=HERVOR, stroke_width=3,
                                dash_length=0.12)
        teilmarkt = self.tafel(
            titel("Teilmarktpreis 40 GE/ME"),
            reihe(formel(r"p_N(x)=40\;\Rightarrow\;", groesse=46), formel(r"x_2\approx 21{,}50", groesse=46, farbe=HERVOR),
                  text("ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            reihe(formel(r"21{,}50\cdot(40-25{,}45)\approx", groesse=46), formel(r"312{,}86", groesse=46, farbe=HERVOR),
                  text("GE", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Auf dem Teilmarkt kaufen alle, die mindestens 40 zahlen würden: p N gleich 40 liefert 21,50 ME. "
            "Jeder davon zahlt 40 minus p G mehr. Abgeschöpft wird das Rechteck: etwa 312,86 GE."
        ):
            self.play(auftritt(teilmarkt[0]), Create(preislinie), run_time=0.7)
            self.warte_bis(0.25)
            self.play(Write(teilmarkt[1]), FadeIn(ecke), Create(lot), run_time=0.9)
            self.warte_bis(0.55)
            self.play(FadeIn(rechteck), run_time=0.8)
            self.warte_bis(0.8)
            self.play(Write(teilmarkt[2]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(teilmarkt, shift=0.25 * UP), FadeOut(preislinie), run_time=0.4)

        # ---------- Die Ecke wandert: Zielfunktion ----------
        ziel = self.tafel(
            titel("Größtes Rechteck"),
            reihe(leise("Breite"), formel("x_2", groesse=44), leise("· Höhe"), formel(r"p_N(x_2)-p_G", groesse=44),
                  abstand=0.15, grundlinie=True),
            reihe(formel(r"A(x_2)=", groesse=50), formel(r"x_2\cdot\left(p_N(x_2)-p_G\right)", groesse=50, farbe=HERVOR),
                  abstand=0.1, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Wo ist das Rechteck am größten? Links ist es hoch, aber schmal, rechts breit, aber flach. "
            "Die Ecke liegt immer auf p N, die Höhe ist also p N von x 2 minus p G. "
            "Das ist die Zielfunktion A von x 2."
        ):
            self.play(auftritt(ziel[0]), run_time=0.5)
            self.play(x2.animate.set_value(4 / X_G), run_time=1.6, rate_func=rate_functions.ease_in_out_sine)
            self.play(x2.animate.set_value(28 / X_G), run_time=2.0, rate_func=rate_functions.ease_in_out_sine)
            self.warte_bis(0.55)
            self.play(auftritt(ziel[1]), welle(achsen.c2p(28, p_n(28)), HERVOR), run_time=0.8)
            self.warte_bis(0.8)
            self.play(Write(ziel[2]), run_time=1.0)
        self.wait(0.3)
        self.play(FadeOut(ziel, shift=0.25 * UP), run_time=0.4)

        # ---------- Maximum ----------
        maximum = self.tafel(
            titel("Maximum"),
            formel(r"A(x_2)=-0{,}02x_2^3-0{,}5x_2^2+34{,}55x_2", groesse=44),
            reihe(formel(r"A'(x_2)=0\;\Rightarrow\;", groesse=46), formel(r"x_2\approx 17{,}07", groesse=46, farbe=HERVOR),
                  text("ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            formel(r"A^{\prime\prime}(17{,}07)\approx -3{,}05<0", groesse=44),
            reihe(formel(r"p_2=p_N(17{,}07)\approx", groesse=46), formel(r"45{,}64", groesse=46, farbe=HERVOR),
                  text("GE/ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True),
            abstand=0.38,
        )
        with self.sprich(
            "Ausmultipliziert ist A eine Funktion dritten Grades. A Strich gleich 0 liefert x 2 etwa 17,07. "
            "Die zweite Ableitung ist negativ, also ein Maximum. "
            "Der Teilmarktpreis ist p N von 17,07, etwa 45,64 GE pro ME."
        ):
            self.play(auftritt(maximum[0]), Write(maximum[1]), run_time=1.0)
            self.warte_bis(0.25)
            self.play(Write(maximum[2]), x2.animate.set_value(X_OPT / X_G), run_time=1.2)
            self.warte_bis(0.5)
            self.play(Write(maximum[3]), run_time=0.9)
            self.warte_bis(0.75)
            self.play(Write(maximum[4]), welle(achsen.c2p(X_OPT, P_OPT), HERVOR), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(maximum, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def zeile(wort: str, tex: str):
            return reihe(text(wort, groesse=32), formel(tex, groesse=42), abstand=0.25, grundlinie=True)

        schritte = kurzfassung(
            zeile("Gleichgewicht:", r"p_N(x)=p_A(x)"),
            zeile("Abschöpfung:", r"x_2\cdot(p_2-p_G)"),
            zeile("Zielfunktion:", r"A(x_2)=x_2\cdot(p_N(x_2)-p_G)"),
            zeile("Maximum:", r"A'=0,\ A^{\prime\prime}<0,\ p_2=p_N(x_2)"),
        )
        self.tafel(schritte)
        with self.sprich(
            "Kurz gesagt: Gleichgewicht bestimmen, die Abschöpfung ist ein Rechteck. "
            "Für das Maximum liegt die Ecke auf p N: Zielfunktion aufstellen, Hochpunkt bestimmen, "
            "dann den Preis aus p N."
        ):
            for z, beginn in zip(schritte, (0.05, 0.25, 0.5, 0.72)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def rechteck(self, x: float) -> Rectangle:
        """Abgeschöpfter Betrag: Breite x, von p_G bis p_N(x)."""
        a = self.achsen_
        links_unten, rechts_oben = a.c2p(0, P_G), a.c2p(x, p_n(x))
        return Rectangle(
            width=rechts_oben[0] - links_unten[0], height=rechts_oben[1] - links_unten[1],
            stroke_color=HERVOR, stroke_width=3, fill_color=HERVOR, fill_opacity=0.3,
        ).move_to((links_unten + rechts_oben) / 2).set_z_index(1)
