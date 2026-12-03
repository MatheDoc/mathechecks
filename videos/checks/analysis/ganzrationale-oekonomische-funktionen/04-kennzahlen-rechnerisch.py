"""Check 04 – Kennzahlen ökonomischer Funktionen berechnen.

Kernidee: Erst die Kennzahl einem mathematischen Merkmal zuordnen (Wendestelle, Nullstelle, Maximalstelle,
Funktionswert), dann nach dem bekannten Verfahren rechnen; nur Lösungen im ökonomischen Definitionsbereich zählen.
Beispiel: Angebotsmonopol aus dem Musterbeispiel des Checks (p(x) = -8x + 108, G mit x²-Glied; Graphen von K und G auf der
Bühne). Didaktisch reduziert: gerechnet werden x_w, Gewinnschwelle/-grenze, x_Gmax und G_max; Höchstpreis,
Sättigungsmenge und erlösmaximale Menge stehen nur in der Kurzfassung (dasselbe Muster), das Polypol als kurzer Fall
(maximaler Erlös an der Kapazitätsgrenze, Marktpreis direkt aus p).
"""
import numpy as np
from manim import BOLD, LEFT, RIGHT, UP, AnimationGroup, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, Line, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MIN, Y_MAX = 14, -100, 350
LEISE = 0.25


def k(x):
    return 0.5 * x**3 - 6 * x**2 + 30 * x + 48


def g(x):
    return -0.5 * x**3 - 2 * x**2 + 78 * x - 48


def wurzeln(koeff):
    return sorted(w.real for w in np.roots(koeff) if abs(w.imag) < 1e-9)


X1, X_GS, X_GG = wurzeln([-0.5, -2, 78, -48])
assert abs(X1 + 14.90) < 0.005 and abs(X_GS - 0.63) < 0.005 and abs(X_GG - 10.27) < 0.005
assert g(6) == 240 and k(4) == 104 and -3 * 6 - 4 == -22
assert abs(wurzeln([-1.5, -4, 78])[0] + 26 / 3) < 1e-9 and abs(wurzeln([-1.5, -4, 78])[1] - 6) < 1e-9
K_ENDE = [w for w in wurzeln([0.5, -6, 30, 48 - Y_MAX]) if w > 0][0]
G_ENDE = wurzeln([-0.5, -2, 78, -48 - Y_MIN])[-1]


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def merkmal(inhalt: str):
    return text(inhalt, groesse=36, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 50):
    return formel(*tex, groesse=groesse)


