"""Check 04 – Inverse 2x2.

Kernidee: Die Inverse ist die Matrix mit A·A⁻¹ = E. Berechnet wird sie, indem man (A | E) mit Zeilenumformungen
zu (E | A⁻¹) umformt; geprüft wird mit dem Produkt, auch wenn ein Parameter darin steht.
Beispiel: Musterbeispiel des Checks (A = (1 2; 2 3)); der Parameterfall stammt aus dem Skript (t = −5).
"""
from manim import (
    BOLD,
    DOWN,
    UP,
    Create,
    FadeIn,
    FadeOut,
    LaggedStart,
    ReplacementTransform,
    TransformFromCopy,
    VGroup,
    Write,
    rate_functions,
)

from mcvideo import ErweiterteMatrix, MCSzene, Matrix, auftritt, aufzaehlung, einpassen, formel, reihe, schritt, text
from mcvideo.theme import HERVOR, TAFEL_BREITE, TEXT_LEISE

A = [[1, 2], [2, 3]]
E = [[1, 0], [0, 1]]
INVERSE = [[-3, 2], [2, -1]]
A2 = [[3, 1], [5, 2]]
B2 = [[2, -1], ["t", 3]]
AB = [["6+t", 0], ["10+2t", 1]]
zeilenname = ErweiterteMatrix.zeilenname


