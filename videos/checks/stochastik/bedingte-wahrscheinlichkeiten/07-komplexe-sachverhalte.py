"""Check 07 – Bedingte Wahrscheinlichkeiten in komplexen Sachverhalten.

Kernidee: Teil durch Ganzes gilt auch in großen Bäumen; das Ganze ist die Summe aller Pfade, die zur Bedingung
passen. Unabhängigkeit: Quote in der Gruppe mit der Quote insgesamt vergleichen. Fehlt ein Anteil der ersten
Stufe, wird x eingetragen und eine bekannte Gesamtwahrscheinlichkeit liefert die Gleichung.
Beispiel: Lieferanten L, M, N mit den Zahlen des Musterbeispiels, alle vier Teilaufgaben. Die Baumwahl des
Trainings erscheint als Aufstellen des Baums; früher endende Pfade und wiederholte Prüfungen kommen nicht vor.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Text, Transform, VGroup, Write

from mcvideo import (
    BaumAllgemein, MCSzene, auftritt, aufzaehlung, einpassen, feldnummer, formel, legende, reihe, text,
    untereinander, wortlaut,
)
from mcvideo.theme import BLAU, BREITE, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

G_FORMEL = 46
G_NUMMER = 36
F_PFADE = ("LF", "MF", "NF")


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
        stufe2 = [("F", []), ("f", [])]
        baum = self.auf_buehne(BaumAllgemein(
            [("L", stufe2), ("M", stufe2), ("N", stufe2)],
            werte={
                "L": ("0{,}5", None), "LF": ("0{,}02", "0{,}01"), "Lf": ("0{,}98", "0{,}49"),
                "M": ("0{,}3", None), "MF": ("0{,}04", "0{,}012"), "Mf": ("0{,}96", "0{,}288"),
                "N": ("0{,}2", None), "NF": ("0{,}05", "0{,}01"), "Nf": ("0{,}95", "0{,}19"),
            },
            felder={1: ("ast", "LF"), 2: ("ast", "MF"), 3: ("ast", "NF"), 4: ("ende", "NF")},
            namen={"f": r"\overline{F}"},
        ))
        self.add(karte)
        # Maßstab des eingepassten Baums, damit neue Aufschriften (x, 0,5 − x) gleich groß werden
        massstab = baum.kreise["L"].width / 0.68

        self.einstieg(
            "Wie bestimmst du Anteile", "in komplexen Sachverhalten?",
            zusatz="(mit bedingten Wahrscheinlichkeiten)",
            bild=baum.aufbau(),
        )

        # ---------- Baum aufstellen ----------
        namen = legende(
            (formel("L,\\ M,\\ N", groesse=46), text("Lieferant", groesse=34)),
            (formel("F", groesse=46), text("Bauteil fehlerhaft", groesse=34)),
            abstand=0.35,
        )
        block0 = self.tafel(titel("Baum aufstellen"), namen, abstand=0.6)
        kopf = reihe(
            reihe(formel("L,M,N", groesse=32), text("Lieferant", groesse=24), abstand=0.12),
            reihe(formel("F", groesse=32), text("fehlerhaft", groesse=24), abstand=0.12),
            abstand=0.6,
        )
        einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])
        with self.sprich(
            "Ein Bauteil kommt von 3 Lieferanten: 50 % von L, 30 % von M, der Rest von N. "
            "Danach: fehlerhaft oder nicht."
        ):
            self.play(auftritt(block0[0]), auftritt(namen[0]), run_time=0.6)
            self.warte_bis(0.25)
            self.play(baum.markiere(aeste={"L": HERVOR}), baum.zeige("ast", "L"), run_time=0.5)
            self.play(baum.markiere(aeste={"M": HERVOR}), baum.zeige("ast", "M"), run_time=0.5)
            self.warte_bis(0.55)
            self.play(baum.markiere(aeste={"N": HERVOR}), baum.zeige("ast", "N"), run_time=0.5)
            self.warte_bis(0.8)
            self.play(auftritt(namen[1]), baum.markiere(aeste=dict.fromkeys(F_PFADE, HERVOR)), run_time=0.6)
        self.wait(0.3)
        self.play(
            FadeOut(block0[0], shift=0.25 * UP), FadeOut(namen, target_position=kopf, scale=0.5), FadeIn(kopf),
            baum.markiere(), run_time=0.6,
        )

        # ---------- Angaben eintragen ----------
        satz1 = wortlaut("1 % aller: von L und fehlerhaft", signal=("aller",), groesse=36)
        satz2 = wortlaut("1,2 % aller: von M und fehlerhaft", signal=("aller",), groesse=36)
        satz3 = wortlaut("Insgesamt 3,2 % fehlerhaft", signal=("Insgesamt",), groesse=36)
        regel12 = text("Anteil aller  →  Pfadende", groesse=32, farbe=TEXT_LEISE)
        summe = reihe(
            formel("0{,}01", "+", "0{,}012", "+", groesse=G_FORMEL), feldnummer(4, groesse=G_NUMMER, farbe=BLAU),
            formel("=", "0{,}032", groesse=G_FORMEL), abstand=0.15,
        )
        for teil in (summe[0][0], summe[0][2], summe[2][1]):
            teil.set_color(BLAU)
        block1 = self.tafel(titel("Angaben eintragen"), satz1, satz2, regel12, satz3, summe, abstand=0.35)
        with self.sprich(
            "1 % aller Bauteile sind von L und fehlerhaft, 1,2 % von M und fehlerhaft: Pfadenden."
        ):
            self.play(auftritt(block1[0]), auftritt(satz1), run_time=0.6)
            self.play(baum.markiere(aeste={"L": HERVOR, "LF": HERVOR}, enden={"LF": HERVOR}), run_time=0.5)
            self.play(baum.zeige("ende", "LF", quelle=satz1), run_time=0.7)
            self.warte_bis(0.45)
            self.play(auftritt(satz2), baum.markiere(aeste={"M": HERVOR, "MF": HERVOR}, enden={"MF": HERVOR}), run_time=0.6)
            self.play(baum.zeige("ende", "MF", quelle=satz2), run_time=0.7)
            self.warte_bis(0.85)
            self.play(auftritt(regel12), run_time=0.5)
        with self.sprich("Insgesamt 3,2 % fehlerhaft: die Summe der 3 F-Pfade."):
            self.play(auftritt(satz3), baum.nummern(), baum.markiere(enden=dict.fromkeys(F_PFADE, BLAU)), run_time=0.8)
            self.warte_bis(0.5)
            self.play(FadeIn(summe, shift=0.2 * UP), run_time=0.7)
        self.wait(0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Äste rückwärts ----------
        feld1 = zeile(1, "=", "0{,}01:0{,}5", "=", "0{,}02", farben={3: HERVOR})
        feld2 = zeile(2, "=", "0{,}012:0{,}3", "=", "0{,}04", farben={3: HERVOR})
        feld4 = zeile(4, "=", "0{,}032-0{,}01-0{,}012", "=", "0{,}01", farben={3: HERVOR})
        feld3 = zeile(3, "=", "0{,}01:0{,}2", "=", "0{,}05", farben={3: HERVOR})
        block2 = self.tafel(titel("Fehlerquoten: rückwärts"), feld1, feld2, feld4, feld3, abstand=0.4)
        with self.sprich(
            "Rückwärts geteilt ergeben sich die Fehlerquoten: 0,02 bei L, 0,04 bei M. "
            "Bei N ist das Pfadende der Rest, 0,01, die Quote also 0,05."
        ):
            self.play(auftritt(block2[0]), run_time=0.4)
            schritte = (
                (1, feld1, {"L": BLAU, "LF": HERVOR}, {"LF": BLAU}),
                (2, feld2, {"M": BLAU, "MF": HERVOR}, {"MF": BLAU}),
                (4, feld4, {}, {"LF": BLAU, "MF": BLAU, "NF": HERVOR}),
                (3, feld3, {"N": BLAU, "NF": HERVOR}, {"NF": BLAU}),
            )
            for i, (nr, feld, aeste, enden) in enumerate(schritte):
                if i == 2:
                    self.warte_bis(0.55)
                self.play(baum.markiere(aeste=aeste, enden=enden), Write(feld), run_time=0.8)
                self.play(baum.fuelle(nr, quelle=feld[1][3]), run_time=0.6)
        self.wait(0.3)
        self.play(FadeOut(block2, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Teil durch Ganzes ----------
        frage1 = wortlaut("Ein Bauteil ist fehlerhaft.", "Stammt es von N?", groesse=36)
        bruch = formel("P_F(N)", "=", r"\frac{0{,}01}{0{,}01+0{,}012+0{,}01}", "=", "0{,}3125", groesse=G_FORMEL)
        bruch[2][:4].set_color(HERVOR)
        bruch[2][5:].set_color(BLAU)
        bruch[4].set_color(HERVOR)
        regel = text("Ganzes: alle Pfade mit F", groesse=34, farbe=TEXT_LEISE)
        block3 = self.tafel(titel("Teil durch Ganzes"), frage1, bruch, regel, abstand=0.5)
        with self.sprich(
            "Ein fehlerhaftes Bauteil: Wie wahrscheinlich stammt es von N? "
            "Das Ganze sind alle 3 F-Pfade, der Teil ist der Pfad über N: 0,01 durch 0,032 gleich 0,3125."
        ):
            self.play(auftritt(block3[0]), auftritt(frage1), run_time=0.7)
            self.warte_bis(0.3)
            self.play(baum.markiere(enden=dict.fromkeys(F_PFADE, BLAU)), auftritt(regel), run_time=0.7)
            self.warte_bis(0.55)
            self.play(baum.markiere(aeste={"N": HERVOR, "NF": HERVOR}, enden={"LF": BLAU, "MF": BLAU, "NF": HERVOR}),
                      run_time=0.6)
            self.warte_bis(0.75)
            self.play(Write(bruch), run_time=1.4)
        self.wait(0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Unabhängigkeit ----------
        behauptung = wortlaut(
            "Ob ein Bauteil fehlerhaft ist,", "ist unabhängig davon,", "ob es von N stammt.",
            signal=("unabhängig",), groesse=36,
        )
        vergleich = formel("P_N(F)=", "0{,}05", r"\neq", "0{,}032", "=P(F)", groesse=G_FORMEL)
        vergleich[1].set_color(HERVOR)
        vergleich[3].set_color(BLAU)
        urteil = text("Behauptung falsch", groesse=40, gewicht=BOLD, farbe=ROSE)
        block4 = self.tafel(titel("Unabhängig?"), behauptung, vergleich, urteil, abstand=0.5)
        with self.sprich(
            "Behauptung: Ob ein Bauteil fehlerhaft ist, ist unabhängig davon, ob es von N stammt. "
            "Die Quote bei N, 0,05, ist aber nicht die Quote insgesamt, 0,032: falsch."
        ):
            self.play(auftritt(block4[0]), auftritt(behauptung), run_time=0.7)
            self.warte_bis(0.5)
            self.play(baum.markiere(aeste={"NF": HERVOR}, enden=dict.fromkeys(F_PFADE, BLAU)), Write(vergleich), run_time=1.2)
            self.warte_bis(0.85)
            self.play(auftritt(urteil), run_time=0.5)
        self.wait(0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Unbekannter Anteil ----------
        neu_m = formel("x", groesse=34, farbe=HERVOR).scale(massstab).move_to(baum.werte["M"])
        neu_n = formel("0{,}5-x", groesse=34, farbe=HERVOR).scale(massstab).move_to(baum.werte["N"])
        lage = wortlaut("L weiter 50 %, insgesamt jetzt", "3,3 % fehlerhaft. Anteil von M?", groesse=36)
        rechnung = untereinander(
            formel(r"0{,}01+0{,}04x+0{,}05(0{,}5-x)", "=", "0{,}033", groesse=44),
            formel(r"0{,}035-0{,}01x", "=", "0{,}033", groesse=44),
            formel("x", "=", "0{,}2", groesse=44),
            abstand=0.35,
        )
        rechnung[2][2].set_color(HERVOR)
        block5 = self.tafel(titel("Unbekannter Anteil"), lage, rechnung, abstand=0.45)
        with self.sprich(
            "Neuer Plan: L liefert weiter die Hälfte, insgesamt sind 3,3 % fehlerhaft. "
            "Für M tragen wir x ein, für N 0,5 minus x."
        ):
            self.play(auftritt(block5[0]), auftritt(lage), run_time=0.7)
            self.warte_bis(0.6)
            self.play(
                Transform(baum.werte["M"], neu_m), Transform(baum.werte["N"], neu_n),
                baum.enden["MF"].animate.set_opacity(0), baum.enden["NF"].animate.set_opacity(0),
                run_time=0.9,
            )
        with self.sprich("Die 3 F-Pfade ergeben zusammen 0,033. Daraus folgt x gleich 0,2."):
            self.play(baum.markiere(aeste={"LF": BLAU, "MF": BLAU, "NF": BLAU, "L": BLAU, "M": HERVOR, "N": HERVOR}),
                      Write(rechnung[0]), run_time=1.4)
            self.warte_bis(0.6)
            self.play(Write(rechnung[1]), run_time=0.8)
            self.play(Write(rechnung[2]), run_time=0.6)
        self.wait(0.6)
        self.play(FadeOut(block5, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie: str) -> VGroup:
            return VGroup(
                text(was, groesse=42), text(wie, groesse=34, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.12, aligned_edge=LEFT)

        punkte = aufzaehlung(
            punkt("Teil durch Ganzes", "Ganzes: alle passenden Pfade"),
            punkt("Unabhängig?", "Quoten vergleichen"),
            punkt("Anteil fehlt", "x eintragen, Gleichung lösen"),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Das Ganze sind alle passenden Pfade. Für Unabhängigkeit vergleichst du Quoten. "
            "Fehlt ein Anteil, trägst du x ein."
        ):
            self.play(auftritt(punkte[0]), baum.markiere(enden={"LF": BLAU, "NF": BLAU}), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(punkte[1]), baum.markiere(), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(punkte[2]), run_time=0.5)
        self.wait(1.5)
