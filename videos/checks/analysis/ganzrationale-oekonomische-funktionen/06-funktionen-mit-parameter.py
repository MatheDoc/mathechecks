"""Check 06 – Parameter ökonomischer Funktionen aus Bedingungen bestimmen und ihren Einfluss beurteilen.

Kernidee: Mit dem Parameter rechnest du wie mit einer Zahl. Ist eine Menge vorgegeben, kommt sie für x hinein und
gelöst wird nach a. Den Einfluss zeigt der Graph von G: Liegt er bei größerem a höher oder tiefer?
Beispiel: Musterbeispiel des Checks (Monopol, p(x)=-8x+108, K_a(x)=0,5x^3-6x^2+ax+48, 24<=a<=72): G_a'(5)=0 ergibt
a=50,5, G_a(6)=420-6a ergibt a=70 (Gewinn für a<70), der Übergang bei 4 ME hängt nicht von a ab.
Didaktisch reduziert: Kennzahl als Term in a nur in der Kurzfassung; Kennzahl für festen Parameterwert,
Parameter im Höchstpreis und die Polypol-Variante fehlen bewusst.
"""
import numpy as np
from manim import (
    BOLD,
    DOWN,
    LEFT,
    RIGHT,
    UP,
    Create,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    Transform,
    ValueTracker,
    VGroup,
    Write,
    always_redraw,
)

from mcvideo import (
    Dezimalzahl,
    MCSzene,
    auftritt,
    aufzaehlung,
    formel,
    legende,
    lichtpunkt,
    reihe,
    schein,
    text,
    welle,
)
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MIN, Y_MAX = 11, -100, 300
A_MIN, A_MAX = 24, 72


def g(x, a):
    return -0.5 * x**3 - 2 * x**2 + (108 - a) * x - 48


def x_gmax(a):
    return (-4 + (664 - 6 * a) ** 0.5) / 3


def ende(a):
    """Rechter Rand des Graphen: G_a erreicht dort den unteren Rand des Koordinatensystems."""
    w = max(r.real for r in np.roots([-0.5, -2, 108 - a, -48 - Y_MIN]) if abs(r.imag) < 1e-9)
    return min(w, X_MAX)


assert abs(-1.5 * 25 - 20 + 108 - 50.5) < 1e-9 and abs(g(5, 50.5) - 127) < 1e-9 and -3 * 5 - 4 == -19
assert all(abs(g(6, a) - (420 - 6 * a)) < 1e-9 for a in (0, 1, 30))
assert abs(g(6, 70)) < 1e-9 and abs(g(6, 30) - 240) < 1e-9
assert abs(x_gmax(30) - 6) < 1e-9 and abs(x_gmax(68) - 4) < 1e-9 and abs(g(4, 68) - 48) < 1e-9


