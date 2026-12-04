"""Check 01 – Eine Funktion auf einen ertragsgesetzlichen Kostenverlauf prüfen.

Kernidee: Vier Kriterien der Reihe nach abhaken. Leitkoeffizient und Fixkosten sieht man sofort, die Wendestelle ist
schnell gerechnet, entscheidend ist meist die Monotonie: Der Term unter der Wurzel der pq-Formel muss höchstens 0 sein.
Beispiel: Musterbeispiel des Checks, K(x)=0,5x^3-6x^2+30x+48 (dort K_5) und als Gegenfall g mit 15x statt 30x (dort K_3).
Negativer Leitkoeffizient und negativer y-Abschnitt nur als kurze Gegenbeispiele (Terme aus dem Training), die negative
Wendestelle nur genannt.
"""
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
    VGroup,
    Write,
)

from mcvideo import (
    MCSzene, auftritt, formel, kurzfassung, legende, lichtpunkt, reihe, schein, tabelle, text, welle, zeichnen,
)
from mcvideo.theme import GRAPH, GRUEN, HERVOR, ROSE, TEXT_LEISE

X_MAX, Y_MAX = 10, 260


def k(x):
    return 0.5 * x**3 - 6 * x**2 + 30 * x + 48


def g(x):
    return 0.5 * x**3 - 6 * x**2 + 15 * x + 48


# Zahlen nachgerechnet: K'' = 3x-12, K'(x)=0 <=> x^2-8x+20=0, g'(x)=0 <=> x^2-8x+10=0
assert k(4) == 104 and k(0) == 48 and k(10) == 248
assert 16 - 20 == -4 and 16 - 10 == 6
X_G1, X_G2 = 4 - 6**0.5, 4 + 6**0.5
assert abs(1.5 * X_G1**2 - 12 * X_G1 + 15) < 1e-9 and abs(1.5 * X_G2**2 - 12 * X_G2 + 15) < 1e-9


def titel(inhalt: str):
    return text(inhalt, groesse=46, gewicht=BOLD)


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 48, farbe: str | None = None):
    f = formel(*tex, groesse=groesse)
    if farbe:
        f.set_color(farbe)
    return f


def haken():
    return formel(r"\checkmark", groesse=44, farbe=GRUEN)


