"""Check 03 – Konsumenten- und Produzentenrente graphisch deuten und abschätzen.

Kernidee: Bis x_G gibt es drei Flächen: Zahlungsbereitschaft (unter p_N), Umsatz (Rechteck x_G · p_G) und
Angebotsbereitschaft (unter p_A). Die Renten sind Differenzen davon: KR zwischen p_N und p = p_G, PR zwischen p = p_G
und p_A. Geschätzt wird mit einem Dreieck, bei gekrümmtem Rand genauer mit der Höhe in der Mitte.
Beispiel: Musterbeispiel des Checks (p_N(x) = 30 - 0,15x^2, p_A(x) = 3 + 1,2x, Gleichgewicht (10 | 15)). Ausdruck und
Bedeutung eines Terms (Teile 1 und 2) stehen gemeinsam im Abschnitt zu den Flächen; die Prüfung der Aussage (Teil 5)
fehlt auf Wunsch des Nutzers.
Farben: Zahlungsbereitschaft und KR blau, Angebotsbereitschaft und PR rose, Umsatz grau; Schätzfiguren orange.
"""
from fractions import Fraction

from manim import (
    BOLD,
    LEFT,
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
    Polygon,
    Rectangle,
    Write,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

X_MAX, Y_MAX = 15.5, 33
X_G, P_G = 10, 15


def p_n(x):
    return 30 - Fraction(15, 100) * x**2


def p_a(x):
    return 3 + Fraction(6, 5) * x


def integral_n(b):
    return 30 * b - Fraction(5, 100) * b**3


def integral_a(b):
    return 3 * b + Fraction(3, 5) * b**2


assert p_n(X_G) == p_a(X_G) == P_G
KR, PR = integral_n(X_G) - X_G * P_G, X_G * P_G - integral_a(X_G)
assert KR == 100 and PR == 60
H_0, H_M = p_n(0) - P_G, p_n(5) - P_G
assert H_0 == 15 and H_M == Fraction(45, 4)
assert Fraction(1, 2) * X_G * H_0 == 75
SCHAETZUNG = Fraction(X_G, 4) * (H_0 + 2 * H_M)
assert SCHAETZUNG == Fraction(375, 4) and round(SCHAETZUNG) == 94
assert Fraction(1, 2) * X_G * (P_G - 3) == PR
N_ENDE = (Fraction(30) / Fraction(15, 100)) ** 0.5
A_ENDE = 14.5


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def satz(*teile, groesse: float = 32, farbe: str = TEXT_LEISE):
    """Satz aus Wörtern und Formeln; Teile mit $…$ werden als Formel gesetzt."""
    mobs = [formel(teil[1:-1], groesse=groesse * 1.3, farbe=farbe) if teil.startswith("$") else
            text(teil, groesse=groesse, farbe=farbe) for teil in teile]
    return reihe(*mobs, abstand=0.15, grundlinie=True)


def rente(name: str, farbe: str, term: str):
    zeile = formel(name, "=", term, groesse=48)
    zeile[0].set_color(farbe)
    return zeile


def ergebnis(rechnung: str, wert: str, farbe: str, groesse: float = 50):
    return reihe(formel(rechnung, groesse=groesse), formel(wert, groesse=groesse, farbe=farbe),
                 text("GE", groesse=32, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 2), x_zahlen=(5, 10, 15), y_zahlen=(10, 20, 30), namen=("x", "p"),
        )
        kurve_n = achsen.plot(lambda x: float(p_n(x)), x_range=[0, float(N_ENDE)], color=GRAPH, stroke_width=5)
        kurve_a = achsen.plot(lambda x: float(p_a(x)), x_range=[0, A_ENDE], color=GRAPH, stroke_width=5)
        kurve_n.set_z_index(2)
        kurve_a.set_z_index(2)
        preis = achsen.plot(lambda x: P_G, x_range=[0, X_G])
        name_n = formel("p_N", groesse=40).next_to(achsen.c2p(12, float(p_n(12))), UR, buff=0.12)
        name_a = formel("p_A", groesse=40).next_to(achsen.c2p(A_ENDE, float(p_a(A_ENDE))), UP, buff=0.12)
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=GRAPH, radius=0.11).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(X_G, 0), ort_g, color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        linie_y = DashedLine(achsen.c2p(0, P_G), ort_g, color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        self.add(self.buehne(), achsen)

        kopf = reihe(text("Gleichgewicht:", groesse=30), formel(r"x_G=10,\quad p_G=15", groesse=40), abstand=0.2,
                     grundlinie=True).move_to([0.4, KOPF_Y, 0])
        self.einstieg(
            "Wie liest du die Renten", "am Graphen ab?",
            zusatz="(Konsumenten- und Produzentenrente)",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), *zeichnen(kurve_a), FadeIn(name_a),
                  GrowFromCenter(punkt_g), Create(linie_x), Create(linie_y)],
            kopf=kopf,
        )

        # ---------- Drei Flächen ----------
        unter_n = achsen.get_area(kurve_n, x_range=(0, X_G), color=BLAU, opacity=0.35)
        unter_a = achsen.get_area(kurve_a, x_range=(0, X_G), color=ROSE, opacity=0.35)
        unten_links = achsen.c2p(0, 0)
        umsatz = Rectangle(
            width=ort_g[0] - unten_links[0], height=ort_g[1] - unten_links[1],
            stroke_width=0, fill_color=TEXT_LEISE, fill_opacity=0.35,
        ).move_to((unten_links + ort_g) / 2)
        flaechen = self.tafel(
            titel("Drei Flächen"),
            legende(
                (formel(r"\int_0^{10}p_N(x)\,dx", groesse=46, farbe=BLAU), text("Zahlungsbereitschaft", groesse=34)),
                (formel(r"10\cdot 15", groesse=46), text("Umsatz", groesse=34)),
                (formel(r"\int_0^{10}p_A(x)\,dx", groesse=46, farbe=ROSE), text("Angebotsbereitschaft", groesse=34)),
                abstand=0.4,
            ),
            abstand=0.5,
        )
        with self.sprich(
            "Bis zur Gleichgewichtsmenge 10 gibt es drei Flächen. Unter p N liegt die Zahlungsbereitschaft "
            "der Konsumenten. Das Rechteck 10 mal 15 ist der Umsatz. Unter p A liegt die Angebotsbereitschaft "
            "der Produzenten."
        ):
            self.play(auftritt(flaechen[0]), run_time=0.5)
            self.warte_bis(0.15)
            self.play(FadeIn(unter_n), auftritt(flaechen[1][0]), run_time=0.8)
            self.warte_bis(0.5)
            self.play(FadeOut(unter_n), FadeIn(umsatz), auftritt(flaechen[1][1]), run_time=0.8)
            self.warte_bis(0.72)
            self.play(FadeOut(umsatz), FadeIn(unter_a), auftritt(flaechen[1][2]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(flaechen, shift=0.25 * UP), FadeOut(unter_a), run_time=0.4)

        # ---------- Renten als Differenz ----------
        kr = achsen.get_area(kurve_n, x_range=(0, X_G), bounded_graph=preis, color=BLAU, opacity=0.45)
        pr = achsen.get_area(kurve_a, x_range=(0, X_G), bounded_graph=preis, color=ROSE, opacity=0.45)
        renten = self.tafel(
            titel("Renten"),
            rente("KR", BLAU, r"\int_0^{10}p_N(x)\,dx-10\cdot 15"),
            satz("zwischen", "$p_N$", "und", "$p_G$"),
            rente("PR", ROSE, r"10\cdot 15-\int_0^{10}p_A(x)\,dx"),
            satz("zwischen", "$p_G$", "und", "$p_A$"),
            abstand=0.35,
        )
        with self.sprich(
            "Die Konsumentenrente ist Zahlungsbereitschaft minus Umsatz, also die Fläche zwischen p N "
            "und dem Gleichgewichtspreis. Die Produzentenrente ist Umsatz minus Angebotsbereitschaft, "
            "die Fläche zwischen dem Gleichgewichtspreis und p A."
        ):
            self.play(auftritt(renten[0]), run_time=0.5)
            self.warte_bis(0.1)
            self.play(Write(renten[1]), run_time=0.9)
            self.warte_bis(0.3)
            self.play(FadeIn(kr), auftritt(renten[2]), run_time=0.8)
            self.warte_bis(0.55)
            self.play(Write(renten[3]), run_time=0.9)
            self.warte_bis(0.8)
            self.play(FadeIn(pr), auftritt(renten[4]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(renten, shift=0.25 * UP), FadeOut(pr), run_time=0.4)

        # ---------- KR schätzen ----------
        dreieck = Polygon(achsen.c2p(0, 30), achsen.c2p(0, P_G), ort_g, color=HERVOR, stroke_width=4).set_z_index(3)
        mitte = Line(achsen.c2p(5, P_G), achsen.c2p(5, float(p_n(5))), color=HERVOR, stroke_width=5).set_z_index(3)
        h_m = formel("h_m", groesse=40, farbe=HERVOR).next_to(mitte, LEFT, buff=0.1).shift(0.25 * UP)
        h_0 = formel("h_0", groesse=40, farbe=HERVOR).next_to(achsen.c2p(0, 22.5), RIGHT, buff=0.2)
        schaetzen = self.tafel(
            titel("Konsumentenrente schätzen"),
            reihe(text("Dreieck:", groesse=34), ergebnis(r"\tfrac{1}{2}\cdot 10\cdot 15=", "75", HERVOR), abstand=0.25,
                  grundlinie=True),
            leise("Graph liegt über der Kante: mehr"),
            ergebnis(r"\tfrac{10}{4}\cdot(15+2\cdot 11{,}25)\approx", "94", BLAU),
            abstand=0.45,
        )
        with self.sprich(
            "Zum Schätzen nehmen wir ein Dreieck: 10 breit, 30 minus 15, also 15 hoch. Das sind 75 GE. "
            "Der Graph liegt aber über der schrägen Kante, die Rente ist also größer. "
            "Genauer geht es mit der Höhe in der Mitte, hier 11,25: x G Viertel mal h null plus 2 h m "
            "ergibt etwa 94 GE."
        ):
            self.play(auftritt(schaetzen[0]), Create(dreieck), run_time=0.9)
            self.warte_bis(0.2)
            self.play(Write(schaetzen[1]), run_time=0.9)
            self.warte_bis(0.38)
            self.play(welle(achsen.c2p(5, float(p_n(5))), HERVOR), auftritt(schaetzen[2]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Create(mitte), FadeIn(h_m), FadeIn(h_0), run_time=0.8)
            self.warte_bis(0.8)
            self.play(Write(schaetzen[3]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(schaetzen, shift=0.25 * UP), FadeOut(dreieck), FadeOut(mitte), FadeOut(h_m), FadeOut(h_0),
                  run_time=0.4)

        # ---------- PR schätzen ----------
        dreieck_pr = Polygon(achsen.c2p(0, P_G), achsen.c2p(0, 3), ort_g, color=HERVOR, stroke_width=4).set_z_index(3)
        pr_schaetzen = self.tafel(
            titel("Produzentenrente schätzen"),
            satz("$p_A$", "ist eine Gerade:", groesse=36),
            leise("Das Dreieck passt genau.", groesse=36),
            ergebnis(r"\tfrac{1}{2}\cdot 10\cdot 12=", "60", ROSE),
            abstand=0.45,
        )
        with self.sprich(
            "Bei der Produzentenrente ist p A eine Gerade, das Dreieck passt genau: "
            "ein halb mal 10 mal 15 minus 3, also 60 GE."
        ):
            self.play(auftritt(pr_schaetzen[0]), FadeIn(pr), run_time=0.6)
            self.warte_bis(0.2)
            self.play(Create(dreieck_pr), auftritt(pr_schaetzen[1]), auftritt(pr_schaetzen[2]), run_time=0.8)
            self.warte_bis(0.55)
            self.play(Write(pr_schaetzen[3]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(pr_schaetzen, shift=0.25 * UP), FadeOut(dreieck_pr), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(tex: str, farbe: str):
            return formel(tex, groesse=44, farbe=farbe)

        def inhalt(wort: str):
            return text(wort, groesse=32)

        punkte = aufzaehlung(
            (stichwort("KR", BLAU), satz("zwischen", "$p_N$", "und", "$p_G$", farbe=GRAPH)),
            (stichwort("PR", ROSE), satz("zwischen", "$p_G$", "und", "$p_A$", farbe=GRAPH)),
            (stichwort(r"\int_0^{x_G}p_N\,dx", BLAU), inhalt("Zahlungsbereitschaft")),
            (stichwort(r"x_G\cdot p_G", TEXT_LEISE), inhalt("Umsatz")),
            (text("schätzen", groesse=32), inhalt("Dreieck, dann Mitte")),
            abstand=0.42,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Die Renten sind die Flächen zwischen den Graphen und dem Gleichgewichtspreis. "
            "Geschätzt wird mit einem Dreieck und bei gekrümmtem Graphen mit der Höhe in der Mitte."
        ):
            for z, beginn in zip(punkte, (0.1, 0.25, 0.4, 0.5, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
