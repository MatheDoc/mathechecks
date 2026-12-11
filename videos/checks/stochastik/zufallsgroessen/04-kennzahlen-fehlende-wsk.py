"""Check 04 – bei gegebenem Erwartungswert einen fehlenden Wert und eine fehlende Wahrscheinlichkeit bestimmen.

Kernidee: Die fehlende Wahrscheinlichkeit folgt aus der Summe 1, der fehlende Wert aus der Gleichung E(X) = Vorgabe.
Beispiel: Musterbeispiel des Checks (Losbude, Einsatz 1 €, Gewinne −1 / 1 / 4 / a − 1, Betreiber nimmt 0,25 € ein).
Abweichung: Die bekannten Spalten werden zuerst zu −0,39 zusammengefasst, dann wird nach a aufgelöst.
Die Varianten mit der Unbekannten in mehreren Werten (Einsatz, Preis) bleiben bewusst weg.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Transform, TransformFromCopy, VGroup, Write

from mcvideo import (
    MCSzene, Verteilungstabelle, auftritt, formel, kurzfassung, reihe, schritt, text, untereinander, wortlaut,
)
from mcvideo.theme import HERVOR, TEXT, TEXT_LEISE

G = 48


def notiz(inhalt: str):
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.0)
        tab = Verteilungstabelle(
            ["-1", "1", "4", "a-1"], ["y", "0{,}2", "0{,}04", "0{,}01"], groesse=46,
            farben={(0, 3): HERVOR, (1, 0): HERVOR}, spaltenbreite=1.6,
        )
        namen = VGroup(*[
            text(name, groesse=24, farbe=TEXT_LEISE).next_to(tab.zelle(1, j), DOWN, buff=0.45)
            for j, name in enumerate(("Niete", "2 €", "5 €", "a"))
        ])
        self.auf_buehne(VGroup(tab, namen))
        self.add(karte)

        self.einstieg(
            "Wie ergänzt du eine Verteilung", "bei gegebenem Erwartungswert?",
            zusatz="(Wert und Wahrscheinlichkeit fehlen)",
            bild=tab.aufbau(),
        )

        # ---------- Situation ----------
        x_def = reihe(formel("X", groesse=G), text("= Gewinn = Auszahlung − Einsatz", groesse=32))
        einsatz = reihe(text("Einsatz pro Los:", groesse=32), text("1 €", groesse=32))
        block0 = self.tafel(einsatz, x_def, abstand=0.5)
        with self.sprich(
            "Bei einer Losbude kostet ein Los 1 Euro. Ausgezahlt werden nichts, 2 Euro, 5 Euro oder ein Hauptgewinn a. "
            "X ist der Gewinn: Auszahlung minus Einsatz. Es fehlen die Wahrscheinlichkeit y und der Hauptgewinn a."
        ):
            self.play(auftritt(einsatz), run_time=0.5)
            self.warte_bis(0.2)
            self.play(FadeIn(namen, shift=0.15 * UP), run_time=0.7)
            self.warte_bis(0.55)
            self.play(auftritt(x_def), run_time=0.5)
            self.warte_bis(0.8)
            self.play(tab.betone(0, 3), run_time=0.8)
        self.wait(0.3)

        # ---------- 1. Fehlende Wahrscheinlichkeit ----------
        s1 = schritt(1, "Fehlende Wahrscheinlichkeit")
        n1 = notiz("Summe aller Wahrscheinlichkeiten ist 1")
        r1 = formel("y", "=", r"1-(0{,}2+0{,}04+0{,}01)", "=", "0{,}75", groesse=G)
        r1[0].set_color(HERVOR)
        r1[4].set_color(HERVOR)
        self.tafel(s1, n1, r1, abstand=0.55)
        with self.sprich(
            "Schritt 1: Alle Wahrscheinlichkeiten zusammen ergeben 1. Also ist y gleich 1 minus 0,25, das sind 0,75."
        ):
            self.play(FadeOut(block0, shift=0.25 * UP), auftritt(s1), run_time=0.5)
            self.play(auftritt(n1), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(VGroup(*r1[:4])), run_time=1.0)
            self.warte_bis(0.8)
            self.play(FadeIn(r1[4], shift=0.2 * LEFT), run_time=0.4)
            self.play(tab.setze(1, 0, "0{,}75", HERVOR, quelle=r1[4]), run_time=0.7)
        self.wait(0.3)

        # ---------- 2. Bedingung als Gleichung ----------
        s2 = schritt(2, "Bedingung als Gleichung")
        satz = wortlaut("Der Betreiber nimmt pro Los", "im Mittel 0,25 € ein.", signal=("Betreiber",), groesse=34)
        bedingung = formel("E(X)", "=", "-0{,}25", groesse=G)
        n2 = notiz("fair hieße: E(X) = 0")
        self.tafel(s2, satz, bedingung, n2, abstand=0.5)
        with self.sprich(
            "Schritt 2: Der Betreiber soll pro Los im Mittel 0,25 Euro einnehmen. Was er einnimmt, verlieren die "
            "Spielenden. Also muss E von X gleich minus 0,25 sein. Bei einem fairen Spiel wäre E von X gleich 0."
        ):
            self.play(FadeOut(VGroup(s1, n1, r1), shift=0.25 * UP), tab.faerbe({(1, 0): TEXT}), auftritt(s2),
                      run_time=0.5)
            self.play(auftritt(satz), run_time=0.6)
            self.warte_bis(0.48)
            self.play(Write(bedingung), run_time=0.8)
            self.warte_bis(0.78)
            self.play(auftritt(n2), run_time=0.5)
        self.wait(0.3)

        # ---------- 3. Nach a auflösen ----------
        merke = formel("E(X)", "=", "-0{,}25", groesse=44)
        self.oben_auf_tafel(merke)
        s3 = schritt(3, "Fehlenden Wert berechnen")
        bekannt = formel(r"(-1)\cdot 0{,}75+1\cdot 0{,}2+4\cdot 0{,}04", "=", "-0{,}39", groesse=44)
        n3 = notiz("bekannte Spalten")
        g1 = formel("-0{,}39+", r"(a-1)\cdot 0{,}01", "=", "-0{,}25", groesse=G)
        g2 = formel(r"(a-1)\cdot 0{,}01", "=", "0{,}14", groesse=G)
        g3 = formel("a-1", "=", "14", groesse=G)
        g4 = formel("a", "=", "15", groesse=G, farbe=HERVOR)
        for zeile in (g1, g2):
            zeile[1 if zeile is g1 else 0].set_color(HERVOR)
        g3[2].set_color(HERVOR)
        rechnung = untereinander(g1, g2, g3, g4, abstand=0.38)
        self.tafel(s3, VGroup(n3, bekannt).arrange(DOWN, buff=0.15), rechnung, unter=merke, abstand=0.5)
        with self.sprich(
            "Schritt 3: Wir setzen in die Formel für den Erwartungswert ein. Die bekannten Spalten ergeben zusammen "
            "minus 0,39. Dazu kommt a minus 1 mal 0,01, und das Ganze soll minus 0,25 sein."
        ):
            self.play(
                FadeOut(VGroup(s2, satz, n2), shift=0.25 * UP), FadeOut(bedingung, target_position=merke),
                FadeIn(merke), auftritt(s3), run_time=0.6,
            )
            self.warte_bis(0.25)
            self.play(Write(bekannt), FadeIn(n3), tab.betone(0, 1, 2), run_time=1.0)
            self.warte_bis(0.6)
            self.play(
                TransformFromCopy(bekannt[2], g1[0]), TransformFromCopy(tab.spalte(3), g1[1]), run_time=0.8,
            )
            self.warte_bis(0.85)
            self.play(TransformFromCopy(merke[1:], VGroup(g1[2], g1[3])), run_time=0.6)
        self.wait(0.2)
        with self.sprich("Umgestellt: a minus 1 gleich 14, also a gleich 15. Der Hauptgewinn beträgt 15 Euro."):
            self.play(FadeIn(g2, shift=0.2 * UP), run_time=0.5)
            self.warte_bis(0.15)
            self.play(FadeIn(g3, shift=0.2 * UP), run_time=0.5)
            self.play(tab.setze(0, 3, "14", HERVOR, quelle=g3[2]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(auftritt(g4), run_time=0.5)
            self.warte_bis(0.7)
            faktor = namen[2].height / text("5 €", groesse=24).height
            neu = text("15 €", groesse=24, farbe=HERVOR).scale(faktor).move_to(namen[3])
            self.play(Transform(namen[3], neu), run_time=0.6)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie: str) -> VGroup:
            return VGroup(
                text(was, groesse=34, gewicht=BOLD), text(wie, groesse=26, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.1, aligned_edge=LEFT)

        schritte_k = kurzfassung(
            punkt("Fehlende Wahrscheinlichkeit", "1 minus Summe der gegebenen"),
            punkt("Bedingung als Gleichung", "E(X) = Vorgabe, fair: E(X) = 0"),
            punkt("Fehlenden Wert berechnen", "Gleichung nach der Unbekannten umstellen"),
        )
        self.tafel(schritte_k)
        self.play(FadeOut(VGroup(merke, s3, n3, bekannt, rechnung), shift=0.25 * UP), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Die fehlende Wahrscheinlichkeit liefert die Summe 1. Die Vorgabe wird zur Gleichung "
            "für den Erwartungswert, und die stellst du nach der Unbekannten um."
        ):
            for i, anteil in enumerate((0.0, 0.35, 0.65)):
                self.warte_bis(anteil)
                self.play(auftritt(schritte_k[i]), run_time=0.5)
        self.wait(1.5)
