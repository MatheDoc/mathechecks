---
layout: null
permalink: /lernbereiche/analysis/regression/fehlerloesungen/03-regression-anwendung.html
fehlvorstellung: "Hat die Gleichung f(x) = y zwei Lösungen, wird die kleinere genommen, ohne zu prüfen, ob das Modell dort steigt oder fällt und wonach gefragt ist."
---
## Aufgabe

In einem trockenen Sommer wird der Wasserstand eines Stausees gemessen ($t$: Wochen seit dem 1. Juni):

| $t$ in Wochen | $0$ | $3$ | $6$ | $9$ |
|---|---|---|---|---|
| Wasserstand in m | $18{,}2$ | $12$ | $11{,}4$ | $12{,}4$ |

Eine quadratische Regression ergibt $H(t)=0{,}2t^2-2{,}4t+18$. Ausflugsschiffe dürfen nur fahren, wenn der Wasserstand mindestens 14 m beträgt. Der Betrieb musste im Juni eingestellt werden. Wann kann er nach dem Modell wieder aufgenommen werden?

## Fehlerhafte Lösung

Gesucht ist die Stelle, an der $H$ den Wert $14$ annimmt:

$$\begin{aligned}
0{,}2t^2-2{,}4t+18 &= 14 \\
0{,}2t^2-2{,}4t+4 &= 0 \\
t^2-12t+20 &= 0 \\
t_1=2, \qquad t_2 &= 10
\end{aligned}$$

Der Wasserstand erreicht die 14 m zuerst bei $t_1=2$. Der Betrieb kann also 2 Wochen nach dem 1. Juni wieder aufgenommen werden.

## Auflösung

**Fehler:** Die Gleichung ist richtig gelöst, aber es wird die falsche Lösung ausgewählt. Bei $t_1=2$ fällt der Wasserstand noch und unterschreitet die 14 m. Die kleinere Lösung ist nicht automatisch die gesuchte.

**Richtig:** Wieder aufgenommen wird der Betrieb, wenn der Wasserstand steigt und 14 m erreicht. Der Graph von $H$ ist eine nach oben geöffnete Parabel mit dem Tiefpunkt bei $t=6$, danach steigt der Wasserstand. Es passt $t_2=10$: Die Schiffe können nach dem Modell 10 Wochen nach dem 1. Juni wieder fahren.

**Zusatz:** Nach 3, 6 und 9 Wochen wurden $12$ m, $11{,}4$ m und $12{,}4$ m gemessen. In dieser Zeit liegt der Wasserstand unter 14 m, ein Betrieb schon 2 Wochen nach dem 1. Juni ist also nicht möglich.
