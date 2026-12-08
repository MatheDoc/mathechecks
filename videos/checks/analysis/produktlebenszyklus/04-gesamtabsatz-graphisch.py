"""Check 04 – Gesamtabsatz als Fläche zwischen Graph und t-Achse deuten und abschätzen.

Kernidee: Monatsbalken (Höhe mal Breite) sind nur eine Näherung; mit immer schmaleren Streifen bleibt genau
die Fläche zwischen Graph und t-Achse, der Gesamtabsatz in ME. Geschätzt wird mit Rechtecken (Breite mal Höhe,
auch bei anderer Einteilung der t-Achse); die Höhe des Rechtecks mit gleicher Fläche ist der durchschnittliche Absatz.
Beispiel: a(t) = t^2 * e^(-0,25 t) + 3 aus dem Musterbeispiel des Checks, ohne Abweichung (Zeitraum [6;12],
Aussage „mindestens 60 ME im ersten Halbjahr“ mit zwei Rechtecken der Breite 3). Zusätzlich ein zweiter Graph
mit Wochenachse in 5er-Schritten (wie im Warm-Up): Kästchenwert 5 · 2 = 10 ME, Streifen der Breite 5.
Die Teilaufgaben des Trainings sind abgedeckt (Ausdruck und Bedeutung des Integrals, Kästchenwert, Schätzwert,
Durchschnitt, Aussage prüfen). Die Grenzen 61 < Fläche < 70 fehlen bewusst.
"""
import math

from manim import BOLD, DOWN, UP, Create, DashedLine, FadeIn, FadeOut, Line, Rectangle, ReplacementTransform, Transform, VGroup, Write

from mcvideo import (
    MCSzene,
    auftritt,
    aufzaehlung,
    einpassen,
    formel,
    lichtpunkt,
    reihe,
    schein,
    text,
    welle,
    wortlaut,
)
from mcvideo.theme import BLAU, BREITE, GRAPH, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

T_MAX = 24
Y_MAX = 13
HOEHE_SCHAETZ = 11.2  # Höhe des Rechtecks mit (etwa) gleicher Fläche auf [6;12]

W_MAX = 60  # Wochenachse
W_Y_MAX = 10
W_SCHRITT, W_Y_SCHRITT = 5, 2


def a(t: float) -> float:
    return t**2 * math.exp(-0.25 * t) + 3


def w(t: float) -> float:
    return 0.1 * t**2 * math.exp(-0.1 * t) + 3


# Zwei Rechtecke der Breite 3, Höhe am rechten Rand (gerundet wie im Musterbeispiel)
HOEHEN_3 = [round(a(3), 1), round(a(6), 1)]
assert HOEHEN_3 == [7.3, 11.0]
assert abs(3 * 7.3 + 3 * 11.0 - 54.9) < 1e-9
assert 3 * a(3) + 3 * a(6) < 54.9  # Rundung bleibt eine obere Grenze

# Wochengraph: Durchschnitt auf [0;20] für das Rechteck in der Kurzfassung
W_DURCHSCHNITT = 6.23  # int_0^20 w(t) dt / 20 ≈ 124,66 / 20


def titel(inhalt: str):
    return text(inhalt, groesse=40, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 30):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def mit_einheit(zeile, einheit: str):
    return reihe(zeile, leise(einheit), abstand=0.2, grundlinie=True)


