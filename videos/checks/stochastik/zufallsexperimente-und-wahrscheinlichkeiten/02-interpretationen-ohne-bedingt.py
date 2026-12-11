"""Check 02 – Wahrscheinlichkeiten in Worte (ohne bedingte Wahrscheinlichkeiten).

Kernidee: Die Struktur bleibt beim Übersetzen erhalten: Querstrich „nicht“, ∩ „und“, ∪ „oder“ (auch beides).
P(…) ist die Wahrscheinlichkeit, dass eine zufällig ausgewählte Person zu den markierten Personen gehört.
Beispiel: Ereignisse aus dem Musterbeispiel (Zähneputzen) in einem Feld mit 30 Personen wie im Video zu bedingten
Wahrscheinlichkeiten: |A| = 10, |B| = 12, |A ∩ B| = 6. Es werden nur Personen markiert, keine Anteile berechnet.
Fälle wie im Training: Gegenereignis, Schnitt, Vereinigung mit Gegenereignissen (Abgrenzung zu „weder … noch“),
Differenz „entweder … oder“; der Sonderfall P(B ∪ nicht B) steht nur in der Kurzfassung.
"""
from manim import BOLD, DOWN, UP, FadeIn, FadeOut, VGroup

from mcvideo import MCSzene, Punktefeld, auftritt, aufzaehlung, einpassen, formel, reihe, text
from mcvideo.theme import BLAU, BREITE, GRUEN, HERVOR, KOPF_Y, TEXT_LEISE

G_FORMEL = 52
G_TEXT = 40
G_WORTLAUT = 34


def deutung(symbol: str, *wortlaut: str, signal: tuple[str, ...] = ()) -> VGroup:
    """Symbol mit „ist die Wahrscheinlichkeit, dass“ (klein, wie im Training) und darunter der Wortlaut,
    eine Bildzeile je Argument; Signalwörter orange."""
    zeichen = formel(symbol, groesse=G_FORMEL)
    zusatz = text("ist die Wahrscheinlichkeit, dass", groesse=26, farbe=TEXT_LEISE)
    if zeichen.width > 3.5:  # langes Symbol: Zusatz darunter, sonst würde der ganze Block verkleinert
        kopf = VGroup(zeichen, zusatz).arrange(DOWN, buff=0.15)
    else:
        kopf = reihe(zeichen, zusatz, grundlinie=True)
    farben = {wort: HERVOR for wort in signal}
    zeilen = VGroup(*[text(zeile, groesse=G_WORTLAUT, gewicht=BOLD, farben=farben) for zeile in wortlaut])
    zeilen.arrange(DOWN, buff=0.15)
    return VGroup(kopf, zeilen).arrange(DOWN, buff=0.3)


