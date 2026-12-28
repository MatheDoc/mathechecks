"""Wiederkehrende Bildelemente der MatheChecks-Videos."""
import math
import re
from collections.abc import Iterable, Mapping

import numpy as np
from manim import (
    BOLD,
    DOWN,
    LEFT,
    NORMAL,
    ORIGIN,
    PI,
    RIGHT,
    SEMIBOLD,
    UP,
    Animation,
    AnimationGroup,
    ArcBetweenPoints,
    Circle,
    Create,
    DashedLine,
    DecimalNumber,
    Dot,
    FadeIn,
    FadeOut,
    GrowFromCenter,
    GrowFromEdge,
    LaggedStart,
    Line,
    MathTex,
    Mobject,
    Rectangle,
    ReplacementTransform,
    TransformFromCopy,
    RoundedRectangle,
    SVGMobject,
    Square,
    Text,
    Transform,
    Triangle,
    UpdateFromAlphaFunc,
    VGroup,
    VMobject,
    angle_of_vector,
    interpolate,
    rate_functions,
)

from . import theme as t


def text(
    inhalt: str,
    groesse: float = t.S_TEXT,
    farbe: str = t.TEXT,
    gewicht: str = NORMAL,
    farben: dict[str, str] | None = None,
) -> Text:
    """Text in der Hausschrift. farben färbt einzelne Wörter, z. B. {"Tangente": HERVOR}."""
    return Text(inhalt, font=t.SCHRIFT, font_size=groesse, color=farbe, weight=gewicht, line_spacing=1.0, t2c=farben)


def formel(*tex: str, groesse: float = t.S_FORMEL, farbe: str = t.TEXT) -> MathTex:
    return MathTex(*tex, font_size=groesse, color=farbe)


def betrag(*tex: str, groesse: float = t.S_FORMEL, farbe: str = t.TEXT) -> VGroup:
    """Geldbetrag: Formel, die mit einer Ziffer endet, und dahinter das Eurozeichen in der Hausschrift.

    LaTeX setzt hier kein Eurozeichen. Ergebnis ist die Gruppe (Formel, Eurozeichen).
    """
    zahl = formel(*tex, groesse=groesse, farbe=farbe)
    ziffer = zahl[-1][-1]
    zeichen = text("€", groesse=groesse, farbe=farbe).scale_to_fit_height(ziffer.height)
    zeichen.next_to(zahl, RIGHT, buff=0.4 * ziffer.height).align_to(ziffer, DOWN)
    return VGroup(zahl, zeichen)


def einpassen(mob: Mobject, breite: float | None = None, hoehe: float | None = None) -> Mobject:
    """Verkleinert ein Objekt, bis es in die angegebene Breite und Höhe passt."""
    if breite is not None and mob.width > breite:
        mob.scale_to_fit_width(breite)
    if hoehe is not None and mob.height > hoehe:
        mob.scale_to_fit_height(hoehe)
    return mob


def logo(hoehe: float = 0.7, farbe: str = t.TEXT) -> SVGMobject:
    bild = SVGMobject(str(t.REPO / "assets" / "img" / "logo-dark-mode.svg"), height=hoehe)
    bild.set_fill(farbe, opacity=1).set_stroke(width=0)
    return bild


def nummer(nr: int, durchmesser: float = 0.62) -> VGroup:
    kreis = Circle(radius=durchmesser / 2, color=t.MARKE, fill_opacity=1, stroke_width=0)
    ziffer = text(str(nr), groesse=t.S_SCHRITT * 0.8, gewicht=BOLD)
    ziffer.move_to(kreis)
    return VGroup(kreis, ziffer)


def schritt(nr: int, titel: str) -> VGroup:
    """Überschrift eines Rechenschritts: Nummer in Markenfarbe und Titel."""
    zeile = VGroup(nummer(nr), text(titel, groesse=t.S_SCHRITT, gewicht=SEMIBOLD))
    zeile.arrange(RIGHT, buff=0.28)
    return einpassen(zeile, t.TAFEL_BREITE)


def frage(*zeilen: str, zusatz: str | None = None) -> VGroup:
    """Einstiegsfrage in großer weißer Schrift, eine Zeile je Argument; zusatz steht kleiner darunter."""
    block = VGroup(*[text(zeile, groesse=t.S_GROSS, gewicht=BOLD) for zeile in zeilen])
    if zusatz:
        block.add(text(zusatz, groesse=36, farbe=t.TEXT_LEISE, gewicht=SEMIBOLD))
    block.arrange(DOWN, buff=0.3)
    return einpassen(block, t.TAFEL_BREITE)


def _grundlinie(teil: Mobject) -> float:
    """Höhe der Schriftgrundlinie eines Teils. Unterlängen zählen nicht mit: bei Text g, p, y …,
    bei Formeln Indizes (H_0) und das Dezimalkomma (0{,}2)."""
    if isinstance(teil, MathTex):
        # LaTeX setzt ein vorangestelltes x auf dieselbe Grundlinie; dessen Unterkante ist die Grundlinie.
        probe = MathTex(r"\mathrm{x}", teil.get_tex_string())
        massstab = teil.height / probe[1].height
        return teil.get_bottom()[1] + (probe[0].get_bottom()[1] - probe[1].get_bottom()[1]) * massstab
    if not isinstance(teil, Text):
        return teil.get_bottom()[1]
    ohne_unterlaenge = Text(
        re.sub(r"[gjpqy,;()]", "o", teil.text), font=teil.font, font_size=teil.font_size, weight=teil.weight,
    )
    return teil.get_top()[1] - (ohne_unterlaenge.get_top()[1] - ohne_unterlaenge.get_bottom()[1])


def reihe(*teile: Mobject, abstand: float = 0.25, grundlinie: bool = False) -> VGroup:
    """Setzt Formeln und Wörter nebeneinander in eine Zeile.

    grundlinie: Teile sitzen auf einer gemeinsamen Schriftgrundlinie statt mittig; nötig, wenn eine kleine
    Formel (etwa a') in einem Satz steht. Nur für einzeilige Texte.
    """
    zeile = VGroup(*teile).arrange(RIGHT, buff=abstand)
    if grundlinie:
        erste = _grundlinie(teile[0])
        for teil in teile[1:]:
            teil.shift((erste - _grundlinie(teil)) * UP)
    return zeile


def untereinander(*zeilen: MathTex, abstand: float = 0.45, an: str = "=") -> VGroup:
    """Formelzeilen untereinander, ausgerichtet am Gleichheitszeichen.

    Jede Zeile ist eine formel(...) aus mehreren Teilen; ausgerichtet wird am ersten Teil mit dem TeX an
    (etwa "=" oder r"\\leq").
    """
    block = VGroup(*zeilen).arrange(DOWN, buff=abstand)
    x = None
    for zeile in zeilen:
        marke = next(teil for teil in zeile if teil.get_tex_string() == an)
        if x is None:
            x = marke.get_x()
        zeile.shift((x - marke.get_x()) * RIGHT)
    return block


def bruch(zaehler: Mobject, nenner: Mobject) -> VGroup:
    """Bruch aus zwei Formeln, die sich einzeln färben lassen (etwa Zähler ROSE, Nenner BLAU)."""
    strich = Line(LEFT, RIGHT, color=t.TEXT, stroke_width=3).set_width(max(zaehler.width, nenner.width) + 0.2)
    return VGroup(zaehler, strich, nenner).arrange(DOWN, buff=0.14)


def tangente(
    achsen: Mobject, x0: float, y0: float, steigung: float,
    laenge: float = 2.2, farbe: str = t.HERVOR, breite: float = 5,
) -> Line:
    """Tangentenstück fester Bildlänge durch den Punkt (x0 | y0) mit der Steigung im Koordinatensystem achsen."""
    ort = achsen.c2p(x0, y0)
    richtung = achsen.c2p(x0 + 1, y0 + steigung) - ort
    richtung = richtung / np.linalg.norm(richtung)
    return Line(ort - laenge / 2 * richtung, ort + laenge / 2 * richtung, color=farbe, stroke_width=breite)


def graph_im_bild(achsen: Mobject, f: object, farbe: str = t.GRAPH, breite: float = 6) -> VMobject:
    """Graph von f, beschnitten auf den Bereich des Koordinatensystems (etwa eine Parabel, die oben hinausläuft).

    Gezeichnet wird zwischen der ersten und der letzten Stelle, an der der Funktionswert im Bild liegt.
    """
    x0, x1 = achsen.x_range[0], achsen.x_range[1]
    y0, y1 = achsen.y_range[0], achsen.y_range[1]
    stellen = [x for x in np.linspace(x0, x1, 4001) if y0 <= f(x) <= y1]
    return achsen.plot(f, x_range=[stellen[0], stellen[-1]], color=farbe, stroke_width=breite)


def abweichungen(achsen: Mobject, punkte: Iterable[tuple[float, float]], f: object, farbe: str = t.HERVOR) -> VGroup:
    """Abweichungen der Punkte vom Graphen von f (Regression): Gruppe aus (senkrechte Strecken, ihre Quadrate).

    Die Quadrate liegen rechts der Strecken; ihre Fläche steht für die quadrierte Abweichung.
    """
    strecken, quadrate = VGroup(), VGroup()
    for x, y in punkte:
        strecke = Line(achsen.c2p(x, f(x)), achsen.c2p(x, y), color=farbe, stroke_width=5)
        quadrat = Square(strecke.height, color=farbe, fill_opacity=0.25, stroke_width=2)
        strecken.add(strecke)
        quadrate.add(quadrat.next_to(strecke, RIGHT, buff=0))
    return VGroup(strecken, quadrate)


def zeilennamen(block: VGroup, *namen: str | None, groesse: float = 38) -> VGroup:
    """Namen (TeX, etwa r"\\mathrm{I}") linksbündig vor den Zeilen eines Blocks aus untereinander(); None lässt eine Zeile aus.

    Ergebnis ist je Zeile die Gruppe (Name, Zeile) oder (Zeile,).
    """
    breite = max(formel(name, groesse=groesse).width for name in namen if name)
    links = block.get_left()[0] - 0.4 - breite
    zeilen = VGroup()
    for name, zeile in zip(namen, block):
        if name is None:
            zeilen.add(VGroup(zeile))
            continue
        zeichen = formel(name, groesse=groesse, farbe=t.TEXT_LEISE)
        zeilen.add(VGroup(zeichen.move_to([links, zeile.get_y(), 0], aligned_edge=LEFT), zeile))
    return zeilen


def legende(*paare: tuple[Mobject, Mobject], abstand: float = 0.4) -> VGroup:
    """Zweispaltige Erklärung: links das Zeichen, rechts seine Bedeutung, beide Spalten bündig."""
    spalte = max(zeichen.width for zeichen, _ in paare)
    zeilen = VGroup()
    for zeichen, bedeutung in paare:
        zeichen.move_to(ORIGIN)
        bedeutung.next_to(spalte / 2 * RIGHT, RIGHT, buff=0.3)
        zeile = VGroup(zeichen, bedeutung)
        if len(zeilen) > 0:
            zeile.shift((zeilen[-1].get_bottom()[1] - abstand - zeile.get_top()[1]) * UP)
        zeilen.add(zeile)
    return zeilen


def kurzfassung(*zeilen: Mobject) -> VGroup:
    """Nummerierte Zusammenfassung der Schritte am Ende."""
    reihen = VGroup(*[reihe(nummer(i), zeile, abstand=0.35) for i, zeile in enumerate(zeilen, start=1)])
    reihen.arrange(DOWN, buff=0.45, aligned_edge=LEFT)
    return einpassen(reihen, t.TAFEL_BREITE)


def aufzaehlung(*zeilen: Mobject | tuple[Mobject, Mobject], abstand: float = 0.4) -> VGroup:
    """Übersicht ohne Reihenfolge: wie kurzfassung, aber mit Punkten in der Stimmungsfarbe statt Nummern.

    Eine Zeile kann ein Paar (Stichwort, Inhalt) sein; die Inhalte stehen dann bündig untereinander.
    """
    paare = [zeile if isinstance(zeile, tuple) else (zeile, None) for zeile in zeilen]
    spalte = max((stichwort.width for stichwort, inhalt in paare if inhalt is not None), default=0)
    reihen = VGroup()
    for stichwort, inhalt in paare:
        punkt = Circle(radius=0.11, color=t.MARKE, fill_opacity=1, stroke_width=0)
        stichwort.next_to(punkt, RIGHT, buff=0.28)
        zeile = VGroup(punkt, stichwort)
        if inhalt is not None:
            zeile.add(inhalt.next_to(punkt, RIGHT, buff=0.28 + spalte + 0.3))
        reihen.add(zeile)
    reihen.arrange(DOWN, buff=abstand, aligned_edge=LEFT)
    return einpassen(reihen, t.TAFEL_BREITE)


def tabelle(*zeilen: tuple[Mobject, ...], abstand: tuple[float, float] = (0.9, 0.45)) -> VGroup:
    """Zellen in Zeilen und Spalten, jede Spalte mittig ausgerichtet; Ergebnis ist die Gruppe der Zeilen.

    abstand: (zwischen den Spalten, zwischen den Zeilen).
    """
    spalten = len(zeilen[0])
    zellen = VGroup(*[zelle for zeile in zeilen for zelle in zeile])
    zellen.arrange_in_grid(rows=len(zeilen), cols=spalten, buff=abstand)
    return VGroup(*[VGroup(*zellen[i * spalten:(i + 1) * spalten]) for i in range(len(zeilen))])


def schein(linie: VMobject) -> VGroup:
    """Weicher Lichtschein um eine Linie; vor der Linie einblenden."""
    breite = linie.get_stroke_width()
    return VGroup(*[
        linie.copy().set_stroke(width=breite * faktor, opacity=deckkraft)
        for faktor, deckkraft in ((5, 0.05), (2.8, 0.09))
    ])


def lichtpunkt(pfad: VMobject) -> Animation:
    """Lichtpunkt in der Stimmungsfarbe, der einen Pfad entlangläuft und am Ende verblasst."""
    kurven = pfad.get_num_curves()
    hof = Circle(radius=0.3, color=t.MARKE, fill_opacity=0.3, stroke_width=0)
    kern = Dot(radius=0.1, color=t.MARKE)

    def folge(punkt: Mobject, anteil: float) -> None:
        stelle = min(anteil * kurven, kurven - 1e-6)
        punkt.move_to(pfad.get_nth_curve_function(int(stelle))(stelle % 1))
        sichtbar = min(1.0, (1 - anteil) / 0.15)
        hof.set_fill(opacity=0.3 * sichtbar)
        kern.set_fill(opacity=sichtbar)

    return UpdateFromAlphaFunc(VGroup(hof, kern), folge, remover=True)


def zeichnen(linie: VMobject) -> list[Animation]:
    """Zeichnet eine Linie mit Lichtschein; ein Lichtpunkt läuft an der Spitze mit."""
    return [*[Create(glanz) for glanz in schein(linie)], Create(linie), lichtpunkt(linie.copy())]


def lichthof(radius: float, farbe: str, staerke: float = 1.0) -> VGroup:
    """Nach außen auslaufender Farbfleck, etwa hinter dem Logo."""
    stufen = 24
    return VGroup(*[
        Circle(radius=radius * i / stufen, color=farbe, fill_opacity=0.011 * staerke, stroke_width=0)
        for i in range(1, stufen + 1)
    ])


def auftritt(mob: Mobject) -> Animation:
    """Einblenden mit leichtem Anheben; Standard für Text und Überschriften."""
    return FadeIn(mob, shift=0.25 * UP, scale=0.94, rate_func=rate_functions.ease_out_cubic)


def welle(ort: object, farbe: str) -> Animation:
    """Ring, der sich von einem Punkt ausbreitet und verblasst: „hier passiert es“."""
    ring = Circle(radius=0.14, color=farbe, stroke_width=5).move_to(ort)
    return FadeOut(ring, scale=4.5, rate_func=rate_functions.ease_out_cubic)


class _Leiste(VGroup):
    """Reihe nummerierter Felder mit Beschriftung; einzelne Felder lassen sich hervorheben."""

    def __init__(self, werte: range, titel: str, rund: bool, breite: float) -> None:
        super().__init__()
        self.werte = list(werte)
        raster = breite / len(self.werte)
        if rund:
            form = Circle(radius=0.43 * raster, fill_color=t.FELD, fill_opacity=1, stroke_width=0)
        else:
            form = RoundedRectangle(
                width=0.86 * raster, height=0.6, corner_radius=0.07,
                fill_color=t.FELD, fill_opacity=1, stroke_width=0,
            )
        self.felder = VGroup(*[form.copy().move_to([i * raster, 0, 0]) for i in range(len(self.werte))])
        self.zahlen = VGroup(*[
            text(str(wert), groesse=17, farbe=t.TEXT_LEISE).next_to(feld, DOWN, buff=0.14)
            for wert, feld in zip(self.werte, self.felder)
        ])
        self.titel = text(titel, groesse=22, farbe=t.TEXT_LEISE).next_to(self.felder, UP, buff=0.22)
        self.add(self.titel, self.felder, self.zahlen)

    def aufbau(self) -> list[Animation]:
        """Die Leiste entsteht von links nach rechts, ein Lichtpunkt läuft mit."""
        spur = Line(self.felder[0].get_center(), self.felder[-1].get_center())
        paare = [VGroup(feld, zahl) for feld, zahl in zip(self.felder, self.zahlen)]
        return [
            FadeIn(self.titel),
            LaggedStart(*[FadeIn(paar, scale=0.6) for paar in paare], lag_ratio=0.06),
            lichtpunkt(spur),
        ]

    def _hervorheben(self, aktiv: set[int], betont: set[int], farbe: str) -> Animation:
        """Färbt die Felder der Werte in aktiv; die Zahlen der Werte in betont bekommen ebenfalls die Farbe."""
        innen, aussen = [], []
        for wert, feld, zahl in zip(self.werte, self.felder, self.zahlen):
            if wert in aktiv:
                innen += [feld.animate.set_fill(farbe), zahl.animate.set_color(farbe if wert in betont else t.TEXT)]
            else:
                aussen += [feld.animate.set_fill(t.FELD_LEISE), zahl.animate.set_color(t.TEXT_SCHWACH)]
        return AnimationGroup(*aussen, LaggedStart(*innen, lag_ratio=0.05))

    def neutral(self) -> Animation:
        """Nimmt die Hervorhebung zurück."""
        return AnimationGroup(
            *[feld.animate.set_fill(t.FELD) for feld in self.felder],
            *[zahl.animate.set_color(t.TEXT_LEISE) for zahl in self.zahlen],
        )


