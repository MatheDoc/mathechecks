"""Check 09 – Scheitelpunktform und faktorisierte Form.

Kernidee: Aus der Normalform führt der Scheitelpunkt zur Scheitelpunktform und führen die Nullstellen zur
faktorisierten Form; a bleibt in beiden Formen der Vorfaktor.
Beispiel: f(x) = 2x² - 8x + 6 aus dem Musterbeispiel; der Scheitelpunkt wird über d = -b/(2a) bestimmt, die
quadratische Ergänzung nur genannt. Die Rückrichtung (Ausmultiplizieren) steht als ein Satz am Ende.
"""
from manim import BOLD, UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, graph_im_bild, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return 2 * x**2 - 8 * x + 6


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1, 5, 1), y=(-3, 7, 1), x_zahlen=(1, 2, 3, 4), y_zahlen=(-2, 2, 4, 6))
        graph = graph_im_bild(achsen, f)
        self.add(self.buehne(), achsen)
        kopf = self.kopf(r"f(x)=", "2", r"x^2", "-8", r"x+6")
        ort_s = achsen.c2p(2, -2)
        orte_n = [achsen.c2p(1, 0), achsen.c2p(3, 0)]

        self.einstieg(
            "Wie wandelst du die Normalform", "in die anderen Formen um?",
            zusatz="(Scheitelpunktform, faktorisierte Form)",
            sprechtext="Wie wandelst du die Normalform in die Scheitelpunktform und in die faktorisierte Form um?",
            bild=zeichnen(graph),
            kopf=kopf,
        )

        # ---------- Normalform → Scheitelpunktform ----------
        titel1 = text("Normalform → Scheitelpunktform", farbe=TEXT_LEISE, gewicht=BOLD)
        kopf1 = schritt(1, "Scheitelstelle")
        d = formel("d", "=", r"-\frac{b}{2a}", "=", r"-\frac{-8}{2\cdot 2}", "=", "2")
        d[6].set_color(HERVOR)
        kopf2 = schritt(2, "Scheitelwert")
        e = formel("e", "=", r"f(2)=2\cdot 4-16+6", "=", "-2")
        e[4].set_color(HERVOR)
        block1 = self.tafel(titel1, kopf1, d, kopf2, e, abstand=0.42)
        punkt_s = Dot(ort_s, color=HERVOR, radius=0.13)
        lot = self.senkrechte(achsen, 2)

        with self.sprich(
            "Für die Scheitelpunktform brauchen wir den Scheitelpunkt. Schritt 1: Die Scheitelstelle ist minus b "
            "durch 2 a. Mit b gleich minus 8 und a gleich 2 ergibt das 2."
        ):
            self.play(auftritt(titel1), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(kopf1), Write(d[:3]), run_time=1)
            self.warte_bis(0.6)
            self.play(kopf[1].animate.set_color(ROSE), kopf[3].animate.set_color(BLAU), Write(d[3:5]), run_time=1)
            self.warte_bis(0.9)
            self.play(Write(d[5:]), FadeIn(lot), run_time=0.7)
        with self.sprich(
            "Schritt 2: Der Scheitelwert ist der Funktionswert an dieser Stelle. f von 2 ist 8 minus 16 plus 6, "
            "also minus 2."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(e[:3]), run_time=1.2)
            self.warte_bis(0.85)
            self.play(Write(e[3:]), GrowFromCenter(punkt_s), welle(ort_s, HERVOR), run_time=0.8)
        self.play(FadeOut(VGroup(kopf1, d, kopf2, e), shift=0.25 * UP), FadeOut(lot), run_time=0.4)

        kopf3 = schritt(3, "Einsetzen, a bleibt")
        scheitel = formel(r"S(2\mid -2)", farbe=HERVOR)
        allgemein = formel(r"f(x)=a(x-d)^2+e", farbe=TEXT_LEISE)
        spf = formel(r"f(x)=", "2", "(x-", "2", ")^2", "-2", groesse=S_GROSS)
        spf[1].set_color(ROSE)
        spf[3].set_color(HERVOR)
        spf[5].set_color(HERVOR)
        ergaenzung = text("derselbe Term entsteht durch\nquadratische Ergänzung", groesse=26, farbe=TEXT_LEISE)
        titel1_ziel = titel1.copy()
        self.tafel(titel1_ziel, kopf3, scheitel, allgemein, spf, ergaenzung, abstand=0.42)

        with self.sprich(
            "Schritt 3: Der Scheitelpunkt ist 2, minus 2. Wir setzen ihn in die Scheitelpunktform ein. "
            "Der Öffnungsfaktor a bleibt die 2 aus der Normalform."
        ):
            self.play(titel1.animate.move_to(titel1_ziel), auftritt(kopf3), Write(scheitel), run_time=0.8)
            self.warte_bis(0.35)
            self.play(FadeIn(allgemein), run_time=0.5)
            self.warte_bis(0.6)
            self.play(Write(spf), run_time=1.4)
        with self.sprich("Dieselbe Form liefert auch die quadratische Ergänzung."):
            self.play(auftritt(ergaenzung), run_time=0.5)
        self.play(FadeOut(VGroup(titel1, kopf3, scheitel, allgemein, spf, ergaenzung), shift=0.25 * UP), run_time=0.4)

        # ---------- Normalform → faktorisierte Form ----------
        titel2 = text("Normalform → faktorisierte Form", farbe=TEXT_LEISE, gewicht=BOLD)
        kopf4 = schritt(1, "Nullstellen berechnen")
        n1 = formel(r"2x^2-8x+6", "=", "0", r"\quad\mid :2")
        n1[3].set_color(TEXT_LEISE)
        n2 = formel(r"x^2-4x+3", "=", "0")
        n3 = formel(r"x_{1,2}", "=", r"2\pm\sqrt{4-3}=2\pm 1")
        rechnung = untereinander(n1, n2, n3, abstand=0.35)
        nullst = formel(r"x_1=1,\quad x_2=3", farbe=BLAU)
        block2 = self.tafel(titel2, kopf4, rechnung, nullst, abstand=0.42)
        punkte_n = VGroup(*[Dot(ort, color=BLAU, radius=0.13) for ort in orte_n])

        with self.sprich(
            "Für die faktorisierte Form brauchen wir die Nullstellen. Schritt 1: Term gleich 0 setzen "
            "und durch 2 teilen."
        ):
            self.play(auftritt(titel2), kopf[1].animate.set_color(ROSE), kopf[3].animate.set_color(kopf[0].get_color()),
                      run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(kopf4), Write(n1), run_time=1.2)
            self.warte_bis(0.8)
            self.play(Write(n2), run_time=0.8)
        with self.sprich("Die pq-Formel liefert 2 plus minus 1. Die Nullstellen sind 1 und 3."):
            self.play(Write(n3), run_time=1.2)
            self.warte_bis(0.6)
            self.play(Write(nullst), *[GrowFromCenter(p) for p in punkte_n], *[welle(ort, BLAU) for ort in orte_n],
                      run_time=0.9)
        self.play(FadeOut(VGroup(kopf4, rechnung), shift=0.25 * UP), run_time=0.4)

        kopf5 = schritt(2, "Einsetzen, a bleibt")
        nullst_ziel = nullst.copy()
        allgemein2 = formel(r"f(x)=a(x-x_1)(x-x_2)", farbe=TEXT_LEISE)
        ff = formel(r"f(x)=", "2", "(x-", "1", ")(x-", "3", ")", groesse=S_GROSS)
        ff[1].set_color(ROSE)
        ff[3].set_color(BLAU)
        ff[5].set_color(BLAU)
        hinweis = text("ohne Nullstellen keine faktorisierte Form", groesse=26, farbe=TEXT_LEISE)
        titel2_ziel = titel2.copy()
        self.tafel(titel2_ziel, kopf5, nullst_ziel, allgemein2, ff, hinweis, abstand=0.42)

        with self.sprich(
            "Schritt 2: Die Nullstellen kommen in die Klammern, und davor steht wieder der Öffnungsfaktor 2. "
            "Ohne ihn wäre es eine andere Funktion."
        ):
            self.play(titel2.animate.move_to(titel2_ziel), auftritt(kopf5), nullst.animate.move_to(nullst_ziel), run_time=0.6)
            self.play(FadeIn(allgemein2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(ff), run_time=1.4)
        with self.sprich("Hat die Funktion keine Nullstellen, gibt es auch keine faktorisierte Form."):
            self.play(auftritt(hinweis), run_time=0.5)
        self.play(FadeOut(VGroup(titel2, kopf5, nullst, allgemein2, ff, hinweis), shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Scheitelpunktform", gewicht=BOLD), formel(r"d=-\frac{b}{2a},\ e=f(d)", groesse=38)),
            (text("faktorisierte Form", gewicht=BOLD), text("Nullstellen berechnen")),
            (text("in beiden", gewicht=BOLD), text("a bleibt Vorfaktor")),
            (text("zurück", gewicht=BOLD), text("ausmultiplizieren")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Für die Scheitelpunktform berechnest du den Scheitelpunkt, für die faktorisierte Form "
            "die Nullstellen. In beiden bleibt a der Vorfaktor. Und zurück zur Normalform kommst du immer "
            "durch Ausmultiplizieren."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.55, 0.72)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
