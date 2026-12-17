"""Check 10 – Sachsituationen vergleichen.

Kernidee: Für jedes Angebot b und m bestimmen, Terme gleichsetzen; rechts der Stelle gleicher Werte hat das Angebot mit
der größeren Steigung den größeren Wert.
Beispiel: Streaming-Abos aus dem Musterbeispiel (0,3x + 5 und 0,1x + 15); abweichend ist Premium wie im Training relativ
zu Basis beschrieben (Grundgebühr 10 € höher, jeder Film 0,20 € günstiger), entschieden wird für 30 statt 20 Filme.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import (
    MCSzene,
    auftritt,
    betrag,
    formel,
    kurzfassung,
    lichtpunkt,
    reihe,
    schritt,
    text,
    untereinander,
    welle,
    wortlaut,
)
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_KLEIN, TEXT_LEISE


def k_b(x: float) -> float:
    return 0.3 * x + 5


def k_p(x: float) -> float:
    return 0.1 * x + 15


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, 80, 10), y=(0, 30, 5), x_zahlen=(20, 40, 60, 80), y_zahlen=(10, 20), namen=("x", "K(x)"),
        )
        graph_b = achsen.plot(k_b, x_range=[0, 80], color=GRAPH, stroke_width=6)
        graph_p = achsen.plot(k_p, x_range=[0, 80], color=GRAPH, stroke_width=6)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wann sind zwei Angebote", "gleich teuer?",
            bild=[Create(graph_b), Create(graph_p), lichtpunkt(graph_b.copy()), lichtpunkt(graph_p.copy())],
        )

        # ---------- Schritt 1 ----------
        satz = wortlaut(
            "Basis: 5 € im Monat und 0,30 € pro Film.",
            "Premium: Grundgebühr 10 € höher,",
            "jeder Film 0,20 € günstiger.",
            groesse=28,
        )
        satz[0][1:7].set_color(ROSE)
        satz[1][:8].set_color(BLAU)
        self.oben_auf_tafel(satz)
        kopf1 = schritt(1, "Funktionsgleichungen")
        bedeutung = text("x: Anzahl Filme,  K(x): Kosten in € pro Monat", groesse=S_KLEIN, farbe=TEXT_LEISE)
        gl_b = formel(r"K_B(x)=0{,}3x+5", farbe=ROSE)
        gl_p = formel(r"K_P(x)=0{,}1x+15", farbe=BLAU)
        block1 = self.tafel(kopf1, bedeutung, gl_b, gl_p, unter=satz, abstand=0.35)
        name_b = formel("K_B", groesse=38, farbe=ROSE).next_to(achsen.c2p(75, k_b(75)), UP + LEFT, buff=0.1)
        name_p = formel("K_P", groesse=38, farbe=BLAU).next_to(achsen.c2p(75, k_p(75)), DOWN, buff=0.2)

        with self.sprich(
            "Schritt 1: x ist die Anzahl der Filme, K von x die Kosten pro Monat in Euro. "
            "Die Grundgebühr ist b, der Preis pro Film ist m. Basis: 0,3 x plus 5."
        ):
            self.play(FadeIn(satz), auftritt(kopf1), run_time=0.6)
            self.warte_bis(0.25)
            self.play(FadeIn(bedeutung), run_time=0.5)
            self.warte_bis(0.75)
            self.play(Write(gl_b), graph_b.animate.set_color(ROSE), FadeIn(name_b), run_time=1)
        with self.sprich(
            "Premium: 5 plus 10, also 15 Euro Grundgebühr, und 0,30 minus 0,20, also 0,10 Euro pro Film. "
            "Das ergibt 0,1 x plus 15."
        ):
            self.warte_bis(0.6)
            self.play(Write(gl_p), graph_p.animate.set_color(BLAU), FadeIn(name_p), run_time=1)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(satz), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Gleichsetzen")
        z1 = formel(r"0{,}3x+5", "=", r"0{,}1x+15", r"\quad\mid -0{,}1x-5")
        z1[0].set_color(ROSE)
        z1[2].set_color(BLAU)
        z2 = formel(r"0{,}2x", "=", "10", r"\quad\mid :0{,}2")
        z3 = formel("x", "=", "50")
        for z in (z1, z2):
            z[3].set_color(TEXT_LEISE)
        z3.set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.32)
        kosten = reihe(formel(r"K_B(50)=K_P(50)="), betrag("20"))
        block2 = self.tafel(kopf2, rechnung, kosten, abstand=0.4)
        ort_s = achsen.c2p(50, 20)
        dot_s = Dot(ort_s, color=HERVOR, radius=0.13)
        senk = DashedLine(achsen.c2p(50, 0), ort_s, color=HERVOR, stroke_width=3, dash_length=0.12)

        with self.sprich("Schritt 2: Terme gleichsetzen und nach x auflösen: x gleich 50."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(z1), run_time=1)
            self.play(Write(z2), run_time=0.7)
            self.play(Write(z3), run_time=0.6)
        with self.sprich("Bei 50 Filmen kosten beide Abos 20 Euro."):
            self.play(Create(senk), GrowFromCenter(dot_s), welle(ort_s, HERVOR), run_time=0.8)
            self.play(Write(kosten), run_time=0.9)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Vergleich bei 30 Filmen")
        wert_b = reihe(formel(r"K_B(30)=0{,}3\cdot 30+5=", farbe=ROSE), betrag("14", farbe=ROSE))
        wert_p = reihe(formel(r"K_P(30)=0{,}1\cdot 30+15=", farbe=BLAU), betrag("18", farbe=BLAU))
        urteil = text("Basis ist günstiger", gewicht=BOLD)
        regel = text("Basis: größere Steigung, rechts von 50 teurer", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block3 = self.tafel(kopf3, wert_b, wert_p, urteil, regel, abstand=0.38)
        senk30 = DashedLine(achsen.c2p(30, 0), achsen.c2p(30, 18), color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        dot_b = Dot(achsen.c2p(30, 14), color=ROSE, radius=0.12)
        dot_p = Dot(achsen.c2p(30, 18), color=BLAU, radius=0.12)

        with self.sprich("Schritt 3: Welches Abo ist bei 30 Filmen günstiger? Wir setzen ein: Basis kostet 14 Euro, Premium 18."):
            self.play(auftritt(kopf3), Create(senk30), run_time=0.6)
            self.warte_bis(0.5)
            self.play(Write(wert_b), GrowFromCenter(dot_b), run_time=0.9)
            self.warte_bis(0.8)
            self.play(Write(wert_p), GrowFromCenter(dot_p), run_time=0.9)
        with self.sprich(
            "Basis ist günstiger. Das passt zur Steigung: Bei Basis kostet jeder Film mehr, "
            "deshalb ist es erst rechts von 50 teurer."
        ):
            self.play(auftritt(urteil), run_time=0.5)
            self.warte_bis(0.45)
            self.play(auftritt(regel), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("je Angebot"), formel("b"), text("und"), formel("m"), text("bestimmen"), grundlinie=True),
            text("Terme gleichsetzen"),
            text("Wert einsetzen und vergleichen"),
        )
        merk = text("größere Steigung: rechts der Stelle größerer Wert", groesse=S_KLEIN, farbe=TEXT_LEISE)
        self.tafel(liste, merk, abstand=0.6)
        with self.sprich(
            "Kurz gesagt: Für jedes Angebot b und m bestimmen, Terme gleichsetzen, dann einen Wert einsetzen und "
            "vergleichen. Rechts der Stelle hat das Angebot mit der größeren Steigung den größeren Wert."
        ):
            for zeile, beginn in zip([*liste, merk], (0.05, 0.25, 0.4, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
