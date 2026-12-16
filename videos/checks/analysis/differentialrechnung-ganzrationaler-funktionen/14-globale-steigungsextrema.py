"""Check 14 – Globale Steigungsextrema.

Kernidee: Die Steigung liefert f'. Gesucht sind die globalen Extrema von f': Wendestellen und Ränder vergleichen.
Beispiel: f(x) = x^3 - 3x^2 + 1 auf D = [0; 3], unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, ValueTracker, Write, always_redraw

from mcvideo import Dezimalzahl, MCSzene, auftritt, formel, kurzfassung, reihe, schritt, tangente, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_FORMEL, TEXT_LEISE


def f(x: float) -> float:
    return x**3 - 3 * x**2 + 1


def f1(x: float) -> float:
    return 3 * x**2 - 6 * x


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-0.5, 3.5, 1), y=(-3.5, 1.5, 1), x_zahlen=(1, 2, 3), y_zahlen=(-3, -2, -1, 1))
        graph = achsen.plot(f, x_range=[0, 3], color=GRAPH, stroke_width=6)
        enden = [Dot(achsen.c2p(x, f(x)), color=GRAPH, radius=0.11) for x in (0, 3)]
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie bestimmst du die größte", "und die kleinste Steigung?",
            bild=[*zeichnen(graph), *[FadeIn(ende) for ende in enden]],
            kopf=self.kopf(r"f(x)=x^3-3x^2+1,\quad D=[0;3]"),
        )

        # ---------- Idee ----------
        stelle = ValueTracker(0)
        linie = always_redraw(lambda: tangente(achsen, stelle.get_value(), f(stelle.get_value()), f1(stelle.get_value()), laenge=1.8))
        punkt = always_redraw(lambda: Dot(achsen.c2p(stelle.get_value(), f(stelle.get_value())), color=HERVOR, radius=0.11))
        steigung = Dezimalzahl(f1(0), font_size=S_FORMEL, color=HERVOR)
        steigung.add_updater(lambda zahl: zahl.set_value(f1(stelle.get_value())))
        idee = self.tafel(
            reihe(text("Steigung:"), formel("f'(x)="), steigung),
            text("Extrema von f′ gesucht,", groesse=44, gewicht=BOLD),
            text("nicht von f", groesse=44, gewicht=BOLD),
            abstand=0.4,
        )
        with self.sprich(
            "Die Steigung liefert f Strich. Gesucht sind also der größte und der kleinste Wert von f Strich, nicht von f."
        ):
            self.play(FadeIn(linie), FadeIn(punkt), auftritt(idee[0]), run_time=0.5)
            self.play(stelle.animate.set_value(3), run_time=3.5)
            self.play(auftritt(idee[1:]), run_time=0.5)
        steigung.clear_updaters()
        self.play(FadeOut(idee, shift=0.25 * UP), FadeOut(linie), FadeOut(punkt), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Kandidaten sammeln")
        erste = formel(r"f'(x)=3x^2-6x")
        zweite = formel(r"f''(x)=6x-6=0")
        innen = reihe(text("Wendestelle:", farbe=TEXT_LEISE), formel("x=1", farbe=HERVOR))
        aussen = reihe(text("Ränder:", farbe=TEXT_LEISE), formel("x=0", farbe=HERVOR), text("und"), formel("x=3", farbe=HERVOR))
        block1 = self.tafel(kopf1, erste, zweite, innen, aussen, abstand=0.45)
        with self.sprich(
            "Schritt 1: Kandidaten sammeln. Im Inneren die zweite Ableitung gleich 0 setzen, das ergibt die Wendestelle 1."
        ):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.25)
            self.play(Write(erste), run_time=1)
            self.play(Write(zweite), run_time=1.1)
            self.warte_bis(0.8)
            self.play(FadeIn(innen), run_time=0.5)
        with self.sprich("Dazu die Ränder 0 und 3."):
            self.play(FadeIn(aussen), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Steigungen berechnen")
        werte = [formel(r"f'(0)=", "0"), formel(r"f'(1)=3-6=", "-3"), formel(r"f'(3)=27-18=", "9")]
        block2 = self.tafel(kopf2, *werte, abstand=0.5)
        tangenten = [tangente(achsen, x, f(x), f1(x), laenge=1.6) for x in (0, 1, 3)]
        orte = [achsen.c2p(x, f(x)) for x in (0, 1, 3)]
        punkte = [Dot(ort, color=HERVOR, radius=0.11) for ort in orte]
        with self.sprich("Schritt 2: Steigungen berechnen, also in f Strich einsetzen."):
            self.play(auftritt(kopf2), run_time=0.5)
        with self.sprich("0, minus 3 und 9."):
            for wert, gerade, punkt_k, beginn in zip(werte, tangenten, punkte, (0, 0.3, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(wert), Create(gerade), FadeIn(punkt_k), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(kopf2, shift=0.25 * UP), run_time=0.4)

        # ---------- Ergebnis ----------
        kleinste = reihe(text("kleinste Steigung:", farbe=BLAU, gewicht=SEMIBOLD), formel("-3"), text("bei"), formel("x=1"))
        groesste = reihe(text("größte Steigung:", farbe=ROSE, gewicht=SEMIBOLD), formel("9"), text("bei"), formel("x=3"))
        self.tafel(kopf2.copy().set_opacity(0), *[wert.copy().set_opacity(0) for wert in werte], kleinste, groesste, abstand=0.5)
        with self.sprich("Die kleinste Steigung ist minus 3 an der Wendestelle."):
            self.play(
                auftritt(kleinste), werte[1][1].animate.set_color(BLAU), tangenten[1].animate.set_color(BLAU),
                punkte[1].animate.set_color(BLAU), welle(orte[1], BLAU), run_time=0.7,
            )
        with self.sprich("Die größte ist 9, und die liegt am Rand."):
            self.play(
                auftritt(groesste), werte[2][1].animate.set_color(ROSE), tangenten[2].animate.set_color(ROSE),
                punkte[2].animate.set_color(ROSE), welle(orte[2], ROSE), run_time=0.7,
            )
        self.play(FadeOut(*werte, kleinste, groesste, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("Kandidaten:"), formel("f''(x)=0"), text("und Ränder")),
            reihe(text("Steigungen"), formel("f'(x)"), text("vergleichen")),
            reihe(text("offenes Ende:"), formel(r"x\to\pm\infty")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Wendestellen und Ränder sammeln, Steigungen mit f Strich vergleichen, "
            "bei offenen Enden das Verhalten im Unendlichen beachten."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.38, 0.62)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