class Zahlenstrahl(_Leiste):
    """Die möglichen Anzahlen 0 bis n als Leiste aus Feldern."""

    def __init__(self, n: int, titel: str = "Anzahl", breite: float = t.BUEHNE_BREITE) -> None:
        super().__init__(range(n + 1), titel, rund=False, breite=breite)

    def bereich(self, *grenzen: tuple[int, int], farbe: str = t.HERVOR) -> Animation:
        """Hebt einen oder mehrere Bereiche (von, bis) hervor, die Grenzen auch in der Beschriftung."""
        aktiv = {k for von, bis in grenzen for k in range(von, bis + 1)}
        return self._hervorheben(aktiv, {k for paar in grenzen for k in paar}, farbe)

    def ort(self, wert: float) -> np.ndarray:
        """Punkt an der Oberkante der Leiste zum Wert, auch zwischen zwei Anzahlen (etwa 2,6)."""
        return interpolate(self.felder[0].get_top(), self.felder[-1].get_top(), wert / (len(self.felder) - 1))


class Versuche(_Leiste):
    """Die Versuche 1 bis n als Reihe aus Kreisen: Hier geht es um bestimmte Versuche, nicht um eine Anzahl."""

    def __init__(self, n: int, titel: str = "Versuch", breite: float = t.BUEHNE_BREITE) -> None:
        super().__init__(range(1, n + 1), titel, rund=True, breite=breite)

    def markiere(self, *nummern: int, farbe: str = t.TUERKIS) -> Animation:
        """Hebt einzelne Versuche hervor."""
        return self._hervorheben(set(nummern), set(nummern), farbe)


class Histogramm(VGroup):
    """Histogramm der Binomialverteilung B(n; p) für die Anzahlen 0 bis bis.

    Rechts oben steht der Wert von p, rechts neben der Grundlinie „… n“, wenn nicht alle Anzahlen zu sehen sind.
    Beschriftet sind die Anzahlen in zahlen; beim Färben eines Bereichs kommen seine Grenzen dazu.
    y_max legt die Höhe fest, damit beim Wechsel von p (zu) die Balken vergleichbar bleiben.
    p_tex: Anzeige von p, falls sie vom Wert abweicht (etwa "p_0=\\,?").
    kumuliert: Balkenhöhe P(X ≤ k) statt P(X = k).
    y_werte: Hilfslinien mit Beschriftung links (etwa (0.1, 0.2, 0.3)), damit sich Balkenhöhen ablesen lassen;
    ablesen(k) zieht dann eine gestrichelte Linie vom Balken zur Beschriftung.
    """

    def __init__(
        self,
        n: int,
        p: float,
        bis: int,
        y_max: float,
        zahlen: tuple[int, ...] = (0, 5, 10, 15, 20),
        breite: float = t.BUEHNE_BREITE,
        hoehe: float = 3.2,
        p_tex: str | None = None,
        kumuliert: bool = False,
        y_werte: tuple[float, ...] = (),
    ) -> None:
        super().__init__()
        self.n, self.p, self.y_max, self.hoehe = n, p, y_max, hoehe
        self.kumuliert = kumuliert
        self.werte = list(range(bis + 1))
        self._zahlen = set(zahlen)
        if y_werte:
            breite -= 0.9  # Platz für die Beschriftung der Hilfslinien
        raster = breite / (len(self.werte) + (1.2 if bis < n else 0))
        self.grundlinie = Line([-0.5 * raster, 0, 0], [(bis + 0.5) * raster, 0, 0], color=t.ACHSE, stroke_width=3)
        self.hilfslinien = VGroup()
        for y in y_werte:
            hoehe_y = y / y_max * hoehe
            linie = Line([-0.5 * raster, hoehe_y, 0], [(bis + 0.5) * raster, hoehe_y, 0],
                         color=t.FELD, stroke_width=1.5)
            zahl = text(f"{y:g}".replace(".", ","), groesse=20, farbe=t.TEXT_LEISE).next_to(linie, LEFT, buff=0.12)
            self.hilfslinien.add(VGroup(linie, zahl))
        self.add(self.hilfslinien)
        self._laenge = self.grundlinie.get_length()
        self.balken = VGroup(*[
            Rectangle(
                width=0.82 * raster, height=self._hoehe(k, p), fill_color=t.FELD, fill_opacity=1, stroke_width=0,
            ).move_to([k * raster, 0, 0], aligned_edge=DOWN)
            for k in self.werte
        ])
        groesse = 20 if raster > 0.3 else 16
        self.zahlen = VGroup(*[
            text(str(k), groesse=groesse, farbe=t.TEXT_LEISE).next_to(self.grundlinie, DOWN, buff=0.14).set_x(k * raster)
            for k in self.werte
        ])
        for k, zahl in zip(self.werte, self.zahlen):
            if k not in self._zahlen:
                zahl.set_opacity(0)
        self.add(self.grundlinie, self.balken, self.zahlen)
        if bis < n:
            self.ende = text(f"… {n}", groesse=groesse, farbe=t.TEXT_LEISE)
            self.ende.next_to(self.grundlinie, RIGHT, buff=0.12).align_to(self.zahlen[0], DOWN)
            self.add(self.ende)
        self.p_text = self._p_text(p_tex or f"p={_zahl(p)}")
        self.add(self.p_text)

    def _massstab(self) -> float:
        """Aktuelle Größe im Verhältnis zur Größe beim Anlegen (auf_buehne verkleinert das Histogramm)."""
        return self.grundlinie.get_length() / self._laenge

    def wahrscheinlichkeit(self, k: int, p: float | None = None) -> float:
        """Höhe des Balkens k als Wahrscheinlichkeit: P(X = k), bei kumuliert P(X ≤ k)."""
        p = self.p if p is None else p
        werte = range(k + 1) if self.kumuliert else (k,)
        return sum(math.comb(self.n, i) * p**i * (1 - p) ** (self.n - i) for i in werte)

    def _hoehe(self, k: int, p: float) -> float:
        hoehe = self.wahrscheinlichkeit(k, p) / self.y_max * self.hoehe
        return max(hoehe * self._massstab(), 0.002)

    def _p_text(self, tex: str) -> MathTex:
        massstab = self._massstab()
        return formel(tex, groesse=40 * massstab).move_to(
            [self.grundlinie.get_right()[0], self.grundlinie.get_y() + self.hoehe * massstab, 0],
            aligned_edge=UP + RIGHT,
        )

    def aufbau(self) -> list[Animation]:
        """Die Balken wachsen von links nach rechts aus der Grundlinie, ein Lichtpunkt läuft mit."""
        sichtbar = [zahl for k, zahl in zip(self.werte, self.zahlen) if k in self._zahlen]
        return [
            Create(self.grundlinie),
            *([FadeIn(self.hilfslinien)] if len(self.hilfslinien) else []),
            LaggedStart(*[GrowFromEdge(balken, DOWN) for balken in self.balken], lag_ratio=0.04),
            FadeIn(VGroup(*sichtbar, *([self.ende] if hasattr(self, "ende") else []), self.p_text)),
            lichtpunkt(self.grundlinie.copy()),
        ]

    def faerbe(self, *bereiche: tuple[int, int, str]) -> Animation:
        """Färbt Bereiche (von, bis, Farbe) samt ihren Grenzen in der Beschriftung; übrige Balken treten zurück.

        Ohne Angaben kehrt das Histogramm in den Grundzustand zurück.
        """
        farben: dict[int, str] = {}
        grenzen: dict[int, str] = {}
        for von, bis, farbe in bereiche:
            for k in range(von, bis + 1):
                farben[k] = farbe
            grenzen[von] = grenzen[bis] = farbe
        schritte = []
        for k, balken, zahl in zip(self.werte, self.balken, self.zahlen):
            if not bereiche:
                fuellung = t.FELD
            else:
                fuellung = farben.get(k, t.FELD_LEISE)
            schritte.append(balken.animate.set_fill(fuellung))
            if k in grenzen:
                schritte.append(zahl.animate.set_color(grenzen[k]).set_opacity(1))
            elif k in self._zahlen and not any(abs(k - g) <= 1 for g in grenzen):
                schritte.append(zahl.animate.set_color(t.TEXT_LEISE).set_opacity(1))
            else:
                schritte.append(zahl.animate.set_opacity(0))
        return AnimationGroup(*schritte)

    def zu(self, p: float, p_tex: str | None = None) -> Animation:
        """Wechselt zur Verteilung mit einem anderen p; die Färbung bleibt."""
        self.p = p
        neu = self._p_text(p_tex or f"p={_zahl(p)}")
        alt, self.p_text = self.p_text, neu
        self.remove(alt).add(neu)
        return AnimationGroup(
            *[
                balken.animate.stretch_to_fit_height(self._hoehe(k, p), about_edge=DOWN)
                for k, balken in zip(self.werte, self.balken)
            ],
            FadeOut(alt),
            FadeIn(neu),
        )

    def ort(self, k: int) -> np.ndarray:
        """Oberkante des Balkens zur Anzahl k."""
        return self.balken[k].get_top()

    def ablesen(self, k: int, farbe: str = t.HERVOR) -> DashedLine:
        """Gestrichelte Linie von der Oberkante des Balkens k waagerecht zur Beschriftung der Hilfslinien."""
        oben = self.balken[k].get_top()
        links = np.array([self.grundlinie.get_left()[0], oben[1], 0])
        return DashedLine(oben, links, color=farbe, stroke_width=3, dash_length=0.08)


class Zeitstrahl(VGroup):
    """Zeitstrahl mit zwei Zeitpunkten: links der frühere, rechts der spätere.

    Sechs Plätze nehmen Angaben auf. Über dem Strahl steht die Zeit ("frueher", "dauer", "spaeter"),
    darunter stehen Beträge und Zins ("anfang", "zins", "ende"). Die äußeren Angaben schließen bündig
    mit den Enden des Strahls ab, die mittleren stehen mittig. Eine Angabe unter dem Strahl darf
    mehrzeilig sein, etwa der Name einer Größe und darunter ihr Wert.
    """

    # Name: (Anteil der Strahllänge, über dem Strahl[, Bezugspunkt der Angabe]). Der Bezugspunkt (0 links,
    # 0,5 Mitte, 1 rechts) liegt an der Stelle; ohne Angabe ist er gleich dem Anteil (außen bündig, innen mittig).
    _PLAETZE: dict[str, tuple] = {
        "frueher": (0.0, True), "dauer": (0.5, True), "spaeter": (1.0, True),
        "anfang": (0.0, False), "zins": (0.5, False), "ende": (1.0, False),
    }

    def __init__(self, breite: float = t.BUEHNE_BREITE, abstand: float = 0.32, **angaben: Mobject) -> None:
        super().__init__()
        self._abstand = abstand
        radius = 0.11
        self.strahl = Line([-breite / 2 + radius, 0, 0], [breite / 2, 0, 0], color=t.ACHSE, stroke_width=4)
        self.strahl.add_tip(tip_length=0.26, tip_width=0.26)
        self.beginn = Dot(self.strahl.get_start(), radius=radius, color=t.ACHSE)
        self.angaben: dict[str, Mobject] = {}
        self.add(self.strahl, self.beginn)
        for platz, angabe in angaben.items():
            self._setze(platz, angabe)

    def _setze(self, platz: str, angabe: Mobject) -> None:
        """Stellt eine Angabe an ihren Platz: oben auf gemeinsamer Grundlinie, unten mit gemeinsamer Oberkante."""
        anteil, oben, *bezug = self._PLAETZE[platz]
        links, rechts, y = self.beginn.get_left()[0], self.strahl.get_end()[0], self.beginn.get_y()
        if oben:
            angabe.shift((y + self._abstand - _grundlinie(angabe)) * UP)
        else:
            angabe.shift((y - self._abstand - angabe.get_top()[1]) * UP)
        stelle = interpolate(angabe.get_left()[0], angabe.get_right()[0], bezug[0] if bezug else anteil)
        angabe.shift((interpolate(links, rechts, anteil) - stelle) * RIGHT)
        self.angaben[platz] = angabe
        self.add(angabe)

    def _entferne(self, platz: str) -> list[Animation]:
        alt = self.angaben.pop(platz, None)
        if alt is None:
            return []
        self.remove(alt)
        return [FadeOut(alt)]

    def aufbau(self) -> list[Animation]:
        """Der Strahl entsteht von links nach rechts, ein Lichtpunkt läuft mit; die Angaben folgen."""
        spur = Line(self.beginn.get_center(), self.strahl.get_end())
        return [
            FadeIn(self.beginn, scale=0.6),
            Create(self.strahl),
            lichtpunkt(spur),
            LaggedStart(*[FadeIn(angabe) for angabe in self.angaben.values()], lag_ratio=0.15),
        ]

    def zeige(self, **angaben: Mobject | None) -> Animation:
        """Ersetzt die Angaben der genannten Plätze (None leert den Platz); die übrigen bleiben stehen."""
        schritte = []
        for platz, angabe in angaben.items():
            schritte += self._entferne(platz)
            if angabe is not None:
                self._setze(platz, angabe)
                schritte.append(FadeIn(angabe))
        return AnimationGroup(*schritte)

    def uebernimm(self, platz: str, angabe: Mobject, quelle: Mobject) -> Animation:
        """Ein Ergebnis wandert aus der Rechnung (quelle) an seinen Platz und ersetzt die bisherige Angabe."""
        schritte = self._entferne(platz)
        self._setze(platz, angabe)
        return AnimationGroup(*schritte, FadeIn(angabe, target_position=quelle))

    def betone(self, *plaetze: str) -> Animation:
        """Die Angaben der genannten Plätze pulsieren kurz."""
        return AnimationGroup(*[
            self.angaben[platz].animate(rate_func=rate_functions.there_and_back).scale(1.3) for platz in plaetze
        ])


class Phasenstrahl(Zeitstrahl):
    """Zeitstrahl mit zwei Zinsphasen (Zinssatzwechsel): ein Teilstrich am Übergang trennt die Phasen.

    Plätze über dem Strahl: "phase1", "phase2" (mittig über ihrer Phase, etwa Dauer und Zinssatz).
    Plätze darunter: "anfang" (bündig links), "mitte" (mittig am Übergang, der Zwischenwert), "ende" (bündig rechts).
    teilung: Lage des Übergangs als Anteil der Strahllänge. Der Strahl ist schematisch, nicht maßstäblich,
    damit die drei Beträge darunter nebeneinander Platz haben.
    """

    def __init__(self, teilung: float = 0.45, breite: float = t.BUEHNE_BREITE, abstand: float = 0.32,
                 **angaben: Mobject) -> None:
        self._PLAETZE = {
            "phase1": (teilung / 2, True, 0.5), "phase2": ((1 + teilung) / 2, True, 0.5),
            "anfang": (0.0, False), "mitte": (teilung, False, 0.5), "ende": (1.0, False),
        }
        self.teilung = teilung
        super().__init__(breite=breite, abstand=abstand, **angaben)
        self.trenner = Line(0.16 * UP, 0.16 * DOWN, color=t.ACHSE, stroke_width=4).move_to(self._ort(teilung))
        self.band: Mobject | None = None
        self.add(self.trenner)

    def _ort(self, anteil: float) -> np.ndarray:
        links, rechts = self.beginn.get_center()[0], self.strahl.get_end()[0]
        return np.array([interpolate(links, rechts, anteil), self.beginn.get_y(), 0])

    def aufbau(self) -> list[Animation]:
        return [*super().aufbau(), FadeIn(self.trenner)]

    def phase(self, nr: int | None) -> Animation:
        """Legt eine Fläche in der Stimmungsfarbe unter die Phase nr (1 oder 2), in der gerade gerechnet wird.

        None nimmt sie wieder weg.
        """
        schritte = []
        if self.band is not None:
            self.remove(self.band)
            schritte.append(FadeOut(self.band))
            self.band = None
        if nr is not None:
            von, bis = (0.0, self.teilung) if nr == 1 else (self.teilung, 1.0)
            start, ende = self._ort(von), self._ort(bis)
            self.band = RoundedRectangle(
                width=ende[0] - start[0], height=0.36, corner_radius=0.18,
                fill_color=t.MARKE, fill_opacity=0.3, stroke_width=0,
            ).move_to((start + ende) / 2)
            self.add_to_back(self.band)  # unter Strahl und Angaben, aber über der Karte
            schritte.append(FadeIn(self.band))
        return AnimationGroup(*schritte)


