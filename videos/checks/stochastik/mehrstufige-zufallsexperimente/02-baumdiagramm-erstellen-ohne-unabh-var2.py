"""Check 02 – Baumdiagramm vervollständigen (Pfadmultiplikationsregel rückwärts).

Kernidee: Ast mal Ast ergibt das Pfadende. Fehlt ein Faktor, teilen wir das Pfadende durch den bekannten Ast.
Beispiel: Zahlen und gegebene Felder (① = 0,4, ⑤ = 0,2, ⑦ = 0,36) wie im Musterbeispiel, ohne Sachzusammenhang.
Abweichend vom Musterbeispiel kommt der Rückwärtsschritt zuerst; der Fall „erster Ast fehlt“ (im Training ebenfalls
gefragt) erscheint als Gegenprobe am selben Pfad. Runden kommt nicht vor.
"""
from manim import BOLD, DOWN, UP, FadeIn, FadeOut, Text, VGroup, Write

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


def ansatz(*teile: str | int, gesucht: int) -> VGroup:
    """Gleichung mit Feldnummer als Unbekannter: Zahlen als TeX in Blau, die gesuchte Nummer in Orange."""
    stuecke = []
    for teil in teile:
        if isinstance(teil, int):
            stuecke.append(feldnummer(teil, groesse=G_NUMMER, farbe=HERVOR if teil == gesucht else BLAU))
        else:
            farbe = BLAU if teil[0].isdigit() else None
            stuecke.append(formel(teil, groesse=G_FORMEL, **({"farbe": farbe} if farbe else {})))
    return reihe(*stuecke, abstand=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        baum = self.auf_buehne(Baumdiagramm(pa=0.4, pba=0.9, pbna=0.2, luecken=(2, 3, 4, 6, 8, 9, 10)))
        self.add(karte)

        self.einstieg(
            "Wie vervollständigst du", "das Baumdiagramm?",
            zusatz="(wenn ein Pfadende gegeben ist)",
            bild=baum.aufbau(),
        )

        # ---------- Gegeben ----------
        with self.sprich(
            "Gegeben sind 2 Äste und ein Pfadende. Auf dem obersten Pfad kennen wir den ersten Ast "
            "und das Pfadende. Der Ast dazwischen fehlt."
        ):
            self.warte_bis(0.1)
            self.play(baum.markiere(aeste={"A": HERVOR, "nAB": HERVOR}, enden={"AB": HERVOR}, knoten=False), run_time=0.7)
            self.warte_bis(0.45)
            self.play(baum.markiere(aeste={"A": BLAU, "AB": HERVOR}, enden={"AB": BLAU}), run_time=0.7)
        self.wait(0.3)

        # ---------- Pfadmultiplikationsregel rückwärts ----------
        gleichung = ansatz("0{,}4", r"\cdot", 3, "=", "0{,}36", gesucht=3)
        feld3 = zeile(3, "=", "0{,}36", ":", "0{,}4", "=", "0{,}9", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        # Gegenprobe: Fehlt der erste Ast, teilen wir durch den zweiten.
        probe = reihe(
            feldnummer(1, groesse=G_NUMMER, farbe=HERVOR),
            formel("=", "0{,}36", ":", "0{,}9", "=", "0{,}4", groesse=G_FORMEL),
            abstand=0.2,
        )
        probe[1][1].set_color(BLAU)
        probe[1][3].set_color(BLAU)
        probe[1][5].set_color(HERVOR)
        hinweis = text("Fehlt der erste Ast:", groesse=34, farbe=TEXT_LEISE)
        block1 = self.tafel(
            titel("Pfadmultiplikationsregel rückwärts"), gleichung, feld3, hinweis, probe, abstand=0.4,
        )
        hinweis.shift(0.15 * DOWN)
        probe.shift(0.15 * DOWN)
        with self.sprich(
            "Die Pfadmultiplikationsregel gilt trotzdem: 0,4 mal Feld 3 ergibt 0,36. "
            "Ein Faktor fehlt, also teilen wir das Pfadende durch den bekannten Ast: Feld 3 ist 0,9."
        ):
            self.play(auftritt(block1[0]), run_time=0.5)
            self.warte_bis(0.1)
            self.play(FadeIn(gleichung, shift=0.2 * UP), run_time=0.8)
            self.warte_bis(0.55)
            self.play(Write(feld3), run_time=1.2)
            self.play(baum.fuelle(3, quelle=feld3[1][5]), run_time=0.8)
        self.wait(0.4)

        with self.sprich(
            "Fehlt stattdessen der erste Ast, geht es genauso: Pfadende geteilt durch den zweiten Ast, 0,4. Passt."
        ):
            self.play(
                baum.markiere(aeste={"A": HERVOR, "AB": BLAU}, enden={"AB": BLAU}), auftritt(hinweis), run_time=0.6,
            )
            self.warte_bis(0.4)
            self.play(Write(probe), run_time=1.2)
        self.wait(0.5)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Rest wie gewohnt ----------
        feld2 = zeile(2, "=", "1-", "0{,}4", "=", "0{,}6", farben={2: BLAU, 4: HERVOR})
        feld4 = zeile(4, "=", "1-", "0{,}9", "=", "0{,}1", farben={2: BLAU, 4: HERVOR})
        feld6 = zeile(6, "=", "1-", "0{,}2", "=", "0{,}8", farben={2: BLAU, 4: HERVOR})
        block2 = self.tafel(titel("An jedem Knoten: Summe 1"), feld2, feld4, feld6, abstand=0.5)
        with self.sprich("Der Rest wie gewohnt: Am Knoten ergänzen wir zu 1 …"):
            self.play(auftritt(block2[0]), run_time=0.4)
            for nr, feld, gegeben, gesucht in ((2, feld2, "A", "nA"), (4, feld4, "AB", "AnB"), (6, feld6, "nAB", "nAnB")):
                self.play(baum.markiere(aeste={gegeben: BLAU, gesucht: HERVOR}), Write(feld), run_time=0.6)
                self.play(baum.fuelle(nr, quelle=feld[1][4]), run_time=0.5)
        self.wait(0.3)
        self.play(FadeOut(block2, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        feld8 = zeile(8, "=", "0{,}4", r"\cdot", "0{,}1", "=", "0{,}04", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld9 = zeile(9, "=", "0{,}6", r"\cdot", "0{,}2", "=", "0{,}12", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld10 = zeile(10, "=", "0{,}6", r"\cdot", "0{,}8", "=", "0{,}48", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block3 = self.tafel(titel("Pfadmultiplikationsregel"), feld8, feld9, feld10, abstand=0.5)
        with self.sprich("… und entlang der Pfade multiplizieren wir."):
            self.play(auftritt(block3[0]), run_time=0.4)
            for nr, feld, pfad in ((8, feld8, "AnB"), (9, feld9, "nAB"), (10, feld10, "nAnB")):
                erster = "nA" if pfad.startswith("n") else "A"
                self.play(
                    baum.markiere(aeste={erster: BLAU, pfad: BLAU}, enden={pfad: HERVOR}), Write(feld), run_time=0.6,
                )
                self.play(baum.fuelle(nr, quelle=feld[1][5]), run_time=0.5)
        self.wait(0.4)
        self.play(FadeOut(block3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def regeltext(inhalt: str) -> Text:
            return text(inhalt, groesse=34)

        punkte = aufzaehlung(
            (stichwort("Ast fehlt"), regeltext("Pfadende : bekannter Ast")),
            (stichwort("Knoten"), regeltext("Äste ergänzen zu 1")),
            (stichwort("Pfad"), regeltext("Äste multiplizieren")),
        )
        VGroup(*punkte[1:]).shift(0.3 * DOWN)
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Fehlt auf einem Pfad ein Ast, teilst du das Pfadende durch den bekannten Ast. "
            "Ansonsten wie gewohnt: Am Knoten ergänzt du zu 1, entlang des Pfades multiplizierst du."
        ):
            self.play(
                auftritt(punkte[0]), baum.markiere(aeste={"A": BLAU, "AB": HERVOR}, enden={"AB": BLAU}), run_time=0.5,
            )
            self.warte_bis(0.55)
            self.play(auftritt(punkte[1]), baum.markiere(), run_time=0.4)
            self.warte_bis(0.8)
            self.play(auftritt(punkte[2]), run_time=0.4)
        self.wait(1.5)
