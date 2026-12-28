"""Check 02 – Regressionsfunktion über ein LGS.

Kernidee: Die Summe S der quadrierten Abweichungen hängt nur von den Koeffizienten ab. Einen Koeffizienten festhalten (Index), nach dem anderen ableiten, null setzen: Das ergibt ein LGS.
Beispiel: f(x) = ax² + b zu (−1 | 6), (0 | −2), (1 | 6), (2 | 12) statt der drei Koeffizienten des Musterbeispiels, damit Ableitungen und LGS von Hand zu sehen sind; drei und vier Koeffizienten werden genannt.
"""
from manim import DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, LaggedStart, VGroup, Write

from mcvideo import (
    MCSzene,
    abweichungen,
    auftritt,
    formel,
    graph_im_bild,
    kurzfassung,
    lichtpunkt,
    reihe,
    schritt,
    tangente,
    text,
    untereinander,
    welle,
    zeichnen,
    zeilennamen,
)
from mcvideo.theme import GRAPH, HERVOR, S_GROSS, TEXT_LEISE, TEXT_SCHWACH

PUNKTE = ((-1, 6), (0, -2), (1, 6), (2, 12))
I, II = r"\mathrm{I}", r"\mathrm{II}"


def f(x: float) -> float:
    return 3 * x**2 + 1


def s_von_a(a: float) -> float:
    """S(a, b) für b = 4."""
    return 18 * a**2 - 72 * a + 108


