"""Check 11 – Bögen und Flugbahnen.

Kernidee: Aus dem Text werden Punkte im vorgegebenen Koordinatensystem; danach ist es eine gewöhnliche
Parabelaufgabe (Funktionswert für eine Höhe, Gleichung lösen für eine Breite).
Beispiel: das Tor (10 m breit, 5 m hoch, Ursprung am linken Rand) aus dem Musterbeispiel, Teile a bis c;
die Passfrage (Teil d) fehlt, der Aufprallpunkt einer Flugbahn wird nur genannt.
"""
from manim import DOWN, UP, DashedLine, Dot, FadeIn, FadeOut, GrowFromCenter, Line, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, schritt, text, untereinander, welle, wortlaut, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, ROSE, TEXT_LEISE


def f(x: float) -> float:
    return -0.2 * x**2 + 2 * x


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-1, 11, 1), y=(-1, 6, 1), x_zahlen=(2, 4, 6, 8, 10), y_zahlen=(1, 2, 3, 4, 5),
                             gitter=True)
        self.add(self.buehne(), achsen)
        bogen = achsen.plot(f, x_range=[0, 10], color=GRAPH, stroke_width=6)

        self.einstieg(
            "Wie beschreibst du einen Bogen", "mit einer quadratischen Funktion?",
            bild=zeichnen(bogen),
        )

        # ---------- Schritt 1 ----------
        satz = wortlaut("Ein Tor ist am Boden 10 m breit", "und in der Mitte 5 m hoch.",
                        "Ursprung: linker Rand, am Boden.", signal=("10 m", "5 m", "Ursprung"), groesse=28)
        kopf1 = schritt(1, "Punkte notieren")
        fuss = formel(r"(0\mid 0),\quad (10\mid 0)", farbe=BLAU)
        scheitel = formel(r"S(5\mid 5)", farbe=HERVOR)
        block1 = self.tafel(satz, kopf1, fuss, scheitel, abstand=0.45)
        orte_f = [achsen.c2p(0, 0), achsen.c2p(10, 0)]
        ort_s = achsen.c2p(5, 5)
        dots_f = VGroup(*[Dot(ort, color=BLAU, radius=0.13) for ort in orte_f])
        dot_s = Dot(ort_s, color=HERVOR, radius=0.13)

        with self.sprich(
            "Ein parabelförmiges Tor ist am Boden 10 Meter breit und in der Mitte 5 Meter hoch. "
            "Der Ursprung liegt am linken Rand auf dem Boden."
        ):
            self.play(auftritt(satz), run_time=0.6)
        with self.sprich(
            "Schritt 1: Wir übersetzen den Text in Punkte. Die Fußpunkte liegen bei 0, 0 und 10, 0. "
            "Der höchste Punkt liegt in der Mitte: S bei 5, 5."
        ):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(fuss), *[GrowFromCenter(d) for d in dots_f], *[welle(o, BLAU) for o in orte_f], run_time=0.9)
            self.warte_bis(0.7)
            self.play(Write(scheitel), GrowFromCenter(dot_s), welle(ort_s, HERVOR), run_time=0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Ansatz wählen, a bestimmen")
        ansatz = formel(r"f(x)=a\cdot x\cdot(x-10)")
        z1 = formel(r"a\cdot 5\cdot(5-10)", "=", "5")
        z2 = formel("-25a", "=", "5")
        z3 = formel("a", "=", r"-0{,}2")
        z3.set_color(ROSE)
        rechnung = untereinander(z1, z2, z3, abstand=0.33)
        block2 = self.tafel(kopf2, ansatz, rechnung, abstand=0.5)

        with self.sprich(
            "Schritt 2: Die Fußpunkte sind die Nullstellen 0 und 10. Also nehmen wir die faktorisierte Form: "
            "a mal x mal Klammer x minus 10."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.55)
            self.play(Write(ansatz), run_time=1.4)
        with self.sprich(
            "Den Scheitelpunkt setzen wir ein: a mal 5 mal minus 5 gleich 5. Also minus 25 a gleich 5 "
            "und a gleich minus 0,2."
        ):
            self.play(welle(ort_s, HERVOR), Write(z1), run_time=1.2)
            self.warte_bis(0.6)
            self.play(Write(z2), run_time=0.7)
            self.warte_bis(0.85)
            self.play(Write(z3), run_time=0.7)
        self.play(FadeOut(rechnung, shift=0.25 * UP), run_time=0.4)

        ff = formel(r"f(x)=", r"-0{,}2", r"x(x-10)")
        ff[1].set_color(ROSE)
        normal = formel(r"f(x)=-0{,}2x^2+2x", groesse=54, farbe=HERVOR)
        folge = VGroup(ff, normal).arrange(DOWN, buff=0.45).next_to(kopf2, DOWN, buff=0.5)
        with self.sprich("Ausmultipliziert lautet die Gleichung: f von x gleich minus 0,2 x Quadrat plus 2 x."):
            self.play(FadeOut(ansatz), FadeIn(ff), run_time=0.5)
            self.warte_bis(0.3)
            self.play(Write(normal), run_time=1.4)
        kopf_f = self.kopf(r"f(x)=-0{,}2x^2+2x")
        self.play(FadeOut(VGroup(kopf2, folge), shift=0.25 * UP), FadeIn(kopf_f), FadeOut(VGroup(dots_f, dot_s)), run_time=0.5)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Höhe an einer Stelle")
        frage3 = text("Wie hoch ist das Tor 2 m vom linken Rand?", groesse=28, farbe=TEXT_LEISE)
        wert = formel(r"f(2)=-0{,}2\cdot 4+4=", r"3{,}2")
        wert[1].set_color(HERVOR)
        antwort3 = text("3,2 m hoch")
        block3 = self.tafel(kopf3, frage3, wert, antwort3, abstand=0.5)
        ort_h = achsen.c2p(2, 3.2)
        lot = DashedLine(achsen.c2p(2, 0), ort_h, color=HERVOR, stroke_width=4, dash_length=0.12)
        dot_h = Dot(ort_h, color=HERVOR, radius=0.12)

        with self.sprich(
            "Schritt 3: Wie hoch ist das Tor 2 Meter vom linken Rand? Der Rand ist der Ursprung, also suchen wir f von 2."
        ):
            self.play(auftritt(kopf3), auftritt(frage3), run_time=0.6)
            self.warte_bis(0.75)
            self.play(FadeIn(lot), run_time=0.5)
        with self.sprich("Minus 0,2 mal 4 plus 4 ergibt 3,2. Das Tor ist dort 3,2 Meter hoch."):
            self.play(Write(wert), run_time=1.4)
            self.play(GrowFromCenter(dot_h), welle(ort_h, HERVOR), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(antwort3), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(VGroup(lot, dot_h)), run_time=0.4)

        # ---------- Schritt 4 ----------
        kopf4 = schritt(4, "Breite in einer Höhe")
        frage4 = text("Wie breit ist das Tor in 3,2 m Höhe?", groesse=28, farbe=TEXT_LEISE)
        g1 = formel(r"-0{,}2x^2+2x", "=", r"3{,}2")
        g2 = formel(r"x^2-10x+16", "=", "0")
        g3 = formel(r"x_{1,2}", "=", r"5\pm 3")
        gleichung = untereinander(g1, g2, g3, abstand=0.33)
        breite = formel(r"8-2=", "6", farbe=BLAU)
        antwort4 = text("6 m breit")
        ergebnis4 = reihe(breite, antwort4, abstand=0.5)
        block4 = self.tafel(kopf4, frage4, gleichung, ergebnis4, abstand=0.45)
        orte_b = [achsen.c2p(2, 3.2), achsen.c2p(8, 3.2)]
        hoehe = DashedLine(achsen.c2p(-1, 3.2), achsen.c2p(11, 3.2), color=TEXT_LEISE, stroke_width=3, dash_length=0.12)
        strecke = Line(*orte_b, color=BLAU, stroke_width=6)
        dots_b = VGroup(*[Dot(ort, color=BLAU, radius=0.12) for ort in orte_b])

        with self.sprich(
            "Schritt 4: Wie breit ist das Tor in 3,2 Meter Höhe? Jetzt ist die Höhe gegeben: f von x gleich 3,2."
        ):
            self.play(auftritt(kopf4), auftritt(frage4), run_time=0.6)
            self.warte_bis(0.4)
            self.play(FadeIn(hoehe), run_time=0.5)
            self.warte_bis(0.75)
            self.play(Write(g1), run_time=1)
        with self.sprich(
            "Wir bringen alles auf eine Seite und teilen durch minus 0,2. Die pq-Formel liefert 5 plus minus 3, "
            "also die Stellen 2 und 8."
        ):
            self.play(Write(g2), run_time=1)
            self.warte_bis(0.55)
            self.play(Write(g3), run_time=0.8)
            self.play(*[GrowFromCenter(d) for d in dots_b], *[welle(o, BLAU) for o in orte_b], run_time=0.6)
        with self.sprich("Die Breite ist der Abstand der beiden Stellen: 8 minus 2, also 6 Meter."):
            self.warte_bis(0.3)
            self.play(FadeIn(strecke), Write(breite), run_time=0.9)
            self.play(auftritt(antwort4), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Flugbahn ----------
        flug = self.tafel(
            text("Flugbahn statt Bogen", farbe=TEXT_LEISE),
            text("derselbe Weg"),
            text("Aufprallpunkt = positive Nullstelle"),
            abstand=0.5,
        )
        with self.sprich(
            "Bei einer Flugbahn gehst du genauso vor. Der Aufprallpunkt ist die positive Nullstelle."
        ):
            self.play(auftritt(flug[0]), auftritt(flug[1]), run_time=0.6)
            self.warte_bis(0.5)
            self.play(auftritt(flug[2]), run_time=0.5)
        self.play(FadeOut(flug, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Punkte im Koordinatensystem\nnotieren"),
            text("Ansatz wählen, a bestimmen"),
            text("Höhe: Funktionswert berechnen"),
            reihe(text("Breite:"), formel("f(x)=h"), text("lösen, Abstand")),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Punkte notieren. Ansatz wählen und a bestimmen. Für eine Höhe den Funktionswert berechnen. "
            "Für eine Breite die Gleichung lösen und den Abstand der Stellen nehmen."
        ):
            for zeile, beginn in zip(liste, (0.05, 0.2, 0.45, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(zeile, shift=0.3 * UP), run_time=0.5)
