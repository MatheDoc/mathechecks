"""Check 06 – Kostenkennzahlen in Abhängigkeit von einem Parameter bestimmen, Parameter aus Bedingungen berechnen.

Kernidee: Beim Ableiten nach x ist a eine feste Zahl. Ist eine Kennzahl gesucht, bleibt a im Ergebnis stehen; ist eine
Kennzahl vorgegeben, ist x bekannt und a gesucht. Den Einfluss von a zeigen die Tiefpunkte der Schar k_{v,a}.
Beispiel: Musterbeispiel des Checks, K_a(x)=x^3-ax^2+75x+128 mit 0<a<=15 (x_BM=a/2, KPU=75-a²/4, BO bei 8 ME:
a=14, Konkurrenzpreis 50: 10<a<=15). Testwert a=14 statt a=12, weil k_{v,14} auf der Bühne steht.
LPU für festes a und „Parameter nur in den Fixkosten“ fehlen bewusst; den Einfluss auf weitere Kennzahlen nennt der
Sprechtext (zwei Werte von a einsetzen und vergleichen).
"""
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
    Write,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, lichtpunkt, reihe, text, untereinander, welle
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 10, 90
LEISE = 0.3
WERTE = (6, 10, 14)


def kv(x, a):
    return x**2 - a * x + 75


def k(x, a):
    return kv(x, a) + 128 / x


def bm(a):
    return a / 2


def kpu(a):
    return 75 - a**2 / 4


def ende(a):
    """Rechter Rand: k_{v,a} erreicht den oberen Rand oder x = X_MAX."""
    import math
    x = (a + math.sqrt(a * a + 4 * (Y_MAX - 75))) / 2
    return min(x, X_MAX)


