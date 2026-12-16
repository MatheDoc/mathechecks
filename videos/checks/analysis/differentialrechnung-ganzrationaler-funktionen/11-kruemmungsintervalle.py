"""Check 11 – Einfache Krümmung.

Kernidee: Das Vorzeichen von f'' gibt die Krümmungsrichtung an: negativ rechtsgekrümmt, positiv linksgekrümmt.
Beispiel: f(x) = x^3 - 3x^2 + 2, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, MoveAlongPath, Write, linear

from mcvideo import MCSzene, auftritt, formel, kurzfassung, legende, reihe, schritt, text, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_KLEIN, TEXT_LEISE


def f(x: float) -> float:
    return x**3 - 3 * x**2 + 2


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1.5, 3.5, 1), y=(-3, 3, 1), x_zahlen=(2, 3), y_zahlen=(-2, -1, 1))
        graph = achsen.plot(f, x_range=[-1.09, 3.09], color=GRAPH, stroke_width=6)
        # rechtsgekrümmt ROSE, linksgekrümmt BLAU
        rechts = achsen.plot(f, x_range=[-1.09, 1], color=ROSE, stroke_width=7)
        links = achsen.plot(f, x_range=[1, 3.09], color=BLAU, stroke_width=7)
        eins = formel("1", groesse=32).move_to(achsen.c2p(0.72, -0.45))
        self.add(self.buehne(), achsen, eins)

        self.einstieg(
            "Wie bestimmst du", "Krümmungsintervalle?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^3-3x^2+2"),
        )

        # ---------- Idee ----------
        fahrer = Dot(color=HERVOR, radius=0.14)
        idee = self.tafel(
            legende(
                (text("Rechtskurve", farbe=ROSE, gewicht=SEMIBOLD), text("rechtsgekrümmt (konkav)")),
                (text("Linkskurve", farbe=BLAU, gewicht=SEMIBOLD), text("linksgekrümmt (konvex)")),
                abstand=0.6,
            ),
            reihe(text("Richtung: Vorzeichen von", farbe=TEXT_LEISE), formel("f''", groesse=42, farbe=TEXT_LEISE), grundlinie=True, abstand=0.18),
            abstand=0.7,
        )
        with self.sprich(
            "Stell dir vor, du fährst den Graphen von links nach rechts entlang. "
            "Lenkst du nach rechts, ist er rechtsgekrümmt, lenkst du nach links, linksgekrümmt."
        ):
            self.warte_bis(0.4)
            self.play(MoveAlongPath(fahrer, rechts, rate_func=linear), Create(rechts, rate_func=linear), FadeIn(idee[0][0]), run_time=2.4)
            self.play(MoveAlongPath(fahrer, links, rate_func=linear), Create(links, rate_func=linear), FadeIn(idee[0][1]), run_time=2.4)
        with self.sprich("Welche Richtung, verrät das Vorzeichen der zweiten Ableitung."):
            self.play(FadeOut(fahrer), auftritt(idee[1]), run_time=0.5)
        self.play(FadeOut(idee, shift=0.25 * UP), FadeOut(rechts), FadeOut(links), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Nullstellen von f″")
        zweite = formel(r"f''(x)=6x-6")
        gleichung = formel(r"6x-6=0")
        nullstelle = formel("x=1", farbe=HERVOR)
        hinweis = text("2 Intervalle", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block1 = self.tafel(kopf1, zweite, gleichung, nullstelle, hinweis)
        marke = self.senkrechte(achsen, 1)
        with self.sprich("Schritt 1: zweite Ableitung gleich 0 setzen."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(Write(zweite), run_time=1)
            self.play(Write(gleichung), run_time=0.8)
        with self.sprich("x gleich 1 teilt die Zahlengerade in 2 Intervalle."):
            self.play(Write(nullstelle), Create(marke), run_time=0.9)
            self.warte_bis(0.6)
            self.play(auftritt(hinweis), run_time=0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Vorzeichen prüfen")
        probe_r = reihe(formel(r"f''(0)=-6<0"), formel(r"\Rightarrow"), text("rechtsgekrümmt", farbe=ROSE, gewicht=SEMIBOLD))
        probe_l = reihe(formel(r"f''(2)=6>0"), formel(r"\Rightarrow"), text("linksgekrümmt", farbe=BLAU, gewicht=SEMIBOLD))
        block2 = self.tafel(kopf2, probe_r, probe_l, abstand=0.55)
        with self.sprich("Schritt 2: je einen Wert einsetzen."):
            self.play(auftritt(kopf2), run_time=0.5)
        with self.sprich("Bei 0 negativ, also rechtsgekrümmt."):
            self.play(Write(probe_r[0]), run_time=1)
            self.play(FadeIn(probe_r[1:], shift=0.2 * RIGHT), Create(rechts), run_time=0.7)
        with self.sprich("Bei 2 positiv, also linksgekrümmt."):
            self.play(Write(probe_l[0]), run_time=1)
            self.play(FadeIn(probe_l[1:], shift=0.2 * RIGHT), Create(links), run_time=0.7)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Intervalle angeben")
        intervall_r = reihe(text("rechtsgekrümmt:", farbe=ROSE, gewicht=SEMIBOLD), formel(r"(-\infty;1]"))
        intervall_l = reihe(text("linksgekrümmt:", farbe=BLAU, gewicht=SEMIBOLD), formel(r"[1;\infty)"))
        block3 = self.tafel(kopf3, intervall_r, intervall_l, abstand=0.6)
        with self.sprich("Schritt 3: rechtsgekrümmt bis 1, linksgekrümmt ab 1."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(FadeIn(intervall_r), run_time=0.5)
            self.warte_bis(0.65)
            self.play(FadeIn(intervall_l), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("f''(x)=0"), text("lösen")),
            reihe(text("Vorzeichen von"), formel("f''"), text("je Intervall")),
            reihe(formel("f''>0", farbe=BLAU), text("links,"), formel("f''<0", farbe=ROSE), text("rechts")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Nullstellen der zweiten Ableitung bestimmen, Vorzeichen prüfen. "
            "Positiv heißt linksgekrümmt, negativ rechtsgekrümmt."
        ):
            for zeile, beginn in zip(liste, (0.1, 0.4, 0.62)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
