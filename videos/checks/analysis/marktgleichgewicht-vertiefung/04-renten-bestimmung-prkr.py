"""Check 04 – Konsumenten- und Produzentenrente berechnen und im Sachzusammenhang deuten.

Kernidee: KR = Zahlungsbereitschaft minus Umsatz, PR = Umsatz minus Angebotsbereitschaft; die Integrale wertet das CAS
mit den ungerundeten Werten von x_G und p_G aus. Gedeutet wird als Ersparnis bzw. Mehreinnahme.
Beispiel: Musterbeispiel des Checks (p_N(x) = 60e^(-0,05x), p_A(x) = 0,05x^2 + x + 10). Abweichung: Das
Marktgleichgewicht ist wie in der Trainingsaufgabe gegeben, statt es zu berechnen.
Farben: Zahlungsbereitschaft und KR blau, Angebotsbereitschaft und PR rose, Umsatz grau.
"""
import math

from manim import (
    BOLD,
    RIGHT,
    UP,
    UR,
    DOWN,
    Create,
    DashedLine,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    Rectangle,
    ReplacementTransform,
    VGroup,
    Write,
)

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, zeichnen
from mcvideo.theme import BLAU, GRAPH, ROSE, TEXT_LEISE

X_MAX, Y_MAX = 26, 66


def p_n(x):
    return 60 * math.exp(-0.05 * x)


def p_a(x):
    return 0.05 * x**2 + x + 10


def loese(f, a, b):
    """Nullstelle von f in [a; b] (Bisektion), anstelle des CAS."""
    for _ in range(200):
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return (a + b) / 2


X_G = loese(lambda x: p_n(x) - p_a(x), 0, 30)
P_G = p_n(X_G)
UMSATZ = X_G * P_G
ZAHLUNG = 1200 * (1 - math.exp(-0.05 * X_G))           # Integral von p_N über [0; x_G]
ANGEBOT = 0.05 / 3 * X_G**3 + X_G**2 / 2 + 10 * X_G      # Integral von p_A über [0; x_G]
KR, PR = ZAHLUNG - UMSATZ, UMSATZ - ANGEBOT
assert f"{X_G:.2f}" == "12.97" and f"{P_G:.2f}" == "31.37" and f"{UMSATZ:.2f}" == "406.83"
assert f"{ZAHLUNG:.2f}" == "572.51" and f"{ANGEBOT:.2f}" == "250.08"
assert f"{KR:.2f}" == "165.68" and f"{PR:.2f}" == "156.75"
A_ENDE = loese(lambda x: p_a(x) - (Y_MAX - 4), 0, 40)


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def kette(name: str, ansatz: str, zahlen: str, wert: str):
    """Rechnung in drei Zeilen: Name = Ansatz, ≈ Zahlen, ≈ Wert; die Gleichheitszeichen stehen untereinander."""
    zeilen = [formel(name, "=", ansatz, groesse=46), formel(r"\phantom{" + name + "}", r"\approx", zahlen, groesse=46),
              formel(r"\phantom{" + name + "}", r"\approx", wert, groesse=46)]
    block = VGroup(*zeilen).arrange(DOWN, buff=0.3)
    for zeile in zeilen[1:]:
        zeile.shift((zeilen[0][1].get_x() - zeile[1].get_x()) * RIGHT)
    return block


