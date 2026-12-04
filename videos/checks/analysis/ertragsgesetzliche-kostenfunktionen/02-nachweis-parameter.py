"""Check 02 – Prüfen, für welche Parameter eine Funktionenschar ertragsgesetzlich ist.

Kernidee: Die vier Kriterien kurz durchgehen; Fixkosten, Leitkoeffizient und Wendestelle hängen meist nicht vom
Parameter ab. Es entscheidet die Monotonie: pq-Formel mit Parameter, Term unter der Wurzel höchstens 0, Ungleichung in a.
Beispiel: Musterbeispiel des Checks, K_a(x)=x^3-9x^2+ax+60 (a >= 27). Zusatzfall „Parameter vor x²“ mit
K_a(x)=x^3-ax^2+27x+80 (Schar Q- des Trainings, 0 < a <= 9). Die Scharen mit a²·x (zwei Grenzen) und „für kein a“
fehlen bewusst; die Kurzfassung nennt nur „quadratisch: beide Grenzen“.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, AnimationGroup, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Transform, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, lichtpunkt, reihe, text, untereinander, welle
from mcvideo.theme import GRAPH, GRUEN, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 7, 260
LEISE = 0.25


def k(x, a):
    return x**3 - 9 * x**2 + a * x + 60


def q(x, a):
    return x**3 - a * x**2 + 27 * x + 80


# Zahlen nachgerechnet
assert k(3, 27) == 87 and k(1, 15) == 67 and k(5, 15) == 35
assert all(abs((3 * x * x - 18 * x + 27)) < 1e-9 for x in (3,))           # K_27' = 3(x-3)^2
assert 9 - 27 / 3 == 0 and q(3, 9) == 107                                  # Grenze a = 27; Sattelpunkt von q_9
assert all(3 * x * x - 18 * x + 27 >= 0 for x in range(-5, 10))


def titel(inhalt: str, farbe: str | None = None):
    t = text(inhalt, groesse=46, gewicht=BOLD)
    if farbe:
        t.set_color(farbe)
    return t


def leise(inhalt: str, groesse: float = 34):
    return text(inhalt, groesse=groesse, farbe=TEXT_LEISE)


def rechnung(*tex: str, groesse: float = 48):
    return formel(*tex, groesse=groesse)


def haken():
    return formel(r"\checkmark", groesse=44, farbe=GRUEN)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 50), x_zahlen=(1, 2, 3, 4, 5, 6, 7), y_zahlen=(50, 100, 150, 200, 250),
        )
        self.achsen_ = achsen

        def kurve(f, a):
            return achsen.plot(lambda x: f(x, a), x_range=[0, X_MAX], color=GRAPH, stroke_width=5)

        self.kurven = {a: kurve(k, a) for a in (15, 27, 40)}
        self.namen = {
            a: formel(f"K_{{{a}}}", groesse=36).next_to(achsen.c2p(6.2, k(6.2, a)), UP, buff=0.15).shift(0.2 * LEFT)
            for a in (15, 27, 40)
        }
        kopf = self.kopf(r"K_a(x)=x^3-9x^2+", r"a", r"x+60")
        self.add(self.buehne(), achsen)

        bild = []
        for a in (15, 27, 40):
            bild += [Create(self.kurven[a]), lichtpunkt(self.kurven[a].copy()), FadeIn(self.namen[a])]
        self.einstieg(
            "Für welche Parameter ist eine", "Kostenfunktion ertragsgesetzlich?",
            sprechtext="Für welche Parameter ist eine Kostenfunktion ertragsgesetzlich?",
            bild=bild,
            kopf=kopf,
        )

        # ---------- Alle Kriterien kurz ----------
        def zeile(name: str, tex: str):
            return reihe(text(name, groesse=36), rechnung(tex, groesse=44), haken(), abstand=0.25, grundlinie=True)

        kriterien = self.tafel(
            titel("Ertragsgesetzlich?"),
            zeile("Leitkoeffizient", r"1>0"),
            zeile("Fixkosten", r"K_a(0)=60>0"),
            zeile("Wendestelle", r"x_w=3>0"),
            reihe(text("monoton wachsend", groesse=36, farbe=HERVOR), text("?", groesse=36, farbe=HERVOR),
                  abstand=0.1),
            abstand=0.32,
        )
        haken_ = [z[2] for z in kriterien[1:4]]
        for h in haken_:
            h.set_opacity(0)
        with self.sprich(
            "Zuerst die vier Kriterien. Leitkoeffizient 1 und Fixkosten 60 sind positiv, "
            "und die Wendestelle liegt bei 3, ganz ohne a. Offen ist nur die Monotonie."
        ):
            self.play(auftritt(kriterien[0]), run_time=0.5)
            for z, h, beginn in zip(kriterien[1:4], haken_, (0.15, 0.3, 0.5)):
                self.warte_bis(beginn)
                self.play(auftritt(z[:2]), h.animate.set_opacity(1), run_time=0.5)
            self.warte_bis(0.8)
            self.play(auftritt(kriterien[4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(VGroup(kriterien, *haken_), shift=0.25 * UP), run_time=0.4)

        # ---------- Monotonie: pq-Formel mit Parameter ----------
        mono = self.tafel(
            titel("Monotonie"),
            untereinander(
                rechnung(r"3x^2-18x+a", "=", r"0"),
                rechnung(r"x^2-6x+\tfrac{a}{3}", "=", r"0"),
                rechnung(r"x_{1,2}", "=", r"3\pm\sqrt{", r"9-\tfrac{a}{3}", r"}"),
                abstand=0.35,
            ),
            abstand=0.4,
        )
        z1, z2, z3 = mono[1]
        with self.sprich(
            "Für die Monotonie suchen wir Extremstellen: K a Strich gleich 0, durch 3 teilen, pq-Formel: "
            "3 plus minus Wurzel aus 9 minus a Drittel."
        ):
            self.play(auftritt(mono[0]), run_time=0.5)
            self.warte_bis(0.15)
            self.play(Write(z1), run_time=0.9)
            self.warte_bis(0.4)
            self.play(Write(z2), run_time=0.9)
            self.warte_bis(0.6)
            self.play(Write(z3), run_time=1.1)
            self.play(z3[3].animate.set_color(HERVOR), run_time=0.4)
        self.wait(0.3)

        # ---------- Bedingung ----------
        ziel = z3.copy()
        bedingung = self.tafel(
            ziel,
            leise("keine Extremstellen:"),
            VGroup(
                rechnung(r"9-\tfrac{a}{3}", r"\leq", r"0"),
                rechnung(r"a", r"\geq", r"27"),
            ).arrange(DOWN, buff=0.35),
            abstand=0.4,
        )
        u1, u2 = bedingung[2]
        u2.shift((u1[1].get_x() - u2[1].get_x()) * RIGHT)
        u1[0].set_color(HERVOR)
        u2.set_color(HERVOR)
        self.play(FadeOut(VGroup(mono[0], z1, z2), shift=0.25 * UP), Transform(z3, ziel), run_time=0.5)
        oben = z3
        ort_s = achsen.c2p(3, k(3, 27))
        sattel = Dot(ort_s, color=HERVOR, radius=0.12).set_z_index(3)
        with self.sprich(
            "Keine Extremstellen heißt: Der Term unter der Wurzel ist höchstens 0. "
            "Das ergibt a größer gleich 27. Bei 27 gibt es einen Sattelpunkt, die Kosten steigen trotzdem."
        ):
            self.play(auftritt(bedingung[1]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(u1), run_time=0.9)
            self.warte_bis(0.45)
            self.play(Write(u2), self.fokus(27), run_time=0.9)
            self.warte_bis(0.7)
            self.play(GrowFromCenter(sattel), welle(ort_s, HERVOR), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(VGroup(oben, bedingung[1], u1, u2), shift=0.25 * UP), FadeOut(sattel), run_time=0.4)

        # ---------- Parameter vor x² ----------
        kopf_q = self.kopf(r"K_a(x)=x^3-", r"a", r"x^2+27x+80")
        neu = {15: kurve(q, 12), 27: kurve(q, 9)}
        namen_neu = {
            15: formel("K_{12}", groesse=36).next_to(achsen.c2p(5.6, q(5.6, 12)), UP, buff=0.2),
            27: formel("K_{9}", groesse=36).next_to(achsen.c2p(6.2, q(6.2, 9)), UP, buff=0.15).shift(0.2 * LEFT),
        }
        quad = self.tafel(
            titel("Parameter vor x²"),
            rechnung(r"x_{1,2}=\tfrac{a}{3}\pm\sqrt{", r"\tfrac{a^2}{9}-9", r"}", groesse=46),
            reihe(rechnung(r"a^2\leq 81", groesse=46), leise("also"), rechnung(r"-9\leq a\leq 9", groesse=46),
                  abstand=0.3, grundlinie=True),
            reihe(leise("Wendestelle"), rechnung(r"x_w=\tfrac{a}{3}>0", groesse=46), leise("also"),
                  rechnung(r"a>0", groesse=46), abstand=0.25, grundlinie=True),
            rechnung(r"0<a\leq 9", groesse=56),
            abstand=0.35,
        )
        quad[1][1].set_color(HERVOR)
        quad[4].set_color(HERVOR)
        ort_q = achsen.c2p(3, q(3, 9))
        sattel_q = Dot(ort_q, color=HERVOR, radius=0.12).set_z_index(3)
        with self.sprich(
            "Steht a vor x Quadrat, wird die Ungleichung quadratisch: a Quadrat höchstens 81, "
            "also zwischen minus 9 und 9."
        ):
            self.play(
                Transform(kopf, kopf_q), FadeOut(self.kurven[40]), FadeOut(self.namen[40]),
                *[Transform(self.kurven[a], neu[a]) for a in (15, 27)],
                *[Transform(self.namen[a], namen_neu[a]) for a in (15, 27)],
                auftritt(quad[0]), run_time=1.2,
            )
            del self.kurven[40], self.namen[40]
            self.play(self.fokus(27), Write(quad[1]), run_time=1.0)
            self.warte_bis(0.6)
            self.play(auftritt(quad[2]), GrowFromCenter(sattel_q), welle(ort_q, HERVOR), run_time=0.7)
        with self.sprich(
            "Jetzt hängt auch die Wendestelle a Drittel von a ab und muss positiv sein. "
            "Bleibt: a größer 0 und höchstens 9."
        ):
            self.warte_bis(0.1)
            self.play(auftritt(quad[3]), run_time=0.6)
            self.warte_bis(0.65)
            self.play(auftritt(quad[4]), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(quad, shift=0.25 * UP), FadeOut(sattel_q), self.fokus(None), run_time=0.4)

        # ---------- Kurzfassung ----------
        def schrift(inhalt: str):
            return text(inhalt, groesse=34)

        punkte = kurzfassung(
            schrift("Kriterien ohne a abhaken"),
            reihe(rechnung(r"K_a'(x)=0", groesse=42), schrift("mit der pq-Formel"), abstand=0.2, grundlinie=True),
            reihe(schrift("Term unter der Wurzel"), rechnung(r"\leq 0", groesse=42), abstand=0.2, grundlinie=True),
            schrift("Ungleichung nach a lösen"),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Fixkosten, Leitkoeffizient und Wendestelle prüfen, K a Strich gleich 0 mit der pq-Formel, "
            "Term unter der Wurzel höchstens 0, Ungleichung lösen. Ist sie quadratisch, beachte beide Grenzen."
        ):
            for z, beginn in zip(punkte, (0.05, 0.3, 0.5, 0.65)):
                self.warte_bis(beginn)
                self.play(FadeIn(z, shift=0.3 * UP), run_time=0.5)
        self.wait(1.5)

    def fokus(self, a: int | None):
        """Hebt eine Kurve der Schar orange hervor und dämpft die übrigen; None zeigt alle weiß."""
        animationen = []
        for n, kurve in self.kurven.items():
            if a is None:
                animationen += [kurve.animate.set_stroke(color=GRAPH, opacity=1),
                                self.namen[n].animate.set_color(GRAPH).set_opacity(1)]
            elif n == a:
                animationen += [kurve.animate.set_stroke(color=HERVOR, opacity=1),
                                self.namen[n].animate.set_color(HERVOR).set_opacity(1)]
            else:
                animationen += [kurve.animate.set_stroke(opacity=LEISE), self.namen[n].animate.set_opacity(LEISE)]
        return AnimationGroup(*animationen)