def kreuz():
    return formel(r"\times", groesse=48, farbe=ROSE)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 50), x_zahlen=(2, 4, 6, 8, 10), y_zahlen=(50, 100, 150, 200, 250),
        )
        self.achsen_ = achsen
        kurve_k = achsen.plot(k, x_range=[0, X_MAX], color=GRAPH, stroke_width=5)
        name_k = formel("K", groesse=40).next_to(achsen.c2p(X_MAX, k(X_MAX)), LEFT, buff=0.2)
        kurve_g = achsen.plot(g, x_range=[0, X_MAX], color=ROSE, stroke_width=5)
        name_g = formel("g", groesse=40, farbe=ROSE).next_to(achsen.c2p(X_MAX, g(X_MAX)), UP, buff=0.15)
        kopf = self.kopf(r"K(x)=", r"0{,}5", r"x^3-6x^2+30x+", r"48")
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie prüfst du, ob eine Kosten-", "funktion ertragsgesetzlich ist?",
            sprechtext="Wie prüfst du, ob eine Kostenfunktion ertragsgesetzlich ist?",
            bild=[*zeichnen(kurve_k), FadeIn(name_k)],
            kopf=kopf,
        )

        # ---------- Kriterien ----------
        zeichen = [r"a>0", r"K(0)>0", r"x_w>0", r"K'(x)\geq 0"]
        kriterien = self.tafel(
            titel("Ertragsgesetzlich?"),
            leise("ganzrational 3. Grades und"),
            legende(
                (rechnung(zeichen[0]), text("Leitkoeffizient positiv", groesse=34)),
                (rechnung(zeichen[1]), text("Fixkosten positiv", groesse=34)),
                (rechnung(zeichen[2]), text("Wendestelle positiv", groesse=34)),
                (rechnung(zeichen[3]), text("monoton wachsend", groesse=34)),
                abstand=0.32,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Ertragsgesetzlich heißt: Die Kosten steigen erst degressiv, dann progressiv. "
            "Das prüfen wir an vier Kriterien: dritter Grad mit positivem Leitkoeffizienten, "
            "positive Fixkosten, positive Wendestelle und monoton wachsend."
        ):
            self.play(auftritt(kriterien[0]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(kriterien[1]), auftritt(kriterien[2][0]), run_time=0.5)
            for zeile, beginn in zip(kriterien[2][1:], (0.6, 0.72, 0.85)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.4)
        self.wait(0.3)

        # Die Kriterien bleiben als kompakte Liste oben auf der Tafel stehen.
        liste = tabelle(
            *[(rechnung(zeichen[i], groesse=40), rechnung(zeichen[i + 1], groesse=40)) for i in (0, 2)],
            abstand=(1.6, 0.3),
        )
        self.oben_auf_tafel(liste)
        zellen = [VGroup(liste[0][0]), VGroup(liste[0][1]), VGroup(liste[1][0]), VGroup(liste[1][1])]
        self.play(
            FadeOut(kriterien[0], shift=0.25 * UP), FadeOut(kriterien[1], shift=0.25 * UP),
            *[FadeOut(zeile[1]) for zeile in kriterien[2]],
            *[Transform(zeile[0], zelle[0]) for zeile, zelle in zip(kriterien[2], zellen)],
            run_time=0.7,
        )
        self.remove(*[zeile[0] for zeile in kriterien[2]])
        self.add(*[zelle[0] for zelle in zellen])

        def abhaken(i: int, zeichen_neu=None):
            marke = (zeichen_neu or haken()).next_to(zellen[i][0], RIGHT, buff=0.2)
            return marke

        # ---------- Auf einen Blick ----------
        blick = self.tafel(
            reihe(text("Leitkoeffizient", groesse=36), rechnung(r"0{,}5>0", farbe=HERVOR), haken(), grundlinie=True),
            reihe(text("Fixkosten", groesse=36), rechnung(r"K(0)=48>0", farbe=HERVOR), haken(), grundlinie=True),
            leise("sonst sofort nicht ertragsgesetzlich:"),
            reihe(rechnung(r"K(x)=", r"-0{,}9", r"x^3\ldots", groesse=42), kreuz()),
            reihe(rechnung(r"K(x)=\ldots", r"-50", groesse=42), kreuz()),
            abstand=0.3,
            unter=liste,
        )
        blick[3][0][1].set_color(ROSE)
        blick[4][0][1].set_color(ROSE)
        h1, h2 = abhaken(0), abhaken(1)
        with self.sprich(
            "Die ersten beiden siehst du sofort: Leitkoeffizient 0,5 und Fixkosten 48, beide positiv. "
            "Steht vorne ein Minus oder hinten eine negative Zahl, bist du fertig: nicht ertragsgesetzlich."
        ):
            self.warte_bis(0.15)
            self.play(kopf[1].animate.set_color(HERVOR), auftritt(blick[0]), FadeIn(h1), run_time=0.6)
            self.warte_bis(0.32)
            self.play(kopf[3].animate.set_color(HERVOR), auftritt(blick[1]), FadeIn(h2), run_time=0.6)
            self.warte_bis(0.55)
            self.play(auftritt(blick[2]), auftritt(blick[3]), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(blick[4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(blick, shift=0.25 * UP), kopf[1].animate.set_color(GRAPH),
                  kopf[3].animate.set_color(GRAPH), run_time=0.4)

        # ---------- Wendestelle ----------
        ort_w = achsen.c2p(4, k(4))
        punkt_w = Dot(ort_w, color=HERVOR, radius=0.12).set_z_index(3)
        wende = self.tafel(
            titel("Wendestelle"),
            rechnung(r"K''(x)=3x-12=0"),
            reihe(rechnung(r"x_w=4>0", farbe=HERVOR), haken(), grundlinie=True),
            abstand=0.38,
            unter=liste,
        )
        h3 = abhaken(2)
        with self.sprich(
            "Wendestelle: K zwei Strich gleich 3x minus 12 gleich 0, also x gleich 4. "
            "Positiv, passt. Wäre sie negativ, gäbe es keine degressive Phase."
        ):
            self.play(auftritt(wende[0]), run_time=0.5)
            self.play(Write(wende[1]), run_time=1.0)
            self.warte_bis(0.35)
            self.play(auftritt(wende[2]), GrowFromCenter(punkt_w), welle(ort_w, HERVOR), FadeIn(h3), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(wende, shift=0.25 * UP), FadeOut(punkt_w), run_time=0.4)

        # ---------- Monotonie: zwei Fälle untereinander ----------
        start_k = rechnung(r"K'(x)=1{,}5x^2-12x+30=0", groesse=44)
        mono = self.tafel(
            reihe(formel("K:", groesse=44), rechnung(r"x^2-8x+20=0", groesse=44)),
            rechnung(r"x_{1,2}=4\pm\sqrt{16-20}=4\pm\sqrt{", r"-4", r"}", groesse=44),
            reihe(leise("keine Extremstellen: K steigt überall", groesse=32), haken(), abstand=0.15),
            reihe(formel("g:", groesse=44, farbe=ROSE), rechnung(r"x^2-8x+10=0", groesse=44)),
            rechnung(r"x_{1,2}=4\pm\sqrt{16-10}=4\pm\sqrt{", r"6", r"}", groesse=44),
            reihe(leise("Hoch- und Tiefpunkt: g fällt dazwischen", groesse=32), kreuz(), abstand=0.15),
            abstand=0.26,
            unter=liste,
        )
        mono[1][1].set_color(HERVOR)
        mono[4][1].set_color(ROSE)
        start_k.move_to(mono[0])
        haken_k, kreuz_g = mono[2][1], mono[5][1]
        h4 = abhaken(3)
        with self.sprich(
            "Entscheidend ist meist die Monotonie. K Strich gleich 0, durch 1,5 teilen, pq-Formel: "
            "4 plus minus Wurzel aus minus 4. Negativ unter der Wurzel, also keine Extremstellen: K steigt überall."
        ):
            self.play(Write(start_k), run_time=1.0)
            self.warte_bis(0.3)
            self.play(Transform(start_k, mono[0]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Write(mono[1]), run_time=1.2)
            self.warte_bis(0.68)
            self.play(welle(mono[1][1].get_center(), HERVOR), run_time=0.6)
            self.warte_bis(0.8)
            self.play(auftritt(mono[2]), FadeIn(h4), run_time=0.6)

        ort_hp, ort_tp = achsen.c2p(X_G1, g(X_G1)), achsen.c2p(X_G2, g(X_G2))
        punkte_g = VGroup(*[Dot(o, color=ROSE, radius=0.12).set_z_index(3) for o in (ort_hp, ort_tp)])
        with self.sprich(
            "Mit 15x statt 30x steht dort plus 6. Dann gibt es Hoch- und Tiefpunkt, "
            "und dazwischen fallen die Kosten: nicht ertragsgesetzlich."
        ):
            glanz_g = schein(kurve_g)
            self.play(*[Create(glanz) for glanz in glanz_g], Create(kurve_g), lichtpunkt(kurve_g.copy()), FadeIn(name_g), auftritt(mono[3]), run_time=1.2)
            self.play(Write(mono[4]), run_time=1.0)
            self.warte_bis(0.45)
            self.play(GrowFromCenter(punkte_g), welle(ort_tp, ROSE), auftritt(mono[5]), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(VGroup(start_k, *mono[1:]), shift=0.25 * UP),
                  FadeOut(kurve_g), FadeOut(glanz_g), FadeOut(name_g), FadeOut(punkte_g), run_time=0.5)

        # ---------- Ergebnis ----------
        fazit = self.tafel(
            text("Alle vier erfüllt:", groesse=40),
            text("ertragsgesetzlich", groesse=56, gewicht=BOLD, farbe=HERVOR),
            abstand=0.35,
            unter=liste,
        )
        with self.sprich("Unser K erfüllt alle vier Kriterien: ertragsgesetzlich."):
            self.play(welle(liste.get_center(), GRUEN), auftritt(fazit[0]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(auftritt(fazit[1]), run_time=0.6)
        self.wait(0.5)
        self.play(FadeOut(fazit, shift=0.25 * UP), FadeOut(liste), FadeOut(VGroup(h1, h2, h3, h4)),
                  *[FadeOut(zelle[0]) for zelle in zellen], run_time=0.4)

        # ---------- Kurzfassung ----------
        punkte = kurzfassung(
            reihe(text("Leitkoeffizient und", groesse=34), rechnung(r"K(0)", groesse=42),
                  text("positiv?", groesse=34), abstand=0.18, grundlinie=True),
            reihe(text("Wendestelle", groesse=34), rechnung(r"K''(x)=0", groesse=42),
                  text("positiv?", groesse=34), abstand=0.18, grundlinie=True),
            reihe(text("Monotonie: unter der Wurzel", groesse=34), rechnung(r"\leq 0", groesse=42, farbe=HERVOR),
                  text("?", groesse=34), abstand=0.15, grundlinie=True),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Leitkoeffizient und Fixkosten ansehen, Wendestelle berechnen, "
            "und für die Monotonie den Term unter der Wurzel prüfen: höchstens 0."
        ):
            for zeile, beginn in zip(punkte, (0.05, 0.35, 0.6)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)
