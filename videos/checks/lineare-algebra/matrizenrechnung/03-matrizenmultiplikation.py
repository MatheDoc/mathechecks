"""Check 03 – Multiplikation.

Kernidee: Ob ein Produkt definiert ist, entscheiden die inneren Zahlen der Dimensionen; die äußeren geben die
Dimension des Ergebnisses. Gerechnet wird Zeile mal Spalte: Zeile i der linken mal Spalte j der rechten Matrix
ergibt den Eintrag in Zeile i und Spalte j.
Beispiel: Musterbeispiel des Checks (A, B, v); die Potenz (A·B)² nur mit Ergebnis, B·A nur über die Dimension.
"""
from manim import (
    BOLD,
    DOWN,
    UP,
    Create,
    FadeIn,
    FadeOut,
    TransformFromCopy,
    VGroup,
    Write,
    rate_functions,
)

from mcvideo import MCSzene, Matrix, auftritt, aufzaehlung, formel, reihe, text, zeile_mal_spalte
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE, TEXT_SCHWACH

A = [[2, -1, 3], [0, 4, 1]]
B = [[1, 5], [-2, 0], [3, 1]]
V = [[1], [0], [2]]
AV = [[8], [2]]
AB = [[13, 13], [-5, 1]]
AB2 = [[104, 182], [-70, -64]]
G = 46


def benannt(name: str, matrix: Matrix) -> VGroup:
    return reihe(formel(name + "=", groesse=G), matrix, abstand=0.2)


