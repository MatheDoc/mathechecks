"""Check 01 – Mittlere Änderungsrate.

Kernidee: Die mittlere Änderungsrate ist die Steigung der Sekante durch die beiden Randpunkte.
Beispiel: f(x) = 0,5x^2 - x + 1 auf [1; 5], unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Line, Write

from mcvideo import MCSzene, auftritt, bruch, formel, kurzfassung, reihe, schritt, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return 0.5 * x**2 - x + 1


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1, 6, 1), y=(-1, 10, 1), x_zahlen=(1, 3, 5), y_zahlen=(2, 4, 6, 8))
        graph = achsen.plot(f, x_range=[-1, 5.3], color=GRAPH, stroke_width=6)
        ort_a, ort_b, ecke = achsen.c2p(1, 0.5), achsen.c2p(5, 8.5), achsen.c2p(5, 0.5)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie berechnest du die", "mittlere Änderungsrate?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=0{,}5x^2-x+1,\quad [1;5]"),
        )

        # ---------- Idee: Sekante ----------
        punkt_a = Dot(ort_a, color=HERVOR, radius=0.12)
        punkt_b = Dot(ort_b, color=HERVOR, radius=0.12)
        richtung = (ort_b - ort_a) / 8
        sekante = Line(ort_a - 0.6 * richtung, ort_b + 0.9 * richtung, color=HERVOR, stroke_width=5)
        idee = self.tafel(
            text("Mittlere Änderungsrate:", farbe=TEXT_LEISE),
            text("Steigung der Sekante", groesse=48, gewicht=BOLD, farben={"Sekante": HERVOR}),
        )

        with self.sprich(
            "Die Idee: Wir verbinden die beiden Punkte am Rand des Intervalls durch eine Gerade, die Sekante. "
            "Ihre Steigung ist die mittlere Änderungsrate."
        ):
            self.warte_bis(0.15)
            self.play(GrowFromCenter(punkt_a), GrowFromCenter(punkt_b), run_time=0.6)
            self.warte_bis(0.4)
            self.play(Create(sekante), run_time=1.2)
            self.warte_bis(0.65)
            self.play(auftritt(idee), run_time=0.5)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Funktionswerte am Rand")
        wert_a = formel(r"f(1)=0{,}5\cdot 1^2-1+1=", r"0{,}5")
        wert_b = formel(r"f(5)=0{,}5\cdot 5^2-5+1=", r"8{,}5")
        block1 = self.tafel(kopf1, wert_a, wert_b, abstand=0.5)
        name_a = formel(r"(1\mid 0{,}5)", groesse=34).move_to(achsen.c2p(2, -0.75))
        name_b = formel(r"(5\mid 8{,}5)", groesse=34).next_to(punkt_b, UP, buff=0.18).shift(0.75 * LEFT)

        with self.sprich("Schritt 1: die Funktionswerte an den Rändern. f von 1 ist 0,5."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Write(wert_a), run_time=1.2)
            self.play(FadeIn(name_a), welle(ort_a, HERVOR), run_time=0.6)
        with self.sprich("f von 5 ist 8,5."):
            self.play(Write(wert_b), run_time=1.2)
            self.play(FadeIn(name_b), welle(ort_b, HERVOR), run_time=0.6)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Änderung durch Änderung")
        ansatz = reihe(formel("m="), bruch(formel("f(5)-f(1)", farbe=ROSE), formel("5-1", farbe=BLAU)))
        rechnung = reihe(
            formel("="), bruch(formel(r"8{,}5-0{,}5", farbe=ROSE), formel("4", farbe=BLAU)),
            formel("="), bruch(formel("8", farbe=ROSE), formel("4", farbe=BLAU)),
            formel("="), formel("2", farbe=HERVOR),
        )
        block2 = self.tafel(kopf2, ansatz, rechnung, abstand=0.5)
        waagrecht = Line(ort_a, ecke, color=BLAU, stroke_width=5)
        senkrecht = Line(ecke, ort_b, color=ROSE, stroke_width=5)
        mass_x = formel("4", groesse=38, farbe=BLAU).next_to(waagrecht, UP, buff=0.12).shift(0.5 * RIGHT)
        mass_y = formel("8", groesse=38, farbe=ROSE).next_to(senkrecht, RIGHT, buff=0.15)

        with self.sprich("Schritt 2: Änderung der Funktionswerte geteilt durch Änderung der Stelle."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(FadeIn(ansatz[0]), Write(ansatz[1][0]), Create(senkrecht), run_time=1)
            self.warte_bis(0.7)
            self.play(Create(ansatz[1][1]), Write(ansatz[1][2]), Create(waagrecht), run_time=1)
        with self.sprich("Oben 8,5 minus 0,5, also 8. Unten 5 minus 1, also 4."):
            self.play(FadeIn(rechnung[:2]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(FadeIn(mass_y), run_time=0.4)
            self.warte_bis(0.75)
            self.play(FadeIn(mass_x), FadeIn(rechnung[2:4]), run_time=0.5)
        with self.sprich("8 durch 4 ergibt 2."):
            self.warte_bis(0.4)
            self.play(FadeIn(rechnung[4:], shift=0.2 * RIGHT), run_time=0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Deutung ----------
        deutung = self.tafel(
            formel("m=2", groesse=S_GROSS, farbe=HERVOR),
            text("im Durchschnitt 2 nach oben"),
            text("pro Schritt nach rechts"),
            abstand=0.45,
        )
        with self.sprich("Das heißt: Zwischen 1 und 5 steigt der Graph im Durchschnitt um 2 pro Schritt nach rechts."):
            self.play(auftritt(deutung[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(FadeIn(deutung[1:]), run_time=0.5)
        self.play(FadeOut(deutung, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("f(a)"), text("und"), formel("f(b)"), text("berechnen")),
            reihe(formel("m="), bruch(formel("f(b)-f(a)", farbe=ROSE), formel("b-a", farbe=BLAU))),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Funktionswerte an den Rändern berechnen, "
            "dann Differenz der Werte durch Differenz der Stellen."
        ):
            for zeile, beginn in zip(liste, (0.15, 0.55)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
