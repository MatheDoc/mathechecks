"""Check 12 – Optimierung.

Kernidee: Die Zielgröße als quadratische Funktion einer Variablen schreiben; der Scheitelpunkt liefert den
größten (a < 0) oder kleinsten (a > 0) Wert.
Beispiel: Freibad (4 €, 600 Gäste, je Euro 100 Gäste weniger) aus dem Musterbeispiel, unverändert.
"""
from manim import BOLD, LEFT, UP, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, schritt, text, untereinander, welle, wortlaut, zeichnen
from mcvideo.theme import ACHSE, BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE


def einnahmen(p: float) -> float:
    return -100 * p**2 + 1000 * p


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1.5, 11, 1), y=(0, 3000, 500), x_zahlen=(2, 4, 6, 8, 10),
                             y_zahlen=(), namen=("p", "E(p)"))
        # Tausender mit schmalem Abstand statt mit dem Komma der Achsenbeschriftung
        for wert, tex in ((1000, r"1\,000"), (2000, r"2\,000")):
            achsen.add(formel(tex, groesse=28, farbe=ACHSE).next_to(achsen.c2p(0, wert), LEFT, buff=0.15))
        self.add(self.buehne(), achsen)
        graph = achsen.plot(einnahmen, x_range=[0, 10], color=GRAPH, stroke_width=6)
        ort_s = achsen.c2p(5, 2500)

        self.einstieg(
            "Wie findest du den größten", "oder kleinsten Wert?",
            bild=zeichnen(graph),
        )

        # ---------- Schritt 1 ----------
        satz = wortlaut("Tageskarte 4 €: 600 Gäste.", "Jeder Euro mehr kostet 100 Gäste.",
                        "Bei welchem Preis sind die", "Einnahmen am größten?",
                        signal=("Einnahmen", "größten"), groesse=28)
        kopf1 = schritt(1, "Zielgröße")
        ziel = text("Einnahmen = Preis · Gäste", gewicht=BOLD)
        block1 = self.tafel(satz, kopf1, ziel, abstand=0.5)

        with self.sprich(
            "Ein Freibad verkauft die Tageskarte für 4 Euro und hat damit 600 Gäste am Tag. "
            "Jeder Euro mehr kostet 100 Gäste. Bei welchem Preis sind die Einnahmen am größten?"
        ):
            self.play(auftritt(satz), run_time=0.6)
        with self.sprich(
            "Schritt 1: Wir legen die Zielgröße fest, also das, was möglichst groß werden soll. "
            "Das sind die Einnahmen: Preis mal Gäste."
        ):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(ziel), run_time=0.5)
        self.play(FadeOut(VGroup(satz, kopf1), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Zielfunktion")
        ziel_neu = ziel.copy()
        titel_g = text("Gäste beim Preis p:", farbe=TEXT_LEISE)
        gaeste1 = formel("600-100", r"\cdot(p-4)")
        gaeste2 = formel(r"=1\,000-100p", farbe=BLAU)
        funktion = formel("E(p)", "=", r"p\cdot", r"(1\,000-100p)")
        funktion[3].set_color(BLAU)
        normal = formel("E(p)", "=", r"-100p^2+1\,000p")
        zielfkt = untereinander(funktion, normal, abstand=0.35)
        block2 = self.tafel(kopf2, ziel_neu, titel_g, gaeste1, gaeste2, zielfkt, abstand=0.38)

        with self.sprich(
            "Schritt 2: Wir drücken die Einnahmen durch eine einzige Variable aus, den Preis p. "
            "Dafür brauchen wir die Gästezahl."
        ):
            self.play(auftritt(kopf2), ziel.animate.move_to(ziel_neu), run_time=0.6)
            self.warte_bis(0.7)
            self.play(auftritt(titel_g), run_time=0.5)
        with self.sprich(
            "Beim Preis p ist die Karte p minus 4 Euro teurer als jetzt. Es kommen also 600 minus 100 mal p minus 4 Gäste. "
            "Zusammengefasst: 1000 minus 100 p."
        ):
            self.warte_bis(0.3)
            self.play(Write(gaeste1), run_time=1.4)
            self.warte_bis(0.75)
            self.play(Write(gaeste2), run_time=1)
        with self.sprich(
            "Preis mal Gäste ergibt die Zielfunktion: E von p gleich minus 100 p Quadrat plus 1000 p."
        ):
            self.play(Write(funktion), run_time=1.2)
            self.warte_bis(0.5)
            self.play(Write(normal), run_time=1.2)
        kopf_e = self.kopf(r"E(p)=", "-100", r"p^2", r"+1\,000", "p")
        self.play(FadeOut(VGroup(block2, ziel), shift=0.25 * UP), FadeIn(kopf_e), run_time=0.5)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Scheitelpunkt")
        art = reihe(formel("a=-100<0", farbe=ROSE), text("→ Hochpunkt"))
        d = formel("d", "=", r"-\frac{b}{2a}=-\frac{1\,000}{2\cdot(-100)}", "=", "5")
        e = formel("E(5)", "=", r"-100\cdot 25+5\,000", "=", r"2\,500")
        d[4].set_color(HERVOR)
        e[4].set_color(HERVOR)
        block3 = self.tafel(kopf3, art, d, e, abstand=0.45)
        dot_s = Dot(ort_s, color=HERVOR, radius=0.13)
        lot = self.senkrechte(achsen, 5)

        with self.sprich(
            "Schritt 3: Die Zielfunktion ist quadratisch, und a ist negativ. Die Parabel ist nach unten geöffnet, "
            "ihr Scheitelpunkt ist der höchste Punkt."
        ):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.4)
            self.play(kopf_e[1].animate.set_color(ROSE), auftritt(art), run_time=0.6)
        with self.sprich("Die Scheitelstelle ist minus b durch 2 a: minus 1000 durch minus 200, also 5."):
            self.play(Write(d[:3]), run_time=1.4)
            self.warte_bis(0.8)
            self.play(Write(d[3:]), FadeIn(lot), run_time=0.7)
        with self.sprich("Eingesetzt: E von 5 ist minus 2500 plus 5000, also 2500."):
            self.play(Write(e[:3]), run_time=1.4)
            self.warte_bis(0.8)
            self.play(Write(e[3:]), GrowFromCenter(dot_s), welle(ort_s, HERVOR), run_time=0.8)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Antwort")
        a1 = reihe(text("Preis:"), text("5 €", gewicht=BOLD, farbe=HERVOR))
        a2 = reihe(text("Gäste:"), formel(r"1\,000-100\cdot 5=", "500"))
        a3 = reihe(text("größte Einnahmen:"), text("2 500 €", gewicht=BOLD, farbe=HERVOR))
        block4 = self.tafel(kopf4, a1, a2, a3, abstand=0.5)
        with self.sprich(
            "Schritt 4: die Antwort. Bei einem Preis von 5 Euro kommen 500 Gäste, "
            "und die Einnahmen sind mit 2500 Euro am größten."
        ):
            self.play(auftritt(kopf4), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(a1), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(a2), run_time=0.5)
            self.warte_bis(0.75)
            self.play(auftritt(a3), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kleinster Wert ----------
        faelle = self.tafel(
            reihe(formel("a<0"), text("→ Hochpunkt: größter Wert")),
            reihe(formel("a>0"), text("→ Tiefpunkt: kleinster Wert")),
            abstand=0.5,
        )
        with self.sprich(
            "Ist a dagegen positiv, ist die Parabel nach oben geöffnet. Dann liegt am Scheitelpunkt der kleinste Wert."
        ):
            self.play(auftritt(faelle[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(auftritt(faelle[1]), run_time=0.5)
        self.play(FadeOut(faelle, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Zielgröße festlegen"),
            text("Zielfunktion mit einer\nVariablen aufstellen"),
            text("Scheitelpunkt berechnen"),
            text("Antwort im Sachzusammenhang"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Zielgröße festlegen. Zielfunktion mit einer Variablen aufstellen. Scheitelpunkt berechnen. "
            "Und die Antwort im Sachzusammenhang geben."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.25, 0.55, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
