"""Check 01 – Lineare Zusammenhänge erkennen.

Kernidee: Linear heißt, gleiche Schritte in x bewirken immer dieselbe Änderung von y.
Beispiel: Tabellen f und g sowie Tank und Bakterien, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, DOWN, PI, UP, ArcBetweenPoints, Create, DashedLine, Dot, FadeIn, FadeOut, LaggedStart, Line, VGroup, Write

from mcvideo import (
    MCSzene,
    Wertetabelle,
    auftritt,
    aufzaehlung,
    formel,
    lichtpunkt,
    reihe,
    steigungsdreieck,
    text,
    wortlaut,
)
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_KLEIN, TEXT, TEXT_LEISE

F = [(0, 5), (2, 8), (4, 11), (6, 14), (8, 17)]
G = [(0, 1), (1, 4), (2, 7), (4, 10), (8, 13)]


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(0, 9, 1), y=(0, 18, 2), x_zahlen=(2, 4, 6, 8), y_zahlen=(4, 8, 12, 16))
        self.add(self.buehne(), achsen)
        punkte_f = VGroup(*[Dot(achsen.c2p(x, y), color=TEXT, radius=0.1) for x, y in F])

        self.einstieg(
            "Wie erkennst du einen", "linearen Zusammenhang?",
            bild=[LaggedStart(*[FadeIn(p, scale=0.4) for p in punkte_f], lag_ratio=0.3)],
        )

        # ---------- Idee ----------
        idee = self.tafel(
            text("Linear heißt:", farbe=TEXT_LEISE),
            text("gleiche Schritte in x", groesse=44, gewicht=BOLD, farben={"x": BLAU}),
            text("→ immer dieselbe Änderung von y", farben={"y": ROSE}),
        )
        with self.sprich("Linear heißt: Gleiche Schritte in x bewirken immer dieselbe Änderung von y."):
            self.play(auftritt(idee[0]), run_time=0.4)
            self.play(auftritt(idee[1]), run_time=0.5)
            self.warte_bis(0.55)
            self.play(auftritt(idee[2]), run_time=0.5)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Tabelle f ----------
        tab_f = Wertetabelle([str(x) for x, _ in F], [str(y) for _, y in F], groesse=50)
        self.oben_auf_tafel(tab_f)
        tab_f.shift(0.45 * DOWN)
        boegen_x = VGroup(*[tab_f.bogen(j, "+2", BLAU) for j in range(4)])
        boegen_y = VGroup(*[tab_f.bogen(j, "+3", ROSE, oben=False) for j in range(4)])
        dreiecke = VGroup(*[
            steigungsdreieck(achsen, F[j][0], F[j][1], F[j + 1][0], F[j + 1][1], groesse=28)[:2] for j in range(4)
        ])
        gerade = Line(achsen.c2p(-0.3, 4.55), achsen.c2p(8.8, 18.2), color=HERVOR, stroke_width=4)
        urteil_f = reihe(formel("f", farbe=HERVOR), text("ist linear", gewicht=BOLD))
        self.tafel(urteil_f, unter=VGroup(tab_f, boegen_y))

        with self.sprich("In der Wertetabelle von f wachsen die x-Werte immer um 2,"):
            self.play(*tab_f.aufbau(), run_time=1.2)
            self.warte_bis(0.6)
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_x], lag_ratio=0.2), run_time=0.8)
        with self.sprich("die Funktionswerte immer um 3."):
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_y], lag_ratio=0.2), run_time=0.8)
            self.warte_bis(0.45)
            self.play(LaggedStart(*[FadeIn(d) for d in dreiecke], lag_ratio=0.2), run_time=1)
        with self.sprich("Die Punkte liegen auf einer Geraden: f ist linear."):
            self.play(Create(gerade), lichtpunkt(gerade.copy()), run_time=1.2)
            self.play(auftritt(urteil_f), run_time=0.5)
        self.play(
            FadeOut(VGroup(tab_f, boegen_x, boegen_y, urteil_f), shift=0.25 * UP),
            FadeOut(VGroup(gerade, dreiecke, punkte_f)),
            run_time=0.5,
        )

        # ---------- Tabelle g ----------
        punkte_g = VGroup(*[Dot(achsen.c2p(x, y), color=TEXT, radius=0.1) for x, y in G])
        tab_g = Wertetabelle([str(x) for x, _ in G], [str(y) for _, y in G], name="g(x)", groesse=50)
        self.oben_auf_tafel(tab_g)
        tab_g.shift(0.45 * DOWN)
        schritte = ("+1", "+1", "+2", "+4")
        boegen_gx = VGroup(*[tab_g.bogen(j, s, BLAU) for j, s in enumerate(schritte)])
        boegen_gy = VGroup(*[tab_g.bogen(j, "+3", ROSE, oben=False) for j in range(4)])
        raten = reihe(
            text("je Einheit:", groesse=S_KLEIN, farbe=TEXT_LEISE),
            formel(r"3;\ 3;\ ", r"1{,}5;\ 0{,}75", groesse=40),
        )
        raten[1][1].set_color(HERVOR)
        urteil_g = reihe(formel("g", farbe=HERVOR), text("ist nicht linear", gewicht=BOLD))
        rest_g = self.tafel(raten, urteil_g, unter=VGroup(tab_g, boegen_gy), abstand=0.45)
        verlaengerung = DashedLine(achsen.c2p(0, 1), achsen.c2p(4.3, 13.9), color=TEXT_LEISE, stroke_width=3)

        with self.sprich(
            "Bei g wachsen die Funktionswerte auch immer um 3, aber die Schritte in x sind verschieden groß."
        ):
            self.play(*tab_g.aufbau(), LaggedStart(*[FadeIn(p, scale=0.4) for p in punkte_g], lag_ratio=0.2),
                      run_time=1.2)
            self.warte_bis(0.25)
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_gy], lag_ratio=0.2), run_time=0.8)
            self.warte_bis(0.65)
            self.play(LaggedStart(*[FadeIn(b) for b in boegen_gx], lag_ratio=0.2), run_time=0.8)
        with self.sprich(
            "Also teilen wir durch die Schrittweite: 3, 3, dann 1,5 und 0,75."
        ):
            self.warte_bis(0.45)
            self.play(Write(raten), run_time=1.4)
        with self.sprich("Keine Gerade: g ist nicht linear."):
            self.play(FadeIn(verlaengerung), run_time=0.8)
            self.play(auftritt(urteil_g), run_time=0.5)
        self.play(
            FadeOut(VGroup(tab_g, boegen_gx, boegen_gy, rest_g), shift=0.25 * UP),
            FadeOut(VGroup(achsen, punkte_g, verlaengerung)),
            run_time=0.5,
        )

        # ---------- Sachsituationen ----------
        tank = self._kette(("600", "588", "576", "564"), (r"-12", r"-12", r"-12"), BLAU)
        bakterien = self._kette(("100", "200", "400", "800"), (r"+100", r"+200", r"+400"), ROSE)
        bild = self.auf_buehne(VGroup(tank, bakterien).arrange(DOWN, buff=1.4))
        satz_tank = wortlaut("600 Liter im Tank,", "täglich werden 12 Liter verbraucht", signal=("täglich", "12"))
        satz_bak = wortlaut("Bakterien verdoppeln sich", "jede Stunde", signal=("verdoppeln",))
        urteil_tank = text("linear", gewicht=BOLD, farbe=BLAU)
        urteil_bak = text("nicht linear", gewicht=BOLD, farbe=ROSE)
        block = self.tafel(satz_tank, urteil_tank, satz_bak, urteil_bak, abstand=0.35)

        with self.sprich(
            "Im Sachtext suchst du eine feste Änderung je Einheit. Im Tank sind es jeden Tag 12 Liter weniger: linear."
        ):
            self.play(auftritt(satz_tank), run_time=0.5)
            self.warte_bis(0.45)
            self.play(LaggedStart(*[FadeIn(teil) for teil in tank], lag_ratio=0.15), run_time=1.4)
            self.warte_bis(0.88)
            self.play(auftritt(urteil_tank), run_time=0.4)
        with self.sprich(
            "Beim Verdoppeln werden aus 100 Bakterien 200, 400, 800. Der Zuwachs wächst: nicht linear."
        ):
            self.play(auftritt(satz_bak), run_time=0.5)
            self.warte_bis(0.3)
            self.play(LaggedStart(*[FadeIn(teil) for teil in bakterien], lag_ratio=0.15), run_time=1.4)
            self.warte_bis(0.85)
            self.play(auftritt(urteil_bak), run_time=0.4)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = aufzaehlung(
            (text("linear", gewicht=BOLD), text("Änderung je Einheit\nimmer gleich")),
            (text("nicht linear", gewicht=BOLD), text("Prozente, Verdoppeln,\nQuadrieren, Aufteilen")),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Ist die Änderung je Einheit immer gleich, ist der Zusammenhang linear. "
            "Prozente, Verdoppeln, Quadrieren oder Aufteilen sind es nicht."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.55)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)

    def _kette(self, werte: tuple[str, ...], aenderungen: tuple[str, ...], farbe: str) -> VGroup:
        """Werte nebeneinander, dazwischen Bögen mit der Änderung: Zahlen zuerst, dann Bogen um Bogen."""
        zahlen = VGroup(*[formel(w, groesse=54) for w in werte]).arrange(buff=1.0)
        teile = [zahlen[0]]
        for j, tex in enumerate(aenderungen):
            a, b = zahlen[j].get_top() + 0.15 * UP, zahlen[j + 1].get_top() + 0.15 * UP
            bogen = ArcBetweenPoints(a, b, angle=-PI / 2, color=farbe, stroke_width=3)
            bogen.add_tip(tip_length=0.16, tip_width=0.16)
            schrift = formel(tex, groesse=36, farbe=farbe).next_to(bogen, UP, buff=0.08)
            teile += [VGroup(bogen, schrift), zahlen[j + 1]]
        return VGroup(*teile)
