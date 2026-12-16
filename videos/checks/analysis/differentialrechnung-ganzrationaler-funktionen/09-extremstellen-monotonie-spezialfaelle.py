"""Check 09 – Komplizierte Extremfälle.

Kernidee: Sind f' und f'' beide 0, entscheidet der Vorzeichenwechsel von f': ohne Wechsel ein Sattelpunkt.
Beispiel: f(x) = x^4 - 6x^2 + 8x, unverändert aus dem Musterbeispiel des Checks.
"""
from manim import RIGHT, SEMIBOLD, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, tangente, text, welle, zeichnen
from mcvideo.theme import BLAU, GRAPH, HERVOR, S_SCHRITT, TEXT_LEISE


def f(x: float) -> float:
    return x**4 - 6 * x**2 + 8 * x


class Video(MCSzene):
    def titel(self, inhalt: str) -> object:
        return text(inhalt, groesse=S_SCHRITT, gewicht=SEMIBOLD)

    def inhalt(self) -> None:
        achsen = self.achsen(x=(-3.5, 2.5, 1), y=(-28, 12, 10), x_zahlen=(-2, -1, 1, 2), y_zahlen=(-20, -10, 10))
        graph = achsen.plot(f, x_range=[-3.06, 2.06], color=GRAPH, stroke_width=6)
        ort_t, ort_s = achsen.c2p(-2, -24), achsen.c2p(1, 3)
        self.add(self.buehne(), achsen)

        self.einstieg(
            "Wie entscheidest du, wenn", "auch f″ gleich 0 ist?",
            zusatz="(Extrempunkt oder Sattelpunkt)",
            bild=zeichnen(graph),
            kopf=self.kopf(r"f(x)=x^4-6x^2+8x"),
            sprechtext="Wie entscheidest du, wenn auch f zwei Strich gleich 0 ist? Extrempunkt oder Sattelpunkt?",
        )

        # ---------- Kandidaten ----------
        kopf1 = self.titel("Kandidaten")
        ableitung = formel(r"f'(x)=4x^3-12x+8")
        faktoren = formel(r"=4(x+2)(x-1)^2")
        kandidaten = reihe(formel("x=-2", farbe=HERVOR), text("oder"), formel("x=1", farbe=HERVOR))
        block1 = self.tafel(kopf1, ableitung, faktoren, kandidaten, abstand=0.5)
        marken = {x: self.senkrechte(achsen, x) for x in (-2, 1)}
        with self.sprich("Wie immer zuerst f Strich gleich 0."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(Write(ableitung), run_time=1.1)
            self.play(FadeIn(faktoren), run_time=0.5)
        with self.sprich("Die Kandidaten sind minus 2 und 1."):
            self.play(Write(kandidaten), *[Create(marke) for marke in marken.values()], run_time=1)
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Zweite Ableitung ----------
        kopf2 = self.titel("Zweite Ableitung prüfen")
        zweite = formel(r"f''(x)=12x^2-12")
        tief = reihe(formel(r"f''(-2)=36>0"), formel(r"\Rightarrow"), text("Tiefpunkt", farbe=BLAU, gewicht=SEMIBOLD))
        offen = reihe(formel(r"f''(1)=0"), formel(r"\Rightarrow"), text("keine Entscheidung", farbe=HERVOR, gewicht=SEMIBOLD))
        block2 = self.tafel(kopf2, zweite, tief, offen, abstand=0.5)
        punkt_t = Dot(ort_t, color=BLAU, radius=0.13)
        with self.sprich("Dann die zweite Ableitung."):
            self.play(auftritt(kopf2), Write(zweite), run_time=1.1)
        with self.sprich("Bei minus 2 ist sie positiv: Tiefpunkt."):
            self.play(Write(tief[0]), run_time=1)
            self.play(
                FadeIn(tief[1:], shift=0.2 * RIGHT), marken[-2].animate.set_color(BLAU), GrowFromCenter(punkt_t),
                run_time=0.6,
            )
        with self.sprich("Bei 1 ist sie 0. Damit lässt sich nichts entscheiden."):
            self.play(Write(offen[0]), run_time=0.9)
            self.warte_bis(0.5)
            self.play(FadeIn(offen[1:], shift=0.2 * RIGHT), run_time=0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Vorzeichenwechsel ----------
        kopf3 = reihe(
            self.titel("Vorzeichen von"), formel("f'", groesse=44), self.titel("um"), formel("x=1", groesse=44, farbe=HERVOR),
            grundlinie=True, abstand=0.18,
        )
        davor = reihe(text("davor:", farbe=TEXT_LEISE), formel("f'(0)=8>0"))
        danach = reihe(text("danach:", farbe=TEXT_LEISE), formel("f'(2)=16>0"))
        folgerung = text("kein Vorzeichenwechsel", gewicht=SEMIBOLD)
        sattel = text("Sattelpunkt", groesse=48, farbe=HERVOR, gewicht=SEMIBOLD)
        block3 = self.tafel(kopf3, davor, danach, folgerung, sattel, abstand=0.45)
        waagrecht = tangente(achsen, 1, 3, 0, laenge=2.2)
        punkt_s = Dot(ort_s, color=HERVOR, radius=0.13)
        with self.sprich("Stattdessen prüfen wir das Vorzeichen von f Strich links und rechts von 1."):
            self.play(auftritt(kopf3), run_time=0.5)
        with self.sprich("Bei 0 positiv, bei 2 auch positiv."):
            self.play(FadeIn(davor), run_time=0.5)
            self.warte_bis(0.5)
            self.play(FadeIn(danach), run_time=0.5)
        with self.sprich("Kein Vorzeichenwechsel, also kein Extrempunkt."):
            self.play(auftritt(folgerung), run_time=0.5)
        with self.sprich("Die Tangente ist waagrecht, der Graph steigt weiter: ein Sattelpunkt."):
            self.play(Create(waagrecht), GrowFromCenter(punkt_s), run_time=0.7)
            self.warte_bis(0.7)
            self.play(auftritt(sattel), welle(ort_s, HERVOR), run_time=0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), FadeOut(waagrecht), run_time=0.4)

        # ---------- Monotonie ----------
        kopf4 = self.titel("Monotonie")
        probe = formel(r"f'(-3)=-64<0")
        fallend = reihe(text("fallend:", gewicht=SEMIBOLD), formel(r"(-\infty;-2]"))
        wachsend = reihe(text("wachsend:", gewicht=SEMIBOLD), formel(r"[-2;\infty)"))
        block4 = self.tafel(kopf4, probe, fallend, wachsend, abstand=0.5)
        with self.sprich(
            "Für die Monotonie heißt das: fallend bis minus 2, danach wachsend, und zwar über den Sattelpunkt hinweg."
        ):
            self.play(auftritt(kopf4), FadeIn(probe), run_time=0.6)
            self.warte_bis(0.3)
            self.play(FadeIn(fallend), run_time=0.5)
            self.warte_bis(0.55)
            self.play(FadeIn(wachsend), run_time=0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        kern = reihe(formel("f'(x)=0"), text("und"), formel("f''(x)=0"))
        liste = aufzaehlung(
            reihe(text("Vorzeichenwechsel von"), formel("f'", groesse=42), text("prüfen"), grundlinie=True, abstand=0.18),
            (text("mit Wechsel"), text("Extremstelle", gewicht=SEMIBOLD)),
            (text("ohne Wechsel"), text("Sattelstelle", farbe=HERVOR, gewicht=SEMIBOLD)),
            abstand=0.5,
        )
        self.tafel(kern, liste, abstand=0.7)
        with self.sprich(
            "Kurz gesagt: Sind f Strich und f zwei Strich beide 0, prüfen wir den Vorzeichenwechsel von f Strich. "
            "Mit Wechsel Extremstelle, ohne Wechsel Sattelstelle."
        ):
            self.play(FadeIn(kern), run_time=0.5)
            self.warte_bis(0.35)
            self.play(FadeIn(liste[0], shift=0.3 * RIGHT), run_time=0.5)
            self.warte_bis(0.68)
            self.play(FadeIn(liste[1], shift=0.3 * RIGHT), run_time=0.4)
            self.warte_bis(0.85)
            self.play(FadeIn(liste[2], shift=0.3 * RIGHT), run_time=0.4)
