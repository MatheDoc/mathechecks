"""Check 02 – Addition und Vielfache.

Kernidee: Addieren, Subtrahieren und Vervielfachen geschehen Eintrag für Eintrag, und wie bei Zahlen gilt:
erst vervielfachen, dann addieren. Addieren und subtrahieren nur bei gleicher Dimension.
Beispiel: Musterbeispiel des Checks (2·A − B); dazu kurz −A = (−1)·A.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, FadeIn, FadeOut, LaggedStart, ReplacementTransform, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, Matrix, auftritt, aufzaehlung, formel, reihe, text
from mcvideo.theme import HERVOR, TAFEL_BREITE, TEXT, TEXT_LEISE

A = [[1, 0, -1], [3, 2, 1]]
B = [[1, -2, 0], [4, 1, -3]]
G = 46


def klammer(wert: int) -> str:
    return f"({wert})" if wert < 0 else str(wert)


ZWEI_A = [[2 * x for x in zeile] for zeile in A]
DIFFERENZ = [[x - y for x, y in zip(za, zb)] for za, zb in zip(ZWEI_A, B)]
MINUS_A = [[-x for x in zeile] for zeile in A]


def benannt(name: str, matrix: Matrix) -> VGroup:
    return reihe(formel(name + "=", groesse=G), matrix, abstand=0.2)


def rechenmatrix(eintraege: list[list[str]], zeile: VGroup) -> Matrix:
    """Matrix aus Rechenausdrücken an der Stelle der Ergebnismatrix von zeile (Name, Matrix); breit, darf schrumpfen."""
    ziel = zeile[1]
    ausdruck = Matrix(eintraege, groesse=G * ziel.massstab())
    ausdruck.next_to(zeile[0], RIGHT, buff=0.2).set_y(ziel.get_y())
    rand = TAFEL_BREITE / 2
    if ausdruck.get_right()[0] > rand:
        links = ausdruck.get_left()[0]
        ausdruck.scale((rand - links) / ausdruck.width, about_edge=LEFT)
    return ausdruck


def ausrechnen(ausdruck: Matrix, ziel: Matrix) -> list:
    """Die Ausdrücke werden zu den Zahlen der (kompakteren) Ergebnismatrix."""
    return [
        *[ReplacementTransform(ausdruck.eintraege[i][j], ziel.eintraege[i][j]) for i in range(ziel.m) for j in range(ziel.n)],
        ReplacementTransform(ausdruck.klammern, ziel.klammern),
    ]


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.4)
        a, b = Matrix(A), Matrix(B)
        gegeben = reihe(benannt("A", a), benannt("B", b), abstand=0.8)
        dims = VGroup(*[formel(r"2\times 3", groesse=34, farbe=TEXT_LEISE).next_to(m, DOWN, buff=0.25) for m in (a, b)])
        self.auf_buehne(VGroup(gegeben, dims))
        self.add(karte)
        aufgabe = self.kopf(r"2\cdot A-B")

        self.einstieg(
            "Wie addierst und", "vervielfachst du", "Matrizen?",
            bild=[Write(gegeben)],
            kopf=aufgabe,
        )

        # ---------- Dimension ----------
        regel = VGroup(
            text("gleiche Dimension", groesse=40, gewicht=BOLD),
            formel(r"\Rightarrow\ \text{Ergebnis } 2\times 3", groesse=G),
        ).arrange(DOWN, buff=0.4)
        self.tafel(regel)
        with self.sprich(
            "Wir berechnen 2 mal A minus B. Zuerst die Dimensionen: A und B sind beide 2 kreuz 3. "
            "Nur dann dürfen wir subtrahieren, und das Ergebnis ist wieder 2 kreuz 3."
        ):
            self.warte_bis(0.3)
            self.play(FadeIn(dims), run_time=0.6)
            self.play(auftritt(regel[0]), run_time=0.5)
            self.warte_bis(0.75)
            self.play(auftritt(regel[1]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(regel, shift=0.25 * UP), FadeOut(dims), run_time=0.4)

        # ---------- Vervielfachen ----------
        zeile_2a = benannt(r"2\cdot A", Matrix(ZWEI_A))
        zeile_diff = benannt(r"2\cdot A-B", Matrix(DIFFERENZ))
        self.tafel(zeile_2a, zeile_diff, abstand=0.9)
        zwei_a, differenz = zeile_2a[1], zeile_diff[1]
        zwei_a.eintraege[0][2].set_color(HERVOR)
        differenz.eintraege[0][1].set_color(HERVOR)
        ausdruck_2a = rechenmatrix([[rf"2\cdot {klammer(x)}" for x in zeile] for zeile in A], zeile_2a)
        with self.sprich(
            "Wie bei Zahlen gilt: erst vervielfachen, dann subtrahieren. 2 mal A heißt: jeder Eintrag mal 2."
        ):
            self.warte_bis(0.45)
            self.play(FadeIn(zeile_2a[0]), Create(ausdruck_2a.klammern), run_time=0.5)
            self.play(
                LaggedStart(*[
                    TransformFromCopy(a.eintraege[i][j], ausdruck_2a.eintraege[i][j]) for i in range(2) for j in range(3)
                ], lag_ratio=0.1),
                run_time=1.2,
            )
        with self.sprich("Hinten oben etwa: 2 mal minus 1 gleich minus 2."):
            self.play(
                a.eintraege[0][2].animate.set_color(HERVOR), ausdruck_2a.eintraege[0][2].animate.set_color(HERVOR),
                run_time=0.4,
            )
            self.warte_bis(0.4)
            self.play(*ausrechnen(ausdruck_2a, zwei_a), run_time=0.8)
        self.play(a.eintraege[0][2].animate.set_color(TEXT), zwei_a.eintraege[0][2].animate.set_color(TEXT), run_time=0.3)

        # ---------- Subtrahieren ----------
        ausdruck_diff = rechenmatrix(
            [[f"{klammer(x)}-{klammer(y)}" for x, y in zip(za, zb)] for za, zb in zip(ZWEI_A, B)], zeile_diff,
        )
        with self.sprich(
            "Dann subtrahieren wir B, Eintrag für Eintrag, immer an derselben Stelle."
        ):
            self.play(FadeIn(zeile_diff[0]), Create(ausdruck_diff.klammern), run_time=0.5)
            self.play(
                LaggedStart(*[
                    TransformFromCopy(VGroup(zwei_a.eintraege[i][j], b.eintraege[i][j]), ausdruck_diff.eintraege[i][j])
                    for i in range(2) for j in range(3)
                ], lag_ratio=0.1),
                run_time=1.4,
            )
        with self.sprich("Oben in der Mitte: 0 minus minus 2 gleich 2."):
            self.play(
                *[m.eintraege[0][1].animate.set_color(HERVOR) for m in (zwei_a, b, ausdruck_diff)], run_time=0.4,
            )
            self.warte_bis(0.5)
            self.play(*ausrechnen(ausdruck_diff, differenz), run_time=0.8)
        self.wait(0.6)
        self.play(
            *[m.eintraege[0][1].animate.set_color(TEXT) for m in (zwei_a, b)],
            FadeOut(VGroup(zeile_2a, zeile_diff), shift=0.25 * UP),
            FadeOut(aufgabe),
            run_time=0.5,
        )

        # ---------- Minus vor der Matrix ----------
        minus_a = Matrix(MINUS_A)
        for eintrag in minus_a.alle():
            eintrag.set_color(HERVOR)
        zeile_minus = reihe(formel(r"-A=(-1)\cdot A=", groesse=G), minus_a, abstand=0.2)
        self.tafel(zeile_minus)
        with self.sprich("Und ein Minus vor einer Matrix? Minus A ist minus 1 mal A: Jedes Vorzeichen dreht sich um."):
            self.play(auftritt(zeile_minus[0]), Create(minus_a.klammern), run_time=0.6)
            self.warte_bis(0.55)
            self.play(
                LaggedStart(*[
                    TransformFromCopy(a.eintraege[i][j], minus_a.eintraege[i][j]) for i in range(2) for j in range(3)
                ], lag_ratio=0.1),
                run_time=1.2,
            )
        self.wait(0.6)

        # ---------- Kurzfassung ----------
        self.play(FadeOut(zeile_minus, shift=0.25 * UP), run_time=0.4)
        liste = aufzaehlung(
            (formel(r"A\pm B", groesse=48), text("eintragsweise,\ngleiche Dimension", groesse=34)),
            (formel(r"\lambda\cdot A", groesse=48), text("jeden Eintrag mal λ", groesse=34)),
            (text("zuerst", groesse=34, gewicht=BOLD), text("vervielfachen,\ndann addieren", groesse=34)),
            abstand=0.6,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Addieren und subtrahieren Eintrag für Eintrag, nur bei gleicher Dimension. "
            "Mit einer Zahl multiplizierst du jeden Eintrag. Und erst vervielfachen, dann addieren."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.45, 0.75)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
