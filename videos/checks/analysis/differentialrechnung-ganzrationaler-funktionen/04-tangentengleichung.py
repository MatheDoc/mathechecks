"""Check 04 – Tangente und Normale.

Kernidee: Eine Gerade braucht einen Punkt und eine Steigung; den Punkt liefert f, die Steigung f'.
Beispiel: f(x) = x^3 - x aus dem Musterbeispiel, Tangente und Normale aber beide an der Stelle x = 1
(dort zeigt ein Bild beide Geraden, die Tangente bei x = 2 wäre zu steil).
"""
from manim import BOLD, DOWN, LEFT, RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, kurzfassung, reihe, schritt, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, S_GROSS, S_SCHRITT, TEXT_LEISE, TUERKIS


def f(x: float) -> float:
    return x**3 - x


class Video(MCSzene):
    def inhalt(self) -> None:
        # Beide Achsen im selben Maßstab, damit die Normale im Bild senkrecht auf der Tangente steht.
        achsen = self.achsen(x=(-2.5, 2.5, 1), y=(-1.5, 1.5, 1), x_zahlen=(-2, -1, 2), y_zahlen=(-1, 1))
        graph = achsen.plot(f, x_range=[-1.38, 1.38], color=GRAPH, stroke_width=6)
        ort_p = achsen.c2p(1, 0)
        gerade_t = achsen.plot(lambda x: 2 * x - 2, x_range=[0.28, 1.72], color=HERVOR, stroke_width=5)
        gerade_n = achsen.plot(lambda x: -0.5 * x + 0.5, x_range=[-2, 2.4], color=TUERKIS, stroke_width=5)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie stellst du Tangente", "und Normale auf?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^3-x,\quad x_0=1"),
        )

        # ---------- Idee ----------
        punkt = Dot(ort_p, color=HERVOR, radius=0.12)
        idee = self.tafel(
            text("Tangente", groesse=48, gewicht=BOLD, farbe=HERVOR),
            text("gleicher Punkt, gleiche Steigung"),
            text("wie der Graph", farbe=TEXT_LEISE),
            abstand=0.35,
        )
        with self.sprich(
            "Die Tangente berührt den Graphen in einem Punkt und hat dort dieselbe Steigung. "
            "Wir brauchen also einen Punkt und eine Steigung."
        ):
            self.play(GrowFromCenter(punkt), Create(gerade_t), auftritt(idee[0]), run_time=1)
            self.warte_bis(0.3)
            self.play(FadeIn(idee[1:]), welle(ort_p, HERVOR), run_time=0.6)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Berührpunkt")
        wert = formel(r"f(1)=1^3-1=", "0")
        name_p = formel(r"P(1\mid 0)", farbe=HERVOR)
        block1 = self.tafel(kopf1, wert, name_p, abstand=0.5)
        with self.sprich("Schritt 1: der Berührpunkt. f von 1 ist 0."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(wert), run_time=1.1)
            self.play(FadeIn(name_p), welle(ort_p, HERVOR), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Steigung")
        ableitung = formel(r"f'(x)=3x^2-1")
        steigung = formel(r"m=f'(1)=3\cdot 1^2-1=", "2")
        steigung[1].set_color(HERVOR)
        block2 = self.tafel(kopf2, ableitung, steigung, abstand=0.5)
        with self.sprich("Schritt 2: die Steigung. Die liefert die Ableitung: f Strich von 1 ist 2."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(ableitung), run_time=1.1)
            self.warte_bis(0.6)
            self.play(Write(steigung), run_time=1.3)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Gleichung aufstellen")
        ansatz = formel("y=mx+b")
        eingesetzt = formel(r"0=2\cdot 1+b")
        b_wert = formel("b=-2")
        gleichung_t = formel("t(x)=2x-2", groesse=S_GROSS, farbe=HERVOR)
        block3 = self.tafel(kopf3, ansatz, eingesetzt, b_wert, gleichung_t, abstand=0.45)
        with self.sprich("Schritt 3: Steigung und Punkt in y gleich m x plus b einsetzen. b ist minus 2."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(ansatz), run_time=0.9)
            self.warte_bis(0.5)
            self.play(Write(eingesetzt), run_time=1)
            self.warte_bis(0.8)
            self.play(FadeIn(b_wert), run_time=0.5)
        with self.sprich("Die Tangente: 2x minus 2."):
            self.play(auftritt(gleichung_t), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Normale ----------
        kopf4 = text("Normale: senkrecht zur Tangente", groesse=S_SCHRITT, gewicht=SEMIBOLD, farben={"Normale": TUERKIS})
        steigung_n = formel(r"m_n=-\frac{1}{m}=-\frac{1}{2}=", r"-0{,}5")
        steigung_n[1].set_color(TUERKIS)
        eingesetzt_n = formel(r"0=-0{,}5\cdot 1+b", r"\quad\Rightarrow\quad", r"b=0{,}5")
        gleichung_n = formel(r"n(x)=-0{,}5x+0{,}5", groesse=S_GROSS, farbe=TUERKIS)
        block4 = self.tafel(kopf4, steigung_n, eingesetzt_n, gleichung_n, abstand=0.5)
        with self.sprich("Die Normale steht im selben Punkt senkrecht auf der Tangente."):
            self.play(auftritt(kopf4), Create(gerade_n), run_time=1)
        with self.sprich("Ihre Steigung ist der negative Kehrwert: minus 1 durch 2, also minus 0,5."):
            self.warte_bis(0.2)
            self.play(Write(steigung_n), run_time=1.6)
        with self.sprich("Punkt einsetzen: b gleich 0,5."):
            self.play(Write(eingesetzt_n), run_time=1.2)
            self.play(auftritt(gleichung_n), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Prüfen ----------
        kopf5 = reihe(
            text("Ist", groesse=S_SCHRITT, gewicht=SEMIBOLD), formel("g", groesse=44),
            text("die Tangente bei", groesse=S_SCHRITT, gewicht=SEMIBOLD), formel("x_0", groesse=44),
            text("?", groesse=S_SCHRITT, gewicht=SEMIBOLD), grundlinie=True, abstand=0.18,
        )
        bedingungen = aufzaehlung(
            (text("gleicher Punkt"), formel("g(x_0)=f(x_0)")),
            (text("gleiche Steigung"), formel("m_g=f'(x_0)")),
            abstand=0.5,
        )
        block5 = self.tafel(kopf5, bedingungen, abstand=0.6)
        with self.sprich("Und ist eine gegebene Gerade Tangente? Nur, wenn beides passt: der Punkt und die Steigung."):
            self.play(auftritt(kopf5), run_time=0.5)
            self.warte_bis(0.6)
            self.play(FadeIn(bedingungen[0], shift=0.3 * RIGHT), run_time=0.5)
            self.warte_bis(0.8)
            self.play(FadeIn(bedingungen[1], shift=0.3 * RIGHT), run_time=0.5)
        self.play(FadeOut(block5, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(text("Berührpunkt:"), formel("y_0=f(x_0)")),
            reihe(text("Steigung:"), formel("m=f'(x_0)")),
            reihe(text("in"), formel("y=mx+b"), text("einsetzen")),
        )
        normale = reihe(text("Normale:", farbe=TUERKIS), formel(r"m_n=-\frac{1}{m}"))
        self.tafel(liste, normale, abstand=0.6)
        with self.sprich(
            "Kurz gesagt: Berührpunkt mit f, Steigung mit f Strich, beides einsetzen. "
            "Für die Normale den negativen Kehrwert nehmen."
        ):
            for zeile, beginn in zip([*liste, normale], (0.08, 0.25, 0.42, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
