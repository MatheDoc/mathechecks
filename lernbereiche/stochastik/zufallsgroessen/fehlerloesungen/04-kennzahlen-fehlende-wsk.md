---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/fehlerloesungen/04-kennzahlen-fehlende-wsk.html
fehlvorstellung: "Der Gewinn des Betreibers wird mit positivem Vorzeichen als Erwartungswert des Gewinns der Spielenden angesetzt."
---
## Aufgabe

Beim Stadtfest bietet ein Verein ein Torwandschießen an. Ein Spiel kostet 2&nbsp;€ Einsatz, dafür schießt man dreimal. Bei keinem Treffer gibt es nichts, bei einem Treffer werden 2&nbsp;€ ausgezahlt, bei zwei Treffern 6&nbsp;€ und bei drei Treffern ein Hauptgewinn von $a$&nbsp;€. Die Zufallsgröße $X$ beschreibt den Gewinn einer spielenden Person (Auszahlung minus Einsatz) in €:

| $x_i$        | $-2$ | $0$     | $4$      | $a-2$    |
| ------------ | ---- | ------- | -------- | -------- |
| $P(X = x_i)$ | $y$  | $0{,}3$ | $0{,}06$ | $0{,}02$ |

Bestimme die Wahrscheinlichkeit $y$ für keinen Treffer und den Hauptgewinn $a$ so, dass der Verein pro Spiel im Mittel 0,50&nbsp;€ Gewinn macht.

## Fehlerhafte Lösung

**Fehlende Wahrscheinlichkeit:**

$$
y = 1 - (0{,}3 + 0{,}06 + 0{,}02) = 0{,}62
$$

**Bedingung als Gleichung:** Der Verein soll im Mittel 0,50&nbsp;€ Gewinn machen, also gilt $E(X) = 0{,}5$:

$$
(-2) \cdot 0{,}62 + 0 \cdot 0{,}3 + 4 \cdot 0{,}06 + (a-2) \cdot 0{,}02 = 0{,}5
$$

**Nach $a$ auflösen:**

$$
\begin{align*}
-1{,}24 + 0 + 0{,}24 + 0{,}02a - 0{,}04 &= 0{,}5 \\
0{,}02a - 1{,}04 &= 0{,}5 \quad |+1{,}04 \\
0{,}02a &= 1{,}54 \quad |:0{,}02 \\
a &= 77
\end{align*}
$$

Der Hauptgewinn beträgt 77&nbsp;€.

## Auflösung

**Fehler bei der Bedingung:** $X$ beschreibt den Gewinn der Spielenden, nicht den des Vereins. Was der Verein im Mittel gewinnt, verlieren die Spielenden im Mittel. Richtig ist deshalb $E(X) = -0{,}5$. Dahinter steckt die Vorstellung, die Vorgabe könne unabhängig von der Sicht der Zufallsgröße als Erwartungswert übernommen werden. Die fehlende Wahrscheinlichkeit $y = 0{,}62$ ist richtig.

**Richtig:**

$$
\begin{align*}
(-2) \cdot 0{,}62 + 0 \cdot 0{,}3 + 4 \cdot 0{,}06 + (a-2) \cdot 0{,}02 &= -0{,}5 \\
0{,}02a - 1{,}04 &= -0{,}5 \quad |+1{,}04 \\
0{,}02a &= 0{,}54 \quad |:0{,}02 \\
a &= 27
\end{align*}
$$

Der Hauptgewinn beträgt 27&nbsp;€.

**Probe:** Im Mittel zahlt der Verein pro Spiel $2 \cdot 0{,}3 + 6 \cdot 0{,}06 + 27 \cdot 0{,}02 = 0{,}6 + 0{,}36 + 0{,}54 = 1{,}5$, also 1,50&nbsp;€ aus. Bei 2&nbsp;€ Einsatz bleiben ihm im Mittel $2 - 1{,}5 = 0{,}5$, also 0,50&nbsp;€ pro Spiel. Mit dem Hauptgewinn von 77&nbsp;€ würde er im Mittel $0{,}6 + 0{,}36 + 1{,}54 = 2{,}5$, also 2,50&nbsp;€ pro Spiel auszahlen und 0,50&nbsp;€ pro Spiel verlieren.
