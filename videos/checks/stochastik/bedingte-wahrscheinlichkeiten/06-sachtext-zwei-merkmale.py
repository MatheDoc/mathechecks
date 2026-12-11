"""Check 06 – Bedingte Wahrscheinlichkeiten aus einem Sachtext mit zwei Merkmalen.

Kernidee: Bei jeder Angabe fragen, worauf sich der Anteil bezieht. Anteil aller mit einem Merkmal → Rand,
Anteil aller mit zwei Merkmalen → inneres Feld, Anteil innerhalb einer Gruppe → bedingte Wahrscheinlichkeit,
in die Tafel über Rand · bedingte Wahrscheinlichkeit. Danach wie in einer fertigen Tafel rechnen.
Beispiel: Grippe-Schnelltest aus dem Musterbeispiel. Statt dessen Teilaufgabe 4 („weniger als 3 %“) prüft
das Video die Behauptung mit vertauschter Bedingung („zu 90 % infiziert“), wie in Teilaufgabe 6 des Trainings.
Den Weg über das Baumdiagramm zeigt das Video nicht.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, LaggedStart, Text, VGroup, Write

from mcvideo import MCSzene, VierFelderTafel, auftritt, aufzaehlung, einpassen, formel, legende, reihe, text, wortlaut
from mcvideo.theme import BLAU, BREITE, HERVOR, KOPF_Y, ROSE, TEXT_LEISE

G_FORMEL = 46


def titel(inhalt: str) -> Text:
    """Überschrift eines Abschnitts."""
    return text(inhalt, groesse=40, gewicht=BOLD)


def gleichung(*teile: str, farben: dict[int, str]) -> VGroup:
    """Formelzeile; farben färbt einzelne Teile (Index → Farbe)."""
    zeile = formel(*teile, groesse=G_FORMEL)
    for index, farbe in farben.items():
        zeile[index].set_color(farbe)
    return zeile


def angabe(zitat: tuple[str, ...], signal: tuple[str, ...], symbol: str, wert: str, ort: str) -> VGroup:
    """Eine Angabe des Textes: Wortlaut, darunter Symbol mit Wert (orange) und der Ort in der Tafel (grau)."""
    zeile = reihe(
        formel(symbol, "=", wert, groesse=54), text(ort, groesse=36, farbe=TEXT_LEISE),
        abstand=0.45, grundlinie=True,
    )
    zeile[0][2].set_color(HERVOR)
    return VGroup(wortlaut(*zitat, signal=signal, groesse=40), zeile).arrange(DOWN, buff=0.45)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.7)
        tafel = self.auf_buehne(VierFelderTafel((0.18, 0.02, 0.096, 0.704), namen=("I", "T"), luecken=tuple(range(1, 9))))
        self.add(karte)

        self.einstieg(
            "Wie wertest du", "einen Sachtext aus?",
            zusatz="(mit zwei Merkmalen)",
            bild=tafel.aufbau(),
        )

        # ---------- Sachzusammenhang ----------
        ereignisse = legende(
            (formel("I", groesse=54), text("Person ist infiziert", groesse=36)),
            (formel("T", groesse=54), text("Schnelltest ist positiv", groesse=36)),
            abstand=0.5,
        )
        self.tafel(ereignisse)
        kopf = reihe(
            reihe(formel("I", groesse=36), text("infiziert", groesse=26), abstand=0.18),
            reihe(formel("T", groesse=36), text("Test positiv", groesse=26), abstand=0.18),
            abstand=0.7,
        )
        einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])
        with self.sprich("Ein Schnelltest wird an 500 Personen erprobt. I: infiziert, T: Test positiv."):
            self.warte_bis(0.45)
            self.play(auftritt(ereignisse[0]), tafel.markiere(koepfe={"I": HERVOR}), run_time=0.6)
            self.warte_bis(0.75)
            self.play(auftritt(ereignisse[1]), tafel.markiere(koepfe={"T": HERVOR}), run_time=0.6)
        self.wait(0.3)
        self.play(
            FadeOut(ereignisse, target_position=kopf, scale=0.5), FadeIn(kopf), tafel.markiere(), run_time=0.6,
        )

        # ---------- Worauf bezieht sich der Anteil? ----------
        # Die Angaben nacheinander, groß; die Überschrift bleibt stehen, die Werte wandern in die Tafel.
        kopf1 = self.oben_auf_tafel(titel("Wer ist das Ganze?"))
        rand = angabe(("20 % der Personen", "sind infiziert."), ("der Personen",), "P(I)", "0{,}2", "Rand")
        bedingt = angabe(("Von den Infizierten", "sind 90 % positiv."), ("Von den Infizierten",), "P_I(T)", "0{,}9",
                         "bedingt")
        innen = angabe(("48 der 500 sind nicht", "infiziert, aber positiv."), ("der 500",),
                       r"P(\overline{I}\cap T)", "0{,}096", "innen")
        for teil in (rand, bedingt, innen):
            self.tafel(teil, unter=kopf1)
        with self.sprich("20 % der Personen sind infiziert: Das betrifft alle, also P von I, ein Rand."):
            self.play(auftritt(kopf1), auftritt(rand[0]), run_time=0.6)
            self.warte_bis(0.45)
            self.play(Write(rand[1]), run_time=0.9)
            self.play(tafel.fuelle(5, quelle=rand[1][0][2]), run_time=0.8)
        self.play(FadeOut(rand, shift=0.25 * UP), run_time=0.4)
        with self.sprich(
            "Von den Infizierten sind 90 % positiv: Das betrifft nur eine Gruppe, also bedingt. "
            "Das steht nicht in der Tafel."
        ):
            self.play(auftritt(bedingt[0]), tafel.markiere({5: BLAU}, koepfe={"I": BLAU}), run_time=0.6)
            self.warte_bis(0.45)
            self.play(Write(bedingt[1]), run_time=0.9)
        self.play(FadeOut(bedingt, shift=0.25 * UP), tafel.markiere(), run_time=0.4)
        with self.sprich(
            "48 der 500 sind nicht infiziert, aber positiv: alle, mit zwei Merkmalen. Ein inneres Feld: 0,096."
        ):
            self.play(auftritt(innen[0]), run_time=0.6)
            self.warte_bis(0.5)
            self.play(Write(innen[1]), run_time=0.9)
            self.play(tafel.fuelle(3, quelle=innen[1][0][2]), run_time=0.8)
        self.wait(0.5)
        self.play(FadeOut(VGroup(kopf1, innen), shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Tafel füllen ----------
        umrechnen = VGroup(
            formel(r"P(I\cap T)=P(I)\cdot P_I(T)", groesse=G_FORMEL),
            gleichung("=", "0{,}2", r"\cdot", "0{,}9", "=", "0{,}18", farben={1: BLAU, 3: BLAU, 5: HERVOR}),
        ).arrange(DOWN, buff=0.25)
        rest = text("Rest: Summen und Differenzen", groesse=36, farbe=TEXT_LEISE)
        block2 = self.tafel(titel("Bedingt → inneres Feld"), umrechnen, rest, abstand=0.6)
        with self.sprich(
            "Die bedingte Angabe rechnen wir um: Rand mal bedingte Wahrscheinlichkeit. 0,2 mal 0,9 gleich 0,18."
        ):
            self.play(auftritt(block2[0]), run_time=0.5)
            self.warte_bis(0.3)
            self.play(tafel.markiere({5: BLAU, 1: HERVOR}), Write(umrechnen[0]), run_time=1.1)
            self.warte_bis(0.7)
            self.play(Write(umrechnen[1]), run_time=1.0)
            self.play(tafel.fuelle(1, quelle=umrechnen[1][5]), run_time=0.8)
        with self.sprich("Den Rest liefern Summen und Differenzen."):
            self.play(tafel.markiere(), auftritt(rest), run_time=0.4)
            self.play(LaggedStart(*[tafel.fuelle(nr, farbe=BLAU) for nr in (2, 6, 7, 4, 8)], lag_ratio=0.4), run_time=2.2)
        self.wait(0.5)
        self.play(FadeOut(block2, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Behauptung prüfen ----------
        behauptung = wortlaut("Ist der Test positiv, ist die", "Person zu 90 % infiziert.", signal=("Test positiv",), groesse=36)
        bruch = formel("P_T(I)", "=", r"\frac{0{,}18}{0{,}276}", r"\approx", "0{,}6522", groesse=G_FORMEL)
        bruch[2][:4].set_color(HERVOR)
        bruch[2][5:].set_color(BLAU)
        bruch[4].set_color(HERVOR)
        urteil = reihe(text("falsch:", groesse=40, gewicht=BOLD, farbe=ROSE), formel(r"0{,}9=P_I(T)", groesse=G_FORMEL),
                       abstand=0.3, grundlinie=True)
        block3 = self.tafel(titel("Behauptung prüfen"), behauptung, bruch, urteil, abstand=0.5)
        with self.sprich(
            "Behauptung: Ist der Test positiv, ist die Person zu 90 % infiziert. "
            "Die Bedingung ist T, das Ganze die Zeile T: 0,18 durch 0,276, etwa 0,6522."
        ):
            self.play(auftritt(block3[0]), auftritt(behauptung), run_time=0.7)
            self.warte_bis(0.4)
            self.play(tafel.markiere({7: BLAU}, koepfe={"T": BLAU}), Write(bruch[0]), run_time=0.8)
            self.warte_bis(0.62)
            self.play(tafel.markiere({1: HERVOR, 7: BLAU}, koepfe={"T": BLAU}), Write(bruch[1:]), run_time=1.3)
        with self.sprich("Falsch: Die 90 % gelten für die Infizierten."):
            self.play(auftritt(urteil), run_time=0.6)
            self.warte_bis(0.5)
            self.play(tafel.markiere({1: HERVOR, 5: BLAU}, koepfe={"I": BLAU}), run_time=0.6)
        self.wait(0.5)
        self.play(FadeOut(block3, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Unabhängigkeit ----------
        produkt = gleichung(
            r"P(I)\cdot P(T)=", "0{,}2", r"\cdot", "0{,}276", "=", "0{,}0552", farben={1: BLAU, 3: BLAU, 5: BLAU},
        )
        vergleich = gleichung("0{,}0552", r"\neq", "0{,}18", r"=P(I\cap T)", farben={0: BLAU, 2: HERVOR})
        befund = text("stochastisch abhängig", groesse=44, gewicht=BOLD)
        block4 = self.tafel(titel("Unabhängig?"), produkt, vergleich, befund, abstand=0.55)
        with self.sprich(
            "Unabhängig? 0,2 mal 0,276 ist 0,0552, nicht 0,18: abhängig."
        ):
            self.play(auftritt(block4[0]), run_time=0.5)
            self.warte_bis(0.2)
            self.play(tafel.markiere({5: BLAU, 7: BLAU}), Write(produkt), run_time=1.2)
            self.warte_bis(0.5)
            self.play(tafel.markiere({5: BLAU, 7: BLAU, 1: HERVOR}), Write(vergleich), run_time=1.0)
            self.warte_bis(0.75)
            self.play(auftritt(befund), run_time=0.5)
        self.wait(0.5)
        self.play(FadeOut(block4, shift=0.25 * UP), tafel.markiere(), run_time=0.4)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> Text:
            return text(inhalt, groesse=36, farbe=TEXT_LEISE)

        def regeltext(inhalt: str) -> Text:
            return text(inhalt, groesse=40)

        punkte = aufzaehlung(
            (stichwort("„… aller …“"), regeltext("Rand oder innen")),
            (stichwort("„von den …“"), regeltext("bedingt")),
            VGroup(
                text("bedingt → innen:", groesse=36, farbe=TEXT_LEISE),
                formel(r"P(I\cap T)=P(I)\cdot P_I(T)", groesse=44),
            ).arrange(DOWN, buff=0.2, aligned_edge=LEFT),
            abstand=0.5,
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Ein Anteil aller kommt an den Rand oder nach innen. Ein Anteil einer Gruppe ist bedingt: "
            "Rand mal bedingte Wahrscheinlichkeit ergibt das innere Feld."
        ):
            self.play(auftritt(punkte[0]), tafel.markiere({5: HERVOR, 3: HERVOR}), run_time=0.5)
            self.warte_bis(0.35)
            self.play(auftritt(punkte[1]), tafel.markiere(), run_time=0.5)
            self.warte_bis(0.6)
            self.play(auftritt(punkte[2]), tafel.markiere({5: BLAU, 1: HERVOR}), run_time=0.5)
            self.warte_bis(0.95)
            self.play(tafel.markiere(), run_time=0.4)
        self.wait(1.5)
