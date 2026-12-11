"""Check 05 – bei gegebenem Erwartungswert zwei fehlende Wahrscheinlichkeiten bestimmen.

Kernidee: Zwei Unbekannte brauchen zwei Gleichungen: Summe der Wahrscheinlichkeiten = 1 und E(X) = Vorgabe;
das lineare Gleichungssystem wird mit dem Einsetzungsverfahren gelöst.
Beispiel: Musterbeispiel des Checks (Hotelbewertung 1 bis 5 Sterne, E(X) = 3,9, x = 0,1, y = 0,3), gleiche Zahlen.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, Verteilungstabelle, auftritt, formel, kurzfassung, reihe, schritt, text, untereinander
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE

G = 46


def notiz(inhalt: str):
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


def gefaerbt(*teile: str, groesse: float = G):
    """Formel, in der die Teile "x" und "y" ihre Farbe bekommen."""
    zeile = formel(*teile, groesse=groesse)
    for teil in zeile:
        if teil.get_tex_string() == "x":
            teil.set_color(ROSE)
        elif teil.get_tex_string() == "y":
            teil.set_color(BLAU)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=2.6)
        tab = Verteilungstabelle(
            ["1", "2", "3", "4", "5"], ["0{,}05", "x", "0{,}15", "y", "0{,}4"], groesse=46,
        )
        self.auf_buehne(tab)
        self.add(karte)
        kopf = self.kopf("E(X)=3{,}9")

        self.einstieg(
            "Wie bestimmst du zwei", "fehlende Wahrscheinlichkeiten?",
            bild=tab.aufbau(),
            kopf=kopf,
        )

        # ---------- Situation ----------
        x_def = reihe(formel("X", groesse=G), text("= Anzahl der Sterne einer Bewertung", groesse=32))
        idee = text("2 Unbekannte  →  2 Gleichungen", groesse=36, gewicht=BOLD)
        block0 = self.tafel(x_def, idee, abstand=0.7)
        with self.sprich(
            "Ein Hotel wird mit 1 bis 5 Sternen bewertet, im Mittel mit 3,9 Sternen. X ist die Anzahl der Sterne. "
            "Es fehlen zwei Wahrscheinlichkeiten, x und y. Zwei Unbekannte, also brauchen wir zwei Gleichungen."
        ):
            self.play(auftritt(x_def), run_time=0.5)
            self.warte_bis(0.15)
            self.play(kopf.animate(rate_func=lambda a: 1 - abs(2 * a - 1)).scale(1.15), run_time=0.7)
            self.warte_bis(0.5)
            self.play(tab.faerbe({(1, 1): ROSE, (1, 3): BLAU}), run_time=0.4)
            self.play(tab.betone(1, 3), run_time=0.7)
            self.warte_bis(0.75)
            self.play(auftritt(idee), run_time=0.5)
        self.wait(0.3)

        # ---------- 1. und 2. Gleichung ----------
        s1 = schritt(1, "Summe = 1")
        a1 = gefaerbt("0{,}05+", "x", "+0{,}15+", "y", "+0{,}4", "=", "1")
        b1 = gefaerbt(r"\mathrm{I}\quad", "x", "+", "y", "=", "0{,}4")
        s2 = schritt(2, "Erwartungswert")
        a2 = gefaerbt(r"1\cdot 0{,}05+2", "x", r"+3\cdot 0{,}15+4", "y", r"+5\cdot 0{,}4", "=", "3{,}9", groesse=42)
        b2 = gefaerbt(r"\mathrm{II}\quad 2", "x", "+4", "y", "=", "1{,}4")
        block1 = self.tafel(s1, a1, b1, s2, a2, b2, abstand=0.42)
        VGroup(s2, a2, b2).shift(0.3 * DOWN)
        with self.sprich(
            "Gleichung 1: Alle Wahrscheinlichkeiten ergeben zusammen 1. Ohne die bekannten Werte bleibt: "
            "x plus y gleich 0,4."
        ):
            self.play(FadeOut(block0, shift=0.25 * UP), auftritt(s1), run_time=0.5)
            self.warte_bis(0.2)
            self.play(TransformFromCopy(VGroup(*[tab.zelle(1, j) for j in range(5)]), VGroup(*a1[:5])), run_time=1.0)
            self.play(FadeIn(a1[5:]), run_time=0.4)
            self.warte_bis(0.7)
            self.play(FadeIn(b1, shift=0.2 * DOWN), run_time=0.6)
        self.wait(0.2)
        with self.sprich(
            "Gleichung 2: Jeder Wert mal seine Wahrscheinlichkeit ergibt zusammen den Erwartungswert 3,9. "
            "Die bekannten Teile ergeben 2,5, also bleibt: 2x plus 4y gleich 1,4."
        ):
            self.play(auftritt(s2), run_time=0.5)
            self.warte_bis(0.15)
            self.play(Write(VGroup(*a2[:5])), tab.betone(0, 1, 2, 3, 4), run_time=1.2)
            self.play(FadeIn(a2[5]), TransformFromCopy(kopf, a2[6]), run_time=0.6)
            self.warte_bis(0.72)
            self.play(FadeIn(b2, shift=0.2 * DOWN), run_time=0.6)
        self.wait(0.3)

        # ---------- 3. Gleichungssystem lösen ----------
        lgs = VGroup(b1.copy(), b2.copy()).arrange(DOWN, buff=0.25, aligned_edge=LEFT)
        self.oben_auf_tafel(lgs)
        s3 = schritt(3, "Gleichungssystem lösen")
        l1 = gefaerbt("x", "=", "0{,}4-", "y")
        l2 = gefaerbt(r"2(0{,}4-", "y", ")+4", "y", "=", "1{,}4")
        l3 = gefaerbt("0{,}8+2", "y", "=", "1{,}4")
        l4 = gefaerbt("y", "=", "0{,}3")
        l5 = gefaerbt("x", "=", r"0{,}4-0{,}3=", "0{,}1")
        l4[2].set_color(BLAU)
        l5[3].set_color(ROSE)
        rechnung = untereinander(l1, l2, l3, l4, l5, abstand=0.32)
        self.tafel(s3, rechnung, unter=lgs, abstand=0.45)
        with self.sprich(
            "Schritt 3: Wir lösen das Gleichungssystem mit dem Einsetzungsverfahren. Aus Gleichung 1 folgt "
            "x gleich 0,4 minus y. Eingesetzt in Gleichung 2: 0,8 plus 2y gleich 1,4."
        ):
            self.play(
                FadeOut(VGroup(s1, a1, s2, a2), shift=0.25 * UP),
                b1.animate.move_to(lgs[0]), b2.animate.move_to(lgs[1]), run_time=0.7,
            )
            self.play(auftritt(s3), run_time=0.5)
            self.warte_bis(0.35)
            self.play(TransformFromCopy(b1, l1), run_time=0.8)
            self.warte_bis(0.6)
            self.play(TransformFromCopy(b2, l2), run_time=0.8)
            self.warte_bis(0.85)
            self.play(FadeIn(l3, shift=0.2 * UP), run_time=0.5)
        self.wait(0.2)
        with self.sprich("Also ist y gleich 0,3. Und eingesetzt: x gleich 0,1. Beide Werte kommen in die Tabelle."):
            self.play(FadeIn(l4, shift=0.2 * UP), run_time=0.5)
            self.warte_bis(0.3)
            self.play(FadeIn(l5, shift=0.2 * UP), run_time=0.6)
            self.warte_bis(0.6)
            self.play(
                tab.setze(1, 3, "0{,}3", BLAU, quelle=l4[2]), tab.setze(1, 1, "0{,}1", ROSE, quelle=l5[3]), run_time=0.9,
            )
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie: str) -> VGroup:
            return VGroup(
                text(was, groesse=34, gewicht=BOLD), text(wie, groesse=26, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.1, aligned_edge=LEFT)

        schritte_k = kurzfassung(
            punkt("Summe = 1", "erste Gleichung"),
            punkt("Erwartungswert", "zweite Gleichung: E(X) = Vorgabe"),
            punkt("Gleichungssystem lösen", "Einsetzungs- oder Gleichsetzungsverfahren"),
        )
        self.tafel(schritte_k)
        self.play(FadeOut(VGroup(b1, b2, s3, rechnung), shift=0.25 * UP), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Zwei Unbekannte, zwei Gleichungen: die Summe 1 und der Erwartungswert. "
            "Dann das Gleichungssystem lösen."
        ):
            for i, anteil in enumerate((0.0, 0.4, 0.7)):
                self.warte_bis(anteil)
                self.play(auftritt(schritte_k[i]), run_time=0.5)
        self.wait(1.5)
