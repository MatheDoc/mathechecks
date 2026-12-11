"""Check 03 – Erwartungswert und Standardabweichung im Sachzusammenhang interpretieren.

Kernidee: E(X) ist der Durchschnitt auf lange Sicht, σ(X) misst die Streuung; ein einzelner Wert wird über seinen
Abstand zum Erwartungswert in Standardabweichungen eingeordnet. Fair heißt: Erwartungswert des Gewinns 0.
Beispiel: Musterbeispiel des Checks (Biathlon A: E = 1,5, σ = 0,5; B: E = 2,5, σ = 2; Würfelbude mit Einsatz 1 €
und E(Auszahlung) = 0,90 €), gleiche Zahlen. Die Einordnung in drei Stufen (bis σ, bis 2σ, darüber) folgt dem Training.
"""
from manim import BOLD, DOWN, LEFT, RIGHT, UP, Create, Dot, FadeIn, FadeOut, GrowFromCenter, Line, NumberLine, Rectangle, VGroup

from mcvideo import MCSzene, auftritt, aufzaehlung, betrag, formel, legende, reihe, text, welle
from mcvideo.theme import ACHSE, BLAU, HERVOR, ROSE, TEXT, TEXT_LEISE

G = 46


def titel(inhalt: str):
    return text(inhalt, groesse=40, gewicht=BOLD)


def notiz(inhalt: str):
    return text(inhalt, groesse=28, farbe=TEXT_LEISE)


