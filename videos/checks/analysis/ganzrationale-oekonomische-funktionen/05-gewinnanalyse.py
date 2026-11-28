"""Check 05 – Gewinnsituationen im Angebotsmonopol analysieren.

Kernidee: Die gewinnmaximale Menge kommt aus G, der gewinnmaximale Preis aus p. Beide zusammen bilden den Cournotschen
Punkt C(x_Gmax | p(x_Gmax)); er liegt auf p, nicht auf G.
Beispiel: Velotec aus dem Musterbeispiel des Checks (Preis-Absatz-Funktion aus Höchstpreis und Preisrückgang,
C(6 | 48)). Dazu die Fixkostenerhöhung aus dem Skript (+52 GE): G rutscht nach unten, G' und damit C bleiben,
G_max sinkt auf 116 GE, höchstens tragbar sind 48 + 168 = 216 GE.
Didaktisch reduziert: Von den acht Bausteinen des Trainings stehen Mindestgewinn, Lage einer Absatzmenge und
Werbekampagne nur in der Kurzfassung; Patent, Preisgestaltung und Fixkosten aus einer Bedingung fehlen bewusst.
Die Preis-Absatz-Funktion aus zwei Preis-Mengen-Paaren kommt nicht vor.
"""
import numpy as np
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
    Transform,
    VGroup,
    Write,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle, wortlaut, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MIN, Y_MAX = 14, -100, 200
DELTA = 52  # Fixkostenerhöhung


def p(x):
    return -6 * x + 84


def k(x):
    return 0.5 * x**3 - 6 * x**2 + 30 * x + 48


def g(x):
    return p(x) * x - k(x)


def wurzeln(koeff):
    return sorted(w.real for w in np.roots(koeff) if abs(w.imag) < 1e-9)


for _x in (0.5, 3.0, 9.0):
    assert abs(g(_x) - (-0.5 * _x**3 + 54 * _x - 48)) < 1e-9
