"""Check 01 – Wahrscheinlichkeitsverteilung einer Zufallsgröße aus einem Baumdiagramm aufstellen.

Kernidee: Jeder Pfad bekommt einen Wert der Zufallsgröße; Pfade mit gleichem Wert werden zu einer Spalte
zusammengefasst, ihre Wahrscheinlichkeiten addiert.
Beispiel: Musterbeispiel des Checks (zwei Glücksräder, Gewinnfeld mit 0,3 und 0,4, Einsatz 2 €, Auszahlung 10 € / 3 € / 0 €),
gleiche Zahlen.
"""
from manim import BOLD, DOWN, LEFT, UP, FadeIn, FadeOut, TransformFromCopy, VGroup, Write

from mcvideo import (
    BaumAllgemein, MCSzene, Verteilungstabelle, auftritt, betrag, formel, kurzfassung, legende, reihe, schritt,
    tabelle, text,
)
from mcvideo.theme import ACHSE, HERVOR, TEXT, TEXT_LEISE

G = 46
PFADE = ("GG", "Gg", "gG", "gg")
GEWINN = {"GG": "8", "Gg": "1", "gG": "1", "gg": "-2"}
ASTE = {"G": "0{,}3", "g": "0{,}7", "GG": "0{,}4", "Gg": "0{,}6", "gG": "0{,}4", "gg": "0{,}6"}
ENDEN = {"GG": "0{,}12", "Gg": "0{,}18", "gG": "0{,}28", "gg": "0{,}42"}


def punkt(was: str, wie: str) -> VGroup:
    return VGroup(
        text(was, groesse=34, gewicht=BOLD), text(wie, groesse=26, farbe=TEXT_LEISE),
    ).arrange(DOWN, buff=0.1, aligned_edge=LEFT)


