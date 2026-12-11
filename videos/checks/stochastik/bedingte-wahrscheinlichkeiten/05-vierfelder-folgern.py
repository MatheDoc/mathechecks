"""Check 05 – Vier-Felder-Tafel interpretieren.

Kernidee: Am Rand stehen die einzelnen Ereignisse, innen die „und“-Wahrscheinlichkeiten. Bedingte
Wahrscheinlichkeiten stehen nicht in der Tafel: inneres Feld durch den Rand der Bedingung. Derselbe Teil,
ein anderes Ganzes.
Beispiel: Ereignisse und Zahlen aus dem Musterbeispiel des Checks. Die Abschnitte folgen den Teilaufgaben
der Trainingsaufgabe (Rand, Schnitt, Vereinigung, Summe zweier Felder, beide Arten bedingter
Wahrscheinlichkeit, Unabhängigkeit); die Sonderfälle wie P(A ∪ nicht A) fehlen.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Text, VGroup, Write

from mcvideo import MCSzene, VierFelderTafel, auftritt, aufzaehlung, einpassen, formel, legende, reihe, text
from mcvideo.theme import BLAU, BREITE, GRUEN, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

G_FORMEL = 46


def titel(inhalt: str) -> Text:
    """Überschrift eines Abschnitts. Ohne Nummer: Die Abschnitte sind kein Ablauf."""
    return text(inhalt, groesse=40, gewicht=BOLD)


def gleichung(*teile: str, farben: dict[int, str]) -> VGroup:
    """Formelzeile; farben färbt einzelne Teile (Index → Farbe)."""
    zeile = formel(*teile, groesse=G_FORMEL)
    for index, farbe in farben.items():
        zeile[index].set_color(farbe)
    return zeile


def bruch_faerben(teil: VGroup, zaehler: int) -> None:
    """Zeichen eines Bruchs: erst der Zähler (Teil, orange), dann der Bruchstrich, dann der Nenner (Ganzes, blau)."""
    teil[:zaehler].set_color(HERVOR)
    teil[zaehler + 1:].set_color(BLAU)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        tafel = self.auf_buehne(VierFelderTafel((0.36, 0.44, 0.04, 0.16)))
        self.add(karte)

        self.einstieg(
            "Was liest du in der", "Vier-Felder-Tafel ab?",
            zusatz="(mit bedingten Wahrscheinlichkeiten)",
            bild=tafel.aufbau(),
        )

        # ---------- Sachzusammenhang ----------
        ereignisse = legende(
            (formel("A", groesse=54), text("putzt regelmäßig die Zähne", groesse=36)),
            (formel("B", groesse=54), text("hat gesunde Zähne", groesse=36)),
            abstand=0.5,
        )
        self.tafel(ereignisse)
        kopf = reihe(
            reihe(formel("A", groesse=36), text("putzt Zähne", groesse=26), abstand=0.18),
            reihe(formel("B", groesse=36), text("gesunde Zähne", groesse=26), abstand=0.18),
            abstand=0.7,
        )
        einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])
        with self.sprich("A bedeutet: Jemand putzt regelmäßig die Zähne. B: Die Zähne sind gesund."):
            self.play(auftritt(ereignisse[0]), tafel.markiere(koepfe={"A": HERVOR}), run_time=0.6)
            self.warte_bis(0.6)
            self.play(auftritt(ereignisse[1]), tafel.markiere(koepfe={"B": HERVOR}), run_time=0.6)
        self.wait(0.4)
        self.play(
            FadeOut(ereignisse, target_position=kopf, scale=0.5), FadeIn(kopf), tafel.markiere(), run_time=0.6,
        )

        # ---------- Was in der Tafel steht ----------
        rand = formel("P(A)=", "0{,}8", r",\quad P(B)=", "0{,}4", groesse=46)
        innen = formel(r"P(A\cap B)=", "0{,}36", r",\quad \dots", groesse=46)
        for zeile in (rand, innen):
            for wert in zeile[1::2]:
                wert.set_color(HERVOR)
        stellen = legende(
            (text("Rand", farbe=TEXT_LEISE), rand),
            (text("innen", farbe=TEXT_LEISE), innen),
            abstand=0.6,
        )
        block1 = self.tafel(titel("Das steht in der Tafel"), stellen, abstand=0.7)
        with self.sprich(
            "Am Rand stehen einzelne Ereignisse wie P von A: 0,8. "
            "Innen stehen die Und-Wahrscheinlichkeiten wie P von A und B: 0,36."
        ):
            self.play(auftritt(block1[0]), run_time=0.5)
            self.warte_bis(0.1)
            self.play(tafel.markiere({5: HERVOR, 7: HERVOR}), auftritt(stellen[0]), run_time=0.6)
            self.warte_bis(0.6)
            self.play(tafel.markiere({1: HERVOR}), auftritt(stellen[1]), run_time=0.6)
        self.wait(0.6)
        self.play(FadeOut(block1, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Felder addieren ----------
        oder = VGroup(
            formel(r"P(A\cup B)", groesse=G_FORMEL),
            gleichung("=", "0{,}36", "+", "0{,}44", "+", "0{,}04", "=", "0{,}84", farben={1: ROSE, 3: ROSE, 5: ROSE, 7: ROSE}),
        ).arrange(DOWN, buff=0.25)
        entweder = VGroup(
            formel(r"P(A\cap\overline{B})+P(\overline{A}\cap B)", groesse=G_FORMEL),
            gleichung("=", "0{,}44", "+", "0{,}04", "=", "0{,}48", farben={1: GRUEN, 3: GRUEN, 5: GRUEN}),
        ).arrange(DOWN, buff=0.25)
        block2 = self.tafel(titel("Felder addieren"), oder, entweder, abstand=0.6)
        with self.sprich("Zu A oder B gehören 3 innere Felder: 0,84."):
            self.play(auftritt(block2[0]), run_time=0.5)
            self.play(tafel.markiere({1: ROSE, 2: ROSE, 3: ROSE}), Write(oder[0]), run_time=0.7)
            self.play(Write(oder[1]), run_time=1.1)
        with self.sprich("Entweder A oder B, aber nicht beides: 2 Felder."):
            self.play(tafel.markiere({2: GRUEN, 3: GRUEN}), Write(entweder[0]), run_time=0.9)
            self.play(Write(entweder[1]), run_time=1.0)
        self.wait(0.6)
        self.play(FadeOut(block2, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Bedingt: innen durch Rand ----------
        def bedingt(name: str, frage: str, ganzes: str, ergebnis: str) -> VGroup:
            zeile = formel(name, "=", rf"\frac{{0{{,}}36}}{{{ganzes}}}", "=", ergebnis, groesse=G_FORMEL)
            bruch_faerben(zeile[2], 4)
            zeile[4].set_color(HERVOR)
            return VGroup(text(frage, farbe=TEXT_LEISE), zeile).arrange(DOWN, buff=0.25)

        spalte = bedingt("P_A(B)", "putzt  →  gesunde Zähne?", "0{,}8", "0{,}45")
        zeile_b = bedingt("P_B(A)", "gesunde Zähne  →  putzt?", "0{,}4", "0{,}9")
        kopf_a = text("Bedingung A: Rand der Spalte", groesse=36, gewicht=BOLD)
        kopf_b = text("Bedingung B: Rand der Zeile", groesse=36, gewicht=BOLD)
        block3 = self.tafel(VGroup(kopf_a, spalte).arrange(DOWN, buff=0.25),
                            VGroup(kopf_b, zeile_b).arrange(DOWN, buff=0.25), abstand=0.6)
        with self.sprich(
            "Bedingte Wahrscheinlichkeiten stehen nicht in der Tafel. Von allen, die putzen, wie viele haben gesunde Zähne? "
            "Das Ganze ist die Spalte A: 0,36 durch 0,8 gleich 0,45."
        ):
            self.play(auftritt(kopf_a), run_time=0.5)
            self.warte_bis(0.3)
            self.play(tafel.markiere({5: BLAU}, koepfe={"A": BLAU}), auftritt(spalte[0]), run_time=0.6)
            self.warte_bis(0.55)
            self.play(tafel.markiere({1: HERVOR, 5: BLAU}, koepfe={"A": BLAU}), Write(spalte[1]), run_time=1.2)
        with self.sprich(
            "Umgedreht: Von allen mit gesunden Zähnen, wie viele putzen? Jetzt ist das Ganze die Zeile B: "
            "0,36 durch 0,4 gleich 0,9. Gleicher Teil, anderes Ganzes."
        ):
            self.play(auftritt(kopf_b), tafel.markiere(), run_time=0.5)
            self.warte_bis(0.3)
            self.play(tafel.markiere({7: BLAU}, koepfe={"B": BLAU}), auftritt(zeile_b[0]), run_time=0.6)
            self.warte_bis(0.5)
            self.play(tafel.markiere({1: HERVOR, 7: BLAU}, koepfe={"B": BLAU}), Write(zeile_b[1]), run_time=1.2)
            self.warte_bis(0.85)
            self.play(tafel.betone(1), run_time=0.6)
        self.wait(0.6)
        self.play(FadeOut(block3, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Unabhängigkeit ----------
        produkt = gleichung(
            r"P(A)\cdot P(B)=", "0{,}8", r"\cdot", "0{,}4", "=", "0{,}32", farben={1: BLAU, 3: BLAU, 5: BLAU},
        )
        vergleich = gleichung("0{,}32", r"\neq", "0{,}36", r"=P(A\cap B)", farben={0: BLAU, 2: HERVOR})
        urteil = text("stochastisch abhängig", groesse=44, gewicht=BOLD)
        block4 = self.tafel(titel("Unabhängig?"), produkt, vergleich, urteil, abstand=0.55)
        with self.sprich(
            "Unabhängig wären A und B, wenn innen gleich Rand mal Rand wäre. "
            "Doch 0,8 mal 0,4 ist 0,32, nicht 0,36: abhängig."
        ):
            self.play(auftritt(block4[0]), run_time=0.5)
            self.warte_bis(0.35)
            self.play(tafel.markiere({5: BLAU, 7: BLAU}), Write(produkt), run_time=1.2)
            self.warte_bis(0.7)
            self.play(tafel.markiere({5: BLAU, 7: BLAU, 1: HERVOR}), Write(vergleich), run_time=1.0)
            self.warte_bis(0.88)
            self.play(auftritt(urteil), run_time=0.5)
        self.wait(0.6)
        self.play(FadeOut(block4, shift=0.25 * UP), tafel.markiere(), run_time=0.5)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=34, farbe=TEXT_LEISE)

        def terme(*teile: str, hervor: int | None = None) -> VGroup:
            zeile = formel(*teile, groesse=42)
            if hervor is not None:
                zeile[hervor].set_color(HERVOR)
            return zeile

        punkte = aufzaehlung(
            (stichwort("Rand"), terme(r"P(A),\ P(B),\ \dots")),
            (stichwort("innen"), terme(r"P(A\cap B),\ \dots")),
            (stichwort("addieren"), terme(r"P(A\cup B),\ \dots")),
            (stichwort("dividieren"), terme(r"P_A(B)=\frac{P(A\cap B)}{P(A)}", hervor=0)),
        )
        ablesen, rechnen = text("ablesen", groesse=40, gewicht=BOLD), text("rechnen", groesse=40, gewicht=BOLD)
        uebersicht = VGroup(ablesen, *punkte[:2], rechnen, *punkte[2:]).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        VGroup(rechnen, *punkte[2:]).shift(0.3 * DOWN)
        self.tafel(uebersicht)
        with self.sprich(
            "Kurz gesagt: Rand und Innenfelder liest du ab. "
            "Für oder addierst du, für bedingte Wahrscheinlichkeiten teilst du durch den Rand der Bedingung."
        ):
            self.play(auftritt(ablesen), run_time=0.4)
            self.warte_bis(0.1)
            self.play(tafel.markiere({5: HERVOR, 6: HERVOR, 7: HERVOR, 8: HERVOR}), auftritt(punkte[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(tafel.markiere({1: HERVOR, 2: HERVOR, 3: HERVOR, 4: HERVOR}), auftritt(punkte[1]), run_time=0.5)
            self.warte_bis(0.48)
            self.play(tafel.markiere(), auftritt(rechnen), auftritt(punkte[2]), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(punkte[3]), run_time=0.5)
        self.wait(1.5)