class Zahlungsplan(VGroup):
    """Angebote mit Einmalzahlungen zu verschiedenen Zeitpunkten (Kapitalvergleich).

    Eine Zeile je Angebot: links der Name, dann ein Strahl über die Jahre mit den Zahlungen an ihren Jahren,
    rechts eine Spalte für den Barwert. Oben stehen die Jahre („heute“, 1, 2, …) und der Spaltenkopf „Barwert“.
    angebote: Name → Liste von (Betrag als TeX, Jahr), etwa {"B": [(r"20\\,000", 0), (r"35\\,000", 4)]}.
    """

    def __init__(
        self,
        angebote: Mapping[str, list[tuple[str, int]]],
        jahre: int,
        jahr_breite: float = 1.05,
        zeilen_abstand: float = 1.05,
        barwert_breite: float = 2.6,
        groesse: float = 30,
        renten: Mapping[str, tuple[str, int, int]] | None = None,
    ) -> None:
        """renten: Name → (Rate als TeX, erstes Jahr, letztes Jahr). Eine Rente steht als Punkt an jedem
        Zahlungsjahr mit einer gemeinsamen Beschriftung „je … €“; sie ist die Zahlung nr 0 ihrer Zeile."""
        super().__init__()
        self._groesse = groesse
        self._x0 = 0.9                                # Strahlbeginn rechts der Namen
        self._jahr = jahr_breite
        self._spalte = self._x0 + jahre * jahr_breite + 0.6 + barwert_breite / 2  # Mitte der Barwert-Spalte
        self.namen: dict[str, Mobject] = {}
        self.strahlen: dict[str, VGroup] = {}
        self.zahlungen: dict[str, list[VGroup]] = {}
        self.barwerte: dict[str, Mobject] = {}

        kopf_y = 0.0
        self.kopf = VGroup(
            *[
                text("heute" if j == 0 else str(j), groesse=24, farbe=t.TEXT_LEISE).move_to([self._x(j), kopf_y, 0])
                for j in range(jahre + 1)
            ],
            text("Barwert", groesse=24, farbe=t.TEXT_LEISE).move_to([self._spalte, kopf_y, 0]),
        )
        heute = self.kopf[0]
        if heute.width > 0.9 * jahr_breite:  # enge Jahresspalten: „heute“ endet am Strich, statt die 1 zu berühren
            heute.shift((self._x(0) + 0.12 - heute.get_right()[0]) * RIGHT)
        self._kopf_hoehe = self.kopf[-1].height
        self.add(self.kopf)

        for i, (name, zahlungen) in enumerate(angebote.items()):
            y = kopf_y - 0.75 - i * zeilen_abstand
            self.namen[name] = text(name, groesse=36, gewicht=BOLD).move_to([0.25, y, 0])
            linie = Line([self._x(0), y, 0], [self._x(jahre) + 0.3, y, 0], color=t.ACHSE, stroke_width=3)
            striche = VGroup(*[
                Line([self._x(j), y + 0.08, 0], [self._x(j), y - 0.08, 0], color=t.ACHSE, stroke_width=3)
                for j in range(jahre + 1)
            ])
            self.strahlen[name] = VGroup(linie, striche)
            self.zahlungen[name] = []
            if renten and name in renten:
                rate, erstes, letztes = renten[name]
                punkte = VGroup(*[
                    Dot([self._x(j), y, 0], radius=0.08, color=t.TEXT) for j in range(erstes, letztes + 1)
                ])
                je = reihe(text("je", groesse=groesse * 0.75), betrag(rate, groesse=groesse), abstand=0.15,
                           grundlinie=True)
                je.next_to(punkte, UP, buff=0.12)
                self.zahlungen[name].append(VGroup(punkte, je))
            for betrag_tex, jahr in zahlungen:
                punkt = Dot([self._x(jahr), y, 0], radius=0.08, color=t.TEXT)
                wert = betrag(betrag_tex, groesse=groesse).next_to(punkt, UP, buff=0.12)
                if jahr == 0:
                    wert.align_to(punkt, LEFT).shift(0.12 * LEFT)
                self.zahlungen[name].append(VGroup(punkt, wert))
            self.add(self.namen[name], self.strahlen[name], *self.zahlungen[name])

    def _x(self, jahr: float) -> float:
        return self._x0 + jahr * self._jahr

    def aufbau(self, *namen: str, kopf: bool = True) -> list[Animation]:
        """Die genannten Zeilen (ohne Angabe: alle) erscheinen, mit kopf auch die Jahre und der Spaltenkopf."""
        namen = namen or tuple(self.namen)
        return [
            *([FadeIn(self.kopf)] if kopf else []),
            *[
                AnimationGroup(
                    FadeIn(self.namen[name]), Create(self.strahlen[name]),
                    LaggedStart(*[FadeIn(z, shift=0.15 * DOWN) for z in self.zahlungen[name]], lag_ratio=0.3),
                )
                for name in namen
            ],
        ]

    def bogen(self, name: str, nr: int, farbe: str = t.HERVOR) -> VMobject:
        """Pfeil von der Zahlung nr eines Angebots unter dem Strahl zurück auf heute: abzinsen."""
        # Lagen aus den Objekten selbst lesen: Der Plan wird nach dem Bau noch eingepasst und verschoben.
        punkt = self.zahlungen[name][nr][0].get_center()
        heute = self.strahlen[name][1][0].get_center()  # Teilstrich bei Jahr 0
        abstand = 1.5 * self.zahlungen[name][nr][0].height * DOWN
        pfeil = ArcBetweenPoints(punkt + abstand, heute + abstand, angle=-0.8, color=farbe, stroke_width=4)
        pfeil.add_tip(tip_length=0.18, tip_width=0.18)
        return pfeil

    def faerbe(self, name: str, nr: int, farbe: str = t.HERVOR) -> Animation:
        """Färbt eine Zahlung (Punkt und Betrag)."""
        return self.zahlungen[name][nr].animate.set_color(farbe)

    def barwert(self, name: str, angabe: Mobject, quelle: Mobject | None = None) -> Animation:
        """Setzt den Barwert eines Angebots in die rechte Spalte; mit quelle wandert er aus der Rechnung dorthin."""
        massstab = self.kopf[-1].height / self._kopf_hoehe  # wie stark der Plan seit dem Bau verkleinert wurde
        angabe.scale(massstab).move_to([0, self.namen[name].get_y(), 0])
        angabe.shift((self.kopf[-1].get_right()[0] - angabe.get_right()[0]) * RIGHT)  # rechtsbündig unter dem Kopf
        alt = self.barwerte.pop(name, None)
        self.barwerte[name] = angabe
        self.add(angabe)
        schritte = [FadeIn(angabe, target_position=quelle) if quelle is not None else FadeIn(angabe)]
        if alt is not None:
            self.remove(alt)
            schritte.append(FadeOut(alt))
        return AnimationGroup(*schritte)

    def betone(self, name: str) -> Animation:
        """Name und Barwert eines Angebots pulsieren kurz."""
        teile = [self.namen[name], *([self.barwerte[name]] if name in self.barwerte else [])]
        return AnimationGroup(*[
            teil.animate(rate_func=rate_functions.there_and_back).scale(1.25) for teil in teile
        ])


class Rentenstrahl(VGroup):
    """Schematischer Zeitstrahl einer Rente: Jahre 0, 1, 2, …, n−1, n, Raten als Punkte mit „r“ darüber.

    Nachschüssig liegen die Raten am Ende der Jahre (1, 2, …, n), vorschüssig am Anfang (0, 1, …, n−1);
    zahlweise lässt sie um ein Jahr wandern. Unter dem Strahl nehmen zwei Plätze Angaben auf:
    "barwert" links unter dem Jahr 0, "endwert" rechts unter dem Jahr n (Name und Wert, mehrzeilig erlaubt).
    """

    JAHRE = ("0", "1", "2", "n-1", "n")

    def __init__(
        self,
        vorschuessig: bool = False,
        rate: str = "r",
        breite: float = t.BUEHNE_BREITE,
        groesse: float = 44,
    ) -> None:
        super().__init__()
        self._groesse = groesse
        # Rand links und rechts, damit Beschriftungen wie „−5 000“ an den äußeren Raten nicht überstehen
        links, rechts = -breite / 2 + 0.6, breite / 2 - 0.6
        schritt = (rechts - links) / (len(self.JAHRE) - 1)
        xs = [links + schritt * i for i in range(len(self.JAHRE))]
        self._schritt = schritt
        luecke = (xs[2] + xs[3]) / 2
        teil1 = Line([xs[0], 0, 0], [luecke - 0.38 * schritt, 0, 0], color=t.ACHSE, stroke_width=4)
        teil2 = Line([luecke + 0.38 * schritt, 0, 0], [breite / 2, 0, 0], color=t.ACHSE, stroke_width=4)
        teil2.add_tip(tip_length=0.24, tip_width=0.24)
        punkte = formel(r"\cdots", groesse=groesse, farbe=t.ACHSE).move_to([luecke, 0, 0])
        self.linie = VGroup(teil1, punkte, teil2)
        self.striche = VGroup(*[
            Line([x, 0.1, 0], [x, -0.1, 0], color=t.ACHSE, stroke_width=4) for x in xs
        ])
        self.jahre = VGroup(*[
            formel(jahr, groesse=groesse * 0.8, farbe=t.TEXT_LEISE).next_to([x, -0.1, 0], DOWN, buff=0.14)
            for jahr, x in zip(self.JAHRE, xs)
        ])
        # gemeinsame Oberkante der Jahreszahlen
        oben = max(j.get_top()[1] for j in self.jahre)
        for j in self.jahre:
            j.shift((oben - j.get_top()[1]) * UP)
        self._hoehe_bezug = self.striche[0].height
        self.vorschuessig = vorschuessig
        self._tex, self._farbe = rate, t.TEXT
        self.raten = VGroup(*[self._rate(rate) for _ in range(4)])
        self._lege_raten(vorschuessig)
        self.angaben: dict[str, Mobject] = {}
        self.add(self.linie, self.striche, self.jahre, self.raten)

    def _massstab(self) -> float:
        return self.striche[0].height / self._hoehe_bezug

    def _rate(self, tex: str, farbe: str = t.TEXT) -> VGroup:
        punkt = Dot(ORIGIN, radius=0.1, color=farbe)
        name = formel(tex, groesse=self._groesse, farbe=farbe)
        einpassen(name, 0.8 * self._schritt)  # Beträge wie „+3 000“ dürfen sich nicht berühren
        name.next_to(punkt, UP, buff=0.16)
        return VGroup(punkt, name)

    def _stellen(self, vorschuessig: bool) -> list[int]:
        return [0, 1, 2, 3] if vorschuessig else [1, 2, 3, 4]

    def _lege_raten(self, vorschuessig: bool) -> None:
        for rate, i in zip(self.raten, self._stellen(vorschuessig)):
            rate.shift(self.striche[i].get_center() - rate[0].get_center())

    def aufbau(self) -> list[Animation]:
        """Strahl und Jahre entstehen, dann erscheinen die Raten nacheinander."""
        return [
            Create(self.linie),
            FadeIn(self.striche),
            FadeIn(self.jahre),
            LaggedStart(*[FadeIn(r, shift=0.15 * DOWN) for r in self.raten], lag_ratio=0.25),
            *[FadeIn(a) for a in self.angaben.values()],
        ]

    def raten_zu(
        self, tex: str | None = None, farbe: str | None = None, vorschuessig: bool | None = None,
    ) -> Animation:
        """Ändert Beschriftung, Farbe und Zahlungsweise der Raten in einem Schritt (je Rate eine Animation).

        tex: neue Beschriftung, etwa "+r", "-r" oder ein Betrag; vorschuessig: Raten an den Anfang (True)
        oder das Ende (False) der Jahre. Nicht genannte Eigenschaften bleiben.
        """
        if tex is not None:
            self._tex = tex
        if farbe is not None:
            self._farbe = farbe
        if vorschuessig is not None:
            self.vorschuessig = vorschuessig
        massstab = self._massstab()
        schritte = []
        for rate, i in zip(self.raten, self._stellen(self.vorschuessig)):
            neu = self._rate(self._tex, self._farbe).scale(massstab)
            neu.shift(self.striche[i].get_center() - neu[0].get_center())
            schritte.append(Transform(rate, neu))
        return AnimationGroup(*schritte)

    def zahlweise(self, vorschuessig: bool) -> Animation:
        """Die Raten wandern an den Anfang (vorschüssig) oder das Ende (nachschüssig) der Jahre."""
        return self.raten_zu(vorschuessig=vorschuessig)

    def rate(self, tex: str, farbe: str = t.TEXT) -> Animation:
        """Ersetzt die Beschriftung aller Raten, etwa durch "+r", "-r" oder einen Betrag."""
        return self.raten_zu(tex=tex, farbe=farbe)

    def _setze(self, platz: str, angabe: Mobject) -> None:
        massstab = self._massstab()
        angabe.scale(massstab)
        oben = self.jahre.get_bottom()[1] - 0.22 * massstab
        angabe.shift((oben - angabe.get_top()[1]) * UP)
        if platz == "barwert":
            angabe.shift((self.striche[0].get_x() - 0.15 * massstab - angabe.get_left()[0]) * RIGHT)
        else:
            angabe.shift((self.striche[-1].get_x() + 0.15 * massstab - angabe.get_right()[0]) * RIGHT)
        self.angaben[platz] = angabe
        self.add(angabe)

    def _entferne(self, platz: str) -> list[Animation]:
        alt = self.angaben.pop(platz, None)
        if alt is None:
            return []
        self.remove(alt)
        return [FadeOut(alt)]

    def zeige(self, **angaben: Mobject | None) -> Animation:
        """Ersetzt die Angaben der Plätze "barwert" und "endwert" (None leert den Platz)."""
        schritte = []
        for platz, angabe in angaben.items():
            schritte += self._entferne(platz)
            if angabe is not None:
                self._setze(platz, angabe)
                schritte.append(FadeIn(angabe))
        return AnimationGroup(*schritte)

    def uebernimm(self, platz: str, angabe: Mobject, quelle: Mobject) -> Animation:
        """Ein Ergebnis wandert aus der Rechnung an seinen Platz und ersetzt die bisherige Angabe."""
        schritte = self._entferne(platz)
        self._setze(platz, angabe)
        return AnimationGroup(*schritte, FadeIn(angabe, target_position=quelle))

    def betone(self, *plaetze: str) -> Animation:
        """Die Angaben der Plätze pulsieren kurz; "raten" lässt die Raten pulsieren."""
        teile = [teil for platz in plaetze for teil in ([*self.raten] if platz == "raten" else [self.angaben[platz]])]
        return AnimationGroup(*[
            teil.animate(rate_func=rate_functions.there_and_back).scale(1.3) for teil in teile
        ])


def wortlaut(*zeilen: str, signal: tuple[str, ...] = (), groesse: float = 32) -> VGroup:
    """Wortlaut einer Aufgabe in Anführungszeichen, eine Bildzeile je Argument, linksbündig.

    signal: Wörter, die orange erscheinen (Signalwörter). In Zahlen wie 12 000 wird ein schmales Leerzeichen gesetzt.
    """
    zeilen = (f"„{zeilen[0]}", *zeilen[1:-1], f"{zeilen[-1]}“") if len(zeilen) > 1 else (f"„{zeilen[0]}“",)
    farben = {wort: t.HERVOR for wort in signal}
    bild = [
        text(re.sub(r"(?<=\d) (?=\d{3})", " ", zeile), groesse=groesse, gewicht=BOLD, farben=farben)
        for zeile in zeilen
    ]
    return VGroup(*bild).arrange(DOWN, buff=0.2, aligned_edge=LEFT)


class Parameterterm:
    """Ganzzahliger Term c·r + k mit einem Parameter, als Eintrag einer ErweiterteMatrix.

    Rechnet wie eine Zahl (Summe, Differenz, Vielfaches), damit Zeilenumformungen den Parameter mitführen.
    """

    def __init__(self, c: int, k: int = 0, name: str = "r") -> None:
        self.c, self.k, self.name = c, k, name

    def _neu(self, c: int, k: int) -> "Parameterterm | int":
        return Parameterterm(c, k, self.name) if c else k

    def __add__(self, other: "Parameterterm | int") -> "Parameterterm | int":
        if isinstance(other, Parameterterm):
            return self._neu(self.c + other.c, self.k + other.k)
        return self._neu(self.c, self.k + other)

    __radd__ = __add__

    def __neg__(self) -> "Parameterterm":
        return Parameterterm(-self.c, -self.k, self.name)

    def __sub__(self, other: "Parameterterm | int") -> "Parameterterm | int":
        return self + (-other)

    def __rsub__(self, other: int) -> "Parameterterm | int":
        return (-self) + other

    def __mul__(self, faktor: int) -> "Parameterterm | int":
        return self._neu(faktor * self.c, faktor * self.k)

    __rmul__ = __mul__

    def wert(self, r: float) -> float:
        return self.c * r + self.k

    def tex(self) -> str:
        """Etwa r-4, -r+2, 2r, r."""
        teil = {1: "", -1: "-"}.get(self.c, str(self.c)) + self.name
        if self.k > 0:
            teil += f"+{self.k}"
        elif self.k < 0:
            teil += f"-{-self.k}"
        return teil

    def koeffizient(self) -> str:
        """Als Faktor vor einer Unbekannten: r ohne Klammer, mehrgliedrig in Klammern."""
        return self.tex() if self.k == 0 else f"({self.tex()})"


def _zahl(wert: float | Parameterterm) -> str:
    """Zahl als TeX mit Dezimalkomma (ein Parameterterm als Term)."""
    if isinstance(wert, Parameterterm):
        return wert.tex()
    return f"{wert:g}".replace(".", "{,}")


def geld(wert: float, cent: bool = True) -> str:
    r"""Geldbetrag als TeX mit schmalem Tausenderabstand und Dezimalkomma, etwa 15\,251{,}97; ohne cent ganze Euro."""
    return f"{wert:,.{2 if cent else 0}f}".replace(",", "X").replace(".", "{,}").replace("X", r"\,")


