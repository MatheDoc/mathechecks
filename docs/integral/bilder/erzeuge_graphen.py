"""Graphen für flaecheninhalte.md (SVG). Aufruf: python erzeuge_graphen.py"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

HIER = Path(__file__).parent
OBEN = "#4c72b0"     # Fläche oberhalb der x-Achse (positiv)
UNTEN = "#dd8452"    # Fläche unterhalb der x-Achse (negativ)
KURVE = "#1f1f1f"

plt.rcParams.update({
    "font.size": 9,
    "mathtext.fontset": "cm",
    "svg.fonttype": "path",
})


def komma(v):
    s = f"{v:g}".replace("-", "−")
    return s.replace(".", ",")


def zeichne(name, f, xbereich, ybereich, a, b, xticks, yticks, beschriftung,
            vorzeichen=(), a_text=None, b_text=None, gitter=True, groesse=(3.0, 2.4),
            x_zahlen_oben=False):
    fig, ax = plt.subplots(figsize=groesse)
    x0, x1 = xbereich
    y0, y1 = ybereich

    # Fläche
    xs = np.linspace(a, b, 600)
    ys = f(xs)
    ax.fill_between(xs, ys, 0, where=ys >= 0, interpolate=True, color=OBEN, alpha=0.35, lw=0)
    ax.fill_between(xs, ys, 0, where=ys <= 0, interpolate=True, color=UNTEN, alpha=0.35, lw=0)

    # Graph
    xg = np.linspace(x0, x1, 800)
    ax.plot(xg, f(xg), color=KURVE, lw=1.6, zorder=3)

    # Achsen durch den Ursprung mit Pfeilen
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.spines["left"].set_position(("data", 0))
    ax.spines["bottom"].set_position(("data", 0))
    ax.plot(1, 0, ">k", transform=ax.get_yaxis_transform(), clip_on=False, ms=4)
    ax.plot(0, 1, "^k", transform=ax.get_xaxis_transform(), clip_on=False, ms=4)
    ax.set_xlim(x0, x1)
    ax.set_ylim(y0, y1)
    ax.text(1, 0, r"  $x$", transform=ax.get_yaxis_transform(), va="center", ha="left")
    ax.text(0, 1, r"$y$  ", transform=ax.get_xaxis_transform(), va="center", ha="right")

    ax.set_xticks(xticks)
    ax.set_yticks(yticks)
    ax.set_xticklabels([komma(t) for t in xticks])
    ax.set_yticklabels([komma(t) for t in yticks])
    ax.tick_params(length=2.5, labelsize=7.5, colors="#444")
    for lbl in ax.get_yticklabels():
        lbl.set_horizontalalignment("right")
    if x_zahlen_oben:  # Graph unterhalb: Zahlen über die Achse, nicht in die Fläche
        ax.tick_params(axis="x", pad=-13)
    if gitter:
        ax.set_xticks(np.arange(np.ceil(x0), np.floor(x1) + 1), minor=True)
        ax.set_yticks(np.arange(np.ceil(y0), np.floor(y1) + 1), minor=True)
        ax.grid(which="both", color="#e6e6e6", lw=0.5, zorder=0)
        ax.tick_params(which="minor", length=0)
        ax.set_axisbelow(True)

    # Grenzen markieren
    for g, t in ((a, a_text), (b, b_text)):
        ax.plot([g, g], [0, f(g)], color=KURVE, lw=0.7, ls=(0, (3, 2)), zorder=2)
        if t:
            ax.text(g, -0.04 * (y1 - y0) if f(g) >= 0 else 0.04 * (y1 - y0), t,
                    ha="center", va="top" if f(g) >= 0 else "bottom", fontsize=10)

    for (px, py, txt, farbe) in vorzeichen:
        ax.text(px, py, txt, ha="center", va="center", fontsize=10, color=farbe, fontweight="bold")

    tx, ty, tt = beschriftung
    ax.text(tx, ty, tt, fontsize=10, ha="left", va="center")

    fig.tight_layout(pad=0.3)
    fig.savefig(HIER / f"{name}.svg", transparent=True)
    plt.close(fig)


DUNKEL_OBEN = "#2d4f86"
DUNKEL_UNTEN = "#a3521f"

# Satz: allgemeine Funktion, Fläche teils oberhalb, teils unterhalb
g = lambda x: 0.075 * (x + 0.6) * (x - 3.4) * (x - 6.6) + 0.1
zeichne("satz", g, (-0.8, 7.6), (-2.3, 2.6), 0.8, 6.2,
        xticks=[], yticks=[], gitter=False, a_text=r"$a$", b_text=r"$b$",
        beschriftung=(6.6, 2.0, r"$G_f$"),
        vorzeichen=[(2.0, 0.7, "+", DUNKEL_OBEN), (5.0, -0.45, "−", DUNKEL_UNTEN)])

# Beispiel 1: f(x) = 0,3x², von 2 bis 4
zeichne("beispiel-1", lambda x: 0.3 * x**2, (-1.2, 5.2), (-0.8, 6.9), 2, 4,
        xticks=[1, 2, 3, 4, 5], yticks=[2, 4, 6],
        beschriftung=(3.2, 5.4, r"$G_f$"),
        vorzeichen=[(3.15, 1.1, "+", DUNKEL_OBEN)])

# Beispiel 2: f(x) = -0,6x² + x - 2, von -1 bis 3
zeichne("beispiel-2", lambda x: -0.6 * x**2 + x - 2, (-1.8, 3.8), (-6.2, 1.0), -1, 3,
        xticks=[-1, 1, 2, 3], yticks=[-2, -4, -6],
        beschriftung=(2.2, -5.0, r"$G_f$"), x_zahlen_oben=True,
        vorzeichen=[(1.0, -1.0, "−", DUNKEL_UNTEN)])

# Beispiel 3: f(x) = 0,1x³ - x, von -2,5 bis 2,5
zeichne("beispiel-3", lambda x: 0.1 * x**3 - x, (-3.6, 3.6), (-2.4, 2.7), -2.5, 2.5,
        xticks=[-3, -2, -1, 1, 2, 3], yticks=[-2, -1, 1, 2],
        beschriftung=(2.6, 1.6, r"$G_f$"),
        vorzeichen=[(-1.4, 0.55, "+", DUNKEL_OBEN), (1.4, -0.55, "−", DUNKEL_UNTEN)])

# Beispiel 4: f(x) = 0,42x² - 0,8x - 3, von 0 bis 5
zeichne("beispiel-4", lambda x: 0.42 * x**2 - 0.8 * x - 3, (-1.4, 5.5), (-3.8, 4.9), 0, 5,
        xticks=[1, 2, 3, 4, 5], yticks=[-2, 2, 4],
        beschriftung=(3.75, 3.2, r"$G_f$"),
        vorzeichen=[(1.8, -1.6, "−", DUNKEL_UNTEN), (4.6, 0.8, "+", DUNKEL_OBEN)])

print("fertig:", sorted(p.name for p in HIER.glob("*.svg")))