def benannt(name: str, matrix: Matrix, groesse: float = 46) -> VGroup:
    return reihe(formel(name + "=", groesse=groesse), matrix, abstand=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.6)
        a = Matrix(A)
        bild_a = self.auf_buehne(benannt("A", a).scale(1.3))
        self.add(karte)

        self.einstieg(
            "Wie bestimmst du", "die Inverse einer", "2×2-Matrix?",
            bild=[Write(bild_a)],
            sprechtext="Wie bestimmst du die Inverse einer 2-kreuz-2-Matrix?",
        )

        # ---------- Idee ----------
        idee = formel("A", r"\cdot", "A^{-1}", "=", "E", groesse=56)
        idee[2].set_color(HERVOR)
        e = Matrix(E)
        e_zeile = benannt("E", e)
        self.tafel(idee, e_zeile, abstand=0.8)
        with self.sprich(
            "Die Inverse spielt die Rolle des Kehrwerts: A mal A hoch minus 1 ergibt die Einheitsmatrix E."
        ):
            self.play(auftritt(idee), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(e_zeile), run_time=0.6)
        self.wait(0.3)

        # ---------- Schritt 1: (A | E) ----------
        m = self.auf_buehne(ErweiterteMatrix(
            [a_werte + e_werte for a_werte, e_werte in zip(A, E)],
            links=2, breiteste_umformung=zeilenname(0) + r"-2\cdot" + zeilenname(1),
        ))
        kopf1 = schritt(1, "A und E nebeneinander")
        self.tafel(kopf1)
        with self.sprich("Schritt 1: A und E nebeneinander schreiben."):
            self.play(FadeOut(idee, shift=0.25 * UP), auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.3)
            self.play(
                *[ReplacementTransform(a.eintraege[i][j], m.eintraege[i][j]) for i in range(2) for j in range(2)],
                *[ReplacementTransform(e.eintraege[i][j], m.eintraege[i][2 + j]) for i in range(2) for j in range(2)],
                FadeOut(VGroup(bild_a[0], a.klammern, e_zeile[0], e.klammern)),
                Create(m.klammern), Create(m.strich), *[FadeIn(n) for n in m.namen],
                run_time=1.4,
            )
        self.wait(0.3)
        self.play(FadeOut(kopf1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2: umformen ----------
        kopf2 = schritt(2, "Umformen, bis links E steht")
        probe = m.nebenrechnung(0, 1, 2, 0)  # legt nur die Höhe fest
        self.tafel(kopf2, probe, abstand=0.6)
        kopf2.set_x(0)
        y = probe[0][0][0].get_y()
        hinweis = text("Jede Umformung gilt für die ganze Zeile", groesse=34, farbe=TEXT_LEISE)
        einpassen(hinweis, TAFEL_BREITE).move_to([0, y - 0.8, 0])
        with self.sprich(
            "Schritt 2: umformen, bis links E steht. Jede Umformung gilt für die ganze Zeile."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.45)
            self.play(auftritt(hinweis), run_time=0.5)
        self.play(FadeOut(hinweis, shift=0.25 * UP), run_time=0.4)

        self.zeilenumformung(
            m, 1, 2, 0, y=y, farben={0: HERVOR},
            sprechtext="Zeile 2 minus 2-mal Zeile 1: Links unten steht jetzt eine 0.",
        )
        self.umformungen(
            m, [(1, -1)], farben={1: {1: HERVOR}},
            sprechtext="Zeile 2 mal minus 1: Auf der Diagonale steht eine 1.",
        )
        self.play(m.entfaerben(), run_time=0.3)
        self.umformungen(
            m, [(0, 2, 1)], farben={0: {1: HERVOR}},
            sprechtext="Zeile 1 minus 2-mal Zeile 2: Auch oben rechts steht eine 0.",
        )
        self.play(FadeOut(kopf2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3: ablesen ----------
        kopf3 = schritt(3, "Rechts ablesen")
        inverse = Matrix(INVERSE, farbe=HERVOR)
        ergebnis = reihe(formel("A^{-1}", "=", groesse=46), inverse, abstand=0.2)
        ergebnis[0][0].set_color(HERVOR)
        self.tafel(kopf3, ergebnis, abstand=0.7)
        with self.sprich("Schritt 3: Links steht E. Rechts steht die Inverse."):
            self.play(m.entfaerben(), auftritt(kopf3), run_time=0.5)
            self.play(
                *[eintrag.animate(rate_func=rate_functions.there_and_back).scale(1.3) for eintrag in m.links_block()],
                run_time=0.7,
            )
            self.warte_bis(0.5)
            self.play(m.rechts_block().animate.set_color(HERVOR), run_time=0.4)
            self.play(
                TransformFromCopy(m.rechts_block(), inverse.alle()), FadeIn(inverse.klammern), FadeIn(ergebnis[0]),
                run_time=0.9,
            )
        self.wait(0.8)

        # ---------- Prüfen mit Parameter ----------
        a2, b2 = Matrix(A2), Matrix(B2)
        b2.eintraege[1][0].set_color(HERVOR)
        gegeben = self.auf_buehne(reihe(benannt("A", a2), benannt("B", b2), abstand=0.8))
        frage_ab = formel("A", r"\cdot", "B", "=", "E", "?", groesse=52)
        self.tafel(frage_ab)
        with self.sprich(
            "Prüfen geht mit dem Produkt: A mal B muss E ergeben. Hier steht in B ein t."
        ):
            self.play(
                FadeOut(VGroup(m.klammern, m.strich, *m.namen, *[e for z in m.eintraege for e in z])),
                FadeOut(VGroup(kopf3, ergebnis), shift=0.25 * UP),
                run_time=0.5,
            )
            self.play(FadeIn(gegeben), auftritt(frage_ab), run_time=0.7)
            self.warte_bis(0.75)
            self.play(b2.eintraege[1][0].animate(rate_func=rate_functions.there_and_back).scale(1.6), run_time=0.6)

        produkt = Matrix(AB)
        for i in range(2):
            produkt.eintraege[i][0].set_color(HERVOR)
        gleichung = reihe(formel(r"A\cdot B=", groesse=46), produkt, formel("=E", groesse=46), abstand=0.2)
        bed1 = formel("6+t=1", r"\ \Rightarrow\ ", "t=-5", groesse=44)
        bed2 = formel("10+2t=0", r"\ \Rightarrow\ ", "t=-5", groesse=44)
        for bed in (bed1, bed2):
            bed[2].set_color(HERVOR)
        bedingungen = VGroup(bed1, bed2).arrange(DOWN, buff=0.4)
        self.tafel(gleichung, bedingungen, abstand=0.7)
        with self.sprich(
            "Zeile mal Spalte ergibt diese Matrix. Vergleich mit E: "
            "6 plus t gleich 1 und 10 plus 2 t gleich 0. Beides ergibt t gleich minus 5."
        ):
            self.play(FadeOut(frage_ab, shift=0.25 * UP), FadeIn(gleichung[0]), Create(produkt.klammern), run_time=0.5)
            self.play(LaggedStart(*[FadeIn(eintrag, scale=1.3) for eintrag in produkt.alle()], lag_ratio=0.2), run_time=1.0)
            self.play(FadeIn(gleichung[2]), run_time=0.4)
            self.warte_bis(0.35)
            self.play(TransformFromCopy(produkt.eintraege[0][0], bed1[0]), run_time=0.7)
            self.warte_bis(0.55)
            self.play(TransformFromCopy(produkt.eintraege[1][0], bed2[0]), run_time=0.7)
            self.warte_bis(0.8)
            self.play(FadeIn(VGroup(bed1[1:], bed2[1:])), run_time=0.6)
        self.wait(0.8)

        # ---------- Kurzfassung ----------
        self.play(FadeOut(VGroup(gleichung, bedingungen), shift=0.25 * UP), run_time=0.4)
        liste = aufzaehlung(
            (text("invers", groesse=36, gewicht=BOLD), formel(r"A\cdot B=E", groesse=50)),
            (text("berechnen", groesse=36, gewicht=BOLD), formel(r"(A\mid E)\ \to\ (E\mid A^{-1})", groesse=50)),
            (text("Nullzeile", groesse=36, gewicht=BOLD), text("keine Inverse", groesse=36)),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Invers heißt, das Produkt ist E. Berechnen: A und E nebeneinander, umformen, "
            "bis links E steht. Bei einer Nullzeile links gibt es keine Inverse."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.35, 0.75)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
