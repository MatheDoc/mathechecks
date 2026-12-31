"""Check 06 – Venn-Diagramme interpretieren (ohne bedingte Wahrscheinlichkeiten).

Kernidee: Zwei Kreise zerlegen das Rechteck in vier Teilflächen. Erst die markierten Teilflächen benennen, dann
zusammensetzen; Flächeninhalt = Wahrscheinlichkeit. Oft gibt es mehrere gleichwertige Schreibweisen.
Beispiel: die beiden Fälle des Musterbeispiels (alles außer der Überlappung; nur die beiden Sicheln).
Die Ergebnismenge heißt im Video noch X, sonst überall Ω: beim nächsten Rendern omega="X" streichen.
"""
from manim import BOLD, RIGHT, UP, FadeIn, FadeOut, Write

from mcvideo import MCSzene, Venn, auftritt, aufzaehlung, formel, text
from mcvideo.theme import TEXT_LEISE

G_FORMEL = 56
G_TEXT = 40


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.6)
        venn = self.auf_buehne(Venn(omega="X"))
        self.venn = venn
        self.add(karte)
        massstab = venn.rahmen.width / Venn.BREITE
        namen = {
            "a": r"A\cap\overline{B}", "ab": r"A\cap B", "b": r"\overline{A}\cap B",
            "n": r"\overline{A}\cap\overline{B}",
        }
        schilder = {key: formel(tex, groesse=40).move_to(venn.ort(key)) for key, tex in namen.items()}
        schilder["n"].shift(massstab * (0.35 * UP + 0.3 * RIGHT))

        self.einstieg(
            "Welche Wahrscheinlichkeit", "zeigt die Fläche?",
            zusatz="(Venn-Diagramme)",
            bild=venn.aufbau(),
        )

        # ---------- Fläche und Inhalt ----------
        grundlage = self.tafel(
            text("Fläche = Ereignis", groesse=40, gewicht=BOLD),
            text("Flächeninhalt =\nWahrscheinlichkeit", groesse=40, gewicht=BOLD),
            text("Rechteck: Inhalt 1", groesse=G_TEXT, farbe=TEXT_LEISE),
            abstand=0.55,
        )
        with self.sprich(
            "Im Venn-Diagramm ist jede Fläche ein Ereignis und ihr Inhalt die Wahrscheinlichkeit. "
            "Das ganze Rechteck hat den Inhalt 1."
        ):
            self.play(auftritt(grundlage[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(grundlage[1]), run_time=0.5)
            self.warte_bis(0.65)
            self.play(auftritt(grundlage[2]), venn.markiere("a", "ab", "b", "n", deckkraft=0.3), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(grundlage, shift=0.25 * UP), venn.markiere(), run_time=0.4)

        # ---------- Vier Teilflächen ----------
        liste = aufzaehlung(
            (formel(namen["a"], groesse=G_FORMEL), text("A, aber nicht B", groesse=G_TEXT, farbe=TEXT_LEISE)),
            (formel(namen["ab"], groesse=G_FORMEL), text("Überlappung", groesse=G_TEXT, farbe=TEXT_LEISE)),
            (formel(namen["b"], groesse=G_FORMEL), text("B, aber nicht A", groesse=G_TEXT, farbe=TEXT_LEISE)),
            (formel(namen["n"], groesse=G_FORMEL), text("weder A noch B", groesse=G_TEXT, farbe=TEXT_LEISE)),
        )
        block = self.tafel(text("4 Teilflächen", groesse=46, gewicht=BOLD), liste, abstand=0.6)
        with self.sprich(
            "Zwei Kreise zerlegen das Rechteck in 4 Teilflächen: A ohne B, die Überlappung A und B, "
            "B ohne A und außerhalb beider Kreise: weder A noch B."
        ):
            self.play(auftritt(block[0]), run_time=0.4)
            for key, zeile, beginn in zip(("a", "ab", "b", "n"), liste, (0.15, 0.35, 0.6, 0.78)):
                self.warte_bis(beginn)
                self.play(venn.markiere(key), auftritt(zeile), FadeIn(schilder[key], scale=0.7), run_time=0.6)
        self.wait(0.6)
        self.play(FadeOut(block, shift=0.25 * UP), venn.markiere(), run_time=0.4)

        # ---------- Fall a: alles außer der Überlappung ----------
        self.fall(
            ("a", "b", "n"),
            [formel(r"P(\overline{A\cap B})", "=", r"1-P(A\cap B)", groesse=G_FORMEL),
             formel(r"=", r"P(\overline{A}\cup\overline{B})", groesse=G_FORMEL)],
            "Markiert ist alles außer der Überlappung. Das ist das Gegenereignis von A und B, also 1 minus P von "
            "A und B. Nicht beides heißt: nicht A oder nicht B.",
            ab=(0.3, 0.75),
        )

        # ---------- Fall b: die beiden Sicheln ----------
        self.fall(
            ("a", "b"),
            [formel(r"P(A\cap\overline{B})+P(\overline{A}\cap B)", groesse=G_FORMEL),
             formel(r"=", r"P(A\cup B)-P(A\cap B)", groesse=G_FORMEL)],
            "Jetzt nur die beiden Sicheln: A ohne B plus B ohne A. Oder anders: A oder B, "
            "ohne die Überlappung. Das ist entweder A oder B.",
            ab=(0.2, 0.6),
        )

        # ---------- Kurzfassung ----------
        punkte = aufzaehlung(
            text("Teilflächen benennen", groesse=44),
            text("Wahrscheinlichkeiten addieren", groesse=44),
            text("oder Gegenereignis nutzen", groesse=44),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Benenne die markierten Teilflächen und addiere ihre Wahrscheinlichkeiten. "
            "Fehlt nur wenig, nimm das Gegenereignis."
        ):
            for zeile, beginn, flaechen in zip(punkte, (0.1, 0.35, 0.65), (("a",), ("a", "b"), ("a", "b", "n"))):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), venn.markiere(*flaechen), run_time=0.5)
        self.wait(1.5)

    def fall(self, flaechen: tuple[str, ...], zeilen: list, sprechtext: str, ab: tuple[float, float]) -> None:
        """Eine markierte Fläche und ihre gleichwertigen Schreibweisen."""
        block = self.tafel(*zeilen, abstand=0.5)
        with self.sprich(sprechtext):
            self.play(self.venn.markiere(*flaechen), run_time=0.8)
            self.warte_bis(ab[0])
            self.play(Write(zeilen[0]), run_time=1.0)
            self.warte_bis(ab[1])
            self.play(Write(zeilen[1]), run_time=1.0)
        self.wait(0.8)
        self.play(FadeOut(block, shift=0.25 * UP), self.venn.markiere(), run_time=0.4)