def ge(zeile):
    return reihe(zeile, text("GE", groesse=30, farbe=TEXT_LEISE), abstand=0.15, grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        self.add(self.buehne(hoehe=3.8))
        achsen = self.achsen(
            x=(0, X_MAX, 2), y=(0, Y_MAX, 10), x_zahlen=(5, 10, 15, 20, 25), y_zahlen=(20, 40, 60), namen=("x", "p"),
        )
        kurve_n = achsen.plot(p_n, x_range=[0, X_MAX - 0.5], color=GRAPH, stroke_width=5).set_z_index(2)
        kurve_a = achsen.plot(p_a, x_range=[0, A_ENDE], color=GRAPH, stroke_width=5).set_z_index(2)
        preis = achsen.plot(lambda x: P_G, x_range=[0, X_G])
        name_n = formel("p_N", groesse=36).next_to(achsen.c2p(21, p_n(21)), UP, buff=0.1)
        name_a = formel("p_A", groesse=36).next_to(achsen.c2p(A_ENDE, p_a(A_ENDE)), RIGHT, buff=0.12)
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=GRAPH, radius=0.1).set_z_index(3)
        linie_x = DashedLine(achsen.c2p(X_G, 0), ort_g, color=TEXT_LEISE, stroke_width=3, dash_length=0.1)
        linie_y = DashedLine(achsen.c2p(0, P_G), ort_g, color=TEXT_LEISE, stroke_width=3, dash_length=0.1)
        self.add(achsen)

        kopf = self.kopf(r"p_N(x)=60e^{-0{,}05x},\quad p_A(x)=0{,}05x^2+x+10")
        self.einstieg(
            "Wie berechnest du", "die Renten?",
            zusatz="(Konsumenten- und Produzentenrente)",
            bild=[*zeichnen(kurve_n), FadeIn(name_n), *zeichnen(kurve_a), FadeIn(name_a)],
            kopf=kopf,
        )

        # ---------- Gleichgewicht und Umsatz ----------
        unten_links = achsen.c2p(0, 0)
        umsatz = Rectangle(
            width=ort_g[0] - unten_links[0], height=ort_g[1] - unten_links[1],
            stroke_width=0, fill_color=TEXT_LEISE, fill_opacity=0.35,
        ).move_to((unten_links + ort_g) / 2)
        start = self.tafel(
            titel("Marktgleichgewicht"),
            reihe(formel(r"x_G\approx 12{,}97", groesse=48), text("ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15,
                  grundlinie=True),
            reihe(formel(r"p_G\approx 31{,}37", groesse=48), text("GE/ME", groesse=30, farbe=TEXT_LEISE), abstand=0.15,
                  grundlinie=True),
            leise("Umsatz"),
            ge(formel(r"x_G\cdot p_G\approx 406{,}83", groesse=48)),
            abstand=0.45,
        )
        with self.sprich(
            "Das Marktgleichgewicht liegt bei etwa 12,97 ME und 31,37 GE pro ME. "
            "Der Umsatz, x G mal p G, ist etwa 406,83 GE."
        ):
            self.play(auftritt(start[0]), GrowFromCenter(punkt_g), Create(linie_x), Create(linie_y), run_time=0.8)
            self.play(auftritt(start[1]), auftritt(start[2]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(umsatz), auftritt(start[3]), Write(start[4]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(start, shift=0.25 * UP), run_time=0.4)

        # ---------- Konsumentenrente ----------
        unter_n = achsen.get_area(kurve_n, x_range=(0, X_G), color=BLAU, opacity=0.35)
        kr = achsen.get_area(kurve_n, x_range=(0, X_G), bounded_graph=preis, color=BLAU, opacity=0.45)
        rechnung_kr = kette("KR", r"\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G", r"572{,}51-406{,}83", r"165{,}68")
        rechnung_kr[0][0].set_color(BLAU)
        rechnung_kr[2][2].set_color(BLAU)
        kr_tafel = self.tafel(
            titel("Konsumentenrente"),
            leise("Zahlungsbereitschaft minus Umsatz"),
            rechnung_kr,
            abstand=0.45,
        )
        with self.sprich(
            "Konsumentenrente: Zahlungsbereitschaft minus Umsatz. Das Integral über p N von 0 bis x G liefert das CAS, "
            "mit den ungerundeten Werten: 572,51. Minus Umsatz sind das etwa 165,68 GE."
        ):
            self.play(auftritt(kr_tafel[0]), auftritt(kr_tafel[1]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(Write(rechnung_kr[0]), FadeOut(umsatz), FadeIn(unter_n), run_time=1.0)
            self.warte_bis(0.5)
            self.play(Write(rechnung_kr[1]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(ReplacementTransform(unter_n, kr), Write(rechnung_kr[2]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(kr_tafel, shift=0.25 * UP), run_time=0.4)

        # ---------- Produzentenrente ----------
        pr = achsen.get_area(kurve_a, x_range=(0, X_G), bounded_graph=preis, color=ROSE, opacity=0.45)
        rechnung_pr = kette("PR", r"x_G\cdot p_G-\int_0^{x_G}p_A(x)\,dx", r"406{,}83-250{,}08", r"156{,}75")
        rechnung_pr[0][0].set_color(ROSE)
        rechnung_pr[2][2].set_color(ROSE)
        pr_tafel = self.tafel(
            titel("Produzentenrente"),
            leise("Umsatz minus Angebotsbereitschaft"),
            rechnung_pr,
            abstand=0.45,
        )
        with self.sprich(
            "Produzentenrente: Umsatz minus Angebotsbereitschaft, also minus das Integral über p A. "
            "Das sind etwa 156,75 GE."
        ):
            self.play(auftritt(pr_tafel[0]), auftritt(pr_tafel[1]), run_time=0.6)
            self.warte_bis(0.2)
            self.play(Write(rechnung_pr[0]), run_time=1.0)
            self.warte_bis(0.55)
            self.play(Write(rechnung_pr[1]), run_time=0.8)
            self.warte_bis(0.75)
            self.play(FadeIn(pr), Write(rechnung_pr[2]), run_time=0.9)
        self.wait(0.3)
        self.play(FadeOut(pr_tafel, shift=0.25 * UP), run_time=0.4)

        # ---------- Deutung ----------
        def block(kopfzeile, *zeilen):
            return VGroup(kopfzeile, *zeilen).arrange(DOWN, buff=0.14)

        deutung = self.tafel(
            titel("Deutung"),
            block(
                reihe(formel(r"KR\approx 165{,}68", groesse=46, farbe=BLAU), text("GE", groesse=30, farbe=TEXT_LEISE),
                      abstand=0.15, grundlinie=True),
                text("Ersparnis aller Konsumenten,", groesse=34),
                reihe(text("die mehr als", groesse=34), formel("p_G", groesse=44), text("gezahlt hätten", groesse=34),
                      abstand=0.15, grundlinie=True),
            ),
            block(
                reihe(formel(r"PR\approx 156{,}75", groesse=46, farbe=ROSE), text("GE", groesse=30, farbe=TEXT_LEISE),
                      abstand=0.15, grundlinie=True),
                text("Mehreinnahme aller Produzenten,", groesse=34),
                text("die auch billiger verkauft hätten", groesse=34),
            ),
            abstand=0.5,
        )
        with self.sprich(
            "Die Konsumentenrente ist die Ersparnis aller, die mehr als p G gezahlt hätten. "
            "Die Produzentenrente ist die Mehreinnahme aller, die auch billiger verkauft hätten."
        ):
            self.play(auftritt(deutung[0]), auftritt(deutung[1]), run_time=0.8)
            self.warte_bis(0.5)
            self.play(auftritt(deutung[2]), run_time=0.8)
        self.wait(0.5)
        self.play(FadeOut(deutung, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        punkte = aufzaehlung(
            (formel("KR", groesse=46, farbe=BLAU), formel(r"\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G", groesse=44)),
            (formel("PR", groesse=46, farbe=ROSE), formel(r"x_G\cdot p_G-\int_0^{x_G}p_A(x)\,dx", groesse=44)),
            (text("CAS", groesse=34), text("mit ungerundeten Werten", groesse=34)),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Konsumentenrente ist Zahlungsbereitschaft minus Umsatz, Produzentenrente ist Umsatz "
            "minus Angebotsbereitschaft. Die Integrale rechnet das CAS mit den ungerundeten Werten."
        ):
            for z, beginn in zip(punkte, (0.05, 0.35, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
