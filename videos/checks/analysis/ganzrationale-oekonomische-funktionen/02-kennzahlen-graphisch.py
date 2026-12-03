"""Check 02 – Kennzahlen ökonomischer Funktionen graphisch bestimmen.

Kernidee: Jede Kennzahl liegt auf genau einer der vier Kurven. Erst fragen „auf welcher Kurve?“, dann das Merkmal
ablesen (Achsenabschnitt, Nullstelle, Hochpunkt, Wendepunkt); bei Mengen den x-Wert, bei Beträgen den y-Wert.
Beispiel: Musterbeispiel des Checks (Monopol p(x) = -8x + 108, damit sich in G kein x²-Glied aufhebt). Hauptgraph ist das Angebotsmonopol, am Ende
wandern p, E und G ins Polypol (Marktpreis, maximaler Erlös an der Kapazitätsgrenze 13 ME).
Farben: Kurven weiß mit Namen, die besprochene Kurve hell, die übrigen gedämpft; die Kennzahl orange.
Fixkosten und gewinnmaximaler Preis werden im Training nicht abgefragt und fehlen.
"""
import numpy as np
from manim import (
    BOLD,
    DOWN,
    LEFT,
    RIGHT,
    UP,
    UR,
    AnimationGroup,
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

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT, TEXT_LEISE

X_MAX, Y_MIN, Y_MAX = 14.5, -100, 450
KAP = 13  # Kapazitätsgrenze im Polypol


def p_mono(x):
    return -8 * x + 108


def e_mono(x):
    return -8 * x**2 + 108 * x


def k(x):
    return 0.5 * x**3 - 6 * x**2 + 30 * x + 48


def g_mono(x):
    return e_mono(x) - k(x)


def g_poly(x):
    return 32 * x - k(x)


def wurzeln(koeff):
    return sorted(w.real for w in np.roots(koeff) if abs(w.imag) < 1e-9 and w.real > 0)


X_GS, X_GG = wurzeln([-0.5, -2, 78, -48])
assert abs(X_GS - 0.63) < 0.005 and abs(X_GG - 10.27) < 0.005
assert g_mono(6) == 240 and e_mono(6.75) == 364.5 and p_mono(13.5) == 0 and k(4) == 104 and 32 * KAP == 416
K_ENDE = wurzeln([0.5, -6, 30, 48 - Y_MAX])[0]
G_ENDE = wurzeln([-0.5, -2, 78, -48 - Y_MIN])[-1]
GP_ENDE = min(KAP, wurzeln([-0.5, 6, 2, -48 - Y_MIN])[-1])

LEISE = 0.25  # Deckkraft der gedämpften Kurven


def titel(inhalt: str):
    return text(inhalt, groesse=48, gewicht=BOLD)


def merkmal(inhalt: str):
    return text(inhalt, groesse=36, farbe=TEXT_LEISE)


def wert(tex: str, einheit: str):
    return reihe(formel(tex, groesse=52, farbe=HERVOR), text(einheit, groesse=34, farbe=TEXT_LEISE), abstand=0.2, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(Y_MIN, Y_MAX, 50), x_zahlen=(2, 4, 6, 8, 10, 12, 14), y_zahlen=(100, 200, 300, 400),
        )
        self.achsen_ = achsen

        def kurve(f, von, bis):
            return achsen.plot(f, x_range=[von, bis], color=GRAPH, stroke_width=5)

        self.kurven = {
            "p": kurve(p_mono, 0, 13.5),
            "E": kurve(e_mono, 0, 13.5),
            "K": kurve(k, 0, K_ENDE),
            "G": kurve(g_mono, 0, G_ENDE),
        }
        self.namen = {
            "p": formel("p", groesse=40).next_to(achsen.c2p(1.3, p_mono(1.3)), UP, buff=0.12),
            "E": formel("E", groesse=40).next_to(achsen.c2p(12.6, e_mono(12.6)), UR, buff=0.08),
            "K": formel("K", groesse=40).next_to(achsen.c2p(K_ENDE, Y_MAX), LEFT, buff=0.15),
            "G": formel("G", groesse=40).next_to(achsen.c2p(G_ENDE, Y_MIN), RIGHT, buff=0.12),
        }
        self.add(self.buehne(), achsen)

        bild = []
        for name in "pEKG":
            bild += [*zeichnen(self.kurven[name]), FadeIn(self.namen[name])]
        self.einstieg(
            "Wie liest du ökonomische", "Kennzahlen am Graphen ab?",
            bild=bild,
        )

        # ---------- Sachzusammenhang ----------
        frage = self.tafel(
            merkmal("Angebotsmonopol"),
            legende(
                (formel("p", groesse=52), text("Preis", groesse=38)),
                (formel("E", groesse=52), text("Erlös", groesse=38)),
                (formel("K", groesse=52), text("Kosten", groesse=38)),
                (formel("G", groesse=52), text("Gewinn", groesse=38)),
                abstand=0.3,
            ),
            text("Auf welcher Kurve liegt sie?", groesse=46, gewicht=BOLD),
            abstand=0.5,
        )
        with self.sprich(
            "Preis, Erlös, Kosten und Gewinn eines Unternehmens im Monopol. "
            "Für jede Kennzahl fragst du: Auf welcher Kurve liegt sie?"
        ):
            self.play(auftritt(frage[0]), auftritt(frage[1]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(auftritt(frage[2]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(frage, shift=0.25 * UP), run_time=0.4)

        # ---------- auf p ----------
        ort_ph, ort_sm = achsen.c2p(0, 108), achsen.c2p(13.5, 0)
        punkt_ph = Dot(ort_ph, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_sm = Dot(ort_sm, color=HERVOR, radius=0.12).set_z_index(3)
        auf_p = self.kennzahlen(
            "auf p", "Achsenabschnitt und Nullstelle",
            ("Höchstpreis", "108", "GE/ME"),
            ("Sättigungsmenge", "13{,}5", "ME"),
        )
        with self.sprich(
            "Auf p: Der y-Achsenabschnitt ist der Höchstpreis, 108 GE pro ME, die Nullstelle die Sättigungsmenge, 13,5 ME."
        ):
            self.play(self.fokus("p"), auftritt(auf_p[0]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(GrowFromCenter(punkt_ph), welle(ort_ph, HERVOR), auftritt(auf_p[1]), auftritt(auf_p[2][0]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_sm), welle(ort_sm, HERVOR), auftritt(auf_p[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_p, shift=0.25 * UP), FadeOut(punkt_ph), FadeOut(punkt_sm), run_time=0.4)

        # ---------- auf E ----------
        ort_e = achsen.c2p(6.75, 364.5)
        punkt_e = Dot(ort_e, color=HERVOR, radius=0.12).set_z_index(3)
        linien_e = self.hilfslinien(6.75, 364.5)
        auf_e = self.kennzahlen(
            "auf E", "Hochpunkt",
            ("erlösmaximale Menge", "6{,}75", "ME"),
            ("maximaler Erlös", "364{,}5", "GE"),
        )
        with self.sprich(
            "Auf E: Der Hochpunkt liefert erlösmaximale Menge, 6,75 ME, und maximalen Erlös, 364,5 GE."
        ):
            self.play(self.fokus("E"), auftritt(auf_e[0]), run_time=0.6)
            self.play(GrowFromCenter(punkt_e), welle(ort_e, HERVOR), auftritt(auf_e[1]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Create(linien_e[0]), auftritt(auf_e[2][0]), run_time=0.7)
            self.warte_bis(0.75)
            self.play(Create(linien_e[1]), auftritt(auf_e[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_e, shift=0.25 * UP), FadeOut(linien_e), FadeOut(punkt_e), run_time=0.4)

        # ---------- auf K ----------
        ort_w = achsen.c2p(4, 104)
        punkt_w = Dot(ort_w, color=HERVOR, radius=0.12).set_z_index(3)
        linie_w = self.hilfslinien(4, 104)[0]
        auf_k = self.kennzahlen(
            "auf K", "Wendepunkt",
            ("degressiv → progressiv", "4", "ME"),
        )
        with self.sprich(
            "Auf K: Am Wendepunkt wird das Kostenwachstum von degressiv zu progressiv, bei 4 ME."
        ):
            self.play(self.fokus("K"), auftritt(auf_k[0]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(GrowFromCenter(punkt_w), welle(ort_w, HERVOR), auftritt(auf_k[1]), run_time=0.7)
            self.warte_bis(0.75)
            self.play(Create(linie_w), auftritt(auf_k[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_k, shift=0.25 * UP), FadeOut(linie_w), FadeOut(punkt_w), run_time=0.4)

        # ---------- auf G: Nullstellen ----------
        ort_gs, ort_gg = achsen.c2p(X_GS, 0), achsen.c2p(X_GG, 0)
        punkt_gs = Dot(ort_gs, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_gg = Dot(ort_gg, color=HERVOR, radius=0.12).set_z_index(3)
        auf_g1 = self.kennzahlen(
            "auf G", "Nullstellen",
            ("Gewinnschwelle", r"\approx 0{,}6", "ME"),
            ("Gewinngrenze", r"\approx 10{,}3", "ME"),
        )
        with self.sprich(
            "Auf G: Die Nullstellen sind Gewinnschwelle und Gewinngrenze, etwa 0,6 und 10,3 ME."
        ):
            self.play(self.fokus("G"), auftritt(auf_g1[0]), run_time=0.6)
            self.play(auftritt(auf_g1[1]), run_time=0.5)
            self.warte_bis(0.5)
            self.play(GrowFromCenter(punkt_gs), welle(ort_gs, HERVOR), auftritt(auf_g1[2][0]), run_time=0.7)
            self.warte_bis(0.75)
            self.play(GrowFromCenter(punkt_gg), welle(ort_gg, HERVOR), auftritt(auf_g1[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_g1[1:], shift=0.25 * UP), FadeOut(punkt_gs), FadeOut(punkt_gg), run_time=0.4)

        # ---------- auf G: Hochpunkt ----------
        ort_g = achsen.c2p(6, 240)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.12).set_z_index(3)
        linien_g = self.hilfslinien(6, 240)
        auf_g2 = self.kennzahlen(
            "auf G", "Hochpunkt",
            ("gewinnmaximale Menge", "6", "ME"),
            ("maximaler Gewinn", "240", "GE"),
        )
        auf_g2[0].move_to(auf_g1[0])
        with self.sprich(
            "Am Hochpunkt ist der x-Wert die gewinnmaximale Menge, 6 ME, "
            "der y-Wert der maximale Gewinn, 240 GE."
        ):
            self.play(GrowFromCenter(punkt_g), welle(ort_g, HERVOR), auftritt(auf_g2[1]), run_time=0.7)
            self.warte_bis(0.3)
            self.play(Create(linien_g[0]), auftritt(auf_g2[2][0]), run_time=0.7)
            self.warte_bis(0.7)
            self.play(Create(linien_g[1]), auftritt(auf_g2[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(
            FadeOut(auf_g1[0], shift=0.25 * UP), FadeOut(auf_g2[1:], shift=0.25 * UP),
            FadeOut(linien_g), FadeOut(punkt_g), run_time=0.4,
        )

        # ---------- Polypol ----------
        neu = {
            "p": achsen.plot(lambda x: 32, x_range=[0, KAP], color=GRAPH, stroke_width=5),
            "E": achsen.plot(lambda x: 32 * x, x_range=[0, KAP], color=GRAPH, stroke_width=5),
            "G": achsen.plot(g_poly, x_range=[0, GP_ENDE], color=GRAPH, stroke_width=5),
        }
        namen_neu = {
            "p": formel("p", groesse=40).next_to(achsen.c2p(KAP, 32), UR, buff=0.08),
            "E": formel("E", groesse=40).next_to(achsen.c2p(8.5, 32 * 8.5), UP + LEFT, buff=0.1),
            "G": formel("G", groesse=40).next_to(achsen.c2p(GP_ENDE, Y_MIN), RIGHT, buff=0.12),
        }
        grenze = DashedLine(achsen.c2p(KAP, Y_MIN), achsen.c2p(KAP, Y_MAX), color=TEXT_LEISE, stroke_width=3,
                            dash_length=0.12)
        ort_emax = achsen.c2p(KAP, 32 * KAP)
        punkt_emax = Dot(ort_emax, color=HERVOR, radius=0.12).set_z_index(3)
        ort_preis = achsen.c2p(0, 32)
        poly = self.tafel(
            titel("Im Angebotspolypol"),
            VGroup(reihe(text("Marktpreis"), wert("32", "GE/ME")), merkmal("Höhe von p")).arrange(DOWN, buff=0.1),
            VGroup(reihe(text("maximaler Erlös"), wert("416", "GE")), merkmal("E an der Kapazitätsgrenze")).arrange(
                DOWN, buff=0.1),
            abstand=0.45,
        )
        with self.sprich("Und im Polypol?"):
            self.play(auftritt(poly[0]), self.fokus(None), run_time=0.5)
            self.play(
                *[Transform(self.kurven[n], neu[n]) for n in "pEG"],
                *[Transform(self.namen[n], namen_neu[n]) for n in "pEG"],
                run_time=1.6,
            )
        with self.sprich(
            "p ist waagrecht, seine Höhe ist der Marktpreis: 32 GE pro ME. "
            "E ist eine Gerade, der maximale Erlös liegt an der Kapazitätsgrenze: 416 GE."
        ):
            self.play(self.fokus("p"), welle(ort_preis, HERVOR), auftritt(poly[1]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(self.fokus("E"), Create(grenze), run_time=0.8)
            self.warte_bis(0.78)
            self.play(GrowFromCenter(punkt_emax), welle(ort_emax, HERVOR), auftritt(poly[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(poly, shift=0.25 * UP), FadeOut(punkt_emax), FadeOut(grenze), self.fokus(None),
                  run_time=0.4)

        # ---------- Kurzfassung ----------
        def kurve_name(tex: str):
            return formel(tex, groesse=56)

        def merkmale(inhalt: str):
            return text(inhalt, groesse=36)

        punkte = aufzaehlung(
            (kurve_name("p"), merkmale("Achsenabschnitt, Nullstelle, Höhe")),
            (kurve_name("E"), merkmale("Hochpunkt, Kapazitätsgrenze")),
            (kurve_name("K"), merkmale("Wendepunkt")),
            (kurve_name("G"), merkmale("Nullstellen, Hochpunkt")),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Erst die Kurve, dann das Merkmal. "
            "Auf p Preise und Sättigungsmenge, auf E das Erlösmaximum, auf K der Wendepunkt, auf G Nullstellen und Hochpunkt."
        ):
            for zeile, name, beginn in zip(punkte, "pEKG", (0.2, 0.5, 0.68, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), self.fokus(name), run_time=0.5)
            self.play(self.fokus(None), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def fokus(self, name: str | None):
        """Hebt eine Kurve hervor und dämpft die übrigen; None zeigt alle gleich hell."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if name in (None, n) else LEISE
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)

    def hilfslinien(self, x: float, y: float) -> VGroup:
        """Gestrichelt senkrecht zur x-Achse und waagrecht zur y-Achse."""
        a = self.achsen_
        ort = a.c2p(x, y)
        return VGroup(
            DashedLine(a.c2p(x, 0), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
            DashedLine(a.c2p(0, y), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
        )

    def kennzahlen(self, kurve: str, merkmal_text: str, *zeilen: tuple[str, str, str]) -> VGroup:
        """Tafel: Kurve als Titel, Merkmal darunter, je Kennzahl eine Zeile „Name  Wert Einheit“."""
        return self.tafel(
            titel(kurve),
            merkmal(merkmal_text),
            legende(*[(text(name, groesse=38), wert(tex, einheit)) for name, tex, einheit in zeilen], abstand=0.4),
            abstand=0.4,
        )
