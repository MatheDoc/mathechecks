"""Check 01 – Quadratische Zusammenhänge erkennen.

Kernidee: Im Term entscheidet die höchste Potenz, in der Wertetabelle entscheiden die zweiten Differenzen.
Beispiel: Tabelle f und die Terme aus dem Musterbeispiel (a, c, d); als Sachsituation die Fläche eines Quadrats
statt der Kreisfläche.
"""
from manim import BOLD, DOWN, UP, Create, FadeIn, FadeOut, LaggedStart, Square, VGroup, Write

from mcvideo import MCSzene, Wertetabelle, auftritt, aufzaehlung, formel, reihe, text, untereinander, wortlaut
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE

WERTE = [3, 5, 11, 21, 35]


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.9))
        tab = Wertetabelle([str(x) for x in range(5)], [str(y) for y in WERTE], groesse=54)
        self.auf_buehne(tab)
        tab.shift(0.25 * UP)

        self.einstieg(
            "Wie erkennst du einen", "quadratischen Zusammenhang?",
            bild=tab.aufbau(),
        )

        # ---------- Wertetabelle ----------
        erste = [WERTE[j + 1] - WERTE[j] for j in range(4)]
        boegen_x = VGroup(*[tab.bogen(j, "+1", BLAU) for j in range(4)])
        boegen_y = VGroup(*[tab.bogen(j, f"+{d}", ROSE, oben=False) for j, d in enumerate(erste)])
        titel = text("Wertetabelle", farbe=TEXT_LEISE)
        z_erste = reihe(text("erste Differenzen:"), formel(r"2;\ 6;\ 10;\ 14", farbe=ROSE))
        z_zweite = reihe(text("zweite Differenzen:"), formel(r"4;\ 4;\ 4", farbe=HERVOR))
        urteil = text("quadratisch", groesse=44, gewicht=BOLD)
        block = self.tafel(titel, z_erste, z_zweite, urteil, abstand=0.5)

        with self.sprich("In der Wertetabelle wachsen die x-Werte in gleichen Schritten."):
            self.play(auftritt(titel), run_time=0.5)
            self.warte_bis(0.35)
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_x], lag_ratio=0.2), run_time=0.8)
        with self.sprich("Die ersten Differenzen sind 2, 6, 10 und 14, also nicht konstant."):
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_y], lag_ratio=0.25), run_time=1.6)
            self.play(auftritt(z_erste), run_time=0.5)
        with self.sprich(
            "Jetzt die Differenzen dieser Differenzen: von 2 zu 6, von 6 zu 10, von 10 zu 14. "
            "Die zweiten Differenzen sind immer 4. Das heißt: quadratisch."
        ):
            self.warte_bis(0.55)
            self.play(Write(z_zweite), run_time=1)
            self.warte_bis(0.85)
            self.play(auftritt(urteil), run_time=0.5)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Abgrenzung ----------
        regeln = aufzaehlung(
            (text("erste Differenzen konstant"), text("linear", gewicht=BOLD)),
            (text("zweite Differenzen konstant"), text("quadratisch", gewicht=BOLD)),
            (text("keine von beiden"), text("weder noch", gewicht=BOLD)),
            abstand=0.55,
        )
        self.tafel(regeln)
        with self.sprich(
            "Wären schon die ersten Differenzen konstant, wäre der Zusammenhang linear. "
            "Ist keine von beiden konstant, ist er weder linear noch quadratisch."
        ):
            self.play(FadeIn(regeln[0], shift=0.3 * UP), run_time=0.5)
            self.play(FadeIn(regeln[1], shift=0.3 * UP), run_time=0.5)
            self.warte_bis(0.55)
            self.play(FadeIn(regeln[2], shift=0.3 * UP), run_time=0.5)
        self.play(FadeOut(regeln, shift=0.25 * UP), FadeOut(VGroup(tab, boegen_x, boegen_y)), run_time=0.5)

        # ---------- Funktionsterm ----------
        term_k = self.auf_buehne(formel(r"k(x)=x(6-x)", groesse=S_GROSS))
        titel_t = text("Funktionsterm: erst ausmultiplizieren", farbe=TEXT_LEISE)
        aus_k = formel(r"k(x)=6x-", r"x^2")
        aus_k[1].set_color(HERVOR)
        urteil_k = text("quadratisch", gewicht=BOLD)
        block_k = self.tafel(titel_t, aus_k, urteil_k, abstand=0.5)

        with self.sprich(
            "Beim Funktionsterm multiplizieren wir erst aus. x mal Klammer 6 minus x ergibt 6 x minus x Quadrat. "
            "Die höchste Potenz ist x Quadrat: quadratisch."
        ):
            self.play(Write(term_k), auftritt(titel_t), run_time=1)
            self.warte_bis(0.35)
            self.play(Write(aus_k), run_time=1.2)
            self.warte_bis(0.85)
            self.play(auftritt(urteil_k), run_time=0.5)
        self.play(FadeOut(VGroup(aus_k, urteil_k), shift=0.25 * UP), FadeOut(term_k), run_time=0.4)

        term_h = self.auf_buehne(formel(r"h(x)=(x-4)^2-x^2", groesse=S_GROSS))
        z1 = formel("h(x)", "=", r"x^2", r"-8x+16", r"-x^2")
        z2 = formel("h(x)", "=", r"-8x+16")
        z1[2].set_color(HERVOR)
        z1[4].set_color(HERVOR)
        rechnung = untereinander(z1, z2)
        urteil_h = text("linear", gewicht=BOLD)
        block_h = self.tafel(titel_t.copy(), rechnung, urteil_h, abstand=0.5)
        rechnung.shift((aus_k.get_top()[1] - rechnung.get_top()[1]) * UP)
        urteil_h.next_to(rechnung, DOWN, buff=0.5)

        with self.sprich(
            "Hier steht zwar ein Quadrat, aber nach dem Ausmultiplizieren hebt sich x Quadrat weg. "
            "Übrig bleibt minus 8 x plus 16: linear."
        ):
            self.play(Write(term_h), run_time=1)
            self.warte_bis(0.25)
            self.play(Write(z1), run_time=1.4)
            self.warte_bis(0.6)
            self.play(Write(z2), run_time=0.8)
            self.warte_bis(0.9)
            self.play(auftritt(urteil_h), run_time=0.5)
        self.play(FadeOut(VGroup(titel_t, rechnung, urteil_h), shift=0.25 * UP), FadeOut(term_h), run_time=0.4)

        # ---------- Sachsituation ----------
        quadrat = Square(side_length=2.3, color=GRAPH, stroke_width=5).set_fill(HERVOR, opacity=0.15)
        seite_u = formel("s", groesse=46, farbe=BLAU).next_to(quadrat, DOWN, buff=0.15)
        seite_l = formel("s", groesse=46, farbe=BLAU).next_to(quadrat, direction=[-1, 0, 0], buff=0.2)
        flaeche = formel(r"s\cdot s", groesse=46, farbe=HERVOR).move_to(quadrat)
        bild = VGroup(quadrat, seite_u, seite_l, flaeche)
        self.auf_buehne(bild)
        satz = wortlaut("Flächeninhalt eines Quadrats", "in Abhängigkeit von der Seitenlänge", signal=("Flächeninhalt",))
        gleichung = formel(r"A(s)=", r"s^2", groesse=S_GROSS)
        gleichung[1].set_color(HERVOR)
        urteil_s = text("quadratisch", gewicht=BOLD)
        block_s = self.tafel(satz, gleichung, urteil_s, abstand=0.5)

        with self.sprich(
            "Im Sachtext fragst du: Wird eine Größe mit sich selbst multipliziert? Beim Flächeninhalt eines Quadrats "
            "ist das die Seitenlänge: s mal s, also s Quadrat. Der Zusammenhang ist quadratisch."
        ):
            self.play(auftritt(satz), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Create(quadrat), FadeIn(seite_u), FadeIn(seite_l), run_time=1)
            self.warte_bis(0.6)
            self.play(FadeIn(flaeche), Write(gleichung), run_time=1)
            self.warte_bis(0.88)
            self.play(auftritt(urteil_s), run_time=0.5)
        self.play(FadeOut(block_s, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("Term", gewicht=BOLD), text("ausmultiplizieren,\nhöchste Potenz x²")),
            (text("Tabelle", gewicht=BOLD), text("zweite Differenzen\nkonstant")),
            (text("Sachtext", gewicht=BOLD), text("eine Größe wird\nquadriert")),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Im Term multiplizierst du aus und suchst die höchste Potenz. In der Tabelle prüfst du "
            "die zweiten Differenzen. Und im Sachtext achtest du darauf, ob eine Größe quadriert wird."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.4, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
