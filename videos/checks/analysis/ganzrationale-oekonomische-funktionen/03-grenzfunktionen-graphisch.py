"""Check 03 – Kennzahlen aus den Graphen der Grenzfunktionen bestimmen.

Kernidee: Der senkrechte Abstand von E' und K' ist der Grenzgewinn G'. Wo er null wird (K' läuft von unten durch E'),
ist der Gewinn maximal; der Tiefpunkt von K' ist der Übergang vom degressiven zum progressiven Kostenwachstum.
Beispiel: Velotec aus dem Musterbeispiel des Checks, ohne Abweichung. Zuerst Polypol (E' = 32), dann wird der Abstand
zum Graphen von G' (Nullstelle 8,16, Hochpunkt (4 | 26)), am Ende kippt E' ins Monopol (E'(x) = −12x + 84:
Nullstelle 7 = erlösmaximale Menge, Schnitt bei 6 = gewinnmaximale Menge).
Farben wie in Check 02: Kurven weiß mit Namen, die besprochene hell, die Kennzahl orange.
Alle drei Aufgabenarten des Trainings sind abgedeckt; „Gewinn steigt/fällt bei x“ über das Vorzeichen von G'.
"""
import math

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
    Line,
    Transform,
    VGroup,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MIN, Y_MAX = 13, -40, 60
PREIS = 32
LEISE = 0.25


def ks(x):  # K'(x)
    return 1.5 * x**2 - 12 * x + 30


def gs(x):  # G'(x) im Polypol
    return PREIS - ks(x)


def es_mono(x):  # E'(x) im Monopol
    return -12 * x + 84


X_GMAX = (12 + math.sqrt(144 + 12)) / 3
assert abs(X_GMAX - 8.16) < 0.005 and ks(4) == 6 and gs(4) == 26
assert es_mono(7) == 0 and es_mono(6) == ks(6) == 12
K_ENDE = (12 + math.sqrt(144 - 6 * (30 - Y_MAX))) / 3  # K'(x) = Y_MAX
G_ENDE = (12 + math.sqrt(144 + 6 * (PREIS - 30 - Y_MIN))) / 3  # G'(x) = Y_MIN


def titel(inhalt: str):
    return text(inhalt, groesse=48, gewicht=BOLD)


def merkmal(inhalt: str):
    return text(inhalt, groesse=36, farbe=TEXT_LEISE)


def wert(tex: str, einheit: str):
    return reihe(formel(tex, groesse=52, farbe=HERVOR), text(einheit, groesse=34, farbe=TEXT_LEISE), abstand=0.2,
                 grundlinie=True)


