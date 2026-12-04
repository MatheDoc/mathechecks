"""Check 04 – Kennzahlen ertragsgesetzlicher Kostenfunktionen berechnen.

Kernidee: 1. Was ist gesucht (Wendestelle, Tiefpunktstelle oder Funktionswert)? 2. Ansatz aufstellen. 3. x- oder
y-Wert berechnen. Alternative für Betriebsminimum und Betriebsoptimum: Schnittstelle von K' mit k_v bzw. k; sie führt
auf dieselbe Gleichung.
Beispiel: Musterbeispiel des Checks, K(x)=0,5x^3-6x^2+30x+48 (alle fünf Kennzahlen des Trainings).
"""
import numpy as np
from manim import (
    BOLD,
    DOWN,
    LEFT,
    RIGHT,
    UP,
    AnimationGroup,
    Create,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    Transform,
    VGroup,
    Write,
)

from mcvideo import MCSzene, auftritt, formel, kurzfassung, legende, lichtpunkt, reihe, text, welle
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 12, 60
LEISE = 0.25


def grenz(x):
    return 1.5 * x**2 - 12 * x + 30


def kv(x):
    return 0.5 * x**2 - 6 * x + 30


def k(x):
    return kv(x) + 48 / x


X_BO = [w.real for w in np.roots([1, -6, 0, -48]) if abs(w.imag) < 1e-9][0]
LPU = k(X_BO)
# Zahlen nachgerechnet
assert abs(X_BO - 6.98) < 0.005 and abs(LPU - 19.36) < 0.005
assert abs(1 + 96 / X_BO**3 - 1.28) < 0.005           # k''(6,98)
assert kv(6) == 12 and grenz(6) == 12 and abs(grenz(X_BO) - LPU) < 1e-9
assert all(abs((grenz(x) - kv(x)) - (x * x - 6 * x)) < 1e-9 for x in (1, 2, 5))          # K' = k_v  <=>  x^2-6x = 0
assert all(abs(x * (grenz(x) - k(x)) - (x**3 - 6 * x**2 - 48)) < 1e-9 for x in (1, 2, 5))  # K' = k  <=>  x^3-6x^2-48 = 0
GRENZ_ENDE = 10
K_START = [w.real for w in np.roots([0.5, -6, 30 - Y_MAX, 48]) if abs(w.imag) < 1e-9 and 0 < w.real < 3][0]


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 32):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 46):
    return formel(*tex, groesse=groesse)


