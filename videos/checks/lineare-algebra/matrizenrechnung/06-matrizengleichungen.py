"""Check 06 – Matrizengleichungen.

Kernidee: Wie bei Zahlen umformen; statt zu dividieren wird mit der Inversen multipliziert, und zwar auf der Seite,
auf der die Matrix neben X steht (links: A⁻¹·…, rechts: …·A⁻¹). Kommt X zweimal vor, mit E ausklammern.
Beispiel: Musterbeispiel des Checks (A·X + B = C); A⁻¹ nur als Ergebnis (Gauß-Jordan ist Check 04), ohne Probe.
"""
from manim import DOWN, RIGHT, UP, Create, FadeIn, FadeOut, ReplacementTransform, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, Matrix, auftritt, aufzaehlung, formel, reihe, text, zeile_mal_spalte
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE

A = [[1, 2], [3, 5]]
B = [[0, 1], [-2, 3]]
C = [[6, 5], [11, 6]]
C_MINUS_B = [[6, 4], [13, 3]]
A_INV = [[-5, 2], [3, -1]]
X = [[-4, -14], [5, 9]]
G = 46


def benannt(name: str, matrix: Matrix, groesse: float = G) -> VGroup:
    return reihe(formel(name + "=", groesse=groesse), matrix, abstand=0.2)


def gleichung(*teile: str, groesse: float = 50) -> "formel":
    """Formel, in der X orange und A sowie A⁻¹ blau sind."""
    zeile = formel(*teile, groesse=groesse)
    for teil, tex in zip(zeile, teile):
        if tex == "X":
            teil.set_color(HERVOR)
        elif tex in ("A", "A^{-1}", r"A^{-1}\cdot", r"\cdot A^{-1}"):
            teil.set_color(BLAU)
    return zeile


