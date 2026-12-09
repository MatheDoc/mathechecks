"""Check 04 – Baumdiagramm interpretieren (ohne bedingte Wahrscheinlichkeiten).

Kernidee: Ein Ereignis ist eine Menge von Pfaden; wir suchen die Pfade und addieren ihre Pfadenden.
Direkt am Ast steht nur die erste Stufe: P(A) ablesen, P(B) aus zwei Pfadenden rechnen.
Beispiel: Ereignisse und Zahlen aus dem Musterbeispiel (Zähneputzen). Aus den Teilaufgaben des Trainings kommen
Einzel-, Schnitt-, Vereinigungs- und „genau eins“-Wahrscheinlichkeiten vor; P(A ∩ nicht A), P(A ∪ nicht A) und
P(A ∩ B) + P(nicht A ∩ nicht B) fehlen bewusst.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, Text, VGroup, Write

from mcvideo import Baumdiagramm, MCSzene, auftritt, aufzaehlung, einpassen, formel, legende, reihe, text, untereinander
from mcvideo.theme import BLAU, BREITE, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

G_FORMEL = 46


def titel(inhalt: str) -> Text:
    """Überschrift eines Abschnitts. Ohne Nummer: Die Abschnitte sind kein Ablauf."""
    return text(inhalt, groesse=40, gewicht=BOLD)


def gleichung(*teile: str, farbe: str, werte: tuple[int, ...]) -> VGroup:
    """Formelzeile; die Teile mit den Indizes in werte bekommen die Farbe der Pfadenden."""
    zeile = formel(*teile, groesse=G_FORMEL)
    for index in werte:
        zeile[index].set_color(farbe)
    return zeile


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        baum = self.auf_buehne(Baumdiagramm(pa=0.5, pba=0.4, pbna=0.1))
        self.add(karte)

        self.einstieg(
            "Wie liest du Wahrscheinlichkeiten", "am Baumdiagramm ab?",
            bild=baum.aufbau(),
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
        with self.sprich(
            "Eine Person wird zufällig ausgewählt. A: Sie putzt regelmäßig die Zähne. B: Sie hat gesunde Zähne."
        ):
            self.warte_bis(0.35)
            self.play(auftritt(ereignisse[0]), baum.betone("A"), run_time=0.6)
            self.warte_bis(0.7)
            self.play(auftritt(ereignisse[1]), baum.betone("AB", "nAB"), run_time=0.6)
        self.wait(0.4)
        self.play(FadeOut(ereignisse, target_position=kopf, scale=0.5), FadeIn(kopf), run_time=0.6)

        # ---------- Ast oder Pfadenden ----------
        ablesen = VGroup(
            text("1. Stufe: ablesen", groesse=36, gewicht=BOLD),
            gleichung("P(A)=", "0{,}5", farbe=HERVOR, werte=(1,)),
        ).arrange(DOWN, buff=0.3)
        rechnen = VGroup(
            text("2. Stufe: Pfadenden addieren", groesse=36, gewicht=BOLD),
            gleichung("P(B)=", "0{,}2", "+", "0{,}05", "=", "0{,}25", farbe=BLAU, werte=(1, 3, 5)),
        ).arrange(DOWN, buff=0.3)
        block1 = self.tafel(ablesen, rechnen, abstand=0.8)
        with self.sprich("P von A steht direkt am ersten Ast: 0,5."):
            self.play(auftritt(ablesen[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(baum.markiere(aeste={"A": HERVOR}), Write(ablesen[1]), run_time=0.8)
        with self.sprich(
            "P von B steht nicht am Ast. Die 0,4 gilt nur für die, die regelmäßig putzen. "
            "Gesunde Zähne gibt es auf 2 Pfaden, also addieren wir die beiden Pfadenden: 0,25."
        ):
            self.play(auftritt(rechnen[0]), run_time=0.5)
            self.warte_bis(0.12)
            self.play(baum.markiere(aeste={"AB": HERVOR}), run_time=0.5)
            self.play(baum.betone("A"), run_time=0.6)
            self.warte_bis(0.5)
            self.play(baum.markiere(enden={"AB": BLAU, "nAB": BLAU}), run_time=0.6)
            self.warte_bis(0.75)
            self.play(Write(rechnen[1]), run_time=1.2)
        self.wait(0.6)
        self.play(FadeOut(block1, shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Pfade suchen ----------
        def fall(worte: str, *teile: str, farbe: str, werte: tuple[int, ...]) -> VGroup:
            """Wortlaut (grau) über der Rechnung."""
            return VGroup(
                text(worte, groesse=28, farbe=TEXT_LEISE),
                gleichung(*teile, farbe=farbe, werte=werte),
            ).arrange(DOWN, buff=0.3)

        und = fall("putzt regelmäßig und hat gesunde Zähne", r"P(A\cap B)=", "0{,}2", farbe=HERVOR, werte=(1,))
        summe = gleichung(
            r"P(\overline{A}\cup B)", "=", "0{,}2", "+", "0{,}05", "+", "0{,}45", "=", "0{,}7",
            farbe=ROSE, werte=(2, 4, 6, 8),
        )
        kurz = gleichung("=", "1-", "0{,}3", "=", "0{,}7", farbe=ROSE, werte=(2, 4))
        oder = VGroup(
            text("putzt nicht regelmäßig oder hat gesunde Zähne", groesse=28, farbe=TEXT_LEISE),
            untereinander(summe, kurz, abstand=0.3),
        ).arrange(DOWN, buff=0.3)
        genau = fall(
            "genau eins von beiden",
            r"P(A\cap\overline{B})+P(\overline{A}\cap B)=", "0{,}3", "+", "0{,}05", "=", "0{,}35",
            farbe=BLAU, werte=(1, 3, 5),
        )

        block2 = self.tafel(titel("Pfade suchen"), und, abstand=0.7)
        with self.sprich(
            "Alles andere geht immer gleich: Wir suchen die passenden Pfade. "
            "Bei „und“ ist es genau ein Pfad. Wir lesen das Pfadende ab: 0,2."
        ):
            self.play(auftritt(block2[0]), run_time=0.5)
            self.warte_bis(0.4)
            self.play(auftritt(und[0]), run_time=0.6)
            self.warte_bis(0.7)
            self.play(baum.markiere(aeste={"A": HERVOR, "AB": HERVOR}, enden={"AB": HERVOR}), Write(und[1]), run_time=0.9)
        self.wait(0.4)

        self.tafel(titel("Pfade suchen"), oder, abstand=0.7)
        with self.sprich(
            "Bei „oder“ sind es 3 Pfade: 0,7. Schneller geht's mit 1 minus den einen Pfad, der fehlt."
        ):
            self.play(FadeOut(und, shift=0.25 * UP), baum.markiere(), run_time=0.4)
            self.play(auftritt(oder[0]), run_time=0.5)
            self.play(
                baum.markiere(enden={"AB": ROSE, "nAB": ROSE, "nAnB": ROSE}), Write(summe), run_time=1.2,
            )
            self.warte_bis(0.6)
            self.play(baum.markiere(enden={"AnB": ROSE}), FadeIn(kurz, shift=0.2 * UP), run_time=0.8)
        self.wait(0.5)

        self.tafel(titel("Pfade suchen"), genau, abstand=0.7)
        with self.sprich("Genau eins von beiden: Das sind die 2 Pfade mit gemischtem Ausgang. Zusammen 0,35."):
            self.play(FadeOut(oder, shift=0.25 * UP), baum.markiere(), run_time=0.4)
            self.play(auftritt(genau[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(baum.markiere(enden={"AnB": BLAU, "nAB": BLAU}), run_time=0.6)
            self.warte_bis(0.6)
            self.play(Write(genau[1]), run_time=1.2)
        self.wait(0.6)
        self.play(FadeOut(VGroup(block2[0], genau), shift=0.25 * UP), baum.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=32, farbe=TEXT_LEISE)

        def terme(tex: str) -> VGroup:
            return formel(tex, groesse=38)

        punkte = aufzaehlung(
            (stichwort("1. Stufe"), terme(r"P(A),\ P(\overline{A})")),
            (stichwort("ein Pfad"), terme(r"P(A\cap B),\ P(\overline{A}\cap B),\ \dots")),
            (stichwort("zwei Pfade"), terme(r"P(B),\ P(\overline{B}),\ \dots")),
            (stichwort("drei Pfade"), terme(r"P(A\cup B),\ P(\overline{A}\cup B),\ \dots")),
        )
        ablesen_k, addieren_k = text("ablesen", groesse=38, gewicht=BOLD), text("addieren", groesse=38, gewicht=BOLD)
        uebersicht = VGroup(ablesen_k, *punkte[:2], addieren_k, *punkte[2:]).arrange(DOWN, buff=0.35, aligned_edge=LEFT)
        VGroup(addieren_k, *punkte[2:]).shift(0.3 * DOWN)
        self.tafel(uebersicht)
        alle = dict.fromkeys(baum.PFADE, HERVOR)
        with self.sprich(
            "Kurz gesagt: Die erste Stufe und einzelne Pfadenden liest du ab. "
            "Für alles andere suchst du die passenden Pfade und addierst ihre Pfadenden."
        ):
            self.play(auftritt(ablesen_k), run_time=0.4)
            self.warte_bis(0.1)
            self.play(baum.markiere(aeste={"A": HERVOR, "nA": HERVOR}), auftritt(punkte[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(baum.markiere(enden={"AB": HERVOR}), auftritt(punkte[1]), run_time=0.5)
            self.warte_bis(0.55)
            self.play(baum.markiere(enden=alle), auftritt(addieren_k), run_time=0.4)
            self.warte_bis(0.7)
            self.play(auftritt(punkte[2]), run_time=0.4)
            self.warte_bis(0.85)
            self.play(auftritt(punkte[3]), run_time=0.4)
        self.wait(0.6)
        self.play(baum.markiere(), run_time=0.4)
        self.wait(1.0)