def ergebnis(name: str, tex: str, einheit: str):
    return reihe(text(name, groesse=36), formel(tex, groesse=52, farbe=HERVOR),
                 text(einheit, groesse=32, farbe=TEXT_LEISE), abstand=0.2, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 10), x_zahlen=(2, 4, 6, 8, 10, 12), y_zahlen=(10, 20, 30, 40, 50, 60),
        )
        self.kurven = {
            "k": achsen.plot(k, x_range=[K_START, X_MAX], color=GRAPH, stroke_width=5),
            "kv": achsen.plot(kv, x_range=[0, X_MAX], color=GRAPH, stroke_width=5),
        }
        self.namen = {
            "k": formel("k", groesse=40).next_to(achsen.c2p(1.6, k(1.6)), RIGHT, buff=0.15),
            "kv": formel("k_v", groesse=40).next_to(achsen.c2p(11, kv(11)), DOWN, buff=0.15),
        }
        kurve_grenz = achsen.plot(grenz, x_range=[0, GRENZ_ENDE], color=GRAPH, stroke_width=5)
        name_grenz = formel("K'", groesse=40).next_to(achsen.c2p(GRENZ_ENDE, Y_MAX), LEFT, buff=0.15)
        kopf = self.kopf(r"K(x)=0{,}5x^3-6x^2+30x+48")
        self.add(self.buehne(), achsen)

        bild = []
        for name in ("k", "kv"):
            bild += [Create(self.kurven[name]), lichtpunkt(self.kurven[name].copy()), FadeIn(self.namen[name])]
        self.einstieg("Wie berechnest du", "Kostenkennzahlen?", bild=bild, kopf=kopf)

        # ---------- Funktionen ----------
        funktionen = self.tafel(
            rechnung(r"k(x)=\frac{K(x)}{x}=0{,}5x^2-6x+30+\frac{48}{x}", groesse=44),
            rechnung(r"k_v(x)=0{,}5x^2-6x+30", groesse=44),
            rechnung(r"K'(x)=1{,}5x^2-12x+30", groesse=44),
            abstand=0.4,
        )
        with self.sprich(
            "Zuerst die Funktionen: Stückkosten k gleich K durch x, variable Stückkosten k v ohne Fixkosten, "
            "dazu die Grenzkosten."
        ):
            self.play(Write(funktionen[0]), run_time=1.2)
            self.warte_bis(0.4)
            self.play(Write(funktionen[1]), run_time=0.9)
            self.warte_bis(0.75)
            self.play(Write(funktionen[2]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(funktionen, shift=0.25 * UP), run_time=0.4)

        # ---------- Was ist gesucht? ----------
        def name(inhalt: str):
            return text(inhalt, groesse=34)

        uebersicht = self.tafel(
            titel("Was ist gesucht?"),
            legende(
                (name("Übergang"), rechnung(r"K''(x)=0", groesse=44)),
                (name("Betriebsminimum"), rechnung(r"k_v'(x)=0", groesse=44)),
                (name("kurzfr. Preisuntergrenze"), rechnung(r"k_v(x_{BM})", groesse=44)),
                (name("Betriebsoptimum"), rechnung(r"k'(x)=0", groesse=44)),
                (name("langfr. Preisuntergrenze"), rechnung(r"k(x_{BO})", groesse=44)),
                abstand=0.28,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Dann fragst du: Was ist gesucht? Wendestelle, Tiefpunktstelle oder Funktionswert? Daraus folgt der Ansatz."
        ):
            self.play(auftritt(uebersicht[0]), run_time=0.5)
            for z, beginn in zip(uebersicht[1], (0.25, 0.38, 0.5, 0.62, 0.74)):
                self.warte_bis(beginn)
                self.play(auftritt(z), run_time=0.4)
        self.wait(0.4)
        self.play(FadeOut(uebersicht, shift=0.25 * UP), run_time=0.4)

        # ---------- Übergang ----------
        wende = self.tafel(
            titel("Übergang"),
            leise("degressiv → progressiv: Wendestelle von K"),
            rechnung(r"K''(x)=3x-12=0\ \Rightarrow\ x=4"),
            rechnung(r"K'''(4)=3\neq 0"),
            ergebnis("Übergang bei", "4", "ME"),
            abstand=0.35,
        )
        with self.sprich(
            "Der Übergang von degressiv zu progressiv ist die Wendestelle von K: "
            "K zwei Strich gleich 0 ergibt 4 ME."
        ):
            self.play(auftritt(wende[0]), auftritt(wende[1]), run_time=0.6)
            self.warte_bis(0.4)
            self.play(Write(wende[2]), run_time=1.0)
            self.play(Write(wende[3]), run_time=0.7)
            self.warte_bis(0.85)
            self.play(auftritt(wende[4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(wende, shift=0.25 * UP), run_time=0.4)

        # ---------- Betriebsminimum und KPU ----------
        ort_bm = achsen.c2p(6, 12)
        punkt_bm = Dot(ort_bm, color=HERVOR, radius=0.12).set_z_index(3)
        bm = self.tafel(
            titel("Betriebsminimum"),
            leise("Tiefpunktstelle von k_v"),
            rechnung(r"k_v'(x)=x-6=0\ \Rightarrow\ x=6"),
            rechnung(r"k_v''(6)=1>0"),
            ergebnis("Betriebsminimum", "6", "ME"),
            rechnung(r"k_v(6)=0{,}5\cdot 6^2-6\cdot 6+30=12", groesse=42),
            ergebnis("KPU", "12", "GE/ME"),
            abstand=0.28,
        )
        bm[1].become(reihe(leise("Tiefpunktstelle von"), formel("k_v", groesse=42, farbe=TEXT_LEISE),
                           abstand=0.15, grundlinie=True).move_to(bm[1]))
        with self.sprich(
            "Das Betriebsminimum ist die Tiefpunktstelle von k v. k v Strich gleich x minus 6, also 6 ME, "
            "und k v zwei Strich ist positiv."
        ):
            self.play(self.fokus("kv"), auftritt(bm[0]), auftritt(bm[1]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(Write(bm[2]), run_time=1.0)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_bm), welle(ort_bm, HERVOR), auftritt(bm[4]), run_time=0.7)
            self.warte_bis(0.8)
            self.play(Write(bm[3]), run_time=0.6)
        with self.sprich("Die kurzfristige Preisuntergrenze ist der Funktionswert: k v von 6 gleich 12 GE pro ME."):
            self.warte_bis(0.3)
            self.play(Write(bm[5]), run_time=1.0)
            self.play(auftritt(bm[6]), welle(ort_bm, HERVOR), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(bm, shift=0.25 * UP), FadeOut(punkt_bm), run_time=0.4)

        # ---------- Betriebsoptimum und LPU ----------
        ort_bo = achsen.c2p(X_BO, LPU)
        punkt_bo = Dot(ort_bo, color=HERVOR, radius=0.12).set_z_index(3)
        bo = self.tafel(
            titel("Betriebsoptimum"),
            rechnung(r"\left(\frac{48}{x}\right)'=-\frac{48}{x^2}", groesse=42),
            rechnung(r"k'(x)=x-6-\frac{48}{x^2}=0\quad|\cdot x^2", groesse=44),
            rechnung(r"x^3-6x^2-48=0", groesse=44),
            ergebnis("Betriebsoptimum", r"\approx 6{,}98", "ME"),
            rechnung(r"k(6{,}98)\approx 19{,}36", groesse=44),
            ergebnis("LPU", r"\approx 19{,}36", "GE/ME"),
            abstand=0.26,
        )
        with self.sprich(
            "Das Betriebsoptimum ist die Tiefpunktstelle von k. 48 durch x abgeleitet gibt minus 48 durch x Quadrat. "
            "Mal x Quadrat, den Rest macht der Rechner: 6,98 ME."
        ):
            self.play(self.fokus("k"), auftritt(bo[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(bo[1]), run_time=0.9)
            self.warte_bis(0.5)
            self.play(Write(bo[2]), run_time=1.0)
            self.warte_bis(0.72)
            self.play(Write(bo[3]), run_time=0.8)
            self.play(GrowFromCenter(punkt_bo), welle(ort_bo, HERVOR), auftritt(bo[4]), run_time=0.6)
        with self.sprich("Die langfristige Preisuntergrenze: k von 6,98, rund 19,36 GE pro ME."):
            self.warte_bis(0.25)
            self.play(Write(bo[5]), run_time=0.9)
            self.play(auftritt(bo[6]), welle(ort_bo, HERVOR), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(bo, shift=0.25 * UP), FadeOut(punkt_bo), self.fokus(None), run_time=0.4)

        # ---------- Alternative: Schnittstellen ----------
        self.kurven["Ks"], self.namen["Ks"] = kurve_grenz, name_grenz
        punkte = VGroup(*[Dot(o, color=HERVOR, radius=0.12).set_z_index(3) for o in (ort_bm, ort_bo)])
        alt = self.tafel(
            titel("Alternative: Schnittstelle"),
            rechnung(r"K'(x)=k(x)", groesse=46),
            rechnung(r"1{,}5x^2-12x+30=0{,}5x^2-6x+30+\frac{48}{x}", groesse=40),
            rechnung(r"x^3-6x^2-48=0", groesse=46),
            leise("wie bei k'(x)=0"),
            rechnung(r"K'(x)=k_v(x)\ \Rightarrow\ x^2-6x=0\ \Rightarrow\ x=6", groesse=42),
            abstand=0.3,
        )
        alt[3].set_color(HERVOR)
        alt[4].become(reihe(leise("wie bei"), formel(r"k'(x)=0", groesse=40, farbe=TEXT_LEISE),
                            abstand=0.15, grundlinie=True).move_to(alt[4]))
        with self.sprich(
            "Alternativ über die Schnittstelle: K Strich schneidet k im Tiefpunkt. "
            "K Strich gleich k führt auf dieselbe Gleichung."
        ):
            self.play(Create(kurve_grenz), lichtpunkt(kurve_grenz.copy()), FadeIn(name_grenz),
                      auftritt(alt[0]), run_time=1.2)
            self.play(GrowFromCenter(punkte[1]), welle(ort_bo, HERVOR), Write(alt[1]), run_time=0.7)
            self.warte_bis(0.55)
            self.play(Write(alt[2]), run_time=1.0)
            self.warte_bis(0.8)
            self.play(Write(alt[3]), auftritt(alt[4]), run_time=0.7)
        with self.sprich("Genauso liefert K Strich gleich k v das Betriebsminimum 6."):
            self.warte_bis(0.2)
            self.play(Write(alt[5]), GrowFromCenter(punkte[0]), welle(ort_bm, HERVOR), run_time=1.0)
        self.wait(0.4)
        self.play(FadeOut(alt, shift=0.25 * UP), FadeOut(punkte), run_time=0.4)

        # ---------- Kurzfassung ----------
        punkte_kf = kurzfassung(
            text("Was ist gesucht?", groesse=36),
            text("Ansatz aufstellen", groesse=36),
            reihe(text("x- oder y-Wert berechnen", groesse=36)),
        )
        self.tafel(punkte_kf)
        with self.sprich(
            "Kurz gesagt: Was ist gesucht, welcher Ansatz passt, dann den x- oder y-Wert berechnen."
        ):
            for z, beginn in zip(punkte_kf, (0.1, 0.4, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    def fokus(self, name: str | None):
        """Hebt eine Kurve hervor und dämpft die übrigen; None zeigt alle gleich hell."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if name in (None, n) else LEISE
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)
