"""Check 01 – Regressionsgerade mit den Regressionsformeln.

Kernidee: Die beste Gerade hat die kleinste Summe der quadrierten Abweichungen und läuft durch den Schwerpunkt; erst die Mittelwerte, dann m, dann b.
Beispiel: (1 | 4), (2 | 3), (4 | 11), (5 | 10) statt des Musterbeispiels, dessen Abweichungen (0,5) im Bild kaum zu sehen wären; ganzzahlige Zwischenwerte.
"""
from manim import DOWN, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, Mobject, TransformFromCopy, VGroup, Write

from mcvideo import (
    MCSzene,
    abweichungen,
    auftritt,
    bruch,
    formel,
    kurzfassung,
    lichtpunkt,
    reihe,
    schritt,
    tabelle,
    text,
    untereinander,
    welle,
    zeichnen,
)
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE

PUNKTE = ((1, 4), (2, 3), (4, 11), (5, 10))
DX = (-2, -1, 1, 2)
DY = (-3, -4, 4, 3)


def f(x: float) -> float:
    return 2 * x + 1


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.3)  # etwas flacher, damit die Tabelle groß genug bleibt
        achsen = self.achsen(x=(0, 7, 1), y=(0, 13, 1), x_zahlen=(1, 2, 3, 4, 5, 6), y_zahlen=(2, 4, 6, 8, 10, 12))
        self.add(karte, achsen)
        punkte = VGroup(*[Dot(achsen.c2p(x, y), color=GRAPH, radius=0.11) for x, y in PUNKTE])
        namen = VGroup(*[
            formel(rf"({x}\mid {y})", groesse=32).next_to(punkt, seite, buff=0.12)
            for (x, y), punkt, seite in zip(PUNKTE, punkte, (UP, DOWN, UP, RIGHT))
        ])

        self.einstieg(
            "Wie berechnest du", "die Regressionsgerade?",
            zusatz="(mit den Regressionsformeln)",
            bild=[LaggedStart(*[GrowFromCenter(p) for p in punkte], lag_ratio=0.3), FadeIn(namen)],
            sprechtext="Wie berechnest du die Regressionsgerade mit den Regressionsformeln?",
        )

        # ---------- Idee ----------
        gerade = achsen.plot(f, x_range=[0, 6], color=GRAPH, stroke_width=5)
        strecken, quadrate = abweichungen(achsen, PUNKTE, f)
        idee = self.tafel(
            text("Summe der quadrierten", groesse=40),
            text("Abweichungen", groesse=40, farbe=HERVOR),
            text("so klein wie möglich", groesse=40),
            abstand=0.3,
        )
        with self.sprich(
            "Gesucht ist die Gerade, die am besten zu den Punkten passt. Das heißt: Die Summe der quadrierten "
            "Abweichungen ist so klein wie möglich. Dafür gibt es fertige Formeln."
        ):
            self.play(Create(gerade), lichtpunkt(gerade.copy()), run_time=1.2)  # ohne Schein: wird wieder ausgeblendet
            self.warte_bis(0.35)
            self.play(FadeOut(namen), Create(strecken), auftritt(idee), run_time=0.8)
            self.warte_bis(0.5)
            self.play(FadeIn(quadrate), run_time=0.7)
        self.play(FadeOut(VGroup(idee), shift=0.25 * UP), FadeOut(VGroup(strecken, quadrate, gerade)), FadeIn(namen),
                  run_time=0.5)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Mittelwerte")
        mx = reihe(formel(r"\bar{x}="), bruch(formel("1+2+4+5"), formel("4")), formel("="), formel("3"))
        my = reihe(formel(r"\bar{y}="), bruch(formel("4+3+11+10"), formel("4")), formel("="), formel("7"))
        block1 = self.tafel(kopf1, mx, my, abstand=0.5)
        ort_s = achsen.c2p(3, 7)
        schwerpunkt = Dot(ort_s, color=HERVOR, radius=0.13)
        name_s = formel(r"S(3\mid 7)", groesse=36, farbe=HERVOR).next_to(schwerpunkt, 0.8 * DOWN + RIGHT, buff=0.1)
        with self.sprich("Schritt 1: die Mittelwerte. Für x ist das 3, für y ist es 7."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(FadeIn(mx), run_time=0.6)
            self.warte_bis(0.7)
            self.play(FadeIn(my), run_time=0.6)
        with self.sprich("Das ist der Schwerpunkt, und durch ihn läuft jede Regressionsgerade."):
            self.play(mx[3].animate.set_color(HERVOR), my[3].animate.set_color(HERVOR), run_time=0.4)
            self.play(TransformFromCopy(VGroup(mx[3], my[3]), schwerpunkt), welle(ort_s, HERVOR), FadeIn(name_s),
                      run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Steigung")
        term = reihe(formel("m="), bruch(
            formel(r"\sum (x_i-\bar{x})(y_i-\bar{y})", groesse=42, farbe=ROSE),
            formel(r"\sum (x_i-\bar{x})^2", groesse=42, farbe=BLAU),
        ))

        def zeile(kopf: Mobject, werte: tuple[int, ...], summe: str, farbe: str) -> tuple:
            return (kopf.set_color(farbe), *[formel(str(w), groesse=40) for w in werte],
                    formel(summe, groesse=42, farbe=farbe))

        leise = TEXT_LEISE
        tab = tabelle(
            (formel(r"\text{Punkt}", groesse=32).set_opacity(0),
             *[formel(rf"({x}|{y})", groesse=30, farbe=leise) for x, y in PUNKTE],
             text("Summe", groesse=22, farbe=leise)),
            zeile(formel(r"x_i-\bar{x}", groesse=36), DX, "0", leise),
            zeile(formel(r"y_i-\bar{y}", groesse=36), DY, "0", leise),
            zeile(text("Produkt", groesse=28), tuple(a * b for a, b in zip(DX, DY)), "20", ROSE),
            zeile(formel(r"(x_i-\bar{x})^2", groesse=36), tuple(a * a for a in DX), "10", BLAU),
            abstand=(0.32, 0.27),
        )
        for r in (1, 2):
            tab[r][5].set_opacity(0)  # Summe der Abweichungen wird nicht gebraucht
        self.tafel(kopf2, term, tab, abstand=0.42)
        with self.sprich("Schritt 2: die Steigung. Wir brauchen von jedem Punkt die Abweichungen vom Mittelwert."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.play(Write(term), run_time=1.4)
            self.warte_bis(0.6)
            self.play(FadeIn(tab[0][1:5]), FadeIn(tab[1][0]), FadeIn(tab[2][0]), run_time=0.6)
        with self.sprich("Beim ersten Punkt: 1 minus 3 ist minus 2, und 4 minus 7 ist minus 3."):
            self.play(welle(punkte[0].get_center(), HERVOR), punkte[0].animate.set_color(HERVOR), run_time=0.6)
            self.warte_bis(0.35)
            self.play(FadeIn(tab[1][1]), run_time=0.4)
            self.warte_bis(0.75)
            self.play(FadeIn(tab[2][1]), run_time=0.4)
        with self.sprich("Das Produkt ist 6, das Quadrat der x-Abweichung ist 4."):
            self.play(FadeIn(tab[3][:2]), run_time=0.5)
            self.warte_bis(0.6)
            self.play(FadeIn(tab[4][:2]), run_time=0.5)
        with self.sprich(
            "Genauso bei den anderen Punkten. Dann addieren wir: Die Produkte ergeben 20, die Quadrate 10."
        ):
            self.play(punkte[0].animate.set_color(GRAPH), LaggedStart(
                *[FadeIn(VGroup(*[tab[r][j] for r in (1, 2, 3, 4)])) for j in (2, 3, 4)], lag_ratio=0.4), run_time=1.4)
            self.warte_bis(0.55)
            self.play(FadeIn(tab[0][5]), FadeIn(tab[3][5]), run_time=0.5)
            self.warte_bis(0.85)
            self.play(FadeIn(tab[4][5]), run_time=0.4)
        zahlen = reihe(formel("m="), bruch(formel("20", farbe=ROSE), formel("10", farbe=BLAU)), formel("="),
                       formel("2", farbe=HERVOR)).move_to(term)
        with self.sprich("Also ist m gleich 20 durch 10, das ist 2."):
            self.play(FadeOut(term), FadeIn(zahlen[0]), FadeIn(zahlen[1][1]),
                      TransformFromCopy(tab[3][5], zahlen[1][0]), TransformFromCopy(tab[4][5], zahlen[1][2]),
                      run_time=0.9)
            self.warte_bis(0.7)
            self.play(FadeIn(zahlen[2:]), run_time=0.4)
        self.wait(0.3)
        self.play(FadeOut(VGroup(kopf2, zahlen, tab[0][1:], tab[1][:5], tab[2][:5], tab[3], tab[4]), shift=0.25 * UP),
                  run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "y-Achsenabschnitt")
        b1 = formel("b", "=", r"\bar{y}-m\cdot\bar{x}")
        b2 = formel("b", "=", r"7-2\cdot 3")
        b3 = formel("b", "=", "1")
        b3[2].set_color(HERVOR)
        rechnung = untereinander(b1, b2, b3, abstand=0.35)
        ergebnis = formel("f(x)=2x+1", groesse=S_GROSS, farbe=HERVOR)
        block3 = self.tafel(kopf3, rechnung, ergebnis, abstand=0.5)
        fertig = achsen.plot(f, x_range=[0, 6], color=HERVOR, stroke_width=5)
        with self.sprich(
            "Schritt 3: der y-Achsenabschnitt. b ist y quer minus m mal x quer, also 7 minus 2 mal 3 gleich 1."
        ):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(b1), run_time=1)
            self.warte_bis(0.65)
            self.play(Write(b2), run_time=0.8)
            self.warte_bis(0.9)
            self.play(Write(b3), run_time=0.5)
        with self.sprich("Die Regressionsgerade ist f von x gleich 2 x plus 1."):
            self.play(Write(ergebnis), FadeOut(namen), run_time=1)
            self.play(*zeichnen(fertig), run_time=1)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kontrolle ----------
        kontrolle = self.tafel(
            text("Kontrolle mit dem Schwerpunkt", groesse=36),
            formel(r"f(3)=2\cdot 3+1=", "7", r"=\bar{y}"),
            abstand=0.6,
        )
        kontrolle[1][1].set_color(HERVOR)
        with self.sprich("Zur Kontrolle setzen wir 3 ein: Es kommt 7 heraus. Passt!"):
            self.play(auftritt(kontrolle[0]), run_time=0.5)
            self.play(Write(kontrolle[1]), run_time=1.1)
            self.play(welle(ort_s, HERVOR), run_time=0.6)
        self.play(FadeOut(kontrolle, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel(r"\bar{x}"), text("und"), formel(r"\bar{y}"), text("berechnen")),
            reihe(formel("m="), bruch(
                formel(r"\sum (x_i-\bar{x})(y_i-\bar{y})", groesse=40, farbe=ROSE),
                formel(r"\sum (x_i-\bar{x})^2", groesse=40, farbe=BLAU))),
            formel(r"b=\bar{y}-m\cdot\bar{x}"),
        )
        self.tafel(liste)
        with self.sprich("Kurz gesagt: erst die Mittelwerte, dann m aus den beiden Summen und zum Schluss b."):
            for eintrag, beginn in zip(liste, (0.1, 0.4, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(eintrag, shift=0.3 * UP), run_time=0.5)
        self.wait(0.8)
