"""Check 01 – Ereignisse in Text, Symbol und Menge.

Kernidee: Jede Zahl steht in ihrer Fläche des Venn-Diagramms. Übersetzt wird über die Flächen: „nicht“ ist der
Querstrich, „und“ der Schnitt, „oder“ die Vereinigung (einschließlich beider); die Menge liest man an den Flächen ab.
Beispiel: Glücksrad 1 bis 10 mit A „gerade“ und B „größer als 6“ wie im Musterbeispiel, vier der sechs Richtungen
(Text → Menge, Text → Symbol, Symbol → Menge, Menge → Text); Symbol → Text und Menge → Symbol gehen ebenso.
Flächen: nur A {2, 4, 6}, A ∩ B {8, 10}, nur B {7, 9}, außerhalb {1, 3, 5}.
"""
from manim import BOLD, DOWN, UP, FadeIn, FadeOut, MathTex, VGroup, Write

from mcvideo import MCSzene, Venn, auftritt, aufzaehlung, einpassen, formel, legende, reihe, text, wortlaut
from mcvideo.theme import BREITE, KOPF_Y, TEXT_LEISE

G_FORMEL = 60
G_TEXT = 40


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.6)
        venn = self.auf_buehne(Venn(elemente={
            "a": ["2", "4", "6"], "ab": ["8", "10"], "b": ["7", "9"], "n": ["1", "3", "5"],
        }))
        self.venn = venn
        self.add(karte)

        self.einstieg(
            "Wie übersetzt du", "Ereignisse?",
            zusatz="(Text, Symbol und Menge)",
            bild=venn.aufbau(),
        )

        # ---------- Sachzusammenhang ----------
        ereignisse = legende(
            (formel("A", groesse=60), text("Die Zahl ist gerade.", groesse=G_TEXT)),
            (formel("B", groesse=60), text("Die Zahl ist größer als 6.", groesse=G_TEXT)),
            abstand=0.5,
        )
        sach = self.tafel(text("Glücksrad mit den Zahlen 1 bis 10", groesse=G_TEXT, farbe=TEXT_LEISE), ereignisse,
                          abstand=0.7)
        kopf = reihe(
            reihe(formel("A", groesse=36), text("gerade", groesse=26), abstand=0.18),
            reihe(formel("B", groesse=36), text("größer als 6", groesse=26), abstand=0.18),
            abstand=0.7,
        )
        einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])
        with self.sprich(
            "Ein Glücksrad mit den Zahlen 1 bis 10. A: Die Zahl ist gerade. B: Die Zahl ist größer als 6. "
            "Jede Zahl steht in ihrer Fläche."
        ):
            self.play(auftritt(sach[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(ereignisse[0]), venn.zeige_elemente("a", "ab"), run_time=0.9)
            self.warte_bis(0.55)
            self.play(auftritt(ereignisse[1]), venn.zeige_elemente("b"), run_time=0.9)
            self.warte_bis(0.85)
            self.play(venn.zeige_elemente("n"), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(sach, target_position=kopf, scale=0.5), FadeIn(kopf), run_time=0.6)

        # ---------- Wörterbuch ----------
        woerter = legende(
            (text("nicht", groesse=44, gewicht=BOLD), formel(r"\overline{A}", groesse=G_FORMEL)),
            (text("und", groesse=44, gewicht=BOLD), formel(r"A\cap B", groesse=G_FORMEL)),
            (text("oder", groesse=44, gewicht=BOLD), formel(r"A\cup B", groesse=G_FORMEL)),
            abstand=0.5,
        )
        block = self.tafel(woerter)
        with self.sprich(
            "Nicht ist der Querstrich, und ist der Schnitt, oder ist die Vereinigung. "
            "Oder schließt beides mit ein."
        ):
            self.play(auftritt(woerter[0]), venn.markiere("b", "n"), run_time=0.7)
            self.warte_bis(0.3)
            self.play(auftritt(woerter[1]), venn.markiere("ab"), run_time=0.7)
            self.warte_bis(0.55)
            self.play(auftritt(woerter[2]), venn.markiere("a", "ab", "b"), run_time=0.7)
        self.wait(0.6)
        self.play(FadeOut(block, shift=0.25 * UP), venn.markiere(), run_time=0.4)

        # ---------- Vier Richtungen ----------
        self.fall(
            "Text → Menge",
            wortlaut("weder gerade noch größer als 6", signal=("weder", "noch"), groesse=40),
            formel(r"\lbrace 1,3,5\rbrace", groesse=G_FORMEL),
            ("n",),
            "Weder gerade noch größer als 6: Das liegt außerhalb beider Kreise. Also 1, 3 und 5.",
            flaeche_ab=0.45,
        )
        self.fall(
            "Text → Symbol",
            wortlaut("ungerade oder größer als 6", signal=("ungerade", "oder"), groesse=40),
            formel(r"\overline{A}\cup B", groesse=G_FORMEL),
            ("ab", "b", "n"),
            "Ungerade oder größer als 6: Ungerade heißt nicht A, oder ist die Vereinigung. "
            "Also nicht A vereinigt B.",
            flaeche_ab=0.55,
        )
        self.fall(
            "Symbol → Menge",
            formel(r"A\cap\overline{B}", groesse=G_FORMEL),
            formel(r"\lbrace 2,4,6\rbrace", groesse=G_FORMEL),
            ("a",),
            "A geschnitten nicht B: gerade, aber nicht größer als 6. Das ist A ohne die Überlappung: 2, 4 und 6.",
            flaeche_ab=0.5,
        )
        self.fall(
            "Menge → Text",
            formel(r"\lbrace 2,4,6,7,9\rbrace", groesse=G_FORMEL),
            wortlaut("entweder gerade oder größer als 6,", "aber nicht beides", signal=("entweder", "nicht beides"),
                     groesse=36),
            ("a", "b"),
            "Umgekehrt: 2, 4, 6, 7 und 9. Das sind beide Kreise ohne die Überlappung, 8 und 10 fehlen. "
            "Also entweder gerade oder größer als 6, aber nicht beides.",
            flaeche_ab=0.3,
        )

        # ---------- Kurzfassung ----------
        def bedeutung(inhalt: str) -> VGroup:
            return text(inhalt, groesse=G_TEXT, farbe=TEXT_LEISE)

        punkte = aufzaehlung(
            (formel(r"\overline{A}", groesse=G_FORMEL), bedeutung("nicht A")),
            (formel(r"A\cap B", groesse=G_FORMEL), bedeutung("A und B")),
            (formel(r"A\cup B", groesse=G_FORMEL), bedeutung("A oder B, auch beides")),
            (formel(r"\overline{A}\cap\overline{B}", groesse=G_FORMEL), bedeutung("weder A noch B")),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Querstrich heißt nicht, Schnitt und, Vereinigung oder. Weder noch liegt außerhalb."
        ):
            for zeile, beginn, flaechen in zip(punkte, (0.1, 0.3, 0.5, 0.7),
                                                (("b", "n"), ("ab",), ("a", "ab", "b"), ("n",))):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), venn.markiere(*flaechen), run_time=0.5)
        self.wait(1.5)

    def fall(self, titel: str, von: VGroup, nach: VGroup, flaechen: tuple[str, ...], sprechtext: str,
             flaeche_ab: float) -> None:
        """Eine Übersetzungsrichtung: Überschrift, Ausgangsform, markierte Fläche, Zielform."""
        pfeil = formel(r"\Downarrow", groesse=50, farbe=TEXT_LEISE)
        block = self.tafel(text(titel, groesse=40, gewicht=BOLD, farbe=TEXT_LEISE), von, pfeil, nach, abstand=0.5)
        with self.sprich(sprechtext):
            self.play(auftritt(block[0]), auftritt(von), run_time=0.6)
            self.warte_bis(flaeche_ab)
            self.play(self.venn.markiere(*flaechen), run_time=0.7)
            self.warte_bis(min(flaeche_ab + 0.25, 0.85))
            self.play(FadeIn(pfeil, shift=0.15 * DOWN), Write(nach) if isinstance(nach, MathTex) else auftritt(nach),
                      run_time=0.8)
        self.wait(0.8)
        self.play(FadeOut(block, shift=0.25 * UP), self.venn.markiere(), run_time=0.4)