def ergebnis(name: str, tex: str, einheit: str):
    return reihe(text(name, groesse=38), formel(tex, groesse=54, farbe=HERVOR),
                 text(einheit, groesse=34, farbe=TEXT_LEISE), abstand=0.2, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(Y_MIN, Y_MAX, 50), x_zahlen=(2, 4, 6, 8, 10, 12, 14), y_zahlen=(100, 200, 300),
        )
        self.kurven = {
            "K": achsen.plot(k, x_range=[0, K_ENDE], color=GRAPH, stroke_width=5),
            "G": achsen.plot(g, x_range=[0, G_ENDE], color=GRAPH, stroke_width=5),
        }
        self.namen = {
            "K": formel("K", groesse=40).next_to(achsen.c2p(K_ENDE, Y_MAX), LEFT, buff=0.15),
            "G": formel("G", groesse=40).next_to(achsen.c2p(G_ENDE, Y_MIN), RIGHT, buff=0.12),
        }
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie berechnest du", "ökonomische Kennzahlen?",
            bild=[*zeichnen(self.kurven["K"]), *zeichnen(self.kurven["G"]),
                  FadeIn(self.namen["K"]), FadeIn(self.namen["G"])],
        )

        # ---------- Idee ----------
        idee = self.tafel(
            text("Welches Merkmal?", groesse=46, gewicht=BOLD),
            legende(
                (text("Wendestelle", groesse=38), formel(r"f''(x)=0", groesse=50)),
                (text("Nullstelle", groesse=38), formel(r"f(x)=0", groesse=50)),
                (text("Maximalstelle", groesse=38), formel(r"f'(x)=0", groesse=50)),
                (text("Funktionswert", groesse=38), text("einsetzen", groesse=38)),
                abstand=0.38,
            ),
            abstand=0.5,
        )
        with self.sprich(
            "Jede Kennzahl ist ein Merkmal einer Funktion. Ordne sie zu, dann rechnest du wie gewohnt."
        ):
            self.play(auftritt(idee[0]), run_time=0.5)
            for z, beginn in zip(idee[1], (0.2, 0.35, 0.5, 0.65)):
                self.warte_bis(beginn)
                self.play(auftritt(z), run_time=0.4)
        self.wait(0.3)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Übergang degressiv/progressiv ----------
        ort_w = achsen.c2p(4, 104)
        punkt_w = Dot(ort_w, color=HERVOR, radius=0.12).set_z_index(3)
        wende = self.tafel(
            titel("degressiv → progressiv"),
            merkmal("Wendestelle von K"),
            rechnung(r"K''(x)=3x-12=0\ \Rightarrow\ x=4"),
            rechnung(r"K'''(4)=3\neq 0"),
            ergebnis("Übergang bei", "4", "ME"),
            abstand=0.38,
        )
        with self.sprich(
            "Übergang von degressiv zu progressiv: die Wendestelle von K. "
            "K zwei Strich gleich 0 ergibt x gleich 4, K drei Strich ist nicht 0. Also bei 4 ME."
        ):
            self.play(self.fokus("K"), auftritt(wende[0]), run_time=0.6)
            self.play(auftritt(wende[1]), run_time=0.4)
            self.warte_bis(0.3)
            self.play(Write(wende[2]), run_time=1.2)
            self.warte_bis(0.6)
            self.play(Write(wende[3]), run_time=0.8)
            self.warte_bis(0.85)
            self.play(GrowFromCenter(punkt_w), welle(ort_w, HERVOR), auftritt(wende[4]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(wende, shift=0.25 * UP), FadeOut(punkt_w), run_time=0.4)

        # ---------- Gewinnschwelle und Gewinngrenze ----------
        ort_gs, ort_gg = achsen.c2p(X_GS, 0), achsen.c2p(X_GG, 0)
        punkt_gs = Dot(ort_gs, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_gg = Dot(ort_gg, color=HERVOR, radius=0.12).set_z_index(3)
        loesungen = rechnung(r"x_1\approx-14{,}90", r"\ \ x_2\approx0{,}63", r"\ \ x_3\approx10{,}27", groesse=46)
        streich = Line(loesungen[0].get_left(), loesungen[0].get_right(), color=TEXT_LEISE, stroke_width=4)
        null = self.tafel(
            titel("Gewinnschwelle, -grenze"),
            merkmal("Nullstellen von G"),
            rechnung(r"-0{,}5x^3-2x^2+78x-48=0"),
            VGroup(loesungen, streich),
            merkmal("Mengen sind nicht negativ."),
            abstand=0.38,
        )
        with self.sprich(
            "Gewinnschwelle und Gewinngrenze sind die Nullstellen von G. G von x gleich 0 löst der Rechner."
        ):
            self.play(self.fokus("G"), auftritt(null[0]), run_time=0.6)
            self.play(auftritt(null[1]), run_time=0.4)
            self.warte_bis(0.55)
            self.play(Write(null[2]), run_time=1.0)
        with self.sprich(
            "Die negative Lösung verwerfen wir. Gewinnschwelle 0,63 ME, Gewinngrenze 10,27 ME."
        ):
            self.play(Write(loesungen), run_time=1.0)
            self.warte_bis(0.2)
            self.play(Create(streich), loesungen[0].animate.set_opacity(0.4), auftritt(null[4]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(loesungen[1].animate.set_color(HERVOR), GrowFromCenter(punkt_gs), welle(ort_gs, HERVOR),
                      run_time=0.6)
            self.warte_bis(0.82)
            self.play(loesungen[2].animate.set_color(HERVOR), GrowFromCenter(punkt_gg), welle(ort_gg, HERVOR),
                      run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(null, shift=0.25 * UP), FadeOut(punkt_gs), FadeOut(punkt_gg), run_time=0.4)

        # ---------- Gewinnmaximum ----------
        ort_g = achsen.c2p(6, 240)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.12).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(6, 0), ort_g, color=HERVOR, stroke_width=3, dash_length=0.12)
        linie_y = DashedLine(achsen.c2p(0, 240), ort_g, color=HERVOR, stroke_width=3, dash_length=0.12)
        maximum = self.tafel(
            titel("Gewinnmaximum"),
            merkmal("Maximalstelle von G"),
            rechnung(r"G'(x)=-1{,}5x^2-4x+78"),
            rechnung(r"G'(x)=0\ \Rightarrow\ x_1\approx-8{,}67,\ x_2=6"),
            rechnung(r"G''(6)=-3\cdot 6-4=-22<0"),
            ergebnis("gewinnmaximale Menge", "6", "ME"),
            rechnung(r"G(6)=-0{,}5\cdot 6^3-2\cdot 6^2+78\cdot 6-48", groesse=44),
            ergebnis("maximaler Gewinn", "240", "GE"),
            abstand=0.28,
        )
        with self.sprich(
            "Die gewinnmaximale Menge ist die Maximalstelle von G. G Strich gleich 0 ergibt minus 8,67 und 6, die negative Lösung entfällt. "
            "G zwei Strich von 6 ist negativ: Maximum bei 6 ME."
        ):
            self.play(auftritt(maximum[0]), run_time=0.5)
            self.play(auftritt(maximum[1]), run_time=0.4)
            self.warte_bis(0.2)
            self.play(Write(maximum[2]), run_time=0.8)
            self.play(Write(maximum[3]), run_time=0.8)
            self.warte_bis(0.6)
            self.play(Write(maximum[4]), run_time=1.0)
            self.warte_bis(0.85)
            self.play(Create(linie_x), GrowFromCenter(punkt_g), welle(ort_g, HERVOR), auftritt(maximum[5]),
                      run_time=0.7)
        with self.sprich("Der maximale Gewinn ist ein Funktionswert: G von 6 gleich 240 GE."):
            self.warte_bis(0.2)
            self.play(Write(maximum[6]), run_time=1.0)
            self.warte_bis(0.65)
            self.play(Create(linie_y), auftritt(maximum[7]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(maximum, shift=0.25 * UP), FadeOut(punkt_g), FadeOut(linie_x), FadeOut(linie_y),
                  self.fokus(None), run_time=0.4)

        # ---------- Polypol ----------
        poly = self.tafel(
            titel("Im Angebotspolypol"),
            rechnung(r"p(x)=32,\quad E(x)=32x", groesse=48),
            merkmal("E steigt immer: Maximum am Rand"),
            rechnung(r"E(13)=32\cdot 13=416", groesse=50),
            ergebnis("maximaler Erlös", "416", "GE"),
            merkmal("an der Kapazitätsgrenze 13 ME"),
            abstand=0.35,
        )
        with self.sprich(
            "Im Polypol ist der Marktpreis einfach der Wert von p. E steigt immer, "
            "der maximale Erlös liegt also an der Kapazitätsgrenze: E von 13 gleich 416 GE."
        ):
            self.play(auftritt(poly[0]), run_time=0.5)
            self.play(auftritt(poly[1]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(poly[2]), run_time=0.5)
            self.warte_bis(0.62)
            self.play(Write(poly[3]), run_time=0.8)
            self.play(auftritt(poly[4]), auftritt(poly[5]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(poly, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def kennzahlen(tex: str):
            return formel(tex, groesse=48)

        punkte = aufzaehlung(
            (stichwort("Wendestelle"), kennzahlen(r"x_w")),
            (stichwort("Nullstelle"), kennzahlen(r"x_{GS},\ x_{GG},\ s_m")),
            (stichwort("Maximalstelle"), kennzahlen(r"x_{Gmax},\ x_{Emax}")),
            (stichwort("Funktionswert"), kennzahlen(r"G_{max},\ E_{max},\ p_H")),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Erst das Merkmal, dann rechnen. Genauso im Monopol: "
            "Sättigungsmenge, erlösmaximale Menge und Höchstpreis."
        ):
            for z, beginn in zip(punkte, (0.05, 0.3, 0.55, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    def fokus(self, name: str | None):
        """Hebt eine Kurve hervor und dämpft die übrigen; None zeigt alle gleich hell."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if name in (None, n) else LEISE
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)
