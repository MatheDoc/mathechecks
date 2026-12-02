"""Check 01 – Matrizen beschreiben.

Kernidee: Erst die Zeile, dann die Spalte: bei der Dimension m×n, beim Eintrag a_ij und beim Aufstellen aus einer
Bildungsvorschrift (für jeden Platz Zeilennummer i und Spaltennummer j einsetzen).
Beispiel: unverändert aus dem Musterbeispiel des Checks (B als 3×4-Matrix, a_ij = 2i − j).
"""
from manim import BOLD, DOWN, UP, FadeIn, FadeOut, LaggedStart, VGroup, Write, rate_functions

from mcvideo import MCSzene, Matrix, auftritt, aufzaehlung, formel, reihe, text
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE

B = [[4, -1, 0, 2], [7, 3, -5, 1], [0, 6, 8, -3]]
A = [[1, 0, -1], [3, 2, 1]]
G = 46


def index_formel(name: str, i: int, j: int, *rest: str, groesse: float = G):
    """Formel name_{ij} … mit Zeilenindex in ROSE und Spaltenindex in BLAU (Glyphen 1 und 2 des ersten Teils)."""
    zeile = formel(f"{name}_{{{i}{j}}}", *rest, groesse=groesse)
    zeile[0][1].set_color(ROSE)
    zeile[0][2].set_color(BLAU)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.0)
        b = Matrix(B)
        name_b = formel("B=", groesse=G)
        bild_b = reihe(name_b, b, abstand=1.3).scale(1.15)
        nummern = b.nummern()
        self.auf_buehne(VGroup(bild_b, nummern))
        nummern = b.nummern()  # nach dem Einpassen neu, damit Größe und Lage stimmen
        nummern[0].set_color(ROSE)
        nummern[1].set_color(BLAU)
        self.add(karte)

        self.einstieg(
            "Wie beschreibst du", "eine Matrix?",
            bild=[Write(bild_b)],
        )

        # ---------- Dimension ----------
        dim = formel("3", r"\times", "4", groesse=72)
        dim[0].set_color(ROSE)
        dim[2].set_color(BLAU)
        worte = reihe(
            text("3 Zeilen", groesse=38, farben={"3": ROSE}),
            text("4 Spalten", groesse=38, farben={"4": BLAU}),
            abstand=0.8,
        )
        regel = text("Die Zeilenzahl steht zuerst.", groesse=34, farbe=TEXT_LEISE)
        self.tafel(worte, dim, regel, abstand=0.6)
        with self.sprich("Zuerst die Dimension. B hat 3 Zeilen und 4 Spalten."):
            self.warte_bis(0.35)
            self.play(LaggedStart(*[FadeIn(n, scale=1.4) for n in nummern[0]], lag_ratio=0.25), auftritt(worte[0]), run_time=0.8)
            self.warte_bis(0.65)
            self.play(LaggedStart(*[FadeIn(n, scale=1.4) for n in nummern[1]], lag_ratio=0.2), auftritt(worte[1]), run_time=0.8)
        with self.sprich("Also ist B eine 3-kreuz-4-Matrix. Die Zeilenzahl steht immer zuerst."):
            self.play(auftritt(dim), run_time=0.6)
            self.warte_bis(0.5)
            self.play(auftritt(regel), run_time=0.5)
        self.wait(0.4)
        self.play(FadeOut(VGroup(worte, dim, regel), shift=0.25 * UP), run_time=0.4)

        # ---------- Einträge ----------
        b23 = index_formel("b", 2, 3, "=", "-5", groesse=64)
        b32 = index_formel("b", 3, 2, "=", "6", groesse=64)
        for zeile in (b23, b32):
            zeile[-1].set_color(HERVOR)
        hinweis = text("erst Zeile, dann Spalte", groesse=34, farbe=TEXT_LEISE)
        self.tafel(b23, b32, hinweis, abstand=0.6)

        def zeige(eintrag: tuple[int, int], zeile: "formel") -> None:
            i, j = eintrag
            self.play(
                b.alle().animate.set_color(TEXT),
                b.zeile(i).animate.set_color(ROSE),
                b.spalte(j).animate.set_color(BLAU),
                run_time=0.6,
            )
            self.play(b.eintraege[i][j].animate.set_color(HERVOR), run_time=0.3)
            self.play(b.eintraege[i][j].animate(rate_func=rate_functions.there_and_back).scale(1.6), run_time=0.5)

        with self.sprich(
            "Ein Eintrag hat zwei Indizes. b zwei drei: Der erste Index ist die Zeile, der zweite die Spalte. "
            "Zeile 2, Spalte 3: minus 5."
        ):
            self.play(auftritt(b23[:-1]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(hinweis), run_time=0.5)
            self.warte_bis(0.7)
            zeige((1, 2), b23)
            self.play(FadeIn(b23[-1], scale=1.4), run_time=0.4)
        with self.sprich("Und b drei zwei? Zeile 3, Spalte 2: die 6. Andere Reihenfolge, anderer Eintrag."):
            self.play(auftritt(b32[:-1]), run_time=0.5)
            self.warte_bis(0.2)
            zeige((2, 1), b32)
            self.play(FadeIn(b32[-1], scale=1.4), run_time=0.4)
        self.wait(0.6)

        # ---------- Bildungsvorschrift ----------
        platzhalter = Matrix([[f"a_{{{i}{j}}}" for j in (1, 2, 3)] for i in (1, 2)], farbe=TEXT_LEISE)
        vorschrift = formel("a_{ij}", "=", "2", "i", "-", "j", groesse=52)
        vorschrift[0][1].set_color(ROSE)
        vorschrift[0][2].set_color(BLAU)
        vorschrift[3].set_color(ROSE)
        vorschrift[5].set_color(BLAU)
        bild_a = VGroup(vorschrift, reihe(formel("A=", groesse=G), platzhalter, abstand=0.2)).arrange(DOWN, buff=0.6)
        self.auf_buehne(bild_a)

        def rechnung(i: int, j: int) -> "formel":
            zeile = index_formel("a", i, j, "=", "2", r"\cdot", str(i), "-", str(j), "=", str(2 * i - j), groesse=54)
            zeile[4].set_color(ROSE)
            zeile[6].set_color(BLAU)
            zeile[-1].set_color(HERVOR)
            return zeile

        r11, r12 = rechnung(1, 1), rechnung(1, 2)
        self.tafel(r11, r12, abstand=0.5)
        with self.sprich(
            "Oft ist eine Matrix nur durch eine Bildungsvorschrift gegeben, hier a i j gleich 2 i minus j, "
            "für eine 2-kreuz-3-Matrix."
        ):
            self.play(
                FadeOut(VGroup(bild_b, nummern)), FadeOut(VGroup(b23, b32, hinweis), shift=0.25 * UP), run_time=0.5,
            )
            self.play(Write(vorschrift), run_time=0.8)
            self.warte_bis(0.7)
            self.play(FadeIn(bild_a[1]), run_time=0.6)
        with self.sprich(
            "Für jeden Platz setzen wir die Zeilennummer i und die Spaltennummer j ein. "
            "Oben links: 2 mal 1 minus 1 gleich 1."
        ):
            self.play(platzhalter.eintraege[0][0].animate.set_color(HERVOR), run_time=0.4)
            self.warte_bis(0.5)
            self.play(auftritt(r11), run_time=0.8)
            self.play(platzhalter.setze(0, 0, 1, HERVOR), run_time=0.5)
        with self.sprich("Daneben: 2 mal 1 minus 2 gleich 0. So geht es Platz für Platz weiter."):
            self.play(platzhalter.eintraege[0][0].animate.set_color(TEXT), platzhalter.eintraege[0][1].animate.set_color(HERVOR), run_time=0.4)
            self.play(auftritt(r12), run_time=0.8)
            self.play(platzhalter.setze(0, 1, 0, HERVOR), run_time=0.5)
            self.warte_bis(0.6)
            self.play(platzhalter.eintraege[0][1].animate.set_color(TEXT), run_time=0.2)
            for i, j in ((0, 2), (1, 0), (1, 1), (1, 2)):
                self.play(platzhalter.setze(i, j, A[i][j]), run_time=0.35)
        self.wait(0.6)

        # ---------- Kurzfassung ----------
        self.play(FadeOut(VGroup(r11, r12), shift=0.25 * UP), run_time=0.4)
        mn = formel("m", r"\times", "n", groesse=58)
        mn[0].set_color(ROSE)
        mn[2].set_color(BLAU)
        aij = formel("a_{ij}", groesse=58)
        aij[0][1].set_color(ROSE)
        aij[0][2].set_color(BLAU)
        liste = aufzaehlung(
            (mn, text("m Zeilen, n Spalten", groesse=40)),
            (aij, text("Zeile i, Spalte j", groesse=40)),
            (text("Vorschrift", groesse=40, gewicht=BOLD), text("i und j einsetzen", groesse=40)),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: m kreuz n heißt m Zeilen und n Spalten. a i j steht in Zeile i und Spalte j. "
            "Bei einer Bildungsvorschrift setzt du i und j ein."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.4, 0.7)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
