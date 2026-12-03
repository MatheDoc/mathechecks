"""Check 05 – Lagerräumung optimieren.

Kernidee: Erst den ökonomisch sinnvollen Bereich bestimmen (jede Komponente ≥ 0), dann die Kennzahl als a + bt
schreiben; ihr Optimum liegt am Rand des Bereichs, an welchem, entscheidet das Vorzeichen von b.
Beispiel: Musterbeispiel des Checks (Bereich, minimale variable Kosten, maximale Menge von E1). Minimale Menge,
maximaler Erlös und maximaler Deckungsbeitrag laufen nach demselben Muster und fehlen.
"""
import numpy as np
from manim import (
    DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, Line, TransformFromCopy, VGroup, Write, rate_functions,
)

from mcvideo import (
    MCSzene,
    Matrix,
    auftritt,
    formel,
    kurzfassung,
    lichtpunkt,
    reihe,
    schein,
    schritt,
    text,
    untereinander,
    welle,
)
from mcvideo.theme import ACHSE, BLAU, GRAPH, HERVOR, ROSE, TEXT, TEXT_LEISE

KOMPONENTEN = [["50+2t"], ["80-3t"], ["30-2t"], ["t"]]
KV = [[10, 15, 20, 30]]
PRODUKTE = ("500+20t", "1200-45t", "600-40t", "30t")   # Stückkosten mal Menge je Endprodukt
# Grenzen aus Komponente ≥ 0, in der Reihenfolge der Komponenten
BEDINGUNGEN = (r"-25", r"\tfrac{80}{3}\approx 26{,}67", "15", "0")
RICHTUNG = (r"\geq", r"\leq", r"\leq", r"\geq")
G = 48