def titel(inhalt: str):
    return text(inhalt, groesse=44, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 36):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 50):
    return formel(*tex, groesse=groesse)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(Y_MIN, Y_MAX, 25), x_zahlen=(2, 4, 6, 8, 10), y_zahlen=(-50, 50, 100, 150, 200, 250),
        )

        def kurve(a):
            return achsen.plot(lambda x: g(x, a), x_range=[0, ende(a)], color=GRAPH, stroke_width=5)

        def name(a, tex):
            return formel(tex, groesse=38).next_to(achsen.c2p(x_gmax(a), g(x_gmax(a), a)), UP, buff=0.15)

        graph = kurve(30)
        glanz = schein(graph)
        name_g = name(30, "G_{30}")
        kopf = self.kopf(r"K_a(x)=0{,}5x^3-6x^2+", r"a", r"x+48")
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie bestimmst du den Einfluss", "eines Parameters?",
            zusatz="(bei ganzrationalen ökonomischen Funktionen)",
            sprechtext="Wie bestimmst du den Einfluss eines Parameters bei ganzrationalen ökonomischen Funktionen?",
            bild=[*[Create(linie) for linie in glanz], Create(graph), lichtpunkt(graph.copy()), FadeIn(name_g)],
            kopf=kopf,
        )

        # ---------- Rechnen mit dem Parameter ----------
        start = self.tafel(
            leise("Kosten hängen vom Rohstoffpreis ab"),
            rechnung(r"p(x)=-8x+108"),
            rechnung(r"G_a(x)=E(x)-K_a(x)"),
            rechnung(r"G_a(x)=-0{,}5x^3-2x^2+", r"(108-a)", r"x-48"),
            rechnung(r"G_a'(x)=-1{,}5x^2-4x+", r"108-a"),
            abstand=0.4,
        )
        with self.sprich(
            "Ein Monopolist, dessen Kosten vom Rohstoffpreis abhängen: "
            "In K steht statt einer Zahl der Parameter a."
        ):
            self.play(auftritt(start[0]), Write(start[1]), run_time=0.9)
            self.warte_bis(0.6)
            self.play(welle(kopf[1].get_center(), HERVOR), run_time=0.8)
        with self.sprich(
            "Mit a rechnen wir wie mit einer Zahl. Abgeleitet wird nach x: "
            "Aus 108 minus a mal x wird 108 minus a."
        ):
            self.play(Write(start[2]), run_time=0.8)
            self.play(Write(start[3]), run_time=1.0)
            self.warte_bis(0.45)
            self.play(start[3][1].animate.set_color(HERVOR), run_time=0.4)
            self.play(Write(start[4][0]), run_time=0.7)
            self.play(Write(start[4][1].set_color(HERVOR)), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(start, shift=0.25 * UP), run_time=0.4)

        # ---------- Gewinnmaximale Menge vorgegeben ----------
        ort_max = achsen.c2p(5, 127)
        punkt_max = Dot(ort_max, color=HERVOR, radius=0.12).set_z_index(3)
        linie_5 = self.senkrechte(achsen, 5)
        maximum = self.tafel(
            titel("Gewinnmaximale Menge 5 ME"),
            rechnung(r"G_a'(5)=0"),
            rechnung(r"-1{,}5\cdot 5^2-4\cdot 5+108-a=0"),
            rechnung(r"a=", r"50{,}5"),
            reihe(formel(r"G_a''(5)=-19<0", groesse=46), leise("Maximum", 34), abstand=0.3, grundlinie=True),
            abstand=0.38,
        )
        maximum[3][1].set_color(HERVOR)
        with self.sprich(
            "Die gewinnmaximale Menge soll 5 ME sein. Die 5 setzen wir für x ein und lösen nach a auf."
        ):
            self.play(auftritt(maximum[0]), Create(linie_5), run_time=0.7)
            self.warte_bis(0.4)
            self.play(Write(maximum[1]), run_time=0.8)
            self.warte_bis(0.7)
            self.play(Write(maximum[2]), run_time=1.0)
        with self.sprich(
            "Das ergibt a gleich 50,5. G zwei Strich ist dort negativ, also ein Maximum."
        ):
            self.play(
                Write(maximum[3]), Transform(graph, kurve(50.5)), Transform(name_g, name(50.5, "G_{50{,}5}")),
                FadeOut(glanz), run_time=1.2,
            )
            self.play(GrowFromCenter(punkt_max), welle(ort_max, HERVOR), run_time=0.6)
            self.warte_bis(0.55)
            self.play(auftritt(maximum[4]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(maximum, shift=0.25 * UP), FadeOut(punkt_max), FadeOut(linie_5), run_time=0.4)

        # ---------- Weder Gewinn noch Verlust ----------
        ort_null = achsen.c2p(6, 0)
        punkt_null = Dot(ort_null, color=HERVOR, radius=0.12).set_z_index(3)
        null = self.tafel(
            titel("Weder Gewinn noch Verlust"),
            leise("bei 6 ME"),
            rechnung(r"G_a(6)=-0{,}5\cdot 6^3-2\cdot 6^2+(108-a)\cdot 6-48", groesse=40),
            rechnung(r"G_a(6)=420-6a=0"),
            rechnung(r"a=", r"70"),
            reihe(leise("Gewinn bei 6 ME für"), formel(r"a<70", groesse=50, farbe=HERVOR), abstand=0.25,
                  grundlinie=True),
            abstand=0.36,
        )
        null[4][1].set_color(HERVOR)
        with self.sprich(
            "Bei 6 ME soll weder Gewinn noch Verlust entstehen: "
            "G a von 6 gleich 420 minus 6 a gleich 0, also a gleich 70."
        ):
            self.play(auftritt(null[0]), auftritt(null[1]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(Write(null[2]), run_time=1.1)
            self.warte_bis(0.5)
            self.play(Write(null[3]), run_time=0.9)
            self.warte_bis(0.8)
            self.play(
                Write(null[4]), Transform(graph, kurve(70)), Transform(name_g, name(70, "G_{70}")),
                GrowFromCenter(punkt_null), run_time=1.1,
            )
        with self.sprich(
            "Gewinn gibt es dort also nur für a kleiner als 70."
        ):
            self.play(welle(ort_null, HERVOR), run_time=0.7)
            self.warte_bis(0.3)
            self.play(auftritt(null[5]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(null, shift=0.25 * UP), FadeOut(punkt_null), run_time=0.4)

        # ---------- Einfluss: a wird größer ----------
        anteil = ValueTracker(0.001)  # Anteil am Parameterbereich, bleibt zwischen 0 und 1 (Randprüfung)

        def a_wert():
            return A_MIN + (A_MAX - A_MIN) * anteil.get_value()

        schar = always_redraw(lambda: kurve(a_wert()))
        hoch = always_redraw(
            lambda: Dot(achsen.c2p(x_gmax(a_wert()), g(x_gmax(a_wert()), a_wert())), color=HERVOR, radius=0.12)
            .set_z_index(3)
        )
        anzeige_a = formel(r"a=", groesse=44)
        zahl_a = Dezimalzahl(A_MIN, stellen=0, font_size=44, color=HERVOR)
        zahl_a.add_updater(lambda z: z.set_value(a_wert()))
        schild = VGroup(anzeige_a, zahl_a).arrange(RIGHT, buff=0.12)
        schild.next_to(achsen.c2p(X_MAX, Y_MAX), DOWN + LEFT, buff=0.2)
        zahl_a.add_updater(lambda z: z.next_to(anzeige_a, RIGHT, buff=0.12))
        fix = Dot(achsen.c2p(0, -48), color=GRAPH, radius=0.11).set_z_index(3)

        einfluss = self.tafel(
            titel("Einfluss: a wird größer"),
            leise("Kosten steigen, Graph von G sinkt"),
            legende(
                (text("gewinnmaximale Menge", groesse=40), text("Abnahme", groesse=40, farbe=HERVOR)),
                (text("maximaler Gewinn", groesse=40), text("Abnahme", groesse=40, farbe=HERVOR)),
                (text("Gewinnzone", groesse=40), text("kleiner", groesse=40, farbe=HERVOR)),
                (text("Fixkosten", groesse=40), text("keine Änderung", groesse=40, farbe=HERVOR)),
                abstand=0.34,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Und wenn a größer wird? Die Kosten steigen, der Graph von G sinkt, "
            "der Hochpunkt wandert nach links unten."
        ):
            self.play(
                FadeOut(graph), FadeOut(name_g), FadeIn(schar), FadeIn(hoch), FadeIn(schild),
                auftritt(einfluss[0]), run_time=0.8,
            )
            self.warte_bis(0.25)
            self.play(auftritt(einfluss[1]), run_time=0.5)
            self.play(anteil.animate.set_value(0.999), run_time=3.0)
        with self.sprich(
            "Gewinnmaximale Menge und maximaler Gewinn nehmen ab, die Gewinnzone wird kleiner. "
            "Nur die Fixkosten bleiben."
        ):
            for zeile, beginn in zip(einfluss[2], (0.0, 0.3, 0.55, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.2 * UP), run_time=0.5)
            self.play(GrowFromCenter(fix), welle(fix.get_center(), HERVOR), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(einfluss, shift=0.25 * UP), run_time=0.4)

        ohne = self.tafel(
            titel("Kennzahl ohne a"),
            rechnung(r"K_a''(x)=3x-12=0"),
            reihe(formel(r"x=", r"4", groesse=54), leise("ME", 34), abstand=0.2, grundlinie=True),
            leise("Übergang degressiv → progressiv"),
            text("keine Änderung", groesse=38, farbe=HERVOR),
            abstand=0.4,
        )
        ohne[2][0][1].set_color(HERVOR)
        with self.sprich(
            "Und der Übergang zum progressiven Kostenwachstum? "
            "In K a zwei Strich kommt a nicht vor: Er bleibt bei 4 ME."
        ):
            self.play(auftritt(ohne[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(ohne[1]), run_time=1.0)
            self.warte_bis(0.6)
            self.play(Write(ohne[2]), run_time=0.7)
            self.warte_bis(0.8)
            self.play(auftritt(ohne[3]), auftritt(ohne[4]), run_time=0.6)
        self.wait(0.3)
        zahl_a.clear_updaters()
        self.play(
            FadeOut(ohne, shift=0.25 * UP), FadeOut(schar), FadeOut(hoch), FadeOut(schild), FadeOut(fix),
            run_time=0.4,
        )

        # ---------- Kurzfassung ----------
        def punkt(stichwort: str, inhalt: str):
            return VGroup(
                text(stichwort, groesse=40, gewicht=BOLD),
                text(inhalt, groesse=36, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.14, aligned_edge=LEFT)

        punkte = aufzaehlung(
            punkt("Menge vorgegeben", "für x einsetzen, nach a auflösen"),
            punkt("Kennzahl in Abhängigkeit von a", "nach x auflösen, a bleibt stehen"),
            punkt("Einfluss", "liegt der Graph höher oder tiefer?"),
            abstand=0.6,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Menge vorgegeben? Für x einsetzen, nach a auflösen. "
            "Kennzahl in Abhängigkeit von a? Nach x auflösen, a bleibt stehen. "
            "Und beim Einfluss: Liegt der Graph höher oder tiefer?"
        ):
            for z, beginn in zip(punkte, (0.03, 0.38, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
