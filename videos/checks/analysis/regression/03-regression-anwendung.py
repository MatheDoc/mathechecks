"""Check 03 – Regression im Sachzusammenhang.

Kernidee: Die Regressionsfunktion beantwortet Fragen zur Situation. Zeitpunkt gegeben: einsetzen; Wert gegeben: Gleichung lösen und die passende Lösung wählen.
Beispiel: Verkäufe eines Spiels, V(t) = at² + bt zu (1 | 6), (2 | 19), (3 | 20), statt des Medikaments im Musterbeispiel (steht schon im Warm-up); zwei statt drei Koeffizienten.
"""
from manim import DOWN, RIGHT, UP, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, VGroup, Write

from mcvideo import (
    MCSzene,
    aufzaehlung,
    auftritt,
    formel,
    reihe,
    schritt,
    tabelle,
    text,
    untereinander,
    welle,
    zeichnen,
    zeilennamen,
)
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, S_GROSS, TEXT_LEISE

PUNKTE = ((1, 6), (2, 19), (3, 20))
I, II = r"\mathrm{I}", r"\mathrm{II}"


def v(t: float) -> float:
    return -t**2 + 10 * t


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(0, 12, 1), y=(-12, 30, 4), x_zahlen=(2, 4, 6, 8), y_zahlen=(8, 16, 24),
                             namen=("t", r"V(t)"))
        self.add(self.buehne(), achsen)
        punkte = VGroup(*[Dot(achsen.c2p(x, y), color=GRAPH, radius=0.11) for x, y in PUNKTE])

        self.einstieg(
            "Wie nutzt du eine", "Regression für Prognosen?",
            bild=[LaggedStart(*[GrowFromCenter(p) for p in punkte], lag_ratio=0.3)],
        )

        # ---------- Situation ----------
        def z(tex: str) -> object:
            return formel(tex, groesse=42)

        daten = tabelle(
            (reihe(text("Woche"), formel("t"), grundlinie=True), z("1"), z("2"), z("3")),
            (text("Verkäufe in Tausend"), z("6"), z("19"), z("20")),
            abstand=(0.5, 0.4),
        )
        ansatz = formel("V(t)=at^2+bt", groesse=54)
        passt = reihe(formel("V(0)=0"), text("noch nichts verkauft", farbe=TEXT_LEISE), abstand=0.4)
        block0 = self.tafel(daten, ansatz, passt, abstand=0.65)
        with self.sprich("Ein neues Spiel kommt auf den Markt. Gezählt werden die Verkäufe pro Woche, in Tausend Stück."):
            self.warte_bis(0.3)
            self.play(auftritt(daten), run_time=0.7)
        with self.sprich(
            "Unser Ansatz ist V von t gleich a t Quadrat plus b t. Er passt zur Situation: "
            "In Woche null ist noch nichts verkauft."
        ):
            self.play(Write(ansatz), run_time=1.3)
            self.warte_bis(0.65)
            self.play(auftritt(passt), welle(achsen.c2p(0, 0), HERVOR), run_time=0.6)
        kopfzeile = self.kopf("V(t)=at^2+bt")
        self.wait(0.3)
        self.play(FadeOut(block0, shift=0.25 * UP), FadeIn(kopfzeile), run_time=0.5)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Regressionsfunktion")
        summanden = [
            formel("S(a,b)", "=", r"\big(6-(a+b)\big)^2"),
            formel("+", r"\big(19-(4a+2b)\big)^2"),
            formel("+", r"\big(20-(9a+3b)\big)^2"),
        ]
        summe = VGroup(*summanden).arrange(DOWN, buff=0.25)
        for zeile in summe[1:]:  # Pluszeichen unter dem Gleichheitszeichen
            zeile.shift((summe[0][1].get_x() - zeile[0].get_x()) * RIGHT)
        ableitungen = untereinander(
            formel("S'_b(a)", "=", "196a+72b-524"), formel("S'_a(b)", "=", "72a+28b-208"), abstand=0.3)
        block1 = self.tafel(kopf1, summe, ableitungen, abstand=0.5)
        with self.sprich(
            "Schritt 1: die Regressionsfunktion. Wir stellen die Summe S der quadrierten Abweichungen auf."
        ):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(LaggedStart(*[FadeIn(s, shift=0.15 * DOWN) for s in summanden], lag_ratio=0.4), run_time=1.5)
        with self.sprich("Dann leiten wir ab: erst nach a, dabei bleibt b fest. Dann nach b, dabei bleibt a fest."):
            self.warte_bis(0.2)
            self.play(Write(ableitungen[0]), run_time=1.1)
            self.warte_bis(0.6)
            self.play(Write(ableitungen[1]), run_time=1.1)
        self.wait(0.3)
        rechnung = zeilennamen(untereinander(
            formel("49a+18b", "=", "131"), formel("18a+7b", "=", "52"), formel("19a", "=", "-19"),
            formel("a", "=", "-1"), formel("b", "=", "10"), abstand=0.32,
        ), I, II, r"7\cdot" + I + r"-18\cdot" + II, None, None)
        kopf1b = kopf1.copy()
        self.tafel(kopf1b, rechnung, abstand=0.5)
        for nr in (3, 4):
            rechnung[nr][0].set_color(HERVOR)
        with self.sprich("Beide Ableitungen setzen wir null und teilen durch 4. Das ist unser Gleichungssystem."):
            self.play(FadeOut(VGroup(summe, ableitungen), shift=0.25 * UP), kopf1.animate.move_to(kopf1b), run_time=0.5)
            self.play(FadeIn(rechnung[:2]), run_time=0.7)
        with self.sprich(
            "7 mal die erste minus 18 mal die zweite Gleichung: b fällt weg. "
            "Also a gleich minus 1 und b gleich 10."
        ):
            self.play(FadeIn(rechnung[2][0]), run_time=0.5)
            self.warte_bis(0.5)
            self.play(FadeIn(rechnung[2][1]), run_time=0.5)
            self.warte_bis(0.75)
            self.play(FadeIn(rechnung[3]), run_time=0.4)
            self.warte_bis(0.9)
            self.play(FadeIn(rechnung[4]), run_time=0.4)
        self.wait(0.3)
        graph = achsen.plot(v, x_range=[0, 11], color=GRAPH, stroke_width=5)
        kopf_v = self.kopf("V(t)=-t^2+10t")
        modell = self.tafel(formel("V(t)=-t^2+10t", groesse=S_GROSS), text("in Tausend Stück", farbe=TEXT_LEISE),
                            abstand=0.4)
        with self.sprich("Damit steht das Modell: V von t gleich minus t Quadrat plus 10 t."):
            self.play(FadeOut(VGroup(kopf1, rechnung), shift=0.25 * UP), FadeOut(kopfzeile), run_time=0.4)
            self.play(auftritt(modell), run_time=0.6)
            self.play(*zeichnen(graph), run_time=1.3)
        self.play(FadeOut(modell, shift=0.25 * UP), FadeIn(kopf_v), run_time=0.4)

        # ---------- Schritt 2 ----------
        def hilfslinien(t: float, farbe: str) -> VGroup:
            ort = achsen.c2p(t, v(t))
            return VGroup(
                DashedLine(achsen.c2p(t, 0), ort, color=farbe, stroke_width=3, dash_length=0.12),
                DashedLine(ort, achsen.c2p(0, v(t)), color=farbe, stroke_width=3, dash_length=0.12),
            )

        kopf2 = schritt(2, "Prognose")
        frage2 = text("Wie viele Verkäufe in Woche 6?", farbe=TEXT_LEISE)
        wert2 = formel(r"V(6)=-6^2+10\cdot 6=", "24")
        wert2[1].set_color(HERVOR)
        antwort2 = text("24 000 Stück", groesse=40)
        block2 = self.tafel(kopf2, frage2, wert2, antwort2, abstand=0.5)
        linien2 = hilfslinien(6, HERVOR)
        punkt2 = Dot(achsen.c2p(6, 24), color=HERVOR, radius=0.12)
        with self.sprich(
            "Schritt 2: die Prognose. Wie viele Spiele werden in Woche 6 verkauft? "
            "Der Zeitpunkt ist gegeben, also setzen wir ein."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.25)
            self.play(auftritt(frage2), run_time=0.5)
            self.warte_bis(0.7)
            self.play(Create(linien2[0]), run_time=0.6)
        with self.sprich("V von 6 ist 24. Die Einheit ist Tausend, also sind es 24.000 Stück."):
            self.play(Write(wert2), run_time=1.1)
            self.play(GrowFromCenter(punkt2), Create(linien2[1]), run_time=0.6)
            self.warte_bis(0.75)
            self.play(auftritt(antwort2), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(VGroup(linien2, punkt2)), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Umkehrfrage")
        frage3 = text("Wann sinken sie auf 16 000 Stück?", farbe=TEXT_LEISE)
        g = untereinander(formel("-t^2+10t", "=", "16"), formel("t^2-10t+16", "=", "0"), abstand=0.3)
        loesungen = formel("t_1=2", r"\qquad", "t_2=8")
        loesungen[0].set_color(BLAU)
        loesungen[2].set_color(HERVOR)
        deutung = reihe(text("steigt noch", farbe=BLAU), text("sinkt: Woche 8", farbe=HERVOR), abstand=0.7)
        block3 = self.tafel(kopf3, frage3, g, loesungen, deutung, abstand=0.4)
        hoehe = DashedLine(achsen.c2p(0, 16), achsen.c2p(11, 16), color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        p2, p8 = (Dot(achsen.c2p(t, 16), color=farbe, radius=0.13) for t, farbe in ((2, BLAU), (8, HERVOR)))
        with self.sprich(
            "Schritt 3: die Umkehrfrage. Wann sinken die Verkäufe auf 16.000 Stück? "
            "Jetzt ist der Wert gegeben, also lösen wir die Gleichung V von t gleich 16."
        ):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.25)
            self.play(auftritt(frage3), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Create(hoehe), run_time=0.6)
            self.warte_bis(0.75)
            self.play(Write(g[0]), run_time=1)
        with self.sprich("Umgestellt und mit der pq-Formel gelöst: t gleich 2 oder t gleich 8."):
            self.play(Write(g[1]), run_time=1)
            self.warte_bis(0.6)
            self.play(FadeIn(loesungen), GrowFromCenter(p2), GrowFromCenter(p8), run_time=0.7)
        with self.sprich("In Woche 2 steigen die Verkäufe noch, in Woche 8 sinken sie. Gesucht ist also Woche 8."):
            self.play(welle(p2.get_center(), BLAU), FadeIn(deutung[0]), run_time=0.7)
            self.warte_bis(0.5)
            self.play(welle(p8.get_center(), HERVOR), FadeIn(deutung[1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(VGroup(hoehe, p2, p8)), run_time=0.4)

        # ---------- Grenzen ----------
        grenze = self.tafel(
            text("Grenzen des Modells", groesse=36),
            formel("V(11)=-11", farbe=ROSE),
            text("Negative Verkäufe gibt es nicht."),
            text("Weit weg von den Messwerten\nist die Prognose unsicher.", farbe=TEXT_LEISE),
            abstand=0.5,
        )
        p11 = Dot(achsen.c2p(11, -11), color=ROSE, radius=0.13)
        with self.sprich(
            "Das Modell hat Grenzen: Für Woche 11 liefert es minus 11, und negative Verkäufe gibt es nicht. "
            "Je weiter weg von den Messwerten, desto unsicherer die Prognose."
        ):
            self.play(auftritt(grenze[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(grenze[1]), GrowFromCenter(p11), welle(p11.get_center(), ROSE), run_time=0.8)
            self.warte_bis(0.35)
            self.play(auftritt(grenze[2]), run_time=0.5)
            self.warte_bis(0.6)
            self.play(auftritt(grenze[3]), *[welle(p.get_center(), GRAPH) for p in punkte], run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(grenze, shift=0.25 * UP), FadeOut(p11), run_time=0.4)

        # ---------- Kurzfassung ----------
        def punkt(stichwort: str, erklaerung: str) -> VGroup:
            return VGroup(text(stichwort, groesse=38), text(erklaerung, farbe=TEXT_LEISE)).arrange(
                DOWN, buff=0.18, aligned_edge=[-1, 0, 0])

        liste = aufzaehlung(
            punkt("Zeitpunkt gegeben", "in die Regressionsfunktion einsetzen"),
            punkt("Wert gegeben", "Gleichung lösen"),
            punkt("Immer", "Einheit und Situation prüfen"),
            abstand=0.55,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Zeitpunkt gegeben, einsetzen. Wert gegeben, Gleichung lösen. "
            "Und immer prüfen, ob das Ergebnis zur Situation passt."
        ):
            for eintrag, beginn in zip(liste, (0.1, 0.35, 0.6)):
                self.warte_bis(beginn)
                self.play(FadeIn(eintrag, shift=0.3 * UP), run_time=0.5)
        self.wait(0.8)
