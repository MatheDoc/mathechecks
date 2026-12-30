---
layout: null
permalink: /lernbereiche/analysis/regression/fehlerloesungen/01-lineare-regression-formeln.html
fehlvorstellung: "Im Nenner der Formel für die Steigung stehen die Quadrate der y-Abweichungen statt der x-Abweichungen."
---
## Aufgabe

Die Höhe einer Sonnenblume wurde mehrmals gemessen:

| Zeit $x$ in Wochen | $1$ | $2$ | $4$ | $5$ |
| Höhe $y$ in cm | $10$ | $11$ | $17$ | $18$ |

Berechne die Gleichung der Regressionsgeraden $f(x)=m\cdot x+b$.

## Fehlerhafte Lösung

- Mittelwerte: $\bar{x}=\frac{12}{4}=3$ und $\bar{y}=\frac{56}{4}=14$

- Abweichungen von den Mittelwerten

| $x_i-\bar{x}$ | $-2$ | $-1$ | $1$ | $2$ |
| $y_i-\bar{y}$ | $-4$ | $-3$ | $3$ | $4$ |
| $(x_i-\bar{x})(y_i-\bar{y})$ | $8$ | $3$ | $3$ | $8$ |
| $(y_i-\bar{y})^2$ | $16$ | $9$ | $9$ | $16$ |

- Steigung: $m=\frac{8+3+3+8}{16+9+9+16}=\frac{22}{50}=0{,}44$

- $y$-Achsenabschnitt: $b=14-0{,}44\cdot 3=12{,}68$

- Regressionsgerade: $f(x)=0{,}44x+12{,}68$. Kontrolle mit dem Schwerpunkt: $f(3)=0{,}44\cdot 3+12{,}68=14=\bar{y}$

## Auflösung

**Fehler:** In der letzten Tabellenzeile und damit im Nenner von $m$ stehen die Quadrate $(y_i-\bar{y})^2$. Der Nenner misst aber, wie weit die $x$-Werte streuen, dort gehören die Quadrate $(x_i-\bar{x})^2$ hin.

**Richtig:** Die Quadrate $(x_i-\bar{x})^2$ sind $4$, $1$, $1$ und $4$.

$$\begin{aligned}
m &= \frac{8+3+3+8}{4+1+1+4}=\frac{22}{10}=2{,}2 \\
b &= 14-2{,}2\cdot 3=7{,}4
\end{aligned}$$

Die Regressionsgerade ist $f(x)=2{,}2x+7{,}4$.

**Zusatz:** Aus $b=\bar{y}-m\cdot\bar{x}$ folgt $f(\bar{x})=\bar{y}$ für jeden Wert von $m$. Die Kontrolle prüft nur, ob $b$ zu $m$ passt, eine falsche Steigung deckt sie nicht auf. Auffallen kann der Fehler an den Daten: Von Woche 1 bis Woche 5 wächst die Pflanze um 8 cm, das sind etwa $\frac{8}{4}=2$ cm pro Woche und nicht $0{,}44$ cm.