class Tilgungsplan(VGroup):
    """Tilgungsplan wie im Training: eine Zeile je Jahr, Spalten Restschuld (Anfang), Zinsen, Tilgung,
    Annuität, Restschuld (Ende).

    jahre: Jahre der Zeilen, etwa (1, 2) oder (1, None, 10, 11, None, 24, 25); None ist eine ausgelassene
    Strecke (⋮). Zellen werden mit zeige gefüllt, als TeX (etwa geld(630)) oder "?" für eine Lücke.
    Die Lage der Zellen wird aus Kopf und Jahreszahlen gelesen: Der Plan darf nach dem Bau eingepasst werden.
    """

    SPALTEN = ("rk_anfang", "zinsen", "tilgung", "annuitaet", "rk_ende")
    _KOPF = {
        "rk_anfang": ("Restschuld", "Anfang"), "zinsen": ("Zinsen",), "tilgung": ("Tilgung",),
        "annuitaet": ("Annuität",), "rk_ende": ("Restschuld", "Ende"),
    }

    def __init__(
        self,
        jahre: Iterable[int | None],
        groesse: float = 32,
        spalte: float = 1.48,
        jahr_spalte: float = 0.55,
        zeile: float = 0.66,
        luecke: float = 0.5,
    ) -> None:
        super().__init__()
        self._groesse = groesse
        xs = [0.0] + [jahr_spalte / 2 + 0.1 + spalte * (i + 0.5) for i in range(len(self.SPALTEN))]
        kopf = [VGroup(text("Jahr", groesse=20, farbe=t.TEXT_LEISE))]
        for name in self.SPALTEN:
            kopf.append(VGroup(*[text(wort, groesse=20, farbe=t.TEXT_LEISE) for wort in self._KOPF[name]])
                        .arrange(DOWN, buff=0.08))
        for teil, x in zip(kopf, xs):
            teil.move_to([x, 0, 0]).align_to([0, 0, 0], DOWN)
        self.kopf = VGroup(*kopf)
        self._kopf_hoehe = self.kopf[0].height
        links, rechts = -jahr_spalte / 2, xs[-1] + spalte / 2
        self.linie = Line([links, -0.15, 0], [rechts, -0.15, 0], color=t.RAHMEN, stroke_width=3)
        self._breite = (links, rechts)
        self.marken: dict[int, Mobject] = {}
        self.auslassungen = VGroup()
        y = -0.15
        for jahr in jahre:
            hoehe = zeile if jahr is not None else luecke
            y -= hoehe / 2
            if jahr is None:
                self.auslassungen.add(*[
                    formel(r"\vdots", groesse=26, farbe=t.TEXT_SCHWACH).move_to([x, y, 0]) for x in xs
                ])
            else:
                self.marken[jahr] = text(str(jahr), groesse=groesse * 0.9, farbe=t.TEXT_LEISE).move_to([0, y, 0])
            y -= hoehe / 2
        self.zellen: dict[tuple[int, str], Mobject] = {}
        self.band: Mobject | None = None
        self.add(self.kopf, self.linie, *self.marken.values(), self.auslassungen)

    def _massstab(self) -> float:
        return self.kopf[0].height / self._kopf_hoehe

    def ort(self, jahr: int, spalte: str) -> np.ndarray:
        return np.array([self.kopf[1 + self.SPALTEN.index(spalte)].get_x(), self.marken[jahr].get_y(), 0])

    def _setze(self, jahr: int, spalte: str, inhalt: str, farbe: str) -> Mobject:
        zelle = formel(inhalt, groesse=self._groesse, farbe=farbe).scale(self._massstab())
        zelle.move_to(self.ort(jahr, spalte))
        self.zellen[(jahr, spalte)] = zelle
        self.add(zelle)
        return zelle

    def zelle(self, jahr: int, spalte: str) -> Mobject:
        return self.zellen[(jahr, spalte)]

    def aufbau(self) -> list[Animation]:
        """Kopf und Linie erscheinen, dann Jahre und schon gesetzte Zellen."""
        return [
            FadeIn(self.kopf),
            Create(self.linie),
            LaggedStart(
                *[FadeIn(m) for m in (*self.marken.values(), *self.auslassungen, *self.zellen.values())],
                lag_ratio=0.1,
            ),
        ]

    def zeige(self, jahr: int, spalte: str, inhalt: str, farbe: str = t.TEXT, quelle: Mobject | None = None) -> Animation:
        """Setzt eine Zelle (ersetzt den bisherigen Inhalt); mit quelle wandert der Wert aus der Rechnung dorthin.

        inhalt: TeX, etwa geld(630) oder "?".
        """
        schritte = []
        alt = self.zellen.pop((jahr, spalte), None)
        if alt is not None:
            self.remove(alt)
            schritte.append(FadeOut(alt))
        neu = self._setze(jahr, spalte, inhalt, farbe)
        schritte.append(FadeIn(neu, target_position=quelle) if quelle is not None else FadeIn(neu))
        return AnimationGroup(*schritte)

    def fuelle(self, *zellen: tuple[int, str, str], farbe: str = t.TEXT) -> Animation:
        """Setzt mehrere Zellen ohne Herkunft: (Jahr, Spalte, Inhalt)."""
        return AnimationGroup(*[self.zeige(jahr, spalte, inhalt, farbe) for jahr, spalte, inhalt in zellen])

    def uebertrag(self, jahr: int, farbe: str = t.TEXT) -> Animation:
        """Die Restschuld am Ende von jahr wandert an den Anfang des Folgejahres."""
        quelle = self.zellen[(jahr, "rk_ende")]
        return self.zeige(jahr + 1, "rk_anfang", quelle.get_tex_string(), farbe, quelle=quelle)

    def faerbe(self, *zellen: tuple[int, str], farbe: str = t.TEXT) -> Animation:
        return AnimationGroup(*[self.zellen[z].animate.set_color(farbe) for z in zellen])

    def betone(self, *zellen: tuple[int, str]) -> Animation:
        """Die genannten Zellen pulsieren kurz."""
        return AnimationGroup(*[
            self.zellen[z].animate(rate_func=rate_functions.there_and_back).scale(1.3) for z in zellen
        ])

    def zeile(self, jahr: int | None) -> Animation:
        """Legt eine Fläche in der Stimmungsfarbe unter die Zeile, in der gerade gerechnet wird; None nimmt sie weg."""
        schritte = []
        if self.band is not None:
            self.remove(self.band)
            schritte.append(FadeOut(self.band))
            self.band = None
        if jahr is not None:
            massstab = self._massstab()
            links = self.kopf[0].get_left()[0] - 0.15 * massstab
            rechts = self.kopf[-1].get_right()[0] + 0.15 * massstab
            self.band = RoundedRectangle(
                width=rechts - links, height=0.56 * massstab, corner_radius=0.16 * massstab,
                fill_color=t.MARKE, fill_opacity=0.25, stroke_width=0,
            ).move_to([(links + rechts) / 2, self.marken[jahr].get_y(), 0])
            self.add_to_back(self.band)
            schritte.append(FadeIn(self.band))
        return AnimationGroup(*schritte)


class ErweiterteMatrix(VGroup):
    """Erweiterte Koeffizientenmatrix (A | b) oder (A | E). Rechts stehen die Zeilennamen I, II, III und die Umformungen.

    breiteste_umformung: längste Umformung des Videos als TeX. Sie reserviert rechts Platz, damit
    die Matrix beim Einpassen nicht zu groß wird.
    links: Anzahl der Spalten vor dem Strich; ohne Angabe steht nur die letzte Spalte rechts (LGS).
    Für (A | E) einer 3×3-Matrix also links=3.
    """

    NAMEN = ("I", "II", "III", "IV", "V")

    def __init__(
        self,
        zeilen: list[list[float]],
        breiteste_umformung: str | None = None,
        groesse: float = t.S_FORMEL,
        spalte: float = 1.0,
        zeile: float = 0.95,
        links: int | None = None,
    ) -> None:
        super().__init__()
        self._groesse = groesse
        self._spalte = spalte
        self.werte = [list(werte) for werte in zeilen]  # aktueller Stand, umformen() hält ihn mit
        anzahl = len(zeilen[0])
        self.links = anzahl - 1 if links is None else links
        xs = [j * spalte + (0.3 if j >= self.links else 0) for j in range(anzahl)]
        ys = [-i * zeile for i in range(len(zeilen))]
        self.eintraege = [
            [formel(_zahl(wert), groesse=groesse).move_to([x, y, 0]) for wert, x in zip(werte, xs)]
            for werte, y in zip(zeilen, ys)
        ]
        oben, unten = ys[0] + 0.5, ys[-1] - 0.5
        links, rechts = xs[0] - 0.6, xs[-1] + 0.6
        self.klammern = VGroup(
            ArcBetweenPoints(np.array([links, oben, 0]), np.array([links, unten, 0]), angle=0.6),
            ArcBetweenPoints(np.array([rechts, unten, 0]), np.array([rechts, oben, 0]), angle=0.6),
        ).set_stroke(t.TEXT, width=3.5)
        mitte = (xs[self.links - 1] + xs[self.links]) / 2
        self.strich = Line([mitte, oben - 0.12, 0], [mitte, unten + 0.12, 0], color=t.ACHSE, stroke_width=2.5)
        self.namen = [
            formel(self.zeilenname(i), groesse=0.8 * groesse, farbe=t.TEXT_LEISE).move_to([rechts + 0.5, y, 0], aligned_edge=LEFT)
            for i, y in enumerate(ys)
        ]
        self.add(self.klammern, self.strich, *[eintrag for werte in self.eintraege for eintrag in werte], *self.namen)
        if breiteste_umformung:
            platz = formel(breiteste_umformung, groesse=0.8 * groesse).move_to(self.namen[0], aligned_edge=LEFT)
            self.add(platz.set_opacity(0))

    @classmethod
    def zeilenname(cls, i: int) -> str:
        """Name der Zeile i als TeX (aufrechte römische Zahl), auch als Baustein für Umformungen."""
        return rf"\mathrm{{{cls.NAMEN[i]}}}"

    def _massstab(self) -> float:
        """Aktuelle Größe im Verhältnis zur Größe beim Anlegen."""
        return (self.eintraege[0][1].get_x() - self.eintraege[0][0].get_x()) / self._spalte

    def zeile(self, i: int) -> VGroup:
        return VGroup(*self.eintraege[i])

    def zahlenzeile(self, werte: list[float], y: float, farben: dict[int, str] | None = None) -> VGroup:
        """Zahlen in den Spalten der Matrix auf der Höhe y, etwa für eine Nebenrechnung darunter."""
        groesse = self._groesse * self._massstab()
        return VGroup(*[
            formel(_zahl(wert), groesse=groesse, farbe=(farben or {}).get(j, t.TEXT)).move_to([oben.get_x(), y, 0])
            for j, (wert, oben) in enumerate(zip(werte, self.eintraege[0]))
        ])

    def randnotiz(self, tex: str, y: float, farbe: str = t.TEXT_LEISE) -> MathTex:
        """Beschriftung in der Spalte der Zeilennamen auf der Höhe y."""
        notiz = formel(tex, groesse=0.8 * self._groesse * self._massstab(), farbe=farbe)
        return notiz.move_to([self.namen[0].get_left()[0], y, 0], aligned_edge=LEFT)

    def umformung(self, i: int, tex: str) -> Animation:
        """Schreibt eine Umformung an die Zeile i, z. B. zeilenname(1) + "-4\\cdot" + zeilenname(0)."""
        return Transform(self.namen[i], self.randnotiz(tex, self.namen[i].get_y(), t.HERVOR))

    def benennen(self, i: int) -> Animation:
        """Setzt an die Zeile i wieder ihren Namen."""
        return Transform(self.namen[i], self.randnotiz(self.zeilenname(i), self.namen[i].get_y()))

    def umformen(self, i: int, werte: list[float], farben: dict[int, str] | None = None) -> Animation:
        """Ersetzt die Zeile i durch neue Werte; farben färbt einzelne Spalten."""
        self.werte[i] = list(werte)
        neu = self.zahlenzeile(werte, self.eintraege[i][0].get_y(), farben)
        return AnimationGroup(*[Transform(alt, ziel) for alt, ziel in zip(self.eintraege[i], neu)])

    def betonen(self, i: int) -> Animation:
        """Die Zeile i pulsiert kurz: „um diese Zeile geht es“."""
        return AnimationGroup(*[
            eintrag.animate(rate_func=rate_functions.there_and_back).scale(1.3) for eintrag in self.eintraege[i]
        ])

    @classmethod
    def vielfaches(cls, faktor: int, i: int) -> str:
        """Vielfaches der Zeile i als TeX, etwa „4·I“; der Faktor 1 entfällt."""
        return (rf"{faktor}\cdot" if faktor != 1 else "") + cls.zeilenname(i)

    @classmethod
    def umformungstext(cls, zeile: int, faktor: int, basis: int | None = None) -> str:
        """Umformung als TeX: „II−2·I“ für zeile − faktor·basis (negativer Faktor: „I+8·III“);
        ohne basis die Multiplikation der Zeile mit faktor, etwa „·(−1)“."""
        if basis is None:
            return rf"\cdot({faktor})" if faktor < 0 else rf"\cdot {faktor}"
        zeichen = "-" if faktor > 0 else "+"
        return cls.zeilenname(zeile) + zeichen + cls.vielfaches(abs(faktor), basis)

    @staticmethod
    def ergebnis(oben: list, faktor: int, basis: list | None = None) -> list:
        """Neue Zeile nach umformungstext(): oben − faktor·basis, ohne basis faktor·oben."""
        if basis is None:
            return [faktor * a for a in oben]
        return [a - faktor * b for a, b in zip(oben, basis)]

    def links_block(self) -> VGroup:
        """Einträge vor dem Strich (bei (A | E) die Matrix A)."""
        return VGroup(*[eintrag for werte in self.eintraege for eintrag in werte[:self.links]])

    def rechts_block(self) -> VGroup:
        """Einträge hinter dem Strich (bei (A | E) am Ende die Inverse)."""
        return VGroup(*[eintrag for werte in self.eintraege for eintrag in werte[self.links:]])

    def entfaerben(self) -> Animation:
        """Alle Einträge wieder in der Grundfarbe."""
        return AnimationGroup(*[eintrag.animate.set_color(t.TEXT) for werte in self.eintraege for eintrag in werte])

    def gleichungen(self, groesse: float = 52, spaltenweise: bool = False) -> VGroup:
        """Das LGS der Matrix als Gleichungen, am Gleichheitszeichen ausgerichtet; Lage wie die Matrix setzen.

        spaltenweise: Unbekannte, Rechenzeichen und Gleichheitszeichen stehen in Spalten untereinander, auch wenn
        einer Gleichung eine Unbekannte fehlt (Koeffizient 0). Koeffizienten dürfen Parameterterme sein.
        Gegenstück zu aus_gleichungen(): Die Koeffizienten wandern von dort in die Matrix.
        """
        if spaltenweise:
            return self._gleichungen_spaltenweise(groesse)
        zeilen = VGroup()
        self._quellen: list[list[VGroup | None]] = []
        for werte in self.werte:
            teile: list[str] = []
            stellen: list[list[int] | None] = []
            for j, a in enumerate(werte[:-1], start=1):
                vorzeichen = []
                if a < 0:
                    teile.append("-")
                    vorzeichen = [len(teile) - 1]
                elif j > 1:
                    teile.append("+")
                if abs(a) == 1:
                    stellen.append(None)
                else:
                    teile.append(_zahl(abs(a)))
                    stellen.append([*vorzeichen, len(teile) - 1])
                teile.append(f"x_{j}")
            zeile = formel(*teile, "=", _zahl(werte[-1]), groesse=groesse)
            zeilen.add(zeile)
            self._quellen.append([VGroup(*[zeile[k] for k in stelle]) if stelle else None for stelle in stellen])
        zeilen.arrange(DOWN, buff=0.5)
        for zeile in zeilen:
            zeile.shift((zeilen[0][-2].get_x() - zeile[-2].get_x()) * RIGHT)
        self._gleichungen = zeilen
        return zeilen

    def _gleichungen_spaltenweise(self, groesse: float) -> VGroup:
        """gleichungen() mit Spalten: je Unbekannte eine rechtsbündige Spalte, Rechenzeichen und = mittig dazwischen."""
        zeilen = VGroup()
        self._quellen = []
        rollen_je_zeile: list[list[tuple[str, int]]] = []
        for werte in self.werte:
            teile: list[str] = []
            rollen: list[tuple[str, int]] = []  # ("op", j), ("term", j), ("eq", 0), ("rhs", 0)
            stellen: list[list[int] | None] = []
            erster = True
            for j, a in enumerate(werte[:-1], start=1):
                if not isinstance(a, Parameterterm) and a == 0:
                    stellen.append(None)
                    continue
                negativ = not isinstance(a, Parameterterm) and a < 0
                stelle: list[int] = []
                if negativ or not erster:
                    teile.append("-" if negativ else "+")
                    rollen.append(("op", j) if j > 1 else ("term", j))
                    if negativ:
                        stelle.append(len(teile) - 1)
                if isinstance(a, Parameterterm):
                    teile.append(a.koeffizient() + (r"\," if a.k == 0 else ""))
                    rollen.append(("term", j))
                    stelle.append(len(teile) - 1)
                elif abs(a) != 1:
                    teile.append(_zahl(abs(a)))
                    rollen.append(("term", j))
                    stelle.append(len(teile) - 1)
                else:
                    stelle = []
                teile.append(f"x_{j}")
                rollen.append(("term", j))
                stellen.append(stelle or None)
                erster = False
            teile += ["=", _zahl(werte[-1])]
            rollen += [("eq", 0), ("rhs", 0)]
            zeile = formel(*teile, groesse=groesse)
            zeilen.add(zeile)
            rollen_je_zeile.append(rollen)
            self._quellen.append([VGroup(*[zeile[k] for k in stelle]) if stelle else None for stelle in stellen])

        def gruppe(zeile: MathTex, rollen: list[tuple[str, int]], rolle: tuple[str, int]) -> VGroup:
            return VGroup(*[teil for teil, r in zip(zeile, rollen) if r == rolle])

        spalten = len(self.werte[0]) - 1
        breite = {
            rolle: max((gruppe(z, r, rolle).width for z, r in zip(zeilen, rollen_je_zeile)), default=0)
            for rolle in [*[(art, j) for j in range(1, spalten + 1) for art in ("op", "term")], ("eq", 0)]
        }
        luecke = 0.45 * zeilen[0][-1].height  # Abstand um Rechen- und Gleichheitszeichen
        orte: dict[tuple[str, int], float] = {}  # op/eq: Mitte, term: rechter Rand, rhs: linker Rand
        x = 0.0
        for j in range(1, spalten + 1):
            if j > 1:
                orte[("op", j)] = x + luecke + breite[("op", j)] / 2
                x += 2 * luecke + breite[("op", j)]
            x += breite[("term", j)]
            orte[("term", j)] = x
        orte[("eq", 0)] = x + luecke + breite[("eq", 0)] / 2
        orte[("rhs", 0)] = x + 2 * luecke + breite[("eq", 0)]
        for zeile, rollen in zip(zeilen, rollen_je_zeile):
            for rolle in dict.fromkeys(rollen):
                teil = gruppe(zeile, rollen, rolle)
                if rolle[0] == "term":
                    teil.shift((orte[rolle] - teil.get_right()[0]) * RIGHT)
                elif rolle[0] == "rhs":
                    teil.shift((orte[rolle] - teil.get_left()[0]) * RIGHT)
                else:
                    teil.set_x(orte[rolle])
        zeilen.arrange(DOWN, buff=0.5)
        for zeile, rollen in zip(zeilen, rollen_je_zeile):
            zeile.shift((zeilen[0][-2].get_x() - zeile[rollen.index(("eq", 0))].get_x()) * RIGHT)
        self._gleichungen = zeilen
        return zeilen

    def aus_gleichungen(self) -> list[Animation]:
        """Übergang von gleichungen() zur Matrix: Klammern und Strich entstehen, die Koeffizienten wandern hinein."""
        animationen: list[Animation] = [Create(self.klammern), Create(self.strich), *[FadeIn(n) for n in self.namen]]
        for i, (zeile, quellen) in enumerate(zip(self._gleichungen, self._quellen)):
            benutzt = {id(zeile[-1])}
            for j, quelle in enumerate(quellen):
                if quelle is None:
                    animationen.append(FadeIn(self.eintraege[i][j], scale=0.5))
                else:
                    animationen.append(ReplacementTransform(quelle, self.eintraege[i][j]))
                    benutzt |= {id(teil) for teil in quelle}
            animationen.append(ReplacementTransform(zeile[-1], self.eintraege[i][-1]))
            animationen.append(FadeOut(VGroup(*[teil for teil in zeile if id(teil) not in benutzt])))
        return animationen

    def nebenrechnung(
        self,
        y: float,
        zeile: int,
        faktor: int,
        basis: int,
        farben: dict[int, str] | None = None,
        zeilenabstand: float = 0.8,
    ) -> VGroup:
        """Schriftliche Rechnung „zeile − faktor · basis“ in den Spalten der Matrix; y ist die Höhe der oberen Zeile.

        Ergibt vier Teile: obere Zeile (mit Namen), abgezogene Zeile (mit Minus und Namen), Rechenstrich, Ergebnis.
        Bei negativem Faktor wird das Vielfache addiert (Plus statt Minus).
        """
        oben = self.werte[zeile]
        abzug = [abs(faktor) * wert for wert in self.werte[basis]]
        ergebnis = self.ergebnis(oben, faktor, self.werte[basis])
        links, rechts = self.klammern.get_left()[0], self.klammern.get_right()[0]
        y_abzug = y - zeilenabstand
        minus = self.randnotiz("-" if faktor > 0 else "+", y_abzug, t.TEXT).set_x(links)
        return VGroup(
            VGroup(self.zahlenzeile(oben, y, farben), self.randnotiz(self.zeilenname(zeile), y)),
            VGroup(minus, self.zahlenzeile(abzug, y_abzug), self.randnotiz(self.vielfaches(abs(faktor), basis), y_abzug)),
            Line([links - 0.15, y_abzug - 0.5, 0], [rechts + 0.15, y_abzug - 0.5, 0], color=t.ACHSE, stroke_width=2.5),
            self.zahlenzeile(ergebnis, y - 2 * zeilenabstand - 0.2, farben),
        )


