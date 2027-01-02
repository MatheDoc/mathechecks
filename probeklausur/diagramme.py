"""Diagramme der Probeklausur-Aufgaben (Druckstil: Paket klausuren/diagramme, privates Repo)."""
import sys
from pathlib import Path

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent / "klausuren"))
from diagramme import Flaeche, Kurve, Punkt, funktionsgraph  # noqa: E402

OUT = HIER / "aufgaben" / "waldkante"
X = dict(xachse="Menge $x$ in ME", xhaupt=2, xneben=1)

K = lambda x: 0.2 * x**3 - 1.8 * x**2 + 11 * x + 140
funktionsgraph(OUT / "a1-polypol-ablesen.png",
               [Kurve(lambda x: 35 * x, "$E$"), Kurve(K, "$K$"), Kurve(lambda x: 35 * x - K(x), "$G$")],
               xlim=(0, 16), ylim=(-150, 600), yhaupt=100, yneben=20, yachse="Betrag in GE", **X)

funktionsgraph(OUT / "a2-monopol-grenzfunktionen.png",
               [Kurve(lambda x: -4 * x + 48, "$E'$"), Kurve(lambda x: 0.5 * (x - 4) ** 2 + 8, "$K'$")],
               xlim=(0, 14), ylim=(-10, 60), yhaupt=10, yneben=2, yachse="Betrag in GE/ME", **X)

K1 = lambda x: 0.2 * x**3 - 4.2 * x**2 + 48 * x + 40
funktionsgraph(OUT / "b4-verfahren-vergleichen.png",
               [Kurve(lambda x: 40 * x, "$E$"), Kurve(K1, "$K_1$"), Kurve(lambda x: K1(x) - 10 * x + 80, "$K_2$")],
               xlim=(0, 14), ylim=(0, 600), yhaupt=100, yneben=20, yachse="Betrag in GE", **X)

funktionsgraph(OUT / "b5-grenzgewinn.png",
               [Kurve(lambda x: -0.5 * (x - 5) ** 2 + 18, "$G'$")],
               xlim=(0, 12), ylim=(-15, 25), yhaupt=5, yneben=1, yachse="Grenzgewinn in GE/ME", **X)

funktionsgraph(OUT / "a8-feldbett.png",
               [Kurve(lambda x: -5 * x**2 + 80 * x, "$E$", bei_x=9), Kurve(lambda x: 0.1 * x**3 - 1.5 * x**2 + 16 * x + 50, "$K$", bei_x=15)],
               xlim=(0, 16), ylim=(0, 360), yhaupt=40, yneben=10, yachse="Betrag in GE", **X)
funktionsgraph(OUT / "a9-feuerschale.png",
               [Kurve(lambda x: -5 / 12 * x**3 + 25 / 4 * x**2 - 5 / 6 * x - 70, "$G$", bei_x=8)],
               xlim=(0, 16), ylim=(-80, 160), yhaupt=20, yneben=10, yachse="Gewinn in GE", **X)
funktionsgraph(OUT / "a10-taschenmesser.png",
               [Kurve(lambda x: 0 * x + 42, "$E'$", bei_x=3), Kurve(lambda x: 0.5 * (x - 5) ** 2 + 10, "$K'$")],
               xlim=(0, 16), ylim=(0, 60), yhaupt=10, yneben=2, yachse="Betrag in GE/ME", **X)
funktionsgraph(OUT / "a11-zwei-werke.png",
               [Kurve(lambda x: 0.5 * (x - 4) ** 2 + 6, "$K_N'$"), Kurve(lambda x: 0.25 * (x - 8) ** 2 + 10, "$K_S'$")],
               xlim=(0, 14), ylim=(0, 40), yhaupt=10, yneben=1, yachse="Grenzkosten in GE/ME", **X)

# Quadratische Funktionen, gleiche Einheiten auf beiden Achsen
XY = dict(xachse="$x$", yachse="$y$", xhaupt=1, xneben=1, yhaupt=1, yneben=1)
funktionsgraph(OUT / "qa1-graphen-zuordnen.png",
               [Kurve(lambda x: -2 * (x + 5) * (x + 7), "$A$"), Kurve(lambda x: 0.5 * x**2 + x - 3, "$B$"),
                Kurve(lambda x: 1.5 * (x - 3) ** 2 - 4, "$C$")],
               xlim=(-8, 7), ylim=(-5, 5), groesse=(10.5, 7), **XY)
funktionsgraph(OUT / "qa2-gleichung-ablesen.png", [Kurve(lambda x: 0.25 * (x - 2) ** 2 - 4, "$f$")],
               xlim=(-5, 9), ylim=(-5, 5), groesse=(9.8, 7), **XY)
funktionsgraph(OUT / "qb3-rechteck.png", [Kurve(lambda x: -0.8 * x + 6, "$g$", bei_x=6.2)],
               xlim=(0, 8), ylim=(0, 7), groesse=(8, 7), flaechen=[Flaeche(oben=4.4, von=0, bis=2)],
               punkte=[Punkt(2, 4.4, "$P$")], **XY)
funktionsgraph(OUT / "qb4-motocross.png",
               [Kurve(lambda x: -0.025 * x**2 + 0.5 * x + 3, "Flugbahn", von=0, bis=20, bei_x=5),
                Kurve(lambda x: -0.3 * x + 9, "Landehügel", von=15, bis=30, stil="-", bei_x=24)],
               xlim=(-1, 32), ylim=(0, 8), groesse=(11, 4), skizze=True, xachse="$x$", yachse="$y$",
               flaechen=[Flaeche(oben=3.4, von=2, bis=12, name="Lkw")])
