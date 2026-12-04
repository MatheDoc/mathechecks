"""Check 03 – Kennzahlen ertragsgesetzlicher Kostenfunktionen graphisch bestimmen.

Kernidee: Drei Kurven, drei Tiefpunkte. Tiefpunkt von k_v: Betriebsminimum (x) und kurzfristige Preisuntergrenze (y);
Tiefpunkt von k: Betriebsoptimum (x) und langfristige Preisuntergrenze (y); Tiefpunkt von K': Übergang vom degressiven
zum progressiven Kostenanstieg (x). K' läuft durch die Tiefpunkte von k_v und k.
Beispiel: Musterbeispiel des Checks, K(x)=0,5x^3-6x^2+30x+48 mit K', k und k_v wie im Training.
Farben: Kurven weiß mit Namen, die besprochene Kurve hell, die übrigen gedämpft; Kennzahlen orange.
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
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    VGroup,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, lichtpunkt, reihe, text, welle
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
assert abs(X_BO - 6.98) < 0.005 and abs(LPU - 19.36) < 0.005
assert kv(6) == 12 and grenz(6) == 12 and grenz(4) == 6 and abs(grenz(X_BO) - LPU) < 1e-9
GRENZ_ENDE = 10  # 1,5x^2-12x+30 = 60
assert grenz(GRENZ_ENDE) == Y_MAX
K_START = [w.real for w in np.roots([0.5, -6, 30 - Y_MAX, 48]) if abs(w.imag) < 1e-9 and 0 < w.real < 3][0]


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def merkmal(inhalt: str):
    return text(inhalt, groesse=34, farbe=TEXT_LEISE)


def satz(*teile: str, groesse: float = 34, farbe: str = TEXT_LEISE):
    """Satz aus Wörtern und Formeln; Formeln stehen in $...$."""
    mobs = []
    for teil in teile:
        if teil.startswith("$"):
            mobs.append(formel(teil.strip("$"), groesse=groesse * 1.3, farbe=farbe))
        else:
            mobs.append(text(teil, groesse=groesse, farbe=farbe))
    return reihe(*mobs, abstand=0.15, grundlinie=True)


def tiefpunkt_titel(tex: str):
    return reihe(text("Tiefpunkt von", groesse=46, gewicht=BOLD), formel(tex, groesse=60), abstand=0.2,
                 grundlinie=True)


def wert(tex: str, einheit: str):
    return reihe(formel(tex, groesse=50, farbe=HERVOR), text(einheit, groesse=32, farbe=TEXT_LEISE), abstand=0.2,
                 grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 10), x_zahlen=(2, 4, 6, 8, 10, 12), y_zahlen=(10, 20, 30, 40, 50, 60),
        )
        self.achsen_ = achsen
        self.kurven = {
            "Ks": achsen.plot(grenz, x_range=[0, GRENZ_ENDE], color=GRAPH, stroke_width=5),
            "k": achsen.plot(k, x_range=[K_START, X_MAX], color=GRAPH, stroke_width=5),
            "kv": achsen.plot(kv, x_range=[0, X_MAX], color=GRAPH, stroke_width=5),
        }
        self.namen = {
            "Ks": formel("K'", groesse=40).next_to(achsen.c2p(GRENZ_ENDE, Y_MAX), LEFT, buff=0.15),
            "k": formel("k", groesse=40).next_to(achsen.c2p(1.6, k(1.6)), RIGHT, buff=0.15),
            "kv": formel("k_v", groesse=40).next_to(achsen.c2p(11, kv(11)), DOWN, buff=0.15),
        }
        self.add(self.buehne(), achsen)

        bild = []
        for name in ("Ks", "k", "kv"):
            bild += [Create(self.kurven[name]), lichtpunkt(self.kurven[name].copy()), FadeIn(self.namen[name])]
        self.einstieg("Wie liest du Kostenkennzahlen", "am Graphen ab?", bild=bild)

        # ---------- Welche Kurve ist welche? ----------
        kurven = self.tafel(
            titel("Welche Kurve?"),
            legende(
                (formel("K'", groesse=50), text("Grenzkosten", groesse=36)),
                (formel("k", groesse=50), text("Stückkosten", groesse=36)),
                (formel("k_v", groesse=50), text("variable Stückkosten", groesse=36)),
                abstand=0.3,
            ),
            satz("$k$", "liegt über", "$k_v$", ": plus Fixkosten pro ME"),
            abstand=0.45,
        )
        with self.sprich(
            "Drei Kurven: Grenzkosten, Stückkosten und variable Stückkosten. "
            "k liegt immer über k v, denn darin stecken zusätzlich die Fixkosten pro Stück. "
            "Für kleine Mengen schießt k nach oben. K Strich ist die steilste Parabel."
        ):
            self.play(auftritt(kurven[0]), auftritt(kurven[1]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(self.fokus("k", "kv"), auftritt(kurven[2]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(self.fokus("k"), run_time=0.5)
            self.warte_bis(0.82)
            self.play(self.fokus("Ks"), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(kurven, shift=0.25 * UP), run_time=0.4)

        # ---------- Variable Stückkosten ----------
        ort_bm = achsen.c2p(6, 12)
        punkt_bm = Dot(ort_bm, color=HERVOR, radius=0.12).set_z_index(3)
        linien_bm = self.hilfslinien(6, 12)
        auf_kv = self.kennzahlen(
            "k_v",
            ("Betriebsminimum", "6", "ME"),
            ("kurzfristige Preisuntergrenze", "12", "GE/ME"),
        )
        with self.sprich(
            "Tiefpunkt von k v: Der x-Wert 6 ist das Betriebsminimum, 6 ME. "
            "Der y-Wert 12 ist die kurzfristige Preisuntergrenze, 12 GE pro ME."
        ):
            self.play(self.fokus("kv"), auftritt(auf_kv[0]), run_time=0.6)
            self.play(GrowFromCenter(punkt_bm), welle(ort_bm, HERVOR), run_time=0.6)
            self.warte_bis(0.25)
            self.play(Create(linien_bm[0]), auftritt(auf_kv[1]), run_time=0.7)
            self.warte_bis(0.65)
            self.play(Create(linien_bm[1]), auftritt(auf_kv[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_kv, shift=0.25 * UP), FadeOut(linien_bm), FadeOut(punkt_bm), run_time=0.4)

        # ---------- Stückkosten ----------
        ort_bo = achsen.c2p(X_BO, LPU)
        punkt_bo = Dot(ort_bo, color=HERVOR, radius=0.12).set_z_index(3)
        linien_bo = self.hilfslinien(X_BO, LPU)
        auf_k = self.kennzahlen(
            "k",
            ("Betriebsoptimum", r"\approx 7", "ME"),
            ("langfristige Preisuntergrenze", r"\approx 19{,}4", "GE/ME"),
        )
        with self.sprich(
            "Genauso bei k: Betriebsoptimum etwa 7 ME, langfristige Preisuntergrenze etwa 19,4 GE pro ME."
        ):
            self.play(self.fokus("k"), auftritt(auf_k[0]), GrowFromCenter(punkt_bo), welle(ort_bo, HERVOR),
                      run_time=0.7)
            self.warte_bis(0.25)
            self.play(Create(linien_bo[0]), auftritt(auf_k[1]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Create(linien_bo[1]), auftritt(auf_k[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_k, shift=0.25 * UP), FadeOut(linien_bo), FadeOut(punkt_bo), run_time=0.4)

        # ---------- Grenzkosten ----------
        ort_w = achsen.c2p(4, 6)
        punkt_w = Dot(ort_w, color=HERVOR, radius=0.12).set_z_index(3)
        linie_w = self.hilfslinien(4, 6)[0]
        auf_ks = self.kennzahlen(
            "K'",
            ("degressiv → progressiv", "4", "ME"),
        )
        with self.sprich(
            "Und der Tiefpunkt von K Strich? Hier wechselt der Kostenanstieg von degressiv zu progressiv, bei 4 ME."
        ):
            self.play(self.fokus("Ks"), auftritt(auf_ks[0]), run_time=0.6)
            self.warte_bis(0.2)
            self.play(GrowFromCenter(punkt_w), welle(ort_w, HERVOR), run_time=0.6)
            self.warte_bis(0.7)
            self.play(Create(linie_w), auftritt(auf_ks[1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_ks, shift=0.25 * UP), FadeOut(linie_w), FadeOut(punkt_w), run_time=0.4)

        # ---------- Schnittpunkte ----------
        punkte = VGroup(*[Dot(o, color=HERVOR, radius=0.12).set_z_index(3) for o in (ort_bm, ort_bo)])
        schnitt = self.tafel(
            titel("Schnittpunkte"),
            satz("$K'$", "schneidet", "$k_v$", "und", "$k$", "in den Tiefpunkten"),
            legende(
                (formel(r"K'=k_v", groesse=48), reihe(text("Betriebsminimum", groesse=36))),
                (formel(r"K'=k", groesse=48), reihe(text("Betriebsoptimum", groesse=36))),
                abstand=0.3,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Praktisch: K Strich schneidet k v und k genau in ihren Tiefpunkten. "
            "Die Schnittstellen sind also Betriebsminimum und Betriebsoptimum."
        ):
            self.play(self.fokus(None), auftritt(schnitt[0]), run_time=0.5)
            self.warte_bis(0.15)
            self.play(auftritt(schnitt[1]), GrowFromCenter(punkte), welle(ort_bm, HERVOR), welle(ort_bo, HERVOR),
                      run_time=0.8)
            self.warte_bis(0.6)
            self.play(auftritt(schnitt[2][0]), run_time=0.5)
            self.warte_bis(0.8)
            self.play(auftritt(schnitt[2][1]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(schnitt, shift=0.25 * UP), FadeOut(punkte), run_time=0.4)

        # ---------- Kurzfassung ----------
        def kurve_name(tex: str):
            return formel(tex, groesse=52)

        def inhalt(x_text: str, y_text: str | None = None):
            satz_ = f"{x_text} (x)" + (f",  {y_text} (y)" if y_text else "")
            return text(satz_, groesse=36)

        uebersicht = aufzaehlung(
            (kurve_name("k_v"), inhalt("BM", "KPU")),
            (kurve_name("k"), inhalt("BO", "LPU")),
            (kurve_name("K'"), inhalt("Übergang")),
            abstand=0.5,
        )
        block = self.tafel(text("Tiefpunkt von …", groesse=40, gewicht=BOLD), uebersicht, abstand=0.5)
        kopf = block[0]
        with self.sprich(
            "Kurz gesagt: Am Tiefpunkt von k v liest du Betriebsminimum und kurzfristige Preisuntergrenze ab, "
            "bei k Betriebsoptimum und langfristige Preisuntergrenze, bei K Strich den Übergang."
        ):
            self.play(FadeIn(kopf), run_time=0.4)
            for zeile, name, beginn in zip(uebersicht, ("kv", "k", "Ks"), (0.1, 0.5, 0.82)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), self.fokus(name), run_time=0.5)
            self.play(self.fokus(None), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def fokus(self, *namen: str | None):
        """Hebt Kurven hervor und dämpft die übrigen; fokus(None) zeigt alle gleich hell."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if namen == (None,) or n in namen else LEISE
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)

    def hilfslinien(self, x: float, y: float) -> VGroup:
        """Gestrichelt senkrecht zur x-Achse und waagrecht zur y-Achse."""
        a = self.achsen_
        ort = a.c2p(x, y)
        return VGroup(
            DashedLine(a.c2p(x, 0), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
            DashedLine(a.c2p(0, y), ort, color=HERVOR, stroke_width=3, dash_length=0.12),
        )

    def kennzahlen(self, kurve: str, *zeilen: tuple[str, str, str]) -> VGroup:
        """Tafel: Tiefpunkt als Titel, je Kennzahl eine Zeile „Name  Wert Einheit“."""
        return self.tafel(
            tiefpunkt_titel(kurve),
            *[VGroup(text(name, groesse=36), wert(tex, einheit)).arrange(DOWN, buff=0.12)
              for name, tex, einheit in zeilen],
            abstand=0.35,
        )