class Matrix(VGroup):
    """Matrix in runden Klammern; Einträge einzeln ansprechbar (Zeilen, Spalten, Ziffern einsetzen).

    werte: Zahlen oder TeX-Strings (etwa "a_{11}" als Platzhalter). Die Spalten stehen mindestens spalte
    auseinander und rücken bei breiten Einträgen weiter auseinander.
    """

    def __init__(
        self,
        werte: list[list[float | str]],
        groesse: float = t.S_FORMEL,
        spalte: float = 0.9,
        zeile: float = 0.85,
        farbe: str = t.TEXT,
    ) -> None:
        super().__init__()
        self._groesse = groesse
        self.werte = [list(reihe) for reihe in werte]
        roh = [[formel(self._tex(wert), groesse=groesse, farbe=farbe) for wert in reihe] for reihe in werte]
        breiten = [max(roh[i][j].width for i in range(len(roh))) for j in range(len(roh[0]))]
        xs = [0.0]
        for j in range(1, len(breiten)):
            xs.append(xs[-1] + max(spalte, (breiten[j - 1] + breiten[j]) / 2 + 0.4))
        ys = [-i * zeile for i in range(len(roh))]
        self.eintraege = [[e.move_to([x, y, 0]) for e, x in zip(reihe, xs)] for reihe, y in zip(roh, ys)]
        oben, unten = ys[0] + 0.5, ys[-1] - 0.5
        links, rechts = xs[0] - breiten[0] / 2 - 0.3, xs[-1] + breiten[-1] / 2 + 0.3
        winkel = 0.6 if len(roh) > 1 else 0.9
        self.klammern = VGroup(
            ArcBetweenPoints(np.array([links, oben, 0]), np.array([links, unten, 0]), angle=winkel),
            ArcBetweenPoints(np.array([rechts, unten, 0]), np.array([rechts, oben, 0]), angle=winkel),
        ).set_stroke(t.TEXT, width=3.5)
        self._spanne = self._klammerabstand()
        self.add(self.klammern, *[e for reihe in self.eintraege for e in reihe])

    def _klammerabstand(self) -> float:
        return self.klammern[1].get_x() - self.klammern[0].get_x()

    def massstab(self) -> float:
        """Aktuelle Größe im Verhältnis zur Größe beim Anlegen (nach Einpassen kleiner)."""
        return self._klammerabstand() / self._spanne

    @staticmethod
    def _tex(wert: float | str) -> str:
        return wert if isinstance(wert, str) else _zahl(wert)

    @property
    def m(self) -> int:
        return len(self.eintraege)

    @property
    def n(self) -> int:
        return len(self.eintraege[0])

    def zeile(self, i: int) -> VGroup:
        return VGroup(*self.eintraege[i])

    def spalte(self, j: int) -> VGroup:
        return VGroup(*[reihe[j] for reihe in self.eintraege])

    def alle(self) -> VGroup:
        return VGroup(*[e for reihe in self.eintraege for e in reihe])

    def nummern(
        self,
        groesse: float = 30,
        farbe: str = t.TEXT_LEISE,
        zeilen: Iterable[str] | None = None,
        spalten: Iterable[str] | None = None,
    ) -> VGroup:
        """Zeilennummern links neben und Spaltennummern über der Matrix: VGroup(zeilen, spalten).

        zeilen, spalten: Namen statt der Nummern, etwa die Güter einer Produktionsmatrix (R1, R2, …).
        """
        s = self.massstab()
        namen_z = list(zeilen) if zeilen is not None else [str(i + 1) for i in range(self.m)]
        namen_s = list(spalten) if spalten is not None else [str(j + 1) for j in range(self.n)]
        links = VGroup(*[
            text(name, groesse=groesse * s, farbe=farbe).move_to([self.klammern.get_left()[0] - 0.4 * s, reihe[0].get_y(), 0])
            for name, reihe in zip(namen_z, self.eintraege)
        ])
        oben = VGroup(*[
            text(name, groesse=groesse * s, farbe=farbe).move_to([e.get_x(), self.klammern.get_top()[1] + 0.3 * s, 0])
            for name, e in zip(namen_s, self.eintraege[0])
        ])
        return VGroup(links, oben)

    def eintrag_neu(self, i: int, j: int, wert: float | str, farbe: str = t.TEXT) -> MathTex:
        """Neuer Eintrag an der Stelle (i, j) in passender Größe, noch nicht eingesetzt."""
        return formel(self._tex(wert), groesse=self._groesse * self.massstab(), farbe=farbe).move_to(self.eintraege[i][j])

    def setze(self, i: int, j: int, wert: float | str, farbe: str = t.TEXT) -> Animation:
        """Ersetzt den Eintrag (i, j), etwa einen Platzhalter durch die Zahl."""
        self.werte[i][j] = wert
        return Transform(self.eintraege[i][j], self.eintrag_neu(i, j, wert, farbe))


def zeile_mal_spalte(
    a: Matrix, i: int, b: Matrix, j: int, groesse: float = 40,
    farbe_zeile: str = t.ROSE, farbe_spalte: str = t.BLAU, zwischen: bool = False,
) -> MathTex:
    """Rechnung „Zeile i von a mal Spalte j von b“ als Formel, etwa 2·1+(−1)·0+3·2=8.

    Faktoren aus der Zeile in farbe_zeile, aus der Spalte in farbe_spalte; das Ergebnis bleibt weiß.
    Die Formel hat das Attribut quellen: Paare (Eintrag der Matrix, Teil der Formel) für TransformFromCopy,
    und ergebnis (letzter Teil). zwischen: die einzelnen Produkte vor dem Ergebnis zeigen (2+2+9).
    """
    def faktor(wert: float) -> str:
        return f"({_zahl(wert)})" if wert < 0 else _zahl(wert)

    teile: list[str] = []
    rollen: list[tuple[str, int]] = []
    for k in range(a.n):
        if k:
            teile.append("+")
            rollen.append(("op", k))
        teile += [faktor(a.werte[i][k]), r"\cdot", faktor(b.werte[k][j])]
        rollen += [("a", k), ("op", k), ("b", k)]
    produkte = [a.werte[i][k] * b.werte[k][j] for k in range(a.n)]
    if zwischen:
        summe = "".join((_zahl(p) if q == 0 else (f"+{_zahl(p)}" if p >= 0 else f"-{_zahl(-p)}")) for q, p in enumerate(produkte))
        teile += ["=", summe]
        rollen += [("op", 0), ("op", 0)]
    teile += ["=", _zahl(sum(produkte))]
    rollen += [("op", 0), ("erg", 0)]
    rechnung = formel(*teile, groesse=groesse)
    rechnung.quellen = []
    for teil, (rolle, k) in zip(rechnung, rollen):
        if rolle == "a":
            teil.set_color(farbe_zeile)
            rechnung.quellen.append((a.eintraege[i][k], teil))
        elif rolle == "b":
            teil.set_color(farbe_spalte)
            rechnung.quellen.append((b.eintraege[k][j], teil))
    rechnung.ergebnis = rechnung[-1]
    return rechnung


class Verflechtungsdiagramm(VGroup):
    """Verflechtungsdiagramm eines zweistufigen Produktionsprozesses, aufgebaut wie auf der Website: oben die
    Rohstoffe, in der Mitte die Zwischenprodukte, unten die Endprodukte; am Pfeil steht der Bedarf.

    Ein Pfeil heißt (stufe, von, nach): Stufe 1 oder 2, Indizes ab 0, also (1, 0, 1) für R1 → Z2. Dasselbe Tripel
    nennt den Eintrag der Produktionsmatrix der Stufe (Zeile von, Spalte nach), auch wenn es keinen Pfeil gibt
    (Eintrag 0).

    stufen: Namen der Güter je Ebene. stufe1, stufe2: Pfeile (von, nach, wert).
    luecken: Pfeil → Name (TeX, etwa "c") eines gesuchten Werts; am Pfeil steht der Name, bis loese() den Wert einsetzt.
    """

    _RAND = 0.12   # äußere Knoten: Abstand vom Rand als Anteil der Breite, wie auf der Website
    _RADIUS = 0.36
    _KASTEN = 0.46
    _G_NAME = 26
    _G_WERT = 32

    def __init__(
        self,
        stufen: tuple[Iterable[str], Iterable[str], Iterable[str]],
        stufe1: Iterable[tuple[int, int, float]],
        stufe2: Iterable[tuple[int, int, float]],
        luecken: Mapping[tuple[int, int, int], str] | None = None,
        breite: float = 7.0,
        hoehe: float = 3.8,
    ) -> None:
        super().__init__()
        self.stufen = [list(namen) for namen in stufen]
        self.bedarf = {
            (stufe, von, nach): wert
            for stufe, pfeile in ((1, stufe1), (2, stufe2)) for von, nach, wert in pfeile
        }
        self._luecken = {pfeil: ("diagramm", name) for pfeil, name in (luecken or {}).items()}
        self.matrizen: dict[int, Matrix] = {}
        self.raender: dict[int, VGroup] = {}

        self.knoten: dict[tuple[int, int], VGroup] = {}
        for ebene, namen in enumerate(self.stufen):
            for i, name in enumerate(namen):
                anteil = 0.5 if len(namen) == 1 else self._RAND + i * (1 - 2 * self._RAND) / (len(namen) - 1)
                kreis = Circle(
                    radius=self._RADIUS, stroke_color=t.ACHSE, stroke_width=3, fill_color=t.FELD, fill_opacity=1,
                ).move_to([anteil * breite, hoehe * (1 - ebene / 2), 0])
                schrift = text(name, groesse=self._G_NAME, gewicht=SEMIBOLD).move_to(kreis)
                self.knoten[(ebene, i)] = VGroup(kreis, schrift).set_z_index(2)

        self.pfeile: dict[tuple[int, int, int], VGroup] = {}
        self.schilder: dict[tuple[int, int, int], VGroup] = {}
        laenge = 0.22
        lage = {stufe: self._lage(stufe, hoehe / 2) for stufe in (1, 2)}
        for (stufe, von, nach), wert in self.bedarf.items():
            start, ziel = self.knoten[(stufe - 1, von)][0].get_center(), self.knoten[(stufe, nach)][0].get_center()
            richtung = (ziel - start) / np.linalg.norm(ziel - start)
            ende = ziel - self._RADIUS * richtung
            strich = Line(start + self._RADIUS * richtung, ende - 0.8 * laenge * richtung, color=t.ACHSE, stroke_width=3)
            spitze = Triangle(color=t.ACHSE, fill_opacity=1, stroke_width=0)
            spitze.stretch_to_fit_height(laenge).stretch_to_fit_width(0.75 * laenge)
            spitze.rotate(angle_of_vector(richtung) - PI / 2)
            spitze.shift(ende - spitze.get_vertices()[0])
            self.pfeile[(stufe, von, nach)] = VGroup(strich, spitze)

            _, name = self._luecken.get((stufe, von, nach), (None, None))
            zahl = formel(name or _zahl(wert), groesse=self._G_WERT)
            kasten = RoundedRectangle(
                width=max(zahl.width + 0.24, self._KASTEN), height=self._KASTEN, corner_radius=0.08,
                stroke_color=t.ACHSE, stroke_width=1.5, fill_color=t.FLAECHE, fill_opacity=1,
            )
            self.schilder[(stufe, von, nach)] = VGroup(kasten, zahl).move_to(
                start + lage[stufe] * (ziel - start)).set_z_index(1)
        self.add(*self.pfeile.values(), *self.schilder.values(), *self.knoten.values())

    def _lage(self, stufe: int, abstand: float) -> float:
        """Lage der Werte auf den Pfeilen einer Stufe als Anteil der Strecke ab dem Input.

        Alle Werte einer Stufe stehen auf einer Höhe, knapp unter den Inputs wie auf der Website. Dort, wo sich
        zwei Pfeile kreuzen, lägen ihre Werte aufeinander; gewählt wird deshalb der Anteil, bei dem die Werte
        am weitesten auseinander stehen. abstand: Höhenabstand der beiden Ebenen.
        """
        frei = (self._RADIUS + self._KASTEN / 2 + 0.04) / abstand  # darüber berührt der Kasten den Knoten nicht
        enden = [
            (self.knoten[(stufe - 1, von)][0].get_x(), self.knoten[(stufe, nach)][0].get_x())
            for s, von, nach in self.bedarf if s == stufe
        ]

        def luft(anteil: float) -> float:
            orte = sorted((1 - anteil) * start + anteil * ziel for start, ziel in enden)
            return min((b - a for a, b in zip(orte, orte[1:])), default=math.inf)

        return max(np.linspace(frei, 0.5, 41), key=lambda anteil: (round(luft(anteil), 3), -anteil))

    def _massstab(self) -> float:
        """Aktuelle Größe im Verhältnis zur Größe beim Anlegen (nach Einpassen kleiner)."""
        return self.knoten[(0, 0)][0].width / (2 * self._RADIUS)

    def wert(self, stufe: int, von: int, nach: int) -> MathTex:
        """Die Zahl (oder der Name des gesuchten Werts) am Pfeil."""
        return self.schilder[(stufe, von, nach)][1]

    def matrix(self, stufe: int, luecken: Mapping[tuple[int, int], str] | None = None, **optionen: float) -> Matrix:
        """Produktionsmatrix der Stufe aus den Pfeilen; ohne Pfeil steht 0. markiere() färbt sie mit.

        luecken: (zeile, spalte) → Name eines gesuchten Werts, der in der Matrix statt der Zahl steht.
        optionen: wie bei Matrix (groesse, spalte, zeile).
        """
        luecken = dict(luecken or {})
        for (i, j), name in luecken.items():
            self._luecken[(stufe, i, j)] = ("matrix", name)
        werte = [
            [luecken.get((i, j), self.bedarf.get((stufe, i, j), 0)) for j in range(len(self.stufen[stufe]))]
            for i in range(len(self.stufen[stufe - 1]))
        ]
        self.matrizen[stufe] = Matrix(werte, **optionen)
        return self.matrizen[stufe]

    def randnamen(self, stufe: int, groesse: float = 30) -> VGroup:
        """Namen der Inputs links neben und der Outputs über der Matrix der Stufe: VGroup(zeilen, spalten).

        Zeile = Input, Spalte = Output. markiere() färbt die Namen mit.
        """
        self.raender[stufe] = self.matrizen[stufe].nummern(
            groesse=groesse, zeilen=self.stufen[stufe - 1], spalten=self.stufen[stufe],
        )
        return self.raender[stufe]

    def aufbau(self) -> list[Animation]:
        """Das Diagramm entsteht von oben nach unten: Ebene, Pfeile, Ebene, Pfeile, Ebene."""

        def ebene(nr: int) -> Animation:
            return AnimationGroup(*[FadeIn(knoten, scale=0.6) for (e, _), knoten in self.knoten.items() if e == nr])

        def stufe(nr: int) -> Animation:
            return AnimationGroup(*[
                schritt for pfeil, (strich, spitze) in self.pfeile.items() if pfeil[0] == nr
                for schritt in (Create(strich), FadeIn(spitze), FadeIn(self.schilder[pfeil]))
            ])

        return [LaggedStart(ebene(0), stufe(1), ebene(1), stufe(2), ebene(2), lag_ratio=0.45)]

    def betone(self, ebene: int) -> Animation:
        """Die Knoten einer Ebene (0 bis 2) pulsieren kurz."""
        return AnimationGroup(*[
            teil.animate(rate_func=rate_functions.there_and_back).scale(1.3)
            for (e, _), knoten in self.knoten.items() if e == ebene for teil in knoten
        ])

    def markiere(
        self,
        *pfeile: tuple[int, int, int],
        farbe: str = t.HERVOR,
        von: str | None = None,
        nach: str | None = None,
        nur: str | None = None,
    ) -> Animation:
        """Hebt Pfeile mit ihrem Wert, ihre beiden Knoten und den Eintrag in der Matrix gemeinsam hervor; alles
        Übrige im Diagramm tritt zurück. Ohne Angaben: Grundzustand.

        Zu einem Tripel ohne Pfeil treten nur die Knoten hervor, in der Matrix der Eintrag 0.
        von, nach: eigene Farben für Input (Knoten und Zeilenname) und Output (Knoten und Spaltenname).
        nur: "diagramm" oder "matrix" beschränkt die Hervorhebung auf eine Darstellung.
        """
        im_bild = set() if nur == "matrix" else set(pfeile)
        in_matrix = set() if nur == "diagramm" else set(pfeile)
        farbe_von, farbe_nach = von or farbe, nach or farbe
        schritte = []
        for pfeil, (strich, spitze) in self.pfeile.items():
            an = pfeil in im_bild
            deckkraft = 1.0 if an or not im_bild else 0.3
            kasten, zahl = self.schilder[pfeil]
            schritte += [
                strich.animate.set_stroke(farbe if an else t.ACHSE, width=5 if an else 3, opacity=deckkraft),
                spitze.animate.set_fill(farbe if an else t.ACHSE, opacity=deckkraft),
                kasten.animate.set_stroke(farbe if an else t.ACHSE, width=2.5 if an else 1.5, opacity=deckkraft),
                zahl.animate.set_fill(farbe if an else t.TEXT, opacity=1.0 if an or not im_bild else 0.45),
            ]
        toene = {(stufe - 1, i): farbe_von for stufe, i, _ in im_bild}
        toene.update({(stufe, j): farbe_nach for stufe, _, j in im_bild})
        for ort, (kreis, schrift) in self.knoten.items():
            ton = toene.get(ort)
            deckkraft = 1.0 if ton or not im_bild else 0.45
            schritte += [
                kreis.animate.set_stroke(ton or t.ACHSE, width=5 if ton else 3, opacity=deckkraft),
                schrift.animate.set_fill(ton or t.TEXT, opacity=deckkraft),
            ]
        for stufe, matrix in self.matrizen.items():
            treffer = {(i, j) for s, i, j in in_matrix if s == stufe}
            schritte += [
                eintrag.animate.set_color(farbe if (i, j) in treffer else t.TEXT)
                for i, reihe in enumerate(matrix.eintraege) for j, eintrag in enumerate(reihe)
            ]
            if stufe in self.raender:
                zeilen, spalten = self.raender[stufe]
                schritte += [
                    name.animate.set_color(farbe_von if i in {z for z, _ in treffer} else t.TEXT_LEISE)
                    for i, name in enumerate(zeilen)
                ]
                schritte += [
                    name.animate.set_color(farbe_nach if j in {s for _, s in treffer} else t.TEXT_LEISE)
                    for j, name in enumerate(spalten)
                ]
        return AnimationGroup(*schritte)

    def loese(self, stufe: int, von: int, nach: int, farbe: str = t.HERVOR) -> Animation:
        """Setzt einen gesuchten Wert ein: Er wandert aus der anderen Darstellung an seinen Platz, vom Pfeil in die
        Matrix oder aus der Matrix an den Pfeil. Braucht die Matrix der Stufe (matrix())."""
        ort, _ = self._luecken.pop((stufe, von, nach))
        wert = self.bedarf.get((stufe, von, nach), 0)
        matrix = self.matrizen[stufe]
        eintrag = matrix.eintraege[von][nach]
        if ort == "matrix":
            matrix.werte[von][nach] = wert
            platz, neu = eintrag, matrix.eintrag_neu(von, nach, wert, farbe)
            quelle = self.wert(stufe, von, nach) if (stufe, von, nach) in self.schilder else None
        else:
            platz, quelle = self.wert(stufe, von, nach), eintrag
            neu = formel(_zahl(wert), groesse=self._G_WERT * self._massstab(), farbe=farbe).move_to(platz).set_z_index(1)
        schritte = [Transform(platz, neu)]
        if quelle is not None:
            schritte.append(Transform(quelle.copy().set_z_index(3), neu.copy().set_z_index(3), remover=True))
        return AnimationGroup(*schritte)

    def umbenennen(self, stufen: tuple[Iterable[str], Iterable[str], Iterable[str]]) -> Animation:
        """Die Güter bekommen andere Namen (im Sachzusammenhang etwa K, L, S), im Diagramm und am Rand der Matrizen.
        Im Grundzustand aufrufen (nach markiere() ohne Angaben)."""
        self.stufen = [list(namen) for namen in stufen]

        def neu(alt: Mobject, name: str, farbe: str, gewicht: str = NORMAL) -> Animation:
            ziel = text(name, groesse=self._G_NAME, farbe=farbe, gewicht=gewicht)
            ziel.scale_to_fit_height(alt.height).move_to(alt).set_z_index(alt.z_index)
            return Transform(alt, ziel)

        schritte = [
            neu(schrift, self.stufen[ebene][i], t.TEXT, SEMIBOLD) for (ebene, i), (_, schrift) in self.knoten.items()
        ]
        for stufe, raender in self.raender.items():
            for namen, ebene in zip(raender, (stufe - 1, stufe)):
                schritte += [neu(alt, name, t.TEXT_LEISE) for alt, name in zip(namen, self.stufen[ebene])]
        return AnimationGroup(*schritte)