funktionsgraph(OUT / "qb6-parabeln-im-diagramm.png",
               [Kurve(lambda x: -0.5 * (x + 4) * (x - 1), "$p$"), Kurve(lambda x: 0.75 * (x - 1) ** 2 - 2, "$q$")],
               xlim=(-6, 6), ylim=(-4, 5), groesse=(9.33, 7), **XY)
funktionsgraph(OUT / "qa14-parabel-ohne-skala.png", [Kurve(lambda x: -0.5 * (x - 2) * (x - 6), "$f$", bei_x=5.4)],
               xlim=(-2, 9), ylim=(-8, 4), groesse=(8, 6), skizze=True, xachse="$x$", yachse="$y$")
funktionsgraph(OUT / "qa15-gleiche-nullstellen.png",
               [Kurve(lambda x: 0.5 * (x - 7) ** 2 - 2, "$A$"), Kurve(lambda x: (x - 5) * (x - 9), "$B$"),
                Kurve(lambda x: -0.5 * (x - 5) * (x - 9), "$C$")],
               xlim=(-1, 12), ylim=(-5, 5), groesse=(10.4, 8), **XY)
funktionsgraph(OUT / "qa16-parabel-ohne-nullstellen.png", [Kurve(lambda x: 0.5 * (x + 2) ** 2 + 1, "$f$")],
               xlim=(-7, 3), ylim=(-1, 7), groesse=(8.75, 7), **XY)
funktionsgraph(OUT / "qa31-verschobene-normalparabel.png", [Kurve(lambda x: (x + 1) ** 2 - 4, "$f$")],
               xlim=(-5, 3), ylim=(-5, 5), groesse=(6.4, 8), **XY)
funktionsgraph(OUT / "qa17-ausschnitt.png", [Kurve(lambda x: -2 * (x + 5) * (x + 1), "$f$", bei_x=-5.6)],
               xlim=(-7, 2), ylim=(-11, 4), groesse=(7, 8), **{**XY, "yhaupt": 2})



def zwei_boote(name):
    """Skizze zu qb14: Lage beim Start und Fahrtrichtungen."""
    import matplotlib.pyplot as plt
    fig, ax = plt.subplots(figsize=(7, 4))
    ax.plot([0, 10], [0, 0], "k", lw=1, ls=(0, (5, 4)))
    ax.plot([0, 0], [0, 4.6], "k", lw=1, ls=(0, (5, 4)))
    ax.plot([0, 10], [0, 0], "ko", ms=7)
    for ziel, start in (((7.4, 0), (10, 0)), ((0, 2.6), (0, 0))):
        ax.annotate("", ziel, start, arrowprops=dict(arrowstyle="-|>", color="k", lw=2.2, mutation_scale=20, shrinkA=0, shrinkB=0))
    texte = ((0, -0.35, "Boje,\nStart von Boot 2", "center", "top"), (10, -0.35, "Start von Boot 1", "center", "top"),
             (5, -0.35, "10 km", "center", "top"), (8.6, 0.3, "6 km/h", "center", "bottom"), (0.35, 1.5, "8 km/h", "left", "center"))
    for x, y, text, ha, va in texte:
        ax.text(x, y, text, ha=ha, va=va, fontsize=14)
    ax.annotate("", (10, 4.4), (10, 3), arrowprops=dict(arrowstyle="-|>", color="k", lw=1.2, mutation_scale=14))
    ax.text(10, 4.5, "N", ha="center", va="bottom", fontsize=14)
    ax.set(xlim=(-2, 12), ylim=(-1.6, 5.2), aspect="equal")
    ax.axis("off")
    fig.savefig(OUT / name, dpi=200, bbox_inches="tight")
    plt.close(fig)


zwei_boote("qb14-zwei-boote.png")

# Hypothesentests
from diagramme import histogramm_binomial  # noqa: E402
histogramm_binomial(OUT / "ha4-wasser-verkostung.png", 8, 0.5, yhaupt=0.05, yneben=0.01, ymax=0.3, groesse=(8, 5.5))
for nr, p, dunkel in ((1, 0.1, (5, 12)), (2, 0.3, None)):
    histogramm_binomial(OUT / f"ha6-reissverschluesse-{nr}.png", 20, p, kmin=0, kmax=12, yhaupt=0.05, yneben=0.01,
                        ymax=0.3 if nr == 1 else 0.2, hervorheben=dunkel, groesse=(9, 6 if nr == 1 else 5))

# Binomialverteilung (Ablesewerte auf zwei Nachkommastellen)
histogramm_binomial(OUT / "va3-campingplatz.png", 12, 0.35, yhaupt=0.05, yneben=0.01, ymax=0.25, groesse=(9, 6))
histogramm_binomial(OUT / "va4-radiosendung.png", 15, 0.4, kumuliert=True, ymax=1, yhaupt=0.1, yneben=0.02, groesse=(9, 7))
# va14: Balken über 2 fehlt, seine Höhe ist gesucht
from diagramme import histogramm  # noqa: E402
histogramm(OUT / "va14-kartentrick.png", range(6), [0.07776, 0.2592, 0, 0.2304, 0.0768, 0.01024], yachse=r"$P(X=k)$",
           yhaupt=0.05, yneben=0.01, ymax=0.4, groesse=(7, 6))