def zweispaltig(*paare: tuple, abstand: float = 0.35) -> VGroup:
    """Links die Beschreibung (linksbündig), rechts der Wert; beide Spalten bündig."""
    zeilen = legende(*paare, abstand=abstand)
    links = min(zeile[0].get_left()[0] for zeile in zeilen)
    for zeile in zeilen:
        zeile[0].align_to([links, 0, 0], LEFT)
    return zeilen


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=5.0)
        baum = BaumAllgemein(
            [("G", [("G", []), ("g", [])]), ("g", [("G", []), ("g", [])])],
            werte={p: (ASTE[p], ENDEN.get(p)) for p in ASTE},
            namen={"g": r"\overline{G}"},
            breite=6.2,
        )
        # Spalte mit dem Wert der Zufallsgröße rechts neben den Pfadenden
        x_spalte = max(baum.enden[p].get_right()[0] for p in PFADE) + 0.9
        gewinne = {p: formel(GEWINN[p], groesse=40).move_to([x_spalte, baum.enden[p].get_y(), 0]) for p in PFADE}
        for wert in gewinne.values():
            wert.set_opacity(0)
        x_kopf = formel("X", groesse=40, farbe=TEXT_LEISE).move_to([x_spalte, baum.kreise["GG"].get_top()[1] + 0.45, 0])
        x_kopf.set_opacity(0)
        bild = self.auf_buehne(VGroup(baum, *gewinne.values(), x_kopf))
        self.add(karte)

        def zeige_gewinn(pfad: str, quelle, farbe: str = TEXT):
            ziel = gewinne[pfad]
            ziel.set_opacity(1).set_color(farbe)
            return TransformFromCopy(quelle, ziel)

        self.einstieg(
            "Wie stellst du die Verteilung", "einer Zufallsgröße auf?",
            zusatz="(aus einem Baumdiagramm)",
            bild=[*baum.aufbau(), *[baum.zeige("ast", p, farbe=TEXT) for p in ASTE]],
        )

        # ---------- Situation ----------
        regeln = zweispaltig(
            (text("Einsatz", groesse=34), betrag("2", groesse=G)),
            (text("zwei Gewinnfelder", groesse=34), betrag("10", groesse=G)),
            (text("genau ein Gewinnfeld", groesse=34), betrag("3", groesse=G)),
            (text("kein Gewinnfeld", groesse=34), betrag("0", groesse=G)),
            abstand=0.32,
        )
        VGroup(*regeln[1:]).shift(0.25 * DOWN)
        x_def = reihe(formel("X", groesse=G, farbe=HERVOR), text("= Gewinn = Auszahlung − Einsatz", groesse=32))
        block0 = self.tafel(regeln, x_def, abstand=0.6)
        with self.sprich(
            "Zwei Glücksräder werden nacheinander gedreht. Der Einsatz ist 2 Euro. "
            "Bei zwei Gewinnfeldern gibt es 10 Euro, bei genau einem 3 Euro, sonst nichts. "
            "Die Zufallsgröße X ist der Gewinn: Auszahlung minus Einsatz."
        ):
            self.play(auftritt(regeln[0]), run_time=0.5)
            self.warte_bis(0.22)
            self.play(auftritt(VGroup(*regeln[1:])), run_time=0.7)
            self.warte_bis(0.72)
            self.play(auftritt(x_def), x_kopf.animate.set_opacity(1), run_time=0.6)
        self.wait(0.3)

        # ---------- 1. Werte ----------
        s1 = schritt(1, "Werte zuordnen")
        r_zwei = formel("10-2=", "8", groesse=G)
        r_eins = formel("3-2=", "1", groesse=G)
        r_kein = formel("0-2=", "-2", groesse=G)
        werte = zweispaltig(
            (text("zwei Gewinnfelder", groesse=32), r_zwei),
            (text("genau ein Gewinnfeld", groesse=32), r_eins),
            (text("kein Gewinnfeld", groesse=32), r_kein),
            abstand=0.4,
        )
        self.tafel(s1, werte, abstand=0.6)
        with self.sprich(
            "Schritt 1: Jeder Pfad bekommt seinen Wert. Zwei Gewinnfelder: 10 minus 2 gleich 8 Euro. "
            "Genau ein Gewinnfeld: 3 minus 2 gleich 1 Euro, und das auf zwei Pfaden. Kein Gewinnfeld: minus 2 Euro."
        ):
            self.play(FadeOut(block0, shift=0.25 * UP), auftritt(s1), run_time=0.6)
            self.warte_bis(0.2)
            self.play(auftritt(werte[0]), baum.markiere(aeste={"G": HERVOR, "GG": HERVOR}), run_time=0.7)
            self.play(zeige_gewinn("GG", r_zwei[1], HERVOR), run_time=0.7)
            self.warte_bis(0.45)
            self.play(
                auftritt(werte[1]), baum.markiere(aeste={"G": HERVOR, "Gg": HERVOR, "g": HERVOR, "gG": HERVOR}),
                gewinne["GG"].animate.set_color(TEXT), run_time=0.7,
            )
            self.play(zeige_gewinn("Gg", r_eins[1], HERVOR), zeige_gewinn("gG", r_eins[1], HERVOR), run_time=0.8)
            self.warte_bis(0.82)
            self.play(
                auftritt(werte[2]), baum.markiere(aeste={"g": HERVOR, "gg": HERVOR}),
                gewinne["Gg"].animate.set_color(TEXT), gewinne["gG"].animate.set_color(TEXT), run_time=0.7,
            )
            self.play(zeige_gewinn("gg", r_kein[1], HERVOR), run_time=0.7)
        self.wait(0.3)
        self.play(FadeOut(VGroup(s1, werte), shift=0.25 * UP), baum.markiere(), gewinne["gg"].animate.set_color(TEXT),
                  run_time=0.5)

        # ---------- 2. Pfadwahrscheinlichkeiten ----------
        s2 = schritt(2, "Pfadwahrscheinlichkeiten")
        produkte = {
            "GG": formel(r"0{,}3\cdot 0{,}4=", "0{,}12", groesse=G),
            "Gg": formel(r"0{,}3\cdot 0{,}6=", "0{,}18", groesse=G),
            "gG": formel(r"0{,}7\cdot 0{,}4=", "0{,}28", groesse=G),
            "gg": formel(r"0{,}7\cdot 0{,}6=", "0{,}42", groesse=G),
        }
        raster = tabelle(
            (produkte["GG"], produkte["Gg"]), (produkte["gG"], produkte["gg"]), abstand=(0.7, 0.45),
        )
        self.tafel(s2, raster, abstand=0.7)
        with self.sprich(
            "Schritt 2: Entlang jedes Pfades multiplizieren wir die Wahrscheinlichkeiten. "
            "0,3 mal 0,4 gleich 0,12. Genauso für die anderen Pfade."
        ):
            self.play(auftritt(s2), run_time=0.5)
            self.warte_bis(0.35)
            self.play(Write(produkte["GG"]), baum.markiere(aeste={"G": HERVOR, "GG": HERVOR}), run_time=0.8)
            self.play(baum.zeige("ende", "GG", quelle=produkte["GG"][1]), run_time=0.6)
            self.warte_bis(0.75)
            for pfad in PFADE[1:]:
                erster = pfad[0]
                self.play(
                    Write(produkte[pfad]), baum.markiere(aeste={erster: HERVOR, pfad: HERVOR}, enden={}),
                    run_time=0.5,
                )
                self.play(baum.zeige("ende", pfad, quelle=produkte[pfad][1]), run_time=0.45)
        self.wait(0.3)
        self.play(FadeOut(VGroup(s2, raster), shift=0.25 * UP), baum.markiere(), run_time=0.5)

        # ---------- 3. Gleiche Werte zusammenfassen ----------
        s3 = schritt(3, "Gleiche Werte")
        summe = formel("P(X=1)=", "0{,}18", "+", "0{,}28", "=", "0{,}46", groesse=G)
        for i in (1, 3, 5):
            summe[i].set_color(HERVOR)
        tab = Verteilungstabelle([None, None, None], [None, None, None], groesse=44)
        block3 = self.tafel(s3, summe, tab, abstand=0.6)
        s4 = schritt(4, "Kontrolle").move_to(s3, aligned_edge=LEFT)
        kontrolle = formel("0{,}42", "+", "0{,}46", "+", "0{,}12", "=", "1", groesse=G).move_to(summe)
        with self.sprich(
            "Schritt 3: Der Gewinn 1 kommt auf zwei Pfaden vor. In der Tabelle steht jeder Wert aber nur einmal. "
            "Also addieren wir: 0,18 plus 0,28 gleich 0,46. Die anderen Werte übernehmen wir direkt."
        ):
            self.play(auftritt(s3), *tab.aufbau()[:2], run_time=0.7)
            self.warte_bis(0.1)
            self.play(
                baum.markiere(aeste={"Gg": HERVOR, "gG": HERVOR}, enden={"Gg": HERVOR, "gG": HERVOR}),
                gewinne["Gg"].animate.set_color(HERVOR), gewinne["gG"].animate.set_color(HERVOR), run_time=0.7,
            )
            self.warte_bis(0.42)
            self.play(
                TransformFromCopy(baum.enden["Gg"], summe[1]), TransformFromCopy(baum.enden["gG"], summe[3]),
                FadeIn(VGroup(summe[0], summe[2])), run_time=0.9,
            )
            self.play(FadeIn(VGroup(summe[4], summe[5]), shift=0.2 * LEFT), run_time=0.5)
            self.play(
                tab.setze(0, 1, "1", HERVOR, quelle=gewinne["Gg"]), tab.setze(1, 1, "0{,}46", HERVOR, quelle=summe[5]),
                run_time=0.8,
            )
            self.warte_bis(0.82)
            self.play(
                baum.markiere(), *[gewinne[p].animate.set_color(TEXT) for p in ("Gg", "gG")],
                tab.setze(0, 0, "-2", quelle=gewinne["gg"]), tab.setze(1, 0, "0{,}42", quelle=baum.enden["gg"]),
                tab.setze(0, 2, "8", quelle=gewinne["GG"]), tab.setze(1, 2, "0{,}12", quelle=baum.enden["GG"]),
                run_time=0.9,
            )
        self.wait(0.3)

        # ---------- 4. Kontrolle ----------
        with self.sprich("Schritt 4, die Kontrolle: Alle Wahrscheinlichkeiten zusammen ergeben 1. Passt!"):
            self.play(FadeOut(s3, shift=0.25 * UP), auftritt(s4), FadeOut(summe, shift=0.25 * UP),
                      tab.faerbe({(0, 1): TEXT, (1, 1): TEXT}), run_time=0.6)
            self.warte_bis(0.3)
            self.play(
                TransformFromCopy(tab.zelle(1, 0), kontrolle[0]), TransformFromCopy(tab.zelle(1, 1), kontrolle[2]),
                TransformFromCopy(tab.zelle(1, 2), kontrolle[4]), FadeIn(VGroup(kontrolle[1], kontrolle[3])),
                run_time=0.9,
            )
            self.play(FadeIn(VGroup(kontrolle[5], kontrolle[6]), shift=0.2 * LEFT), run_time=0.5)
            self.play(kontrolle[6].animate.set_color(HERVOR), run_time=0.3)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        schritte_k = kurzfassung(
            punkt("Werte zuordnen", "jedem Pfad seinen Wert, z. B. den Gewinn"),
            punkt("Pfadwahrscheinlichkeiten", "entlang des Pfades multiplizieren"),
            punkt("Gleiche Werte", "Wahrscheinlichkeiten der Pfade addieren"),
            punkt("Kontrolle", "Summe aller Wahrscheinlichkeiten ist 1"),
        )
        self.tafel(schritte_k)
        self.play(FadeOut(VGroup(s4, kontrolle, tab), shift=0.25 * UP), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Werte zuordnen, Pfadwahrscheinlichkeiten berechnen, gleiche Werte zusammenfassen "
            "und zum Schluss prüfen, ob die Summe 1 ist."
        ):
            for i, anteil in enumerate((0.0, 0.18, 0.45, 0.75)):
                self.warte_bis(anteil)
                self.play(auftritt(schritte_k[i]), run_time=0.5)
        self.wait(1.5)