def untereinander(*zeilen, abstand: float = 0.45) -> VGroup:
    """Zeilen am Gleichheitszeichen ausgerichtet (Teil mit Text "=")."""
    block = VGroup(*zeilen).arrange(DOWN, buff=abstand)
    x = None
    for zeile in zeilen:
        gleich = next(teil for teil in zeile if teil.get_tex_string() == "=")
        if x is None:
            x = gleich.get_x()
        zeile.shift((x - gleich.get_x()) * RIGHT)
    return block


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.6)
        a, b, c = Matrix(A), Matrix(B), Matrix(C)
        for eintrag in a.alle():
            eintrag.set_color(BLAU)
        aufgabe = gleichung("A", r"\cdot", "X", "+B", "=", "C", groesse=58)
        gegeben = reihe(benannt("A", a), benannt("B", b), benannt("C", c), abstand=0.5)
        gegeben[0][0].set_color(BLAU)
        bild = VGroup(aufgabe, gegeben).arrange(DOWN, buff=0.5)
        self.auf_buehne(bild)
        self.add(karte)

        self.einstieg(
            "Wie löst du eine", "Matrizengleichung?",
            bild=[Write(aufgabe), FadeIn(gegeben)],
        )

        # ---------- Auflösen ----------
        z1 = gleichung("A", r"\cdot", "X", "+B", "=", "C", r"\qquad\mid -B")
        z2 = gleichung("A", r"\cdot", "X", "=", "C-B", r"\qquad\mid", r"A^{-1}\cdot")
        z3 = gleichung("X", "=", r"A^{-1}\cdot", "(C-B)")
        z1[-1].set_color(TEXT_LEISE)
        z2[-2].set_color(TEXT_LEISE)
        z2[-1].set_color(BLAU)
        hinweis = text("A steht links von X: von links multiplizieren", groesse=30, farbe=TEXT_LEISE,
                       farben={"links": BLAU})
        block = untereinander(z1, z2, z3)
        self.tafel(block, hinweis, abstand=0.6)
        with self.sprich("Fast wie bei Zahlen. Zuerst minus B auf beiden Seiten: A mal X gleich C minus B."):
            self.play(TransformFromCopy(aufgabe, VGroup(*z1[:-1])), run_time=0.7)
            self.play(FadeIn(z1[-1]), run_time=0.4)
            self.warte_bis(0.55)
            self.play(auftritt(VGroup(*z2[:5])), run_time=0.6)
        with self.sprich(
            "Jetzt muss A weg. Dividieren gibt es nicht, stattdessen multiplizieren wir mit der Inversen. "
            "A steht links von X, also multiplizieren wir von links: X gleich A hoch minus 1 mal C minus B."
        ):
            self.warte_bis(0.35)
            self.play(FadeIn(z2[5:]), run_time=0.5)
            self.play(auftritt(hinweis), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(z3), run_time=0.7)
        self.wait(0.5)

        # ---------- Gegenfall und Ausklammern ----------
        links = gleichung("A", r"\cdot", "X", "+B", "=", "C", r"\ \Rightarrow\ ", "X", "=", r"A^{-1}\cdot", "(C-B)", groesse=44)
        rechts = gleichung("X", r"\cdot", "A", "+B", "=", "C", r"\ \Rightarrow\ ", "X", "=", "(C-B)", r"\cdot A^{-1}", groesse=44)
        aus = formel(r"A\cdot", "X", "+", "X", "=", r"(A+", "E", r")\cdot", "X", groesse=44)
        for k in (1, 3, 8):
            aus[k].set_color(HERVOR)
        aus[6].set_color(ROSE)
        self.tafel(links, rechts, aus, abstand=0.7)
        with self.sprich(
            "Steht A rechts von X, multiplizieren wir von rechts. Die Seite zählt, denn bei Matrizen kommt es auf "
            "die Reihenfolge an."
        ):
            self.play(FadeOut(VGroup(z1, z2, hinweis), shift=0.25 * UP), ReplacementTransform(z3, links), run_time=0.7)
            self.warte_bis(0.2)
            self.play(auftritt(rechts), run_time=0.7)
        with self.sprich("Kommt X zweimal vor, klammern wir X aus. Statt der 1 steht dabei die Einheitsmatrix E."):
            self.warte_bis(0.2)
            self.play(auftritt(aus[:5]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(FadeIn(aus[5:]), run_time=0.6)
        self.wait(0.6)

        # ---------- Ausrechnen ----------
        cmb, ainv, x = Matrix(C_MINUS_B), Matrix(A_INV), Matrix(X)
        for eintrag in ainv.alle():
            eintrag.set_color(BLAU)
        for eintrag in x.alle():
            eintrag.set_color(HERVOR)
        zwischen = reihe(benannt("C-B", cmb, 42), benannt("A^{-1}", ainv, 42), abstand=0.5)
        zwischen[1][0].set_color(BLAU)
        notiz = text("mit Gauß-Jordan", groesse=26, farbe=TEXT_LEISE).next_to(zwischen[1], DOWN, buff=0.2)
        rechnung = zeile_mal_spalte(ainv, 0, cmb, 0, groesse=42, farbe_zeile=BLAU, farbe_spalte=ROSE)
        ergebnis = reihe(formel("X", "=", groesse=G), x, abstand=0.2)
        ergebnis[0][0].set_color(HERVOR)
        self.tafel(VGroup(zwischen, notiz), rechnung, ergebnis, abstand=0.6)
        with self.sprich(
            "Jetzt rechnen wir. C minus B ergibt 6, 4, 13, 3. "
            "A hoch minus 1 bestimmen wir mit dem Gauß-Jordan-Algorithmus."
        ):
            self.play(FadeOut(VGroup(links, rechts, aus), shift=0.25 * UP), run_time=0.4)
            self.play(FadeIn(zwischen[0][0]), Create(cmb.klammern), run_time=0.4)
            self.play(
                *[TransformFromCopy(VGroup(c.eintraege[i][j], b.eintraege[i][j]), cmb.eintraege[i][j])
                  for i in range(2) for j in range(2)],
                run_time=1.0,
            )
            self.warte_bis(0.55)
            self.play(FadeIn(zwischen[1]), FadeIn(notiz), run_time=0.6)
        andere = [teil for teil in rechnung if all(teil is not z for _, z in rechnung.quellen)][:-1]
        with self.sprich(
            "Dann A hoch minus 1 mal C minus B, Zeile mal Spalte. Oben links: minus 30 plus 26 gleich minus 4."
        ):
            self.play(FadeIn(ergebnis[0]), Create(x.klammern), cmb.spalte(0).animate.set_color(ROSE), run_time=0.5)
            self.play(*[TransformFromCopy(q, z) for q, z in rechnung.quellen], FadeIn(VGroup(*andere)), run_time=1.0)
            self.warte_bis(0.8)
            self.play(FadeIn(rechnung.ergebnis), TransformFromCopy(rechnung.ergebnis, x.eintraege[0][0]), run_time=0.6)
        with self.sprich("Genauso die anderen Einträge. Das ist X."):
            self.play(cmb.alle().animate.set_color(TEXT), run_time=0.2)
            for i, j in ((0, 1), (1, 0), (1, 1)):
                self.play(FadeIn(x.eintraege[i][j], scale=1.4), run_time=0.4)
        self.wait(0.6)

        # ---------- Kurzfassung ----------
        self.play(FadeOut(VGroup(zwischen, notiz, rechnung, ergebnis), shift=0.25 * UP), run_time=0.4)
        liste = aufzaehlung(
            gleichung("A", r"\cdot", "X", "=B", r"\ \Rightarrow\ ", "X", "=", r"A^{-1}\cdot", "B", groesse=46),
            gleichung("X", r"\cdot", "A", "=B", r"\ \Rightarrow\ ", "X", "=", "B", r"\cdot A^{-1}", groesse=46),
            gleichung("A", r"\cdot", "X", "+", "X", "=", r"(A+E)\cdot", "X", groesse=46),
            abstand=0.6,
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Mit der Inversen multiplizierst du auf der Seite, auf der A neben X steht. "
            "Und kommt X zweimal vor, klammerst du mit E aus."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.3, 0.7)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
