"""Check 03 – Baumdiagramm vervollständigen (Pfadadditionsregel).

Kernidee: Die Pfadenden unter einem Ast der ersten Stufe ergeben zusammen die Wahrscheinlichkeit dieses Astes.
Danach weiter mit Summe 1 am Knoten und der Pfadmultiplikationsregel (auch rückwärts).
Beispiel: Zahlen und gegebene Felder (③ = 0,8, ⑨ = 0,18, ⑩ = 0,42) wie im Musterbeispiel, ohne Sachzusammenhang.
Die Spiegelvariante (beide Pfadenden unter A gegeben) läuft gleich und wird nicht eigens gezeigt.
"""
from manim import BOLD, UP, FadeIn, FadeOut, Text, VGroup, Write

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
        baum = self.auf_buehne(Baumdiagramm(pa=0.4, pba=0.8, pbna=0.3, luecken=(1, 2, 4, 5, 6, 7, 8)))
        self.add(karte)

        self.einstieg(
            "Wie vervollständigst du", "das Baumdiagramm?",
            zusatz="(mit der Pfadadditionsregel)",
            bild=baum.aufbau(),
        )

        # ---------- Gegeben ----------
        with self.sprich(
            "Gegeben sind ein Ast und 2 Pfadenden. Auf dem unteren Teil des Baums fehlt jeder Ast. "
            "Multiplizieren klappt hier noch nicht."
        ):
            self.warte_bis(0.1)
            self.play(baum.markiere(aeste={"AB": HERVOR}, enden={"nAB": HERVOR, "nAnB": HERVOR}, knoten=False),
                      run_time=0.7)
            self.warte_bis(0.45)
            self.play(baum.markiere(aeste={"nA": HERVOR, "nAB": HERVOR, "nAnB": HERVOR}, knoten=False), run_time=0.7)
        self.wait(0.3)
        self.play(baum.markiere(), run_time=0.4)

        # ---------- Pfadadditionsregel ----------
        feld2 = zeile(2, "=", "0{,}18", "+", "0{,}42", "=", "0{,}6", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block1 = self.tafel(titel("Pfadadditionsregel"), feld2, abstand=0.7)
        with self.sprich(
            "Aber: Die beiden Pfade über A quer ergeben zusammen den Ast A quer. "
            "Denn jeder, der bei A quer ankommt, geht genau einen dieser beiden Wege weiter. "
            "Also addieren wir: 0,18 plus 0,42 gleich 0,6."
        ):
            self.play(auftritt(block1[0]), run_time=0.5)
            self.warte_bis(0.1)
            self.play(baum.markiere(enden={"nAB": BLAU, "nAnB": BLAU}), run_time=0.6)
            self.warte_bis(0.25)
            self.play(baum.markiere(aeste={"nA": HERVOR}, enden={"nAB": BLAU, "nAnB": BLAU}), run_time=0.5)
            self.warte_bis(0.4)
            self.play(baum.betone("nAB", "nAnB"), run_time=0.8)
            self.warte_bis(0.75)
            self.play(Write(feld2), run_time=1.2)
            self.play(baum.fuelle(2, quelle=feld2[1][5]), run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Rest mit den bekannten Regeln ----------
        ansatz = reihe(
            formel("0{,}6", groesse=G_FORMEL, farbe=BLAU), formel(r"\cdot", groesse=G_FORMEL),
            feldnummer(5, groesse=G_NUMMER, farbe=HERVOR), formel("=", groesse=G_FORMEL),
            formel("0{,}18", groesse=G_FORMEL, farbe=BLAU), abstand=0.2,
        )
        feld5 = zeile(5, "=", "0{,}18", ":", "0{,}6", "=", "0{,}3", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block2 = self.tafel(titel("Pfadmultiplikationsregel rückwärts"), ansatz, feld5, abstand=0.6)
        with self.sprich(
            "Jetzt kennen wir unten den ersten Ast. 0,6 mal Feld 5 ergibt 0,18, also teilen wir: Feld 5 ist 0,3."
        ):
            self.play(
                auftritt(block2[0]), baum.markiere(aeste={"nA": BLAU, "nAB": HERVOR}, enden={"nAB": BLAU}),
                run_time=0.6,
            )
            self.warte_bis(0.3)
            self.play(FadeIn(ansatz, shift=0.2 * UP), run_time=0.7)
            self.warte_bis(0.7)
            self.play(Write(feld5), run_time=1.0)
            self.play(baum.fuelle(5, quelle=feld5[1][5]), run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(block2, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        feld1 = zeile(1, "=", "1-", "0{,}6", "=", "0{,}4", farben={2: BLAU, 4: HERVOR})
        feld4 = zeile(4, "=", "1-", "0{,}8", "=", "0{,}2", farben={2: BLAU, 4: HERVOR})
        feld6 = zeile(6, "=", "1-", "0{,}3", "=", "0{,}7", farben={2: BLAU, 4: HERVOR})
        block3 = self.tafel(titel("An jedem Knoten: Summe 1"), feld1, feld4, feld6, abstand=0.5)
        with self.sprich("Am Knoten ergänzen wir zu 1 …"):
            self.play(auftritt(block3[0]), run_time=0.4)
            for nr, feld, gegeben, gesucht in ((1, feld1, "nA", "A"), (4, feld4, "AB", "AnB"), (6, feld6, "nAB", "nAnB")):
                self.play(baum.markiere(aeste={gegeben: BLAU, gesucht: HERVOR}), Write(feld), run_time=0.6)
                self.play(baum.fuelle(nr, quelle=feld[1][4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(block3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        feld7 = zeile(7, "=", "0{,}4", r"\cdot", "0{,}8", "=", "0{,}32", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld8 = zeile(8, "=", "0{,}4", r"\cdot", "0{,}2", "=", "0{,}08", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block4 = self.tafel(titel("Pfadmultiplikationsregel"), feld7, feld8, abstand=0.5)
        with self.sprich("… und oben multiplizieren wir entlang der Pfade."):
            self.play(auftritt(block4[0]), run_time=0.4)
            for nr, feld, pfad in ((7, feld7, "AB"), (8, feld8, "AnB")):
                self.play(baum.markiere(aeste={"A": BLAU, pfad: BLAU}, enden={pfad: HERVOR}), Write(feld), run_time=0.6)
                self.play(baum.fuelle(nr, quelle=feld[1][5]), run_time=0.5)
        self.wait(0.4)
        self.play(FadeOut(block4, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def regeltext(inhalt: str) -> Text:
            return text(inhalt, groesse=34)

        punkte = aufzaehlung(
            (stichwort("Pfadenden"), regeltext("addieren → Ast der 1. Stufe")),
            (stichwort("Knoten"), regeltext("Äste ergänzen zu 1")),
            (stichwort("Pfad"), regeltext("multiplizieren, auch rückwärts")),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Die Pfadenden unter einem Ast addierst du, das ergibt den Ast der ersten Stufe. "
            "Dann wie gewohnt: Am Knoten ergänzt du zu 1, entlang des Pfades multiplizierst du, auch rückwärts."
        ):
            self.play(
                auftritt(punkte[0]), baum.markiere(aeste={"nA": HERVOR}, enden={"nAB": BLAU, "nAnB": BLAU}),
                run_time=0.5,
            )
            self.warte_bis(0.55)
            self.play(auftritt(punkte[1]), baum.markiere(), run_time=0.4)
            self.warte_bis(0.75)
            self.play(auftritt(punkte[2]), run_time=0.4)
        self.wait(1.5)
