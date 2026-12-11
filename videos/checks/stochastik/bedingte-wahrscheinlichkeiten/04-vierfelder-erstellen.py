"""Check 04 – Vier-Felder-Tafel vervollständigen.

Kernidee: Am Rand steht die Summe der inneren Felder, die Ränder ergänzen sich zu 1. Sind A und B
stochastisch unabhängig, ist die Tafel multiplikativ: innen = Rand · Rand, rückwärts Rand = innen : Rand.
Beispiel: Teil a und b des Musterbeispiels (ohne Sachzusammenhang). Der Rückwärtsschritt ⑧ = ④ : ⑥ steht
nicht im Musterbeispiel; er kommt im Training bei Unabhängigkeit vor und wird an Tafel b gezeigt.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Indicate, LaggedStart, Text, VGroup, Write

from mcvideo import MCSzene, VierFelderTafel, auftritt, aufzaehlung, einpassen, feldnummer, formel, legende, reihe, text
from mcvideo.theme import BLAU, BREITE, HERVOR, KOPF_Y, TEXT_LEISE

G_FORMEL = 52
G_NUMMER = 40


def titel(inhalt: str) -> Text:
    """Überschrift eines Abschnitts. Ohne Nummer: Die Reihenfolge hängt von den gegebenen Feldern ab."""
    return text(inhalt, groesse=40, gewicht=BOLD)


def zeile(nr: int, *teile: str, farben: dict[int, str]) -> VGroup:
    """Rechnung für ein Feld: Feldnummer wie in der Tafel, dann die Formelteile; farben färbt Teile (Index → Farbe)."""
    rechnung = formel(*teile, groesse=G_FORMEL)
    for index, farbe in farben.items():
        rechnung[index].set_color(farbe)
    return reihe(feldnummer(nr, groesse=G_NUMMER, farbe=HERVOR), rechnung, abstand=0.2)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        tafel = self.auf_buehne(VierFelderTafel((0.08, 0.52, 0.12, 0.28), luecken=(3, 4, 5, 6, 8)))
        self.add(karte)

        self.einstieg(
            "Wie vervollständigst du", "eine Vier-Felder-Tafel?",
            zusatz="(auch bei Unabhängigkeit)",
            bild=tafel.aufbau(),
        )

        # ---------- Innen und am Rand ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        stellen = legende(
            (stichwort("innen"), reihe(text("„und“", groesse=34), formel(r"P(A\cap B),\ \dots", groesse=44))),
            (stichwort("Rand"), reihe(text("einzeln", groesse=34), formel(r"P(A),\ P(B),\ \dots", groesse=44))),
            (stichwort("Ecke"), reihe(text("alle Fälle", groesse=34), formel("1", groesse=44))),
            abstand=0.5,
        )
        block0 = self.tafel(titel("Innen und am Rand"), stellen, abstand=0.7)
        with self.sprich(
            "Innen stehen die Und-Wahrscheinlichkeiten, etwa P von A und B. "
            "Am Rand stehen einzelne Ereignisse wie P von B, rechts unten steht 1."
        ):
            self.play(auftritt(block0[0]), run_time=0.5)
            self.play(tafel.markiere({1: HERVOR}, koepfe={"A": HERVOR, "B": HERVOR}), auftritt(stellen[0]), run_time=0.6)
            self.warte_bis(0.5)
            self.play(tafel.markiere({7: HERVOR}, koepfe={"B": HERVOR}), auftritt(stellen[1]), run_time=0.6)
            self.warte_bis(0.8)
            self.play(tafel.markiere({}), Indicate(tafel.eins, color=HERVOR), auftritt(stellen[2]), run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(block0, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Summen ----------
        feld5 = zeile(5, "=", "0{,}08", "+", "0{,}52", "=", "0{,}6", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld6 = zeile(6, "=", "1-", "0{,}6", "=", "0{,}4", farben={2: BLAU, 4: HERVOR})
        block1 = self.tafel(titel("Rand = Summe"), feld5, feld6, abstand=0.6)
        with self.sprich("Am Rand steht die Summe der inneren Felder. Spalte A: 0,08 plus 0,52 gleich 0,6."):
            self.play(auftritt(block1[0]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(tafel.markiere({1: BLAU, 2: BLAU, 5: HERVOR}), Write(feld5), run_time=1.2)
            self.play(tafel.fuelle(5, quelle=feld5[1][5]), run_time=0.8)
        with self.sprich("Die Ränder ergänzen sich zu 1: P von nicht A ist 0,4."):
            self.play(tafel.markiere({5: BLAU, 6: HERVOR}), Write(feld6), run_time=1.1)
            self.play(tafel.fuelle(6, quelle=feld6[1][4]), run_time=0.8)
        self.wait(0.4)
        self.play(FadeOut(block1, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Differenzen ----------
        feld3 = zeile(3, "=", "0{,}2", "-", "0{,}08", "=", "0{,}12", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        feld8 = zeile(8, "=", "1-", "0{,}2", "=", "0{,}8", farben={2: BLAU, 4: HERVOR})
        feld4 = zeile(4, "=", "0{,}8", "-", "0{,}52", "=", "0{,}28", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block2 = self.tafel(titel("Fehlt ein Feld: Differenz"), feld3, feld8, feld4, abstand=0.55)
        with self.sprich("In Zeile B fehlt nur ein Feld: 0,2 minus 0,08 gleich 0,12."):
            self.play(auftritt(block2[0]), run_time=0.5)
            self.play(tafel.markiere({7: BLAU, 1: BLAU, 3: HERVOR}), Write(feld3), run_time=1.1)
            self.play(tafel.fuelle(3, quelle=feld3[1][5]), run_time=0.8)
        with self.sprich("Genauso folgen Feld 8 und Feld 4."):
            self.play(tafel.markiere({7: BLAU, 8: HERVOR}), Write(feld8), run_time=0.9)
            self.play(tafel.fuelle(8, quelle=feld8[1][4]), run_time=0.7)
            self.play(tafel.markiere({8: BLAU, 2: BLAU, 4: HERVOR}), Write(feld4), run_time=0.9)
            self.play(tafel.fuelle(4, quelle=feld4[1][5]), run_time=0.7)
        self.wait(0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Unabhängig: Rand mal Rand ----------
        def unabhaengig(groesse: float) -> VGroup:
            """„A und B sind stochastisch unabhängig.“ mit dem Signalwort in Orange."""
            return reihe(
                formel("A", groesse=groesse * 1.35), text("und", groesse=groesse), formel("B", groesse=groesse * 1.35),
                text("sind stochastisch unabhängig.", groesse=groesse, farben={"stochastisch unabhängig": HERVOR}),
                abstand=0.2, grundlinie=True,
            )

        neu = self.auf_buehne(VierFelderTafel((0.14, 0.56, 0.06, 0.24), luecken=(1, 2, 3, 4, 6, 8)))
        gegeben = VGroup(
            reihe(formel("A", groesse=66), text("und", groesse=48), formel("B", groesse=66), text("sind", groesse=48),
                  abstand=0.25, grundlinie=True),
            text("stochastisch unabhängig.", groesse=48, farben={"stochastisch unabhängig": HERVOR}),
        ).arrange(DOWN, buff=0.25)
        sach = self.tafel(gegeben)
        kopf = einpassen(unabhaengig(26), BREITE - 3).move_to([0.4, KOPF_Y, 0])
        with self.sprich("Neue Tafel, nur 2 Werte. Das reicht, wenn A und B stochastisch unabhängig sind."):
            self.play(FadeOut(tafel, shift=0.3 * UP), run_time=0.5)
            self.play(*neu.aufbau(), run_time=1.2)
            self.play(neu.markiere({5: HERVOR, 7: HERVOR}), run_time=0.5)
            self.warte_bis(0.55)
            self.play(auftritt(gegeben), neu.markiere(), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(sach, target_position=kopf, scale=0.5), FadeIn(kopf), run_time=0.6)

        feld1 = zeile(1, "=", "0{,}7", r"\cdot", "0{,}2", "=", "0{,}14", farben={1: BLAU, 3: BLAU, 5: HERVOR})
        block3 = self.tafel(titel("innen = Rand · Rand"), feld1, abstand=0.7)
        with self.sprich(
            "Dann ist die Tafel multiplikativ: innen gleich Rand mal Rand. 0,7 mal 0,2 gleich 0,14."
        ):
            self.play(auftritt(block3[0]), Indicate(kopf, color=kopf.get_color(), scale_factor=1.15), run_time=0.8)
            self.warte_bis(0.5)
            self.play(neu.markiere({5: BLAU, 7: BLAU, 1: HERVOR}, koepfe={"A": BLAU, "B": BLAU}), Write(feld1), run_time=1.2)
            self.play(neu.fuelle(1, quelle=feld1[1][5]), run_time=0.8)
        with self.sprich("Den Rest liefern wieder Summen und Differenzen."):
            self.play(neu.markiere(), run_time=0.3)
            self.play(LaggedStart(*[neu.fuelle(nr, farbe=BLAU) for nr in (6, 8, 2, 3, 4)], lag_ratio=0.4), run_time=2.2)
        self.wait(0.4)
        self.play(FadeOut(block3, shift=0.25 * UP), neu.markiere(), run_time=0.4)

        # ---------- Auch rückwärts ----------
        ansatz = reihe(
            feldnummer(6, groesse=G_NUMMER, farbe=BLAU), formel(r"\cdot", groesse=G_FORMEL),
            feldnummer(8, groesse=G_NUMMER, farbe=HERVOR), formel("=", groesse=G_FORMEL),
            feldnummer(4, groesse=G_NUMMER, farbe=BLAU), abstand=0.2,
        )
        feld8b = zeile(8, "=", r"\frac{0{,}24}{0{,}3}", "=", "0{,}8", farben={1: BLAU, 3: HERVOR})
        block4 = self.tafel(titel("Auch rückwärts"), ansatz, feld8b, abstand=0.6)
        with self.sprich(
            "Das geht auch rückwärts. Kennst du Feld 4 und Feld 6, teilst du: "
            "0,24 durch 0,3 ergibt den anderen Rand, 0,8."
        ):
            self.play(auftritt(block4[0]), neu.markiere({4: BLAU, 6: BLAU, 8: HERVOR}), run_time=0.6)
            self.warte_bis(0.3)
            self.play(auftritt(ansatz), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(feld8b), run_time=1.1)
            self.play(neu.betone(8), run_time=0.6)
        self.wait(0.6)
        self.play(FadeOut(block4, shift=0.25 * UP), neu.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def regeltext(inhalt: str) -> Text:
            return text(inhalt, groesse=44)

        punkte = aufzaehlung(
            regeltext("Rand = Summe innen"),
            regeltext("Ränder ergänzen sich zu 1"),
            VGroup(
                text("bei Unabhängigkeit:", groesse=40, farbe=TEXT_LEISE), regeltext("innen = Rand · Rand"),
            ).arrange(DOWN, buff=0.2, aligned_edge=LEFT),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Der Rand ist die Summe der inneren Felder, die Ränder ergänzen sich zu 1. "
            "Bei Unabhängigkeit gilt: innen gleich Rand mal Rand."
        ):
            self.play(auftritt(punkte[0]), neu.markiere({1: BLAU, 2: BLAU, 5: HERVOR}), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(punkte[1]), neu.markiere({5: HERVOR, 6: HERVOR}), run_time=0.5)
            self.warte_bis(0.6)
            self.play(auftritt(punkte[2]), neu.markiere({5: BLAU, 7: BLAU, 1: HERVOR}), run_time=0.5)
            self.warte_bis(0.95)
            self.play(neu.markiere(), run_time=0.4)
        self.wait(1.5)