histogramm_binomial(OUT / "va15-extra-kaese.png", 16, 0.25, kmin=0, kmax=10, yhaupt=0.05, yneben=0.01, ymax=0.3, groesse=(9, 6))
histogramm_binomial(OUT / "va16-abkuerzung.png", 11, 0.3, kumuliert=True, ymax=1, yhaupt=0.1, yneben=0.02, groesse=(8.5, 7))
histogramm_binomial(OUT / "va17-allergikerkissen.png", 18, 0.2, kumuliert=True, ymax=1, yhaupt=0.1, yneben=0.02, kmin=0, kmax=12, groesse=(9, 7))

# Ertragsgesetzliche Kostenfunktionen
funktionsgraph(OUT / "ka3-kennzahlen-ablesen.png",
               [Kurve(lambda x: 0.5 * x**2 - 3 * x + 14.5 + 50 / x, "$k$", von=1.05),
                Kurve(lambda x: 0.5 * x**2 - 3 * x + 14.5, "$k_v$"), Kurve(lambda x: 1.5 * x**2 - 6 * x + 14.5, "$K'$")],
               xlim=(0, 8), ylim=(0, 50), yhaupt=10, yneben=1, yachse="Betrag in GE/ME", **{**X, "xhaupt": 1, "xneben": 0.5})
funktionsgraph(OUT / "ka4-graphen-zuordnen.png",
               [Kurve(lambda x: 0.25 * x**2 - 3 * x + 14, "$A$"), Kurve(lambda x: 0.25 * x**2 - 3 * x + 14 + 64 / x, "$B$", von=1.4),
                Kurve(lambda x: 0.75 * x**2 - 6 * x + 14, "$C$")],
               xlim=(0, 12), ylim=(0, 50), yhaupt=10, yneben=2, yachse="Betrag in GE/ME", **{**X, "xhaupt": 1, "xneben": 1})

KX = {**X, "xhaupt": 1, "xneben": 1}
funktionsgraph(OUT / "ka9-regenhose.png",
               [Kurve(lambda x: 0.5 * (x - 5) ** 2 + 3, "$A$", bei_x=0.7), Kurve(lambda x: 0.5 * (x - 3) ** 2 - 2, "$B$"),
                Kurve(lambda x: 0.25 * (x + 2) ** 2 + 1, "$C$")],
               xlim=(0, 10), ylim=(-5, 20), yhaupt=5, yneben=1, yachse="Grenzkosten in GE/ME", **KX)
funktionsgraph(OUT / "ka13-waermflasche.png",
               [Kurve(lambda x: 0.25 * x**2 - 3 * x + 16 + 64 / x, "$k$", von=1.1), Kurve(lambda x: 0.75 * x**2 - 6 * x + 16, "$K'$")],
               xlim=(0, 12), ylim=(0, 60), yhaupt=10, yneben=2, yachse="Betrag in GE/ME", **KX)
funktionsgraph(OUT / "ka16-schneeschaufel.png", [Kurve(lambda x: 3 * (x - 3) ** 2 + 2, "$K'$")],
               xlim=(0, 7), ylim=(0, 30), yhaupt=5, yneben=1, yachse="Grenzkosten in GE/ME", **KX)

# Produktlebenszyklus
import numpy as np  # noqa: E402
T = dict(xachse="Zeit $t$ in Monaten")
# Start 2, Hochpunkt (6|12), langfristig 5
funktionsgraph(OUT / "la1-absatz-ablesen.png",
               [Kurve(lambda t: (1.6783488 * t**2 - 3) * np.exp(-0.3507487 * t) + 5, "$a$")],
               xlim=(0, 26), ylim=(0, 14), xhaupt=2, xneben=1, yhaupt=2, yneben=1, yachse="Absatz in ME/Monat", **T)
funktionsgraph(OUT / "la2-ableitung-deuten.png", [Kurve(lambda t: 0.12 * t * (10 - t), "$a'$", bis=15)],
               xlim=(0, 16), ylim=(-10, 4), xhaupt=1, xneben=1, yhaupt=1, yneben=1, yachse="$a'(t)$ in ME/Monat pro Monat", **T)
funktionsgraph(OUT / "la4-gesamtabsatz-schaetzen.png",
               [Kurve(lambda t: (12 * t**2 - t**3) / 16, "$a$", bis=12)],
               xlim=(0, 13), ylim=(0, 18), xhaupt=1, xneben=1, yhaupt=2, yneben=0.5, yachse="Absatz in ME/Monat",
               flaechen=[Flaeche(oben=lambda t: (12 * t**2 - t**3) / 16, von=4, bis=8)], **T)
# Varianten zum Produktlebenszyklus
from scipy.interpolate import CubicHermiteSpline  # noqa: E402
LT = dict(xneben=1, yneben=1, yachse="Absatz in ME/Monat", **T)
# A: Hochpunkt (4|12), Marktaustritt 15; B: Start 3, Hochpunkt (10|9), langfristig 5
funktionsgraph(OUT / "la7-zwei-nachtlichter.png",
               [Kurve(lambda t: 0.5153446660 * (15 * t - t**2) * np.exp(-7 / 44 * t), "$A$", bis=15, bei_x=7),
                Kurve(lambda t: (0.35325491 * t**2 - 2) * np.exp(-0.21200282 * t) + 5, "$B$", bei_x=13)],
               xlim=(0, 32), ylim=(0, 14), xhaupt=2, yhaupt=2, **LT)
