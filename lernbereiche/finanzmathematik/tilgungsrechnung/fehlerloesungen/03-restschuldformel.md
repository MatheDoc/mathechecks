---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/03-restschuldformel.html
fehlvorstellung: "Die letzte Annuität wird mit der Restschuld $RK_{n-1}$ gleichgesetzt; die Zinsen des letzten Jahres fehlen."
---
## Aufgabe

Eine Physiotherapiepraxis finanziert neue Behandlungsgeräte mit einem Annuitätendarlehen über $50\,000$ € zu $6\,\%$. Die Laufzeit beträgt 8 Jahre, die jährliche Annuität $8\,051{,}80$ €. Berechne die letzte Annuität und die Rundungsdifferenz.

## Fehlerhafte Lösung

Im 8. Jahr wird die Restschuld getilgt, die nach 7 Jahren noch offen ist:

$$
\begin{aligned}
RK_7&=50\,000\cdot 1{,}06^7-\frac{8\,051{,}80\cdot(1{,}06^7-1)}{0{,}06}\\
&\approx 75\,181{,}51-67\,585{,}50\approx 7\,596{,}01\,\text{€}
\end{aligned}
$$

Die letzte Annuität ist also $A_8=RK_7\approx 7\,596{,}01$ €. Sie liegt um $8\,051{,}80-7\,596{,}01=455{,}79$ € unter der vereinbarten Annuität. Die Rundungsdifferenz beträgt 455,79 €.

## Auflösung

**Fehler:** Die letzte Annuität wurde mit der Restschuld $RK_7$ gleichgesetzt. $RK_7$ ist nur die Tilgung des letzten Jahres. Auf diese Restschuld fallen im 8. Jahr aber noch Zinsen an, und die Annuität besteht aus Tilgung und Zinsen.

**Richtig:** $Z_8=7\,596{,}01\cdot 0{,}06\approx 455{,}76$ €, also

$$
A_8=RK_7\cdot 1{,}06\approx 8\,051{,}77\,\text{€}
$$

Die letzte Annuität liegt um $8\,051{,}80-8\,051{,}77=0{,}03$ € unter der vereinbarten Annuität. Die Rundungsdifferenz beträgt 0,03 €.

**Plausibilität:** Die Rundungsdifferenz entsteht nur dadurch, dass die Annuität auf Cent gerundet wurde. Sie kann deshalb nur wenige Cent betragen, nicht 455,79 €. Die fehlenden 455,79 € sind fast genau die Zinsen eines Jahres auf die letzte Restschuld.
