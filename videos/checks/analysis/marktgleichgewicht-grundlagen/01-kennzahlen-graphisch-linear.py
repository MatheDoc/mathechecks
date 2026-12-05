"""Check 01 – Kennzahlen des Marktgleichgewichts graphisch bestimmen (linear).

Kernidee: Jede Kennzahl ist ein besonderer Punkt einer der beiden Geraden. Erst fragen „auf welcher Geraden?“, dann das
Merkmal ablesen: y-Achsenabschnitt, Nullstelle oder Schnittpunkt; bei Mengen den x-Wert, bei Preisen den y-Wert.
Beispiel: Musterbeispiel des Checks (p_N(x) = -2x + 42, p_A(x) = 1,5x + 14), ohne den Umsatz im Marktgleichgewicht,
den das Training nicht abfragt.
Farben: Geraden weiß mit Namen, die besprochene hell, die andere gedämpft; die Kennzahl orange.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, UR, AnimationGroup, Create, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, VGroup

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, legende, reihe, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, TEXT_LEISE

X_MAX, Y_MAX = 22.5, 47
LEISE = 0.25


def p_n(x):
    return -2 * x + 42


def p_a(x):
    return 1.5 * x + 14


X_S, X_G, P_G = 21, 8, 26
assert p_n(0) == 42 and p_a(0) == 14 and p_n(X_S) == 0
assert p_n(X_G) == p_a(X_G) == P_G
A_ENDE = (Y_MAX - 1.5 - 14) / 1.5  # Angebotsgerade endet knapp unter dem oberen Rand


def titel(*teile):
    return reihe(*teile, abstand=0.2, grundlinie=True)


def auf(name: str):
    return titel(text("auf", groesse=48, gewicht=BOLD), formel(name, groesse=56))


def merkmal(inhalt: str):
    return text(inhalt, groesse=36, farbe=TEXT_LEISE)


def wert(tex: str, einheit: str):
    return reihe(formel(tex, groesse=52, farbe=HERVOR), text(einheit, groesse=34, farbe=TEXT_LEISE), abstand=0.2,
                 grundlinie=True)


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(
            x=(0, X_MAX, 1), y=(0, Y_MAX, 5), x_zahlen=(5, 10, 15, 20), y_zahlen=(10, 20, 30, 40),
            namen=("x", "p"),
        )
        self.achsen_ = achsen
        self.kurven = {
            "N": achsen.plot(p_n, x_range=[0, X_S], color=GRAPH, stroke_width=5),
            "A": achsen.plot(p_a, x_range=[0, A_ENDE], color=GRAPH, stroke_width=5),
        }
        self.namen = {
            "N": formel("p_N", groesse=40).next_to(achsen.c2p(3, p_n(3)), UR, buff=0.12),
            "A": formel("p_A", groesse=40).next_to(achsen.c2p(A_ENDE, p_a(A_ENDE)), RIGHT, buff=0.15),
        }
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie liest du das Marktgleichgewicht", "am Graphen ab?",
            bild=[*zeichnen(self.kurven["N"]), FadeIn(self.namen["N"]),
                  *zeichnen(self.kurven["A"]), FadeIn(self.namen["A"])],
        )

        # ---------- Zwei Geraden ----------
        idee = self.tafel(
            legende(
                (formel("p_N", groesse=52), text("Nachfrage, fällt", groesse=38)),
                (formel("p_A", groesse=52), text("Angebot, steigt", groesse=38)),
                abstand=0.35,
            ),
            text("Auf welcher Geraden liegt sie?", groesse=44, gewicht=BOLD),
            abstand=0.6,
        )
        with self.sprich(
            "Die fallende Gerade ist die Nachfrage p N, die steigende das Angebot p A. "
            "Für jede Kennzahl fragst du: Auf welcher Geraden liegt sie?"
        ):
            self.play(self.fokus("N"), auftritt(idee[0][0]), run_time=0.6)
            self.warte_bis(0.25)
            self.play(self.fokus("A"), auftritt(idee[0][1]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(self.fokus(None), auftritt(idee[1]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(idee, shift=0.25 * UP), run_time=0.4)

        # ---------- auf p_N ----------
        ort_ph, ort_xs = achsen.c2p(0, 42), achsen.c2p(X_S, 0)
        punkt_ph = Dot(ort_ph, color=HERVOR, radius=0.12).set_z_index(3)
        punkt_xs = Dot(ort_xs, color=HERVOR, radius=0.12).set_z_index(3)
        auf_n = self.kennzahlen(
            "p_N", "y-Achsenabschnitt und Nullstelle",
            ("Höchstpreis", "42", "GE/ME"),
            ("Sättigungsmenge", "21", "ME"),
        )
        with self.sprich(
            "Auf p N: Der y-Achsenabschnitt ist der Höchstpreis, 42 GE pro ME. "
            "Die Nullstelle ist die Sättigungsmenge, 21 ME."
        ):
            self.play(self.fokus("N"), auftritt(auf_n[0]), run_time=0.6)
            self.play(auftritt(auf_n[1]), run_time=0.4)
            self.warte_bis(0.2)
            self.play(GrowFromCenter(punkt_ph), welle(ort_ph, HERVOR), auftritt(auf_n[2][0]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(GrowFromCenter(punkt_xs), welle(ort_xs, HERVOR), auftritt(auf_n[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_n, shift=0.25 * UP), FadeOut(punkt_ph), FadeOut(punkt_xs), run_time=0.4)

        # ---------- auf p_A ----------
        ort_pm = achsen.c2p(0, 14)
        punkt_pm = Dot(ort_pm, color=HERVOR, radius=0.12).set_z_index(3)
        auf_a = self.kennzahlen(
            "p_A", "y-Achsenabschnitt",
            ("Mindestangebotspreis", "14", "GE/ME"),
        )
        with self.sprich("Auf p A: Der y-Achsenabschnitt ist der Mindestangebotspreis, 14 GE pro ME."):
            self.play(self.fokus("A"), auftritt(auf_a[0]), run_time=0.6)
            self.play(auftritt(auf_a[1]), run_time=0.4)
            self.warte_bis(0.4)
            self.play(GrowFromCenter(punkt_pm), welle(ort_pm, HERVOR), auftritt(auf_a[2]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(auf_a, shift=0.25 * UP), FadeOut(punkt_pm), run_time=0.4)

        # ---------- Schnittpunkt ----------
        ort_g = achsen.c2p(X_G, P_G)
        punkt_g = Dot(ort_g, color=HERVOR, radius=0.12).set_z_index(3)
        linien_g = self.hilfslinien(X_G, P_G)
        gleich = self.tafel(
            text("auf beiden", groesse=48, gewicht=BOLD),
            merkmal("Schnittpunkt: Marktgleichgewicht"),
            legende(
                (text("Gleichgewichtsmenge", groesse=38), wert("8", "ME")),
                (text("Gleichgewichtspreis", groesse=38), wert("26", "GE/ME")),
                abstand=0.4,
            ),
            abstand=0.4,
        )
        with self.sprich(
            "Wo sich beide schneiden, liegt das Marktgleichgewicht. "
            "Der x-Wert ist die Gleichgewichtsmenge, 8 ME, der y-Wert der Gleichgewichtspreis, 26 GE pro ME."
        ):
            self.play(self.fokus(None), auftritt(gleich[0]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(GrowFromCenter(punkt_g), welle(ort_g, HERVOR), auftritt(gleich[1]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(Create(linien_g[0]), auftritt(gleich[2][0]), run_time=0.7)
            self.warte_bis(0.75)
            self.play(Create(linien_g[1]), auftritt(gleich[2][1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(gleich, shift=0.25 * UP), FadeOut(linien_g), FadeOut(punkt_g), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(tex: str):
            return formel(tex, groesse=52)

        def merkmale(inhalt: str):
            return text(inhalt, groesse=36)

        punkte = aufzaehlung(
            (stichwort("p_N"), merkmale("Höchstpreis, Sättigungsmenge")),
            (stichwort("p_A"), merkmale("Mindestangebotspreis")),
            (text("beide", groesse=38), merkmale("Schnittpunkt: Gleichgewicht")),
            abstand=0.55,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Erst die Gerade, dann das Merkmal. "
            "Auf p N Höchstpreis und Sättigungsmenge, auf p A der Mindestangebotspreis, "
            "im Schnittpunkt das Marktgleichgewicht."
        ):
            for zeile, name, beginn in zip(punkte, ("N", "A", None), (0.3, 0.62, 0.8)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), self.fokus(name), run_time=0.5)
        self.wait(1.5)

    # ---------- Hilfen ----------
    def fokus(self, name: str | None):
        """Hebt eine Gerade hervor und dämpft die andere; None zeigt beide gleich hell."""
        animationen = []
        for n, kurve in self.kurven.items():
            deckkraft = 1 if name in (None, n) else LEISE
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

    def kennzahlen(self, gerade: str, merkmal_text: str, *zeilen: tuple[str, str, str]) -> VGroup:
        """Tafel: Gerade als Titel, Merkmal darunter, je Kennzahl eine Zeile „Name  Wert Einheit“."""
        return self.tafel(
            auf(gerade),
            merkmal(merkmal_text),
            legende(*[(text(name, groesse=38), wert(tex, einheit)) for name, tex, einheit in zeilen], abstand=0.4),
            abstand=0.4,
        )
