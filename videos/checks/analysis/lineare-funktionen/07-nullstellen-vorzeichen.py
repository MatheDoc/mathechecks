"""Check 07 – Nullstellen und Vorzeichen.

Kernidee: Nullstelle aus f(x) = 0, Schnittpunkt mit der y-Achse bei b; die Steigung entscheidet, auf welcher Seite der
Nullstelle der Graph oberhalb der x-Achse liegt.
Beispiel: f(x) = 2x - 5, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import DOWN, LEFT, RIGHT, UP, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, aufzaehlung, auftritt, formel, reihe, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE


def f(x: float) -> float:
    return 2 * x - 5


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2, 6, 1), y=(-7, 5, 1), x_zahlen=(-1, 1, 2, 3, 4, 5), y_zahlen=(-6, -4, -2, 2, 4))
        graph = achsen.plot(f, x_range=[-1, 5], color=GRAPH, stroke_width=6)
        ort_n, ort_s = achsen.c2p(2.5, 0), achsen.c2p(0, -5)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie bestimmst du Nullstelle", "und Achsenschnittpunkte?",
            zusatz="(und wo der Graph über der x-Achse liegt)",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=2x-5"),
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Nullstelle")
        z1 = formel("2x-5", "=", "0", r"\quad\mid +5")
        z2 = formel("2x", "=", "5", r"\quad\mid :2")
        z3 = formel("x_0", "=", r"2{,}5")
        for z in (z1, z2):
            z[3].set_color(TEXT_LEISE)
        z3.set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        punkt_n = formel(r"N(2{,}5\mid 0)", farbe=HERVOR)
        block1 = self.tafel(kopf1, rechnung, punkt_n, abstand=0.45)
        dot_n = Dot(ort_n, color=HERVOR, radius=0.12)
        name_n = formel("N", groesse=38, farbe=HERVOR).next_to(dot_n, DOWN + RIGHT, buff=0.1)

        with self.sprich("Schritt 1: die Nullstelle. Wir setzen f von x gleich 0."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Write(z1), run_time=1)
        with self.sprich("Plus 5, dann durch 2: x null gleich 2,5. Der Graph schneidet die x-Achse in N von 2,5, 0."):
            self.play(Write(z2), run_time=0.9)
            self.play(Write(z3), run_time=0.8)
            self.warte_bis(0.55)
            self.play(GrowFromCenter(dot_n), FadeIn(name_n), welle(ort_n, HERVOR), Write(punkt_n), run_time=0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Schnittpunkt mit der y-Achse")
        wert = formel(r"f(0)=-5")
        punkt_s = formel(r"S_y(0\mid -5)", farbe=BLAU)
        block2 = self.tafel(kopf2, wert, punkt_s, abstand=0.5)
        dot_s = Dot(ort_s, color=BLAU, radius=0.12)
        name_s = formel("S_y", groesse=38, farbe=BLAU).next_to(dot_s, LEFT, buff=0.15)

        with self.sprich("Schritt 2: An der y-Achse ist x gleich 0. f von 0 ist b, also minus 5. Das ergibt S y von 0, minus 5."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(wert), run_time=0.8)
            self.warte_bis(0.65)
            self.play(GrowFromCenter(dot_s), FadeIn(name_s), welle(ort_s, BLAU), Write(punkt_s), run_time=0.8)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(dot_s), FadeOut(name_s), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Vorzeichen")
        steigt = reihe(formel("m=2>0"), text("→ Graph steigt"))
        links = reihe(formel(r"x<2{,}5:"), formel(r"f(x)<0", farbe=ROSE), text("unterhalb", farbe=ROSE))
        rechts = reihe(formel(r"x>2{,}5:"), formel(r"f(x)>0", farbe=BLAU), text("oberhalb", farbe=BLAU))
        umgekehrt = text("Fällt der Graph: umgekehrt", farbe=TEXT_LEISE)
        block3 = self.tafel(kopf3, steigt, links, rechts, umgekehrt, abstand=0.4)
        teil_links = achsen.plot(f, x_range=[-1, 2.5], color=ROSE, stroke_width=7)
        teil_rechts = achsen.plot(f, x_range=[2.5, 5], color=BLAU, stroke_width=7)

        with self.sprich("Schritt 3: die Vorzeichen. Die Steigung 2 ist positiv, der Graph steigt."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(steigt), run_time=1)
        with self.sprich(
            "Links der Nullstelle liegt er unterhalb der x-Achse, f von x ist negativ. "
            "Rechts davon liegt er oberhalb, f von x ist positiv."
        ):
            self.play(FadeIn(teil_links), FadeIn(links, shift=0.2 * UP), run_time=0.8)
            self.warte_bis(0.55)
            self.play(FadeIn(teil_rechts), FadeIn(rechts, shift=0.2 * UP), run_time=0.8)
        with self.sprich("Fällt der Graph, ist es umgekehrt."):
            self.play(auftritt(umgekehrt), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Nullstelle"), reihe(formel("f(x)=0"), text("lösen"))),
            (text("y-Achse"), formel(r"S_y(0\mid b)")),
            (formel("m>0"), text("links negativ, rechts positiv")),
            (formel("m<0"), text("links positiv, rechts negativ")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Für die Nullstelle f von x gleich 0 lösen, an der y-Achse b ablesen. "
            "Steigt der Graph, ist f links der Nullstelle negativ und rechts positiv. Fällt er, umgekehrt."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.5, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
