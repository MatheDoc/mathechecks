---
layout: null
permalink: /lernbereiche/stochastik/zufallsgroessen/fehlerloesungen/01-verteilung-aufstellen.html
fehlvorstellung: "Als Wert der Zufallsgröße „Gewinn“ wird die Auszahlung eingetragen, ohne den Einsatz abzuziehen."
---
## Aufgabe

Bei einem Torwandschießen auf einem Vereinsfest schießt man zweimal. Jeder Schuss trifft unabhängig vom anderen mit der Wahrscheinlichkeit $0{,}25$ ($T$). Der Einsatz beträgt 3&nbsp;€. Bei zwei Treffern werden 15&nbsp;€ ausgezahlt, bei genau einem Treffer 5&nbsp;€, sonst nichts. Die Zufallsgröße $X$ beschreibt den Gewinn einer schießenden Person in €.

Stelle die Wahrscheinlichkeitsverteilung von $X$ auf.

## Fehlerhafte Lösung

{% include baumdiagramm-allgemein.html baum="T[0,25](T[0,25] T̅[0,75]) T̅[0,75](T[0,25] T̅[0,75])" %}

Werte: zwei Treffer $15$, genau ein Treffer $5$, kein Treffer $0$.

$$
\begin{align*}
P(X = 15) &= 0{,}25 \cdot 0{,}25 = 0{,}0625 \\
P(X = 5) &= 0{,}25 \cdot 0{,}75 + 0{,}75 \cdot 0{,}25 = 0{,}1875 + 0{,}1875 = 0{,}375 \\
P(X = 0) &= 0{,}75 \cdot 0{,}75 = 0{,}5625
\end{align*}
$$

| $x_i$        | $0$        | $5$       | $15$       |
| ------------ | ---------- | --------- | ---------- |
| $P(X = x_i)$ | $0{,}5625$ | $0{,}375$ | $0{,}0625$ |

Kontrolle: $0{,}5625 + 0{,}375 + 0{,}0625 = 1$.

## Auflösung

**Fehler bei den Werten:** Eingetragen sind die Auszahlungen, gefragt ist aber der Gewinn, also Auszahlung minus Einsatz. Der Einsatz von 3&nbsp;€ wurde bei keinem Pfad abgezogen. Dahinter steckt die Vorstellung, der Gewinn sei das, was man ausgezahlt bekommt. Die Wahrscheinlichkeiten und die Kontrolle sind richtig.

**Richtig:** Werte $15-3=12$, $5-3=2$ und $0-3=-3$:

| $x_i$        | $-3$       | $2$       | $12$       |
| ------------ | ---------- | --------- | ---------- |
| $P(X = x_i)$ | $0{,}5625$ | $0{,}375$ | $0{,}0625$ |

**Ohne Rechnung erkennbar:** Ohne Treffer verliert man den Einsatz, der Gewinn muss dann negativ sein. In der Tabelle steht aber kein negativer Wert.
