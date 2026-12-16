"""Check 12 – Komplizierte Wendefälle.

Kernidee: Sind f'' und f''' beide 0, entscheidet der Vorzeichenwechsel von f'': ohne Wechsel keine Wendestelle.
Beispiel: f(x) = 0,75x^5 - 7,5x^3 - 15x^2 aus dem Musterbeispiel; das Bild zeigt den Graphen von f''.
"""
from manim import DOWN, LEFT, RIGHT, SEMIBOLD, UP, Dot, FadeIn, FadeOut, GrowFromCenter, Write

from mcvideo import MCSzene, auftritt, aufzaehlung, formel, reihe, text, welle, zeichnen
from mcvideo.theme import ACHSE, BLAU, GRAPH, HERVOR, ROSE, S_SCHRITT, TEXT_LEISE


def f2(x: float) -> float:
    return 15 * (x + 1) ** 2 * (x - 2)


class Video(MCSzene):
    def titel(self, inhalt: str) -> object:
        return text(inhalt, groesse=S_SCHRITT, gewicht=SEMIBOLD)

    def inhalt(self) -> None:
        achsen = self.achsen(x=(-2.5, 3, 1), y=(-80, 40, 20), x_zahlen=(-2, 1), y_zahlen=(-60, -40, -20, 20))
        graph = achsen.plot(f2, x_range=[-2.13, 2.25], color=GRAPH, stroke_width=6)
        name = formel("f''", groesse=44).next_to(achsen.c2p(2.2, f2(2.2)), RIGHT, buff=0.15)
        ort_b, ort_w = achsen.c2p(-1, 0), achsen.c2p(2, 0)
        zahl_b = formel("-1", groesse=32, farbe=ACHSE).next_to(ort_b, UP, buff=0.15)
        zahl_w = formel("2", groesse=32, farbe=ACHSE).next_to(ort_w, DOWN + RIGHT, buff=0.1)
        self.add(self.buehne(), achsen, zahl_b, zahl_w)

        self.einstieg(
            "Wie entscheidest du, wenn", "auch f‴ gleich 0 ist?",
            zusatz="(Wendestelle oder nicht)",
            bild=[*zeichnen(graph), FadeIn(name)],
            kopf=self.kopf(r"f(x)=0{,}75x^5-7{,}5x^3-15x^2"),
            sprechtext="Wie entscheidest du, wenn auch f drei Strich gleich 0 ist? Wendestelle oder nicht?",
        )

        # ---------- Kandidaten ----------
        kopf1 = self.titel("Kandidaten")
        zweite = formel(r"f''(x)=15x^3-45x-30")
        faktoren = formel(r"=15(x+1)^2(x-2)")
        kandidaten = reihe(formel("x=-1", farbe=HERVOR), text("oder"), formel("x=2", farbe=HERVOR))
        block1 = self.tafel(kopf1, zweite, faktoren, kandidaten, abstand=0.5)
        punkt_b, punkt_w = Dot(ort_b, color=HERVOR, radius=0.13), Dot(ort_w, color=HERVOR, radius=0.13)
        with self.sprich("Zuerst die zweite Ableitung gleich 0."):
            self.play(auftritt(kopf1), run_time=0.5)
            self.play(Write(zweite), run_time=1.1)
            self.play(FadeIn(faktoren), run_time=0.5)
        with self.sprich("Die Kandidaten sind minus 1 und 2."):
            self.play(
                Write(kandidaten), GrowFromCenter(punkt_b), GrowFromCenter(punkt_w),
                zahl_b.animate.set_color(HERVOR), zahl_w.animate.set_color(HERVOR), run_time=1,
            )
        self.play(FadeOut(block1, shift=0.25 * UP), run_time=0.4)

        # ---------- Dritte Ableitung ----------
        kopf2 = self.titel("Dritte Ableitung prüfen")
        dritte = formel(r"f'''(x)=45x^2-45")
        wende = reihe(formel(r"f'''(2)=135\neq 0"), formel(r"\Rightarrow"), text("Wendestelle", farbe=BLAU, gewicht=SEMIBOLD))
        offen = reihe(formel(r"f'''(-1)=0"), formel(r"\Rightarrow"), text("keine Entscheidung", farbe=HERVOR, gewicht=SEMIBOLD))
        block2 = self.tafel(kopf2, dritte, wende, offen, abstand=0.5)
        with self.sprich("Dann die dritte Ableitung."):
            self.play(auftritt(kopf2), Write(dritte), run_time=1.1)
        with self.sprich("Bei 2 ist sie nicht 0: Wendestelle."):
            self.play(Write(wende[0]), run_time=1)
            self.play(
                FadeIn(wende[1:], shift=0.2 * RIGHT), punkt_w.animate.set_color(BLAU), zahl_w.animate.set_color(BLAU),
                run_time=0.6,
            )
        with self.sprich("Bei minus 1 ist sie 0. Damit lässt sich nichts entscheiden."):
            self.play(Write(offen[0]), run_time=0.9)
            self.warte_bis(0.5)
            self.play(FadeIn(offen[1:], shift=0.2 * RIGHT), run_time=0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), run_time=0.4)

        # ---------- Vorzeichenwechsel ----------
        kopf3 = reihe(
            self.titel("Vorzeichen von"), formel("f''", groesse=44), self.titel("um"), formel("x=-1", groesse=44, farbe=HERVOR),
            grundlinie=True, abstand=0.18,
        )
        davor = reihe(text("davor:", farbe=TEXT_LEISE), formel("f''(-2)=-60<0"))
        danach = reihe(text("danach:", farbe=TEXT_LEISE), formel("f''(0)=-30<0"))
        folgerung = text("kein Vorzeichenwechsel", gewicht=SEMIBOLD)
        keine = text("keine Wendestelle", groesse=48, farbe=HERVOR, gewicht=SEMIBOLD)
        block3 = self.tafel(kopf3, davor, danach, folgerung, keine, abstand=0.45)
        with self.sprich("Also prüfen wir das Vorzeichen der zweiten Ableitung links und rechts von minus 1."):
            self.play(auftritt(kopf3), run_time=0.5)
        with self.sprich("Beide Male negativ."):
            self.play(FadeIn(davor), FadeIn(danach), run_time=0.6)
        with self.sprich("Der Graph von f zwei Strich berührt die x-Achse nur."):
            self.play(welle(ort_b, HERVOR), run_time=0.9)
        with self.sprich("Kein Vorzeichenwechsel, keine Wendestelle."):
            self.play(auftritt(folgerung), run_time=0.5)
            self.warte_bis(0.55)
            self.play(auftritt(keine), run_time=0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), run_time=0.4)

        # ---------- Krümmung ----------
        kopf4 = self.titel("Krümmung")
        probe = formel(r"f''(3)=240>0")
        rechts = reihe(text("rechtsgekrümmt:", farbe=ROSE, gewicht=SEMIBOLD), formel(r"(-\infty;2]"))
        links = reihe(text("linksgekrümmt:", farbe=BLAU, gewicht=SEMIBOLD), formel(r"[2;\infty)"))
        block4 = self.tafel(kopf4, probe, rechts, links, abstand=0.5)
        unten = achsen.get_area(graph, x_range=(-2.13, 2), color=ROSE, opacity=0.22)
        oben = achsen.get_area(graph, x_range=(2, 2.25), color=BLAU, opacity=0.3)
        with self.sprich("Für die Krümmung heißt das: rechtsgekrümmt bis 2, danach linksgekrümmt."):
            self.play(auftritt(kopf4), FadeIn(probe), run_time=0.6)
            self.warte_bis(0.35)
            self.play(FadeIn(rechts), FadeIn(unten), run_time=0.6)
            self.warte_bis(0.7)
            self.play(FadeIn(links), FadeIn(oben), run_time=0.6)
        self.play(FadeOut(block4, shift=0.25 * UP), run_time=0.4)

        # ---------- Kurzfassung ----------
        kern = reihe(formel("f''(x)=0"), text("und"), formel("f'''(x)=0"))
        liste = aufzaehlung(
            reihe(text("Vorzeichenwechsel von"), formel("f''", groesse=42), text("prüfen"), grundlinie=True, abstand=0.18),
            (text("mit Wechsel"), text("Wendestelle", farbe=BLAU, gewicht=SEMIBOLD)),
            (text("ohne Wechsel"), text("keine Wendestelle", farbe=HERVOR, gewicht=SEMIBOLD)),
            abstand=0.5,
        )
        self.tafel(kern, liste, abstand=0.7)
        with self.sprich(
            "Kurz gesagt: Sind f zwei Strich und f drei Strich beide 0, prüfen wir den Vorzeichenwechsel "
            "von f zwei Strich. Nur mit Wechsel ist es eine Wendestelle."
        ):
            self.play(FadeIn(kern), run_time=0.5)
            self.warte_bis(0.4)
            self.play(FadeIn(liste[0], shift=0.3 * RIGHT), run_time=0.5)
            self.warte_bis(0.75)
            self.play(FadeIn(liste[1], shift=0.3 * RIGHT), FadeIn(liste[2], shift=0.3 * RIGHT), run_time=0.5)
