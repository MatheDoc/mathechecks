"""Check 06 – Marktgleichgewicht mit Parameter: Einfluss beurteilen, Kennzahl als Term, Parameter aus Vorgabe, Grenze.

Kernidee: Der Parameter wird wie eine Zahl behandelt. Seine Wirkung zeigt der Graph (höheres Angebot: Schnittpunkt nach
links oben); eine Vorgabe wird zur Gleichung in w; die Grenze für ein Marktgleichgewicht ist Höchstpreis gleich
Mindestangebotspreis.
Beispiel: Musterbeispiel des Checks (p_A,w(x) = w · e^(0,1x), p_N(x) = 40e^(-0,1x)). Abweichung: Teil 3 (Gleichgewichtspreis
20 GE/ME) über p_N(x) = 20 und dann p_A,w(x) = 20 statt über den Term p_G = sqrt(40w); so passt der Weg zu jeder Vorgabe.
Bewusst weggelassen: Trainingsaufgaben mit dem Parameter in beiden Funktionen (Verdoppeln, Rente als Term, welche Rente
größer).
Farben: Angebot mit Parameter orange (das Objekt, das sich ändert), Nachfrage weiß; Ergebnisse orange.
"""
import math

from manim import (
    BOLD,
    DOWN,
    LEFT,
    RIGHT,
    UL,
    UP,
    UR,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    ValueTracker,
    VGroup,
    Write,
    always_redraw,
    rate_functions,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, untereinander, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 20.5, 46
W_MAX = 40  # Höchstpreis; der Tracker hält w / W_MAX zwischen 0 und 1 (Randprüfung)


def p_n(x):
    return 40 * math.exp(-0.1 * x)


def p_a(w, x):
    return w * math.exp(0.1 * x)


def x_g(w):
    return 5 * math.log(40 / w)


assert f"{x_g(5):.2f}" == "10.40" and abs(p_n(x_g(5)) - math.sqrt(200)) < 1e-9
X_20 = 10 * math.log(2)                  # p_N(x) = 20
assert f"{X_20:.2f}" == "6.93" and abs(p_n(X_20) - 20) < 1e-9
assert abs(20 / math.exp(0.1 * X_20) - 10) < 1e-9 and abs(math.sqrt(40 * 10) - 20) < 1e-9
assert p_n(0) == 40 and x_g(40) == 0


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def umformung(links: str, rechts: str, schritt: str = "", farbe: str | None = None):
    teile = [links, "=", rechts] + ([r"\quad|\," + schritt] if schritt else [])
    zeile = formel(*teile, groesse=44)
    if schritt:
        zeile[-1].set_color(TEXT_LEISE)
    if farbe:
        zeile[:3].set_color(farbe)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 5), x_zahlen=(5, 10, 15, 20), y_zahlen=(10, 20, 30, 40), namen=("x", "p"),
        )
        self.achsen_ = achsen
        kurve_n = achsen.plot(p_n, x_range=[0, X_MAX - 0.5], color=GRAPH, stroke_width=5).set_z_index(2)
        name_n = formel("p_N", groesse=40).next_to(achsen.c2p(18, p_n(18)), UP, buff=0.12)
        self.add(self.buehne(), achsen)

        anteil = ValueTracker(5 / W_MAX)
        self.anteil = anteil
        kurve_a = always_redraw(lambda: self.angebot(W_MAX * anteil.get_value()))
        name_a = always_redraw(lambda: self.angebotsname(W_MAX * anteil.get_value()))
        punkt = always_redraw(lambda: self.gleichgewicht(W_MAX * anteil.get_value()))
        w_anzeige = always_redraw(lambda: formel(f"w={round(W_MAX * anteil.get_value())}", groesse=40, farbe=HERVOR)
                                  .move_to(achsen.c2p(14, 3.5)))

        kopf = self.kopf(r"p_{A,w}(x)=w\cdot e^{0{,}1x},\quad p_N(x)=40e^{-0{,}1x}")
        self.einstieg(
            "Wie wirkt ein Parameter", "auf das Marktgleichgewicht?",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), FadeIn(kurve_a), FadeIn(name_a)],
            kopf=kopf,
        )

        # ---------- Einfluss ----------
        einfluss = self.tafel(
            reihe(titel("Einfluss von"), formel("w", groesse=54), abstand=0.2, grundlinie=True),
            reihe(formel("w", groesse=46, farbe=HERVOR), text("ist der Startwert von", groesse=34),
                  formel(r"p_{A,w}", groesse=46), abstand=0.2, grundlinie=True),
            reihe(formel("w", groesse=46, farbe=HERVOR), text("größer: Graph liegt höher", groesse=34), abstand=0.2,
                  grundlinie=True),
            reihe(formel(r"x_G", groesse=46), text("sinkt,", groesse=34), formel(r"p_G", groesse=46),
                  text("steigt", groesse=34), abstand=0.2, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "w ist der Startwert von p A. Wird w größer, liegt der Graph höher, und der Schnittpunkt mit der "
            "fallenden Nachfrage rückt nach links oben: Die Gleichgewichtsmenge sinkt, der Gleichgewichtspreis steigt."
        ):
            self.play(auftritt(einfluss[0]), FadeIn(punkt), FadeIn(w_anzeige), run_time=0.6)
            self.play(auftritt(einfluss[1]), welle(achsen.c2p(0, 5), HERVOR), run_time=0.7)
            self.warte_bis(0.25)
            self.play(auftritt(einfluss[2]), run_time=0.5)
            self.play(anteil.animate.set_value(20 / W_MAX), run_time=2.5, rate_func=rate_functions.ease_in_out_sine)
            self.warte_bis(0.7)
            self.play(auftritt(einfluss[3]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(einfluss, shift=0.25 * UP), anteil.animate.set_value(5 / W_MAX), run_time=0.8)

        # ---------- Gleichgewichtsmenge als Term ----------
        rechnung = untereinander(
            umformung(r"w\cdot e^{0{,}1x}", r"40e^{-0{,}1x}", r"\cdot e^{0{,}1x}"),
            umformung(r"w\cdot e^{0{,}2x}", "40", ":w"),
            umformung(r"e^{0{,}2x}", r"\frac{40}{w}", r"\ln"),
            umformung(r"0{,}2x", r"\ln\left(\frac{40}{w}\right)", r":0{,}2"),
            umformung(r"x_G", r"5\ln\left(\frac{40}{w}\right)", farbe=HERVOR),
            abstand=0.28,
        )
        term = self.tafel(
            titel("Gleichgewichtsmenge als Term"),
            rechnung,
            abstand=0.4,
        )
        with self.sprich(
            "Für x G in Abhängigkeit von w setzen wir gleich und lösen nach x. w bleibt dabei stehen wie eine Zahl: "
            "mal e hoch 0,1 x, durch w, logarithmieren, durch 0,2. "
            "x G ist 5 mal ln von 40 durch w."
        ):
            self.play(auftritt(term[0]), run_time=0.5)
            self.warte_bis(0.15)
            self.play(Write(rechnung[0]), run_time=0.9)
            for zeile, beginn in zip(rechnung[1:4], (0.4, 0.5, 0.62)):
                self.warte_bis(beginn)
                self.play(Write(zeile), run_time=0.7)
            self.warte_bis(0.8)
            self.play(Write(rechnung[4]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(term, shift=0.25 * UP), run_time=0.4)

        # ---------- Vorgabe: Gleichgewichtspreis 20 ----------
        preislinie = DashedLine(achsen.c2p(0, 20), achsen.c2p(X_MAX - 0.5, 20), color=TEXT_LEISE, stroke_width=3,
                                dash_length=0.12)
        ort_20 = achsen.c2p(X_20, 20)
        lot = DashedLine(achsen.c2p(X_20, 0), ort_20, color=TEXT_LEISE, stroke_width=3, dash_length=0.1)
        vorgabe = self.tafel(
            reihe(text("Vorgabe:", groesse=44, gewicht=BOLD), formel(r"p_G=20", groesse=54), abstand=0.25,
                  grundlinie=True),
            reihe(formel(r"p_N(x)=20\;\Rightarrow\;x\approx 6{,}93", groesse=46), abstand=0.1),
            reihe(formel(r"p_{A,w}(6{,}93)=20\;\Rightarrow\;", groesse=46), formel("w=10", groesse=46, farbe=HERVOR),
                  abstand=0.1, grundlinie=True),
            reihe(leise("Gleichung in"), formel("w", groesse=44, farbe=TEXT_LEISE), leise("lösen (CAS)"), abstand=0.15,
                  grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Soll der Gleichgewichtspreis 20 sein, wird die Vorgabe zur Gleichung. "
            "p N gleich 20 liefert die Menge, etwa 6,93. Dort muss auch p A 20 sein: Das ergibt w gleich 10."
        ):
            self.play(auftritt(vorgabe[0]), Create(preislinie), run_time=0.7)
            self.warte_bis(0.35)
            self.play(Write(vorgabe[1]), Create(lot), welle(ort_20, GRAPH), run_time=0.9)
            self.warte_bis(0.65)
            self.play(Write(vorgabe[2]), auftritt(vorgabe[3]), anteil.animate.set_value(10 / W_MAX), run_time=1.4)
        self.wait(0.3)
        self.play(FadeOut(vorgabe, shift=0.25 * UP), FadeOut(preislinie), FadeOut(lot), run_time=0.4)

        # ---------- Grenze ----------
        ort_40 = achsen.c2p(0, 40)
        grenze = self.tafel(
            titel("Grenze"),
            text("Mindestangebotspreis = Höchstpreis", groesse=34),
            reihe(formel(r"p_{A,w}(0)=p_N(0)\;\Rightarrow\;", groesse=46), formel("w=40", groesse=46, farbe=HERVOR),
                  abstand=0.1, grundlinie=True),
            reihe(text("ab", groesse=34), formel("w=40", groesse=44), text("kein Marktgleichgewicht", groesse=34),
                  abstand=0.2, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Kein Marktgleichgewicht gibt es, wenn das Angebot schon am Höchstpreis startet. "
            "Mindestangebotspreis gleich Höchstpreis: w gleich 40."
        ):
            self.play(auftritt(grenze[0]), anteil.animate.set_value(1), run_time=2.0,
                      rate_func=rate_functions.ease_in_out_sine)
            self.play(auftritt(grenze[1]), welle(ort_40, HERVOR), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Write(grenze[2]), run_time=0.9)
            self.play(auftritt(grenze[3]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(grenze, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(wort: str):
            return text(wort, groesse=34, gewicht=BOLD)

        def inhalt(*teile: str):
            """Wörter und das kursive w (als Formel) in einer Zeile."""
            mobs = [formel("w", groesse=42) if teil == "w" else text(teil, groesse=32) for teil in teile]
            return reihe(*mobs, abstand=0.15, grundlinie=True)

        punkte = aufzaehlung(
            (stichwort("Einfluss"), inhalt("Schnittpunkt verfolgen")),
            (stichwort("Term"), inhalt("w", "wie eine Zahl")),
            (stichwort("Vorgabe"), inhalt("Gleichung in", "w")),
            (stichwort("Grenze"), formel(r"p_{A,w}(0)=p_N(0)", groesse=42)),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Die Wirkung siehst du am Graphen. Mit w rechnest du wie mit einer Zahl, "
            "eine Vorgabe wird zur Gleichung in w, und die Grenze liegt bei Höchstpreis gleich Mindestangebotspreis."
        ):
            for z, beginn in zip(punkte, (0.05, 0.3, 0.55, 0.72)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def _ende(self, w: float) -> float:
        """Ende des Angebotsgraphen: rechter Rand oder knapp unter dem oberen Rand."""
        return min(X_MAX - 0.5, 10 * math.log((Y_MAX - 2) / w))

    def angebot(self, w: float):
        return self.achsen_.plot(lambda x: p_a(w, x), x_range=[0, self._ende(w)], color=HERVOR,
                                 stroke_width=5).set_z_index(2)

    def angebotsname(self, w: float):
        ende = self._ende(w)
        richtung = UL if ende > 5 else RIGHT
        return formel(r"p_{A,w}", groesse=38, farbe=HERVOR).next_to(self.achsen_.c2p(ende, p_a(w, ende)), richtung,
                                                                        buff=0.08)

    def gleichgewicht(self, w: float) -> VGroup:
        """Schnittpunkt mit gestricheltem Lot; ab w = 40 nur noch der gemeinsame Startpunkt."""
        a = self.achsen_
        x = max(x_g(w), 0)
        ort = a.c2p(x, p_n(x))
        return VGroup(
            Dot(ort, color=GRAPH, radius=0.11).set_z_index(3),
            DashedLine(a.c2p(x, 0), ort, color=TEXT_LEISE, stroke_width=3, dash_length=0.1),
        )
