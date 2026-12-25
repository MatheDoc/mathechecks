---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/11-kruemmungsintervalle.html
fehlvorstellung: "Nach dem Teilen der Gleichung durch eine negative Zahl hat der vereinfachte Term noch dieselben Vorzeichen wie die zweite Ableitung."
---
## Aufgabe

Bestimme die Krümmungsintervalle der Funktion $f(x)=-0{,}25x^4+x^3+4{,}5x^2+2x-5$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)&=-x^3+3x^2+9x+2\\
f^{\prime\prime}(x)&=-3x^2+6x+9\\
-3x^2+6x+9&=0 && \mid :(-3)\\
x^2-2x-3&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1^2+3}=1\pm 2$, also $x_1=-1$ und $x_2=3$.

| Intervall | $(-\infty;-1]$ | $[-1;3]$ | $[3;\infty)$ |
|---|---|---|---|
| Teststelle | $x=-2$ | $x=0$ | $x=4$ |
| Wert von $x^2-2x-3$ | $5$ | $-3$ | $5$ |
| Vorzeichen | $+$ | $-$ | $+$ |
| Folgerung | linksgekrümmt | rechtsgekrümmt | linksgekrümmt |

Ergebnis: $f$ ist linksgekrümmt auf $(-\infty;-1]$ und $[3;\infty)$ und rechtsgekrümmt auf $[-1;3]$.

## Auflösung

**Fehler:** Die Teststellen wurden in den vereinfachten Term $x^2-2x-3$ statt in $f^{\prime\prime}(x)$ eingesetzt. Beim Teilen durch $-3$ bleiben zwar die Nullstellen gleich, aber alle Vorzeichen kehren sich um.

**Richtig:** Die Nullstellen von $f^{\prime\prime}$ stimmen. An den Teststellen gilt

$$
\begin{aligned}
f^{\prime\prime}(-2)&=-12-12+9=-15<0\\
f^{\prime\prime}(0)&=9>0\\
f^{\prime\prime}(4)&=-48+24+9=-15<0
\end{aligned}
$$

$f$ ist rechtsgekrümmt auf $(-\infty;-1]$ und $[3;\infty)$ und linksgekrümmt auf $[-1;3]$.

**Am Funktionsterm erkennbar:** Der Term beginnt mit $-0{,}25x^4$. Weit links kommt der Graph also von unten, weit rechts geht er nach unten, und zwar immer steiler. Außen muss er deshalb rechtsgekrümmt sein.
