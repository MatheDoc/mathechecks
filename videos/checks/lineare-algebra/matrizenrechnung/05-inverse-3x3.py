"""Check 05 – Inverse 3x3.

Kernidee: Gauß-Jordan in fester Reihenfolge: erst Nullen unter der Diagonale (Spalte für Spalte), dann darüber
(von der letzten Spalte aus), dann die Diagonale auf 1 bringen; rechts steht A⁻¹, Probe mit Zeile mal Spalte.
Beispiel: weicht vom Musterbeispiel ab (dort 8 Umformungen); übernommen ist das Beispiel aus dem Skript
(drei Umformungen, Diagonale schon 1, Teilen nur als Hinweis).
"""
from manim import (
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

from mcvideo import (
    ErweiterteMatrix,
    MCSzene,
    Matrix,
    auftritt,
    einpassen,
    formel,
    kurzfassung,
    reihe,
    schritt,
    text,
    zeile_mal_spalte,
)
from mcvideo.theme import BLAU, HERVOR, ROSE, TAFEL_BREITE, TEXT, TEXT_LEISE

A = [[1, 2, 0], [0, 1, 1], [1, 2, 1]]
E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
INVERSE = [[-1, -2, 2], [1, 1, -1], [-1, 0, 1]]
zeilenname = ErweiterteMatrix.zeilenname


def benannt(name: str, matrix: Matrix, groesse: float = 46) -> VGroup:
    return reihe(formel(name + "=", groesse=groesse), matrix, abstand=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.9)
        a = Matrix(A)
        bild_a = self.auf_buehne(benannt("A", a).scale(1.2))
        self.add(karte)

        self.einstieg(
            "Wie bestimmst du", "die Inverse einer", "3×3-Matrix?",
            bild=[Write(bild_a)],
            sprechtext="Wie bestimmst du die Inverse einer 3-kreuz-3-Matrix?",
        )

        # ---------- Schritt 1: (A | E) ----------
        m = self.auf_buehne(ErweiterteMatrix(
            [a_werte + e_werte for a_werte, e_werte in zip(A, E)],
            links=3, breiteste_umformung=zeilenname(0) + r"-2\cdot" + zeilenname(1),
        ))
        kopf1 = schritt(1, "A und E nebeneinander")
        self.tafel(kopf1)
        with self.sprich("Schritt 1: A und E nebeneinander schreiben, wie bei 2 kreuz 2."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(
                *[ReplacementTransform(a.eintraege[i][j], m.eintraege[i][j]) for i in range(3) for j in range(3)],
                FadeOut(VGroup(bild_a[0], a.klammern)),
                Create(m.klammern), Create(m.strich), *[FadeIn(n) for n in m.namen],
                LaggedStart(*[FadeIn(m.eintraege[i][3 + j], scale=0.6) for i in range(3) for j in range(3)], lag_ratio=0.05),
                run_time=1.4,
            )
        self.play(FadeOut(kopf1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2: Nullen unter der Diagonale ----------
        kopf2 = schritt(2, "Nullen unter der Diagonale")
        probe = m.nebenrechnung(0, 2, 1, 0)  # legt nur die Höhe fest
        self.tafel(kopf2, probe, abstand=0.6)
        kopf2.set_x(0)
        y = probe[0][0][0].get_y()
        unten = [m.eintraege[1][0], m.eintraege[2][0], m.eintraege[2][1]]
        with self.sprich(
            "Schritt 2: Unter der Diagonale sollen Nullen stehen, Spalte für Spalte von links. "
            "Zeile 2 hat vorne schon eine 0."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(*[eintrag.animate.set_color(HERVOR) for eintrag in unten], run_time=0.6)
            self.warte_bis(0.75)
            self.play(m.eintraege[1][0].animate(rate_func=rate_functions.there_and_back).scale(1.5), run_time=0.6)
        self.zeilenumformung(
            m, 2, 1, 0, y=y, farben={0: HERVOR, 1: HERVOR},
            sprechtext="Zeile 3 minus Zeile 1. Das gilt für die ganze Zeile, auch rechts vom Strich, "
            "und macht hier gleich beide Einträge zu 0.",
        )
        self.play(FadeOut(kopf2, shift=0.25 * UP), m.entfaerben(), run_time=0.4)

        # ---------- Schritt 3: Nullen über der Diagonale ----------
        kopf3 = schritt(3, "Nullen über der Diagonale")
        self.tafel(kopf3, probe.copy().set_opacity(0), abstand=0.6)
        kopf3.set_x(0)
        oben = [m.eintraege[0][1], m.eintraege[0][2], m.eintraege[1][2]]
        with self.sprich("Schritt 3: Nullen über der Diagonale, jetzt von der letzten Spalte aus."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.4)
            self.play(*[eintrag.animate.set_color(HERVOR) for eintrag in oben], run_time=0.6)
            self.play(VGroup(m.eintraege[0][2], m.eintraege[1][2]).animate(rate_func=rate_functions.there_and_back).scale(1.4), run_time=0.6)
        self.umformungen(
            m, [(1, 1, 2)], farben={1: {2: HERVOR}},
            sprechtext="Zeile 2 minus Zeile 3: Die dritte Spalte ist fertig.",
        )
        self.umformungen(
            m, [(0, 2, 1)], farben={0: {1: HERVOR}},
            sprechtext="Zeile 1 minus 2-mal Zeile 2: Jetzt ist auch die zweite Spalte fertig.",
        )
        self.play(FadeOut(kopf3, shift=0.25 * UP), m.entfaerben(), run_time=0.4)

        # ---------- Schritt 4: Diagonale auf 1 ----------
        kopf4 = schritt(4, "Diagonale auf 1 bringen")
        diagonale = VGroup(*[m.eintraege[i][i] for i in range(3)])
        hinweis = VGroup(
            text("hier schon erledigt", groesse=36),
            text("sonst: Zeile durch Diagonaleintrag teilen", groesse=32, farbe=TEXT_LEISE),
        ).arrange(direction=[0, -1, 0], buff=0.3)
        einpassen(hinweis, TAFEL_BREITE)
        self.tafel(kopf4, hinweis, abstand=0.7)
        with self.sprich(
            "Schritt 4: Auf der Diagonale sollen Einsen stehen. Hier ist das schon so. "
            "Sonst teilen wir jede Zeile durch ihren Diagonaleintrag."
        ):
            self.play(auftritt(kopf4), run_time=0.5)
            self.warte_bis(0.25)
            self.play(diagonale.animate.set_color(HERVOR), run_time=0.4)
            self.play(diagonale.animate(rate_func=rate_functions.there_and_back).scale(1.4), auftritt(hinweis[0]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(auftritt(hinweis[1]), run_time=0.5)
        self.wait(0.4)
        self.play(FadeOut(VGroup(kopf4, hinweis), shift=0.25 * UP), m.entfaerben(), run_time=0.4)

        # ---------- Schritt 5: ablesen und Probe ----------
        kopf5 = schritt(5, "Ablesen und Probe")
        inverse = Matrix(INVERSE, farbe=HERVOR)
        ergebnis = reihe(formel("A^{-1}", "=", groesse=46), inverse, abstand=0.2)
        ergebnis[0][0].set_color(HERVOR)
        self.tafel(kopf5, ergebnis, abstand=0.7)
        with self.sprich("Schritt 5: Links steht E, rechts die Inverse."):
            self.play(auftritt(kopf5), run_time=0.5)
            self.play(
                *[eintrag.animate(rate_func=rate_functions.there_and_back).scale(1.3) for eintrag in m.links_block()],
                run_time=0.6,
            )
            self.play(m.rechts_block().animate.set_color(HERVOR), run_time=0.4)
            self.play(
                TransformFromCopy(m.rechts_block(), inverse.alle()), FadeIn(inverse.klammern), FadeIn(ergebnis[0]),
                run_time=0.9,
            )
        self.wait(0.4)

        a3, inv3 = Matrix(A), Matrix(INVERSE)
        produkt = self.auf_buehne(reihe(a3, formel(r"\cdot", groesse=46), inv3, formel("=E", groesse=46), abstand=0.25))
        rechnung = zeile_mal_spalte(a3, 0, inv3, 0, groesse=46)
        einpassen(rechnung, TAFEL_BREITE).next_to(kopf5, DOWN, buff=0.8).set_x(0)
        with self.sprich(
            "Zur Probe: A mal A hoch minus 1 muss E ergeben. "
            "Erste Zeile mal erste Spalte: minus 1 plus 2 plus 0 gleich 1. Passt."
        ):
            self.play(
                FadeOut(VGroup(m.klammern, m.strich, *m.namen, *[e for z in m.eintraege for e in z])),
                FadeOut(ergebnis, shift=0.25 * UP),
                run_time=0.4,
            )
            self.play(FadeIn(produkt), run_time=0.6)
            self.warte_bis(0.3)
            self.play(a3.zeile(0).animate.set_color(ROSE), inv3.spalte(0).animate.set_color(BLAU), run_time=0.5)
            self.play(
                *[TransformFromCopy(quelle, teil) for quelle, teil in rechnung.quellen],
                FadeIn(VGroup(*[teil for teil in rechnung if all(teil is not z for _, z in rechnung.quellen)][:-1])),
                run_time=1.0,
            )
            self.warte_bis(0.8)
            self.play(FadeIn(rechnung.ergebnis, scale=1.4), run_time=0.5)
        self.wait(0.6)

        # ---------- Kurzfassung ----------
        self.play(
            FadeOut(VGroup(kopf5, rechnung), shift=0.25 * UP),
            a3.alle().animate.set_color(TEXT), inv3.alle().animate.set_color(TEXT),
            run_time=0.4,
        )
        liste = kurzfassung(
            reihe(formel(r"(A\mid E)", groesse=44), text("aufstellen", groesse=36), grundlinie=True),
            text("Nullen unter der Diagonale", groesse=36),
            text("Nullen über der Diagonale", groesse=36),
            text("Diagonale auf 1 bringen", groesse=36),
            text("rechts ablesen, Probe", groesse=36),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: A und E nebeneinander. Erst Nullen unter der Diagonale, dann darüber. "
            "Die Diagonale auf 1 bringen. Rechts ablesen, mit Probe."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.3, 0.45, 0.6, 0.8)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.4)