def zeile(name: str, tex: str, einheit: str):
    return (text(name, groesse=38), wert(tex, einheit))


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(Y_MIN, Y_MAX, 10), x_zahlen=(2, 4, 6, 8, 10, 12), y_zahlen=(-20, 20, 40),
        )
        self.achsen_ = achsen
        self.kurven = {
            "E": achsen.plot(lambda x: PREIS, x_range=[0, X_MAX], color=GRAPH, stroke_width=5),
            "K": achsen.plot(ks, x_range=[0, K_ENDE], color=GRAPH, stroke_width=5),
        }
        self.namen = {
            "E": formel("E'", groesse=40).next_to(achsen.c2p(X_MAX - 0.6, PREIS), UP, buff=0.12),
            "K": formel("K'", groesse=40).next_to(achsen.c2p(K_ENDE, Y_MAX), LEFT, buff=0.15),
        }
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Was liest du an den", "Grenzfunktionen ab?",
            bild=[*zeichnen(self.kurven["E"]), *zeichnen(self.kurven["K"]),
                  FadeIn(self.namen["E"]), FadeIn(self.namen["K"])],
        )

        # ---------- Bedeutung ----------
        bedeutung = self.tafel(
            merkmal("Velotec im Angebotspolypol"),
            legende(
                (formel("E'", groesse=52), text("Grenzerlös", groesse=38)),
                (formel("K'", groesse=52), text("Grenzkosten", groesse=38)),
                abstand=0.35,
            ),
            merkmal("Zuwachs bei einer ME mehr, in GE/ME"),
            abstand=0.5,
        )
        with self.sprich(
            "Grenzerlös und Grenzkosten: So viel bringt und kostet ungefähr eine ME mehr."
        ):
            self.play(auftritt(bedeutung[0]), auftritt(bedeutung[1]), run_time=0.6)
            self.warte_bis(0.55)
            self.play(auftritt(bedeutung[2]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(bedeutung, shift=0.25 * UP), run_time=0.4)

        # ---------- Tiefpunkt von K' ----------
        ort_t = achsen.c2p(4, 6)
        punkt_t = Dot(ort_t, color=HERVOR, radius=0.12).set_z_index(3)
        linien_t = self.hilfslinien(4, 6)
        tief = self.tafel(
            titel("Tiefpunkt von K′"),
            merkmal("Kosten steigen am langsamsten"),
            legende(zeile("degressiv → progressiv", "4", "ME"), zeile("minimale Grenzkosten", "6", "GE/ME"),
                    abstand=0.4),
            abstand=0.4,
        )
        with self.sprich(
            "Am Tiefpunkt von K Strich steigen die Kosten am langsamsten: Übergang von degressiv zu progressiv "
            "bei 4 ME, mit minimalen Grenzkosten von 6 GE pro ME."
        ):
            self.play(self.fokus("K"), auftritt(tief[0]), run_time=0.6)
            self.play(GrowFromCenter(punkt_t), welle(ort_t, HERVOR), auftritt(tief[1]), run_time=0.7)
            self.warte_bis(0.5)
            self.play(Create(linien_t[0]), auftritt(tief[2][0]), run_time=0.7)
            self.warte_bis(0.8)
            self.play(Create(linien_t[1]), auftritt(tief[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(tief, shift=0.25 * UP), FadeOut(linien_t), run_time=0.4)

        # ---------- Höhe von E' ----------
        ort_p = achsen.c2p(0, PREIS)
        preis = self.tafel(
            titel("Höhe von E′"),
            merkmal("im Polypol konstant"),
            legende(zeile("Marktpreis", "32", "GE/ME")),
            abstand=0.4,
        )
        with self.sprich("Im Polypol ist E Strich konstant, seine Höhe ist der Marktpreis: 32 GE pro ME."):
            self.play(self.fokus("E"), auftritt(preis[0]), run_time=0.6)
            self.play(auftritt(preis[1]), run_time=0.5)
            self.warte_bis(0.6)
            self.play(welle(ort_p, HERVOR), auftritt(preis[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(preis, shift=0.25 * UP), run_time=0.4)

        # ---------- Abstand: Grenzgewinn ----------
        abstand_4 = Line(achsen.c2p(4, 6), achsen.c2p(4, PREIS), color=HERVOR, stroke_width=7).set_z_index(2)
        grenz = self.tafel(
            titel("Senkrechter Abstand"),
            merkmal("Grenzgewinn"),
            formel(r"G'(4)=E'(4)-K'(4)=32-6=", r"26", groesse=48),
            merkmal("positiv: Der Gewinn steigt."),
            abstand=0.4,
        )
        grenz[2][1].set_color(HERVOR)
        with self.sprich(
            "Der senkrechte Abstand ist der Grenzgewinn. Bei 4 ME: 32 minus 6 gleich 26. "
            "Positiv, der Gewinn steigt."
        ):
            self.play(self.fokus(None), auftritt(grenz[0]), run_time=0.6)
            self.play(Create(abstand_4), auftritt(grenz[1]), run_time=0.8)
            self.warte_bis(0.35)
            self.play(auftritt(grenz[2]), run_time=0.7)
            self.warte_bis(0.78)
            self.play(auftritt(grenz[3]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(grenz, shift=0.25 * UP), run_time=0.4)

        # ---------- Schnittpunkt ----------
        ort_s = achsen.c2p(X_GMAX, PREIS)
        punkt_s = Dot(ort_s, color=HERVOR, radius=0.12).set_z_index(3)
        linie_s = DashedLine(achsen.c2p(X_GMAX, 0), ort_s, color=HERVOR, stroke_width=3, dash_length=0.12)
        schnitt = self.tafel(
            titel("Schnittpunkt"),
            merkmal("K′ läuft von unten durch E′"),
            legende(zeile("gewinnmaximale Menge", r"\approx 8{,}2", "ME")),
            abstand=0.4,
        )
        with self.sprich(
            "Wo K Strich von unten durch E Strich läuft, ist der Abstand 0: "
            "die gewinnmaximale Menge, etwa 8,2 ME."
        ):
            self.play(auftritt(schnitt[0]), FadeOut(abstand_4), run_time=0.6)
            self.play(GrowFromCenter(punkt_s), welle(ort_s, HERVOR), auftritt(schnitt[1]), run_time=0.7)
            self.warte_bis(0.7)
            self.play(Create(linie_s), auftritt(schnitt[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(schnitt, shift=0.25 * UP), FadeOut(linie_s), run_time=0.4)

        # ---------- Grenzgewinnfunktion ----------
        g_kurve = achsen.plot(gs, x_range=[0, G_ENDE], color=GRAPH, stroke_width=5)
        g_name = formel("G'", groesse=40).next_to(achsen.c2p(G_ENDE, Y_MIN), RIGHT, buff=0.12)
        ort_h, ort_n = achsen.c2p(4, 26), achsen.c2p(X_GMAX, 0)
        punkt_h = Dot(ort_h, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_n = Dot(ort_n, color=HERVOR, radius=0.12).set_z_index(3)
        stab = Line(achsen.c2p(4, 6), achsen.c2p(4, PREIS), color=HERVOR, stroke_width=7).set_z_index(2)
        stab_ziel = Line(achsen.c2p(4, 0), ort_h, color=HERVOR, stroke_width=7).set_z_index(2)
        gfun = self.tafel(
            titel("Grenzgewinnfunktion G′"),
            merkmal("über der x-Achse: Gewinn steigt"),
            legende(
                zeile("stärkster Gewinnanstieg", "4", "ME"),
                zeile("maximaler Grenzgewinn", "26", "GE/ME"),
                zeile("gewinnmaximale Menge", r"\approx 8{,}2", "ME"),
                abstand=0.35,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Trägst du den Abstand als eigene Kurve ab, erhältst du G Strich."
        ):
            self.play(auftritt(gfun[0]), FadeOut(punkt_t), FadeOut(punkt_s), self.fokus("-"), run_time=0.6)
            self.play(FadeIn(stab), run_time=0.3)
            self.play(Transform(stab, stab_ziel), run_time=0.8)
            self.play(*zeichnen(g_kurve), FadeIn(g_name), run_time=1.4)
        with self.sprich(
            "Sein Hochpunkt zeigt den stärksten Gewinnanstieg: bei 4 ME, mit 26 GE pro ME. "
            "Die Nullstelle mit Wechsel von plus nach minus ist die gewinnmaximale Menge."
        ):
            self.play(FadeOut(stab), GrowFromCenter(punkt_h), welle(ort_h, HERVOR), auftritt(gfun[1]), run_time=0.7)
            self.warte_bis(0.15)
            self.play(auftritt(gfun[2][0]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(gfun[2][1]), run_time=0.5)
            self.warte_bis(0.75)
            self.play(GrowFromCenter(punkt_n), welle(ort_n, HERVOR), auftritt(gfun[2][2]), run_time=0.7)
        self.wait(0.3)
        self.play(
            FadeOut(gfun, shift=0.25 * UP), FadeOut(g_kurve), FadeOut(g_name), FadeOut(punkt_h), FadeOut(punkt_n),
            self.fokus(None), run_time=0.5,
        )

        # ---------- Monopol ----------
        e_neu = achsen.plot(es_mono, x_range=[2, 10], color=GRAPH, stroke_width=5)
        e_name_neu = formel("E'", groesse=40).next_to(achsen.c2p(10, es_mono(10)), RIGHT, buff=0.12)
        ort_e, ort_m = achsen.c2p(7, 0), achsen.c2p(6, 12)
        punkt_e = Dot(ort_e, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_m = Dot(ort_m, color=HERVOR, radius=0.12).set_z_index(3)
        linie_m = DashedLine(achsen.c2p(6, 0), ort_m, color=HERVOR, stroke_width=3, dash_length=0.12)
        mono = self.tafel(
            titel("Im Angebotsmonopol"),
            merkmal("Nullstelle von E′, Schnittpunkt"),
            legende(
                zeile("erlösmaximale Menge", "7", "ME"),
                zeile("gewinnmaximale Menge", "6", "ME"),
                abstand=0.4,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Im Monopol fällt E Strich. Die Nullstelle ist die erlösmaximale Menge, 7 ME, "
            "der Schnitt mit K Strich die gewinnmaximale Menge, 6 ME."
        ):
            self.play(auftritt(mono[0]), auftritt(mono[1]),
                      Transform(self.kurven["E"], e_neu), Transform(self.namen["E"], e_name_neu), run_time=1.2)
            self.warte_bis(0.25)
            self.play(GrowFromCenter(punkt_e), welle(ort_e, HERVOR), auftritt(mono[2][0]),
                      run_time=0.7)
            self.warte_bis(0.65)
            self.play(GrowFromCenter(punkt_m), welle(ort_m, HERVOR), Create(linie_m),
                      auftritt(mono[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(mono, shift=0.25 * UP), FadeOut(punkt_e), FadeOut(punkt_m), FadeOut(linie_m), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=36, farbe=TEXT_LEISE)

        def kennzahl(inhalt: str):
            return text(inhalt, groesse=36)

        punkte = aufzaehlung(
            (stichwort("Tiefpunkt K′"), kennzahl("degressiv → progressiv")),
            (stichwort("Höhe E′"), kennzahl("Marktpreis")),
            (stichwort("Abstand"), kennzahl("Grenzgewinn")),
            (stichwort("Schnittpunkt"), kennzahl("gewinnmax. Menge")),
            (stichwort("Nullstelle G′"), kennzahl("gewinnmax. Menge")),
            (stichwort("Hochpunkt G′"), kennzahl("stärkster Anstieg")),
            (stichwort("Nullstelle E′"), kennzahl("erlösmax. Menge")),
            abstand=0.38,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Tiefpunkt, Höhe, Abstand und Schnittpunkt der Grenzfunktionen, "
            "dazu Nullstelle und Hochpunkt von G Strich verraten die Kennzahlen."
        ):
            for z, beginn in zip(punkte, (0.05, 0.15, 0.25, 0.38, 0.55, 0.7, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.4)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def fokus(self, name: str | None):
        """Hebt eine Kurve hervor und dämpft die übrigen; None zeigt alle hell, '-' dämpft alle."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if name in (None, n) else LEISE
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)

    def hilfslinien(self, x: float, y: float) -> VGroup:
        a = self.achsen_
        ort = a.c2p(x, y)
        return VGroup(
            DashedLine(a.c2p(x, 0), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
            DashedLine(a.c2p(0, y), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
        )
