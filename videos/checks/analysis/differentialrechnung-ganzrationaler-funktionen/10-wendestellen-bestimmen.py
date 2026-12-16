"""Check 10 – Einfache Wendestellen.

Kernidee: Am Wendepunkt ist die Steigung am kleinsten oder am größten, deshalb f''(x) = 0.
Beispiel: f(x) = x^3 - 3x^2 + 2, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import BOLD, RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, ValueTracker, Write, always_redraw

from mcvideo import Dezimalzahl, MCSzene, auftritt, formel, kurzfassung, reihe, schritt, tangente, text, welle, zeichnen
from mcvideo.theme import GRAPH, HERVOR, S_FORMEL, S_GROSS, S_KLEIN, TEXT_LEISE


def f(x: float) -> float:
    return x**3 - 3 * x**2 + 2


def f1(x: float) -> float:
    return 3 * x**2 - 6 * x


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1.5, 3.5, 1), y=(-3, 3, 1), x_zahlen=(2, 3), y_zahlen=(-2, -1, 1))
        graph = achsen.plot(f, x_range=[-1.09, 3.09], color=GRAPH, stroke_width=6)
        ort_w = achsen.c2p(1, 0)
        eins = formel("1", groesse=32).move_to(achsen.c2p(0.72, -0.45))
        self.add(self.buehne(), achsen, eins)

        self.einstieg(
            "Wie bestimmst du", "Wendepunkte?",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^3-3x^2+2"),
        )

        # ---------- Idee ----------
        stelle = ValueTracker(-0.6)
        linie = always_redraw(lambda: tangente(achsen, stelle.get_value(), f(stelle.get_value()), f1(stelle.get_value())))
        punkt = always_redraw(lambda: Dot(achsen.c2p(stelle.get_value(), f(stelle.get_value())), color=HERVOR, radius=0.11))
        steigung = Dezimalzahl(f1(stelle.get_value()), font_size=S_FORMEL, color=HERVOR)
        steigung.add_updater(lambda zahl: zahl.set_value(f1(stelle.get_value())))
        idee = self.tafel(
            text("Am Wendepunkt:", farbe=TEXT_LEISE),
            text("Steigung extremal", groesse=48, gewicht=BOLD, farben={"Steigung": HERVOR}),
            reihe(text("Steigung:"), formel("f'(x)="), steigung),
        )
        with self.sprich(
            "Die Idee: Am Wendepunkt wechselt der Graph seine Krümmung. "
            "Die Steigung ist dort am kleinsten oder am größten."
        ):
            self.play(FadeIn(linie), FadeIn(punkt), auftritt(idee), run_time=0.5)
            self.play(stelle.animate.set_value(1), run_time=3)
            self.play(welle(ort_w, HERVOR), run_time=0.8)
            self.play(stelle.animate.set_value(2.6), run_time=2.2)
        with self.sprich("Gesucht sind also die Extremstellen von f Strich."):
            self.play(stelle.animate.set_value(1), run_time=1.5)
        steigung.clear_updaters()
        self.play(FadeOut(idee, shift=0.25 * UP), FadeOut(linie), FadeOut(punkt), run_time=0.4)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Notwendige Bedingung")
        erste = formel(r"f'(x)=3x^2-6x")
        zweite = formel(r"f''(x)=6x-6")
        gleichung = formel(r"6x-6=0")
        kandidat = formel("x=1", farbe=HERVOR)
        block1 = self.tafel(kopf1, erste, zweite, gleichung, kandidat)
        marke = self.senkrechte(achsen, 1)
        with self.sprich("Schritt 1: die notwendige Bedingung. Zweite Ableitung gleich 0 setzen."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(erste), run_time=0.9)
            self.play(Write(zweite), run_time=0.9)
            self.play(Write(gleichung), run_time=0.8)
        with self.sprich("Das ergibt x gleich 1."):
            self.play(Write(kandidat), Create(marke), run_time=0.9)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Hinreichende Bedingung")
        dritte = formel(r"f'''(x)=6")
        pruefung = reihe(formel(r"f'''(1)=6>0"), formel(r"\Rightarrow"), text("minimale Steigung", farbe=HERVOR, gewicht=SEMIBOLD))
        sonst = reihe(formel(r"f'''<0", groesse=38, farbe=TEXT_LEISE), text("maximale Steigung", groesse=S_KLEIN, farbe=TEXT_LEISE))
        block2 = self.tafel(kopf2, dritte, pruefung, sonst, abstand=0.5)
        with self.sprich("Schritt 2: die hinreichende Bedingung. Die dritte Ableitung ist bei 1 positiv: Dort ist die Steigung minimal."):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(dritte), run_time=0.9)
            self.play(Write(pruefung[0]), run_time=1)
            self.warte_bis(0.75)
            self.play(FadeIn(pruefung[1:], shift=0.2 * RIGHT), run_time=0.6)
        with self.sprich("Wäre sie negativ, wäre die Steigung maximal."):
            self.play(FadeIn(sonst), run_time=0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "y-Wert berechnen")
        einsetzen = formel(r"f(1)=1^3-3\cdot 1^2+2=", "0")
        einsetzen[1].set_color(HERVOR)
        ergebnis = formel(r"W(1\mid 0)", groesse=S_GROSS, farbe=HERVOR)
        block3 = self.tafel(kopf3, einsetzen, ergebnis, abstand=0.6)
        punkt_w = Dot(ort_w, color=HERVOR, radius=0.13)
        name_w = formel("W", groesse=40, farbe=HERVOR).next_to(punkt_w, UP + RIGHT, buff=0.12)
        with self.sprich("Schritt 3: der y-Wert. 1 in f eingesetzt ergibt 0."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(einsetzen), run_time=1.4)
        with self.sprich("Der Wendepunkt liegt bei 1, 0."):
            self.play(auftritt(ergebnis), GrowFromCenter(punkt_w), FadeIn(name_w), welle(ort_w, HERVOR), run_time=0.7)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(marke), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            reihe(formel(r"f''(x)=0"), text("lösen")),
            reihe(formel(r"f'''(x)"), text("prüfen")),
            reihe(formel(r"y=f(x)"), text("berechnen")),
        )
        self.tafel(liste)
        with self.sprich("Kurz gesagt: Zweite Ableitung 0 setzen, mit der dritten prüfen, y-Wert berechnen."):
            for zeile, beginn in zip(liste, (0.15, 0.45, 0.75)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * RIGHT), run_time=0.5)