class Punktefeld(VGroup):
    """Gitter aus Punkten (etwa Personen); Ereignisse sind durchsichtige Kästen in ihrer Farbe, ihr Name steht
    außen daneben (wie im Kontextbild aus Ergebnissen und Ereignissen).

    Damit lässt sich eine Wahrscheinlichkeit als Teil durch Ganzes zeigen: markiere(ganzes, teil, kasten) lässt
    alle Punkte außerhalb des Ganzen zurücktreten, färbt den Teil und hebt den Kasten der Bedingung hervor.
    Punkte heißen nach ihrer Lage (zeile, spalte), gezählt ab 0 von links oben.
    """

    def __init__(
        self,
        zeilen: int,
        spalten: int,
        mengen: Mapping[str, tuple[range, range, str, str]],
        abstand: float = 0.8,
    ) -> None:
        """mengen: Name (LaTeX) → (Zeilen, Spalten, Farbe, Seite des Namens: "links" oder "rechts")."""
        super().__init__()
        self.punkte = {
            (z, s): Circle(radius=0.17, stroke_width=0, fill_color=t.TEXT, fill_opacity=1).move_to(
                [s * abstand, -z * abstand, 0]).set_z_index(1)  # vor den Kästen
            for z in range(zeilen) for s in range(spalten)
        }
        self.mengen: dict[str, set[tuple[int, int]]] = {}
        self.kaesten: dict[str, VGroup] = {}
        rand = 0.36 * abstand
        for i, (name, (z_bereich, s_bereich, farbe, seite)) in enumerate(mengen.items()):
            self.mengen[name] = {(z, s) for z in z_bereich for s in s_bereich}
            versatz = 0.06 * (1 if i % 2 else -1)  # Kästen, die an derselben Kante enden, liegen nicht aufeinander
            links, rechts = s_bereich[0] * abstand - rand + versatz, s_bereich[-1] * abstand + rand + versatz
            oben, unten = -z_bereich[0] * abstand + rand + versatz, -z_bereich[-1] * abstand - rand + versatz
            kasten = RoundedRectangle(
                width=rechts - links, height=oben - unten, corner_radius=0.12,
                stroke_color=farbe, stroke_width=3, fill_color=farbe, fill_opacity=0.16,
            ).move_to([(links + rechts) / 2, (oben + unten) / 2, 0])
            schild = formel(name, groesse=56, farbe=farbe)
            schild.next_to(kasten, LEFT if seite == "links" else RIGHT, buff=0.2)
            self.kaesten[name] = VGroup(kasten, schild)
        self.add(*self.kaesten.values(), *self.punkte.values())

    @property
    def alle(self) -> set[tuple[int, int]]:
        return set(self.punkte)

    def ohne(self, name: str) -> set[tuple[int, int]]:
        """Das Gegenereignis: alle Punkte außerhalb des Kastens."""
        return self.alle - self.mengen[name]

    def aufbau(self) -> list[Animation]:
        """Die Punkte erscheinen Zeile für Zeile."""
        return [LaggedStart(*[FadeIn(punkt, scale=0.4) for punkt in self.punkte.values()], lag_ratio=0.02)]

    def zeige(self, name: str) -> Animation:
        """Der Kasten eines Ereignisses erscheint mit seinem Namen."""
        kasten, schild = self.kaesten[name]
        return AnimationGroup(GrowFromCenter(kasten), FadeIn(schild, scale=0.6))

    def markiere(
        self,
        ganzes: Iterable[tuple[int, int]] | None = None,
        teil: Iterable[tuple[int, int]] = (),
        kasten: str | None = None,
        farbe: str = t.HERVOR,
    ) -> Animation:
        """Punkte außerhalb des Ganzen treten zurück, der Teil wird gefärbt; der Kasten der Bedingung tritt
        hervor, die übrigen Kästen zurück. Ohne Angaben: Grundzustand."""
        ganzes = self.alle if ganzes is None else set(ganzes)
        teil = set(teil)
        schritte = [
            punkt.animate.set_fill(farbe if person in teil else t.TEXT if person in ganzes else t.TEXT_SCHWACH)
            for person, punkt in self.punkte.items()
        ]
        for name, (rahmen, schild) in self.kaesten.items():
            staerke = 1.0 if kasten is None else (1.8 if name == kasten else 0.35)
            schritte += [
                rahmen.animate.set_fill(opacity=min(0.16 * staerke, 0.3)).set_stroke(
                    width=3 * min(staerke, 1.6), opacity=min(staerke, 1)),
                schild.animate.set_opacity(min(staerke, 1)),
            ]
        return AnimationGroup(*schritte)


class Venn(VGroup):
    """Venn-Diagramm mit zwei Ereignissen A und B in der Ergebnismenge (Rechteck) wie visuals/venn.js.

    Die vier Teilflächen heißen wie dort: "a" = A ∩ B̄ (nur A), "ab" = A ∩ B, "b" = Ā ∩ B (nur B),
    "n" = Ā ∩ B̄ (außerhalb beider Kreise). markiere() füllt Teilflächen, schicht() legt eine durchsichtige
    Farbschicht über Teilflächen (zwei Schichten übereinander zeigen, was doppelt gezählt wird).
    elemente: Teilfläche → Ergebnisse (TeX), die in der Fläche stehen (etwa die Zahlen eines Glücksrads).
    """

    BREITE, HOEHE, RADIUS, ABSTAND = 10.0, 6.0, 2.2, 1.1
    _ORTE = {
        "a": [(-2.3, 0.8), (-2.3, 0.0), (-2.3, -0.8)],
        "ab": [(0, 0.45), (0, -0.45)],
        "b": [(2.3, 0.8), (2.3, 0.0), (2.3, -0.8)],
        "n": [(-4.25, -2.35), (0, -2.6), (4.25, -2.35), (4.25, 2.35)],
    }

    def __init__(
        self,
        namen: tuple[str, str] = ("A", "B"),
        omega: str = r"\Omega",
        elemente: Mapping[str, Iterable[str]] | None = None,
    ) -> None:
        super().__init__()
        r, d = self.RADIUS, self.ABSTAND
        mitte_a, mitte_b = np.array([-d, 0, 0]), np.array([d, 0, 0])
        w = math.atan2(math.sqrt(r * r - d * d), d)  # Winkel der Schnittpunkte bezüglich A

        def bogen(mitte: np.ndarray, von: float, bis: float, schritte: int = 48) -> list[np.ndarray]:
            return [mitte + r * np.array([math.cos(x), math.sin(x), 0])
                    for x in np.linspace(von, bis, schritte + 1)]

        b2, h2 = self.BREITE / 2, self.HOEHE / 2
        umriss = {
            "ab": bogen(mitte_a, -w, w) + bogen(mitte_b, PI - w, PI + w),
            "a": bogen(mitte_a, w, 2 * PI - w, 72) + bogen(mitte_b, PI + w, PI - w),
            "b": bogen(mitte_b, -(PI - w), PI - w, 72) + bogen(mitte_a, w, -w),
            "n": [np.array(p) for p in ((-b2, 0, 0), (-b2, -h2, 0), (b2, -h2, 0), (b2, h2, 0), (-b2, h2, 0),
                                        (-b2, 0, 0), (-d - r, 0, 0))]
            + bogen(mitte_a, PI, w, 40) + bogen(mitte_b, PI - w, -(PI - w), 72) + bogen(mitte_a, -w, -PI, 40)
            + [np.array((-b2, 0, 0))],
        }
        self.flaechen = {
            key: VMobject(stroke_width=0, fill_color=t.HERVOR, fill_opacity=0).set_points_as_corners(punkte)
            for key, punkte in umriss.items()
        }
        linie = {"color": t.TEXT, "stroke_width": 3}
        self.rahmen = Rectangle(width=self.BREITE, height=self.HOEHE, **linie)
        self.kreise = {
            namen[0]: Circle(radius=r, **linie).move_to(mitte_a),
            namen[1]: Circle(radius=r, **linie).move_to(mitte_b),
        }
        self.namen = {
            namen[0]: formel(namen[0], groesse=68).move_to([-d - 2.0, 1.9, 0]),
            namen[1]: formel(namen[1], groesse=68).move_to([d + 2.0, 1.9, 0]),
            "omega": formel(omega, groesse=56).move_to([-b2 + 0.5, h2 - 0.5, 0]),
        }
        self.elemente: dict[str, VGroup] = {}
        for key, liste in (elemente or {}).items():
            self.elemente[key] = VGroup(*[
                formel(e, groesse=68).move_to([x, y, 0]) for e, (x, y) in zip(liste, self._ORTE[key])
            ])
        self.add(*self.flaechen.values(), self.rahmen, *self.kreise.values(), *self.namen.values(),
                 *self.elemente.values())

    def aufbau(self, mit_elementen: bool = False) -> list[Animation]:
        """Rechteck und Kreise werden gezeichnet, die Namen erscheinen; die Elemente nur auf Wunsch."""
        schritte = [Create(self.rahmen), *[Create(k) for k in self.kreise.values()],
                    *[FadeIn(n, scale=0.6) for n in self.namen.values()]]
        if not mit_elementen:
            for gruppe in self.elemente.values():
                gruppe.set_opacity(0)
        else:
            schritte += [FadeIn(g) for g in self.elemente.values()]
        return schritte

    def zeige_elemente(self, *flaechen: str) -> Animation:
        """Die Elemente der genannten Teilflächen (ohne Angabe: aller) erscheinen."""
        flaechen = flaechen or tuple(self.elemente)
        return LaggedStart(*[
            e.animate.set_opacity(1) for key in flaechen for e in self.elemente.get(key, [])
        ], lag_ratio=0.12)

    def markiere(self, *flaechen: str, farbe: str = t.HERVOR, deckkraft: float = 0.5) -> Animation:
        """Füllt die genannten Teilflächen; Elemente außerhalb treten zurück. Ohne Angabe: Grundzustand."""
        schritte = []
        for key, flaeche in self.flaechen.items():
            an = key in flaechen
            schritte.append(flaeche.animate.set_fill(farbe, opacity=deckkraft if an else 0))
            for e in self.elemente.get(key, []):
                if e.get_fill_opacity() > 0:
                    schritte.append(e.animate.set_color(t.TEXT if an or not flaechen else t.TEXT_SCHWACH))
        return AnimationGroup(*schritte)

    def schicht(self, *flaechen: str, farbe: str, deckkraft: float = 0.35) -> VGroup:
        """Durchsichtige Farbschicht über den Teilflächen (zum Einblenden); Schichten addieren sich sichtbar."""
        return VGroup(*[
            self.flaechen[key].copy().set_fill(farbe, opacity=deckkraft) for key in flaechen
        ])

    def ort(self, flaeche: str) -> np.ndarray:
        """Mitte einer Teilfläche (für welle und Pfeile)."""
        x, y = {"a": (-2.3, 0), "ab": (0, 0), "b": (2.3, 0), "n": (-4.0, -2.3)}[flaeche]
        return self.rahmen.get_center() + self.rahmen.width / self.BREITE * np.array([x, y, 0])


def feldnummer(nr: int, groesse: float = 30, farbe: str = t.TEXT_LEISE) -> VGroup:
    """Nummer eines Feldes im Baumdiagramm wie ① auf der Website: Ziffer im Kreis."""
    ziffer = text(str(nr), groesse=groesse, farbe=farbe, gewicht=SEMIBOLD)
    kreis = Circle(radius=0.5 * groesse / 48 + 0.07 * len(str(nr)), color=farbe, stroke_width=2.5).move_to(ziffer)
    return VGroup(kreis, ziffer)