# Zahlen nachgerechnet
assert [kpu(a) for a in WERTE] == [66, 50, 26] and [kv(bm(a), a) for a in WERTE] == [66, 50, 26]
assert 2 * 8 - 14 - 128 / 8**2 == 0          # k_14'(8) = 0
assert abs(2 + 256 / 8**3 - 2.5) < 1e-12 and k(8, 14) == 43
assert kpu(10) == 50 and kpu(14) < 50 and kpu(15) < 50 and kpu(9) > 50
assert 15**2 <= 3 * 1 * 75                    # 0 < a <= 15: ertragsgesetzlich (b^2 <= 3ac)


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 32):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 46):
    return formel(*tex, groesse=groesse)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 10), x_zahlen=(2, 4, 6, 8, 10), y_zahlen=(20, 40, 60, 80),
        )
        self.achsen_ = achsen
        self.kurven = {a: achsen.plot(lambda x, a=a: kv(x, a), x_range=[0, ende(a)], color=GRAPH, stroke_width=5)
                       for a in WERTE}
        self.namen = {
            6: formel("k_{v,6}", groesse=34).next_to(achsen.c2p(ende(6), Y_MAX), RIGHT, buff=0.12).shift(0.15 * DOWN),
            10: formel("k_{v,10}", groesse=34).next_to(achsen.c2p(X_MAX, kv(X_MAX, 10)), LEFT, buff=0.15),
            14: formel("k_{v,14}", groesse=34).next_to(achsen.c2p(X_MAX, kv(X_MAX, 14)), UP, buff=0.15).shift(
                0.45 * LEFT),
        }
        self.namen[10].shift(0.55 * DOWN + 0.1 * RIGHT)
        kopf = self.kopf(r"K_a(x)=x^3-ax^2+75x+128")
        self.add(self.buehne(), achsen)

        bild = []
        for a in WERTE:
            bild += [Create(self.kurven[a]), lichtpunkt(self.kurven[a].copy()), FadeIn(self.namen[a])]
        self.einstieg(
            "Wie bestimmst du Kosten-", "kennzahlen mit Parameter?",
            sprechtext="Wie bestimmst du Kostenkennzahlen mit Parameter?",
            bild=bild,
            kopf=kopf,
        )

        # ---------- Funktionen ----------
        funktionen = self.tafel(
            VGroup(
                rechnung(r"k_{v,a}(x)=x^2-ax+75"),
                rechnung(r"k_{v,a}'(x)=2x-a"),
                rechnung(r"k_a(x)=x^2-ax+75+\frac{128}{x}"),
                rechnung(r"k_a'(x)=2x-a-\frac{128}{x^2}"),
            ).arrange(DOWN, buff=0.3, aligned_edge=LEFT),
            leise("abgeleitet nach x, a wie eine Zahl"),
            abstand=0.45,
        )
        with self.sprich(
            "Die variablen Stückkosten und die Stückkosten enthalten a. "
            "Wir leiten nach x ab, a ist dabei eine feste Zahl: aus minus a x wird minus a."
        ):
            self.play(Write(funktionen[0][0]), run_time=0.9)
            self.warte_bis(0.45)
            self.play(Write(funktionen[0][1]), auftritt(funktionen[1]), run_time=0.9)
            self.warte_bis(0.75)
            self.play(Write(funktionen[0][2]), Write(funktionen[0][3]), run_time=1.0)
        self.wait(0.3)
        self.play(FadeOut(funktionen, shift=0.25 * UP), run_time=0.4)

        # ---------- In Abhängigkeit von a ----------
        term = self.tafel(
            titel("Betriebsminimum"),
            rechnung(r"2x-a=0\ \Rightarrow\ x_{BM}=", r"\frac{a}{2}"),
            titel("kurzfristige Preisuntergrenze"),
            untereinander(
                rechnung(r"KPU", "=", r"k_{v,a}\!\left(\tfrac{a}{2}\right)=\tfrac{a^2}{4}-\tfrac{a^2}{2}+75"),
                rechnung(r"\phantom{KPU}", "=", r"75-\frac{a^2}{4}"),
                abstand=0.3,
            ),
            abstand=0.35,
        )
        term[1][1].set_color(HERVOR)
        term[3][1][2].set_color(HERVOR)
        with self.sprich(
            "Das Betriebsminimum wie gewohnt: k v Strich gleich 0, also 2x minus a gleich 0. "
            "Das ergibt a halbe, a bleibt einfach stehen."
        ):
            self.play(auftritt(term[0]), run_time=0.5)
            self.warte_bis(0.25)
            self.play(Write(term[1]), run_time=1.1)
        with self.sprich("Eingesetzt in k v ergibt sich die kurzfristige Preisuntergrenze 75 minus a Quadrat Viertel."):
            self.play(auftritt(term[2]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(term[3][0]), run_time=1.1)
            self.warte_bis(0.65)
            self.play(Write(term[3][1]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(term, shift=0.25 * UP), run_time=0.4)

        # ---------- Einfluss ----------
        tiefpunkte = VGroup(*[Dot(achsen.c2p(bm(a), kpu(a)), color=HERVOR, radius=0.11).set_z_index(3)
                              for a in WERTE])
        einfluss = self.tafel(
            titel("Wird a größer …"),
            reihe(rechnung(r"x_{BM}=\frac{a}{2}"), text("wächst", groesse=36), abstand=0.3, grundlinie=True),
            reihe(rechnung(r"KPU=75-\frac{a^2}{4}"), text("sinkt", groesse=36), abstand=0.3, grundlinie=True),
            leise("sonst: zwei Werte für a einsetzen"),
            abstand=0.4,
        )
        with self.sprich(
            "Wird a größer, wandert der Tiefpunkt nach rechts unten: Das Betriebsminimum wächst, "
            "die KPU sinkt. Für andere Kennzahlen setzt du einfach zwei Werte für a ein und vergleichst."
        ):
            self.play(auftritt(einfluss[0]), run_time=0.5)
            self.play(*[GrowFromCenter(p) for p in tiefpunkte], run_time=0.6)
            self.warte_bis(0.2)
            for p in tiefpunkte:
                self.play(welle(p.get_center(), HERVOR), run_time=0.35)
            self.warte_bis(0.4)
            self.play(auftritt(einfluss[1]), run_time=0.5)
            self.warte_bis(0.55)
            self.play(auftritt(einfluss[2]), run_time=0.5)
            self.warte_bis(0.75)
            self.play(auftritt(einfluss[3]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(einfluss, shift=0.25 * UP), FadeOut(tiefpunkte), run_time=0.4)

        # ---------- Parameter aus einer Vorgabe ----------
        vorgabe = self.tafel(
            leise("Betriebsoptimum bei 8 ME:"),
            untereinander(
                rechnung(r"k_a'(", r"8", r")", "=", r"0"),
                rechnung(r"2\cdot", r"8", r"-a-\frac{128}{", r"8", r"^2}", "=", r"0"),
                rechnung(r"14-a", "=", r"0"),
                rechnung(r"a", "=", r"14"),
                abstand=0.3,
            ),
            abstand=0.4,
        )
        z1, z2, z3, z4 = vorgabe[1]
        for teil in (z1[1], z2[1], z2[3]):
            teil.set_color(HERVOR)
        z4.set_color(HERVOR)
        with self.sprich(
            "Jetzt umgekehrt: Das Betriebsoptimum soll bei 8 ME liegen. Dann ist x bekannt: "
            "8 in k a Strich einsetzen, gleich 0 setzen und nach a auflösen. a gleich 14."
        ):
            self.play(self.fokus(None, leise=True), auftritt(vorgabe[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(z1), run_time=0.7)
            self.warte_bis(0.5)
            self.play(Write(z2), run_time=1.0)
            self.warte_bis(0.75)
            self.play(Write(z3), run_time=0.6)
            self.play(Write(z4), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(vorgabe, shift=0.25 * UP), run_time=0.4)

        # ---------- Parameterbereich ----------
        preis = DashedLine(achsen.c2p(0, 50), achsen.c2p(X_MAX, 50), color=TEXT_LEISE, stroke_width=3,
                           dash_length=0.12)
        preis_name = formel("50", groesse=32, farbe=TEXT_LEISE).next_to(achsen.c2p(X_MAX, 50), UP, buff=0.1)
        ort_10, ort_14 = achsen.c2p(5, 50), achsen.c2p(7, 26)
        punkt_10 = Dot(ort_10, color=HERVOR, radius=0.11).set_z_index(3)
        punkt_14 = Dot(ort_14, color=HERVOR, radius=0.11).set_z_index(3)
        bereich = self.tafel(
            leise("Konkurrenzpreis 50 GE/ME: KPU darunter?"),
            reihe(leise("Grenze"), rechnung(r"75-\frac{a^2}{4}=50\ \Rightarrow\ a=10"), abstand=0.25,
                  grundlinie=True),
            reihe(leise("Testwert"), rechnung(r"KPU(14)=26<50"), abstand=0.25, grundlinie=True),
            rechnung(r"10<a\leq 15", groesse=56),
            abstand=0.4,
        )
        bereich[3].set_color(HERVOR)
        with self.sprich(
            "Ein Konkurrent verkauft für 50 GE pro ME. Wann liegt die KPU darunter? "
            "Grenze: KPU gleich 50 ergibt a gleich 10."
        ):
            self.play(Create(preis), FadeIn(preis_name), auftritt(bereich[0]), run_time=0.8)
            self.warte_bis(0.5)
            self.play(Write(bereich[1]), self.fokus(10), run_time=1.0)
            self.play(GrowFromCenter(punkt_10), welle(ort_10, HERVOR), run_time=0.5)
        with self.sprich("Testwert 14: KPU 26, darunter. Also a größer 10 und höchstens 15."):
            self.play(self.fokus(14), GrowFromCenter(punkt_14), welle(ort_14, HERVOR), auftritt(bereich[2]),
                      run_time=0.7)
            self.warte_bis(0.5)
            self.play(auftritt(bereich[3]), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(bereich, shift=0.25 * UP), FadeOut(VGroup(preis, preis_name, punkt_10, punkt_14)),
                  self.fokus(None), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str):
            return text(inhalt, groesse=32, farbe=TEXT_LEISE)

        def regel(inhalt: str):
            return text(inhalt, groesse=34)

        punkte = aufzaehlung(
            (stichwort("Ableiten"), regel("a wie eine Zahl")),
            (stichwort("Term gesucht"), regel("a bleibt stehen")),
            (stichwort("Vorgabe"), regel("x einsetzen, nach a lösen")),
            (stichwort("Bereich"), regel("Grenze, dann Testwert")),
            abstand=0.45,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Beim Ableiten ist a eine Zahl. Term gesucht: a bleibt stehen. "
            "Kennzahl vorgegeben: Menge für x einsetzen, nach a lösen. Bereich: Grenze, dann Testwert."
        ):
            for z, beginn in zip(punkte, (0.05, 0.22, 0.45, 0.78)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    def fokus(self, a: int | None, leise: bool = False):
        """Hebt eine Kurve hervor und dämpft die übrigen; None zeigt alle gleich (mit leise=True alle gedämpft)."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = (LEISE if leise else 1) if a is None else (1 if n == a else LEISE)
            animationen.append(kurve.animate.set_stroke(opacity=deckkraft))
            animationen.append(self.namen[n].animate.set_opacity(deckkraft))
        return AnimationGroup(*animationen)
