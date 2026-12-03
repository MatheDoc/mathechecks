"""Check 03 – Input, Output und Lagerbestand.

Kernidee: Die Produktionsmatrix rechnet Output in Input um (Matrix mal Outputvektor); für die Gegenrichtung braucht
man die Inverse. Das Lager wird Gut für Gut verglichen, ein Mengenverhältnis mit x angesetzt.
Beispiel: Musterbeispiel des Checks (RE, Auftrag 100 und 200 ME, Lager 6000, 1800, 3800). Gerechnet werden Bedarf,
Nachbestellmenge und Höchstmenge im Verhältnis 1:2; „Output aus Input“ steht nur als Formel, die Variante mit
einem einzelnen Bestand (1600 ME Z1) nur als Gleichung.
"""
from manim import BOLD, LEFT, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write, rate_functions

from mcvideo import (
    MCSzene,
    Matrix,
    auftritt,
    aufzaehlung,
    formel,
    reihe,
    tabelle,
    text,
    untereinander,
    zeile_mal_spalte,
)
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE, TEXT_SCHWACH

RE = [[13, 21], [4, 8], [8, 15]]
M = [[100], [200]]
R = [[5500], [2000], [3800]]
LAGER = (6000, 1800, 3800)
NACH = (0, 200, 0)
JE_X = (55, 20, 38)            # Bedarf im Verhältnis 1:2 je x
GRENZEN = ("109{,}1", "90", "100")
ROHSTOFFE = ("R1", "R2", "R3")
G_NAME = 46


def titel(inhalt: str) -> "text":
    return text(inhalt, groesse=40, gewicht=BOLD)