class Baumdiagramm(VGroup):
    """Zweistufiges Baumdiagramm zu zwei Ereignissen A und B, aufgebaut wie auf der Website.

    Äste und Pfadenden heißen nach ihrem Pfad: "A" und "nA" (erste Stufe), "AB", "AnB", "nAB" und
    "nAnB" (zweite Stufe und Pfadenden). An jedem Ast steht seine Wahrscheinlichkeit, rechts neben
    jedem Pfadende das Produkt.

    luecken: Felder (Nummern 1 bis 10 wie auf der Website), deren Wert noch fehlt; dort steht die
    Feldnummer, bis fuelle() den Wert einsetzt.
    """

    PFADE = ("AB", "AnB", "nAB", "nAnB")
    # Feldnummern wie auf der Website: 1–6 die Äste, 7–10 die Pfadenden.
    FELDER = {
        1: ("ast", "A"), 2: ("ast", "nA"), 3: ("ast", "AB"), 4: ("ast", "AnB"), 5: ("ast", "nAB"),
        6: ("ast", "nAnB"), 7: ("ende", "AB"), 8: ("ende", "AnB"), 9: ("ende", "nAB"), 10: ("ende", "nAnB"),
    }

    def __init__(
        self,
        pa: float,
        pba: float,
        pbna: float,
        breite: float = t.BUEHNE_BREITE,
        hoehe: float = 4.3,
        luecken: tuple[int, ...] = (),
    ) -> None:
        super().__init__()
        aeste = {"A": pa, "nA": 1 - pa, "AB": pba, "AnB": 1 - pba, "nAB": pbna, "nAnB": 1 - pbna}
        hoehen = {"A": 0.75, "nA": 0.25, "AB": 0.875, "AnB": 0.625, "nAB": 0.375, "nAnB": 0.125}
        namen = {"A": "A", "nA": r"\overline{A}", "AB": "B", "AnB": r"\overline{B}", "nAB": "B", "nAnB": r"\overline{B}"}
        orte = {"": np.array([0, hoehe / 2, 0])}
        for ast, anteil in hoehen.items():
            orte[ast] = np.array([(0.36 if ast in ("A", "nA") else 0.72) * breite, anteil * hoehe, 0])

        self.wurzel = Dot(orte[""], radius=0.07, color=t.ACHSE)
        self.kanten, self.werte, self.kreise, self.namen, self.enden = {}, {}, {}, {}, {}
        for ast, p in aeste.items():
            start, ziel = orte[self._vorgaenger(ast)], orte[ast]
            richtung = (ziel - start) / np.linalg.norm(ziel - start)
            aussen = np.array([-richtung[1], richtung[0], 0]) * (1 if richtung[1] > 0 else -1)
            self.kanten[ast] = Line(start, ziel, color=t.ACHSE, stroke_width=3)
            self.werte[ast] = formel(_zahl(p), groesse=38).move_to((start + ziel) / 2 + 0.38 * aussen)
            self.kreise[ast] = Circle(
                radius=0.36, stroke_color=t.ACHSE, stroke_width=3, fill_color=t.FELD, fill_opacity=1,
            ).move_to(ziel).set_z_index(1)
            self.namen[ast] = formel(namen[ast], groesse=36).move_to(ziel).set_z_index(2)
        for pfad in self.PFADE:
            produkt = aeste[self._vorgaenger(pfad)] * aeste[pfad]
            self.enden[pfad] = formel(_zahl(produkt), groesse=42).next_to(self.kreise[pfad], RIGHT, buff=0.3)
        # Offene Felder: Die Nummer steht an der Stelle des Werts. Der Wert gehört unsichtbar zum Baum, damit er
        # beim Einpassen mitwandert, und wird erst mit fuelle() sichtbar.
        self.nummern: dict[int, VGroup] = {}
        for nr in luecken:
            art, name = self.FELDER[nr]
            wert = self.werte[name] if art == "ast" else self.enden[name]
            marke = feldnummer(nr)
            if art == "ast":
                marke.move_to(wert)
            else:
                marke.next_to(self.kreise[name], RIGHT, buff=0.3)
            self.nummern[nr] = marke
            wert.set_opacity(0)
        self.add(
            *self.kanten.values(), self.wurzel, *self.kreise.values(), *self.namen.values(),
            *[self.feld(nr) for nr in self.FELDER], *[self.wert(nr) for nr in luecken],
        )

    def wert(self, nr: int) -> MathTex:
        """Der Wert eines Feldes, auch wenn er noch nicht eingesetzt ist."""
        art, name = self.FELDER[nr]
        return self.werte[name] if art == "ast" else self.enden[name]

    def feld(self, nr: int) -> Mobject:
        """Was im Feld gerade zu sehen ist: die Nummer, solange es offen ist, sonst der Wert."""
        return self.nummern.get(nr) or self.wert(nr)

    def fuelle(self, nr: int, quelle: Mobject | None = None, farbe: str = t.HERVOR) -> Animation:
        """Setzt den Wert in ein offenes Feld ein; mit quelle wandert er sichtbar aus der Rechnung dorthin."""
        marke, wert = self.nummern.pop(nr), self.wert(nr)
        self.remove(marke)
        wert.set_opacity(1).set_color(farbe)
        ankunft = TransformFromCopy(quelle, wert) if quelle is not None else FadeIn(wert, scale=1.4)
        return AnimationGroup(FadeOut(marke, scale=0.6), ankunft)

    @staticmethod
    def _vorgaenger(ast: str) -> str:
        if ast in ("A", "nA"):
            return ""
        return "nA" if ast.startswith("n") else "A"

    def aufbau(self) -> list[Animation]:
        """Der Baum wächst von links nach rechts, ein Lichtpunkt läuft den obersten Pfad entlang."""

        def stufe(aeste: tuple[str, ...]) -> Animation:
            return AnimationGroup(
                *[Create(self.kanten[ast]) for ast in aeste],
                *[FadeIn(self.feld(nr)) for nr, (art, name) in self.FELDER.items() if art == "ast" and name in aeste],
                *[FadeIn(VGroup(self.kreise[ast], self.namen[ast]), scale=0.6) for ast in aeste],
            )

        spur = VMobject().set_points_as_corners(
            [self.kanten["A"].get_start(), self.kanten["A"].get_end(), self.kanten["AB"].get_end()]
        )
        enden = FadeIn(VGroup(*[self.feld(nr) for nr in range(7, 11)]), shift=0.2 * RIGHT)
        return [
            FadeIn(self.wurzel),
            LaggedStart(stufe(("A", "nA")), stufe(self.PFADE), enden, lag_ratio=0.6),
            lichtpunkt(spur),
        ]

    def markiere(
        self, aeste: Mapping[str, str] | None = None, enden: Mapping[str, str] | None = None, knoten: bool = True,
    ) -> Animation:
        """Färbt Äste (mit ihrem Wert) und Pfadenden, jeweils Name → Farbe; alles Übrige tritt zurück.

        Ohne Angaben kehrt der Baum in den Grundzustand zurück.
        knoten: die Kreise am Ende gefärbter Äste mitfärben; ohne, wenn nur die Werte verglichen werden.
        Offene Felder behalten ihre Nummer; ist ihr Ast oder Pfadende markiert, nimmt die Nummer die Farbe an.
        """
        aeste, enden = aeste or {}, enden or {}
        ruhig = t.TEXT_LEISE if aeste or enden else t.TEXT
        schritte = []
        for ast in self.kanten:
            farbe = aeste.get(ast)
            schritte += [
                self.kanten[ast].animate.set_stroke(farbe or t.ACHSE, width=5 if farbe else 3),
                self.kreise[ast].animate.set_stroke((farbe if knoten else None) or enden.get(ast) or t.ACHSE),
            ]
        for nr, (art, name) in self.FELDER.items():
            farbe = (aeste if art == "ast" else enden).get(name)
            offen = nr in self.nummern
            schritte.append(self.feld(nr).animate.set_color(farbe or (t.TEXT_LEISE if offen else ruhig)))
        return AnimationGroup(*schritte)

    def betone(self, *aeste: str) -> Animation:
        """Die Knoten am Ende der genannten Äste pulsieren kurz."""
        return AnimationGroup(*[
            teil.animate(rate_func=rate_functions.there_and_back).scale(1.35)
            for ast in aeste for teil in (self.kreise[ast], self.namen[ast])
        ])


class BaumAllgemein(VGroup):
    """Baumdiagramm beliebiger Form wie baumdiagramm-allgemein.html auf der Website: von links nach rechts,
    benannte Ausgänge, beliebig viele Äste je Knoten, Pfade dürfen früher enden.

    baum: verschachtelte Liste von (Name, Kinder), etwa [("B", [("R", []), ("V", [])]), ("Z", [])].
    Ein Pfad heißt nach seinen Ausgängen ("B", "BV", "Z"); Ast und Pfadende tragen diesen Namen.
    werte: Pfad → (Astwert, Pfadendwert) als TeX, None für unbekannt. Pfadendwerte stehen nur an Blättern.
    felder: Feldnummer → ("ast" | "ende", Pfad) für offene Felder; dort steht die Nummer, bis fuelle() den Wert
    einsetzt. Alle Werte sind zu Beginn unsichtbar: zeige() trägt Gegebenes ein, nummern() blendet die Felder ein.
    """

    def __init__(
        self,
        baum: list,
        werte: Mapping[str, tuple[str | None, str | None]],
        felder: Mapping[int, tuple[str, str]] | None = None,
        breite: float = t.BUEHNE_BREITE,
        hoehe: float = 4.3,
        namen: Mapping[str, str] | None = None,
    ) -> None:
        super().__init__()
        self.felder = dict(felder or {})
        # Ausgänge heißen im Pfad mit einem Zeichen; namen gibt ihnen eine andere Aufschrift, etwa {"g": r"\overline{G}"}.
        aufschrift = dict(namen or {})
        tiefe = self._tiefe(baum)
        blaetter: list[str] = []
        self.kinder: dict[str, list[str]] = {"": []}
        self._sammle(baum, "", blaetter)
        dx = 0.72 * breite / tiefe
        orte: dict[str, np.ndarray] = {}
        for i, blatt in enumerate(blaetter):
            y = hoehe * (1 - i / max(len(blaetter) - 1, 1))
            orte[blatt] = np.array([len(blatt) * dx, y, 0])

        def ort(pfad: str) -> np.ndarray:
            if pfad not in orte:
                kinder = [ort(k) for k in self.kinder[pfad]]
                orte[pfad] = np.array([len(pfad) * dx, np.mean([k[1] for k in kinder]), 0])
            return orte[pfad]

        ort("")
        self.wurzel = Dot(orte[""], radius=0.07, color=t.ACHSE)
        self.kanten, self.kreise, self.namen, self.werte, self.enden = {}, {}, {}, {}, {}
        for pfad in [p for p in orte if p]:
            start, ziel = orte[pfad[:-1]], orte[pfad]
            richtung = (ziel - start) / np.linalg.norm(ziel - start)
            # Werte über dem Ast, nur beim untersten Ast eines Knotens darunter
            unterster = self.kinder[pfad[:-1]][-1] == pfad
            aussen = np.array([-richtung[1], richtung[0], 0]) * (-1 if unterster else 1)
            self.kanten[pfad] = Line(start, ziel, color=t.ACHSE, stroke_width=3)
            self.kreise[pfad] = Circle(
                radius=0.34, stroke_color=t.ACHSE, stroke_width=3, fill_color=t.FELD, fill_opacity=1,
            ).move_to(ziel).set_z_index(1)
            self.namen[pfad] = formel(aufschrift.get(pfad[-1], pfad[-1]), groesse=34).move_to(ziel).set_z_index(2)
            ast, ende = werte.get(pfad, (None, None))
            self.werte[pfad] = formel(ast or "0", groesse=34).move_to((start + ziel) / 2 + 0.34 * aussen)
            if not self.kinder.get(pfad):
                self.enden[pfad] = formel(ende or "0", groesse=38).next_to(self.kreise[pfad], RIGHT, buff=0.25)
        for wert in (*self.werte.values(), *self.enden.values()):
            wert.set_opacity(0)
        self.nummern_: dict[int, VGroup] = {}
        for nr, (art, pfad) in self.felder.items():
            marke = feldnummer(nr, groesse=26)
            if art == "ast":
                marke.move_to(self.werte[pfad])
            else:
                marke.next_to(self.kreise[pfad], RIGHT, buff=0.25)
            self.nummern_[nr] = marke.set_opacity(0)
        self._nummern_sichtbar = False
        # Die Nummern gehören unsichtbar zum Baum, damit sie beim Einpassen mitwandern.
        self.add(
            *self.kanten.values(), self.wurzel, *self.kreise.values(), *self.namen.values(),
            *self.werte.values(), *self.enden.values(), *self.nummern_.values(),
        )

    @classmethod
    def _tiefe(cls, baum: list) -> int:
        return 1 + max((cls._tiefe(kinder) for _, kinder in baum if kinder), default=0)

    def _sammle(self, baum: list, vor: str, blaetter: list[str]) -> None:
        for name, kinder in baum:
            pfad = vor + name
            self.kinder.setdefault(vor, []).append(pfad)
            self.kinder[pfad] = []
            if kinder:
                self._sammle(kinder, pfad, blaetter)
            else:
                blaetter.append(pfad)

    def wert(self, art: str, pfad: str) -> MathTex:
        """Der Wert eines Astes oder Pfadendes, auch wenn er noch unsichtbar ist."""
        return self.werte[pfad] if art == "ast" else self.enden[pfad]

    def aufbau(self) -> list[Animation]:
        """Der Baum wächst Stufe für Stufe von links nach rechts, ohne Werte."""
        stufen = sorted({len(p) for p in self.kanten})
        return [
            FadeIn(self.wurzel),
            LaggedStart(*[
                AnimationGroup(*[
                    AnimationGroup(Create(self.kanten[p]), FadeIn(VGroup(self.kreise[p], self.namen[p]), scale=0.6))
                    for p in self.kanten if len(p) == stufe
                ])
                for stufe in stufen
            ], lag_ratio=0.7),
        ]

    def zeige(self, art: str, pfad: str, quelle: Mobject | None = None, farbe: str = t.HERVOR) -> Animation:
        """Trägt einen gegebenen Wert ein; mit quelle wandert er sichtbar dorthin (etwa aus dem Wortlaut)."""
        wert = self.wert(art, pfad)
        wert.set_opacity(1).set_color(farbe)
        return TransformFromCopy(quelle, wert) if quelle is not None else FadeIn(wert, scale=1.4)

    def nummern(self) -> Animation:
        """Blendet die Nummern der offenen Felder ein."""
        self._nummern_sichtbar = True
        schritte = []
        for marke in self.nummern_.values():
            ziel = marke.copy()
            ziel[0].set_stroke(opacity=1)
            ziel[1].set_fill(opacity=1)
            schritte.append(Transform(marke, ziel))
        return LaggedStart(*schritte, lag_ratio=0.1)

    def fuelle(self, nr: int, quelle: Mobject | None = None, farbe: str = t.HERVOR) -> Animation:
        """Setzt den Wert in ein offenes Feld ein; mit quelle wandert er aus der Rechnung dorthin."""
        marke = self.nummern_.pop(nr)
        self.remove(marke)
        wert = self.wert(*self.felder[nr])
        wert.set_opacity(1).set_color(farbe)
        ankunft = TransformFromCopy(quelle, wert) if quelle is not None else FadeIn(wert, scale=1.4)
        return AnimationGroup(FadeOut(marke, scale=0.6), ankunft)

    def _sichtbar(self, wert: Mobject) -> bool:
        return wert.get_fill_opacity() > 0

    def markiere(
        self, aeste: Mapping[str, str] | None = None, enden: Mapping[str, str] | None = None,
    ) -> Animation:
        """Färbt Äste (mit Knoten und Wert) und Pfadenden, jeweils Pfad → Farbe; alles Übrige tritt zurück.

        Ohne Angaben kehrt der Baum in den Grundzustand zurück. Offene Felder nehmen die Farbe ihres Astes an.
        """
        aeste, enden = aeste or {}, enden or {}
        ruhig = t.TEXT_LEISE if aeste or enden else t.TEXT
        schritte = []
        for pfad in self.kanten:
            farbe = aeste.get(pfad)
            schritte += [
                self.kanten[pfad].animate.set_stroke(farbe or t.ACHSE, width=5 if farbe else 3),
                self.kreise[pfad].animate.set_stroke(farbe or enden.get(pfad) or t.ACHSE),
            ]
            if self._sichtbar(self.werte[pfad]):
                schritte.append(self.werte[pfad].animate.set_color(farbe or ruhig))
        for pfad, wert in self.enden.items():
            if self._sichtbar(wert):
                schritte.append(wert.animate.set_color(enden.get(pfad) or ruhig))
        for nr, marke in self.nummern_.items() if self._nummern_sichtbar else ():
            art, pfad = self.felder[nr]
            farbe = (aeste if art == "ast" else enden).get(pfad)
            schritte.append(marke.animate.set_color(farbe or t.TEXT_LEISE))
        return AnimationGroup(*schritte)

    def betone(self, *pfade: str) -> Animation:
        """Die Knoten am Ende der genannten Äste pulsieren kurz."""
        return AnimationGroup(*[
            teil.animate(rate_func=rate_functions.there_and_back).scale(1.35)
            for pfad in pfade for teil in (self.kreise[pfad], self.namen[pfad])
        ])


