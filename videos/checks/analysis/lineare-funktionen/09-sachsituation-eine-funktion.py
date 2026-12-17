"""Check 09 – Sachsituation modellieren.

Kernidee: Startwert = b, Änderung pro Einheit = m; ausgewertet wird durch Einsetzen oder Auflösen, geantwortet mit Einheit.
Beispiel: Reservoir mit 200 Litern und 15 Litern Abfluss pro Stunde aus dem Musterbeispiel; ausgewertet werden
V(6) und der Zeitpunkt, an dem das Reservoir leer ist (die Frage nach 50 Litern entfällt, sie geht genauso).
"""
from manim import DOWN, LEFT, RIGHT, UP, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup, Write

from mcvideo import (
    MCSzene,
    auftritt,
    formel,
    kurzfassung,
    legende,
    reihe,
    schritt,
    text,
    untereinander,
    welle,
    wortlaut,
    zeichnen,
)
from mcvideo.theme import GRAPH, HERVOR, S_KLEIN, TEXT_LEISE


def v(t: float) -> float:
    return -15 * t + 200


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, 15, 1), y=(0, 225, 25), x_zahlen=(2, 4, 6, 8, 10, 12, 14), y_zahlen=(50, 100, 150, 200),
            namen=("t", "V(t)"),
        )
        graph = achsen.plot(v, x_range=[0, 200 / 15], color=GRAPH, stroke_width=6)
        self.add(self.buehne(), achsen)
        satz = wortlaut("Ein Reservoir fasst 200 Liter.", "Pro Stunde fließen 15 Liter ab.", signal=("200", "15"))
        self.oben_auf_tafel(satz)

        self.einstieg(
            "Wie beschreibst du eine Sachsituation", "mit einer linearen Funktion?",
            bild=zeichnen(graph),
        )

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Vorüberlegung")
        bedeutung = legende(
            (formel("t"), text("Zeit in Stunden")),
            (formel("V(t)"), text("Inhalt in Litern")),
        )
        block1 = self.tafel(kopf1, bedeutung, unter=satz, abstand=0.4)

        with self.sprich("Schritt 1: Was bedeuten die Variablen? t ist die Zeit in Stunden, V von t der Inhalt in Litern."):
            self.play(FadeIn(satz), auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.4)
            self.play(FadeIn(bedeutung, shift=0.2 * UP), run_time=0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Funktionsgleichung")
        werte = reihe(formel("b=200"), text("Startwert", groesse=S_KLEIN, farbe=TEXT_LEISE),
                      formel(r"\quad m=-15"), text("pro Stunde", groesse=S_KLEIN, farbe=TEXT_LEISE))
        gleichung = formel(r"V(t)=-15t+200", farbe=HERVOR)
        alternative = text("Zwei Messwerte gegeben? m aus den Differenzen", groesse=S_KLEIN, farbe=TEXT_LEISE)
        block2 = self.tafel(kopf2, werte, gleichung, alternative, unter=satz, abstand=0.4)
        start = Dot(achsen.c2p(0, 200), color=HERVOR, radius=0.12)

        with self.sprich(
            "Schritt 2: Der Startwert 200 ist b. Die Änderung pro Stunde ist die Steigung: minus 15, weil Wasser abfließt."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.15)
            self.play(Write(werte[:2]), GrowFromCenter(start), welle(start.get_center(), HERVOR), run_time=0.8)
            self.warte_bis(0.5)
            self.play(Write(werte[2:]), run_time=0.8)
        with self.sprich("Also V von t gleich minus 15 t plus 200."):
            self.play(Write(gleichung), graph.animate.set_color(HERVOR), run_time=1.4)
        with self.sprich(
            "Stehen im Text statt Startwert und Änderung zwei Messwerte, bestimmst du m aus den Differenzen "
            "und b durch Einsetzen."
        ):
            self.warte_bis(0.2)
            self.play(auftritt(alternative), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), FadeOut(satz), FadeOut(start), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Auswerten")
        frage6 = text("Inhalt nach 6 Stunden?", farbe=TEXT_LEISE)
        wert6 = formel(r"V(6)=-15\cdot 6+200=110")
        frage_leer = text("Wann ist das Reservoir leer?", farbe=TEXT_LEISE)
        z1 = formel(r"-15t+200", "=", "0")
        z2 = formel("t", "=", r"\tfrac{200}{15}\approx 13{,}33")
        loesung = untereinander(z1, z2, abstand=0.3)
        block3 = self.tafel(kopf3, frage6, wert6, frage_leer, loesung, abstand=0.35)
        punkt6 = Dot(achsen.c2p(6, 110), color=HERVOR, radius=0.12)
        hilfe6 = VGroup(
            DashedLine(achsen.c2p(6, 0), achsen.c2p(6, 110), color=TEXT_LEISE, stroke_width=3, dash_length=0.12),
            DashedLine(achsen.c2p(0, 110), achsen.c2p(6, 110), color=TEXT_LEISE, stroke_width=3, dash_length=0.12),
        )
        punkt_leer = Dot(achsen.c2p(200 / 15, 0), color=HERVOR, radius=0.12)

        with self.sprich("Schritt 3: Wie viel Wasser ist nach 6 Stunden drin? Die Zeit ist gegeben, wir setzen ein: 110."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.play(FadeIn(frage6), run_time=0.4)
            self.warte_bis(0.55)
            self.play(Write(wert6), FadeIn(hilfe6), run_time=1.2)
            self.play(GrowFromCenter(punkt6), welle(punkt6.get_center(), HERVOR), run_time=0.5)
        with self.sprich(
            "Wann ist das Reservoir leer? Jetzt ist der Inhalt gegeben, nämlich 0. "
            "Wir lösen nach t auf: etwa 13,33."
        ):
            self.play(FadeIn(frage_leer), run_time=0.4)
            self.warte_bis(0.35)
            self.play(Write(z1), run_time=0.8)
            self.warte_bis(0.7)
            self.play(Write(z2), GrowFromCenter(punkt_leer), welle(punkt_leer.get_center(), HERVOR), run_time=0.9)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Antwort mit Einheit")
        antwort = VGroup(
            text("Nach 6 Stunden sind noch"),
            text("110 Liter im Reservoir.", farben={"110 Liter": HERVOR}),
            text("Nach etwa 13,33 Stunden", farben={"13,33 Stunden": HERVOR}),
            text("ist es leer."),
        ).arrange(DOWN, buff=0.18)
        antwort[2].shift(0.2 * DOWN)
        antwort[3].shift(0.2 * DOWN)
        block4 = self.tafel(kopf4, antwort, abstand=0.5)

        with self.sprich(
            "Schritt 4: die Antwort mit Einheit. Nach 6 Stunden sind noch 110 Liter im Reservoir, "
            "nach etwa 13,33 Stunden ist es leer."
        ):
            self.play(auftritt(kopf4), run_time=0.5)
            self.warte_bis(0.25)
            self.play(FadeIn(antwort[:2], shift=0.2 * UP), run_time=0.6)
            self.warte_bis(0.65)
            self.play(FadeIn(antwort[2:], shift=0.2 * UP), run_time=0.6)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Größen mit Einheiten festhalten"),
            reihe(formel("b"), text("= Startwert,"), formel("m"), text("= Änderung pro Einheit"), grundlinie=True),
            text("einsetzen oder auflösen"),
            text("Antwort mit Einheit"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Größen mit Einheiten festhalten, Startwert und Änderung pro Einheit ablesen, "
            "einsetzen oder auflösen und mit Einheit antworten."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.25, 0.55, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