# Start 8, Hochpunkt (4|14), langfristig 3
funktionsgraph(OUT / "la8-verkaufsbericht.png",
               [Kurve(lambda t: (4.83768856 * t + 5) * np.exp(-0.19866689 * t) + 3, "$a$", bei_x=7)],
               xlim=(0, 32), ylim=(0, 16), xhaupt=2, yhaupt=2, **LT)
welle = CubicHermiteSpline([0, 3, 5, 7, 9, 11, 13], [3, 0, -2, 0, 3, 0, -1], [-0.3, -1.4, 0, 1.7, 0, -1.6, 0])
funktionsgraph(OUT / "la9-zweite-verkaufswelle.png", [Kurve(welle, "$a'$", bis=13, bei_x=8)],
               xlim=(0, 14), ylim=(-3, 4), xhaupt=1, xneben=1, yhaupt=1, yneben=0.5, yachse="$a'(t)$ in ME/Monat pro Monat", **T)
funktionsgraph(OUT / "la10-welche-ableitung-passt.png",
               [Kurve(lambda t: 5 * (t + 1) * np.exp(-0.2 * t), "$h$", bei_x=2),
                Kurve(lambda t: 10 * np.exp(2) / 49 * t**2 * np.exp(-t / 3.5), "$s$", bei_x=10)],
               xlim=(0, 20), ylim=(0, 14), xhaupt=2, yhaupt=2, **LT)
funktionsgraph(OUT / "la10-drei-ableitungen.png",
               [Kurve(lambda t: 10 * np.exp(2) / 49 * (2 * t - t**2 / 3.5) * np.exp(-t / 3.5), "I", bei_x=4.5),
                Kurve(lambda t: 1.5 * t * (4 - t) * np.exp(-0.4 * t), "II", bei_x=1.5),
                Kurve(lambda t: (4 - t) * np.exp(-0.2 * t), "III", bei_x=0.12)],
               xlim=(0, 20), ylim=(-2, 5), xhaupt=2, xneben=1, yhaupt=1, yneben=0.5, yachse="Ableitung in ME/Monat pro Monat", **T)
funktionsgraph(OUT / "la13-huettenschuhe.png",
               [Kurve(lambda t: 12 - t, "Filz", bis=10, bei_x=1.5), Kurve(lambda t: 2 + t, "Fleece", bis=10, bei_x=8.5)],
               xlim=(0, 11), ylim=(0, 14), xhaupt=1, yhaupt=2, **LT)
funktionsgraph(OUT / "la14-halbe-menge.png",
               [Kurve(lambda t: np.interp(t, [0, 2, 6, 12], [0, 12, 12, 0]), "$a$", bis=12, bei_x=9)],
               xlim=(0, 13), ylim=(0, 14), xhaupt=1, yhaupt=2, **LT)

# Mehrstufige Produktionsprozesse
from diagramme import kanten_aus_matrix, verflechtungsdiagramm  # noqa: E402


def verflechtung(name, rz, ze):
    r, z, e = ([f"${b}_{i + 1}$" for i in range(n)] for b, n in (("R", len(rz)), ("Z", len(ze)), ("E", len(ze[0]))))
    verflechtungsdiagramm(OUT / name, [r, z, e], {**kanten_aus_matrix(r, z, rz), **kanten_aus_matrix(z, e, ze)})


verflechtung("ma1-diagramm-lesen.png", [[2, 1], [0, 3], [1, 2]], [[1, 2], [2, 1]])
verflechtung("mb1-diagramm-und-rezept.png", [[3, 5], [2, 4], [6, 1]], [[2, 1, 5], [3, 2, 2]])

# Varianten zu mehrstufigen Produktionsprozessen (ma7 absichtlich mit zwei Fehlern)
verflechtung("ma7-sitzbank.png", [[2, 1], [3, 0], [4, 0]], [[2, 1], [5, 4]])
verflechtung("mb9-gartenstuhl.png", [[4, 2], [1, 3], [2, 5]], [[2, 1, 3], [1, 4, 2]])
funktionsgraph(OUT / "ma13-windlicht.png",
               [Kurve(lambda t: 2 * t - 4, "$E_1$", bis=10, bei_x=8.6), Kurve(lambda t: 16 - 2 * t, "$E_2$", bis=10, bei_x=1),
                Kurve(lambda t: 6 + t, "$E_3$", bis=10, bei_x=2.2)],
               xlim=(0, 11), ylim=(-6, 18), xhaupt=1, xneben=1, yhaupt=2, yneben=1, xachse="$t$", yachse="Menge in ME")


# Bedingte Wahrscheinlichkeiten
from diagramme import baum_zweistufig, baumdiagramm, quer  # noqa: E402
baumdiagramm(OUT / "wa2-theaterabend.png",
             [("H", 0.3, [("J", None), (quer("J"), None)]), (quer("H"), None, [("J", None), (quer("J"), None)])],
             pfadwahrscheinlichkeiten=True)
