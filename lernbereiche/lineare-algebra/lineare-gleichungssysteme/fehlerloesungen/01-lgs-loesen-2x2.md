---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/fehlerloesungen/01-lgs-loesen-2x2.html
fehlvorstellung: "Beim Subtrahieren zweier Gleichungen wird das Minuszeichen in der abgezogenen Gleichung übersehen: Statt $3y-(-2y)$ wird $3y-2y$ gerechnet."
---
## Aufgabe

Löse das lineare Gleichungssystem.

$$
\begin{align*}
\mathrm{I}:\quad 2x + 3y &= 19 \\
\mathrm{II}:\quad 2x - 2y &= 4
\end{align*}
$$

## Fehlerhafte Lösung

Vor $x$ steht in beiden Gleichungen $2$, also fällt $x$ beim Subtrahieren heraus. $\mathrm{I}-\mathrm{II}$: $3y-2y=19-4$, also $y=15$. Einsetzen in $\mathrm{I}$: $2x+3\cdot 15=19$, also $2x=-26$ und $x=-13$.

## Auflösung

**Fehler:** Beim Subtrahieren wurde das Minuszeichen vor $2y$ in Gleichung $\mathrm{II}$ übersehen. Abgezogen wird die ganze Gleichung $\mathrm{II}$, also auch $-2y$: $3y-(-2y)=3y+2y=5y$. Wer subtrahiert, muss jedes Vorzeichen der abgezogenen Gleichung umkehren.

**Richtig:**

$$
\begin{align*}
\mathrm{I}-\mathrm{II}:\quad 5y &= 15\\
y &= 3
\end{align*}
$$

Einsetzen in $\mathrm{I}$: $2x+3\cdot 3=19$, also $2x=10$ und $x=5$.

**Probe:** Sie zeigt den Fehler. Mit $x=-13$, $y=15$ ist die erste Gleichung erfüllt, $2\cdot(-13)+3\cdot 15=19$, weil $x$ aus ihr berechnet wurde. Die zweite ergibt $2\cdot(-13)-2\cdot 15=-56\neq 4$. Deshalb gehört die Probe in beide Gleichungen. Mit $x=5$, $y=3$ gilt $10+9=19$ und $10-6=4$.