assert g(6) == 168 and p(6) == 48 and g(6) - DELTA == 116 and 48 + 168 == 216
G_ENDE = wurzeln([-0.5, 0, 54, -48 - Y_MIN])[-1]
GN_ENDE = wurzeln([-0.5, 0, 54, -48 - DELTA - Y_MIN])[-1]


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 36):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 50):
    return formel(*tex, groesse=groesse)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(Y_MIN, Y_MAX, 25), x_zahlen=(2, 4, 6, 8, 10, 12, 14), y_zahlen=(-50, 50, 100, 150),
        )
        kurve_p = achsen.plot(p, x_range=[0, 14], color=GRAPH, stroke_width=5)
        kurve_g = achsen.plot(g, x_range=[0, G_ENDE], color=GRAPH, stroke_width=5)
        name_p = formel("p", groesse=40).next_to(achsen.c2p(12.5, p(12.5)), UR, buff=0.08)
        name_g = formel("G", groesse=40).next_to(achsen.c2p(G_ENDE, Y_MIN), RIGHT, buff=0.12)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Welcher Preis bringt im", "Monopol den größten Gewinn?",
            bild=[*zeichnen(kurve_p), *zeichnen(kurve_g), FadeIn(name_p), FadeIn(name_g)],
            kopf=self.kopf(r"K(x)=0{,}5x^3-6x^2+30x+48"),
        )

        # ---------- Preis-Absatz-Funktion aus dem Text ----------
        text_p = wortlaut(
            "Höchstpreis 84 GE/ME, mit jeder",
            "weiteren ME sinkt der Preis",
            "um 6 GE/ME.",
            signal=("Höchstpreis", "84", "sinkt", "6"),
            groesse=40,
        )
        preis_fkt = rechnung(r"p(x)=-6x+84")
        erloes = rechnung(r"E(x)=p(x)\cdot x=-6x^2+84x")
        gewinn = rechnung(r"G(x)=E(x)-K(x)")
        gewinn2 = rechnung(r"G(x)=-0{,}5x^3+54x-48")
        auf = self.tafel(text_p, preis_fkt, erloes, gewinn, gewinn2, abstand=0.4)
        with self.sprich(
            "Velotec ist Monopolist. Höchstpreis 84, mit jeder weiteren ME sinkt der Preis um 6: "
            "p von x gleich minus 6 x plus 84."
        ):
            self.play(auftritt(text_p), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(preis_fkt), welle(achsen.c2p(0, 84), HERVOR), run_time=1.0)
        with self.sprich(
            "Daraus folgen Erlös und Gewinn."
        ):
            self.play(Write(erloes), run_time=1.0)
            self.play(Write(gewinn), run_time=0.7)
            self.play(Write(gewinn2), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(auf, shift=0.25 * UP), run_time=0.4)

        # ---------- Gewinnmaximale Menge ----------
        ort_g = achsen.c2p(6, 168)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.12).set_z_index(3)
        menge = self.tafel(
            titel("Gewinnmaximale Menge"),
            leise("Maximalstelle von G"),
            rechnung(r"G'(x)=-1{,}5x^2+54=0"),
            rechnung(r"x=6\quad(x=-6\ \text{entfällt})"),
            rechnung(r"G''(6)=-18<0"),
            reihe(formel(r"x_{Gmax}=", r"6", groesse=54), leise("ME", 34), abstand=0.2, grundlinie=True),
            abstand=0.35,
        )
        menge[5][0][1].set_color(HERVOR)
        with self.sprich(
            "Zuerst die gewinnmaximale Menge: G Strich gleich 0 ergibt x gleich 6, "
            "G zwei Strich ist dort negativ."
        ):
            self.play(auftritt(menge[0]), auftritt(menge[1]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(Write(menge[2]), run_time=0.9)
            self.play(Write(menge[3]), run_time=0.8)
            self.warte_bis(0.6)
            self.play(Write(menge[4]), run_time=0.8)
            self.play(GrowFromCenter(punkt_g), welle(ort_g, HERVOR), auftritt(menge[5]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(menge, shift=0.25 * UP), run_time=0.4)

        # ---------- Gewinnmaximaler Preis ----------
        ort_c = achsen.c2p(6, 48)
        punkt_c = Dot(ort_c, color=HERVOR, radius=0.14).set_z_index(3)
        senkrecht = DashedLine(ort_g, ort_c, color=HERVOR, stroke_width=3, dash_length=0.12)
        waagrecht = DashedLine(achsen.c2p(0, 48), ort_c, color=HERVOR, stroke_width=3, dash_length=0.12)
        name_c = formel("C", groesse=40, farbe=HERVOR).next_to(ort_c, DOWN + RIGHT * 0.3, buff=0.1)
        preis = self.tafel(
            titel("Gewinnmaximaler Preis"),
            leise("Preis zur Menge 6 aus p"),
            rechnung(r"p(6)=-6\cdot 6+84=", r"48"),
            reihe(text("Cournotscher Punkt", groesse=38), formel(r"C(6\mid 48)", groesse=54, farbe=HERVOR),
                  abstand=0.3, grundlinie=True),
            leise("600 Anhänger zu je 480 €"),
            abstand=0.4,
        )
        preis[2][1].set_color(HERVOR)
        with self.sprich(
            "Zu 6 ME gehört genau ein Preis, und den liefert p: p von 6 gleich 48. "
            "Das ist der gewinnmaximale Preis."
        ):
            self.play(auftritt(preis[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Create(senkrecht), auftritt(preis[1]), run_time=1.0)
            self.warte_bis(0.45)
            self.play(Write(preis[2]), GrowFromCenter(punkt_c), welle(ort_c, HERVOR), run_time=1.0)
            self.play(Create(waagrecht), run_time=0.6)
        with self.sprich(
            "Zusammen: der Cournotsche Punkt C 6 48. Er liegt auf p, nicht auf G. "
            "Also 600 Anhänger zu je 480 €."
        ):
            self.play(auftritt(preis[3]), FadeIn(name_c), run_time=0.6)
            self.warte_bis(0.35)
            self.play(welle(ort_c, HERVOR), run_time=0.7)
            self.warte_bis(0.65)
            self.play(auftritt(preis[4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(preis, shift=0.25 * UP), FadeOut(senkrecht), FadeOut(waagrecht), run_time=0.4)

        # ---------- Fixkosten steigen ----------
        kurve_g_neu = achsen.plot(lambda x: g(x) - DELTA, x_range=[0, GN_ENDE], color=GRAPH, stroke_width=5)
        name_g_neu = formel("G", groesse=40).next_to(achsen.c2p(GN_ENDE, Y_MIN), RIGHT, buff=0.12)
        ort_g_neu = achsen.c2p(6, 168 - DELTA)
        fix = self.tafel(
            titel("Fixkosten + 52 GE"),
            rechnung(r"G(x)=-0{,}5x^3+54x-100"),
            reihe(formel(r"G'(x)", groesse=50), leise("bleibt gleich"), abstand=0.25, grundlinie=True),
            reihe(formel(r"C(6\mid 48)", groesse=50, farbe=HERVOR), leise("bleibt"), abstand=0.25, grundlinie=True),
            reihe(formel(r"G_{max}=168-52=", r"116", groesse=50), leise("GE", 34), abstand=0.2, grundlinie=True),
            abstand=0.38,
        )
        fix[4][0][1].set_color(HERVOR)
        with self.sprich(
            "Steigen die Fixkosten um 52 GE, rutscht G um 52 nach unten."
        ):
            self.play(auftritt(fix[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(
                Transform(kurve_g, kurve_g_neu), Transform(name_g, name_g_neu), punkt_g.animate.move_to(ort_g_neu),
                Write(fix[1]), run_time=1.6,
            )
        with self.sprich(
            "G Strich bleibt gleich, denn die Konstante fällt beim Ableiten weg. "
            "Also bleibt auch der Cournotsche Punkt. Nur der maximale Gewinn sinkt, auf 116 GE."
        ):
            self.play(auftritt(fix[2]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(fix[3]), welle(ort_c, HERVOR), run_time=0.7)
            self.warte_bis(0.75)
            self.play(Write(fix[4]), welle(ort_g_neu, HERVOR), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(fix, shift=0.25 * UP), run_time=0.4)

        tragbar = self.tafel(
            titel("Höchstens tragbare Fixkosten"),
            reihe(leise("Gewinn nur, solange"), formel(r"G_{max}>0", groesse=46, farbe=TEXT_LEISE), abstand=0.2,
                  grundlinie=True),
            reihe(formel(r"48+168=", r"216", groesse=54), leise("GE", 34), abstand=0.2, grundlinie=True),
            abstand=0.4,
        )
        tragbar[2][0][1].set_color(HERVOR)
        with self.sprich(
            "Höchstens tragbar sind also Fixkosten von 48 plus 168, gleich 216 GE."
        ):
            self.play(auftritt(tragbar[0]), auftritt(tragbar[1]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(tragbar[2]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(tragbar, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=36, farbe=TEXT_LEISE)

        def ansatz(tex: str):
            return formel(tex, groesse=50)

        punkte = aufzaehlung(
            (stichwort("Cournot"), ansatz(r"C\bigl(x_{Gmax}\mid p(x_{Gmax})\bigr)")),
            (stichwort("Fixkosten"), reihe(text("C bleibt", groesse=36), abstand=0.15)),
            (stichwort("Mindestgewinn"), ansatz(r"G(x)=c")),
            (stichwort("vor/nach Maximum"), ansatz(r"G'(x)>0\ \text{oder}\ <0")),
            (stichwort("Maßnahme"), ansatz(r"G(x_2)-G(x_1)")),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Menge aus G, Preis aus p. Ändern sich die Fixkosten, bleibt C. "
            "Weitere Fragen stellst du an G: G von x gleich c, das Vorzeichen von G Strich, "
            "oder der Gewinnzuwachs einer Maßnahme."
        ):
            for z, beginn in zip(punkte, (0.03, 0.2, 0.5, 0.62, 0.78)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
