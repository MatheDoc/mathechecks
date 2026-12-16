"""Check 05 – Aus f' folgern.

Kernidee: Das Bild zeigt f', jeder y-Wert ist eine Steigung von f. Nullstellen mit Vorzeichenwechsel sind
Extremstellen von f, Extremstellen von f' sind Wendestellen von f.
Beispiel: f'(x) = -x^2 + 2x + 3, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, SEMIBOLD, UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_SCHRITT, TEXT_LEISE, TUERKIS


def f1(x: float) -> float:
    return -x**2 + 2 * x + 3


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3, 5, 1), y=(-3.5, 5, 1), x_zahlen=(1, 2), y_zahlen=(-2, 4))
        graph = achsen.plot(f1, x_range=[-1.6, 3.6], color=GRAPH, stroke_width=6)
        name = formel("f'", groesse=44).next_to(achsen.c2p(2.4, f1(2.4)), UP + RIGHT, buff=0.1)
        ort_t, ort_h, ort_w = achsen.c2p(-1, 0), achsen.c2p(3, 0), achsen.c2p(1, 4)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Was verrät der Graph", "von f′ über f?",
            bild=[*zeichnen(graph), FadeIn(name)],
            sprechtext="Was verrät der Graph von f Strich über f?",
        )

        # ---------- Idee ----------
        oben = achsen.get_area(graph, x_range=(-1, 3), color=GRAPH, opacity=0.14)
        links = achsen.get_area(graph, x_range=(-1.6, -1), color=GRAPH, opacity=0.14)
        rechts = achsen.get_area(graph, x_range=(3, 3.6), color=GRAPH, opacity=0.14)
        plus = formel("+", groesse=60).move_to(achsen.c2p(1, 1.6))
        minus_l = formel("-", groesse=54).move_to(achsen.c2p(-1.95, -1.7))
        minus_r = formel("-", groesse=54).move_to(achsen.c2p(3.95, -1.7))
        idee = self.tafel(
            VGroup(
                text("Jeder y-Wert ist", groesse=40, gewicht=SEMIBOLD),
                reihe(
                    text("eine Steigung von", groesse=40, gewicht=SEMIBOLD), formel("f", groesse=52),
                    grundlinie=True, abstand=0.18,
                ),
            ).arrange(DOWN, buff=0.25),
            aufzaehlung(
                (text("über der x-Achse"), reihe(formel("f", groesse=42), text("steigt"), grundlinie=True, abstand=0.18)),
                (text("unter der x-Achse"), reihe(formel("f", groesse=42), text("fällt"), grundlinie=True, abstand=0.18)),
            ),
            abstand=0.7,
        )
        with self.sprich("Das Bild zeigt nicht f, sondern die Ableitung. Jeder y-Wert ist eine Steigung von f."):
            self.play(welle(name.get_center(), HERVOR), run_time=0.8)
            self.warte_bis(0.5)
            self.play(auftritt(idee[0]), run_time=0.5)
        with self.sprich("Über der x-Achse steigt f, darunter fällt f."):
            self.play(FadeIn(oben), FadeIn(plus), FadeIn(idee[1][0], shift=0.3 * RIGHT), run_time=0.6)
            self.warte_bis(0.55)
            self.play(FadeIn(links), FadeIn(rechts), FadeIn(minus_l), FadeIn(minus_r), FadeIn(idee[1][1], shift=0.3 * RIGHT), run_time=0.6)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- Extremstellen ----------
        kopf1 = reihe(
            text("Nullstellen von", groesse=S_SCHRITT, gewicht=SEMIBOLD), formel("f'", groesse=44),
            grundlinie=True, abstand=0.18,
        )
        tief = reihe(formel("x=-1{:}", farbe=BLAU), formel(r"-\to+"), text("Tiefpunkt", farbe=BLAU, gewicht=SEMIBOLD))
        hoch = reihe(formel("x=3{:}", farbe=ROSE), formel(r"+\to-"), text("Hochpunkt", farbe=ROSE, gewicht=SEMIBOLD))
        block1 = self.tafel(kopf1, tief, hoch, abstand=0.6)
        punkt_t, punkt_h = Dot(ort_t, color=BLAU, radius=0.13), Dot(ort_h, color=ROSE, radius=0.13)
        zahl_t = formel("-1", groesse=36, farbe=BLAU).next_to(ort_t, UP + LEFT, buff=0.12)
        zahl_h = formel("3", groesse=36, farbe=ROSE).next_to(ort_h, UP + RIGHT, buff=0.12)
        with self.sprich(
            "Bei minus 1 wechselt f Strich von minus nach plus. f fällt erst und steigt dann: ein Tiefpunkt."
        ):
            self.play(auftritt(kopf1), GrowFromCenter(punkt_t), FadeIn(zahl_t), run_time=0.6)
            self.warte_bis(0.25)
            self.play(FadeIn(tief[:2]), welle(ort_t, BLAU), run_time=0.6)
            self.warte_bis(0.8)
            self.play(FadeIn(tief[2], shift=0.2 * RIGHT), run_time=0.5)
        with self.sprich("Bei 3 ist es umgekehrt, von plus nach minus: ein Hochpunkt."):
            self.play(GrowFromCenter(punkt_h), FadeIn(zahl_h), FadeIn(hoch[:2]), welle(ort_h, ROSE), run_time=0.6)
            self.warte_bis(0.7)
            self.play(FadeIn(hoch[2], shift=0.2 * RIGHT), run_time=0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Wendestelle ----------
        kopf2 = reihe(
            text("Extremstellen von", groesse=S_SCHRITT, gewicht=SEMIBOLD), formel("f'", groesse=44),
            grundlinie=True, abstand=0.18,
        )
        wende = reihe(formel("x=1{:}", farbe=TUERKIS), text("Wendestelle", farbe=TUERKIS, gewicht=SEMIBOLD))
        grund = reihe(text("Steigung von", farbe=TEXT_LEISE), formel("f", groesse=42, farbe=TEXT_LEISE), text("am größten", farbe=TEXT_LEISE), grundlinie=True, abstand=0.18)
        wechsel = text("linksgekrümmt → rechtsgekrümmt")
        block2 = self.tafel(kopf2, wende, grund, wechsel, abstand=0.55)
        punkt_w = Dot(ort_w, color=TUERKIS, radius=0.13)
        lot = self.senkrechte(achsen, 1, TUERKIS)
        with self.sprich("Wendestellen von f sind die Extremstellen von f Strich."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.play(GrowFromCenter(punkt_w), FadeOut(plus), FadeIn(lot), welle(ort_w, TUERKIS), run_time=0.7)
        with self.sprich("Bei 1 hat f Strich einen Hochpunkt: Dort ist die Steigung von f am größten."):
            self.play(FadeIn(wende), run_time=0.5)
            self.warte_bis(0.55)
            self.play(FadeIn(grund), run_time=0.5)
        with self.sprich(
            "f wechselt von linksgekrümmt nach rechtsgekrümmt. Bei einem Tiefpunkt von f Strich wäre es andersherum."
        ):
            self.play(FadeIn(wechsel), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        def strich(vorher: str) -> object:
            return reihe(text(vorher), formel("f'", groesse=42), grundlinie=True, abstand=0.18)

        liste = aufzaehlung(
            (reihe(text("Nullstelle"), formel(r"-\to+", groesse=40)), text("Tiefpunkt", farbe=BLAU, gewicht=BOLD)),
            (reihe(text("Nullstelle"), formel(r"+\to-", groesse=40)), text("Hochpunkt", farbe=ROSE, gewicht=BOLD)),
            (strich("Hochpunkt von"), text("links → rechts", farbe=TUERKIS, gewicht=BOLD)),
            (strich("Tiefpunkt von"), text("rechts → links", farbe=TUERKIS, gewicht=BOLD)),
            abstand=0.5,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Nullstellen von f Strich mit Vorzeichenwechsel sind Extremstellen von f. "
            "Extremstellen von f Strich sind Wendestellen von f."
        ):
            self.warte_bis(0.1)
            self.play(FadeIn(liste[0], shift=0.3 * RIGHT), FadeIn(liste[1], shift=0.3 * RIGHT), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(liste[2], shift=0.3 * RIGHT), FadeIn(liste[3], shift=0.3 * RIGHT), run_time=0.6)
