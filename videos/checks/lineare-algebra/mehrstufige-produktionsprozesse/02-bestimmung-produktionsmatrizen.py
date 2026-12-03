"""Check 02 – Dritte Produktionsmatrix berechnen.

Kernidee: Immer von RZ·ZE = RE ausgehen. Fehlt RE, wird multipliziert; fehlt eine Stufenmatrix, wird mit der
Inversen der anderen multipliziert, auf der Seite, auf der sie steht (links: RZ⁻¹·…, rechts: …·ZE⁻¹).
Beispiel: Musterbeispiel des Checks (RZ und RE gegeben, ZE gesucht), dazu die Fälle „RE gesucht“ (ein Eintrag
Zeile mal Spalte) und „RZ gesucht“ (nur als Formel, weil ZE hier 3×2 ist). Kontextnamen K, L, S kurz am Ende.
"""
from manim import BOLD, UP, FadeIn, FadeOut, Transform, TransformFromCopy, VGroup, Write, rate_functions

from mcvideo import (
    MCSzene,
    Matrix,
    auftritt,
    aufzaehlung,
    formel,
    legende,
    reihe,
    text,
    untereinander,
    zeile_mal_spalte,
)
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE, TEXT_SCHWACH

RZ = [[5, 2, 1], [0, 4, 0], [1, 0, 6]]
ZE = [[2, 3], [1, 2], [1, 2]]
RE = [[13, 21], [4, 8], [8, 15]]
G_NAME = 46


def gleichung(*teile: str, gesucht: str | None = None, groesse: float = 52) -> "formel":
    """Formel, in der die gesuchte Matrix orange, die Inverse blau und die Umformung am Rand grau ist."""
    zeile = formel(*teile, groesse=groesse)
    for teil, tex in zip(zeile, teile):
        if "^{-1}" in tex:
            teil.set_color(BLAU)
        elif tex == gesucht:
            teil.set_color(HERVOR)
        elif tex.startswith(r"\qquad"):
            teil.set_color(TEXT_LEISE)
    return zeile


def titel(inhalt: str) -> "text":
    return text(inhalt, groesse=40, gewicht=BOLD)


