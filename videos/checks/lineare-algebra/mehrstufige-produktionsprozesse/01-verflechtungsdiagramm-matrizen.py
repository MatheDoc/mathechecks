"""Check 01 – Verflechtungsdiagramm und Produktionsmatrizen.

Kernidee: Die Zahl am Pfeil von Input i zu Output j steht in Zeile i und Spalte j der Produktionsmatrix
(Zeile = Input, Spalte = Output); kein Pfeil bedeutet Eintrag 0.
Beispiel: Musterbeispiel des Checks (a und b in RZ, c im Diagramm); gedeutet werden der Pfeil R1 → Z2 und der
fehlende Pfeil R2 → Z1. Die Kontextnamen des Trainings (K, L, S mit KL und LS) erscheinen kurz am Ende.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, Transform, TransformFromCopy, VGroup, rate_functions

from mcvideo import (
    MCSzene,
    Verflechtungsdiagramm,
    auftritt,
    aufzaehlung,
    einpassen,
    formel,
    lichtpunkt,
    reihe,
    text,
)
from mcvideo.theme import BLAU, HERVOR, ROSE, TAFEL_BREITE

STUFEN = (("R1", "R2", "R3"), ("Z1", "Z2", "Z3"), ("E1", "E2"))
KONTEXT = (("K1", "K2", "K3"), ("L1", "L2", "L3"), ("S1", "S2"))
STUFE1 = ((0, 0, 5), (0, 1, 2), (0, 2, 1), (1, 1, 4), (2, 0, 1), (2, 2, 6))
STUFE2 = ((0, 0, 2), (0, 1, 3), (1, 0, 1), (1, 1, 2), (2, 0, 1), (2, 1, 2))
G = 34
INPUT, OUTPUT = ROSE, BLAU


def pfeil(von: str, nach: str, doppelpunkt: bool = True) -> "text":
    """„R1 → Z2“ mit Input und Output in ihren Farben."""
    return text(f"{von} → {nach}" + (":" if doppelpunkt else ""), groesse=G, farben={von: INPUT, nach: OUTPUT})


def platz(zeile: int, spalte: int, doppelpunkt: bool = False) -> "text":
    """„Zeile 1, Spalte 2“ in den Farben von Input und Output."""
    inhalt = f"Zeile {zeile}, Spalte {spalte}" + (":" if doppelpunkt else "")
    return text(inhalt, groesse=G, farben={f"Zeile {zeile}": INPUT, f"Spalte {spalte}": OUTPUT})


def ergebnis(tex: str) -> "formel":
    return formel(tex, groesse=48, farbe=HERVOR)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne()
        diagramm = self.auf_buehne(Verflechtungsdiagramm(STUFEN, STUFE1, STUFE2, luecken={(2, 0, 1): "c"}, breite=8.0))
        self.add(karte)

        self.einstieg(
            "Wie liest du ein", "Verflechtungsdiagramm?",
            zusatz="(und die Produktionsmatrizen dazu)",
            bild=diagramm.aufbau(),
        )

        # ---------- Pfeil lesen ----------
        gueter = VGroup(*[
            reihe(text(zeichen, groesse=40, gewicht=BOLD), text(name, groesse=38), abstand=0.3, grundlinie=True)
            for zeichen, name in (("R", "Rohstoffe"), ("Z", "Zwischenprodukte"), ("E", "Endprodukte"))
        ]).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        for nr, zeile in enumerate(gueter):  # gleiche Zeilenabstände trotz Unterlängen
            zeile.shift((gueter[0][0].get_y() - 0.75 * nr - zeile[0].get_y()) * UP)
        bedarf = reihe(
            formel("2", groesse=60, farbe=HERVOR), text("ME R1 für 1 ME Z2", groesse=42), abstand=0.22, grundlinie=True,
        )
        self.tafel(gueter, bedarf, abstand=1.0)
        with self.sprich(
            "Aus Rohstoffen werden Zwischenprodukte und daraus Endprodukte. "
            "Ein Pfeil zeigt vom Input zum Output, die Zahl daran ist der Bedarf: "
            "Für 1 ME Z2 braucht man 2 ME R1."
        ):
            for ebene, beginn in enumerate((0.0, 0.1, 0.22)):
                self.warte_bis(beginn)
                self.play(diagramm.betone(ebene), auftritt(gueter[ebene]), run_time=0.6)
            self.warte_bis(0.4)
            self.play(
                diagramm.markiere((1, 0, 1)), lichtpunkt(diagramm.pfeile[(1, 0, 1)][0].copy()), run_time=0.9,
            )
            self.warte_bis(0.75)
            self.play(TransformFromCopy(diagramm.wert(1, 0, 1), bedarf[0]), FadeIn(bedarf[1]), run_time=0.7)
        self.wait(0.4)

        # ---------- Produktionsmatrizen ----------
        diagramm.matrix(1, luecken={(0, 1): "a", (2, 0): "b"}, spalte=0.8, zeile=0.72)
        diagramm.matrix(2, spalte=0.8, zeile=0.72)

        def benannt(name: str, stufe: int) -> VGroup:
            """Matrix der Stufe mit ihrem Namen darüber und den Namen der Güter am Rand."""
            matrix, raender = diagramm.matrizen[stufe], diagramm.randnamen(stufe)
            raender[0].set_color(INPUT)
            raender[1].set_color(OUTPUT)
            titel = formel(name, groesse=46).next_to(raender[1], UP, buff=0.25).set_x(matrix.get_x())
            return VGroup(titel, matrix, raender)

        rz, ze = benannt("RZ", 1), benannt("ZE", 2)
        matrizen = VGroup(rz, ze).arrange(RIGHT, buff=0.8, aligned_edge=DOWN)
        merk = reihe(
            text("Zeile = Input,", groesse=36, farben={"Zeile": INPUT, "Input": INPUT}),
            text("Spalte = Output", groesse=36, farben={"Spalte": OUTPUT, "Output": OUTPUT}),
            abstand=0.3, grundlinie=True,
        )
        fall_a = reihe(pfeil("R1", "Z2"), platz(1, 2), ergebnis("a=2"), abstand=0.3, grundlinie=True)
        fall_b = reihe(platz(3, 1, doppelpunkt=True), pfeil("R3", "Z1", doppelpunkt=False), ergebnis("b=1"),
                       abstand=0.3, grundlinie=True)
        fall_c = reihe(pfeil("Z1", "E2"), platz(1, 2), ergebnis("c=3"), abstand=0.3, grundlinie=True)
        fall_0 = reihe(pfeil("R2", "Z1"), text("kein Pfeil, Eintrag", groesse=G), ergebnis("0"),
                       abstand=0.3, grundlinie=True)
        vorher = fall_a.height
        self.tafel(matrizen, merk, fall_a, abstand=0.45)
        for zeile in (fall_b, fall_c, fall_0):  # alle Fälle stehen an derselben Stelle, so groß wie der erste
            einpassen(zeile.scale(fall_a.height / vorher), TAFEL_BREITE).move_to(fall_a)

        with self.sprich(
            "Dieselben Zahlen stehen in den Produktionsmatrizen: RZ für die erste Stufe, ZE für die zweite. "
            "Zeile gleich Input, Spalte gleich Output."
        ):
            self.play(FadeOut(VGroup(gueter, bedarf), shift=0.25 * UP), diagramm.markiere(), run_time=0.5)
            self.warte_bis(0.22)
            self.play(FadeIn(rz[0]), FadeIn(rz[1]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(FadeIn(ze[0]), FadeIn(ze[1]), run_time=0.6)
            self.warte_bis(0.65)
            self.play(FadeIn(rz[2][0]), FadeIn(ze[2][0]), auftritt(merk[0]), run_time=0.6)
            self.warte_bis(0.82)
            self.play(FadeIn(rz[2][1]), FadeIn(ze[2][1]), auftritt(merk[1]), run_time=0.6)
        self.wait(0.4)

        # ---------- a: vom Pfeil in die Matrix ----------
        farben = {"von": INPUT, "nach": OUTPUT}
        with self.sprich(
            "Der Pfeil von R1 nach Z2 gehört also in Zeile 1 und Spalte 2. Dort steht a, also ist a gleich 2."
        ):
            self.play(diagramm.markiere((1, 0, 1), nur="diagramm", **farben), auftritt(fall_a[0]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(diagramm.markiere((1, 0, 1), **farben), auftritt(fall_a[1]), run_time=0.6)
            self.warte_bis(0.78)
            self.play(diagramm.loese(1, 0, 1), FadeIn(fall_a[2]), run_time=0.9)
        self.wait(0.5)

        # ---------- b: von der Matrix zum Pfeil ----------
        with self.sprich(
            "Andersherum: b steht in Zeile 3 und Spalte 1. Das ist der Pfeil von R3 nach Z1, und daran steht 1."
        ):
            self.play(
                FadeOut(fall_a, shift=0.25 * UP), diagramm.markiere((1, 2, 0), nur="matrix", **farben), run_time=0.5,
            )
            self.play(auftritt(fall_b[0]), run_time=0.5)
            self.warte_bis(0.45)
            self.play(diagramm.markiere((1, 2, 0), **farben), auftritt(fall_b[1]), run_time=0.6)
            self.warte_bis(0.82)
            self.play(diagramm.loese(1, 2, 0), FadeIn(fall_b[2]), run_time=0.9)
        self.wait(0.5)

        # ---------- c: zweite Stufe ----------
        with self.sprich(
            "c steht am Pfeil von Z1 nach E2. Zweite Stufe, also ZE: Zeile 1, Spalte 2. c ist 3."
        ):
            self.play(
                FadeOut(fall_b, shift=0.25 * UP), diagramm.markiere((2, 0, 1), nur="diagramm", **farben), run_time=0.5,
            )
            self.play(auftritt(fall_c[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(diagramm.markiere((2, 0, 1), **farben), auftritt(fall_c[1]), run_time=0.6)
            self.warte_bis(0.85)
            self.play(diagramm.loese(2, 0, 1), FadeIn(fall_c[2]), run_time=0.9)
        self.wait(0.5)

        # ---------- Kein Pfeil ----------
        with self.sprich(
            "Von R2 nach Z1 führt kein Pfeil. In der Matrix steht dort eine 0: Für Z1 wird kein R2 benötigt."
        ):
            self.play(
                FadeOut(fall_c, shift=0.25 * UP), diagramm.markiere((1, 1, 0), nur="diagramm", **farben), run_time=0.5,
            )
            self.play(auftritt(fall_0[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(diagramm.markiere((1, 1, 0), **farben), auftritt(VGroup(fall_0[1], fall_0[2])), run_time=0.6)
        self.wait(0.5)

        # ---------- Andere Namen ----------
        with self.sprich(
            "Heißen die Güter anders, etwa K, L und S, heißen die Matrizen KL und LS. Die Regel bleibt."
        ):
            self.play(FadeOut(fall_0, shift=0.25 * UP), diagramm.markiere(), run_time=0.5)
            self.warte_bis(0.2)
            self.play(diagramm.umbenennen(KONTEXT), run_time=0.8)
            self.warte_bis(0.55)
            self.play(*[
                Transform(titel, formel(name, groesse=46).scale_to_fit_height(titel.height).move_to(titel))
                for titel, name in ((rz[0], "KL"), (ze[0], "LS"))
            ], run_time=0.6)
            self.warte_bis(0.85)
            self.play(merk.animate(rate_func=rate_functions.there_and_back).scale(1.12), run_time=0.6)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        # Zurück zu den allgemeinen Namen: Die Kontextnamen waren nur ein Beispiel.
        self.play(diagramm.umbenennen(STUFEN), *[
            Transform(titel, formel(name, groesse=46).scale_to_fit_height(titel.height).move_to(titel))
            for titel, name in ((rz[0], "RZ"), (ze[0], "ZE"))
        ], run_time=0.6)
        self.play(FadeOut(VGroup(matrizen, merk), shift=0.25 * UP), run_time=0.4)
        liste = aufzaehlung(
            (text("Zahl am Pfeil", groesse=G, gewicht=BOLD), text("Input für 1 ME Output", groesse=G)),
            (text("Zeile", groesse=G, gewicht=BOLD), text("Input", groesse=G)),
            (text("Spalte", groesse=G, gewicht=BOLD), text("Output", groesse=G)),
            (text("kein Pfeil", groesse=G, gewicht=BOLD), text("Eintrag 0", groesse=G)),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Die Zahl am Pfeil ist der Bedarf für 1 ME Output. "
            "Sie steht in der Zeile des Inputs und der Spalte des Outputs. Kein Pfeil heißt 0."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.42, 0.6, 0.82)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
        self.wait(1.0)