def notiz(inhalt: str) -> "text":
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.3)
        m = Matrix(KOMPONENTEN, zeile=0.72)
        vektor = reihe(formel(r"\vec m(t)=", groesse=G), m, abstand=0.2)
        gueter = VGroup(*[
            text(f"E{i + 1}", groesse=28, farbe=TEXT_LEISE).next_to(m.klammern, RIGHT, buff=0.3).set_y(reihe_[0].get_y())
            for i, reihe_ in enumerate(m.eintraege)
        ])
        kv = Matrix(KV, groesse=40, spalte=0.85)
        kosten = reihe(formel(r"\vec k_v=", groesse=40), kv, abstand=0.15)
        bild = VGroup(VGroup(vektor, gueter), kosten).arrange(DOWN, buff=0.4)
        self.auf_buehne(bild)
        self.add(karte)

        self.einstieg(
            "Wie optimierst du eine", "Lagerräumung?",
            zusatz="(mehrdeutiger Produktionsvektor)",
            bild=[Write(vektor), FadeIn(gueter), FadeIn(kosten)],
            sprechtext="Wie optimierst du eine Lagerräumung? Mit mehrdeutigem Produktionsvektor.",
        )

        # ---------- Vektor ----------
        mengen = formel("70", r",\ ", "50", r",\ ", "10", r",\ ", "10", groesse=G)
        programm = reihe(
            formel("t=10:", groesse=G, farbe=HERVOR), mengen, text("ME", groesse=34), abstand=0.3, grundlinie=True,
        )
        hinweis = notiz("jedes t liefert ein Produktionsprogramm")
        self.tafel(hinweis, programm, abstand=0.6)
        with self.sprich(
            "Ein Lager lässt sich oft auf viele Arten vollständig räumen. Alle stecken in diesem Vektor: "
            "Jedes t liefert ein Produktionsprogramm."
        ):
            self.warte_bis(0.45)
            self.play(m.alle().animate(rate_func=rate_functions.there_and_back).scale(1.12), run_time=0.8)
            self.warte_bis(0.65)
            self.play(auftritt(hinweis), run_time=0.5)
            self.play(
                FadeIn(programm[0]),
                *[TransformFromCopy(m.eintraege[i][0], mengen[2 * i]) for i in range(4)],
                FadeIn(VGroup(mengen[1], mengen[3], mengen[5], programm[2])), run_time=0.9,
            )
        self.wait(0.4)

        # ---------- 1 Bereich ----------
        s1 = schritt(1, "Ökonomisch sinnvoller Bereich")
        ungleichungen = [
            formel(komponente[0], r"\geq", "0", r"\quad\Rightarrow\quad", "t", richtung, grenze, groesse=44)
            for komponente, richtung, grenze in zip(KOMPONENTEN[:3], RICHTUNG, BEDINGUNGEN)
        ]
        letzte = formel("t", r"\geq", "0", groesse=44)
        block = untereinander(*ungleichungen, letzte, abstand=0.33, an=r"\geq")
        bereich = formel(r"t\in[0;\,15]", groesse=56, farbe=HERVOR)
        self.tafel(s1, block, bereich, abstand=0.6)
        with self.sprich(
            "Schritt 1: der ökonomisch sinnvolle Bereich. Mengen sind nie negativ, also setzen wir jede Komponente "
            "größer gleich 0. Die strengsten Bedingungen bleiben: t von 0 bis 15."
        ):
            self.play(FadeOut(VGroup(hinweis, programm), shift=0.25 * UP), auftritt(s1), run_time=0.5)
            self.warte_bis(0.3)
            self.play(
                *[TransformFromCopy(m.eintraege[i][0], zeile[0]) for i, zeile in enumerate(ungleichungen)],
                TransformFromCopy(m.eintraege[3][0], letzte[0]),
                *[FadeIn(VGroup(*zeile[1:3])) for zeile in (*ungleichungen, letzte)], run_time=0.9,
            )
            self.warte_bis(0.55)
            self.play(*[FadeIn(VGroup(*zeile[3:]), shift=0.2 * LEFT) for zeile in ungleichungen], run_time=0.6)
            self.warte_bis(0.72)
            self.play(
                VGroup(*ungleichungen[2][3:]).animate.set_color(HERVOR), letzte.animate.set_color(HERVOR),
                VGroup(*ungleichungen[0][3:]).animate.set_color(TEXT_LEISE),
                VGroup(*ungleichungen[1][3:]).animate.set_color(TEXT_LEISE),
                run_time=0.6,
            )
            self.warte_bis(0.85)
            self.play(auftritt(bereich), run_time=0.6)
        self.wait(0.5)

        # ---------- 2 Kennzahl ----------
        merke = formel(r"t\in[0;\,15]", groesse=44, farbe=HERVOR)
        self.oben_auf_tafel(merke)
        s2 = schritt(2, "Kennzahl als Funktion von t")
        # Stückkosten mal Menge je Endprodukt, darunter die Summe (eine Zeile mit allen vier Produkten wäre zu breit)
        produkte = [
            formel(str(k), r"\cdot", f"({komponente[0]})" if i < 3 else komponente[0], "=", produkt, groesse=44)
            for i, (k, komponente, produkt) in enumerate(zip(KV[0], KOMPONENTEN, PRODUKTE))
        ]
        for zeile in produkte:
            zeile[0].set_color(ROSE)
            zeile[2].set_color(BLAU)
        summe = formel("K_v(t)", "=", "2300", "-35", "t", groesse=G)
        summe[3].set_color(HERVOR)
        rechnung = untereinander(*produkte, summe, abstand=0.28)
        summe.shift(0.2 * DOWN)
        self.tafel(s2, rechnung, unter=merke, abstand=0.5)
        with self.sprich(
            "Schritt 2: die Kennzahl als Funktion von t. Für die variablen Kosten rechnen wir Stückkosten mal Menge "
            "und fassen zusammen: 2300 minus 35 t."
        ):
            self.play(
                FadeOut(VGroup(s1, block), shift=0.25 * UP), FadeOut(bereich, target_position=merke, scale=0.8),
                FadeIn(merke), auftritt(s2), run_time=0.6,
            )
            self.warte_bis(0.28)
            self.play(kv.alle().animate.set_color(ROSE), m.alle().animate.set_color(BLAU), run_time=0.4)
            self.warte_bis(0.42)
            self.play(
                *[TransformFromCopy(kv.eintraege[0][i], zeile[0]) for i, zeile in enumerate(produkte)],
                *[TransformFromCopy(m.eintraege[i][0], zeile[2]) for i, zeile in enumerate(produkte)],
                *[FadeIn(zeile[1]) for zeile in produkte], run_time=1.0,
            )
            self.warte_bis(0.6)
            self.play(*[FadeIn(VGroup(*zeile[3:]), shift=0.2 * LEFT) for zeile in produkte], run_time=0.6)
            self.warte_bis(0.8)
            self.play(auftritt(summe), run_time=0.6)
        self.wait(0.5)

        # ---------- 3 Rand ----------
        s3 = schritt(3, "Optimum am Rand")
        funktion = formel("K_v(t)", "=", "2300", "-35", "t", groesse=44)
        funktion[3].set_color(HERVOR)
        # Skizze: fallende Gerade über dem Bereich, schematisch (Höhen nicht maßstäblich)
        links, rechts = np.array([-2.4, 0, 0]), np.array([2.4, 0, 0])
        achse = Line(np.array([-3.0, 0, 0]), np.array([3.0, 0, 0]), color=ACHSE, stroke_width=3)
        striche = VGroup(*[Line(p + 0.12 * UP, p + 0.12 * DOWN, color=ACHSE, stroke_width=3) for p in (links, rechts)])
        marken = VGroup(
            formel("0", groesse=36, farbe=TEXT_LEISE).next_to(links, DOWN, buff=0.25),
            formel("15", groesse=36, farbe=TEXT_LEISE).next_to(rechts, DOWN, buff=0.25),
            formel("t", groesse=36, farbe=ACHSE).next_to(achse, RIGHT, buff=0.15),
        )
        gerade = Line(links + 1.4 * UP, rechts + 0.6 * UP, color=GRAPH, stroke_width=5)
        ende = Dot(gerade.get_end(), radius=0.1, color=HERVOR)
        anfang = Dot(gerade.get_start(), radius=0.08, color=GRAPH)
        wert_links = formel("2300", groesse=34, farbe=TEXT_LEISE).next_to(anfang, UP, buff=0.15)
        wert_rechts = formel("1775", groesse=40, farbe=HERVOR).next_to(ende, UP, buff=0.18)
        skizze = VGroup(achse, striche, marken, gerade, anfang, ende, wert_links, wert_rechts)
        minimum = formel("K_v(15)", "=", r"2300-35\cdot 15", "=", "1775", groesse=G)
        minimum[4].set_color(HERVOR)
        self.tafel(s3, funktion, skizze, minimum, unter=merke, abstand=0.45)
        glanz = schein(gerade)  # erst nach dem Einpassen; gehört zur Skizze, damit er mit ihr verschwindet
        skizze.add(glanz)
        with self.sprich(
            "Schritt 3: Das ist eine Gerade, ihr Optimum liegt am Rand. Der Vorfaktor ist negativ, die Kosten fallen. "
            "Am kleinsten sind sie also rechts, bei t gleich 15: 1775 GE."
        ):
            self.play(
                FadeOut(VGroup(s2, *produkte), shift=0.25 * UP), FadeOut(summe, target_position=funktion, scale=0.9),
                FadeIn(funktion), auftritt(s3), kv.alle().animate.set_color(TEXT), m.alle().animate.set_color(TEXT),
                run_time=0.6,
            )
            self.play(Create(achse), FadeIn(striche), FadeIn(marken), run_time=0.5)
            self.play(
                *[Create(teil) for teil in glanz], Create(gerade), lichtpunkt(gerade.copy()),
                FadeIn(anfang), FadeIn(wert_links), run_time=1.0,
            )
            self.warte_bis(0.42)
            self.play(funktion[3].animate(rate_func=rate_functions.there_and_back).scale(1.3), run_time=0.6)
            self.warte_bis(0.68)
            self.play(FadeIn(ende, scale=0.5), welle(ende.get_center(), HERVOR), run_time=0.6)
            self.warte_bis(0.85)
            self.play(Write(minimum), FadeIn(wert_rechts), run_time=0.8)
        self.wait(0.5)

        # ---------- Einzelne Menge ----------
        titel = text("Genauso: größte Menge von E1", groesse=36)
        m1 = formel("m_1", "=", "50", "+2", "t", groesse=G)
        m1[3].set_color(HERVOR)
        wachsend = notiz("Vorfaktor positiv: wächst mit t, Maximum rechts")
        m1_max = formel("m_1(15)", "=", r"50+2\cdot 15", "=", "80", groesse=G)
        m1_max[4].set_color(HERVOR)
        self.tafel(titel, m1, wachsend, m1_max, unter=merke, abstand=0.55)
        with self.sprich(
            "Genauso bei einer einzelnen Menge: 50 plus 2 t wächst mit t. "
            "Die größte Menge von E1 gibt es also auch bei 15: 80 ME."
        ):
            self.play(FadeOut(VGroup(s3, funktion, skizze, minimum), shift=0.25 * UP), auftritt(titel), run_time=0.5)
            self.warte_bis(0.22)
            self.play(
                m.eintraege[0][0].animate.set_color(HERVOR), gueter[0].animate.set_color(HERVOR),
                TransformFromCopy(m.eintraege[0][0], VGroup(*m1[2:])), FadeIn(VGroup(*m1[:2])), run_time=0.8,
            )
            self.warte_bis(0.45)
            self.play(auftritt(wachsend), run_time=0.5)
            self.warte_bis(0.78)
            self.play(Write(m1_max), run_time=0.8)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("Bereich: jede Komponente", groesse=32), formel(r"\geq 0", groesse=50), abstand=0.2, grundlinie=True),
            reihe(text("Kennzahl als", groesse=32), formel("a+bt", groesse=50), abstand=0.2, grundlinie=True),
            reihe(text("Optimum am Rand: Vorzeichen von", groesse=32), formel("b", groesse=50), abstand=0.2, grundlinie=True),
        )
        self.tafel(liste)
        self.play(
            FadeOut(VGroup(merke, titel, m1, wachsend, m1_max), shift=0.25 * UP),
            m.eintraege[0][0].animate.set_color(TEXT), gueter[0].animate.set_color(TEXT_LEISE), run_time=0.5,
        )
        with self.sprich(
            "Kurz gesagt: Bereich bestimmen, Kennzahl als a plus b t schreiben und am Rand auswerten. "
            "Welcher Rand, entscheidet das Vorzeichen von b."
        ):
            for zeile, beginn in zip(liste, (0.08, 0.25, 0.5)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
        self.wait(1.0)