class Video(MCSzene):
    def inhalt(self) -> None:
        karte = self.buehne(hoehe=3.6)
        feld = self.auf_buehne(Punktefeld(5, 6, {
            "A": (range(0, 2), range(0, 5), BLAU, "links"),
            "B": (range(0, 3), range(2, 6), GRUEN, "rechts"),
        }))
        self.add(karte)
        self.feld = feld
        a, b = feld.mengen["A"], feld.mengen["B"]
        na, nb = feld.ohne("A"), feld.ohne("B")

        self.einstieg(
            "Wie übersetzt du", "Wahrscheinlichkeiten", "in Worte?",
            zusatz="(ohne bedingte Wahrscheinlichkeiten)",
            bild=feld.aufbau(),
        )

        # ---------- Sachzusammenhang ----------
        kopf = reihe(
            reihe(formel("A", groesse=36, farbe=BLAU), text("putzt", groesse=26), abstand=0.18),
            reihe(formel("B", groesse=36, farbe=GRUEN), text("gesunde Zähne", groesse=26), abstand=0.18),
            abstand=0.7,
        )
        einpassen(kopf, BREITE - 3).move_to([0.4, KOPF_Y, 0])
        sach = self.tafel(
            reihe(formel("A", groesse=54, farbe=BLAU), text("putzt regelmäßig die Zähne", groesse=G_TEXT)),
            reihe(formel("B", groesse=54, farbe=GRUEN), text("hat gesunde Zähne", groesse=G_TEXT)),
            abstand=0.5,
        )
        for zeile in sach:
            zeile.align_to(sach, direction=[-1, 0, 0])
        with self.sprich(
            "A: Eine Person putzt regelmäßig die Zähne. B: Sie hat gesunde Zähne. "
            "Beim Übersetzen bleibt die Struktur erhalten."
        ):
            self.play(auftritt(sach[0]), feld.zeige("A"), run_time=0.8)
            self.warte_bis(0.3)
            self.play(auftritt(sach[1]), feld.zeige("B"), run_time=0.8)
        self.wait(0.3)
        self.play(FadeOut(sach, target_position=kopf, scale=0.5), FadeIn(kopf), run_time=0.6)

        # ---------- Fälle ----------
        self.fall(
            deutung(r"P(\overline{A})", "eine Person nicht regelmäßig", "die Zähne putzt.", signal=("nicht",)),
            na,
            "P von nicht A: Der Querstrich heißt nicht. Also die Wahrscheinlichkeit, "
            "dass eine Person nicht regelmäßig die Zähne putzt.",
            ab=0.4,
        )
        self.fall(
            deutung(r"P(\overline{A}\cap B)", "eine Person nicht regelmäßig", "die Zähne putzt und",
                    "gesunde Zähne hat.", signal=("nicht", " und")),
            na & b,
            "P von nicht A und B: Der Schnitt heißt und. Die Person putzt nicht regelmäßig "
            "und hat trotzdem gesunde Zähne.",
            ab=0.4,
        )
        self.fall(
            deutung(r"P(\overline{A}\cup\overline{B})", "eine Person nicht regelmäßig", "die Zähne putzt oder",
                    "keine gesunden Zähne hat.", signal=("nicht", "oder", "keine")),
            na | nb,
            "P von nicht A oder nicht B: Mindestens eines fehlt, nur wer beides hat, ist nicht dabei. "
            "Das ist nicht weder noch. Weder noch wäre der Schnitt.",
            ab=0.3,
        )
        self.fall(
            deutung(r"P(A\cup B)-P(A\cap B)", "eine Person entweder regelmäßig", "die Zähne putzt oder",
                    "gesunde Zähne hat,", "aber nicht beides.", signal=("entweder", "oder", "nicht beides")),
            (a | b) - (a & b),
            "Eine Differenz: alle in A oder B, ohne die mit beidem. "
            "Also entweder putzt die Person regelmäßig, oder sie hat gesunde Zähne, aber nicht beides.",
            ab=0.35,
        )

        # ---------- Kurzfassung ----------
        def bedeutung(inhalt: str) -> VGroup:
            return text(inhalt, groesse=G_TEXT, farbe=TEXT_LEISE)

        punkte = aufzaehlung(
            (formel(r"\overline{A}", groesse=G_FORMEL), bedeutung("nicht")),
            (formel(r"A\cap B", groesse=G_FORMEL), bedeutung("und")),
            (formel(r"A\cup B", groesse=G_FORMEL), bedeutung("oder, auch beides")),
            (formel(r"P(A\cup B)-P(A\cap B)", groesse=G_FORMEL), bedeutung("entweder … oder")),
            (formel(r"P(B\cup\overline{B})", groesse=G_FORMEL), bedeutung("sicher, also 1")),
        )
        self.tafel(punkte)
        with self.sprich(
            "Kurz gesagt: Querstrich heißt nicht, Schnitt heißt und, Vereinigung heißt oder, auch beides. "
            "Ohne die Überlappung wird es entweder oder. Und B oder nicht B trifft immer zu."
        ):
            for zeile, beginn in zip(punkte, (0.05, 0.2, 0.35, 0.6, 0.8)):
                self.warte_bis(beginn)
                self.play(auftritt(zeile), run_time=0.5)
        self.wait(1.5)

    def fall(self, block: VGroup, teil: set, sprechtext: str, ab: float) -> None:
        """Ein Symbol: Deutung auf der Tafel, dazu werden die passenden Personen markiert."""
        self.tafel(block)
        with self.sprich(sprechtext):
            self.play(auftritt(block[0]), run_time=0.5)
            self.warte_bis(ab)
            self.play(auftritt(block[1]), self.feld.markiere(self.feld.alle, teil), run_time=0.9)
        self.wait(0.8)
        self.play(FadeOut(block, shift=0.25 * UP), self.feld.markiere(), run_time=0.4)
