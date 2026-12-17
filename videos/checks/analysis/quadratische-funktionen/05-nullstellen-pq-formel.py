"""Check 05 – Nullstellen mit der pq-Formel.

Kernidee: Erst normieren (durch a teilen), dann p und q mit Vorzeichen in die pq-Formel einsetzen.
Beispiel: f(x) = -2x² + 8x + 10 aus dem Musterbeispiel, unverändert.
"""
from manim import BOLD, UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, kurzfassung, reihe, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return -2 * x**2 + 8 * x + 10


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 7, 1), y=(-8, 20, 4), x_zahlen=(-2, 2, 4, 6), y_zahlen=(-4, 4, 8, 12, 16))
        graph = graph_im_bild(achsen, f)
        self.add(self.buehne(), achsen)
        kopf = self.kopf(r"f(x)=-2x^2+8x+10")
        orte = [achsen.c2p(-1, 0), achsen.c2p(5, 0)]

        self.einstieg(
            "Wie berechnest du Nullstellen", "mit der pq-Formel?",
            bild=zeichnen(graph),
            kopf=kopf,
        )

        # ---------- Schritte 1 und 2 ----------
        kopf1 = schritt(1, "f(x) = 0 setzen")
        z1 = formel(r"-2x^2+8x+10", "=", "0", r"\quad\mid :(-2)")
        z1[3].set_color(TEXT_LEISE)
        kopf2 = schritt(2, "Normierte Form")
        z2 = formel(r"x^2", "-4", "x", "-5", "=", "0")
        z2[1].set_color(ROSE)
        z2[3].set_color(BLAU)
        werte = reihe(formel("p=-4", farbe=ROSE), formel("q=-5", farbe=BLAU), abstand=0.9)
        block1 = self.tafel(kopf1, z1[:3], kopf2, z2, werte, abstand=0.5)
        z1[3].next_to(z1[2], buff=0.25)
        z1.set_x(0)

        with self.sprich("Schritt 1: Nullstellen sind die Stellen, an denen f von x gleich 0 ist. Wir setzen den Term gleich 0."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.6)
            self.play(Write(z1[:3]), run_time=1.2)
        with self.sprich(
            "Schritt 2: Für die pq-Formel muss vor x Quadrat eine 1 stehen. Wir teilen durch minus 2. "
            "Dabei kehren sich alle Vorzeichen um: x Quadrat minus 4 x minus 5."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.4)
            self.play(FadeIn(z1[3]), run_time=0.5)
            self.warte_bis(0.65)
            self.play(Write(z2), run_time=1.2)
        with self.sprich("Jetzt lesen wir ab, mit Vorzeichen: p ist minus 4, q ist minus 5."):
            self.warte_bis(0.35)
            self.play(FadeIn(werte[0], shift=0.2 * UP), run_time=0.5)
            self.warte_bis(0.7)
            self.play(FadeIn(werte[1], shift=0.2 * UP), run_time=0.5)
        self.play(FadeOut(VGroup(kopf1, z1, kopf2, z2), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "pq-Formel")
        allgemein = formel(r"x_{1,2}", "=", r"-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}", farbe=TEXT_LEISE)
        e1 = formel(r"x_{1,2}", "=", "2", r"\pm\sqrt{", "2", r"^2", "+5", "}")
        e1[2].set_color(ROSE)
        e1[4].set_color(ROSE)
        e1[6].set_color(BLAU)
        e2 = formel(r"x_{1,2}", "=", r"2\pm\sqrt{9}")
        e3 = formel(r"x_{1,2}", "=", r"2\pm 3")
        rechnung = untereinander(allgemein, e1, e2, e3, abstand=0.32)
        werte_ziel = werte.copy()
        block3 = self.tafel(kopf3, werte_ziel, rechnung, abstand=0.45)

        with self.sprich("Schritt 3: die pq-Formel. Minus p Halbe ist plus 2."):
            self.play(auftritt(kopf3), werte.animate.move_to(werte_ziel), run_time=0.6)
            self.play(FadeIn(allgemein), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(e1[:3]), run_time=0.7)
        with self.sprich("Unter der Wurzel steht p Halbe zum Quadrat, also 4, minus q. Minus minus 5 ist plus 5. Zusammen 9."):
            self.play(Write(e1[3:]), run_time=1.2)
            self.warte_bis(0.8)
            self.play(Write(e2), run_time=0.7)
        with self.sprich("Die Wurzel aus 9 ist 3."):
            self.play(Write(e3), run_time=0.7)
        self.play(FadeOut(VGroup(kopf3, werte, rechnung), shift=0.25 * UP), run_time=0.4)

        # ---------- Ergebnis ----------
        titel_e = text("Nullstellen", farbe=TEXT_LEISE)
        zeile_e = formel(r"x_{1,2}=2\pm 3")
        ergebnis = formel(r"x_1=-1", r",\quad", r"x_2=5", groesse=S_GROSS, farbe=HERVOR)
        block_e = self.tafel(titel_e, zeile_e, ergebnis, abstand=0.55)
        punkte = VGroup(*[Dot(ort, color=HERVOR, radius=0.13) for ort in orte])

        with self.sprich("2 minus 3 ist minus 1, 2 plus 3 ist 5. Das sind die beiden Nullstellen."):
            self.play(auftritt(titel_e), FadeIn(zeile_e), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(ergebnis[0]), GrowFromCenter(punkte[0]), welle(orte[0], HERVOR), run_time=0.8)
            self.warte_bis(0.5)
            self.play(Write(ergebnis[1:]), GrowFromCenter(punkte[1]), welle(orte[1], HERVOR), run_time=0.8)
        self.play(FadeOut(block_e, shift=0.25 * UP), run_time=0.4)

        # ---------- Anzahl ----------
        titel_d = reihe(text("unter der Wurzel:", farbe=TEXT_LEISE),
                        formel(r"D=\left(\frac{p}{2}\right)^2-q", groesse=40, farbe=TEXT_LEISE))
        faelle = aufzaehlung(
            (formel("D>0"), text("zwei Nullstellen")),
            (formel("D=0"), text("eine Nullstelle")),
            (formel("D<0"), text("keine Nullstelle")),
            abstand=0.45,
        )
        block_d = self.tafel(titel_d, faelle, abstand=0.6)
        with self.sprich(
            "Die Zahl unter der Wurzel heißt Diskriminante. Sie entscheidet: Ist sie positiv, gibt es zwei Nullstellen. "
            "Ist sie 0, genau eine. Ist sie negativ, keine."
        ):
            self.play(auftritt(titel_d), run_time=0.5)
            for zeile, beginn in zip(faelle, (0.4, 0.68, 0.85)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.play(FadeOut(block_d, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("f(x)=0"), text("setzen")),
            reihe(text("durch"), formel("a"), text("teilen:"), formel("x^2+px+q=0"), grundlinie=True),
            reihe(formel("p"), text("und"), formel("q"), text("in die pq-Formel"), grundlinie=True),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: f von x gleich 0 setzen. Durch a teilen, bis vor x Quadrat eine 1 steht. "
            "Dann p und q mit Vorzeichen in die pq-Formel einsetzen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