def kopfzeile(beschreibung: str):
    kopf = reihe(formel("a(t)", groesse=36), text(beschreibung, groesse=28), abstand=0.12)
    return einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, T_MAX, 2), y=(0, Y_MAX, 2), x_zahlen=(6, 12, 18, 24), y_zahlen=(4, 8, 12),
            namen=("t", "a(t)"),
        )
        graph = achsen.plot(a, x_range=[0, T_MAX], color=GRAPH, stroke_width=6).set_z_index(2)
        glanz = schein(graph)
        for g in glanz:
            g.set_z_index(2)
        self.add(self.buehne(), achsen)

        kopf = kopfzeile(": monatlicher Absatz in ME/Monat")

        self.einstieg(
            "Wie liest du den Gesamtabsatz", "am Graphen ab?",
            bild=[*[Create(g) for g in glanz], Create(graph), lichtpunkt(graph.copy())],
            kopf=kopf,
        )

        def balken(ax, von: float, breite: float, hoehe: float, farbe: str) -> Rectangle:
            unten_links, oben_rechts = ax.c2p(von, 0), ax.c2p(von + breite, hoehe)
            return Rectangle(
                width=oben_rechts[0] - unten_links[0], height=oben_rechts[1] - unten_links[1],
                stroke_color=farbe, stroke_width=2, fill_color=farbe, fill_opacity=0.35,
            ).move_to((unten_links + oben_rechts) / 2).set_z_index(1)

        # ---------- Fläche = Gesamtabsatz ----------
        balken_1 = VGroup(*[balken(achsen, k, 1, a(k + 0.5), BLAU) for k in range(6, 12)])
        balken_halb = VGroup(*[balken(achsen, 6 + k / 2, 0.5, a(6 + k / 2 + 0.25), BLAU) for k in range(12)])
        flaeche = achsen.get_area(graph, x_range=(6, 12), color=BLAU, opacity=0.4).set_z_index(1)
        integral = formel(r"\int_6^{12} a(t)\,dt", farbe=BLAU)
        deutung = VGroup(
            leise("Gesamtabsatz vom Ende des 6."), leise("bis zum Ende des 12. Monats"),
        ).arrange(DOWN, buff=0.12)
        gesamt = self.tafel(
            titel("Gesamtabsatz = Fläche"),
            leise("Balken: Höhe · Breite, nur eine Näherung"),
            leise("genau: Fläche zwischen Graph und t-Achse"),
            integral,
            deutung,
            abstand=0.4,
        )
        with self.sprich(
            "a von t gibt an, wie viel pro Monat verkauft wird. Ein Balken, Höhe mal Breite, nähert den Absatz "
            "eines Monats an: Mal steht etwas über, mal fehlt etwas. Mit immer schmaleren Streifen bleibt genau "
            "die Fläche zwischen Graph und t-Achse: der Gesamtabsatz, das Integral von 6 bis 12."
        ):
            self.play(auftritt(gesamt[0]), run_time=0.5)
            self.warte_bis(0.12)
            self.play(FadeIn(balken_1, lag_ratio=0.2), auftritt(gesamt[1]), run_time=1.0)
            self.warte_bis(0.38)
            self.play(welle(achsen.c2p(11, a(11.5)), HERVOR), run_time=0.6)
            self.warte_bis(0.5)
            self.play(ReplacementTransform(balken_1, balken_halb), run_time=0.8)
            self.play(ReplacementTransform(balken_halb, flaeche), auftritt(gesamt[2]), run_time=0.9)
            self.warte_bis(0.82)
            self.play(Write(gesamt[3]), auftritt(gesamt[4]), run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(gesamt, shift=0.25 * UP), run_time=0.4)

        # ---------- Schätzen und Durchschnitt ----------
        ecke_links, ecke_rechts = achsen.c2p(6, 0), achsen.c2p(12, HOEHE_SCHAETZ)
        rechteck = Rectangle(
            width=ecke_rechts[0] - ecke_links[0], height=ecke_rechts[1] - ecke_links[1],
            stroke_color=HERVOR, stroke_width=4, fill_color=HERVOR, fill_opacity=0.18,
        ).move_to((ecke_links + ecke_rechts) / 2).set_z_index(3)
        hoehe_linie = DashedLine(
            achsen.c2p(0, HOEHE_SCHAETZ), achsen.c2p(6, HOEHE_SCHAETZ), color=HERVOR, stroke_width=3, dash_length=0.12,
        ).set_z_index(3)
        schaetzwert = formel(r"6\cdot 11{,}2\approx", "67")
        schaetzwert[1].set_color(BLAU)
        durchschnitt = formel("11{,}2", farbe=HERVOR)
        schaetzen = self.tafel(
            titel("Schätzen"),
            leise("Rechteck mit gleicher Fläche"),
            mit_einheit(schaetzwert, "ME"),
            reihe(leise("Durchschnitt:"), mit_einheit(durchschnitt, "ME/Monat"), abstand=0.3, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Zum Schätzen legen wir ein Rechteck darüber, das gleich viel Fläche hat: Was oben übersteht, "
            "füllt die Lücken. Höhe etwa 11,2, Breite 6: rund 67 ME. "
            "Die Höhe des Rechtecks ist der durchschnittliche monatliche Absatz, etwa 11,2 ME pro Monat."
        ):
            self.play(auftritt(schaetzen[0]), run_time=0.5)
            self.warte_bis(0.1)
            self.play(Create(rechteck), auftritt(schaetzen[1]), run_time=1.0)
            self.warte_bis(0.42)
            self.play(Create(hoehe_linie), run_time=0.6)
            self.warte_bis(0.55)
            self.play(Write(schaetzen[2]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(auftritt(schaetzen[3]), welle(achsen.c2p(0, HOEHE_SCHAETZ), HERVOR), run_time=0.7)
        self.wait(0.4)
        self.play(
            FadeOut(schaetzen, shift=0.25 * UP), FadeOut(rechteck), FadeOut(hoehe_linie), FadeOut(flaeche),
            run_time=0.4,
        )

        # ---------- Aussage prüfen ----------
        flaeche_0_6 = achsen.get_area(graph, x_range=(0, 6), color=BLAU, opacity=0.4).set_z_index(1)
        rechtecke_3 = VGroup(*[balken(achsen, von, 3, h, ROSE) for von, h in zip((0, 3), HOEHEN_3)])
        summe = formel(r"\int_0^6 a(t)\,dt", r"<3\cdot 7{,}3+3\cdot 11{,}0")
        summe[1].set_color(ROSE)
        vergleich = formel(r"=54{,}9<60")
        aussage = self.tafel(
            wortlaut("Im ersten Halbjahr werden", "mindestens 60 ME abgesetzt.", signal=("mindestens",)),
            leise("Rechtecke der Breite 3, Höhe am rechten Rand"),
            summe,
            vergleich,
            text("Die Aussage ist falsch.", gewicht=BOLD),
            abstand=0.4,
        )
        with self.sprich(
            "Stimmt die Aussage: Im ersten Halbjahr mindestens 60 ME? Zwei Rechtecke der Breite 3 ragen über "
            "den Graphen: 3 mal 7,3 plus 3 mal 11 sind 54,9 ME. Die Fläche ist noch kleiner, die Aussage ist falsch."
        ):
            self.play(auftritt(aussage[0]), FadeIn(flaeche_0_6), run_time=0.6)
            self.warte_bis(0.25)
            self.play(FadeIn(rechtecke_3, lag_ratio=0.4), auftritt(aussage[1]), run_time=1.2)
            self.warte_bis(0.45)
            self.play(Write(aussage[2]), run_time=0.9)
            self.play(Write(aussage[3]), run_time=0.6)
            self.warte_bis(0.85)
            self.play(auftritt(aussage[4]), run_time=0.5)
        self.wait(0.4)
        self.play(
            FadeOut(aussage, shift=0.25 * UP), FadeOut(rechtecke_3), FadeOut(flaeche_0_6),
            FadeOut(graph), FadeOut(glanz), FadeOut(achsen),
            run_time=0.5,
        )

        # ---------- Andere Einteilung der t-Achse ----------
        wochen = self.achsen(
            x=(0, W_MAX, W_SCHRITT), y=(0, W_Y_MAX, W_Y_SCHRITT),
            x_zahlen=(10, 20, 30, 40, 50, 60), y_zahlen=(2, 4, 6, 8),
            namen=("t", "a(t)"),
        )
        gitter = VGroup(
            *[Line(wochen.c2p(x, 0), wochen.c2p(x, W_Y_MAX)) for x in range(W_SCHRITT, W_MAX + 1, W_SCHRITT)],
            *[Line(wochen.c2p(0, y), wochen.c2p(W_MAX, y)) for y in range(W_Y_SCHRITT, W_Y_MAX + 1, W_Y_SCHRITT)],
        ).set_stroke(color=TEXT_LEISE, width=1.5, opacity=0.35)
        graph_w = wochen.plot(w, x_range=[0, W_MAX], color=GRAPH, stroke_width=6).set_z_index(2)
        kaestchen = Rectangle(
            width=wochen.c2p(W_SCHRITT, 0)[0] - wochen.c2p(0, 0)[0],
            height=wochen.c2p(0, W_Y_SCHRITT)[1] - wochen.c2p(0, 0)[1],
            stroke_color=HERVOR, stroke_width=4, fill_color=HERVOR, fill_opacity=0.35,
        ).move_to(wochen.c2p(W_SCHRITT / 2, W_Y_SCHRITT / 2)).set_z_index(3)
        streifen = VGroup(*[balken(wochen, k, W_SCHRITT, w(k + W_SCHRITT), BLAU) for k in range(0, 20, W_SCHRITT)])
        kopf_w = kopfzeile(": wöchentlicher Absatz in ME/Woche")

        kaestchen_wert = formel(r"5\cdot 2=", "10")
        kaestchen_wert[1].set_color(HERVOR)
        einteilung = self.tafel(
            titel("Andere Einteilung"),
            leise("1 Kästchen: 5 Wochen · 2 ME/Woche"),
            mit_einheit(kaestchen_wert, "ME"),
            reihe(text("Breite · Höhe", groesse=32), leise("statt"), formel(r"a(5)+a(10)+\dots"), abstand=0.25, grundlinie=True),
            abstand=0.45,
        )
        with self.sprich(
            "Oft ist die t-Achse anders eingeteilt, hier in Schritten von 5 Wochen. Ein Kästchen steht dann für "
            "5 mal 2, also 10 ME. Und jeder Streifen ist 5 Wochen breit: Es zählt immer Breite mal Höhe, "
            "nicht die Summe der Funktionswerte."
        ):
            self.play(FadeIn(wochen), FadeIn(gitter), Transform(kopf, kopf_w), auftritt(einteilung[0]), run_time=0.7)
            self.play(Create(graph_w), run_time=0.9)
            self.warte_bis(0.3)
            self.play(FadeIn(kaestchen), auftritt(einteilung[1]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(Write(einteilung[2]), welle(kaestchen.get_center(), HERVOR), run_time=0.7)
            self.warte_bis(0.62)
            self.play(FadeOut(kaestchen), FadeIn(streifen, lag_ratio=0.25), run_time=1.0)
            self.warte_bis(0.8)
            self.play(auftritt(einteilung[3]), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(einteilung, shift=0.25 * UP), FadeOut(streifen), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=30, farbe=TEXT_LEISE)

        punkte = aufzaehlung(
            (
                stichwort("Gesamtabsatz"),
                VGroup(
                    text("Fläche zwischen", groesse=32, farbe=BLAU),
                    text("Graph und t-Achse", groesse=32, farbe=BLAU),
                    formel(r"\int_{t_1}^{t_2} a(t)\,dt", groesse=40, farbe=BLAU),
                ).arrange(DOWN, buff=0.15, aligned_edge=[-1, 0, 0]),
            ),
            (stichwort("schätzen"), text("Rechtecke: Breite · Höhe", groesse=32)),
            (
                stichwort("Durchschnitt"),
                VGroup(
                    text("Höhe des Rechtecks", groesse=32, farbe=HERVOR),
                    text("mit gleicher Fläche", groesse=32, farbe=HERVOR),
                ).arrange(DOWN, buff=0.12, aligned_edge=[-1, 0, 0]),
            ),
        )
        self.tafel(punkte)
        flaeche_ende = wochen.get_area(graph_w, x_range=(0, 20), color=BLAU, opacity=0.4).set_z_index(1)
        links, rechts = wochen.c2p(0, 0), wochen.c2p(20, W_DURCHSCHNITT)
        rechteck_ende = Rectangle(
            width=rechts[0] - links[0], height=rechts[1] - links[1],
            stroke_color=HERVOR, stroke_width=4, fill_color=HERVOR, fill_opacity=0.18,
        ).move_to((links + rechts) / 2).set_z_index(3)
        with self.sprich(
            "Kurz gesagt: Der Gesamtabsatz ist die Fläche zwischen Graph und t-Achse, geschrieben als Integral. "
            "Geschätzt wird mit Rechtecken, Breite mal Höhe. "
            "Der Durchschnitt ist die Höhe des Rechtecks mit gleicher Fläche."
        ):
            self.warte_bis(0.03)
            self.play(auftritt(punkte[0]), FadeIn(flaeche_ende), run_time=0.6)
            self.warte_bis(0.45)
            self.play(auftritt(punkte[1]), run_time=0.5)
            self.warte_bis(0.68)
            self.play(auftritt(punkte[2]), Create(rechteck_ende), run_time=0.8)
        self.wait(1.5)
