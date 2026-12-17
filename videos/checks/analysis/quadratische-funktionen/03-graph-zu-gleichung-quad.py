"""Check 03 – Gleichung aus dem Graphen.

Kernidee: Scheitelpunkt oder Nullstellen liefern den Ansatz, ein weiterer Gitterpunkt liefert den Öffnungsfaktor a.
Beispiel: f(x) = 0,5(x - 1)² - 2 aus dem Musterbeispiel, unverändert.
"""
from manim import UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, graph_im_bild, kurzfassung, reihe, schritt, text, untereinander, welle, zeichnen
from mcvideo.theme import BLAU, HERVOR, ROSE, S_GROSS, TEXT_LEISE


def f(x: float) -> float:
    return 0.5 * (x - 1) ** 2 - 2


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 5, 1), y=(-3, 4, 1), x_zahlen=(-2, 2, 4), y_zahlen=(-2, 2), gitter=True)
        graph = graph_im_bild(achsen, f)
        self.add(self.buehne(), achsen)
        ort_s, ort_p, ort_n = achsen.c2p(1, -2), achsen.c2p(3, 0), achsen.c2p(-1, 0)

        self.einstieg(
            "Wie liest du die Gleichung", "einer Parabel ab?",
            bild=zeichnen(graph),
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Scheitelpunkt ablesen")
        scheitel = formel(r"S(1\mid -2)", farbe=HERVOR)
        ansatz = formel(r"f(x)=a(x-", "1", ")^2", "-2")
        block1 = self.tafel(kopf1, scheitel, ansatz, abstand=0.55)
        punkt_s = Dot(ort_s, color=HERVOR, radius=0.12)

        with self.sprich("Schritt 1: Der Scheitelpunkt, hier der tiefste Punkt, liegt bei 1, minus 2."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.4)
            self.play(GrowFromCenter(punkt_s), welle(ort_s, HERVOR), Write(scheitel), run_time=0.8)
        with self.sprich(
            "Das ergibt den Ansatz in Scheitelpunktform: a mal Klammer x minus 1 zum Quadrat, minus 2. Nur a fehlt noch."
        ):
            self.warte_bis(0.2)
            self.play(Write(ansatz), run_time=1.2)
            self.play(ansatz[1].animate.set_color(HERVOR), ansatz[3].animate.set_color(HERVOR), run_time=0.4)
        self.play(FadeOut(VGroup(kopf1, scheitel), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Öffnungsfaktor a")
        gitterpunkt = reihe(text("Gitterpunkt", farbe=TEXT_LEISE), formel(r"(3\mid 0)", farbe=BLAU))
        z1 = formel(r"a\cdot(3-1)^2-2", "=", "0")
        z2 = formel("4a", "=", "2")
        z3 = formel("a", "=", r"0{,}5")
        z3.set_color(ROSE)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        ansatz_ziel = ansatz.copy()
        block2 = self.tafel(kopf2, ansatz_ziel, gitterpunkt, rechnung, abstand=0.45)
        punkt_p = Dot(ort_p, color=BLAU, radius=0.12)

        with self.sprich("Schritt 2: Wir lesen einen weiteren Gitterpunkt ab, zum Beispiel 3, 0, und setzen ihn ein."):
            self.play(auftritt(kopf2), ansatz.animate.move_to(ansatz_ziel), run_time=0.6)
            self.warte_bis(0.4)
            self.play(GrowFromCenter(punkt_p), welle(ort_p, BLAU), auftritt(gitterpunkt), run_time=0.7)
            self.warte_bis(0.8)
            self.play(Write(z1), run_time=1)
        with self.sprich("3 minus 1 ist 2, zum Quadrat 4. Also 4 a gleich 2 und a gleich 0,5."):
            self.warte_bis(0.4)
            self.play(Write(z2), run_time=0.7)
            self.warte_bis(0.75)
            self.play(Write(z3), run_time=0.7)
        self.play(FadeOut(VGroup(kopf2, ansatz, gitterpunkt, rechnung), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Scheitelpunktform")
        spf = formel(r"f(x)=", r"0{,}5", "(x-", "1", ")^2", "-2", groesse=S_GROSS)
        spf[1].set_color(ROSE)
        spf[3].set_color(HERVOR)
        spf[5].set_color(HERVOR)
        block3 = self.tafel(kopf3, spf, abstand=0.6)
        with self.sprich("Schritt 3: Damit steht die Scheitelpunktform. f von x gleich 0,5 mal Klammer x minus 1 zum Quadrat, minus 2."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.25)
            self.play(Write(spf), run_time=1.4)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Faktorisierte Form")
        nullst = formel(r"x_1=-1,\quad x_2=3", farbe=BLAU)
        ff = formel(r"f(x)=", r"0{,}5", "(x", "+1", ")(x", "-3", ")", groesse=S_GROSS)
        ff[1].set_color(ROSE)
        ff[3].set_color(BLAU)
        ff[5].set_color(BLAU)
        block4 = self.tafel(kopf4, nullst, ff, abstand=0.55)
        punkt_n = Dot(ort_n, color=BLAU, radius=0.12)

        with self.sprich("Schritt 4: Für die faktorisierte Form lesen wir die Nullstellen ab: minus 1 und 3."):
            self.play(auftritt(kopf4), run_time=0.5)
            self.warte_bis(0.5)
            self.play(GrowFromCenter(punkt_n), welle(ort_n, BLAU), welle(ort_p, BLAU), Write(nullst), run_time=0.8)
        with self.sprich(
            "Der Öffnungsfaktor ist derselbe, 0,5. In den Klammern steht x minus Nullstelle: "
            "Aus minus 1 wird x plus 1, aus 3 wird x minus 3."
        ):
            self.warte_bis(0.15)
            self.play(Write(ff), run_time=1.6)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Scheitelpunkt oder Nullstellen\nablesen: Ansatz"),
            text("weiteren Gitterpunkt einsetzen,\na bestimmen"),
            text("Gleichung aufstellen"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Scheitelpunkt oder Nullstellen ablesen, das gibt den Ansatz. Einen weiteren Gitterpunkt "
            "einsetzen und a bestimmen. Dann die Gleichung aufstellen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.4, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
