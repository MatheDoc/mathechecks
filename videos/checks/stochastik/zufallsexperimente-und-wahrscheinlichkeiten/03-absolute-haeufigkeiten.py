"""Check 03 – Wahrscheinlichkeiten aus absoluten Häufigkeiten.

Kernidee: Zwei Schritte. Gesamtanzahl = Summe aller Gruppen; dann die passenden Gruppen addieren und durch die
Gesamtanzahl teilen. Welche Gruppen passen, sagen die Signalwörter (und, oder, entweder … oder, weder … noch).
Beispiel: Musterbeispiel Fitnessstudio (84, 126, 57, 33; zusammen 300) mit allen fünf Fragearten des Trainings.
Die vier Gruppen stehen als Tafel auf der Bühne (Vertrag in den Spalten, Kurse in den Zeilen), ohne Summen.
"""
from manim import BOLD, DOWN, UP, Animation, AnimationGroup, FadeIn, FadeOut, Line, TransformFromCopy, VGroup, Write

from mcvideo import MCSzene, auftritt, formel, kurzfassung, reihe, tabelle, text, wortlaut
from mcvideo.theme import HERVOR, KOPF_Y, TEXT, TEXT_LEISE

G_FORMEL = 60
G_TEXT = 40

# (Zeile, Spalte): Zeile 0 = nutzt Kurse, 1 = keine Kurse; Spalte 0 = Jahresvertrag, 1 = Monatsvertrag
ANZAHL = {(0, 0): 84, (1, 0): 126, (0, 1): 57, (1, 1): 33}


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.6)
        kopfzeile = (formel(r"\phantom{0}", groesse=30), text("Jahresvertrag", groesse=30, farbe=TEXT_LEISE),
                     text("Monatsvertrag", groesse=30, farbe=TEXT_LEISE))
        zeilen = [
            (text("Kurse", groesse=30, farbe=TEXT_LEISE), formel("84", groesse=64), formel("57", groesse=64)),
            (text("keine Kurse", groesse=30, farbe=TEXT_LEISE), formel("126", groesse=64), formel("33", groesse=64)),
        ]
        tafel = self.auf_buehne(tabelle(kopfzeile, *zeilen, abstand=(0.8, 0.55)))
        self.zellen = {(z, s): tafel[z + 1][s + 1] for z in range(2) for s in range(2)}
        self.add(karte)

        self.einstieg(
            "Wie berechnest du", "Wahrscheinlichkeiten", "aus Anzahlen?",
            bild=[FadeIn(tafel, shift=0.2 * UP)],
        )

        # ---------- Sachzusammenhang ----------
        lage = self.tafel(
            text("Fitnessstudio", groesse=46, gewicht=BOLD),
            text("Ein Mitglied wird zufällig ausgewählt.", groesse=G_TEXT),
            abstand=0.5,
        )
        with self.sprich(
            "Ein Fitnessstudio: Jedes Mitglied hat einen Jahres- oder Monatsvertrag und nutzt Kurse oder nicht. "
            "Ein Mitglied wird zufällig ausgewählt."
        ):
            self.play(auftritt(lage[0]), run_time=0.5)
            self.warte_bis(0.65)
            self.play(auftritt(lage[1]), run_time=0.5)
        self.play(FadeOut(lage, shift=0.25 * UP), run_time=0.4)

        # ---------- Schritt 1: Gesamtanzahl ----------
        summe = formel("84+126+57+33", "=", "300", groesse=G_FORMEL)
        summe[2].set_color(HERVOR)
        block = self.tafel(text("1. Gesamtanzahl", groesse=G_TEXT, gewicht=BOLD, farbe=TEXT_LEISE), summe,
                           abstand=0.6)
        kopf = reihe(text("gesamt:", groesse=32), formel("300", groesse=42), grundlinie=True).move_to([0, KOPF_Y, 0])
        with self.sprich("Zuerst die Gesamtanzahl: Alle 4 Gruppen zusammen sind 300 Mitglieder."):
            self.play(auftritt(block[0]), run_time=0.4)
            self.warte_bis(0.3)
            self.play(self.faerbe(*ANZAHL), Write(summe[0]), run_time=0.9)
            self.warte_bis(0.75)
            self.play(FadeIn(summe[1:]), run_time=0.5)
        self.play(TransformFromCopy(summe[2], kopf[1]), FadeIn(kopf[0]), run_time=0.7)
        self.play(FadeOut(block, shift=0.25 * UP), self.faerbe(), run_time=0.4)

        # ---------- Schritt 2: passende Gruppen durch Gesamtanzahl ----------
        zaehler = text("passende Anzahl", groesse=G_TEXT)
        nenner = text("Gesamtanzahl", groesse=G_TEXT)
        bruch = VGroup(zaehler, Line(stroke_width=3).set_width(zaehler.width + 0.2), nenner).arrange(DOWN, buff=0.15)
        regel = VGroup(formel("P=", groesse=G_FORMEL), bruch).arrange(buff=0.25)
        block = self.tafel(text("2. relative Häufigkeit", groesse=G_TEXT, gewicht=BOLD, farbe=TEXT_LEISE), regel,
                           abstand=0.6)
        with self.sprich("Dann addierst du die passenden Gruppen und teilst durch 300."):
            self.play(auftritt(block[0]), run_time=0.4)
            self.play(auftritt(regel), run_time=0.8)
        self.wait(0.5)
        self.play(FadeOut(block, shift=0.25 * UP), run_time=0.4)

        # ---------- Fälle ----------
        self.fall(wortlaut("Jahresvertrag"), [(0, 0), (1, 0)], r"\frac{84+126}{300}", "0{,}7",
                  "Jahresvertrag: die beiden Gruppen mit Jahresvertrag. 210 durch 300 ergibt 0,7.")
        self.fall(wortlaut("Monatsvertrag und Kurse", signal=("und",)), [(0, 1)], r"\frac{57}{300}", "0{,}19",
                  "Monatsvertrag und Kurse: Beides trifft nur auf eine Gruppe zu. 0,19.")
        self.fall(wortlaut("Jahresvertrag oder Kurse", signal=("oder",)), [(0, 0), (1, 0), (0, 1)],
                  r"\frac{84+126+57}{300}", "0{,}89",
                  "Jahresvertrag oder Kurse: alle mit mindestens einer Eigenschaft, also 3 Gruppen. 0,89.")
        self.fall(wortlaut("entweder Jahresvertrag oder Kurse", signal=("entweder", "oder")), [(1, 0), (0, 1)],
                  r"\frac{126+57}{300}", "0{,}61",
                  "Entweder Jahresvertrag oder Kurse: genau eine Eigenschaft. Die Gruppe mit beidem fällt weg. 0,61.")
        self.fall(wortlaut("weder Jahresvertrag noch Kurse", signal=("weder", "noch")), [(1, 1)],
                  r"\frac{33}{300}", "0{,}11",
                  "Weder Jahresvertrag noch Kurse: Übrig bleibt die letzte Gruppe. 0,11.")

        # ---------- Kurzfassung ----------
        schritte = kurzfassung(
            text("alle Gruppen addieren", groesse=44),
            text("passende Gruppen addieren,\ndurch die Gesamtanzahl teilen", groesse=44),
        )
        self.tafel(schritte)
        with self.sprich(
            "Kurz gesagt: Erst alle Gruppen addieren. Dann die passenden Gruppen addieren "
            "und durch die Gesamtanzahl teilen."
        ):
            self.play(auftritt(schritte[0]), self.faerbe(*ANZAHL), run_time=0.6)
            self.warte_bis(0.4)
            self.play(auftritt(schritte[1]), self.faerbe((0, 0), (1, 0)), run_time=0.6)
        self.wait(1.5)

    def faerbe(self, *felder: tuple[int, int]) -> Animation:
        """Färbt die Anzahlen der genannten Gruppen orange, die übrigen weiß."""
        return AnimationGroup(*[
            zelle.animate.set_color(HERVOR if feld in felder else TEXT) for feld, zelle in self.zellen.items()
        ])

    def fall(self, frage: VGroup, felder: list[tuple[int, int]], bruch: str, ergebnis: str, sprechtext: str) -> None:
        """Eine Frage: Wortlaut, passende Gruppen auf der Bühne, Bruch und Ergebnis."""
        rechnung = formel("P=", bruch, "=", ergebnis, groesse=G_FORMEL)
        rechnung[3].set_color(HERVOR)
        block = self.tafel(frage, rechnung, abstand=0.7)
        with self.sprich(sprechtext):
            self.play(auftritt(frage), run_time=0.5)
            self.warte_bis(0.3)
            self.play(self.faerbe(*felder), run_time=0.6)
            self.warte_bis(0.5)
            self.play(Write(rechnung[:2]), run_time=0.8)
            self.warte_bis(0.85)
            self.play(FadeIn(rechnung[2:]), run_time=0.4)
        self.wait(0.6)
        self.play(FadeOut(block, shift=0.25 * UP), self.faerbe(), run_time=0.4)
