"""Check 05 – Gegenwahrscheinlichkeit und Satz von Sylvester.

Kernidee: P(A) + P(B) zählt die Überlappung doppelt, deshalb wird P(A ∩ B) einmal abgezogen. Die Formel verbindet
vier Wahrscheinlichkeiten: Sind drei bekannt, liefert Einsetzen die vierte. Gegenereignisse: 1 minus.
Beispiel: Musterbeispiel P(A) = 0,3, P(A ∩ B) = 0,2, P(A ∪ B) = 0,5, gesucht P(B) = 0,4. Ergänzt wie im zweiten
Teil des Trainings: P(nicht B) = 0,6 und P(weder A noch B) = 1 − 0,5 = 0,5. Prozentangaben im Aufgabentext
(etwa 45 %) stehen nur in der Kurzfassung.
"""
from manim import BOLD, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, Venn, auftritt, aufzaehlung, formel, text, untereinander, welle
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT_LEISE

G_FORMEL = 56
G_TEXT = 40


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.4)
        venn = self.auf_buehne(Venn())
        self.add(karte)

        self.einstieg(
            "Wie rechnest du mit", "Gegenwahrscheinlichkeit", "und Sylvester?",
            bild=venn.aufbau(),
        )

        # ---------- Gegeben ----------
        gegeben = VGroup(
            formel(r"P(A)=0{,}3", groesse=G_FORMEL),
            formel(r"P(A\cap B)=0{,}2", groesse=G_FORMEL),
            formel(r"P(A\cup B)=0{,}5", groesse=G_FORMEL),
        ).arrange(buff=0.2)
        gesucht = formel(r"P(B)=\,?", groesse=G_FORMEL, farbe=HERVOR)
        block = self.tafel(text("gegeben", groesse=G_TEXT, farbe=TEXT_LEISE), *gegeben,
                           text("gesucht", groesse=G_TEXT, farbe=TEXT_LEISE), gesucht, abstand=0.35)
        kopf = self.kopf(r"P(A)=0{,}3\quad P(A\cap B)=0{,}2\quad P(A\cup B)=0{,}5")
        with self.sprich(
            "Gegeben sind P von A gleich 0,3, P von A und B gleich 0,2 und P von A oder B gleich 0,5. "
            "Gesucht ist P von B."
        ):
            self.play(auftritt(block[0]), auftritt(gegeben[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(gegeben[1]), run_time=0.4)
            self.warte_bis(0.55)
            self.play(auftritt(gegeben[2]), run_time=0.4)
            self.warte_bis(0.8)
            self.play(auftritt(block[4]), auftritt(gesucht), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(VGroup(*block[:4]), target_position=kopf, scale=0.5), FadeIn(kopf),
                  FadeOut(VGroup(block[4], gesucht), shift=0.25 * UP), run_time=0.6)

        # ---------- Warum minus? ----------
        satz = formel(r"P(A\cup B)", "=", "P(A)", "+", "P(B)", "-", r"P(A\cap B)", groesse=G_FORMEL)
        satz[2].set_color(ROSE)
        satz[4].set_color(BLAU)
        satz[6].set_color(HERVOR)
        schicht_a = venn.schicht("a", "ab", farbe=ROSE)
        schicht_b = venn.schicht("ab", "b", farbe=BLAU)
        block = self.tafel(text("Satz von Sylvester", groesse=46, gewicht=BOLD), satz, abstand=0.6)
        with self.sprich(
            "Der Satz von Sylvester: P von A plus P von B zählt die Überlappung doppelt. "
            "Deshalb wird sie einmal abgezogen."
        ):
            self.play(auftritt(block[0]), Write(satz[:2]), run_time=0.8)
            self.warte_bis(0.25)
            self.play(FadeIn(schicht_a), Write(satz[2:4]), run_time=0.7)
            self.warte_bis(0.45)
            self.play(FadeIn(schicht_b), Write(satz[4]), run_time=0.7)
            self.warte_bis(0.6)
            self.play(welle(venn.ort("ab"), HERVOR), run_time=0.8)
            self.warte_bis(0.8)
            self.play(Write(satz[5:]), run_time=0.7)
        self.wait(0.5)

        # ---------- Einsetzen ----------
        zeile2 = formel("0{,}5", "=", "0{,}3", "+", "P(B)", "-", "0{,}2", groesse=G_FORMEL)
        zeile3 = formel("0{,}4", "=", "P(B)", groesse=G_FORMEL)
        zeile2[2].set_color(ROSE)
        zeile2[4].set_color(BLAU)
        zeile2[6].set_color(HERVOR)
        zeile3[2].set_color(BLAU)
        rechnung = untereinander(satz.copy(), zeile2, zeile3)
        self.tafel(rechnung)
        with self.sprich(
            "Drei der vier Werte sind bekannt. Einsetzen: 0,5 gleich 0,3 plus P von B minus 0,2. "
            "Also ist P von B gleich 0,4."
        ):
            self.play(FadeOut(block[0], shift=0.25 * UP), satz.animate.move_to(rechnung[0]), run_time=0.6)
            self.warte_bis(0.3)
            self.play(*[TransformFromCopy(satz[i], zeile2[i]) for i in range(7)], run_time=1.2)
            self.warte_bis(0.75)
            self.play(Write(zeile3), run_time=0.8)
        self.wait(0.6)
        ergebnis = formel(r"P(B)=0{,}4", groesse=G_FORMEL, farbe=BLAU)
        self.play(FadeOut(VGroup(satz, zeile2), shift=0.25 * UP), FadeOut(zeile3), FadeOut(schicht_a),
                  FadeOut(schicht_b), run_time=0.5)

        # ---------- Gegenwahrscheinlichkeit ----------
        gegen_b = untereinander(
            formel(r"P(\overline{B})", "=", "1-P(B)", groesse=G_FORMEL),
            formel(r"\phantom{P}", "=", r"1-0{,}4=", "0{,}6", groesse=G_FORMEL),
        )
        weder = untereinander(
            formel(r"P(\overline{A}\cap\overline{B})", "=", r"1-P(A\cup B)", groesse=G_FORMEL),
            formel(r"\phantom{P}", "=", r"1-0{,}5=", "0{,}5", groesse=G_FORMEL),
        )
        gegen_b[1][3].set_color(HERVOR)
        weder[1][3].set_color(HERVOR)
        block = self.tafel(text("Gegenwahrscheinlichkeit", groesse=46, gewicht=BOLD), ergebnis, gegen_b,
                           abstand=0.6)
        with self.sprich(
            "Nicht B ist alles außerhalb von B. Zusammen ergeben B und nicht B 1, "
            "also ist P von nicht B gleich 1 minus 0,4, gleich 0,6."
        ):
            self.play(auftritt(block[0]), auftritt(ergebnis), run_time=0.5)
            self.warte_bis(0.2)
            self.play(venn.markiere("a", "n"), run_time=0.7)
            self.warte_bis(0.6)
            self.play(Write(gegen_b), run_time=1.0)
        self.wait(0.4)
        weder.move_to(gegen_b).align_to(gegen_b, UP)
        with self.sprich(
            "Weder A noch B ist das Gegenereignis von A oder B: 1 minus 0,5, gleich 0,5."
        ):
            self.play(FadeOut(gegen_b, shift=0.25 * UP), venn.markiere("n"), run_time=0.7)
            self.warte_bis(0.35)
            self.play(Write(weder), run_time=1.0)
        self.wait(0.6)
        self.play(FadeOut(VGroup(block[0], ergebnis, weder), shift=0.25 * UP), venn.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        punkte = aufzaehlung(
            formel(r"P(\overline{A})=1-P(A)", groesse=G_FORMEL),
            formel(r"P(A\cup B)=P(A)+P(B)-P(A\cap B)", groesse=G_FORMEL),
            text("3 Werte bekannt: einsetzen, auflösen", groesse=G_TEXT, farbe=TEXT_LEISE),
            text("Prozent als Dezimalzahl: 45 % = 0,45", groesse=G_TEXT, farbe=TEXT_LEISE),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Gegenwahrscheinlichkeit ist 1 minus. Bei oder ziehst du die Überlappung einmal ab. "
            "Drei Werte bekannt, dann einsetzen. Prozente rechnest du als Dezimalzahl."
        ):
            for zeile, beginn, flaechen in zip(punkte, (0.05, 0.3, 0.6, 0.8),
                                                (("b", "n"), ("a", "ab", "b"), (), ())):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), venn.markiere(*flaechen) if flaechen else venn.markiere(), run_time=0.5)
        self.wait(1.5)
