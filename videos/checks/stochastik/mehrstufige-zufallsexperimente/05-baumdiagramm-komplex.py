"""Check 05 – Baumdiagramme zu komplexen Sachverhalten aufstellen und auswerten.

Kernidee: Entscheidend ist, worauf sich eine Angabe bezieht: Anteil einer Gruppe → Ast, Anteil aller → Pfadende,
Gesamtanteil → Summe von Pfadenden. Der Baum folgt dem Sachverhalt, ein Pfad kann früher enden.
Beispiel: Schulweg-Umfrage wie im Musterbeispiel (800 Befragte, B/F/Z, R/V), gleiche Zahlen. Die Auswahl unter
vier Bäumen (Training) erscheint als Aufstellen des Baums; vervollständigt wird zügig.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Text, VGroup, Write

from mcvideo import (
    BaumAllgemein, MCSzene, auftritt, einpassen, feldnummer, formel, kurzfassung, legende, reihe, text, wortlaut,
)
from mcvideo.theme import BLAU, BREITE, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

G_FORMEL = 48
G_NUMMER = 36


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
        baum = self.auf_buehne(BaumAllgemein(
            [("B", [("R", []), ("V", [])]), ("F", [("R", []), ("V", [])]), ("Z", [])],
            werte={
                "B": ("0{,}4", None), "BR": ("0{,}8", "0{,}32"), "BV": ("0{,}2", "0{,}08"),
                "F": ("0{,}35", None), "FR": ("0{,}9", "0{,}315"), "FV": ("0{,}1", "0{,}035"),
                "Z": ("0{,}25", "0{,}25"),
            },
            felder={
                1: ("ast", "B"), 2: ("ast", "BR"), 3: ("ende", "BR"), 4: ("ast", "F"),
                5: ("ast", "FR"), 6: ("ende", "FR"), 7: ("ast", "FV"), 8: ("ende", "FV"),
            },
        ))
        self.add(karte)

        self.einstieg(
            "Wie stellst du ein Baumdiagramm", "aus einem Text auf?",
            bild=baum.aufbau(),
        )

        # ---------- Baum aufstellen ----------
        namen = legende(
            (formel("B", groesse=46), text("Bus", groesse=34)),
            (formel("F", groesse=46), text("Fahrrad", groesse=34)),
            (formel("Z", groesse=46), text("zu Fuß", groesse=34)),
            (formel("R", groesse=46), text("immer rechtzeitig", groesse=34)),
            (formel("V", groesse=46), text("mindestens einmal verspätet", groesse=34)),
            abstand=0.3,
        )
        VGroup(*namen[3:]).shift(0.3 * DOWN)
        block0 = self.tafel(titel("Baum aufstellen"), namen, abstand=0.6)
        kopf = reihe(*[
            reihe(formel(z, groesse=32), text(w, groesse=24), abstand=0.12)
            for z, w in (("B", "Bus"), ("F", "Rad"), ("Z", "zu Fuß"), ("R", "rechtzeitig"), ("V", "verspätet"))
        ], abstand=0.4)
        einpassen(kopf, BREITE - 2.4).move_to([0.6, KOPF_Y, 0])
        with self.sprich(
            "800 Schülerinnen und Schüler werden gefragt: Bus, Fahrrad oder zu Fuß? Das ist die erste Stufe. "
            "Wer Bus oder Rad fährt, wird außerdem gefragt: rechtzeitig oder verspätet? "
            "Zu Fuß wird das nicht gefragt, also endet dieser Pfad schon hier."
        ):
            self.play(auftritt(block0[0]), run_time=0.5)
            self.warte_bis(0.08)
            self.play(auftritt(namen[:3]), baum.markiere(aeste={"B": HERVOR, "F": HERVOR, "Z": HERVOR}), run_time=0.8)
            self.warte_bis(0.45)
            self.play(
                auftritt(namen[3:]),
                baum.markiere(aeste={"BR": HERVOR, "BV": HERVOR, "FR": HERVOR, "FV": HERVOR}),
                run_time=0.8,
            )
            self.warte_bis(0.78)
            self.play(baum.markiere(aeste={"Z": HERVOR}), run_time=0.5)
            self.play(baum.betone("Z"), run_time=0.8)
        self.wait(0.3)
        self.play(
            FadeOut(block0[0], shift=0.25 * UP), FadeOut(namen, target_position=kopf, scale=0.5), FadeIn(kopf),
            baum.markiere(), run_time=0.6,
        )

        # ---------- Angaben eintragen ----------
        def karte_zu(satz: VGroup, regel: str, rechnung: VGroup) -> VGroup:
            return self.tafel(satz, text(regel, groesse=34, farbe=TEXT_LEISE), rechnung, abstand=0.45)

        satz1 = wortlaut("Jeder Fünfte der Busfahrer", "ist verspätet.", signal=("der Busfahrer",), groesse=36)
        wert1 = formel(r"\tfrac{1}{5}=", "0{,}2", groesse=G_FORMEL)
        wert1[1].set_color(HERVOR)
        karte1 = karte_zu(satz1, "Anteil einer Gruppe  →  Ast", wert1)
        with self.sprich("Jeder Fünfte der Busfahrer: ein Anteil der Gruppe Bus. Er steht am Ast von B nach V."):
            self.play(auftritt(satz1), run_time=0.6)
            self.warte_bis(0.35)
            self.play(auftritt(karte1[1]), baum.markiere(aeste={"BV": HERVOR}), Write(wert1), run_time=0.8)
            self.warte_bis(0.8)
            self.play(baum.zeige("ast", "BV", quelle=wert1[1]), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(karte1, shift=0.25 * UP), run_time=0.4)

        satz2 = wortlaut("8 % aller Befragten fahren Bus", "und sind verspätet.", signal=("aller Befragten",), groesse=36)
        wert2 = formel("0{,}08", groesse=G_FORMEL, farbe=HERVOR)
        karte2 = karte_zu(satz2, "Anteil aller  →  Pfadende", wert2)
        with self.sprich("8 % aller Befragten, mit Bus und verspätet: ein Anteil aller. Das ist ein Pfadende."):
            self.play(auftritt(satz2), run_time=0.6)
            self.warte_bis(0.4)
            self.play(
                auftritt(karte2[1]), baum.markiere(aeste={"B": HERVOR, "BV": HERVOR}, enden={"BV": HERVOR}),
                Write(wert2), run_time=0.8,
            )
            self.warte_bis(0.8)
            self.play(baum.zeige("ende", "BV", quelle=wert2), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(karte2, shift=0.25 * UP), run_time=0.4)

        satz3 = wortlaut("200 kommen zu Fuß.", groesse=36)
        wert3 = formel("200:800=", "0{,}25", groesse=G_FORMEL)
        wert3[1].set_color(HERVOR)
        karte3 = karte_zu(satz3, "Pfad endet: Ast = Pfadende", wert3)
        with self.sprich("200 zu Fuß: 200 durch 800 gleich 0,25. Der Pfad endet hier, also ist das Ast und Pfadende zugleich."):
            self.play(auftritt(satz3), run_time=0.5)
            self.warte_bis(0.2)
            self.play(Write(wert3), baum.markiere(aeste={"Z": HERVOR}, enden={"Z": HERVOR}), run_time=0.9)
            self.warte_bis(0.6)
            self.play(auftritt(karte3[1]), baum.zeige("ast", "Z", quelle=wert3[1]), run_time=0.8)
            self.play(baum.zeige("ende", "Z", quelle=wert3[1]), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(karte3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        satz4 = wortlaut("Insgesamt sind 11,5 %", "verspätet.", signal=("Insgesamt",), groesse=36)
        summe = reihe(
            formel("0{,}08", groesse=G_FORMEL, farbe=BLAU), formel("+", groesse=G_FORMEL),
            feldnummer(8, groesse=G_NUMMER, farbe=BLAU), formel("=", "0{,}115", groesse=G_FORMEL),
            abstand=0.2,
        )
        karte4 = karte_zu(satz4, "Gesamtanteil  →  Summe von Pfadenden", summe)
        with self.sprich(
            "Insgesamt 11,5 % verspätet: Das steht an keiner einzelnen Stelle, "
            "sondern ist die Summe der beiden Pfadenden mit V."
        ):
            self.play(auftritt(satz4), baum.nummern(), run_time=0.8)
            self.warte_bis(0.45)
            self.play(auftritt(karte4[1]), baum.markiere(enden={"BV": BLAU, "FV": BLAU}), run_time=0.7)
            self.warte_bis(0.75)
            self.play(FadeIn(summe, shift=0.2 * UP), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(karte4, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Vervollständigen ----------
        feld8 = zeile(8, "=", "0{,}115-0{,}08", "=", "0{,}035", farben={3: HERVOR})
        feld1 = zeile(1, "=", "0{,}08:0{,}2", "=", "0{,}4", farben={3: HERVOR})
        feld4 = zeile(4, "=", "1-0{,}4-0{,}25", "=", "0{,}35", farben={3: HERVOR})
        feld7 = zeile(7, "=", "0{,}035:0{,}35", "=", "0{,}1", farben={3: HERVOR})
        block1 = self.tafel(titel("Vervollständigen"), feld8, feld1, feld4, feld7, abstand=0.4)
        with self.sprich(
            "Jetzt die bekannten Regeln, oft rückwärts: subtrahieren, teilen und am Knoten zu 1 ergänzen."
        ):
            self.play(auftritt(block1[0]), run_time=0.4)
            schritte = (
                (8, feld8, {}, {"BV": BLAU, "FV": HERVOR}),
                (1, feld1, {"B": HERVOR, "BV": BLAU}, {"BV": BLAU}),
                (4, feld4, {"B": BLAU, "F": HERVOR, "Z": BLAU}, {}),
                (7, feld7, {"F": BLAU, "FV": HERVOR}, {"FV": BLAU}),
            )
            for nr, feld, aeste, enden in schritte:
                self.play(baum.markiere(aeste=aeste, enden=enden), Write(feld), run_time=0.8)
                self.play(baum.fuelle(nr, quelle=feld[1][3]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        feld2 = zeile(2, "=", "1-0{,}2", "=", "0{,}8", farben={3: HERVOR})
        feld3 = zeile(3, "=", r"0{,}4\cdot 0{,}8", "=", "0{,}32", farben={3: HERVOR})
        feld5 = zeile(5, "=", "1-0{,}1", "=", "0{,}9", farben={3: HERVOR})
        feld6 = zeile(6, "=", r"0{,}35\cdot 0{,}9", "=", "0{,}315", farben={3: HERVOR})
        block2 = self.tafel(titel("Vervollständigen"), feld2, feld3, feld5, feld6, abstand=0.4)
        with self.sprich("Der Rest geht wie gewohnt."):
            self.add(block2[0])
            for nr, feld, pfad in ((2, feld2, "BR"), (3, feld3, "BR"), (5, feld5, "FR"), (6, feld6, "FR")):
                art = self.felder_art(baum, nr)
                self.play(
                    baum.markiere(aeste={pfad: HERVOR} if art == "ast" else {}, enden={pfad: HERVOR} if art == "ende" else {}),
                    Write(feld), run_time=0.5,
                )
                self.play(baum.fuelle(nr, quelle=feld[1][3]), run_time=0.4)
        self.wait(0.3)
        self.play(FadeOut(block2, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Auswerten ----------
        def frage_zeile(worte: str, rechnung: VGroup) -> VGroup:
            return VGroup(text(worte, groesse=26, farbe=TEXT_LEISE), rechnung).arrange(DOWN, buff=0.18)

        ast = frage_zeile("Anteil der Radfahrer, die verspätet sind", formel("0{,}1", groesse=G_FORMEL, farbe=HERVOR))
        ende = frage_zeile(
            "Anteil aller mit Rad und immer rechtzeitig", formel("0{,}315", groesse=G_FORMEL, farbe=BLAU),
        )
        summe_r = formel("0{,}32", "+", "0{,}315", "=", "0{,}635", groesse=G_FORMEL)
        for i in (0, 2, 4):
            summe_r[i].set_color(ROSE)
        gesamt = frage_zeile("Anteil aller, mit Bus oder Rad rechtzeitig", summe_r)
        block3 = self.tafel(titel("Auswerten"), ast, ende, gesamt, abstand=0.45)
        with self.sprich(
            "Ausgewertet wird genauso: Ein Anteil der Radfahrer steht am Ast, "
            "ein Anteil aller am Pfadende, ein Gesamtanteil ist eine Summe von Pfadenden."
        ):
            self.play(auftritt(block3[0]), run_time=0.4)
            self.warte_bis(0.1)
            self.play(auftritt(ast), baum.markiere(aeste={"FV": HERVOR}), run_time=0.7)
            self.warte_bis(0.42)
            self.play(auftritt(ende), baum.markiere(aeste={"FV": HERVOR}, enden={"FR": BLAU}), run_time=0.7)
            self.warte_bis(0.7)
            self.play(
                auftritt(gesamt), baum.markiere(aeste={"FV": HERVOR}, enden={"FR": BLAU, "BR": ROSE}), run_time=0.7,
            )
            self.play(baum.markiere(aeste={"FV": HERVOR}, enden={"FR": ROSE, "BR": ROSE}), run_time=0.5)
        self.wait(0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie: str) -> VGroup:
            return VGroup(
                text(was, groesse=34, gewicht=BOLD), text(wie, groesse=26, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.1, aligned_edge=LEFT)

        schritte_k = kurzfassung(
            punkt("Baum aufstellen", "Stufen und Ausgänge, endende Pfade"),
            punkt("Angaben eintragen", "Gruppe → Ast, alle → Pfadende, insgesamt → Summe"),
            punkt("Vervollständigen", "Summe 1, Pfadregeln, auch rückwärts"),
            punkt("Auswerten", "Ast, Pfadende oder Summe von Pfadenden"),
        )
        self.tafel(schritte_k)
        with self.sprich(
            "Kurz gesagt: Baum aufstellen, Angaben eintragen, vervollständigen, auswerten. "
            "Und frag dich immer: Worauf bezieht sich der Anteil?"
        ):
            self.play(auftritt(schritte_k[0]), run_time=0.5)
            self.warte_bis(0.25)
            self.play(auftritt(schritte_k[1]), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(schritte_k[2]), run_time=0.5)
            self.warte_bis(0.72)
            self.play(auftritt(schritte_k[3]), run_time=0.5)
        self.wait(1.5)

    @staticmethod
    def felder_art(baum: BaumAllgemein, nr: int) -> str:
        return baum.felder[nr][0]
