---
layout: null
permalink: /lernbereiche/stochastik/hypothesentests/fehlerloesungen/03-parameter-aus-fehlerwahrscheinlichkeit.html
fehlvorstellung: "Ist die Wahrscheinlichkeit für den Fehler 1. Art gegeben, wird der Annahmebereich statt des Ablehnungsbereichs angesetzt."
---
## Aufgabe

Ein Fitnessstudio bietet seinen Mitgliedern einen Ernährungskurs an. Es wird vermutet, dass der Anteil der Mitglieder, die den Kurs buchen, gestiegen ist. Dazu wird ein rechtsseitiger Test durchgeführt: 50 Mitglieder werden zufällig ausgewählt. Buchen mindestens 19 von ihnen den Kurs, wird $H_0$ verworfen. Die Wahrscheinlichkeit für den Fehler 1. Art beträgt $0{,}0590$. Bestimme den bisherigen Anteil $p_0$.

## Fehlerhafte Lösung

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\leq p_0$ | $H_1: p>p_0$ |
| $A=\\{0,1,\ldots,18\\}$ | $\overline{A}=\\{19,20,\ldots,50\\}$ |

Es muss gelten:

$$
P(X\leq 18)=\operatorname{Bcd}(0;18;50;p_0)=0{,}0590
$$

Durch Probieren mit dem Rechner:

$$
\begin{align*}
\operatorname{Bcd}(0;18;50;0{,}47)&=0{,}0775>0{,}0590\\
\operatorname{Bcd}(0;18;50;0{,}48)&=0{,}0590\\
\operatorname{Bcd}(0;18;50;0{,}49)&=0{,}0441<0{,}0590
\end{align*}
$$

Damit gilt $p_0=0{,}48$: Bisher buchten 48 % der Mitglieder den Kurs.

## Auflösung

**Fehler:** Angesetzt wurde die Wahrscheinlichkeit des Annahmebereichs $P(X\leq 18)$. Ein Fehler 1. Art bedeutet aber, dass $H_0$ verworfen wird, obwohl sie wahr ist: Das Ergebnis liegt im Ablehnungsbereich. Anzusetzen ist $P(X\geq 19)$, berechnet mit $p_0$.

**Richtig:**

$$
P(X\geq 19)=\operatorname{Bcd}(19;50;50;p_0)=0{,}0590
$$

$$
\begin{align*}
\operatorname{Bcd}(19;50;50;0{,}26)&=0{,}0418<0{,}0590\\
\operatorname{Bcd}(19;50;50;0{,}27)&=0{,}0590\\
\operatorname{Bcd}(19;50;50;0{,}28)&=0{,}0809>0{,}0590
\end{align*}
$$

Damit gilt $p_0=0{,}27$: Bisher buchten 27 % der Mitglieder den Kurs.

**Plausibilität:** Bei $p_0=0{,}48$ würden im Mittel $50\cdot 0{,}48=24$ Mitglieder buchen, also ein Wert im Ablehnungsbereich. $H_0$ würde dann meistens verworfen, obwohl sie wahr ist; eine kleine Wahrscheinlichkeit für den Fehler 1. Art von $0{,}0590$ ist so nicht möglich. Der Erwartungswert unter $H_0$ muss im Annahmebereich liegen, deutlich unter 19.
