"""Check 03 – f und f' auswerten.

Kernidee: f liefert den y-Wert, f' die Steigung; Stelle gegeben heißt einsetzen, Stelle gesucht heißt Gleichung lösen.
Beispiel: f(x) = x^2 - 4x + 1 aus dem Musterbeispiel, ergänzt um den Punkt zur Steigung 6.
"""
from manim import (
    DOWN,
    LEFT,
    RIGHT,
    SEMIBOLD,
    UP,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    ValueTracker,
    Write,
    always_redraw,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, tangente, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, S_SCHRITT


def f(x: float) -> float:
    return x**2 - 4 * x + 1


def f1(x: float) -> float:
    return 2 * x - 4


class Video(MCSzene):
    def titel(self, inhalt: str):
        return text(inhalt, groesse=S_SCHRITT, gewicht=SEMIBOLD)

    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1.5, 6, 1), y=(-4, 8.5, 1), x_zahlen=(1, 2, 3, 5), y_zahlen=(-2, 4, 6, 8))
        graph = achsen.plot(f, x_range=[-1.05, 5.15], color=GRAPH, stroke_width=6)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wann rechnest du mit f,", "wann mit f′?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^2-4x+1,\quad f'(x)=2x-4"),
            sprechtext="Wann rechnest du mit f, wann mit f Strich?",
        )

        # ---------- Idee ----------
        stelle = ValueTracker(0.6)
        linie = always_redraw(lambda: tangente(achsen, stelle.get_value(), f(stelle.get_value()), f1(stelle.get_value())))
        punkt = always_redraw(lambda: Dot(achsen.c2p(stelle.get_value(), f(stelle.get_value())), color=BLAU, radius=0.12))
        idee = self.tafel(legende(
            (formel("f(x)", farbe=BLAU), text("y-Wert: Höhe des Graphen")),
            (formel("f'(x)", farbe=HERVOR), text("Steigung der Tangente")),
            abstand=0.6,
        ))
        with self.sprich(
            "f liefert den y-Wert, also die Höhe des Graphen. f Strich liefert die Steigung der Tangente."
        ):
            self.play(FadeIn(punkt), FadeIn(idee[0][0]), run_time=0.5)
            self.play(stelle.animate.set_value(3.4), run_time=2.2)
            self.warte_bis(0.55)
            self.play(FadeIn(linie), FadeIn(idee[0][1]), run_time=0.5)
            self.play(stelle.animate.set_value(1), run_time=2)
        self.play(FadeOut(idee, shift=0.25 * UP), FadeOut(linie), FadeOut(punkt), run_time=0.4)

        # ---------- Funktionswert ----------
        kopf1 = self.titel("Funktionswert an der Stelle 3")
        rechnung1 = formel(r"f(3)=3^2-4\cdot 3+1=", "-2")
        rechnung1[1].set_color(BLAU)
        block1 = self.tafel(kopf1, rechnung1, abstand=0.6)
        ort1 = achsen.c2p(3, -2)
        punkt1 = Dot(ort1, color=BLAU, radius=0.12)
        name1 = formel(r"(3\mid -2)", groesse=34, farbe=BLAU).next_to(punkt1, RIGHT, buff=0.2)
        with self.sprich("Funktionswert an der Stelle 3: Wir setzen 3 in f ein und erhalten minus 2."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(rechnung1), run_time=1.5)
            self.play(GrowFromCenter(punkt1), FadeIn(name1), welle(ort1, BLAU), run_time=0.6)
        self.play(FadeOut(block1, shift=0.25 * UP), FadeOut(punkt1), FadeOut(name1), run_time=0.4)

        # ---------- Stelle zum Wert ----------
        kopf2 = self.titel("Stellen mit dem Wert 1")
        zeilen2 = [formel("x^2-4x+1=1"), formel("x(x-4)=0")]
        loesung2 = reihe(formel("x=0", farbe=BLAU), text("oder"), formel("x=4", farbe=BLAU))
        block2 = self.tafel(kopf2, *zeilen2, loesung2, abstand=0.5)
        hoehe = DashedLine(achsen.c2p(-1.2, 1), achsen.c2p(5.3, 1), color=BLAU, stroke_width=3, dash_length=0.12)
        orte2 = [achsen.c2p(0, 1), achsen.c2p(4, 1)]
        punkte2 = [Dot(ort, color=BLAU, radius=0.12) for ort in orte2]
        vier = formel("4", groesse=34, farbe=BLAU).next_to(achsen.c2p(4, 0), DOWN + RIGHT, buff=0.1)
        eins = formel("y=1", groesse=34, farbe=BLAU).next_to(achsen.c2p(5.3, 1), UP, buff=0.1).shift(0.35 * LEFT)
        with self.sprich("Umgekehrt: Wo hat f den Wert 1? Jetzt ist x gesucht, also lösen wir eine Gleichung."):
            self.play(auftritt(kopf2), Create(hoehe), FadeIn(eins), run_time=0.8)
            self.warte_bis(0.6)
            self.play(Write(zeilen2[0]), run_time=1.2)
        with self.sprich("x ausklammern: x gleich 0 oder x gleich 4."):
            self.play(Write(zeilen2[1]), run_time=1)
            self.warte_bis(0.45)
            self.play(FadeIn(loesung2), *[GrowFromCenter(p) for p in punkte2], FadeIn(vier), run_time=0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(hoehe), *[FadeOut(p) for p in punkte2], FadeOut(vier), FadeOut(eins), run_time=0.4)

        # ---------- Steigung ----------
        kopf3 = self.titel("Steigung an der Stelle 0")
        rechnung3 = formel(r"f'(0)=2\cdot 0-4=", "-4")
        rechnung3[1].set_color(HERVOR)
        block3 = self.tafel(kopf3, rechnung3, abstand=0.6)
        ort3 = achsen.c2p(0, 1)
        tangente3 = tangente(achsen, 0, 1, -4, laenge=2.6)
        punkt3 = Dot(ort3, color=HERVOR, radius=0.12)
        with self.sprich("Steigung der Tangente an der Stelle 0: Wir setzen 0 in f Strich ein. Das ergibt minus 4."):
            self.play(auftritt(kopf3), GrowFromCenter(punkt3), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(rechnung3), run_time=1.5)
            self.play(Create(tangente3), run_time=0.7)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(tangente3), FadeOut(punkt3), run_time=0.4)

        # ---------- Stelle zur Steigung ----------
        kopf4 = self.titel("Punkt mit der Steigung 6")
        gleichung4 = formel("2x-4=6")
        loesung4 = formel("x=5", farbe=HERVOR)
        wert4 = formel(r"f(5)=5^2-4\cdot 5+1=", "6")
        wert4[1].set_color(BLAU)
        punkt_p = formel(r"P(5\mid 6)")
        block4 = self.tafel(kopf4, gleichung4, loesung4, wert4, punkt_p, abstand=0.45)
        ort4 = achsen.c2p(5, 6)
        tangente4 = tangente(achsen, 5, 6, 6, laenge=1.6)
        punkt4 = Dot(ort4, color=BLAU, radius=0.12)
        with self.sprich("Und wo ist die Steigung 6? f Strich gleich 6 setzen: x gleich 5."):
            self.play(auftritt(kopf4), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(gleichung4), run_time=1)
            self.warte_bis(0.75)
            self.play(FadeIn(loesung4), Create(tangente4), run_time=0.7)
        with self.sprich("Für den Punkt fehlt noch der y-Wert, und der kommt aus f: f von 5 ist 6."):
            self.warte_bis(0.5)
            self.play(Write(wert4), run_time=1.3)
            self.play(FadeIn(punkt_p), GrowFromCenter(punkt4), welle(ort4, BLAU), run_time=0.6)
        self.play(FadeOut(block4, shift=0.25 * UP), FadeOut(tangente4), FadeOut(punkt4), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("y-Wert"), formel("f(x)", farbe=BLAU)),
            (text("Steigung"), formel("f'(x)", farbe=HERVOR)),
            (text("Stelle gegeben"), text("einsetzen")),
            (text("Stelle gesucht"), text("Gleichung lösen")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: y-Wert heißt f, Steigung heißt f Strich. "
            "Ist die Stelle gegeben, setzen wir ein. Ist sie gesucht, lösen wir eine Gleichung."
        ):
            for zeile, beginn in zip(liste, (0.08, 0.25, 0.48, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
