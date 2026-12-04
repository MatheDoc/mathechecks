"""Check 05 – Gleichungen ertragsgesetzlicher Kostenfunktionen aufstellen.

Kernidee: Jede Information wird zu einer Gleichung für K, K', k_v oder k; vier Gleichungen in a, b, c, d bilden ein
LGS, das der Taschenrechner löst.
Beispiel: Musterbeispiel des Checks (Fixkosten 48 GE, Kosten bei 2 ME 88 GE, Grenzkosten bei 1 ME 19,5 GE/ME,
Betriebsminimum 6 ME), Reihenfolge der Informationen geändert. Die übrigen Arten von Informationen des Trainings
(Übergang, Betriebsoptimum, Stückkosten, variable Stückkosten, Preisuntergrenzen) stehen in einer Übersicht.
"""
import numpy as np
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Transform, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, legende, text, untereinander, welle
from mcvideo.theme import HERVOR, TEXT_LEISE

# Zahlen nachgerechnet: LGS aus dem Musterbeispiel
A = np.array([[0, 0, 0, 1], [8, 4, 2, 1], [3, 2, 1, 0], [12, 1, 0, 0]], dtype=float)
B = np.array([48, 88, 19.5, 0])
LOESUNG = np.linalg.solve(A, B)
assert np.allclose(LOESUNG, [0.5, -6, 30, 48])
_a, _b, _c, _d = LOESUNG
assert abs(_a * 8 + _b * 4 + _c * 2 + _d - 88) < 1e-9 and abs(3 * _a + 2 * _b + _c - 19.5) < 1e-9
assert abs(2 * _a * 6 + _b) < 1e-9


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def rechnung(*tex: str, groesse: float = 46):
    return formel(*tex, groesse=groesse)


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.4))
        infos = VGroup(
            text("Die Fixkosten betragen 48 GE.", groesse=30, farben={"Fixkosten": HERVOR}),
            text("Die Kosten bei 2 ME betragen 88 GE.", groesse=30, farben={"Kosten": HERVOR}),
            text("Die Grenzkosten bei 1 ME betragen 19,5 GE/ME.", groesse=30, farben={"Grenzkosten": HERVOR}),
            text("Das Betriebsminimum liegt bei 6 ME.", groesse=30, farben={"Betriebsminimum": HERVOR}),
        ).arrange(DOWN, buff=0.32, aligned_edge=LEFT)
        self.auf_buehne(infos)
        kopf = self.kopf(r"K(x)=ax^3+bx^2+cx+d")

        self.einstieg(
            "Wie stellst du eine", "Kostenfunktion auf?",
            zusatz="(aus Informationen)",
            bild=[FadeIn(zeile, shift=0.2 * UP) for zeile in infos],
        )

        # ---------- Ansatz ----------
        ansatz = self.tafel(
            titel("Ansatz"),
            untereinander(
                rechnung(r"K(x)", "=", r"ax^3+bx^2+cx+d"),
                rechnung(r"K'(x)", "=", r"3ax^2+2bx+c"),
                rechnung(r"k_v(x)", "=", r"ax^2+bx+c"),
                rechnung(r"k_v'(x)", "=", r"2ax+b"),
                abstand=0.3,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Gesucht ist eine Funktion dritten Grades mit vier Unbekannten a, b, c und d. "
            "Dazu die Ableitung und die variablen Stückkosten, denn auch sie kommen in den Informationen vor."
        ):
            self.play(auftritt(ansatz[0]), FadeIn(kopf), run_time=0.6)
            self.play(Write(ansatz[1][0]), run_time=0.9)
            self.warte_bis(0.55)
            self.play(Write(ansatz[1][1]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(ansatz[1][2]), Write(ansatz[1][3]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(ansatz, shift=0.25 * UP), run_time=0.4)

        # ---------- Übersetzen ----------
        zeilen = [
            rechnung(r"K(0)=48", r"\ \Rightarrow\ ", r"d=48", groesse=44),
            rechnung(r"K(2)=88", r"\ \Rightarrow\ ", r"8a+4b+2c+d=88", groesse=44),
            rechnung(r"K'(1)=19{,}5", r"\ \Rightarrow\ ", r"3a+2b+c=19{,}5", groesse=44),
            rechnung(r"k_v'(6)=0", r"\ \Rightarrow\ ", r"12a+b=0", groesse=44),
        ]
        # am Folgepfeil ausrichten
        uebersetzung = VGroup(*zeilen).arrange(DOWN, buff=0.38)
        for z in zeilen[1:]:
            z.shift((zeilen[0][1].get_x() - z[1].get_x()) * np.array([1, 0, 0]))
        kopf_tafel = titel("Informationen übersetzen")
        loesung = rechnung(r"a=0{,}5,\ \ b=-6,\ \ c=30,\ \ d=48", groesse=50).set_color(HERVOR)
        self.tafel(kopf_tafel, uebersetzung, loesung, abstand=0.45)
        for z in zeilen:
            z[0].set_color(HERVOR)

        def fokus(*nummern: int):
            return [zeile.animate.set_opacity(1 if i in nummern else 0.3) for i, zeile in enumerate(infos)]

        with self.sprich(
            "Jede Information wird eine Gleichung. Fixkosten 48: K von 0 gleich 48, also d gleich 48. "
            "Kosten bei 2 ME: K von 2 gleich 88."
        ):
            self.play(auftritt(kopf_tafel), *fokus(0), run_time=0.6)
            self.warte_bis(0.25)
            self.play(Write(zeilen[0]), run_time=1.0)
            self.warte_bis(0.65)
            self.play(*fokus(1), Write(zeilen[1]), run_time=1.2)
        with self.sprich("Grenzkosten sind K Strich: K Strich von 1 gleich 19,5."):
            self.play(*fokus(2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(zeilen[2]), run_time=1.1)
        with self.sprich(
            "Das Betriebsminimum ist die Tiefpunktstelle der variablen Stückkosten. "
            "Also k v Strich von 6 gleich 0, das heißt 12a plus b gleich 0."
        ):
            self.play(*fokus(3), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(zeilen[3][0]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(zeilen[3][1:]), run_time=0.8)
        self.wait(0.3)

        # ---------- Lösen ----------
        kopf_neu = self.kopf(r"K(x)=0{,}5x^3-6x^2+30x+48").set_color(HERVOR)
        with self.sprich(
            "Vier Gleichungen, vier Unbekannte: Das löst der Taschenrechner. "
            "a gleich 0,5, b gleich minus 6, c gleich 30 und d gleich 48."
        ):
            self.play(*fokus(0, 1, 2, 3), *[z[0].animate.set_color(TEXT_LEISE) for z in zeilen], run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(loesung), run_time=1.2)
            self.warte_bis(0.85)
            self.play(TransformFromCopy(loesung, kopf_neu), FadeOut(kopf), welle(kopf_neu.get_center(), HERVOR),
                      run_time=0.9)
        self.wait(0.4)
        self.play(FadeOut(VGroup(kopf_tafel, uebersetzung, loesung), shift=0.25 * UP), run_time=0.4)

        # ---------- Weitere Informationen ----------
        def info(inhalt: str):
            return text(inhalt, groesse=32)

        weitere = self.tafel(
            titel("Genauso übersetzen"),
            legende(
                (info("Übergang bei x₀"), rechnung(r"K''(x_0)=0", groesse=42)),
                (info("Betriebsoptimum bei x₀"), rechnung(r"k'(x_0)=0", groesse=42)),
                (info("Stückkosten bei x₀"), rechnung(r"k(x_0)=\ldots", groesse=42)),
                (info("var. Stückkosten bei x₀"), rechnung(r"k_v(x_0)=\ldots", groesse=42)),
                (info("KPU, LPU"), rechnung(r"k_v(x_{BM}),\ k(x_{BO})", groesse=42)),
                abstand=0.3,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Genauso übersetzt du die anderen Informationen: den Übergang mit K zwei Strich, "
            "das Betriebsoptimum mit k Strich, Stückkosten und Preisuntergrenzen mit k und k v."
        ):
            self.play(*fokus(), auftritt(weitere[0]), run_time=0.5)
            for z, beginn in zip(weitere[1], (0.15, 0.4, 0.62, 0.72, 0.85)):
                self.warte_bis(beginn)
                self.play(auftritt(z), run_time=0.4)
        self.wait(0.4)
        self.play(FadeOut(weitere, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        punkte = kurzfassung(
            text("Ansatz aufstellen", groesse=36),
            text("Informationen in Gleichungen", groesse=36),
            text("Gleichungssystem aufstellen", groesse=36),
            text("mit dem Rechner lösen", groesse=36),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Ansatz aufstellen, Informationen in Gleichungen übersetzen, "
            "Gleichungssystem aufstellen und lösen."
        ):
            for z, beginn in zip(punkte, (0.1, 0.3, 0.6, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
