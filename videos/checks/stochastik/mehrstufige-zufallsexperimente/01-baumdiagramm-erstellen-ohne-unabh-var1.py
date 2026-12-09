"""Check 01 – Baumdiagramm vervollständigen (Pfadmultiplikationsregel direkt).

Kernidee: Fehlende Äste am Knoten zu 1 ergänzen, dann entlang des Pfades multiplizieren (Anteil vom Anteil).
Beispiel: gegebene Felder ①, ③, ⑥ wie im Musterbeispiel, ohne Sachzusammenhang; abweichend ③ = 0,6 statt 0,5,
damit sich ③/④ und ⑦/⑧ unterscheiden. Runden kommt nicht vor.
"""
from manim import BOLD, UP, FadeOut, Text, VGroup, Write

from mcvideo import Baumdiagramm, MCSzene, auftritt, aufzaehlung, feldnummer, formel, reihe, text
from mcvideo.theme import BLAU, HERVOR, TEXT_LEISE

G_FORMEL = 52
G_NUMMER = 40


def titel(inhalt: str) -> Text:
    """Überschrift eines Abschnitts."""
    return text(inhalt, groesse=40, gewicht=BOLD)


def zeile(nr: int, *teile: str, farben: dict[int, str]) -> VGroup:
    """Rechnung für ein Feld: Feldnummer wie im Baum, dann die Formelteile; farben färbt Teile (Index → Farbe)."""
    rechnung = formel(*teile, groesse=G_FORMEL)
    for index, farbe in farben.items():
        rechnung[index].set_color(farbe)
    return reihe(feldnummer(nr, groesse=G_NUMMER, farbe=HERVOR), rechnung, abstand=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        baum = self.auf_buehne(Baumdiagramm(pa=0.3, pba=0.6, pbna=0.8, luecken=(2, 4, 5, 7, 8, 9, 10)))
        self.add(karte)

        self.einstieg(
            "Wie vervollständigst du", "das Baumdiagramm?",
            zusatz="(Pfadmultiplikationsregel)",
            bild=baum.aufbau(),
        )

        # ---------- Gegeben ----------
        with self.sprich("Gegeben sind 3 Äste. Alle anderen Felder fehlen noch."):
            self.warte_bis(0.2)
            self.play(baum.markiere(aeste={"A": HERVOR, "AB": HERVOR, "nAnB": HERVOR}, knoten=False), run_time=0.7)
        self.wait(0.4)
        self.play(baum.markiere(), run_time=0.4)

        # ---------- An jedem Knoten: Summe 1 ----------
        feld2 = zeile(2, "=", "1-", "0{,}3", "=", "0{,}7", farben={2: BLAU, 4: HERVOR})
        feld4 = zeile(4, "=", "1-", "0{,}6", "=", "0{,}4", farben={2: BLAU, 4: HERVOR})
        feld5 = zeile(5, "=", "1-", "0{,}2", "=", "0{,}8", farben={2: BLAU, 4: HERVOR})
        block1 = self.tafel(titel("An jedem Knoten: Summe 1"), feld2, feld4, feld5, abstand=0.5)
        with self.sprich(
            "Von jedem Knoten gehen 2 Äste aus, und zusammen ergeben sie immer 1. "
            "So bekommen wir Feld 2, Feld 4 und Feld 5."
        ):
            self.play(auftritt(block1[0]), run_time=0.5)
            self.warte_bis(0.15)
            self.play(baum.markiere(aeste={"A": BLAU, "nA": HERVOR}), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(feld2), run_time=0.8)
            self.play(baum.fuelle(2, quelle=feld2[1][4]), run_time=0.7)
            self.play(baum.markiere(aeste={"AB": BLAU, "AnB": HERVOR}), Write(feld4), run_time=0.8)
            self.play(baum.fuelle(4, quelle=feld4[1][4]), run_time=0.7)
            self.play(baum.markiere(aeste={"nAnB": BLAU, "nAB": HERVOR}), Write(feld5), run_time=0.8)
            self.play(baum.fuelle(5, quelle=feld5[1][4]), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Pfadmultiplikationsregel ----------
        feld7 = zeile(7, "=", "0{,}3", r"\cdot", "0{,}6", "=", "0{,}18", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld8 = zeile(8, "=", "0{,}3", r"\cdot", "0{,}4", "=", "0{,}12", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld9 = zeile(9, "=", "0{,}7", r"\cdot", "0{,}8", "=", "0{,}56", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld10 = zeile(10, "=", "0{,}7", r"\cdot", "0{,}2", "=", "0{,}14", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block2 = self.tafel(titel("Pfadmultiplikationsregel"), feld7, feld8, feld9, feld10, abstand=0.45)
        with self.sprich(
            "Jetzt die Pfadenden. Entlang eines Pfades multiplizieren wir: 0,3 mal 0,6 gleich 0,18. "
            "Am Pfadende steht also ein Anteil vom Anteil: 60 % von 30 %."
        ):
            self.play(auftritt(block2[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(baum.markiere(aeste={"A": BLAU, "AB": BLAU}, enden={"AB": HERVOR}), run_time=0.6)
            self.play(Write(feld7), run_time=1.0)
            self.play(baum.fuelle(7, quelle=feld7[1][5]), run_time=0.8)
        with self.sprich("Genauso für die anderen 3 Pfade."):
            for nr, feld, pfad in ((8, feld8, "AnB"), (9, feld9, "nAB"), (10, feld10, "nAnB")):
                erster = "nA" if pfad.startswith("n") else "A"
                self.play(
                    baum.markiere(aeste={erster: BLAU, pfad: BLAU}, enden={pfad: HERVOR}), Write(feld), run_time=0.7,
                )
                self.play(baum.fuelle(nr, quelle=feld[1][5]), run_time=0.5)
        self.wait(0.4)
        self.play(FadeOut(block2, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kontrolle ----------
        summe = formel("0{,}18", "+", "0{,}12", "+", "0{,}56", "+", "0{,}14", "=", "1", groesse=G_FORMEL)
        for i in (0, 2, 4, 6):
            summe[i].set_color(HERVOR)
        block3 = self.tafel(titel("Kontrolle"), summe, abstand=0.6)
        with self.sprich("Zur Kontrolle: Alle 4 Pfadenden zusammen ergeben 1. Passt."):
            self.play(auftritt(block3[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(baum.markiere(enden=dict.fromkeys(baum.PFADE, HERVOR)), Write(summe), run_time=1.2)
        self.wait(0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=36, farbe=TEXT_LEISE)

        def regeltext(inhalt: str) -> Text:
            return text(inhalt, groesse=36)

        punkte = aufzaehlung(
            (stichwort("Knoten"), regeltext("Äste ergänzen zu 1")),
            (stichwort("Pfad"), regeltext("Äste multiplizieren")),
            (stichwort("Kontrolle"), regeltext("Pfadenden ergeben 1")),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Am Knoten ergänzt du die Äste zu 1, entlang des Pfades multiplizierst du, "
            "und alle Pfadenden zusammen ergeben 1."
        ):
            self.play(auftritt(punkte[0]), baum.markiere(aeste={"A": HERVOR, "nA": HERVOR}), run_time=0.5)
            self.warte_bis(0.35)
            self.play(
                auftritt(punkte[1]), baum.markiere(aeste={"A": HERVOR, "AB": HERVOR}, enden={"AB": HERVOR}),
                run_time=0.5,
            )
            self.warte_bis(0.7)
            self.play(auftritt(punkte[2]), baum.markiere(enden=dict.fromkeys(baum.PFADE, HERVOR)), run_time=0.5)
        self.wait(0.6)
        self.play(baum.markiere(), run_time=0.4)
        self.wait(1.0)