class VierFelderTafel(VGroup):
    """Vier-Felder-Tafel wie im Training: erstes Ereignis (A) in den Spalten, zweites (B) in den Zeilen,
    Summen in der letzten Spalte und Zeile.

    innen: die vier inneren Wahrscheinlichkeiten in der Reihenfolge der Feldnummern
    ① A∩B, ② A∩B̄, ③ Ā∩B, ④ Ā∩B̄; die Ränder ⑤ P(A), ⑥ P(Ā), ⑦ P(B), ⑧ P(B̄) ergeben sich daraus.
    namen: Aufschriften der beiden Ereignisse, etwa ("I", "T").
    luecken: Felder, deren Wert noch fehlt; dort steht die Feldnummer, bis fuelle() den Wert einsetzt.
    """

    # Feldnummer → (Zeile, Spalte) im Inneren der Tafel ohne Kopf; Zeile 2 und Spalte 2 sind die Summen.
    FELDER = {1: (0, 0), 2: (1, 0), 3: (0, 1), 4: (1, 1), 5: (2, 0), 6: (2, 1), 7: (0, 2), 8: (1, 2)}

    def __init__(
        self,
        innen: tuple[float, float, float, float],
        namen: tuple[str, str] = ("A", "B"),
        luecken: tuple[int, ...] = (),
        groesse: float = 44,
        breite: float = 1.9,
        hoehe: float = 1.0,
    ) -> None:
        super().__init__()
        i1, i2, i3, i4 = innen
        werte = {1: i1, 2: i2, 3: i3, 4: i4, 5: i1 + i2, 6: i3 + i4, 7: i1 + i3, 8: i2 + i4}
        kopfbreite = 1.1 * groesse / 42
        a, b = namen
        # Mitte einer Zelle; Zeile/Spalte -1 ist der Kopf.
        def ort(z: int, s: int) -> np.ndarray:
            x = kopfbreite / 2 if s < 0 else kopfbreite + (s + 0.5) * breite
            return np.array([x, -(z + 1) * hoehe, 0])

        self.koepfe = {
            "A": formel(a, groesse=groesse).move_to(ort(-1, 0)),
            "nA": formel(rf"\overline{{{a}}}", groesse=groesse).move_to(ort(-1, 1)),
            "B": formel(b, groesse=groesse).move_to(ort(0, -1)),
            "nB": formel(rf"\overline{{{b}}}", groesse=groesse).move_to(ort(1, -1)),
        }
        self.summen = VGroup(
            formel(r"\Sigma", groesse=groesse, farbe=t.TEXT_LEISE).move_to(ort(-1, 2)),
            formel(r"\Sigma", groesse=groesse, farbe=t.TEXT_LEISE).move_to(ort(2, -1)),
        )
        self.eins = formel("1", groesse=groesse).move_to(ort(2, 2))
        self.werte = {nr: formel(_zahl(round(w, 6)), groesse=groesse).move_to(ort(*self.FELDER[nr]))
                      for nr, w in werte.items()}
        gesamt_x, gesamt_y = kopfbreite + 3 * breite, 4 * hoehe
        oben, links = hoehe / 2, 0  # Oberkante der Kopfzeile
        self.linien = VGroup(
            Line([links, oben - hoehe, 0], [gesamt_x, oben - hoehe, 0]),
            Line([kopfbreite, oben, 0], [kopfbreite, oben - gesamt_y, 0]),
        ).set_stroke(t.ACHSE, width=2.5)
        # leisere Linien vor den Summen
        self.summenlinien = VGroup(
            Line([links, oben - 3 * hoehe, 0], [gesamt_x, oben - 3 * hoehe, 0]),
            Line([kopfbreite + 2 * breite, oben, 0], [kopfbreite + 2 * breite, oben - 4 * hoehe, 0]),
        ).set_stroke(t.ACHSE, width=2, opacity=0.5)
        self.nummern: dict[int, VGroup] = {}
        for nr in luecken:
            self.nummern[nr] = feldnummer(nr, groesse=groesse * 0.75).move_to(self.werte[nr])
            # Der Wert gehört unsichtbar zur Tafel, damit er beim Einpassen mitwandert.
            self.werte[nr].set_opacity(0)
        self.add(
            self.linien, self.summenlinien, *self.koepfe.values(), self.summen, self.eins,
            *self.werte.values(), *self.nummern.values(),
        )

    def wert(self, nr: int) -> MathTex:
        """Der Wert eines Feldes, auch wenn er noch nicht eingesetzt ist."""
        return self.werte[nr]

    def feld(self, nr: int) -> Mobject:
        """Was im Feld gerade zu sehen ist: die Nummer, solange es offen ist, sonst der Wert."""
        return self.nummern.get(nr) or self.werte[nr]

    def aufbau(self) -> list[Animation]:
        """Linien und Köpfe entstehen, dann die Felder Spalte für Spalte."""
        spalten = [(1, 2, 5), (3, 4, 6), (7, 8)]
        return [
            AnimationGroup(Create(self.linien), Create(self.summenlinien)),
            FadeIn(VGroup(*self.koepfe.values(), self.summen)),
            LaggedStart(
                *[FadeIn(VGroup(*[self.feld(nr) for nr in spalte]), shift=0.15 * DOWN) for spalte in spalten],
                FadeIn(self.eins, shift=0.15 * DOWN),
                lag_ratio=0.3,
            ),
        ]

    def fuelle(self, nr: int, quelle: Mobject | None = None, farbe: str = t.HERVOR) -> Animation:
        """Setzt den Wert in ein offenes Feld ein; mit quelle wandert er sichtbar aus der Rechnung dorthin."""
        marke, wert = self.nummern.pop(nr), self.werte[nr]
        self.remove(marke)
        wert.set_opacity(1).set_color(farbe)
        ankunft = TransformFromCopy(quelle, wert) if quelle is not None else FadeIn(wert, scale=1.4)
        return AnimationGroup(FadeOut(marke, scale=0.6), ankunft)

    def markiere(self, felder: Mapping[int, str] | None = None, koepfe: Mapping[str, str] | None = None) -> Animation:
        """Färbt Felder (Nummer → Farbe) und Köpfe ("A", "nA", "B", "nB" → Farbe); alle übrigen Werte treten zurück.

        Ohne Angaben kehrt die Tafel in den Grundzustand zurück. Offene Felder behalten ihre Nummer;
        ist das Feld markiert, nimmt die Nummer die Farbe an.
        """
        felder, koepfe = felder or {}, koepfe or {}
        ruhig = t.TEXT_LEISE if felder else t.TEXT
        schritte = [self.eins.animate.set_color(ruhig)]
        for nr in self.FELDER:
            offen = nr in self.nummern
            schritte.append(self.feld(nr).animate.set_color(felder.get(nr) or (t.TEXT_LEISE if offen else ruhig)))
        for name, kopf in self.koepfe.items():
            schritte.append(kopf.animate.set_color(koepfe.get(name, t.TEXT)))
        return AnimationGroup(*schritte)

    def betone(self, *felder: int) -> Animation:
        """Die genannten Felder pulsieren kurz."""
        return AnimationGroup(*[
            self.feld(nr).animate(rate_func=rate_functions.there_and_back).scale(1.3) for nr in felder
        ])


class Verteilungstabelle(VGroup):
    """Wahrscheinlichkeitsverteilung einer Zufallsgröße als Tabelle wie auf der Website: links die Kopfspalte,
    oben die Werte x_i, darunter P(X = x_i), getrennt durch Linien.

    werte, wkt: TeX je Spalte; None lässt die Zelle leer (etwa, bis setze() den Wert aus der Rechnung bringt).
    Eine Unbekannte steht als Buchstabe in der Zelle ("y", "a-1") und lässt sich mit farben einfärben.
    spaltenbreite: Mindestbreite einer Spalte, etwa wenn unter den Spalten Beschriftungen stehen.
    """

    def __init__(
        self,
        werte: Iterable[str | None],
        wkt: Iterable[str | None],
        name: str = "X",
        groesse: float = 42,
        farben: Mapping[tuple[int, int], str] | None = None,
        spaltenbreite: float = 0,
    ) -> None:
        super().__init__()
        werte, wkt = list(werte), list(wkt)
        self._groesse = groesse
        zeilen = (werte, wkt)
        kopf = (formel("x_i", groesse=groesse), formel(f"P({name}=x_i)", groesse=groesse))
        proben = [formel(tex, groesse=groesse) for zeile in zeilen for tex in zeile if tex is not None]
        breite = max([p.width for p in proben] + [formel("0{,}00", groesse=groesse).width]) + 0.55
        breite = max(breite, spaltenbreite)
        hoehe = 0.95 * groesse / 42
        kopfbreite = max(k.width for k in kopf) + 0.5
        n = len(werte)
        self._orte = [[np.array([kopfbreite + (j + 0.5) * breite, -z * hoehe, 0]) for j in range(n)] for z in range(2)]
        for z, k in enumerate(kopf):
            k.move_to([kopfbreite / 2, -z * hoehe, 0])
        gesamt = kopfbreite + n * breite
        self.linien = VGroup(
            Line([0, -hoehe / 2, 0], [gesamt, -hoehe / 2, 0]),
            Line([kopfbreite, hoehe / 2, 0], [kopfbreite, -1.5 * hoehe, 0]),
            *[Line([kopfbreite + j * breite, hoehe / 2, 0], [kopfbreite + j * breite, -1.5 * hoehe, 0])
              for j in range(1, n)],
        ).set_stroke(t.ACHSE, width=2)
        for linie in self.linien[2:]:
            linie.set_stroke(opacity=0.45)
        self.kopf = VGroup(*kopf)
        # Unsichtbare Marken der Zellmitten: Sie wandern beim Einpassen mit, setze() legt neue Werte dorthin.
        self._marken = [[Dot(ort, radius=0.001).set_opacity(0) for ort in zeile] for zeile in self._orte]
        self.zellen: dict[tuple[int, int], Mobject] = {}
        farben = dict(farben or {})
        for z, zeile in enumerate(zeilen):
            for j, tex in enumerate(zeile):
                if tex is None:
                    zelle = Dot(radius=0.001).set_opacity(0)
                else:
                    zelle = formel(tex, groesse=groesse, farbe=farben.get((z, j), t.TEXT))
                self.zellen[(z, j)] = zelle.move_to(self._orte[z][j])
        self._linie_breite = self.linien[0].width
        self.add(self.linien, self.kopf, *[m for zeile in self._marken for m in zeile], *self.zellen.values())

    def _massstab(self) -> float:
        return self.linien[0].width / self._linie_breite

    def zelle(self, z: int, j: int) -> Mobject:
        """Zelle in Zeile z (0: Werte, 1: Wahrscheinlichkeiten) und Spalte j (ab 0)."""
        return self.zellen[(z, j)]

    def spalte(self, j: int) -> VGroup:
        return VGroup(self.zelle(0, j), self.zelle(1, j))

    def aufbau(self) -> list[Animation]:
        """Linien und Kopf entstehen, dann die Spalten von links nach rechts."""
        n = len(self._orte[0])
        return [
            Create(self.linien),
            FadeIn(self.kopf),
            LaggedStart(*[FadeIn(self.spalte(j), shift=0.15 * DOWN) for j in range(n)], lag_ratio=0.25),
        ]

    def setze(self, z: int, j: int, tex: str, farbe: str = t.TEXT, quelle: Mobject | None = None) -> Animation:
        """Ersetzt eine Zelle; mit quelle wandert der Wert sichtbar aus der Rechnung dorthin."""
        alt = self.zellen[(z, j)]
        neu = formel(tex, groesse=self._groesse, farbe=farbe).scale(self._massstab())
        neu.move_to(self._marken[z][j])
        self.remove(alt)
        self.zellen[(z, j)] = neu
        self.add(neu)
        ankunft = TransformFromCopy(quelle, neu) if quelle is not None else FadeIn(neu, scale=1.3)
        return AnimationGroup(FadeOut(alt, scale=0.6), ankunft)

    def faerbe(self, zellen: Mapping[tuple[int, int], str]) -> Animation:
        """Färbt Zellen, (Zeile, Spalte) → Farbe."""
        return AnimationGroup(*[self.zelle(z, j).animate.set_color(farbe) for (z, j), farbe in zellen.items()])

    def betone(self, *spalten: int) -> Animation:
        """Die genannten Spalten pulsieren kurz."""
        return AnimationGroup(*[
            self.spalte(j).animate(rate_func=rate_functions.there_and_back).scale(1.2) for j in spalten
        ])


class Wertetabelle(VGroup):
    """Wertetabelle einer Funktion wie im Training: oben x, darunter f(x), links die Kopfspalte, getrennt durch Linien.

    werte, funktionswerte: TeX je Spalte; None lässt eine Zelle leer (Lücke), bis setze() den Wert bringt.
    name: Kopf der zweiten Zeile, etwa "g(x)".
    bogen() setzt die Änderung von Spalte zu Spalte als Bogen über die x-Zeile oder unter die Funktionswerte.
    """

    def __init__(
        self,
        werte: Iterable[str],
        funktionswerte: Iterable[str | None],
        name: str = "f(x)",
        groesse: float = 42,
        spaltenbreite: float = 0,
    ) -> None:
        super().__init__()
        werte, funktionswerte = list(werte), list(funktionswerte)
        self._groesse = groesse
        zeilen = (werte, funktionswerte)
        kopf = (formel("x", groesse=groesse), formel(name, groesse=groesse))
        proben = [formel(tex, groesse=groesse) for zeile in zeilen for tex in zeile if tex is not None]
        breite = max([p.width for p in proben] + [formel("-10", groesse=groesse).width]) + 0.45
        breite = max(breite, spaltenbreite)
        hoehe = 0.95 * groesse / 42
        kopfbreite = max(k.width for k in kopf) + 0.5
        n = len(werte)
        self._hoehe = hoehe
        orte = [[np.array([kopfbreite + (j + 0.5) * breite, -z * hoehe, 0]) for j in range(n)] for z in range(2)]
        for z, k in enumerate(kopf):
            k.move_to([kopfbreite / 2, -z * hoehe, 0])
        gesamt = kopfbreite + n * breite
        self.linien = VGroup(
            Line([0, -hoehe / 2, 0], [gesamt, -hoehe / 2, 0]),
            Line([kopfbreite, hoehe / 2, 0], [kopfbreite, -1.5 * hoehe, 0]),
            *[Line([kopfbreite + j * breite, hoehe / 2, 0], [kopfbreite + j * breite, -1.5 * hoehe, 0])
              for j in range(1, n)],
        ).set_stroke(t.ACHSE, width=2)
        for linie in self.linien[2:]:
            linie.set_stroke(opacity=0.45)
        self.kopf = VGroup(*kopf)
        # Unsichtbare Marken: Zellmitten sowie Ober- und Unterkante der Tabelle; sie wandern beim Einpassen mit.
        self._marken = [[Dot(ort, radius=0.001).set_opacity(0) for ort in zeile] for zeile in orte]
        self._kanten = VGroup(
            Dot([0, hoehe / 2, 0], radius=0.001).set_opacity(0),
            Dot([0, -1.5 * hoehe, 0], radius=0.001).set_opacity(0),
        )
        self.zellen: dict[tuple[int, int], Mobject] = {}
        for z, zeile in enumerate(zeilen):
            for j, tex in enumerate(zeile):
                zelle = Dot(radius=0.001).set_opacity(0) if tex is None else formel(tex, groesse=groesse)
                self.zellen[(z, j)] = zelle.move_to(orte[z][j])
        self._linie_breite = self.linien[0].width
        self.add(self.linien, self.kopf, self._kanten, *[m for zeile in self._marken for m in zeile],
                 *self.zellen.values())

    def _massstab(self) -> float:
        return self.linien[0].width / self._linie_breite

    def zelle(self, z: int, j: int) -> Mobject:
        """Zelle in Zeile z (0: x, 1: Funktionswert) und Spalte j (ab 0)."""
        return self.zellen[(z, j)]

    def spalte(self, j: int) -> VGroup:
        return VGroup(self.zelle(0, j), self.zelle(1, j))

    def aufbau(self) -> list[Animation]:
        """Linien und Kopf entstehen, dann die Spalten von links nach rechts."""
        n = len(self._marken[0])
        return [
            Create(self.linien),
            FadeIn(self.kopf),
            LaggedStart(*[FadeIn(self.spalte(j), shift=0.15 * DOWN) for j in range(n)], lag_ratio=0.25),
        ]

    def bogen(self, j: int, tex: str, farbe: str = t.TEXT, oben: bool = True, bis: int | None = None) -> VGroup:
        """Bogen von Spalte j zu Spalte bis (sonst j + 1) mit der Änderung tex, etwa "+2".

        oben: über der x-Zeile (Schritt in x), sonst unter den Funktionswerten (Änderung von f(x)).
        """
        bis = j + 1 if bis is None else bis
        m = self._massstab()
        kante = self._kanten[0 if oben else 1].get_y()
        abstand = 0.12 * m if oben else -0.12 * m
        z = 0 if oben else 1
        a = np.array([self._marken[z][j].get_x() + 0.12 * m, kante + abstand, 0])
        b = np.array([self._marken[z][bis].get_x() - 0.12 * m, kante + abstand, 0])
        linie = ArcBetweenPoints(a, b, angle=-PI / 2 if oben else PI / 2, color=farbe, stroke_width=3)
        linie.add_tip(tip_length=0.14 * m, tip_width=0.14 * m)
        schrift = formel(tex, groesse=0.72 * self._groesse * m, farbe=farbe)
        schrift.next_to(linie, UP if oben else DOWN, buff=0.06 * m)
        return VGroup(linie, schrift)

    def setze(self, z: int, j: int, tex: str, farbe: str = t.TEXT, quelle: Mobject | None = None) -> Animation:
        """Füllt oder ersetzt eine Zelle; mit quelle wandert der Wert sichtbar aus der Rechnung dorthin."""
        alt = self.zellen[(z, j)]
        neu = formel(tex, groesse=self._groesse, farbe=farbe).scale(self._massstab())
        neu.move_to(self._marken[z][j])
        self.remove(alt)
        self.zellen[(z, j)] = neu
        self.add(neu)
        ankunft = TransformFromCopy(quelle, neu) if quelle is not None else FadeIn(neu, scale=1.3)
        return AnimationGroup(FadeOut(alt, scale=0.6), ankunft)

    def faerbe(self, zellen: Mapping[tuple[int, int], str]) -> Animation:
        """Färbt Zellen, (Zeile, Spalte) → Farbe."""
        return AnimationGroup(*[self.zelle(z, j).animate.set_color(farbe) for (z, j), farbe in zellen.items()])

    def betone(self, *spalten: int) -> Animation:
        """Die genannten Spalten pulsieren kurz."""
        return AnimationGroup(*[
            self.spalte(j).animate(rate_func=rate_functions.there_and_back).scale(1.2) for j in spalten
        ])


def steigungsdreieck(
    achsen: Mobject, x1: float, y1: float, x2: float, y2: float,
    dx: str | None = None, dy: str | None = None,
    farben: tuple[str, str] = (t.BLAU, t.ROSE), groesse: float = 36,
) -> VGroup:
    """Steigungsdreieck von (x1 | y1) nach (x2 | y2): erst waagrecht (Δx, BLAU), dann senkrecht (Δy, ROSE).

    dx, dy: Beschriftung der Seiten (TeX), etwa "2" und "-3"; ohne Angabe die Differenzen.
    Ergebnis: VGroup(waagrecht, senkrecht, schrift_x, schrift_y).
    """
    ecke = achsen.c2p(x2, y1)
    waagrecht = Line(achsen.c2p(x1, y1), ecke, color=farben[0], stroke_width=5)
    senkrecht = Line(ecke, achsen.c2p(x2, y2), color=farben[1], stroke_width=5)
    dx = dx if dx is not None else _zahl(x2 - x1)
    dy = dy if dy is not None else _zahl(y2 - y1)
    schrift_x = formel(dx, groesse=groesse, farbe=farben[0])
    schrift_x.next_to(waagrecht, DOWN if y2 > y1 else UP, buff=0.12)
    schrift_y = formel(dy, groesse=groesse, farbe=farben[1]).next_to(senkrecht, RIGHT, buff=0.12)
    return VGroup(waagrecht, senkrecht, schrift_x, schrift_y)


class Dezimalzahl(DecimalNumber):
    """Veränderliche Zahl mit Dezimalkomma."""

    def __init__(self, zahl: float = 0, stellen: int = 1, **kwargs: object) -> None:
        super().__init__(zahl, num_decimal_places=stellen, group_with_commas=False, **kwargs)

    def _get_num_string(self, number: float | complex) -> str:
        return super()._get_num_string(number).replace(".", ",")