baumdiagramm(OUT / "wa3-wetterbericht.png", baum_zweistufig(0.4, 0.75, 0.1, "A", "R"))
baumdiagramm(OUT / "wb3-halbmarathon.png", baum_zweistufig(0.64, 0.55, 0.25, "T", "U"))
baumdiagramm(OUT / "wa11-kaffee-und-schlaf.png", baum_zweistufig(0.3, 0.5, 0.2, "K", "S"))
baumdiagramm(OUT / "wb11-online-kurs.png", baum_zweistufig(0.35, 0.88, 0.56, "V", "B"))
# Baumdiagramme in den Lösungen
for name, *werte in (("wa10-fruehstueck", 0.6, 0.9, 0.9, "T", "O"), ("wb8-kindertragen", 0.55, 0.72, 0.4, "E", "S"),
                     ("wb7-spuerhund", 0.008, 0.92, 0.04, "L", "H"), ("wb10-tag-der-offenen-tuer", 0.45, 0.32, 0.32, "K", "F"), ("wb13-bus-und-zug", 0.12, 0.25, 0.25, "B", "Z"),
                     ("wa15-joggen", 0.6, 0.2, 0.2, "M", "R")):
    baumdiagramm(OUT / f"{name}-loesung.png", baum_zweistufig(*werte), pfadwahrscheinlichkeiten=name.startswith(("wa15", "wb10")))

# Mehrstufige Zufallsexperimente (Werte als Text: dann bleiben die Pfadenden leer)
for name, a, b, p_a, p_b_a, p_b_na in (("za1-museum", "A", "C", "0,4", "0,3", "0,35"), ("za2-parkhaus", "K", "Z", 0.8, None, None)):
    baumdiagramm(OUT / f"{name}.png",
                 [(a, p_a, [(b, p_b_a), (quer(b), None)]), (quer(a), None, [(b, p_b_na), (quer(b), None)])],
                 pfadwahrscheinlichkeiten=True)
baumdiagramm(OUT / "zb5-haustiere.png", baum_zweistufig(0.38, 0.65, 0.27, "G", "H"))
baumdiagramm(OUT / "za8-fehler-im-baumdiagramm.png",
             [("A", "0,7", [("B", "0,2"), (quer("B"), "0,8")]), (quer("A"), "0,3", [("B", "0,5"), (quer("B"), "0,4")])])
baumdiagramm(OUT / "za11-baum-mit-parameter.png",
             [("A", "0,5", [("B", "$p$"), (quer("B"), "$1-p$")]), (quer("A"), "0,5", [("B", "$1-p$"), (quer("B"), "$p$")])])
baumdiagramm(OUT / "za13-lesekreis.png", baum_zweistufig(0.7, 0.9, 0.4, "Z", "T"))
baumdiagramm(OUT / "za15-heisse-getraenke.png", baum_zweistufig(0.3, 0.9, 0.6, "M", "H"))
# Baumdiagramme in den Lösungen
for name, *werte in (("za7-repair-cafe", 0.6, 0.7, 0.85, "E", "R"), ("za10-vier-pfadenden", 0.5, 0.9, 0.2, "A", "B"),
                     ("za12-gluecksrad-und-beutel", 0.25, 0.2, 0.8, "L", "C"), ("za14-tanzschule", 0.25, 0.6, 0.2, "K", "S"),
                     ("zb8-bergbahn", 0.64, 0.65, 0.45, "H", "R"),
                     ("zb10-nistkaesten", 0.68, 0.675, 0.8, "W", "B"), ("zb11-open-air-kino", 0.3, 0.62, 0.05, "R", "X"),
                     ("zb12-chatbot", 0.55, 0.84, 0.4, "T", "L"), ("zb15-baeckerei", 0.38, 0.24, 0.41, "V", "G")):
    baumdiagramm(OUT / f"{name}-loesung.png", baum_zweistufig(*werte), pfadwahrscheinlichkeiten=True)
baumdiagramm(OUT / "zb9-mahnungen-loesung.png",
             [("$B_1$", 0.78), ("$O_1$", 0.22, [("$B_2$", 0.75), ("$O_2$", 0.25, [("$B_3$", 0.6), ("$O_3$", 0.4)])])], pfadwahrscheinlichkeiten=True)
D, V = r"$\frac{1}{3}$", r"$\frac{2}{3}$"
baumdiagramm(OUT / "zb14-drei-wuerfel-loesung.png",
             [("3", V, [("2", D), ("7", V)]), ("8", D, [("2", D), ("7", V)])])

# Marktgleichgewicht
M = dict(xachse="Menge $x$ in ME", yachse="Preis in GE/ME")
funktionsgraph(OUT / "ga1-luftmatratze.png",
               [Kurve(lambda x: -2.5 * x + 50, "$p_N$", bis=20), Kurve(lambda x: 2 * x + 5, "$p_A$")],
               xlim=(0, 24), ylim=(0, 60), xhaupt=2, xneben=1, yhaupt=10, yneben=5, **M)
funktionsgraph(OUT / "ga4-gamaschen.png",
               [Kurve(lambda x: 0.5 * x + 10, "$p_A$"), Kurve(lambda x: -x + 40, "$p_{N1}$", bis=40),
                Kurve(lambda x: -x + 55, "$p_{N2}$", bis=55)],
               xlim=(0, 60), ylim=(0, 60), xhaupt=10, xneben=5, yhaupt=10, yneben=5, **M)

# Marktgleichgewicht: Vertiefung
funktionsgraph(OUT / "ra1-schwimmweste.png",
               [Kurve(lambda x: 36 - 0.25 * x**2, "$p_N$", bis=12), Kurve(lambda x: 1.5 * x + 8, "$p_A$", bei_x=12)],
               xlim=(0, 14), ylim=(0, 40), xhaupt=2, xneben=1, yhaupt=4, yneben=2, **M)
funktionsgraph(OUT / "ra5-skibrille.png",
               [Kurve(lambda x: -3 * x + 60, "$p_N$", bis=20), Kurve(lambda x: x + 12, "$p_A$")],
               xlim=(0, 22), ylim=(0, 66), xhaupt=2, xneben=1, yhaupt=6, yneben=3, **M)
