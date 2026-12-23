---
layout: null
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/fehlerloesungen/05-abschoepfung-kr.html
fehlvorstellung: "Der Gleichgewichtspreis wird in der Zielfunktion nicht abgezogen, maximiert wird also der ganze Umsatz auf dem Teilmarkt statt des zusätzlich eingenommenen Betrags."
---
## Aufgabe

Auf einem Markt gilt $p_N(x)=-2x+100$ ($x$ in ME, $p$ in GE/ME). Das Marktgleichgewicht liegt bei $(30\mid 40)$. Bestimme den Teilmarktpreis, bei dem die Konsumentenrente maximal abgeschöpft wird, und den abgeschöpften Betrag.

## Fehlerhafte Lösung

Der abgeschöpfte Betrag ist Teilmarktmenge mal Teilmarktpreis:

$$
\begin{aligned}
A(x_2)&=x_2\cdot(-2x_2+100)=-2x_2^2+100x_2\\
A'(x_2)&=-4x_2+100=0\\
x_2&=25
\end{aligned}
$$

Wegen $A^{\prime\prime}(x_2)=-4<0$ liegt ein Maximum vor. Der Teilmarktpreis ist $p_2=p_N(25)=50$ GE/ME, abgeschöpft werden $A(25)=25\cdot 50=1\,250$ GE.

## Auflösung

**Fehler:** Teilmarktmenge mal Teilmarktpreis ist der ganze Umsatz auf dem Teilmarkt. Den Gleichgewichtspreis hätten die Käufer aber ohnehin bezahlt. Abgeschöpft wird pro ME nur der Aufschlag $p_2-p_G$ auf den Gleichgewichtspreis.

**Richtig:**

$$
\begin{aligned}
A(x_2)&=x_2\cdot(-2x_2+100-40)=-2x_2^2+60x_2\\
A'(x_2)&=-4x_2+60=0\\
x_2&=15
\end{aligned}
$$

Wegen $A^{\prime\prime}(x_2)=-4<0$ liegt ein Maximum vor. Der Teilmarktpreis ist $p_2=p_N(15)=70$ GE/ME, abgeschöpft werden $A(15)=15\cdot(70-40)=450$ GE.

**Plausibilität:** Die gesamte Konsumentenrente beträgt $\frac{1}{2}\cdot 30\cdot(100-40)=900$ GE. Mehr als das kann nicht abgeschöpft werden, 1 250 GE sind also unmöglich.
