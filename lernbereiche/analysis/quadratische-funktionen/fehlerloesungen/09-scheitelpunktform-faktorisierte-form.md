---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/09-scheitelpunktform-faktorisierte-form.html
fehlvorstellung: "Bei der quadratischen Ergänzung mit a ≠ 1 wird die abgezogene Zahl aus der Klammer gezogen, ohne sie mit a zu multiplizieren."
---
## Aufgabe

Gegeben ist $f(x)=-0{,}25x^2-2x+1$. Bestimme die Scheitelpunktform und den Scheitelpunkt.

## Fehlerhafte Lösung

- Ausklammern

    $$f(x)=-0{,}25(x^2+8x)+1$$

- Quadratisch ergänzen

    $$\begin{aligned}
    f(x) &= -0{,}25(x^2+8x+16-16)+1 \\
    &= -0{,}25(x+4)^2-16+1 \\
    &= -0{,}25(x+4)^2-15
    \end{aligned}$$

- Scheitelpunkt: $S(-4 \mid -15)$

## Auflösung

**Fehler:** Die $-16$ steht in der Klammer, und vor der Klammer steht der Faktor $-0{,}25$. Er gehört zu jedem Summanden in der Klammer. Beim Herausziehen wird aus $-16$ deshalb $-0{,}25\cdot(-16)=4$, hier wurde die $-16$ unverändert übernommen.

**Richtig:**

$$\begin{aligned}
f(x) &= -0{,}25(x^2+8x+16-16)+1 \\
&= -0{,}25(x+4)^2+4+1 \\
&= -0{,}25(x+4)^2+5
\end{aligned}$$

Der Scheitelpunkt ist $S(-4 \mid 5)$. Kontrolle: $f(-4)=-4+8+1=5$

**Zusatz:** Es ist $f(0)=1$. Wegen $a=-0{,}25<0$ ist die Parabel nach unten geöffnet, der Scheitelpunkt ist also ihr höchster Punkt. Der Punkt $(0 \mid 1)$ liegt aber höher als $(-4 \mid -15)$.