R_N, R_A = lambda x: 80 * np.exp(-np.log(4) / 30 * x), lambda x: 0.01 * x**2 + 11
funktionsgraph(OUT / "ra6-schlitten.png", [Kurve(R_N, "$p_N$"), Kurve(R_A, "$p_A$", bei_x=44)],
               xlim=(0, 50), ylim=(0, 90), xhaupt=10, xneben=5, yhaupt=10, yneben=5, punkte=[Punkt(30, 20, "$P$")],
               flaechen=[Flaeche(oben=R_N, unten=20, von=0, bis=30, name="I"),
                         Flaeche(oben=20, unten=R_A, von=0, bis=30, grau="0.95", name="II"),
                         Flaeche(oben=R_A, von=0, bis=30, grau="0.75", name="III")], **M)
funktionsgraph(OUT / "ra8-sonnenliege.png",
               [Kurve(lambda x: 0.1 * x**2 - 5.5 * x + 70, "$p_N$", bis=20, bei_x=2),
                Kurve(lambda x: 10 + 15 * (x / 10) ** (np.log(7 / 3) / np.log(1.5)), "$p_A$", bis=18, bei_x=17)],
               xlim=(0, 22), ylim=(0, 75), xhaupt=5, xneben=1, yhaupt=10, yneben=5, **M)
funktionsgraph(OUT / "ra9-rollkoffer.png",
               [Kurve(lambda x: 0.125 * (x - 16) * (x - 30), "$p_N$", bis=16, bei_x=1.5),
                Kurve(lambda x: 10 + 5 / 9 * x**2, "$p_{A1}$", bis=9, bei_x=8), Kurve(lambda x: 5 + 0.1 * x**2, "$p_{A2}$", bei_x=15)],
               xlim=(0, 18), ylim=(0, 65), xhaupt=2, xneben=1, yhaupt=10, yneben=5, **M)
funktionsgraph(OUT / "ra14-radhose.png",
               [Kurve(lambda x: -4 * x + 60, "$p_{N1}$", bis=15, bei_x=4), Kurve(lambda x: 60 * 3 ** (-x / 10), "$p_{N2}$", bei_x=14)],
               xlim=(0, 16), ylim=(0, 65), xhaupt=2, xneben=1, yhaupt=10, yneben=5, **M)
funktionsgraph(OUT / "ra15-kajakhelm.png",
               [Kurve(lambda x: 48 - 3 * x**2, "I", bis=4, bei_x=3), Kurve(lambda x: 48 - 0.75 * x**2, "II", bis=8, bei_x=6),
                Kurve(lambda x: 48 - x**2 / 3, "III", bis=12, bei_x=9)],
               xlim=(0, 14), ylim=(0, 55), xhaupt=2, xneben=1, yhaupt=10, yneben=5, **M)

# Differentialrechnung ganzrationaler Funktionen
funktionsgraph(OUT / "da3-batteriespeicher.png", [Kurve(lambda t: 1 + t * (t - 9) ** 2 / 27, "$S$", bis=12)],
               xlim=(0, 13), ylim=(0, 6), xhaupt=1, xneben=1, yhaupt=1, yneben=1, xachse="Zeit $t$ in Stunden", yachse="Energie in kWh")
funktionsgraph(OUT / "da4-graph-der-ableitung.png", [Kurve(lambda x: -0.5 * (x + 2) ** 2 * (x - 1), "$f'$")],
               xlim=(-4, 4), ylim=(-4, 5), groesse=(8, 7), **XY)
D = lambda x: 0.5 * (x**2 - 1) * (x - 3)
funktionsgraph(OUT / "da5-funktion-und-ableitung.png",
               [Kurve(lambda x: 0.125 * x**4 - 0.5 * x**3 - 0.25 * x**2 + 1.5 * x, "$f$"), Kurve(D, "$A$"), Kurve(lambda x: -D(x), "$B$")],
               xlim=(-3, 5), ylim=(-4, 4), groesse=(8.5, 7), **XY)
funktionsgraph(OUT / "da13-ableitung-skizzieren.png", [Kurve(lambda x: 0.125 * x**3 - 0.375 * x**2 - 1.125 * x + 2.375, "$f$")],
               xlim=(-4, 6), ylim=(-3, 5), groesse=(9, 7.2), **XY)
funktionsgraph(OUT / "da18-aussagen-zur-funktion.png", [Kurve(lambda x: -0.25 * x * (x + 3) * (x - 2), "$f'$")],
               xlim=(-5, 4), ylim=(-4, 4), groesse=(8.5, 7), **XY)
funktionsgraph(OUT / "da19-zwei-ableitungen.png",
               [Kurve(lambda x: 0.5 * (x - 2) ** 2, "$f'$"), Kurve(lambda x: -0.5 * (x + 1) ** 2 + 2, "$g'$")],
               xlim=(-5, 6), ylim=(-4, 5), groesse=(9, 7), **XY)
funktionsgraph(OUT / "da30-gleichung-aus-graph.png", [Kurve(lambda x: x**4 / 27 - 2 * x**2 / 3 + 2, "$f$")],
               xlim=(-5, 5), ylim=(-3, 5), groesse=(8.5, 7), **XY)
funktionsgraph(OUT / "db2-rodelhang.png", [Kurve(lambda x: 0.000192 * x**3 - 0.0144 * x**2 + 12, "$h$", bis=50)],
               xlim=(0, 55), ylim=(0, 14), groesse=(11, 4.5), xhaupt=10, xneben=5, yhaupt=2, yneben=2, xachse="$x$ in m", yachse="Höhe in m")
