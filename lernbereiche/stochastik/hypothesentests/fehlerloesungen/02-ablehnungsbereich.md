---
layout: null
permalink: /lernbereiche/stochastik/hypothesentests/fehlerloesungen/02-ablehnungsbereich.html
fehlvorstellung: "Gewählt wird das k, bei dem die Wahrscheinlichkeit möglichst nah am Signifikanzniveau liegt, auch wenn sie es überschreitet."
---
## Aufgabe

Bei einem Paketdienst wurden bisher 10 % der Pakete verspätet zugestellt. Nach einer Umstellung der Touren vermutet die Leitung, dass der Anteil gesunken ist. Dazu werden 250 Pakete zufällig ausgewählt. Bestimmen Sie die Entscheidungsregel zum Signifikanzniveau $\alpha=5\,\%$.

## Fehlerhafte Lösung

$X$ ist die Anzahl der verspäteten Pakete unter 250, $X\sim B(250;\,0{,}1)$.

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\geq 0{,}1$ | $H_1: p<0{,}1$ |
| $A=\\{k+1,\ldots,250\\}$ | $\overline{A}=\\{0,1,\ldots,k\\}$ |

$$
\begin{align*}
P(X\leq 16)&\approx 0{,}0309\\
P(X\leq 17)&\approx 0{,}0513
\end{align*}
$$

$0{,}0513$ liegt näher an $0{,}05$ als $0{,}0309$. Also ist $k=17$ und $\overline{A}=\\{0,1,\ldots,17\\}$.

Werden höchstens 17 Pakete verspätet zugestellt, geht die Leitung von einem gesunkenen Anteil aus.

## Auflösung

**Fehler:** Gewählt wurde das $k$, dessen Wahrscheinlichkeit am nächsten an $\alpha$ liegt. Die Wahrscheinlichkeit für den Fehler 1. Art darf $\alpha$ aber nicht überschreiten. Nur unter dieser Bedingung wird der Ablehnungsbereich so groß wie möglich gewählt.

**Richtig:** $P(X\leq 17)\approx 0{,}0513>0{,}05$ ist zu groß, $P(X\leq 16)\approx 0{,}0309\leq 0{,}05$. Also $k=16$, $\overline{A}=\\{0,1,\ldots,16\\}$ und $A=\\{17,\ldots,250\\}$. Werden höchstens 16 Pakete verspätet zugestellt, geht die Leitung von einem gesunkenen Anteil aus.

**Ohne neue Rechnung erkennbar:** Mit $k=17$ beträgt die Wahrscheinlichkeit, $H_0$ fälschlich zu verwerfen, $0{,}0513$, also mehr als die erlaubten 5 %. Das Signifikanzniveau ist eine Obergrenze, kein Zielwert.