def notiz(inhalt: str, **farben: str) -> "text":
    return text(inhalt, groesse=28, farbe=TEXT_LEISE, farben=farben or None)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.9)
        rz, ze, re = Matrix(RZ, spalte=0.8, zeile=0.75), Matrix(ZE, spalte=0.8, zeile=0.75), Matrix(RE, zeile=0.75)
        zeile = reihe(rz, formel(r"\cdot", groesse=60), ze, formel("=", groesse=50), re, abstand=0.3)
        namen = {
            name: formel(name, groesse=G_NAME).next_to(matrix, UP, buff=0.25)
            for name, matrix in (("RZ", rz), ("ZE", ze), ("RE", re))
        }
        self.auf_buehne(VGroup(zeile, *namen.values()))
        self.add(karte)

        def nenne(**neu: str) -> list[Transform]:
            """Die Matrizen bekommen andere Namen: alter Name → neuer Name."""
            return [
                Transform(namen[alt], formel(name, groesse=G_NAME).scale_to_fit_height(namen[alt].height).move_to(namen[alt]))
                for alt, name in neu.items()
            ]

        self.einstieg(
            "Wie berechnest du die dritte", "Produktionsmatrix?",
            bild=[FadeIn(VGroup(*namen.values())), Write(zeile)],
        )

        # ---------- Zusammenhang ----------
        bedeutung = legende(
            (formel("RZ", groesse=44), text("Rohstoffe je ME Zwischenprodukt", groesse=30)),
            (formel("ZE", groesse=44), text("Zwischenprodukte je ME Endprodukt", groesse=30)),
            (formel("RE", groesse=44), text("Rohstoffe je ME Endprodukt", groesse=30)),
        )
        kern = formel("RZ", r"\cdot", "ZE", "=", "RE", groesse=66)
        self.tafel(bedeutung, kern, abstand=0.9)
        with self.sprich(
            "RZ sagt, wie viel Rohstoff in 1 ME Zwischenprodukt steckt, ZE, wie viel Zwischenprodukt in 1 ME "
            "Endprodukt. Zusammen ergibt das RE: RZ mal ZE gleich RE."
        ):
            for nr, (name, matrix, beginn) in enumerate((("RZ", rz, 0.0), ("ZE", ze, 0.32), ("RE", re, 0.62))):
                self.warte_bis(beginn)
                self.play(
                    auftritt(bedeutung[nr]),
                    VGroup(namen[name], matrix).animate(rate_func=rate_functions.there_and_back).scale(1.08),
                    run_time=0.7,
                )
            self.warte_bis(0.8)
            self.play(Write(kern), run_time=0.9)
        self.wait(0.4)

        # ---------- RE gesucht ----------
        rechnung = zeile_mal_spalte(rz, 0, ze, 0, groesse=50)
        rechnung.ergebnis.set_color(HERVOR)
        fall_re = VGroup(titel("RE gesucht"), gleichung("RE", "=", "RZ", r"\cdot", "ZE", gesucht="RE"))
        fall_re.arrange(buff=0.5)
        self.tafel(rechnung, fall_re, abstand=0.9)
        andere = [teil for teil in rechnung if all(teil is not z for _, z in rechnung.quellen)][:-1]
        with self.sprich(
            "Zum Beispiel R1 in E1: 5 mal 2 plus 2 mal 1 plus 1 mal 1, also 13. Zeile mal Spalte. "
            "Fehlt RE, multiplizierst du also einfach."
        ):
            self.play(FadeOut(VGroup(bedeutung, kern), shift=0.25 * UP), run_time=0.4)
            self.play(
                rz.zeile(0).animate.set_color(ROSE), ze.spalte(0).animate.set_color(BLAU),
                re.alle().animate.set_color(TEXT_SCHWACH), namen["RE"].animate.set_color(HERVOR), run_time=0.5,
            )
            self.play(*[TransformFromCopy(q, z) for q, z in rechnung.quellen], FadeIn(VGroup(*andere)), run_time=1.0)
            self.warte_bis(0.5)
            self.play(FadeIn(rechnung.ergebnis), re.eintraege[0][0].animate.set_color(HERVOR), run_time=0.6)
            self.warte_bis(0.72)
            self.play(auftritt(fall_re), run_time=0.5)
            self.play(
                re.alle().animate.set_color(HERVOR), rz.alle().animate.set_color(TEXT),
                ze.alle().animate.set_color(TEXT), run_time=0.6,
            )
        self.wait(0.5)

        # ---------- ZE gesucht ----------
        z1 = gleichung("RZ", r"\cdot", "ZE", "=", "RE", r"\qquad\mid", r"RZ^{-1}\cdot", gesucht="ZE")
        z2 = gleichung("ZE", "=", "RZ^{-1}", r"\cdot", "RE", gesucht="ZE")
        titel_ze = titel("ZE gesucht")
        seite_ze = notiz("RZ steht links von ZE: von links multiplizieren", links=BLAU)
        rechner = notiz("Inverse und Produkt mit dem Taschenrechner")
        self.tafel(titel_ze, untereinander(z1, z2), seite_ze, rechner, abstand=0.6)
        with self.sprich(
            "Fehlt ZE, lösen wir die Gleichung auf. RZ steht links von ZE, also multiplizieren wir von links mit der "
            "Inversen: ZE gleich RZ hoch minus 1 mal RE. Das rechnet der Taschenrechner."
        ):
            self.play(
                FadeOut(VGroup(rechnung, fall_re), shift=0.25 * UP),
                re.alle().animate.set_color(TEXT), namen["RE"].animate.set_color(TEXT),
                ze.alle().animate.set_opacity(0), namen["ZE"].animate.set_color(HERVOR),
                run_time=0.5,
            )
            self.play(auftritt(titel_ze), auftritt(VGroup(*z1[:5])), run_time=0.6)
            self.warte_bis(0.25)
            self.play(auftritt(seite_ze), namen["RZ"].animate.set_color(BLAU), run_time=0.5)
            self.warte_bis(0.42)
            self.play(FadeIn(z1[5:]), run_time=0.5)
            self.warte_bis(0.62)
            self.play(auftritt(z2), run_time=0.7)
            self.warte_bis(0.88)
            self.play(ze.alle().animate.set_color(HERVOR).set_opacity(1), auftritt(rechner), run_time=0.7)
        self.wait(0.5)

        # ---------- RZ gesucht ----------
        y1 = gleichung("RZ", r"\cdot", "ZE", "=", "RE", r"\qquad\mid", r"\cdot ZE^{-1}", gesucht="RZ")
        y2 = gleichung("RZ", "=", "RE", r"\cdot", "ZE^{-1}", gesucht="RZ")
        titel_rz = titel("RZ gesucht")
        seite_rz = notiz("ZE steht rechts von RZ: von rechts multiplizieren", rechts=BLAU)
        bedingung = notiz("Voraussetzung: ZE ist quadratisch und invertierbar")
        self.tafel(titel_rz, untereinander(y1, y2), seite_rz, bedingung, abstand=0.6)
        with self.sprich(
            "Fehlt RZ, steht ZE rechts daneben. Dann kommt die Inverse von rechts: RZ gleich RE mal ZE hoch minus 1."
        ):
            # Nur die Formel: Die Zahlen des Beispiels treten zurück, weil ZE hier nicht quadratisch ist.
            self.play(
                FadeOut(VGroup(titel_ze, z1, z2, seite_ze, rechner), shift=0.25 * UP),
                *[matrix.alle().animate.set_color(TEXT_SCHWACH) for matrix in (rz, ze, re)],
                namen["RZ"].animate.set_color(HERVOR), namen["ZE"].animate.set_color(BLAU),
                run_time=0.5,
            )
            self.play(auftritt(titel_rz), auftritt(VGroup(*y1[:5])), run_time=0.6)
            self.warte_bis(0.3)
            self.play(auftritt(seite_rz), FadeIn(y1[5:]), run_time=0.5)
            self.warte_bis(0.6)
            self.play(auftritt(y2), run_time=0.7)
            self.play(FadeIn(bedingung), run_time=0.4)
        self.wait(0.5)

        # ---------- Andere Namen ----------
        kontext = formel("K", "L", r"\cdot", "L", "S", "=", "KS", groesse=66)
        mitte = notiz("Die Buchstaben in der Mitte sind gleich.")
        self.tafel(kontext, mitte, abstand=0.7)
        with self.sprich(
            "Heißen die Güter anders, etwa K, L und S, gilt dasselbe: KL mal LS gleich KS. "
            "Die Buchstaben in der Mitte sind gleich."
        ):
            self.play(
                FadeOut(VGroup(titel_rz, y1, y2, seite_rz, bedingung), shift=0.25 * UP),
                *[matrix.alle().animate.set_color(TEXT) for matrix in (rz, ze, re)],
                namen["RZ"].animate.set_color(TEXT), namen["ZE"].animate.set_color(TEXT),
                run_time=0.5,
            )
            self.warte_bis(0.15)
            self.play(*nenne(RZ="KL", ZE="LS", RE="KS"), run_time=0.8)
            self.warte_bis(0.5)
            self.play(Write(kontext), run_time=0.9)
            self.warte_bis(0.78)
            self.play(kontext[1].animate.set_color(HERVOR), kontext[3].animate.set_color(HERVOR), auftritt(mitte), run_time=0.6)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def stichwort(inhalt: str) -> "text":
            return text(inhalt, groesse=32, gewicht=BOLD)

        ausgang = formel("RZ", r"\cdot", "ZE", "=", "RE", groesse=60)
        liste = aufzaehlung(
            (stichwort("RE gesucht"), gleichung("RE", "=", "RZ", r"\cdot", "ZE", groesse=46)),
            (stichwort("ZE gesucht"), gleichung("ZE", "=", "RZ^{-1}", r"\cdot", "RE", groesse=46)),
            (stichwort("RZ gesucht"), gleichung("RZ", "=", "RE", r"\cdot", "ZE^{-1}", groesse=46)),
            abstand=0.6,
        )
        self.tafel(ausgang, liste, abstand=0.9)
        self.play(FadeOut(VGroup(kontext, mitte), shift=0.25 * UP), *nenne(RZ="RZ", ZE="ZE", RE="RE"), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Geh immer von RZ mal ZE gleich RE aus. Fehlt eine Stufenmatrix, multiplizierst du mit der "
            "Inversen der anderen, und zwar auf der Seite, auf der sie steht."
        ):
            self.play(auftritt(ausgang), run_time=0.6)
            self.warte_bis(0.3)
            self.play(auftritt(liste[0]), run_time=0.5)
            self.warte_bis(0.45)
            self.play(auftritt(liste[1]), run_time=0.5)
            self.warte_bis(0.7)
            self.play(auftritt(liste[2]), run_time=0.5)
        self.wait(1.0)