def dimension(links: tuple[int, int], rechts: tuple[int, int]) -> "formel":
    """(m×n)·(n×p) mit den inneren Zahlen als eigene Teile (Index 3 und 5)."""
    zeile = formel(
        "(", str(links[0]), r"\times", str(links[1]), r")\cdot(", str(rechts[0]), r"\times", str(rechts[1]), ")",
        groesse=G,
    )
    zeile[3].set_color(HERVOR)
    zeile[5].set_color(HERVOR)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.7)
        a, b, v = Matrix(A), Matrix(B), Matrix(V)
        gegeben = reihe(benannt("A", a), benannt("B", b), benannt(r"\vec v", v), abstand=0.6)
        dims = VGroup(*[
            formel(tex, groesse=34, farbe=TEXT_LEISE).next_to(matrix, DOWN, buff=0.25)
            for tex, matrix in ((r"2\times 3", a), (r"3\times 2", b), (r"3\times 1", v))
        ])
        self.auf_buehne(VGroup(gegeben, dims))
        self.add(karte)

        self.einstieg(
            "Wie multiplizierst du", "Matrizen?",
            bild=[Write(gegeben)],
        )

        # ---------- Definiert? ----------
        av = reihe(formel(r"A\cdot\vec v:", groesse=G), dimension((2, 3), (3, 1)), abstand=0.3)
        av_erg = formel(r"\Rightarrow\ 2\times 1", groesse=G)
        va = reihe(formel(r"\vec v\cdot A:", groesse=G), dimension((3, 1), (2, 3)), abstand=0.3)
        va_erg = text("nicht definiert", groesse=36, farbe=TEXT_LEISE)
        zeile1 = reihe(av, av_erg, abstand=0.3)
        zeile2 = reihe(va, va_erg, abstand=0.35)
        self.tafel(zeile1, zeile2, abstand=0.7)
        with self.sprich(
            "Zuerst: Ist das Produkt definiert? A mal v: 2 kreuz 3 mal 3 kreuz 1. "
            "Die inneren Zahlen stimmen überein, also ja. Die äußeren geben das Ergebnis: 2 kreuz 1."
        ):
            self.play(FadeIn(dims[0]), FadeIn(dims[2]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(auftritt(av), run_time=0.6)
            self.warte_bis(0.5)
            self.play(VGroup(av[1][3], av[1][5]).animate(rate_func=rate_functions.there_and_back).scale(1.4), run_time=0.6)
            self.warte_bis(0.8)
            self.play(FadeIn(av_erg, shift=0.2 * UP), run_time=0.5)
        with self.sprich("Andersherum, v mal A: Innen stehen 1 und 2. Das passt nicht."):
            self.play(auftritt(va), run_time=0.6)
            self.warte_bis(0.55)
            self.play(VGroup(va[1][3], va[1][5]).animate.set_color(TEXT_SCHWACH), FadeIn(va_erg), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(VGroup(zeile1, zeile2), shift=0.25 * UP), run_time=0.4)

        # ---------- Zeile mal Spalte: A·v ----------
        r1 = zeile_mal_spalte(a, 0, v, 0, groesse=44)
        r2 = zeile_mal_spalte(a, 1, v, 0, groesse=44)
        ergebnis_v = Matrix(AV)
        ziel_v = reihe(formel(r"A\cdot\vec v=", groesse=G), ergebnis_v, abstand=0.2)
        self.tafel(r1, ziel_v, abstand=0.8)
        r2.move_to(r1)
        for eintrag in ergebnis_v.alle():
            eintrag.set_color(HERVOR)

        def zeile_mal_v(rechnung: "formel", i: int, sprechtext: str, start: float) -> None:
            andere = [teil for teil in rechnung if all(teil is not z for _, z in rechnung.quellen)][:-1]
            with self.sprich(sprechtext):
                self.play(a.zeile(i).animate.set_color(ROSE), v.spalte(0).animate.set_color(BLAU), run_time=0.5)
                self.warte_bis(start)
                self.play(
                    *[TransformFromCopy(quelle, teil) for quelle, teil in rechnung.quellen], FadeIn(VGroup(*andere)),
                    run_time=1.0,
                )
                self.warte_bis(0.85)
                self.play(FadeIn(rechnung.ergebnis), TransformFromCopy(rechnung.ergebnis, ergebnis_v.eintraege[i][0]), run_time=0.6)
            self.wait(0.3)

        self.play(FadeIn(ziel_v[0]), Create(ergebnis_v.klammern), FadeOut(dims[0]), FadeOut(dims[2]), run_time=0.6)
        zeile_mal_v(r1, 0, "Gerechnet wird Zeile mal Spalte: 2 mal 1, plus minus 1 mal 0, plus 3 mal 2. Das ist 8.", 0.3)
        self.play(FadeOut(r1), a.zeile(0).animate.set_color(TEXT), run_time=0.4)
        zeile_mal_v(r2, 1, "Die zweite Zeile mal v ergibt 2.", 0.2)
        self.wait(0.3)
        self.play(
            FadeOut(VGroup(r2, ziel_v[0], ergebnis_v.klammern, *ergebnis_v.alle()), shift=0.25 * UP),
            a.alle().animate.set_color(TEXT), v.alle().animate.set_color(TEXT_SCHWACH),
            v.klammern.animate.set_stroke(TEXT_SCHWACH), gegeben[2][0].animate.set_color(TEXT_SCHWACH),
            run_time=0.5,
        )

        # ---------- Matrix mal Matrix ----------
        ab_dim = reihe(formel(r"A\cdot B:", groesse=G), dimension((2, 3), (3, 2)), formel(r"\Rightarrow\ 2\times 2", groesse=G), abstand=0.3)
        c11 = zeile_mal_spalte(a, 0, b, 0, groesse=40, zwischen=True)
        produkt = Matrix(AB)
        ziel_ab = reihe(formel(r"A\cdot B=", groesse=G), produkt, abstand=0.2)
        for eintrag in produkt.alle():
            eintrag.set_color(HERVOR)
        self.tafel(ab_dim, c11, ziel_ab, abstand=0.7)
        with self.sprich("Bei A mal B genauso: 2 kreuz 3 mal 3 kreuz 2 ergibt eine 2-kreuz-2-Matrix."):
            self.play(FadeIn(dims[0]), FadeIn(dims[1]), auftritt(ab_dim), run_time=0.7)
            self.warte_bis(0.7)
            self.play(FadeIn(ziel_ab[0]), Create(produkt.klammern), run_time=0.6)
        andere = [teil for teil in c11 if all(teil is not z for _, z in c11.quellen)][:-1]
        with self.sprich("Oben links: erste Zeile mal erste Spalte, also 2 plus 2 plus 9 gleich 13."):
            self.play(a.zeile(0).animate.set_color(ROSE), b.spalte(0).animate.set_color(BLAU), run_time=0.5)
            self.play(*[TransformFromCopy(quelle, teil) for quelle, teil in c11.quellen], FadeIn(VGroup(*andere)), run_time=1.0)
            self.warte_bis(0.85)
            self.play(FadeIn(c11.ergebnis), TransformFromCopy(c11.ergebnis, produkt.eintraege[0][0]), run_time=0.6)
        with self.sprich(
            "Genauso für die anderen Einträge: Zeile i mal Spalte j ergibt den Eintrag in Zeile i und Spalte j."
        ):
            self.play(FadeOut(c11, shift=0.25 * UP), run_time=0.3)
            for i, j in ((0, 1), (1, 0), (1, 1)):
                self.play(
                    a.alle().animate.set_color(TEXT), b.alle().animate.set_color(TEXT), run_time=0.15,
                )
                self.play(a.zeile(i).animate.set_color(ROSE), b.spalte(j).animate.set_color(BLAU), run_time=0.35)
                self.play(FadeIn(produkt.eintraege[i][j], scale=1.5), run_time=0.45)
        self.wait(0.4)
        self.play(
            FadeOut(ab_dim, shift=0.25 * UP), a.alle().animate.set_color(TEXT), b.alle().animate.set_color(TEXT),
            run_time=0.4,
        )

        # ---------- Potenz und Reihenfolge ----------
        quadrat = Matrix(AB2)
        potenz = reihe(formel(r"(A\cdot B)^2=", groesse=G), quadrat, abstand=0.2)
        ba = reihe(formel(r"B\cdot A:", groesse=G), dimension((3, 2), (2, 3)), formel(r"\Rightarrow\ 3\times 3", groesse=G), abstand=0.3)
        anordnung = self.tafel(ziel_ab.copy(), potenz, ba, abstand=0.7)
        with self.sprich(
            "A mal B ist quadratisch. Deshalb gibt es auch das Quadrat: A mal B mal sich selbst, wieder Zeile mal Spalte."
        ):
            self.play(ziel_ab.animate.move_to(anordnung[0]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(potenz), run_time=0.8)
        with self.sprich("Und B mal A? Das ist auch definiert, aber eine 3-kreuz-3-Matrix. Die Reihenfolge zählt."):
            self.play(auftritt(ba), run_time=0.7)
        self.wait(0.6)

        # ---------- Kurzfassung ----------
        self.play(FadeOut(VGroup(ziel_ab, potenz, ba), shift=0.25 * UP), FadeOut(VGroup(dims[0], dims[1])), run_time=0.4)
        liste = aufzaehlung(
            (text("definiert", groesse=36, gewicht=BOLD), text("innere Zahlen gleich", groesse=36)),
            (text("Ergebnis", groesse=36, gewicht=BOLD), text("äußere Zahlen", groesse=36)),
            (text("rechnen", groesse=36, gewicht=BOLD), text("Zeile mal Spalte", groesse=36)),
            (formel("A^2", groesse=52), reihe(formel(r"A\cdot A,", groesse=46), text("nur quadratisch", groesse=36), grundlinie=True)),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Innen gleich heißt definiert, außen steht die Dimension des Ergebnisses. "
            "Gerechnet wird Zeile mal Spalte. A Quadrat gibt es nur für quadratische Matrizen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.5, 0.7)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
