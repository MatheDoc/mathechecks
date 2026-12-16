"""Check 08 – Einfache Monotonie.

Kernidee: Das Vorzeichen von f' entscheidet, ob der Graph steigt oder fällt; wechseln kann es nur an den
Nullstellen von f'.
Beispiel: f(x) = x^3 - 3x + 1, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, RIGHT, SEMIBOLD, UP, Create, FadeIn, FadeOut, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, legende, reihe, schritt, text, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_KLEIN, TEXT_LEISE


def f(x: float) -> float:
    return x**3 - 3 * x + 1


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2.5, 2.5, 1), y=(-2, 4, 1), x_zahlen=(-1, 1), y_zahlen=(-2, -1, 3, 4))
        graph = achsen.plot(f, x_range=[-2.1, 2.1], color=GRAPH, stroke_width=6)
        # Abschnitte des Graphen: wachsend BLAU, fallend ROSE
        teile = [
            achsen.plot(f, x_range=[-2.1, -1], color=BLAU, stroke_width=7),
            achsen.plot(f, x_range=[-1, 1], color=ROSE, stroke_width=7),
            achsen.plot(f, x_range=[1, 2.1], color=BLAU, stroke_width=7),
        ]
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie bestimmst du", "Monotonieintervalle?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^3-3x+1"),
        )

        # ---------- Idee ----------
        idee = self.tafel(
            legende(
                (formel("f'(x)>0", farbe=BLAU), text("Graph steigt")),
                (formel("f'(x)<0", farbe=ROSE), text("Graph fällt")),
                abstand=0.6,
            ),
            text("Wechsel nur bei f′(x) = 0", farbe=TEXT_LEISE),
            abstand=0.7,
        )
        with self.sprich(
            "Die Idee: Ist die erste Ableitung positiv, steigt der Graph. Ist sie negativ, fällt er. "
            "Wechseln kann das nur an den Nullstellen von f Strich."
        ):
            self.warte_bis(0.1)
            self.play(FadeIn(idee[0][0]), Create(teile[0]), Create(teile[2]), run_time=1)
            self.warte_bis(0.4)
            self.play(FadeIn(idee[0][1]), Create(teile[1]), run_time=1)
            self.warte_bis(0.65)
            self.play(auftritt(idee[1]), run_time=0.5)
        self.play(FadeOut(idee, shift=0.25 * UP), *[FadeOut(teil) for teil in teile], run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Nullstellen von f′")
        ableitung = formel(r"f'(x)=3x^2-3")
        gleichung = formel(r"3x^2-3=0")
        nullstellen = reihe(formel("x=-1", farbe=HERVOR), text("oder"), formel("x=1", farbe=HERVOR))
        hinweis = text("3 Intervalle", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block1 = self.tafel(kopf1, ableitung, gleichung, nullstellen, hinweis)
        marken = [self.senkrechte(achsen, x) for x in (-1, 1)]
        with self.sprich("Schritt 1: f Strich gleich 0 setzen. Das liefert minus 1 und 1."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(Write(ableitung), run_time=1)
            self.play(Write(gleichung), run_time=0.9)
            self.warte_bis(0.65)
            self.play(Write(nullstellen), run_time=1)
        with self.sprich("Diese Stellen zerlegen die Zahlengerade in 3 Intervalle."):
            self.play(*[Create(marke) for marke in marken], run_time=0.8)
            self.warte_bis(0.6)
            self.play(auftritt(hinweis), run_time=0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Vorzeichen prüfen")
        proben = [
            reihe(formel(r"f'(-2)=9", r">0"), formel(r"\Rightarrow"), text("wachsend", farbe=BLAU, gewicht=SEMIBOLD)),
            reihe(formel(r"f'(0)=-3", r"<0"), formel(r"\Rightarrow"), text("fallend", farbe=ROSE, gewicht=SEMIBOLD)),
            reihe(formel(r"f'(2)=9", r">0"), formel(r"\Rightarrow"), text("wachsend", farbe=BLAU, gewicht=SEMIBOLD)),
        ]
        block2 = self.tafel(kopf2, *proben, abstand=0.5)
        with self.sprich("Schritt 2: Aus jedem Intervall setzen wir einen Wert in f Strich ein."):
            self.play(auftritt(kopf2), run_time=0.5)
        for probe, teil, satz in zip(
            proben, teile, ("Bei minus 2 positiv,", "bei 0 negativ,", "bei 2 wieder positiv."),
        ):
            with self.sprich(satz):
                self.play(Write(probe[0]), run_time=0.9)
                self.play(FadeIn(probe[1:], shift=0.2 * RIGHT), Create(teil), run_time=0.7)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Intervalle angeben")
        wachsend = reihe(
            text("wachsend:", farbe=BLAU, gewicht=SEMIBOLD), formel(r"(-\infty;-1]"), text("und"), formel(r"[1;\infty)"),
        )
        fallend = reihe(text("fallend:", farbe=ROSE, gewicht=SEMIBOLD), formel("[-1;1]"))
        block3 = self.tafel(kopf3, wachsend, fallend, abstand=0.6)
        with self.sprich(
            "Schritt 3: f ist streng monoton wachsend bis minus 1 und ab 1, dazwischen streng monoton fallend. "
            "Die Grenzen gehören jeweils dazu."
        ):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.12)
            self.play(FadeIn(wachsend), run_time=0.6)
            self.warte_bis(0.5)
            self.play(FadeIn(fallend), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel("f'(x)=0"), text("lösen")),
            reihe(text("Vorzeichen von"), formel("f'"), text("je Intervall")),
            reihe(formel("f'>0", farbe=BLAU), text("wachsend,"), formel("f'<0", farbe=ROSE), text("fallend")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Nullstellen von f Strich bestimmen, in jedem Intervall das Vorzeichen prüfen, "
            "Intervalle angeben."
        ):
            for zeile, beginn in zip(liste, (0.12, 0.42, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