funktionsgraph(OUT / "db3-gehweg.png", [Kurve(lambda x: x, von=-2, bis=0, stil="-"), Kurve(lambda x: 0 * x + 3, von=4, bis=7, stil="-")],
               xlim=(-3, 7), ylim=(-3, 4), groesse=(8, 5.6), punkte=[Punkt(0, 0, "$A$", "unten rechts"), Punkt(4, 3, "$B$", "unten rechts")], **XY)
funktionsgraph(OUT / "db6-heissluftballon.png", [Kurve(lambda t: 5 * (t - 2) * (t - 10), "$h'$", bis=12)],
               xlim=(0, 13), ylim=(-100, 140), xhaupt=1, xneben=1, yhaupt=20, yneben=10, xachse="Zeit $t$ in Minuten", yachse="$h'(t)$ in m/min")

# Zufallsgrößen
from diagramme import histogramm  # noqa: E402
for name, werte in {"y": (0.1, 0.2, 0.4, 0.2, 0.1), "z": (0.3, 0.15, 0.1, 0.15, 0.3)}.items():
    histogramm(OUT / f"xa2-verteilung-{name}.png", range(1, 6), werte, yachse=f"$P({name.upper()}=k)$",
               ymax=0.5, yhaupt=0.1, yneben=0.05, groesse=(7, 3.8))

# Regression
funktionsgraph(OUT / "na4-eisdicke.png",
               [Kurve(lambda x: 1.354 * x + 3.641, "$g$", bei_x=15), Kurve(lambda x: -0.1163 * x**2 + 2.5135 * x + 1.749, "$p$", stil="-", bei_x=15)],
               xlim=(0, 17), ylim=(0, 26), xhaupt=2, xneben=1, yhaupt=5, yneben=1, groesse=(9, 6.5),
               punkte=[Punkt(x, y) for x, y in ((1, 4), (2, 6.5), (4, 10), (6, 12.5), (9, 15))],
               xachse="Zeit $x$ in Tagen", yachse="Eisdicke in cm")

# Lineare Funktionen
funktionsgraph(OUT / "ya2-geraden-zuordnen.png",
               [Kurve(lambda x: -2.5 * x + 2, "$A$"), Kurve(lambda x: 1.5 * x - 3, "$B$"), Kurve(lambda x: -0.25 * x + 2, "$C$")],
               xlim=(-7, 7), ylim=(-5, 5), groesse=(9.8, 7), **XY)
funktionsgraph(OUT / "ya3-gleichung-ablesen.png", [Kurve(lambda x: -0.75 * x + 2, "$f$"), Kurve(lambda x: 0.6 * x - 2, "$g$")],
               xlim=(-7, 7), ylim=(-5, 5), groesse=(9.8, 7), **XY)
funktionsgraph(OUT / "yb1-fallschirmsprung.png", [Kurve(lambda t: -5 * t + 900, "$h$", von=0, bis=180, bei_x=60)],
               xlim=(0, 200), ylim=(0, 1000), xhaupt=20, xneben=10, yhaupt=100, yneben=50, groesse=(9, 6.5),
               xachse="Zeit $t$ in s", yachse="Höhe in m")
funktionsgraph(OUT / "ya12-geraden-ohne-skala.png",
               [Kurve(lambda x: 0.8 * x + 2, "$A$", bei_x=3.5), Kurve(lambda x: -1.2 * x + 3, "$B$", bei_x=-1.5), Kurve(lambda x: 0.8 * x - 2.5, "$C$", bei_x=5)],
               xlim=(-5, 6), ylim=(-5, 6), groesse=(8, 6.5), skizze=True, xachse="$x$", yachse="$y$")
funktionsgraph(OUT / "ya13-parallelogramm.png",
               [Kurve(lambda x: -0.5 * x + 4, "$a$", stil="-", bei_x=5), Kurve(lambda x: 1.5 * x - 4, "$b$", stil="-", bei_x=5),
                Kurve(lambda x: -0.5 * x - 1, "$c$", stil="-", bei_x=5), Kurve(lambda x: 1.5 * x + 4, "$d$", stil="-", bei_x=-4)],
               xlim=(-6, 6), ylim=(-5, 6), groesse=(9, 8.25), **XY)
funktionsgraph(OUT / "ya14-ausschnitt-einer-geraden.png", [Kurve(lambda x: -1.5 * x + 16, "$f$")],
               xlim=(4, 12), ylim=(-2, 11), groesse=(6.5, 7.5), **{**XY, "yhaupt": 2})
funktionsgraph(OUT / "ya15-radtour.png", [Kurve(lambda t: -18 * t + 60, "$f$", von=0, bis=10 / 3, bei_x=1.5)],
               xlim=(0, 4), ylim=(0, 70), xhaupt=1, xneben=0.5, yhaupt=10, yneben=5, groesse=(9, 6.5),
               xachse="Zeit $t$ in h", yachse="Entfernung in km", punkte=[Punkt(2.5, 15)])


