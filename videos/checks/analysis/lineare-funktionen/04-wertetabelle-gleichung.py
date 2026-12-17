"""Check 04 – Wertetabelle und Gleichung.

Kernidee: Von der Gleichung zur Tabelle setzt du ein; von der Tabelle zur Gleichung ist m die gleichbleibende Änderung
je Schritt und b der Wert bei x = 0.
Beispiel: f(x) = -2x + 3 und die Tabelle von g mit g(x) = 1,5x + 2, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import DOWN, LEFT, UP, FadeIn, FadeOut, LaggedStart, VGroup, Write

from mcvideo import MCSzene, Wertetabelle, auftritt, aufzaehlung, formel, reihe, text, welle
from mcvideo.theme import BLAU, HERVOR, ROSE, S_GROSS, TEXT_LEISE


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.6))
        tab_f = Wertetabelle(["-2", "-1", "0", "1", "2"], [None, "5", None, "1", None], groesse=56)
        self.auf_buehne(tab_f)
        kopf_f = self.kopf(r"f(x)=-2x+3")

        self.einstieg(
            "Wie kommst du von der Gleichung", "zur Wertetabelle und zurück?",
            bild=tab_f.aufbau(),
            kopf=kopf_f,
        )

        # ---------- Gleichung → Tabelle ----------
        titel_a = text("Gleichung → Tabelle: einsetzen", farbe=TEXT_LEISE)
        zeilen = [
            formel(r"f(-2)=-2\cdot(-2)+3=", "7"),
            formel(r"f(0)=-2\cdot 0+3=", "3"),
            formel(r"f(2)=-2\cdot 2+3=", "-1"),
        ]
        for zeile in zeilen:
            zeile[1].set_color(HERVOR)
        block_a = self.tafel(titel_a, *zeilen, abstand=0.45)

        with self.sprich(
            "Von der Gleichung zur Tabelle: Wir setzen die x-Werte ein. "
            "f von minus 2 ist minus 2 mal minus 2 plus 3, also 7."
        ):
            self.play(auftritt(titel_a), run_time=0.5)
            self.warte_bis(0.4)
            self.play(Write(zeilen[0]), run_time=1.4)
            self.play(tab_f.setze(1, 0, "7", HERVOR, quelle=zeilen[0][1]), run_time=0.7)
        with self.sprich("Genauso f von 0 gleich 3 und f von 2 gleich minus 1."):
            self.play(Write(zeilen[1]), run_time=1)
            self.play(tab_f.setze(1, 2, "3", HERVOR, quelle=zeilen[1][1]), run_time=0.6)
            self.play(Write(zeilen[2]), run_time=1)
            self.play(tab_f.setze(1, 4, "-1", HERVOR, quelle=zeilen[2][1]), run_time=0.6)
        boegen = VGroup(*[tab_f.bogen(j, "-2", ROSE, oben=False) for j in range(4)])
        kontrolle = reihe(text("je Schritt:"), formel("-2", farbe=ROSE), text("= Steigung"))
        with self.sprich("Zur Kontrolle: Von Spalte zu Spalte ändern sich die Werte immer um minus 2, die Steigung."):
            self.play(FadeOut(block_a, shift=0.25 * UP), run_time=0.4)
            self.play(LaggedStart(*[FadeIn(b) for b in boegen], lag_ratio=0.2), run_time=1)
            self.tafel(kontrolle)
            self.warte_bis(0.6)
            self.play(auftritt(kontrolle), run_time=0.5)
        self.play(FadeOut(VGroup(tab_f, boegen, kontrolle)), FadeOut(kopf_f), run_time=0.5)

        # ---------- Tabelle → Gleichung ----------
        tab_g = Wertetabelle(["1", "2", "3", "4", "5"], [r"3{,}5", "5", None, "8", None], name="g(x)", groesse=56)
        self.auf_buehne(tab_g)
        schritt_x = tab_g.bogen(0, "+1", BLAU)
        schritt_y = tab_g.bogen(0, r"+1{,}5", ROSE, oben=False)
        titel_b = text("Tabelle → Gleichung", farbe=TEXT_LEISE)
        steigung = formel(r"m=1{,}5", groesse=S_GROSS, farbe=ROSE)
        block_b = self.tafel(titel_b, steigung, abstand=0.5)

        with self.sprich(
            "Jetzt umgekehrt: Die Tabelle gehört zu einer linearen Funktion g. "
            "Von x gleich 1 zu 2 wächst g um 1,5. Bei Schrittweite 1 ist das die Steigung."
        ):
            self.play(*tab_g.aufbau(), auftritt(titel_b), run_time=1.2)
            self.warte_bis(0.45)
            self.play(FadeIn(schritt_x), FadeIn(schritt_y), run_time=0.8)
            self.warte_bis(0.8)
            self.play(Write(steigung), run_time=0.7)

        luecken = formel(r"g(3)=5+1{,}5=", r"6{,}5")
        luecken[1].set_color(HERVOR)
        luecke5 = formel(r"g(5)=8+1{,}5=", r"9{,}5")
        luecke5[1].set_color(HERVOR)
        block_l = self.tafel(luecken, luecke5, abstand=0.45)
        weitere = VGroup(tab_g.bogen(1, r"+1{,}5", ROSE, oben=False), tab_g.bogen(3, r"+1{,}5", ROSE, oben=False))
        with self.sprich("Damit füllen wir die Lücken: 5 plus 1,5 ist 6,5, und 8 plus 1,5 ist 9,5."):
            self.play(FadeOut(block_b, shift=0.25 * UP), run_time=0.4)
            self.play(FadeIn(weitere[0]), Write(luecken), run_time=1)
            self.play(tab_g.setze(1, 2, r"6{,}5", HERVOR, quelle=luecken[1]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(weitere[1]), Write(luecke5), run_time=1)
            self.play(tab_g.setze(1, 4, r"9{,}5", HERVOR, quelle=luecke5[1]), run_time=0.6)
        self.play(FadeOut(block_l, shift=0.25 * UP), FadeOut(VGroup(schritt_x, schritt_y, weitere)), run_time=0.4)

        hinweis = text("Spalte x = 0 fehlt: ein Schritt zurück", farbe=TEXT_LEISE)
        rueck = formel(r"b=g(0)=3{,}5-1{,}5=", "2")
        rueck[1].set_color(HERVOR)
        gleichung = formel(r"g(x)=1{,}5x+2", groesse=S_GROSS)
        block_r = self.tafel(hinweis, rueck, gleichung, abstand=0.55)
        with self.sprich(
            "Der y-Achsenabschnitt ist der Wert bei x gleich 0. Die Spalte fehlt, "
            "also gehen wir von x gleich 1 einen Schritt zurück: 3,5 minus 1,5 gleich 2."
        ):
            self.play(auftritt(hinweis), run_time=0.5)
            self.warte_bis(0.5)
            self.play(welle(tab_g.zelle(1, 0).get_center(), HERVOR), Write(rueck), run_time=1.4)
        with self.sprich("Die Gleichung lautet g von x gleich 1,5 x plus 2."):
            self.warte_bis(0.2)
            self.play(Write(gleichung), run_time=1.2)
        self.play(FadeOut(block_r, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Gleichung → Tabelle"), text("x-Werte einsetzen")),
            (text("Tabelle → Gleichung"), VGroup(
                reihe(formel("m"), text("= Änderung je Schritt"), grundlinie=True),
                reihe(formel("b"), text("= Wert bei x = 0"), grundlinie=True),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.2)),
            abstand=0.6,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Von der Gleichung zur Tabelle setzt du ein. Von der Tabelle zur Gleichung ist m die Änderung "
            "je Schritt, geteilt durch die Schrittweite, und b der Wert bei x gleich 0."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.35)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
