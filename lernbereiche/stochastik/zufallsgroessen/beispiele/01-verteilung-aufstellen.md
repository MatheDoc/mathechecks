---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/beispiele/01-verteilung-aufstellen.html
---

Eine Manufaktur stellt Holzspielzeug her. Mit der Wahrscheinlichkeit $0{,}05$ hat ein Spielzeug einen Lackfehler ($L$), unabhängig davon mit der Wahrscheinlichkeit $0{,}1$ einen Montagefehler ($M$).

Einwandfreie Spielzeuge werden für 40&nbsp;€ verkauft, Spielzeuge mit genau einem Fehler als B-Ware für 25&nbsp;€. Spielzeuge mit beiden Fehlern sind unverkäuflich und verursachen Entsorgungskosten von 2&nbsp;€. Die variablen Stückkosten betragen 15&nbsp;€.

Die Zufallsgröße $X$ beschreibt den Deckungsbeitrag pro Spielzeug. Gesucht ist die Wahrscheinlichkeitsverteilung von $X$.

{% include baumdiagramm-allgemein.html baum="L[0,05](M[0,1] M̅[0,9]) L̅[0,95](M[0,1] M̅[0,9])" %}

**Werte zuordnen:** Der Deckungsbeitrag ist Erlös minus variable Kosten (und gegebenenfalls Entsorgungskosten):

$$
\begin{align*}
\text{einwandfrei:} &\quad 40 - 15 = 25 \\
\text{genau ein Fehler:} &\quad 25 - 15 = 10 \\
\text{beide Fehler:} &\quad 0 - 15 - 2 = -17
\end{align*}
$$

**Wahrscheinlichkeiten:** Entlang der Pfade multiplizieren, Pfade mit gleichem Wert addieren. Genau ein Fehler tritt auf den Pfaden $L\overline{M}$ und $\overline{L}M$ auf.

$$
\begin{align*}
P(X = 25) &= 0{,}95 \cdot 0{,}9 = 0{,}855 \\
P(X = 10) &= 0{,}05 \cdot 0{,}9 + 0{,}95 \cdot 0{,}1 = 0{,}045 + 0{,}095 = 0{,}14 \\
P(X = -17) &= 0{,}05 \cdot 0{,}1 = 0{,}005
\end{align*}
$$

Damit lautet die Verteilung:

| $x_i$        | $-17$     | $10$     | $25$      |
| ------------ | --------- | -------- | --------- |
| $P(X = x_i)$ | $0{,}005$ | $0{,}14$ | $0{,}855$ |

Kontrolle: $0{,}005 + 0{,}14 + 0{,}855 = 1$.