class Strahl(VGroup):
    """Anzahl der Fehlschüsse 0 bis 5 mit Erwartungswert und Streubändern (E ± σ, E ± 2σ)."""

    def __init__(self, name: str, e: float, sigma: float, farbe: str) -> None:
        super().__init__()
        self.e, self.sigma, self.farbe = e, sigma, farbe
        self.linie = NumberLine(
            x_range=[0, 5, 1], length=6.4, color=ACHSE, stroke_width=3, include_numbers=True, font_size=32,
        )
        self.name = formel(name, groesse=44).next_to(self.linie, LEFT, buff=0.4)
        self.marke = Line(self.ort(e) + 0.28 * DOWN, self.ort(e) + 0.28 * UP, color=TEXT, stroke_width=5)
        e_tex = f"{e:g}".replace(".", "{,}")
        self.e_text = formel(f"E={e_tex}", groesse=30).next_to(self.marke, UP, buff=0.12)
        self.band1 = self.band(1, 0.42, 0.45)
        self.band2 = self.band(2, 0.24, 0.2)
        self.add(self.band2, self.band1, self.linie, self.name, self.marke, self.e_text)
        for band in (self.band1, self.band2):
            band.set_opacity(0)

    def ort(self, x: float):
        return self.linie.n2p(x)

    def band(self, k: int, hoehe: float, deckkraft: float) -> Rectangle:
        links, rechts = max(self.e - k * self.sigma, 0), min(self.e + k * self.sigma, 5)
        band = Rectangle(width=self.ort(rechts)[0] - self.ort(links)[0], height=hoehe, stroke_width=0)
        band.set_fill(self.farbe, opacity=deckkraft).move_to((self.ort(links) + self.ort(rechts)) / 2)
        band.deckkraft = deckkraft
        return band

    def zeige_band(self, band: Rectangle):
        ziel = band.copy().set_fill(opacity=band.deckkraft)
        band.set_fill(opacity=band.deckkraft).stretch(0.01, 0)
        return band.animate.become(ziel)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=4.4)
        a = Strahl("A", 1.5, 0.5, ROSE)
        b = Strahl("B", 2.5, 2, BLAU)
        kopf = text("Fehlschüsse bei 5 Schüssen", groesse=28, farbe=TEXT_LEISE)
        strahlen = VGroup(kopf, a, b).arrange(DOWN, buff=0.75)
        self.auf_buehne(strahlen)
        self.add(karte)

        self.einstieg(
            "Wie deutest du Erwartungswert", "und Standardabweichung?",
            bild=[FadeIn(kopf), Create(a.linie), Create(b.linie), FadeIn(VGroup(a.name, b.name)),
                  FadeIn(VGroup(a.marke, a.e_text, b.marke, b.e_text), shift=0.2 * DOWN)],
        )

        # ---------- Erwartungswert ----------
        t_e = titel("Erwartungswert")
        werte_e = reihe(formel("E(X_A)=1{,}5", groesse=G), formel("E(X_B)=2{,}5", groesse=G), abstand=0.9)
        n_e = notiz("Durchschnitt auf lange Sicht")
        block_e = self.tafel(t_e, werte_e, n_e, abstand=0.55)
        with self.sprich(
            "X ist die Anzahl der Fehlschüsse eines Biathleten bei 5 Schüssen. "
            "A hat den Erwartungswert 1,5, B 2,5. Auf lange Sicht verfehlt A also im Mittel seltener."
        ):
            self.play(auftritt(t_e), run_time=0.5)
            self.warte_bis(0.4)
            self.play(auftritt(werte_e), welle(a.marke.get_center(), TEXT), welle(b.marke.get_center(), TEXT),
                      run_time=0.8)
            self.warte_bis(0.7)
            self.play(auftritt(n_e), run_time=0.5)
        self.wait(0.3)

        # ---------- Standardabweichung ----------
        t_s = titel("Standardabweichung")
        sa, sb = formel(r"\sigma(X_A)=0{,}5", groesse=G, farbe=ROSE), formel(r"\sigma(X_B)=2", groesse=G, farbe=BLAU)
        werte_s = reihe(sa, sb, abstand=0.9)
        n_s = notiz("Maß für die Streuung")
        block_s = self.tafel(t_s, werte_s, n_s, abstand=0.55)
        with self.sprich(
            "Die Standardabweichung misst die Streuung: bei A 0,5, bei B 2. "
            "Die Fehlschüsse von A schwanken also weniger, A ist konstanter."
        ):
            self.play(FadeOut(block_e, shift=0.25 * UP), auftritt(t_s), run_time=0.5)
            self.warte_bis(0.3)
            self.play(auftritt(sa), a.zeige_band(a.band1), a.name.animate.set_color(ROSE), run_time=0.8)
            self.warte_bis(0.48)
            self.play(auftritt(sb), b.zeige_band(b.band1), b.name.animate.set_color(BLAU), run_time=0.8)
            self.warte_bis(0.75)
            self.play(auftritt(n_s), run_time=0.5)
        self.wait(0.3)

        # ---------- Wert einordnen ----------
        t_w = titel("Wert einordnen")
        stufen = legende(
            (text("Abstand bis σ", groesse=32), text("gewöhnlich", groesse=32)),
            (text("Abstand bis 2σ", groesse=32), text("erhöht", groesse=32)),
            (text("Abstand über 2σ", groesse=32), text("ungewöhnlich", groesse=32, farbe=HERVOR)),
            abstand=0.3,
        )
        links = min(zeile[0].get_left()[0] for zeile in stufen)
        for zeile in stufen:
            zeile[0].align_to([links, 0, 0], LEFT)
        n_w = notiz("Abstand zum Erwartungswert, gemessen in σ")
        block_w = self.tafel(t_w, n_w, stufen, abstand=0.5)
        with self.sprich(
            "Ist ein einzelner Wert ungewöhnlich? Entscheidend ist sein Abstand zum Erwartungswert, "
            "gemessen in Standardabweichungen."
        ):
            self.play(FadeOut(block_s, shift=0.25 * UP), auftritt(t_w), run_time=0.5)
            self.warte_bis(0.25)
            self.play(auftritt(n_w), run_time=0.5)
            self.warte_bis(0.55)
            self.play(auftritt(stufen[0]), run_time=0.5)
            self.warte_bis(0.68)
            self.play(auftritt(stufen[1]), a.zeige_band(a.band2), b.zeige_band(b.band2), run_time=0.7)
            self.warte_bis(0.82)
            self.play(auftritt(stufen[2]), run_time=0.5)
        self.wait(0.3)

        def treffer(strahl: Strahl, x: float, abstand_tex: str):
            punkt = Dot(strahl.ort(x), radius=0.12, color=HERVOR).set_z_index(2)
            oben = strahl.marke.get_top()[1] + 0.05
            spanne = Line([strahl.ort(strahl.e)[0], oben, 0], [strahl.ort(x)[0], oben, 0], color=HERVOR, stroke_width=4)
            beschriftung = formel(abstand_tex, groesse=28, farbe=HERVOR).next_to(spanne, UP, buff=0.1)
            return punkt, VGroup(spanne, beschriftung)

        pa, spanne_a = treffer(a, 3, "1{,}5")
        pb, spanne_b = treffer(b, 2, "0{,}5")
        fall_a = reihe(text("A: 3 Fehlschüsse", groesse=32), formel(r"|3-1{,}5|=1{,}5=3\sigma", groesse=G), abstand=0.4)
        urteil_a = text("ungewöhnlich", groesse=32, gewicht=BOLD, farbe=HERVOR)
        fall_b = reihe(text("B: 2 Fehlschüsse", groesse=32), formel(r"|2-2{,}5|=0{,}5<\sigma", groesse=G), abstand=0.4)
        urteil_b = text("gewöhnlich", groesse=32, gewicht=BOLD)
        t_w2 = t_w.copy()
        block_f = self.tafel(t_w2, VGroup(fall_a, urteil_a).arrange(DOWN, buff=0.2),
                             VGroup(fall_b, urteil_b).arrange(DOWN, buff=0.2), abstand=0.55)
        with self.sprich(
            "A verfehlt 3-mal: Abstand 1,5, das sind 3 Standardabweichungen, also ungewöhnlich. "
            "B verfehlt 2-mal: Abstand 0,5, weniger als eine Standardabweichung, also gewöhnlich."
        ):
            self.play(FadeOut(VGroup(n_w, stufen), shift=0.25 * UP), t_w.animate.move_to(t_w2), run_time=0.4)
            self.play(GrowFromCenter(pa), FadeOut(a.e_text), auftritt(fall_a[0]), run_time=0.6)
            self.warte_bis(0.15)
            self.play(Create(spanne_a[0]), FadeIn(spanne_a[1]), auftritt(fall_a[1]), run_time=0.7)
            self.warte_bis(0.4)
            self.play(auftritt(urteil_a), run_time=0.5)
            self.warte_bis(0.52)
            self.play(GrowFromCenter(pb), FadeOut(b.e_text), auftritt(fall_b[0]), run_time=0.6)
            self.warte_bis(0.65)
            self.play(Create(spanne_b[0]), FadeIn(spanne_b[1]), auftritt(fall_b[1]), run_time=0.7)
            self.warte_bis(0.88)
            self.play(auftritt(urteil_b), run_time=0.5)
        self.wait(0.5)

        # ---------- Fair? ----------
        bude = text("Würfelbude", groesse=34, gewicht=BOLD)
        angaben = legende(
            (text("Einsatz", groesse=34), betrag("1", groesse=G)),
            (text("Auszahlung im Mittel", groesse=34), betrag("0{,}90", groesse=G)),
            abstand=0.45,
        )
        bild_f = VGroup(bude, angaben).arrange(DOWN, buff=0.6)
        self.auf_buehne(bild_f)
        t_f = titel("Fair?")
        gewinn = reihe(text("Gewinn im Mittel", groesse=32), betrag("0{,}90-1=", "-0{,}10", groesse=G), abstand=0.35)
        gewinn[1][0][1].set_color(HERVOR)
        n_fair = notiz("fair heißt: Erwartungswert des Gewinns ist 0")
        urteil = text("nicht fair, begünstigt den Betreiber", groesse=32, gewicht=BOLD)
        hoch = reihe(text("300 Spiele:", groesse=32), betrag(r"300\cdot 0{,}10=", "30", groesse=G), abstand=0.35)
        hoch[1][0][1].set_color(HERVOR)
        n_hoch = notiz("Einnahmen des Betreibers")
        block_fair = self.tafel(t_f, gewinn, n_fair, urteil, VGroup(hoch, n_hoch).arrange(DOWN, buff=0.15), abstand=0.5)
        with self.sprich(
            "Zweites Beispiel: An einer Würfelbude kostet ein Spiel 1 Euro. Im Mittel werden 0,90 Euro ausgezahlt. "
            "Das gilt auf lange Sicht, nicht für jedes einzelne Spiel."
        ):
            self.play(
                FadeOut(VGroup(strahlen, pa, pb, spanne_a, spanne_b), shift=0.25 * UP),
                FadeOut(VGroup(t_w, fall_a, urteil_a, fall_b, urteil_b), shift=0.25 * UP), run_time=0.6,
            )
            self.play(auftritt(bude), auftritt(angaben[0]), run_time=0.6)
            self.warte_bis(0.35)
            self.play(auftritt(angaben[1]), run_time=0.6)
        self.wait(0.2)
        with self.sprich(
            "Fair wäre das Spiel, wenn der Gewinn im Mittel 0 wäre. Hier verlieren die Spielenden im Mittel 10 Cent "
            "pro Spiel. Das Spiel begünstigt also den Betreiber: Bei 300 Spielen nimmt er etwa 30 Euro ein."
        ):
            self.play(auftritt(t_f), auftritt(n_fair), run_time=0.6)
            self.warte_bis(0.28)
            self.play(auftritt(gewinn), run_time=0.6)
            self.warte_bis(0.5)
            self.play(auftritt(urteil), run_time=0.5)
            self.warte_bis(0.72)
            self.play(auftritt(hoch), auftritt(n_hoch), run_time=0.6)
        self.wait(0.5)

        # ---------- Kurzfassung ----------
        def punkt(was: str, wie: str) -> VGroup:
            return VGroup(
                text(was, groesse=32, gewicht=BOLD), text(wie, groesse=28, farbe=TEXT_LEISE),
            ).arrange(DOWN, buff=0.12, aligned_edge=LEFT)

        uebersicht = aufzaehlung(
            punkt("Erwartungswert", "langfristig erwarteter Durchschnittswert"),
            punkt("Standardabweichung", "Maß für die Streuung der Werte"),
            punkt("Wert einordnen", "Abstand zu E(X) in Standardabweichungen"),
            punkt("Faires Spiel", "Erwartungswert des Gewinns ist 0"),
            abstand=0.45,
        )
        self.tafel(uebersicht)
        self.play(FadeOut(block_fair, shift=0.25 * UP), run_time=0.5)
        with self.sprich(
            "Kurz gesagt: Der Erwartungswert ist der Durchschnitt auf lange Sicht, die Standardabweichung misst "
            "die Streuung. Einen Wert ordnest du über seinen Abstand zum Erwartungswert ein. "
            "Und fair ist ein Spiel, wenn der Gewinn im Mittel 0 ist."
        ):
            for i, anteil in enumerate((0.0, 0.25, 0.5, 0.75)):
                self.warte_bis(anteil)
                self.play(auftritt(uebersicht[i]), run_time=0.5)
        self.wait(1.5)
