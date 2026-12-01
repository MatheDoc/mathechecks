"""Check 05 – Parameterabhängige LGS.

Kernidee: Gauß wie immer, der Parameter r läuft wie eine Zahl mit. Alles entscheidet die letzte Zeile a·x_3 = b:
Durch a darf man nur teilen, wenn a ≠ 0 ist; für a = 0 entscheidet b (keine oder unendlich viele Lösungen).
Beispiel: eigenes (nicht das aus Skript oder Musterbeispiel), aufgebaut wie die Trainingsaufgabe: r nur in Gleichung III,
letzte Zeile (r−3)·x_3 = r−1. Für den Fall a = b = 0 wird wie in Check 04 nur die letzte Zeile geändert
(rechts r−3; im LGS hieße Gleichung III dann 2x_1 − x_2 + r·x_3 = r+1).
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Cross, FadeIn, FadeOut, LaggedStart, MathTex, Mobject, VGroup, Write

from mcvideo import (
    ErweiterteMatrix,
    MCSzene,
    Parameterterm,
    auftritt,
    formel,
    kurzfassung,
    legende,
    reihe,
    schritt,
    text,
    welle,
)
from mcvideo.theme import HERVOR, ROSE, TEXT, TEXT_LEISE

r = Parameterterm
LGS = [
    [1, -1, 2, 1],
    [0, 1, -1, 2],
    [2, -1, r(1), r(1, 3)],
]
G = 46  # Formeln auf der Tafel
zeilenname = ErweiterteMatrix.zeilenname


def ab(*teile: str, groesse: float = G) -> MathTex:
    """Formel, in der die Teile "a" bzw. Terme von a orange und "b" bzw. Terme von b rosa stehen."""
    farben = {"a": HERVOR, "r-3": HERVOR, "b": ROSE, "r-1": ROSE}
    zeile = formel(*teile, groesse=groesse)
    for teil, tex in zip(zeile, teile):
        if tex in farben:
            teil.set_color(farben[tex])
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.8)
        m = self.auf_buehne(
            ErweiterteMatrix(LGS, spalte=1.35, breiteste_umformung=zeilenname(2) + r"-2\cdot" + zeilenname(0))
        )
        gleichungen = self.auf_buehne(m.gleichungen(spaltenweise=True))
        self.add(karte)
        self.matrix = m

        self.einstieg(
            "Wie viele Lösungen hat", "ein LGS mit Parameter?",
            bild=[LaggedStart(*[Write(zeile) for zeile in gleichungen], lag_ratio=0.35)],
            sprechtext="Wie viele Lösungen hat ein lineares Gleichungssystem mit Parameter?",
        )

        # ---------- Schritt 1: Gauß-Algorithmus ----------
        uebergang = m.aus_gleichungen()
        kopf1 = schritt(1, "Gauß-Algorithmus")
        probe = m.nebenrechnung(0, 1, 1, 0)  # legt nur die Höhe fest
        self.tafel(kopf1, probe, abstand=0.6)
        kopf1.set_x(0)
        y = probe[0][0][0].get_y()
        hinweis = reihe(
            formel("r", groesse=44, farbe=TEXT_LEISE), text("wie eine Zahl mitführen", groesse=38, farbe=TEXT_LEISE),
            abstand=0.18, grundlinie=True,
        ).move_to([0, y - 0.8, 0])
        with self.sprich("Schritt 1: der Gauß-Algorithmus. Den Parameter r führen wir mit wie eine Zahl."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(*uebergang, run_time=1.5)
            self.warte_bis(0.5)
            self.play(auftritt(hinweis), welle(m.eintraege[2][2], HERVOR), welle(m.eintraege[2][3], HERVOR),
                      run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(hinweis, shift=0.25 * UP), run_time=0.4)

        self.zeilenumformung(
            m, 2, 2, 0, y=y, farben={0: HERVOR},
            sprechtext="Zeile 3 minus 2-mal Zeile 1: r minus 4 und r plus 1.",
        )
        self.zeilenumformung(
            m, 2, 1, 1, y=y, farben={0: HERVOR, 1: HERVOR},
            sprechtext="Dann Zeile 3 minus Zeile 2: r minus 3 und r minus 1.",
        )
        unter_diagonale = [m.eintraege[1][0], m.eintraege[2][0], m.eintraege[2][1]]
        self.play(
            FadeOut(kopf1, shift=0.25 * UP),
            *[eintrag.animate.set_color(TEXT_LEISE) for eintrag in unter_diagonale],
            run_time=0.5,
        )

        # ---------- Schritt 2: letzte Zeile ----------
        kopf2 = schritt(2, "Letzte Zeile")
        letzte = ab("(", "r-3", r")\cdot x_3=", "r-1")
        allgemein = ab("a", r"\cdot x_3=", "b")
        block2 = self.tafel(kopf2, letzte, allgemein, abstand=0.6)
        with self.sprich(
            "Schritt 2: die letzte Zeile. Sie heißt r minus 3 mal x drei gleich r minus 1. "
            "Allgemein: a mal x drei gleich b."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.15)
            self.play(
                m.betonen(2),
                m.eintraege[2][2].animate.set_color(HERVOR),
                m.eintraege[2][3].animate.set_color(ROSE),
                Write(letzte),
                run_time=1.0,
            )
            self.warte_bis(0.75)
            self.play(Write(allgemein), run_time=0.7)
        self.wait(0.4)

        # Fehlvorstellung: einfach teilen
        bruch = formel(r"x_3=\frac{r-1}{r-3}", groesse=G)
        bruch[0][3:6].set_color(ROSE)  # Zähler
        bruch[0][7:10].set_color(HERVOR)  # Nenner
        kreuz = Cross(bruch, stroke_color=TEXT_LEISE, stroke_width=5).scale(1.1)
        grund = reihe(
            text("für", groesse=36, farbe=TEXT_LEISE), formel("r=3:", groesse=40, farbe=TEXT_LEISE),
            text("Division durch 0", groesse=36, farbe=TEXT_LEISE), abstand=0.2, grundlinie=True,
        )
        block3 = self.tafel(bruch, grund, abstand=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)
        with self.sprich(
            "Einfach durch r minus 3 teilen? Für r gleich 3 wäre das eine Division durch 0. "
            "Deshalb unterscheiden wir Fälle."
        ):
            self.play(Write(bruch), run_time=0.9)
            self.warte_bis(0.3)
            self.play(auftritt(grund), run_time=0.5)
            self.warte_bis(0.55)
            self.play(Write(kreuz), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(VGroup(block3, kreuz), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3: Fälle ----------
        self.kopf3 = self.oben_auf_tafel(schritt(3, "Fälle unterscheiden"))
        self.fall(
            bedingung=ab(r"r\neq 3", r"\ \Rightarrow\ ", "a", r"\neq 0"),
            rechnung=formel(r"r=5:\ \ 2x_3=4\ \Rightarrow\ x_3=2", groesse=40, farbe=TEXT_LEISE),
            urteil="genau eine Lösung",
            sprechtext=(
                "Schritt 3: die Fälle. Ist r ungleich 3, ist a nicht 0. Wir dürfen teilen: genau eine Lösung, "
                "für r gleich 5 etwa x drei gleich 2."
            ),
            erster=True,
        )
        self.fall(
            bedingung=ab("r=3", r"\ \Rightarrow\ ", "a", "=0,", r"\ ", "b", "=2"),
            rechnung=formel("0=2", groesse=G),
            urteil="keine Lösung",
            sprechtext="Für r gleich 3 wird a gleich 0 und b gleich 2. Die Zeile heißt 0 gleich 2: keine Lösung.",
            neue_zeile=[0, 0, 0, 2],
        )
        self.fall(
            bedingung=ab("r=3", r"\ \Rightarrow\ ", "a", "=0,", r"\ ", "b", "=0"),
            rechnung=formel(r"0=0", groesse=G),
            urteil="unendlich viele Lösungen",
            sprechtext=(
                "Stünde rechts r minus 3, wäre für r gleich 3 auch b gleich 0. "
                "0 gleich 0 stimmt immer: unendlich viele Lösungen."
            ),
            neue_zeile=[0, 0, 0, 0],
            zwischenzeile=[0, 0, r(1, -3), r(1, -3)],
        )
        self.play(FadeOut(self.kopf3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("Gauß,", groesse=38), formel("r", groesse=44), text("wie eine Zahl", groesse=38),
                  abstand=0.18, grundlinie=True),
            reihe(text("Letzte Zeile", groesse=38), formel(r"a\cdot x_3=b", groesse=44), abstand=0.3,
                  grundlinie=True),
            text("Fälle unterscheiden", groesse=38),
        )
        faelle = legende(
            (ab("a", r"\neq 0", groesse=40), text("genau eine", groesse=34)),
            (ab("a", r"=0,\ ", "b", r"\neq 0", groesse=40), text("keine", groesse=34)),
            (ab("a", "=", "b", "=0", groesse=40), text("unendlich viele", groesse=34)),
            abstand=0.3,
        )
        links = min(zeichen.get_left()[0] for zeichen, _ in faelle)
        for zeichen, _ in faelle:
            zeichen.shift((links - zeichen.get_left()[0]) * RIGHT)
        faelle.next_to(liste[2][1], DOWN, buff=0.4, aligned_edge=LEFT)
        zusammen = VGroup(liste, faelle)
        self.tafel(zusammen)
        with self.sprich(
            "Kurz gesagt: Gauß mit r wie mit einer Zahl, dann die letzte Zeile a mal x drei gleich b. "
            "a ungleich 0: genau eine Lösung. a gleich 0: b ungleich 0, keine; b gleich 0, unendlich viele."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.2, 0.42)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
            for zeile, beginn in zip(faelle, (0.45, 0.62, 0.8)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
        self.wait(1.5)

    def fall(
        self,
        *,
        bedingung: MathTex,
        rechnung: Mobject,
        urteil: str,
        sprechtext: str,
        neue_zeile: list | None = None,
        zwischenzeile: list | None = None,
        erster: bool = False,
    ) -> None:
        """Ein Fall unter der Überschrift von Schritt 3: ggf. letzte Zeile der Matrix ändern, dann Bedingung,
        Rechnung und Ergebnis in der Reihenfolge, in der sie gesprochen werden (im ersten Fall das Beispiel zuletzt)."""
        m = self.matrix
        farben = {0: TEXT_LEISE, 1: TEXT_LEISE, 2: HERVOR, 3: ROSE}
        ergebnis = text(urteil, groesse=44, gewicht=BOLD)
        folge = [bedingung, ergebnis, rechnung] if erster else [bedingung, rechnung, ergebnis]
        block = self.tafel(*folge, abstand=0.5, unter=self.kopf3)
        with self.sprich(sprechtext):
            if erster:
                self.play(auftritt(self.kopf3), run_time=0.5)
                self.warte_bis(0.2)
            if zwischenzeile is not None:
                self.play(m.umformen(2, zwischenzeile, farben), welle(m.eintraege[2][3], ROSE), run_time=0.8)
                self.warte_bis(0.35)
            if neue_zeile is not None:
                self.play(
                    m.umformen(2, neue_zeile, farben), *[welle(e, TEXT) for e in m.eintraege[2][2:]], run_time=0.8,
                )
            self.play(auftritt(folge[0]), run_time=0.6)
            for teil, beginn in zip(folge[1:], (0.45, 0.7) if erster else (0.6, 0.8)):
                self.warte_bis(beginn)
                self.play(auftritt(teil), run_time=0.5)
        self.wait(0.6)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)