def staebchen(name, muster):
    """Quadratgitter aus Stäbchen nebeneinander: muster = [(Spalten, Zeilen)]."""
    import matplotlib.pyplot as plt
    fig, ax = plt.subplots(figsize=(7, 2.8))
    links = 0
    for spalten, zeilen in muster:
        for x in range(spalten + 1):
            for y in range(zeilen + 1):
                if x < spalten:
                    ax.plot([links + x + 0.08, links + x + 0.92], [y, y], "k", lw=4, solid_capstyle="round")
                if y < zeilen:
                    ax.plot([links + x] * 2, [y + 0.08, y + 0.92], "k", lw=4, solid_capstyle="round")
        links += spalten + 1.5
    ax.set_aspect("equal")
    ax.axis("off")
    fig.savefig(OUT / name, dpi=200, bbox_inches="tight")
    plt.close(fig)


staebchen("ya11-muster-aus-staebchen.png", [(3, 1), (3, 3)])


# Zufallsexperimente und Wahrscheinlichkeiten
def venn(name, bilder, namen=("A", "B"), breite=3.3):
    """Venn-Diagramme nebeneinander: bilder = [(Titel, markierte Teilflächen, Texte je Teilfläche)].

    Teilflächen: "a" nur links, "ab" Überlappung, "b" nur rechts, "o" außerhalb."""
    import matplotlib.pyplot as plt
    from matplotlib.patches import Circle, Rectangle
    fig, achsen = plt.subplots(1, len(bilder), figsize=(breite * len(bilder), breite * 0.78), squeeze=False)
    gx, gy = np.meshgrid(np.linspace(-3, 3, 1500), np.linspace(-2, 2, 1000))
    links, rechts = (gx + 0.75) ** 2 + gy**2 < 1.69, (gx - 0.75) ** 2 + gy**2 < 1.69
    teile = {"a": links & ~rechts, "ab": links & rechts, "b": rechts & ~links, "o": ~links & ~rechts}
    orte = {"a": (-1.3, 0), "ab": (0, 0), "b": (1.3, 0), "o": (2.4, -1.6)}
    for ax, (titel, markiert, texte) in zip(achsen[0], bilder):
        bild = np.ones(gx.shape)
        for teil in markiert:
            bild[teile[teil]] = 0.75
        ax.imshow(bild, extent=(-3, 3, -2, 2), origin="lower", cmap="gray", vmin=0, vmax=1, interpolation="bilinear")
        ax.add_patch(Rectangle((-3, -2), 6, 4, fill=False, lw=1.4, clip_on=False))
        for mitte, text, seite in ((-0.75, namen[0], -1), (0.75, namen[1], 1)):
            ax.add_patch(Circle((mitte, 0), 1.3, fill=False, lw=1.4))
            ax.text(seite * 1.95, 1.2, f"${text}$", ha="center", va="center", fontsize=14)
        ax.text(-2.7, 1.65, r"$\Omega$", ha="center", va="center", fontsize=13)
        for teil, text in texte.items():
            ax.text(*orte[teil], text, ha="center", va="center", fontsize=14)
        if titel:
            ax.set_title(titel, fontsize=14)
        ax.set_xlim(-3.05, 3.05)
        ax.set_ylim(-2.05, 2.05)
        ax.axis("off")
    fig.savefig(OUT / name, dpi=200, bbox_inches="tight")
    plt.close(fig)


venn("ea6-markierte-flaechen.png", [("I", ["b"], {}), ("II", ["ab", "b", "o"], {}), ("III", ["ab", "o"], {})])
venn("eb5-wandern-und-radfahren.png", [("", [], {"a": "148", "ab": "92", "b": "76", "o": "84"})], namen=("W", "R"), breite=4)


def drei_kurven(name):
    """Relative Häufigkeiten dreier Glücksräder; Kurve III springt absichtlich nach 400 Drehungen."""
    import matplotlib.pyplot as plt
    zufall = np.random.default_rng(7)
    n = np.arange(1, 601)
    kurven = []
    for titel, p in (("I", 0.7), ("II", 0.2), ("III", 0.4)):
        treffer = zufall.permutation(np.arange(600) < 600 * p)
        kurven.append((titel, np.cumsum(treffer) / n))
    h = kurven[2][1]
    h[410:] += 0.6 - h[410]
    h[400:411] = np.linspace(h[400], 0.6, 11)
    fig, ax = plt.subplots(figsize=(9, 5))
    for titel, werte in kurven:
        ax.plot(n[9:], werte[9:], "k", lw=1.6)
        ax.text(608, werte[-1], titel, va="center", fontsize=14)
    ax.set(xlim=(0, 600), ylim=(0, 1), xlabel="Anzahl $n$ der Drehungen", ylabel="relative Häufigkeit")
    ax.set_xticks(range(0, 601, 100))
    ax.set_yticks(np.arange(0, 1.01, 0.1), [f"{y:.1f}".replace(".", ",") for y in np.arange(0, 1.01, 0.1)])
    ax.xaxis.label.set_size(13)
    ax.yaxis.label.set_size(13)
    ax.tick_params(labelsize=12)
    ax.grid(color="0.85", lw=0.8)
    fig.savefig(OUT / name, dpi=200, bbox_inches="tight")
    plt.close(fig)


drei_kurven("ea12-drei-kurven.png")
venn("ea14-venn-mit-unbekannter.png", [("", [], {"a": "$2x$", "ab": "$x$", "b": "0,2", "o": "0,35"})], breite=4)
venn("ea15-flaechen-markieren-loesung.png", [("1", ["a", "ab", "o"], {}), ("2", ["o"], {}), ("3", ["a", "b"], {})])
venn("eb7-kundenkarte-und-app-loesung.png", [("", [], {"a": "0,264", "ab": "0,196", "b": "0,148", "o": "0,392"})],
     namen=("K", "A"), breite=5.4)
