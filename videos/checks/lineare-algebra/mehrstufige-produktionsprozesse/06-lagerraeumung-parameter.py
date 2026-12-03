"""Check 06 – Produktionsvektor zu einer Vorgabe bestimmen.

Kernidee: Jede Vorgabe wird zu einer Gleichung in t (Komponente gleich Wert, Komponente gleich Vielfaches einer
anderen, Kennzahl a + bt gleich Wert); lösen und prüfen, ob t im Bereich liegt.
Beispiel: Musterbeispiel des Checks, alle drei Vorgaben (Menge, Verhältnis, variable Kosten).
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write, rate_functions

from mcvideo import MCSzene, Matrix, auftritt, formel, kurzfassung, legende, reihe, text, untereinander
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE

KOMPONENTEN = [["50+2t"], ["80-3t"], ["30-2t"], ["t"]]
KV = [[10, 15, 20, 30]]
G = 50
IM_BEREICH = r"\quad\in[0;\,15]\ \checkmark"


def vorgabe(*zeilen: str, **farben: str) -> VGroup:
    """Wortlaut der Vorgabe in Anführungszeichen, eine Bildzeile je Argument; einzelne Wörter farbig."""
    zeilen = (f"„{zeilen[0]}", *zeilen[1:-1], f"{zeilen[-1]}“") if len(zeilen) > 1 else (f"„{zeilen[0]}“",)
    return VGroup(*[
        text(zeile, groesse=34, gewicht=BOLD, farben=farben or None) for zeile in zeilen
    ]).arrange(DOWN, buff=0.2)


def loesung(wert: int) -> "formel":
    """t = wert in Orange, dahinter grau die Prüfung, dass t im Bereich liegt."""
    zeile = formel("t", "=", str(wert), IM_BEREICH, groesse=G, farbe=HERVOR)
    zeile[3].set_color(TEXT_LEISE)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.3)
        m = Matrix(KOMPONENTEN, zeile=0.72)
        vektor = reihe(formel(r"\vec m(t)=", groesse=48), m, abstand=0.2)
        gueter = VGroup(*[
            text(f"E{i + 1}", groesse=28, farbe=TEXT_LEISE).next_to(m.klammern, RIGHT, buff=0.3).set_y(zeile[0].get_y())
            for i, zeile in enumerate(m.eintraege)
        ])
        bereich = formel(r"t\in[0;\,15]", groesse=46)
        kv = Matrix(KV, groesse=40, spalte=0.85)
        kosten = reihe(formel(r"\vec k_v=", groesse=40), kv, abstand=0.15)
        unten = reihe(bereich, kosten, abstand=0.8)
        self.auf_buehne(VGroup(VGroup(vektor, gueter), unten).arrange(DOWN, buff=0.4))
        self.add(karte)

        def faerbe(**farben: str) -> list:
            """Komponenten und ihre Güter färben: E2=HERVOR; alle übrigen werden weiß bzw. grau."""
            return [
                teil
                for i in range(4)
                for teil in (
                    m.eintraege[i][0].animate.set_color(farben.get(f"E{i + 1}", TEXT)),
                    gueter[i].animate.set_color(farben.get(f"E{i + 1}", TEXT_LEISE)),
                )
            ]

        self.einstieg(
            "Wie bestimmst du t", "zu einer Vorgabe?",
            zusatz="(mehrdeutiger Produktionsvektor)",
            bild=[Write(vektor), FadeIn(gueter), FadeIn(unten)],
            sprechtext="Wie bestimmst du t zu einer Vorgabe? Bei mehrdeutigem Produktionsvektor.",
        )

        # ---------- Vektor ----------
        weg = reihe(
            text("Vorgabe", groesse=38), text("→", groesse=38, farbe=TEXT_LEISE),
            text("Gleichung in t", groesse=38, gewicht=BOLD), text("→", groesse=38, farbe=TEXT_LEISE),
            formel("t", groesse=56, farbe=HERVOR), abstand=0.3,
        )
        self.tafel(weg)
        with self.sprich(
            "Dieser Vektor beschreibt alle Programme, die das Lager räumen: Jedes t von 0 bis 15 ist möglich. "
            "Eine Vorgabe legt t fest, denn sie wird zu einer Gleichung."
        ):
            self.warte_bis(0.4)
            self.play(bereich.animate(rate_func=rate_functions.there_and_back).scale(1.25), run_time=0.7)
            self.warte_bis(0.65)
            self.play(auftritt(VGroup(*weg[:1])), run_time=0.5)
            self.warte_bis(0.85)
            self.play(auftritt(VGroup(*weg[1:3])), run_time=0.5)
            self.play(FadeIn(VGroup(*weg[3:])), run_time=0.4)
        self.wait(0.4)

        # ---------- Menge ----------
        v1 = vorgabe("von E2 genau 50 ME", E2=HERVOR)
        g1 = formel("80-3t", "=", "50", groesse=G)
        t1 = loesung(10)
        programm = reihe(
            text("Programm:", groesse=32, farbe=TEXT_LEISE), formel(r"70,\ 50,\ 10,\ 10", groesse=46),
            text("ME", groesse=32), abstand=0.25, grundlinie=True,
        )
        self.tafel(v1, untereinander(g1, t1), programm, abstand=0.65)
        with self.sprich(
            "Von E2 sollen genau 50 ME entstehen. Das ist die zweite Komponente: 80 minus 3 t gleich 50, "
            "also t gleich 10. Das liegt im Bereich. Einsetzen liefert das Programm: 70, 50, 10 und 10."
        ):
            self.play(FadeOut(weg, shift=0.25 * UP), auftritt(v1), run_time=0.5)
            self.warte_bis(0.18)
            self.play(*faerbe(E2=HERVOR), run_time=0.5)
            self.warte_bis(0.3)
            self.play(TransformFromCopy(m.eintraege[1][0], g1[0]), FadeIn(VGroup(*g1[1:])), run_time=0.8)
            self.warte_bis(0.48)
            self.play(auftritt(VGroup(*t1[:3])), run_time=0.5)
            self.warte_bis(0.6)
            self.play(FadeIn(t1[3]), bereich.animate(rate_func=rate_functions.there_and_back).scale(1.25), run_time=0.6)
            self.warte_bis(0.76)
            self.play(auftritt(programm), run_time=0.6)
        self.wait(0.5)

        # ---------- Verhältnis ----------
        v2 = vorgabe("von E4 doppelt so viele ME", "wie von E3", E4=ROSE, E3=BLAU)
        a2 = formel("m_4", "=", r"2\cdot", "m_3", groesse=G)
        b2 = formel("t", "=", r"2\cdot", "(30-2t)", groesse=G)
        for zeile in (a2, b2):
            zeile[0].set_color(ROSE)
            zeile[3].set_color(BLAU)
        t2 = loesung(12)
        probe = formel(r"m_3=6,\quad m_4=12", groesse=40, farbe=TEXT_LEISE)
        self.tafel(v2, untereinander(a2, b2, t2), probe, abstand=0.65)
        with self.sprich(
            "Von E4 doppelt so viele wie von E3. Verdoppelt wird E3, die Menge, mit der verglichen wird: "
            "t gleich 2 mal 30 minus 2 t. Das ergibt t gleich 12."
        ):
            self.play(FadeOut(VGroup(v1, g1, t1, programm), shift=0.25 * UP), *faerbe(E4=ROSE, E3=BLAU), run_time=0.5)
            self.play(auftritt(v2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(a2), run_time=0.8)
            self.warte_bis(0.62)
            self.play(
                TransformFromCopy(m.eintraege[3][0], b2[0]), TransformFromCopy(m.eintraege[2][0], b2[3]),
                FadeIn(VGroup(b2[1], b2[2])), run_time=0.9,
            )
            self.warte_bis(0.85)
            self.play(auftritt(t2), run_time=0.5)
            self.play(FadeIn(probe), run_time=0.4)
        self.wait(0.5)

        # ---------- Geldvorgabe ----------
        v3 = vorgabe("variable Kosten von 2020 GE")
        a3 = formel("K_v(t)", "=", r"\vec k_v\cdot\vec m(t)", "=", "2300-35t", groesse=46)
        b3 = formel("2300-35t", "=", "2020", groesse=G)
        c3 = formel("35t", "=", "280", groesse=G)
        t3 = loesung(8)
        a3[2].set_color(TEXT_LEISE)
        self.tafel(v3, a3, untereinander(b3, c3, t3), abstand=0.65)
        with self.sprich(
            "Die variablen Kosten sollen 2020 GE betragen. Dafür brauchen wir die Kosten als Funktion von t: "
            "2300 minus 35 t. Gleichsetzen ergibt t gleich 8."
        ):
            self.play(FadeOut(VGroup(v2, a2, b2, t2, probe), shift=0.25 * UP), *faerbe(), run_time=0.5)
            self.play(auftritt(v3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(
                Write(VGroup(*a3[:3])), kv.alle().animate.set_color(ROSE), m.alle().animate.set_color(BLAU),
                run_time=0.8,
            )
            self.warte_bis(0.55)
            self.play(FadeIn(VGroup(*a3[3:]), shift=0.2 * LEFT), run_time=0.5)
            self.warte_bis(0.75)
            self.play(TransformFromCopy(a3[4], b3[0]), FadeIn(VGroup(*b3[1:])), run_time=0.7)
            self.play(FadeIn(c3), run_time=0.4)
            self.warte_bis(0.9)
            self.play(auftritt(t3), run_time=0.5)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        schritte = kurzfassung(
            reihe(text("Vorgabe als Gleichung in", groesse=34), formel("t", groesse=50), abstand=0.2, grundlinie=True),
            text("lösen und Bereich prüfen", groesse=34),
        )
        arten = legende(
            (text("Menge", groesse=28, farbe=TEXT_LEISE), formel("m_2=50", groesse=40)),
            (text("Verhältnis", groesse=28, farbe=TEXT_LEISE), formel(r"m_4=2\cdot m_3", groesse=40)),
            (text("Kennzahl", groesse=28, farbe=TEXT_LEISE), formel("K_v(t)=2020", groesse=40)),
            abstand=0.3,
        )
        uebersicht = VGroup(schritte[0], arten, schritte[1]).arrange(DOWN, buff=0.5, aligned_edge=LEFT)
        arten.shift(0.95 * RIGHT)
        self.tafel(uebersicht)
        self.play(
            FadeOut(VGroup(v3, a3, b3, c3, t3), shift=0.25 * UP),
            kv.alle().animate.set_color(TEXT), m.alle().animate.set_color(TEXT), run_time=0.5,
        )
        with self.sprich(
            "Kurz gesagt: Vorgabe als Gleichung in t schreiben, lösen und prüfen, ob t im Bereich liegt."
        ):
            self.play(auftritt(schritte[0]), run_time=0.5)
            self.play(FadeIn(arten, shift=0.2 * UP), run_time=0.6)
            self.warte_bis(0.55)
            self.play(auftritt(schritte[1]), bereich.animate(rate_func=rate_functions.there_and_back).scale(1.25), run_time=0.6)
        self.wait(1.2)