class Video(MCSzene):
    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2, 3, 1), y=(-4, 14, 2), x_zahlen=(-1, 1, 2), y_zahlen=(4, 8, 12))
        self.add(self.buehne(), achsen)
        punkte = VGroup(*[Dot(achsen.c2p(x, y), color=GRAPH, radius=0.11) for x, y in PUNKTE])
        namen = VGroup(*[
            formel(rf"({x}\mid {y})", groesse=32).next_to(punkt, seite, buff=0.15)
            for (x, y), punkt, seite in zip(PUNKTE, punkte, (LEFT, 0.4 * DOWN + RIGHT, RIGHT, LEFT))
        ])

        self.einstieg(
            "Wie bestimmst du eine", "Regression über ein LGS?",
            bild=[LaggedStart(*[GrowFromCenter(p) for p in punkte], lag_ratio=0.3), FadeIn(namen)],
            sprechtext="Wie bestimmst du eine Regression über ein lineares Gleichungssystem?",
        )

        # ---------- Idee ----------
        parabel = graph_im_bild(achsen, f, breite=5)
        strecken, _ = abweichungen(achsen, PUNKTE, f)
        idee = self.tafel(
            formel("f(x)=ax^2+b", groesse=S_GROSS),
            reihe(formel("S"), text("= Summe der quadrierten"), grundlinie=True),
            text("Abweichungen", farbe=HERVOR),
            text("so klein wie möglich"),
            abstand=0.35,
        )
        with self.sprich(
            "Gesucht ist die Parabel a x Quadrat plus b, die am besten zu den 4 Punkten passt. Das heißt: "
            "Die Summe S der quadrierten Abweichungen ist so klein wie möglich."
        ):
            self.play(Write(idee[0]), run_time=1)
            self.play(Create(parabel), lichtpunkt(parabel.copy()), run_time=1.1)
            self.warte_bis(0.6)
            self.play(FadeOut(namen), Create(strecken), auftritt(idee[1:]), run_time=0.8)
        kopfzeile = self.kopf("f(x)=ax^2+b")
        self.play(FadeOut(idee, shift=0.25 * UP), FadeOut(VGroup(parabel, strecken)), FadeIn(namen), FadeIn(kopfzeile),
                  run_time=0.5)

        # ---------- Schritt 1 ----------
        kopf1 = schritt(1, "Summe S aufstellen")
        summanden = [
            formel("S(a,b)", "=", r"\big(6-(a+b)\big)^2"),
            formel("+", r"\big(-2-b\big)^2"),
            formel("+", r"\big(6-(a+b)\big)^2"),
            formel("+", r"\big(12-(4a+b)\big)^2"),
        ]
        zeilen = VGroup(*summanden).arrange(DOWN, buff=0.28)
        for zeile in zeilen[1:]:  # Pluszeichen unter dem Gleichheitszeichen
            zeile.shift((zeilen[0][1].get_x() - zeile[0].get_x()) * RIGHT)
        block1 = self.tafel(kopf1, zeilen, abstand=0.55)
        with self.sprich(
            "Schritt 1: S aufstellen. Für jeden Punkt rechnen wir y-Wert minus Funktionswert und quadrieren."
        ):
            self.play(auftritt(kopf1), run_time=0.5)
            self.warte_bis(0.5)
            self.play(Write(summanden[0][:2]), run_time=0.5)
        with self.sprich("Beim ersten Punkt ist der Funktionswert a plus b, also 6 minus Klammer a plus b, zum Quadrat."):
            self.play(welle(punkte[0].get_center(), HERVOR), punkte[0].animate.set_color(HERVOR), run_time=0.6)
            self.warte_bis(0.45)
            self.play(Write(summanden[0][2]), run_time=1)
        with self.sprich("Genauso bei den anderen Punkten."):
            self.play(punkte[0].animate.set_color(GRAPH), LaggedStart(
                *[FadeIn(z, shift=0.15 * DOWN) for z in summanden[1:]], lag_ratio=0.4), run_time=1.4)
        self.wait(0.8)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        summe = VGroup(
            formel("S(a,b)=", "18a^2", "+12ab", "+4b^2"),
            formel("-120a", "-44b", "+220"),
        ).arrange(DOWN, buff=0.22, aligned_edge=RIGHT)
        self.oben_auf_tafel(summe)
        hinweis = self.tafel(text("ausmultipliziert und zusammengefasst", groesse=28, farbe=TEXT_LEISE), unter=summe)
        hinweis.next_to(summe, DOWN, buff=0.4)
        with self.sprich("Ausmultipliziert und zusammengefasst bleiben nur noch a und b als Variablen."):
            self.play(FadeIn(summe), auftritt(hinweis), run_time=0.8)
        self.play(FadeOut(hinweis), run_time=0.3)

        # ---------- Schritt 2 ----------
        kopf2 = schritt(2, "Ableiten")
        fest_b = reihe(formel("b"), text("bleibt fest", farbe=TEXT_LEISE), grundlinie=True)
        nach_a = formel("S'_b(a)=", "36a", "+12b", "-120")
        fest_a = reihe(formel("a"), text("bleibt fest", farbe=TEXT_LEISE), grundlinie=True)
        nach_b = formel("S'_a(b)=", "12a", "+8b", "-44")
        block2 = self.tafel(kopf2, fest_b, nach_a, fest_a, nach_b, abstand=0.32, unter=summe)

        achsen_s = self.achsen(x=(0, 5, 1), y=(0, 120, 20), y_zahlen=(20, 40, 60, 80, 100), namen=("a", "S"))
        bogen = graph_im_bild(achsen_s, s_von_a, breite=5)
        tief = achsen_s.c2p(2, 36)
        waagrecht = tangente(achsen_s, 2, 36, 0, laenge=2.0)
        schild = reihe(formel("b", groesse=36), text("fest, hier", groesse=26, farbe=TEXT_LEISE),
                       formel("b=4", groesse=36), abstand=0.15, grundlinie=True)
        schild.move_to(achsen_s.c2p(2, 105))  # zwischen den Ästen der Parabel
        with self.sprich(
            "Schritt 2: ableiten. Wir halten zuerst b fest. Dann hängt S nur noch von a ab, "
            "und im Tiefpunkt ist die Ableitung null."
        ):
            self.play(auftritt(kopf2), run_time=0.5)
            self.warte_bis(0.2)
            self.play(FadeIn(fest_b), FadeOut(VGroup(achsen, punkte, namen)), FadeIn(achsen_s), run_time=0.6)
            self.warte_bis(0.4)
            self.play(Create(bogen), lichtpunkt(bogen.copy()), FadeIn(schild), run_time=1.1)
            self.warte_bis(0.75)
            self.play(Create(waagrecht), welle(tief, HERVOR), run_time=0.7)
        with self.sprich(
            "b behandeln wir wie eine Zahl und schreiben es als Index. "
            "Abgeleitet nach a ergibt das 36 a plus 12 b minus 120."
        ):
            self.play(*[teil.animate.set_color(TEXT_SCHWACH) for teil in (summe[0][3], summe[1][1], summe[1][2])],
                      *[teil.animate.set_color(HERVOR) for teil in (summe[0][1], summe[0][2], summe[1][0])],
                      run_time=0.6)
            self.play(Write(nach_a[0]), run_time=0.6)
            self.warte_bis(0.55)
            self.play(Write(nach_a[1:]), run_time=1.2)
        with self.sprich("Jetzt umgekehrt: a bleibt fest, und wir leiten nach b ab. Das ergibt 12 a plus 8 b minus 44."):
            self.play(
                *[teil.animate.set_color(TEXT_SCHWACH) for teil in (summe[0][1], summe[1][0], summe[1][2])],
                *[teil.animate.set_color(HERVOR) for teil in (summe[0][2], summe[0][3], summe[1][1])],
                FadeIn(fest_a), FadeOut(VGroup(achsen_s, bogen, waagrecht, schild)),
                FadeIn(VGroup(achsen, punkte, namen)),
                run_time=0.7,
            )
            self.warte_bis(0.3)
            self.play(Write(nach_b[0]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(nach_b[1:]), run_time=1.2)
        self.wait(0.3)
        self.play(FadeOut(VGroup(summe, block2), shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 3 ----------
        kopf3 = schritt(3, "Null setzen, LGS lösen")
        lgs = zeilennamen(untereinander(
            formel("36a+12b-120", "=", "0"), formel("12a+8b-44", "=", "0"), abstand=0.35), I, II)
        kurz = zeilennamen(untereinander(
            formel("3a+b", "=", "10"), formel("3a+2b", "=", "11"), formel("b", "=", "1"), formel("3a", "=", "9"),
            formel("a", "=", "3"), abstand=0.3), I, II, II + "-" + I, None, None)
        self.tafel(kopf3, lgs, abstand=0.55)
        with self.sprich("Schritt 3: Beide Ableitungen null setzen. Das ist ein lineares Gleichungssystem für a und b."):
            self.play(auftritt(kopf3), run_time=0.5)
            self.warte_bis(0.3)
            self.play(FadeIn(lgs), run_time=0.8)
        self.wait(0.3)
        ziel = VGroup(kopf3.copy(), kurz)
        self.tafel(*ziel, abstand=0.5)
        kurz[2][1].set_color(HERVOR)
        kurz[4][0].set_color(HERVOR)
        with self.sprich("Wir teilen die erste Gleichung durch 12 und die zweite durch 4."):
            self.play(FadeOut(lgs), kopf3.animate.move_to(ziel[0]), FadeIn(kurz[:2]), run_time=0.8)
        with self.sprich("Zweite minus erste: b gleich 1. Eingesetzt in die erste: 3 a gleich 9, also a gleich 3."):
            self.play(FadeIn(kurz[2]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(FadeIn(kurz[3]), run_time=0.5)
            self.warte_bis(0.85)
            self.play(FadeIn(kurz[4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(VGroup(kopf3, kurz), shift=0.25 * UP), run_time=0.4)

        # ---------- Ergebnis und Ausblick ----------
        ergebnis = formel("f(x)=3x^2+1", groesse=S_GROSS, farbe=HERVOR)
        ausblick = VGroup(*[
            text(f"{n} Koeffizienten: {n} Gleichungen") for n in (2, 3, 4)
        ]).arrange(DOWN, buff=0.3)
        rechner = text("LGS mit dem Taschenrechner lösen", groesse=30, farbe=TEXT_LEISE)
        block4 = self.tafel(ergebnis, ausblick, rechner, abstand=0.6)
        fertig = graph_im_bild(achsen, f, farbe=HERVOR, breite=5)
        with self.sprich("Die Regressionsfunktion ist f von x gleich 3 x Quadrat plus 1."):
            self.play(Write(ergebnis), FadeOut(namen), run_time=1)
            self.play(*zeichnen(fertig), run_time=1.1)
        with self.sprich(
            "Bei 3 oder 4 Koeffizienten geht es genauso: 3 oder 4 Ableitungen, 3 oder 4 Gleichungen. "
            "Das LGS löst dann der Taschenrechner."
        ):
            self.play(LaggedStart(*[auftritt(z) for z in ausblick], lag_ratio=0.5), run_time=1.6)
            self.warte_bis(0.7)
            self.play(auftritt(rechner), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        liste = kurzfassung(
            text("Ansatz wählen, S aufstellen"),
            text("nach jedem Koeffizienten\nableiten, der andere bleibt fest"),
            text("Ableitungen null setzen,\nLGS lösen"),
        )
        self.tafel(liste)
        with self.sprich(
            "Kurz gesagt: Ansatz wählen und S aufstellen. Nach jedem Koeffizienten ableiten. "
            "Alles null setzen und das LGS lösen."
        ):
            for eintrag, beginn in zip(liste, (0.1, 0.4, 0.7)):
                self.warte_bis(beginn)
                self.play(FadeIn(eintrag, shift=0.3 * UP), run_time=0.5)
        self.wait(0.8)
