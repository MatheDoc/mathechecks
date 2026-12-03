"""Check 04 – Kennzahlen mehrstufiger Produktionsprozesse.

Kernidee: Zu jeder gesuchten Kennzahl gehört eine Formel: Formel wählen, einsetzen, der Taschenrechner rechnet.
Stückgrößen sind Vektoren, Gesamtgrößen entstehen mit dem Mengenvektor.
Beispiel: Musterbeispiel des Checks; gezeigt werden variable Stückkosten, variable Kosten, Erlös, Deckungsbeitrag,
Gewinn, die Kosten einer Stufe (Rohstoffe) und der Preis für einen vorgegebenen Gewinn. Stückdeckungsbeiträge
stehen nur in der Kurzfassung, die Gesamtkosten nur in der Preisgleichung.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, FadeIn, FadeOut, VGroup, Write, rate_functions

from mcvideo import MCSzene, Matrix, auftritt, aufzaehlung, formel, legende, reihe, text, untereinander
from mcvideo.theme import BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE, TUERKIS

RE = [[13, 21], [4, 8], [8, 15]]
ZE = [[2, 3], [1, 2], [1, 2]]
M = [[100], [200]]
P = [[500, 800]]
KOSTEN = (
    (r"\vec k_R", ("R1", "R2", "R3"), (2, 8, 3)),
    (r"\vec k_Z", ("Z1", "Z2", "Z3"), (10, 15, 5)),
    (r"\vec k_E", ("E1", "E2"), (20, 25)),
)
G_BILD = 40
G = 50
STUFEN = (ROSE, BLAU, TUERKIS)  # Rohstoffe, Zwischenprodukte, Endprodukte


def kostenblock(name: str, gueter: tuple[str, ...], kosten: tuple[int, ...]) -> VGroup:
    """Ausschnitt der Kostentabelle: Güter mit ihren Kosten je ME, darüber der Name des Vektors."""
    spalten = VGroup(*[
        VGroup(text(gut, groesse=28, farbe=TEXT_LEISE), formel(str(wert), groesse=42)).arrange(DOWN, buff=0.18)
        for gut, wert in zip(gueter, kosten)
    ]).arrange(RIGHT, buff=0.35)
    return VGroup(formel(name, groesse=G_BILD).next_to(spalten, UP, buff=0.22), spalten)


def benannt(name: str, matrix: Matrix) -> VGroup:
    return reihe(formel(name + "=", groesse=G_BILD), matrix, abstand=0.15)


def titel(inhalt: str) -> "text":
    return text(inhalt, groesse=40, gewicht=BOLD)


def notiz(inhalt: str) -> "text":
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


def kennzahl(*teile: str, groesse: float = G) -> "formel":
    """Formel einer Kennzahl; der letzte Teil ist das Ergebnis des Taschenrechners (orange)."""
    zeile = formel(*teile, groesse=groesse)
    zeile[-1].set_color(HERVOR)
    return zeile


def puls(mob: VGroup, faktor: float = 1.12):
    return mob.animate(rate_func=rate_functions.there_and_back).scale(faktor)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=5.4)
        bloecke = VGroup(*[kostenblock(*angaben) for angaben in KOSTEN]).arrange(RIGHT, buff=0.7, aligned_edge=DOWN)
        re, ze = Matrix(RE, groesse=G_BILD, spalte=0.8, zeile=0.62), Matrix(ZE, groesse=G_BILD, spalte=0.8, zeile=0.62)
        m, p = Matrix(M, groesse=G_BILD, zeile=0.62), Matrix(P, groesse=G_BILD)
        matrizen = reihe(benannt("RE", re), benannt("ZE", ze), benannt(r"\vec m", m), abstand=0.5)
        fix = formel(r"K_f=10\,000", groesse=G_BILD)
        preise = reihe(benannt(r"\vec p", p), fix, abstand=0.8)
        bild = VGroup(bloecke, matrizen, preise).arrange(DOWN, buff=0.35)
        self.auf_buehne(bild)
        self.add(karte)

        def faerbe(farben: tuple[str, str, str]) -> list:
            """Kosten der drei Stufen in der Tabelle (Name und Werte) und die Namen der Matrizen, die sie umrechnen."""
            return [
                *[block[0].animate.set_color(farbe) for block, farbe in zip(bloecke, farben)],
                *[spalte[1].animate.set_color(farbe) for block, farbe in zip(bloecke, farben) for spalte in block[1]],
                matrizen[0][0].animate.set_color(farben[0]), matrizen[1][0].animate.set_color(farben[1]),
            ]

        self.einstieg(
            "Wie berechnest du Kosten,", "Erlös und Gewinn?",
            zusatz="(bei mehrstufiger Produktion)",
            bild=[FadeIn(bloecke), Write(matrizen), FadeIn(preise)],
        )

        # ---------- Gegeben ----------
        weg = reihe(
            text("Kennzahl", groesse=38), text("→", groesse=38, farbe=TEXT_LEISE),
            text("Formel", groesse=38, gewicht=BOLD), text("→", groesse=38, farbe=TEXT_LEISE),
            text("Taschenrechner", groesse=38), abstand=0.25,
        )
        self.tafel(weg)
        with self.sprich(
            "Gegeben sind die Kosten je ME auf jeder Stufe, Preise, Mengen und Fixkosten. "
            "Für jede gesuchte Kennzahl wählst du die passende Formel, den Rest rechnet der Taschenrechner."
        ):
            self.play(puls(bloecke, 1.06), run_time=0.8)
            self.warte_bis(0.22)
            self.play(puls(preise[0]), run_time=0.5)
            self.play(puls(matrizen[2]), run_time=0.5)
            self.play(puls(fix), run_time=0.5)
            self.warte_bis(0.5)
            self.play(auftritt(VGroup(*weg[:1])), run_time=0.5)
            self.warte_bis(0.68)
            self.play(auftritt(VGroup(*weg[1:3])), run_time=0.5)
            self.warte_bis(0.85)
            self.play(auftritt(VGroup(*weg[3:])), run_time=0.5)
        self.wait(0.4)

        # ---------- Variable Stückkosten ----------
        t_kv = titel("Variable Stückkosten")
        kv1 = formel(r"\vec k_v", "=", r"\vec k_R\cdot RE", "+", r"\vec k_Z\cdot ZE", "+", r"\vec k_E", groesse=G)
        kv2 = formel("=", r"(82\quad 151)", "+", r"(40\quad 70)", "+", r"(20\quad 25)", groesse=G)
        kv3 = formel("=", r"(142\quad 246)", groesse=G)
        for zeile, erster in ((kv1, 2), (kv2, 1)):
            for versatz, farbe in enumerate(STUFEN):
                zeile[erster + 2 * versatz].set_color(farbe)
        kv3[1].set_color(HERVOR)
        n_kv = notiz("Kosten jeder Stufe je ME Endprodukt")
        self.tafel(t_kv, untereinander(kv1, kv2, kv3, abstand=0.4), n_kv, abstand=0.6)
        with self.sprich(
            "Variable Stückkosten: k R mal RE plus k Z mal ZE plus k E. "
            "Die Matrizen rechnen die Kosten jeder Stufe auf 1 ME Endprodukt um. Ergebnis: 142 und 246 GE."
        ):
            self.play(FadeOut(weg, shift=0.25 * UP), auftritt(t_kv), run_time=0.5)
            self.warte_bis(0.1)
            self.play(*faerbe(STUFEN), Write(kv1), run_time=1.2)
            self.warte_bis(0.45)
            self.play(FadeIn(kv2, shift=0.2 * UP), auftritt(n_kv), run_time=0.7)
            self.warte_bis(0.82)
            self.play(auftritt(kv3), run_time=0.6)
        self.wait(0.5)

        # ---------- Gesamtgrößen ----------
        merke = reihe(formel(r"\vec k_v", "=", r"(142\quad 246)", groesse=44), abstand=0.2)
        merke[0][2].set_color(HERVOR)
        self.oben_auf_tafel(merke)
        t_ges = titel("Gesamtgrößen")
        k_v = kennzahl("K_v", "=", r"\vec k_v\cdot\vec m", "=", r"63\,400")
        erloes = kennzahl("E", "=", r"\vec p\cdot\vec m", "=", r"210\,000")
        db = kennzahl("DB", "=", "E-K_v", "=", r"146\,600")
        gewinn = kennzahl("G", "=", "DB-K_f", "=", r"136\,600")
        self.tafel(t_ges, untereinander(k_v, erloes, db, gewinn, abstand=0.4), unter=merke, abstand=0.6)
        with self.sprich(
            "Gesamtgrößen entstehen mit dem Mengenvektor m. Variable Kosten: k v mal m, also 63.400. "
            "Erlös: p mal m, also 210.000."
        ):
            self.play(
                FadeOut(VGroup(t_kv, kv1, kv2, n_kv), shift=0.25 * UP), FadeOut(kv3, target_position=merke, scale=0.8),
                FadeIn(merke), *faerbe((TEXT, TEXT, TEXT)), run_time=0.6,
            )
            self.play(auftritt(t_ges), puls(matrizen[2], 1.2), run_time=0.7)
            self.warte_bis(0.33)
            self.play(Write(VGroup(*k_v[:3])), run_time=0.8)
            self.warte_bis(0.52)
            self.play(FadeIn(k_v[3:], shift=0.2 * LEFT), run_time=0.5)
            self.warte_bis(0.68)
            self.play(Write(VGroup(*erloes[:3])), puls(preise[0]), run_time=0.8)
            self.warte_bis(0.86)
            self.play(FadeIn(erloes[3:], shift=0.2 * LEFT), run_time=0.5)
        self.wait(0.3)
        with self.sprich(
            "Deckungsbeitrag: Erlös minus variable Kosten. Für den Gewinn gehen noch die Fixkosten ab: 136.600."
        ):
            self.play(Write(VGroup(*db[:3])), run_time=0.8)
            self.warte_bis(0.3)
            self.play(FadeIn(db[3:], shift=0.2 * LEFT), run_time=0.5)
            self.warte_bis(0.45)
            self.play(Write(VGroup(*gewinn[:3])), puls(fix), run_time=0.8)
            self.warte_bis(0.8)
            self.play(FadeIn(gewinn[3:], shift=0.2 * LEFT), run_time=0.5)
        self.wait(0.5)

        # ---------- Kosten einer Stufe ----------
        t_stufe = titel("Kosten einer Stufe")
        rohstoffe = kennzahl(r"\vec k_R\cdot RE", r"\cdot\vec m", "=", r"38\,400", groesse=46)
        rohstoffe[0].set_color(ROSE)
        stufen = legende(
            (text("Rohstoffe", groesse=30), rohstoffe),
            (text("Zwischenprodukte", groesse=30, farbe=TEXT_LEISE),
             formel(r"\vec k_Z\cdot ZE\cdot\vec m=18\,000", groesse=46, farbe=TEXT_LEISE)),
            (text("Endprodukte", groesse=30, farbe=TEXT_LEISE),
             formel(r"\vec k_E\cdot\vec m=7\,000", groesse=46, farbe=TEXT_LEISE)),
            abstand=0.45,
        )
        self.tafel(t_stufe, stufen, abstand=0.7)
        with self.sprich(
            "Gefragt sind nur die Kosten der Rohstoffe? Dann nimmst du nur ihren Teil: k R mal RE mal m, also 38.400."
        ):
            self.play(
                FadeOut(VGroup(merke, t_ges, k_v, erloes, db, gewinn), shift=0.25 * UP), auftritt(t_stufe),
                *faerbe((ROSE, TEXT, TEXT)), run_time=0.6,
            )
            self.play(auftritt(stufen[0][0]), run_time=0.4)
            self.warte_bis(0.45)
            self.play(Write(VGroup(*rohstoffe[:2])), run_time=0.9)
            self.warte_bis(0.82)
            self.play(FadeIn(rohstoffe[2:], shift=0.2 * LEFT), run_time=0.5)
            self.play(FadeIn(VGroup(stufen[1], stufen[2])), run_time=0.5)
        self.wait(0.5)

        # ---------- Preis für einen Gewinn ----------
        t_preis = titel("Preis für einen Gewinn")
        vorgabe = formel(r"G=150\,000", groesse=44)
        ansatz = formel("E-K", "=", "G", groesse=G)
        einsetzen = formel(r"100\cdot", "p_1", r"+160\,000-73\,400", "=", r"150\,000", groesse=G)
        loesung = formel("p_1", "=", "634", groesse=G, farbe=HERVOR)
        einsetzen[1].set_color(HERVOR)
        n_preis = notiz("K = variable Kosten + Fixkosten = 73 400")
        self.tafel(t_preis, vorgabe, VGroup(ansatz, einsetzen, loesung).arrange(DOWN, buff=0.4), n_preis, abstand=0.55)
        with self.sprich(
            "Und rückwärts: Soll der Gewinn 150.000 betragen, wird der Preis von E1 zur Unbekannten. "
            "Die Gleichung liefert p eins gleich 634."
        ):
            self.play(
                FadeOut(VGroup(t_stufe, stufen), shift=0.25 * UP), auftritt(t_preis), *faerbe((TEXT, TEXT, TEXT)),
                run_time=0.6,
            )
            self.warte_bis(0.12)
            self.play(auftritt(vorgabe), run_time=0.5)
            self.warte_bis(0.38)
            self.play(p.setze(0, 0, "p_1", HERVOR), auftritt(ansatz), run_time=0.7)
            self.warte_bis(0.62)
            self.play(Write(einsetzen), FadeIn(n_preis), run_time=1.0)
            self.warte_bis(0.85)
            self.play(auftritt(loesung), run_time=0.6)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def kopf(inhalt: str) -> "text":
            return text(inhalt, groesse=32, gewicht=BOLD)

        stueck = aufzaehlung(
            formel(r"\vec k_v=\vec k_R\cdot RE+\vec k_Z\cdot ZE+\vec k_E", groesse=42),
            formel(r"\vec{db}=\vec p-\vec k_v", groesse=42),
            abstand=0.35,
        )
        gesamt = aufzaehlung(
            formel(r"K_v=\vec k_v\cdot\vec m\qquad E=\vec p\cdot\vec m", groesse=42),
            formel(r"DB=\vec{db}\cdot\vec m=E-K_v", groesse=42),
            formel(r"G=DB-K_f", groesse=42),
            abstand=0.35,
        )
        k_stueck, k_gesamt = kopf("Stückgrößen: Vektoren"), kopf("Gesamtgrößen: mit Mengenvektor")
        uebersicht = VGroup(k_stueck, stueck, k_gesamt, gesamt).arrange(DOWN, buff=0.4, aligned_edge=LEFT)
        VGroup(k_gesamt, gesamt).shift(0.2 * DOWN)
        self.tafel(uebersicht)
        self.play(
            FadeOut(VGroup(t_preis, vorgabe, ansatz, einsetzen, loesung, n_preis), shift=0.25 * UP),
            p.setze(0, 0, 500), run_time=0.5,
        )
        with self.sprich(
            "Kurz gesagt: Formel zur gesuchten Kennzahl wählen, einsetzen, rechnen lassen. "
            "Stückgrößen sind Vektoren, Gesamtgrößen brauchen den Mengenvektor m."
        ):
            self.play(auftritt(k_stueck), auftritt(stueck), run_time=0.6)
            self.warte_bis(0.25)
            self.play(auftritt(k_gesamt), auftritt(gesamt), run_time=0.6)
            self.warte_bis(0.55)
            self.play(puls(k_stueck), run_time=0.6)
            self.warte_bis(0.75)
            self.play(puls(k_gesamt), puls(matrizen[2], 1.2), run_time=0.6)
        self.wait(1.2)