def notiz(inhalt: str) -> "text":
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.9)
        re, m, r = Matrix(RE, zeile=0.75), Matrix(M, zeile=0.75), Matrix(R, zeile=0.75, farbe=HERVOR)
        r.klammern.set_stroke(TEXT)
        mal, gleich = formel(r"\cdot", groesse=60), formel("=", groesse=50)
        zeile = reihe(re, mal, m, gleich, r, abstand=0.3)
        raender = re.nummern(zeilen=ROHSTOFFE, spalten=("E1", "E2"))
        namen = VGroup(
            formel("RE", groesse=G_NAME).next_to(raender[1], UP, buff=0.25).set_x(re.get_x()),
            formel(r"\vec m", groesse=G_NAME).next_to(m, UP, buff=0.25),
            formel(r"\vec r", groesse=G_NAME).next_to(r, UP, buff=0.25),
        )
        self.auf_buehne(VGroup(zeile, raender, namen))
        self.add(karte)
        matrizen = (re, m, r)

        def zahlen(farbe: str) -> list:
            """Alle Einträge auf der Bühne in einer Farbe (zurücktreten lassen oder zurückholen)."""
            return [matrix.alle().animate.set_color(farbe) for matrix in matrizen]

        self.einstieg(
            "Wie berechnest du", "Input und Output?",
            zusatz="(und gleichst sie mit dem Lager ab)",
            bild=[Write(VGroup(re, mal, m, gleich, r.klammern)), FadeIn(VGroup(raender, namen))],
        )

        # ---------- Input aus Output ----------
        t1 = titel("Input aus Output")
        f1 = formel(r"\vec r", "=", "RE", r"\cdot", r"\vec m", groesse=56)
        rechnung = zeile_mal_spalte(re, 0, m, 0, groesse=48)
        rechnung.ergebnis.set_color(HERVOR)
        self.tafel(t1, f1, rechnung, abstand=0.7)
        andere = [teil for teil in rechnung if all(teil is not z for _, z in rechnung.quellen)][:-1]
        with self.sprich(
            "Bestellt sind 100 ME E1 und 200 ME E2. Die Matrix RE rechnet Output in Input um: r gleich RE mal m. "
            "Für R1: 13 mal 100 plus 21 mal 200, das sind 5500. Genauso die anderen Zeilen."
        ):
            self.play(VGroup(namen[1], m).animate(rate_func=rate_functions.there_and_back).scale(1.15), run_time=0.8)
            self.warte_bis(0.22)
            self.play(auftritt(t1), auftritt(f1), run_time=0.6)
            self.warte_bis(0.45)
            self.play(re.zeile(0).animate.set_color(ROSE), m.alle().animate.set_color(BLAU), run_time=0.4)
            self.play(*[TransformFromCopy(q, z) for q, z in rechnung.quellen], FadeIn(VGroup(*andere)), run_time=1.0)
            self.warte_bis(0.78)
            self.play(FadeIn(rechnung.ergebnis), TransformFromCopy(rechnung.ergebnis, r.eintraege[0][0]), run_time=0.6)
            self.warte_bis(0.9)
            self.play(
                re.zeile(0).animate.set_color(TEXT),
                FadeIn(r.eintraege[1][0], scale=1.4), FadeIn(r.eintraege[2][0], scale=1.4), run_time=0.6,
            )
        self.wait(0.5)

        # ---------- Lager ----------
        def kopf(inhalt: str) -> "text":
            return text(inhalt, groesse=28, farbe=TEXT_LEISE)

        t2 = titel("Reicht das Lager?")
        zeilen = [
            (text(name, groesse=32), formel(str(bedarf[0]), groesse=44), formel(str(lager), groesse=44),
             formel(str(nach), groesse=44, farbe=HERVOR if nach else TEXT_LEISE))
            for name, bedarf, lager, nach in zip(ROHSTOFFE, R, LAGER, NACH)
        ]
        tab = tabelle(
            (text("R1", groesse=32).set_opacity(0), kopf("Bedarf"), kopf("Lager"), kopf("nachbestellen")), *zeilen,
            abstand=(0.7, 0.4),
        )
        for spalte in tab[0][2:]:  # Kopfzeile auf einer Höhe, trotz der Unterlänge in „Lager“
            spalte.align_to(tab[0][1], UP)
        self.tafel(t2, tab, abstand=0.7)
        with self.sprich(
            "Reicht das Lager? Wir vergleichen Rohstoff für Rohstoff. "
            "Nur bei R2 fehlt etwas: 200 ME müssen nachbestellt werden."
        ):
            self.play(
                FadeOut(VGroup(t1, f1, rechnung), shift=0.25 * UP),
                m.alle().animate.set_color(TEXT), r.alle().animate.set_color(TEXT), run_time=0.4,
            )
            self.play(
                auftritt(t2), FadeIn(VGroup(*tab[0][1:3])), FadeIn(VGroup(*[z[0] for z in zeilen])),
                *[TransformFromCopy(r.eintraege[i][0], z[1]) for i, z in enumerate(zeilen)], run_time=0.8,
            )
            self.warte_bis(0.25)
            self.play(FadeIn(VGroup(*[z[2] for z in zeilen]), shift=0.2 * LEFT), run_time=0.6)
            self.warte_bis(0.55)
            self.play(
                VGroup(*zeilen[1][:3]).animate.set_color(HERVOR), FadeIn(tab[0][3]), FadeIn(zeilen[1][3], scale=1.4),
                run_time=0.6,
            )
            self.warte_bis(0.85)
            self.play(FadeIn(zeilen[0][3]), FadeIn(zeilen[2][3]), run_time=0.4)
        self.wait(0.5)

        # ---------- Output aus Input ----------
        t3 = titel("Output aus Input")
        g1 = formel("RZ", r"\cdot", r"\vec z", "=", r"\vec r", r"\qquad\mid", r"RZ^{-1}\cdot", groesse=52)
        g2 = formel(r"\vec z", "=", "RZ^{-1}", r"\cdot", r"\vec r", groesse=52)
        for gleichung, gesucht, invers in ((g1, 2, 6), (g2, 0, 2)):
            gleichung[gesucht].set_color(HERVOR)
            gleichung[invers].set_color(BLAU)
        g1[5].set_color(TEXT_LEISE)
        n3 = notiz("Lager vollständig verarbeiten: Input bekannt")
        self.tafel(t3, n3, untereinander(g1, g2), abstand=0.6)
        with self.sprich(
            "Andersherum: Ist der Input bekannt und der Output gesucht, lösen wir die Gleichung auf, "
            "mit der Inversen."
        ):
            # Nur die Formel: Die Zahlen des Auftrags treten zurück.
            self.play(FadeOut(VGroup(t2, tab), shift=0.25 * UP), *zahlen(TEXT_SCHWACH), run_time=0.4)
            self.play(auftritt(t3), auftritt(n3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(VGroup(*g1[:5])), run_time=0.6)
            self.warte_bis(0.62)
            self.play(FadeIn(g1[5:]), run_time=0.4)
            self.play(auftritt(g2), run_time=0.7)
        self.wait(0.5)

        # ---------- Verhältnis ----------
        t4 = titel("Verhältnis 1 : 2")
        r4 = formel("13", r"\cdot", "x", "+", "21", r"\cdot", "2x", "=", "55x", groesse=48)
        for index, farbe in ((0, ROSE), (4, ROSE), (2, BLAU), (6, BLAU), (8, HERVOR)):
            r4[index].set_color(farbe)
        grenzen = [
            formel(f"{bedarf}x", r"\leq", str(lager), r"\quad\Rightarrow\quad", "x", r"\leq", grenze, groesse=44)
            for bedarf, lager, grenze in zip(JE_X, LAGER, GRENZEN)
        ]
        block = untereinander(*grenzen, abstand=0.35, an=r"\leq")
        schilder = VGroup(*[
            text(name, groesse=28, farbe=TEXT_LEISE).next_to(block, LEFT, buff=0.5).set_y(grenze.get_y())
            for name, grenze in zip(ROHSTOFFE, grenzen)
        ])
        ergebnis = reihe(
            formel("x=90:", groesse=48, farbe=HERVOR), text("90 ME E1 und 180 ME E2", groesse=34),
            abstand=0.3, grundlinie=True,
        )
        self.tafel(t4, r4, VGroup(schilder, block), ergebnis, abstand=0.6)
        with self.sprich(
            "Sollen E1 und E2 im Verhältnis 1 zu 2 entstehen, setzen wir x und 2 x an. "
            "Der Bedarf ist dann 55 x, 20 x und 38 x."
        ):
            self.play(FadeOut(VGroup(t3, n3, g1, g2), shift=0.25 * UP), *zahlen(TEXT), run_time=0.4)
            self.play(auftritt(t4), run_time=0.5)
            self.warte_bis(0.35)
            self.play(m.setze(0, 0, "x", BLAU), m.setze(1, 0, "2x", BLAU), run_time=0.7)
            self.warte_bis(0.6)
            self.play(re.zeile(0).animate.set_color(ROSE), Write(r4), run_time=0.9)
            self.play(r.setze(0, 0, "55x", HERVOR), run_time=0.5)
            self.warte_bis(0.85)
            self.play(
                re.zeile(0).animate.set_color(TEXT), r.setze(1, 0, "20x", HERVOR), r.setze(2, 0, "38x", HERVOR),
                run_time=0.6,
            )
        self.wait(0.3)
        with self.sprich(
            "Er darf den Bestand nicht übersteigen. Das ergibt drei Grenzen für x, und die kleinste entscheidet: "
            "x gleich 90, also 90 ME E1 und 180 ME E2."
        ):
            self.play(
                *[TransformFromCopy(r.eintraege[i][0], grenze[0]) for i, grenze in enumerate(grenzen)],
                *[FadeIn(VGroup(*grenze[1:3])) for grenze in grenzen], FadeIn(schilder), run_time=0.9,
            )
            self.warte_bis(0.3)
            self.play(*[FadeIn(VGroup(*grenze[3:]), shift=0.2 * LEFT) for grenze in grenzen], run_time=0.6)
            self.warte_bis(0.52)
            self.play(grenzen[1].animate.set_color(HERVOR), schilder[1].animate.set_color(HERVOR), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(ergebnis), run_time=0.6)
        self.wait(0.5)

        # ---------- Nur ein Bestand ----------
        t6 = titel("Nur ein Bestand")
        n6 = notiz("1600 ME Z1 aufbrauchen, Verhältnis 1 : 1")
        zeile_z1 = reihe(
            text("Zeile Z1 von", groesse=32), formel("ZE:", groesse=46), formel(r"(2\quad 3)", groesse=46, farbe=ROSE),
            abstand=0.25, grundlinie=True,
        )
        g6 = formel("2", "x", "+", "3", "x", "=", "1600", groesse=52)
        g7 = formel("x", "=", "320", groesse=52, farbe=HERVOR)
        g6[0].set_color(ROSE)
        g6[3].set_color(ROSE)
        self.tafel(t6, n6, zeile_z1, untereinander(g6, g7), abstand=0.6)
        with self.sprich(
            "Soll stattdessen nur ein Bestand genau aufgebraucht werden, liefert seine Zeile eine Gleichung für x."
        ):
            self.play(
                FadeOut(VGroup(t4, r4, schilder, block, ergebnis), shift=0.25 * UP), *zahlen(TEXT_SCHWACH), run_time=0.4,
            )
            self.play(auftritt(t6), auftritt(n6), run_time=0.5)
            self.warte_bis(0.45)
            self.play(auftritt(zeile_z1), run_time=0.5)
            self.warte_bis(0.7)
            self.play(Write(g6), run_time=0.8)
            self.play(auftritt(g7), run_time=0.5)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> "text":
            return text(inhalt, groesse=32, gewicht=BOLD)

        gegenrichtung = formel(r"\vec z", "=", "RZ^{-1}", r"\cdot", r"\vec r", groesse=46)
        gegenrichtung[2].set_color(BLAU)
        liste = aufzaehlung(
            (stichwort("Input"), formel(r"\vec r=RE\cdot\vec m", groesse=46)),
            (stichwort("Output"), gegenrichtung),
            (stichwort("Lager"), text("Gut für Gut vergleichen", groesse=32)),
            (stichwort("Verhältnis"), text("Ansatz mit x, kleinste Grenze", groesse=32)),
            abstand=0.55,
        )
        self.tafel(liste)
        # Auf der Bühne steht wieder der Auftrag mit seinen Zahlen.
        self.play(
            FadeOut(VGroup(t6, n6, zeile_z1, g6, g7), shift=0.25 * UP), re.alle().animate.set_color(TEXT),
            *[m.setze(i, 0, wert[0]) for i, wert in enumerate(M)],
            *[r.setze(i, 0, wert[0]) for i, wert in enumerate(R)],
            run_time=0.5,
        )
        with self.sprich(
            "Kurz gesagt: Matrix mal Output ergibt den Input, für die Gegenrichtung brauchst du die Inverse. "
            "Das Lager vergleichst du Gut für Gut, ein Verhältnis setzt du mit x an."
        ):
            for zeile_k, beginn in zip(liste, (0.05, 0.28, 0.55, 0.78)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile_k), run_time=0.5)
        self.wait(1.0)
