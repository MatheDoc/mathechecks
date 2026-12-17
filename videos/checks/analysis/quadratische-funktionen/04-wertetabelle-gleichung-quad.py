"""Check 04 – Wertetabelle und Gleichung.

Kernidee: Von der Gleichung zur Tabelle setzt du ein; von der Tabelle zur Gleichung führt die Symmetrie zum
Scheitelpunkt, oder zwei Nullen führen zur faktorisierten Form.
Beispiel: f(x) = 2x² - 3x - 1 und g(x) = -0,5(x - 3)² + 4 aus dem Musterbeispiel, die Tabelle von g auf die Spalten
1 bis 5 gekürzt (sieben Spalten wären zu klein); die Tabelle mit Nullstellen (h(x) = 2(x + 1)(x - 3)) ist ergänzt,
weil das Musterbeispiel diesen Fall nicht zeigt.
"""
from manim import BOLD, UP, FadeIn, FadeOut, VGroup, Write

from mcvideo import MCSzene, Wertetabelle, auftritt, aufzaehlung, formel, reihe, text, untereinander, welle
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT_LEISE


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.6))
        tab_f = Wertetabelle(["-2", "-1", "0", "1", "2"], [None, "4", None, "-2", "1"], groesse=56)
        self.auf_buehne(tab_f)
        kopf_f = self.kopf(r"f(x)=2x^2-3x-1")

        self.einstieg(
            "Wie kommst du von der", "Gleichung zur Wertetabelle?",
            zusatz="(und zurück)",
            bild=tab_f.aufbau(),
            kopf=kopf_f,
        )

        # ---------- Gleichung → Tabelle ----------
        titel_a = text("Gleichung → Tabelle: einsetzen", farbe=TEXT_LEISE)
        z1 = formel("f(-2)", "=", r"2\cdot", "(-2)", r"^2-3\cdot", "(-2)", "-1")
        z2 = formel("f(-2)", "=", "8+6-1")
        z3 = formel("f(-2)", "=", "13")
        z1[3].set_color(BLAU)
        z1[5].set_color(BLAU)
        z3[2].set_color(HERVOR)
        rechnung = untereinander(z1, z2, z3, abstand=0.35)
        null = formel(r"f(0)=", "-1")
        null[1].set_color(HERVOR)
        block_a = self.tafel(titel_a, rechnung, null, abstand=0.5)

        with self.sprich("Von der Gleichung zur Tabelle setzen wir ein. Negative Zahlen kommen dabei in Klammern."):
            self.play(auftritt(titel_a), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(z1), run_time=1.6)
        with self.sprich(
            "Minus 2 zum Quadrat ist plus 4, mal 2 gleich 8. Minus 3 mal minus 2 ist plus 6. "
            "8 plus 6 minus 1 ergibt 13."
        ):
            self.warte_bis(0.5)
            self.play(Write(z2), run_time=0.9)
            self.warte_bis(0.85)
            self.play(Write(z3), run_time=0.6)
            self.play(tab_f.setze(1, 0, "13", HERVOR, quelle=z3[2]), run_time=0.7)
        with self.sprich("Genauso die anderen Spalten, zum Beispiel f von 0 gleich minus 1."):
            self.warte_bis(0.4)
            self.play(Write(null), run_time=0.8)
            self.play(tab_f.setze(1, 2, "-1", HERVOR, quelle=null[1]), run_time=0.6)
        self.play(FadeOut(block_a, shift=0.25 * UP), FadeOut(tab_f), FadeOut(kopf_f), run_time=0.5)

        # ---------- Tabelle → Scheitelpunktform ----------
        werte_g = ["2", r"3{,}5", "4", r"3{,}5", None]
        tab_g = Wertetabelle([str(x) for x in range(1, 6)], werte_g, name="g(x)", groesse=56)
        self.auf_buehne(tab_g)
        titel_b = text("Tabelle → Gleichung: Symmetrie", farbe=TEXT_LEISE)
        scheitel = formel(r"S(3\mid 4)", farbe=HERVOR)
        fehlend = formel(r"g(5)=g(1)=", "2")
        fehlend[1].set_color(ROSE)
        faktor = formel(r"a=g(4)-4=3{,}5-4=", r"-0{,}5")
        faktor[1].set_color(HERVOR)
        gleichung = formel(r"g(x)=-0{,}5(x-3)^2+4", groesse=54)
        self.tafel(titel_b, scheitel, faktor, gleichung, abstand=0.55)
        fehlend.move_to(faktor)

        with self.sprich(
            "Jetzt umgekehrt. In dieser Tabelle kommt der Wert 3,5 doppelt vor, "
            "links und rechts von der Spalte x gleich 3."
        ):
            self.play(*tab_g.aufbau(), auftritt(titel_b), run_time=1.2)
            self.warte_bis(0.4)
            self.play(tab_g.faerbe({(1, 1): BLAU, (1, 3): BLAU}), run_time=0.3)
            self.play(tab_g.betone(1, 3), run_time=0.5)
        with self.sprich("Parabeln sind symmetrisch. In der Mitte liegt also der Scheitelpunkt: 3, 4."):
            self.warte_bis(0.4)
            self.play(tab_g.faerbe({(0, 2): HERVOR, (1, 2): HERVOR}), run_time=0.3)
            self.play(tab_g.betone(2), run_time=0.5)
            self.play(Write(scheitel), run_time=0.8)

        with self.sprich(
            "Die 5 liegt genauso weit vom Scheitel entfernt wie die 1, nämlich 2 Schritte. "
            "Der fehlende Wert ist also derselbe: 2."
        ):
            self.warte_bis(0.3)
            self.play(tab_g.faerbe({(1, 0): ROSE}), welle(tab_g.zelle(1, 0).get_center(), ROSE), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(fehlend), run_time=0.9)
            self.play(tab_g.setze(1, 4, "2", ROSE, quelle=fehlend[1]), run_time=0.7)

        with self.sprich(
            "Fehlt noch a. Einen Schritt neben dem Scheitel ändert sich der Wert genau um a: "
            "3,5 minus 4, also minus 0,5."
        ):
            self.play(FadeOut(fehlend, shift=0.25 * UP), run_time=0.4)
            self.warte_bis(0.35)
            self.play(Write(faktor), run_time=1.4)
        with self.sprich("Damit steht die Scheitelpunktform: minus 0,5 mal Klammer x minus 3 zum Quadrat, plus 4."):
            self.warte_bis(0.2)
            self.play(Write(gleichung), run_time=1.4)
        self.play(FadeOut(VGroup(titel_b, scheitel, faktor, gleichung), shift=0.25 * UP), FadeOut(tab_g), run_time=0.5)

        # ---------- Tabelle → faktorisierte Form ----------
        tab_h = Wertetabelle(["-1", "0", "1", "2", "3"], ["0", "-6", "-8", "-6", "0"], name="h(x)", groesse=56)
        self.auf_buehne(tab_h)
        titel_c = text("Tabelle → Gleichung: Nullstellen", farbe=TEXT_LEISE)
        ansatz = formel(r"h(x)=a(x", "+1", ")(x", "-3", ")")
        ansatz[1].set_color(BLAU)
        ansatz[3].set_color(BLAU)
        y1 = formel(r"a\cdot 1\cdot(-3)", "=", "-6")
        y2 = formel("a", "=", "2")
        y2[2].set_color(HERVOR)
        einsetzen = untereinander(y1, y2, abstand=0.35)
        block_c = self.tafel(titel_c, ansatz, einsetzen, abstand=0.55)

        with self.sprich(
            "Stehen in der Tabelle zwei Nullen, kennst du die Nullstellen: hier minus 1 und 3. "
            "Das ergibt den Ansatz in faktorisierter Form."
        ):
            self.play(*tab_h.aufbau(), auftritt(titel_c), run_time=1.2)
            self.warte_bis(0.3)
            self.play(tab_h.faerbe({(0, 0): BLAU, (1, 0): BLAU, (0, 4): BLAU, (1, 4): BLAU}), run_time=0.3)
            self.play(tab_h.betone(0, 4), run_time=0.5)
            self.warte_bis(0.7)
            self.play(Write(ansatz), run_time=1.2)
        with self.sprich(
            "Für a setzen wir ein weiteres Wertepaar ein, etwa 0 und minus 6: a mal 1 mal minus 3 gleich minus 6, "
            "also a gleich 2."
        ):
            self.warte_bis(0.25)
            self.play(tab_h.faerbe({(0, 1): ROSE, (1, 1): ROSE}), run_time=0.3)
            self.play(tab_h.betone(1), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Write(y1), run_time=1)
            self.warte_bis(0.85)
            self.play(Write(y2), run_time=0.6)
        self.play(FadeOut(block_c, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Tabelle füllen", gewicht=BOLD), text("einsetzen, negative\nZahlen einklammern")),
            (text("gleiche Werte", gewicht=BOLD), text("Scheitel liegt\nin der Mitte")),
            (text("neben dem Scheitel", gewicht=BOLD), text("Änderung = a")),
            (text("zwei Nullen", gewicht=BOLD), text("faktorisierte Form")),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Für die Tabelle setzt du ein, negative Zahlen in Klammern. Gleiche Werte zeigen dir "
            "den Scheitel in der Mitte. Ein Schritt daneben liefert a. Und zwei Nullen führen zur faktorisierten Form."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.35, 0.6, 0.78)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
