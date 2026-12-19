---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/01-tilgungsplan-aufstellen.html
fehlvorstellung: "Die Zinsen werden in jedem Jahr aus der ursprünglichen Darlehenssumme berechnet statt aus der Restschuld zu Jahresbeginn."
---
## Aufgabe

Ein Getränkehandel nimmt für ein neues Kühlhaus ein Darlehen über $45\,000$ € auf. Der Zinssatz beträgt $4{,}5\,\%$, die Rückzahlung erfolgt durch Annuitätentilgung in 8 Jahren mit einer Annuität von $6\,822{,}43$ €. Stelle die ersten beiden Zeilen des Tilgungsplans auf.

## Fehlerhafte Lösung

**Zeile 1**

$$\begin{aligned}
Z_1 &= 45\,000 \cdot 0{,}045 = 2\,025{,}00 \\
T_1 &= 6\,822{,}43 - 2\,025{,}00 = 4\,797{,}43 \\
RK_1 &= 45\,000 - 4\,797{,}43 = 40\,202{,}57
\end{aligned}$$

**Zeile 2**

$$\begin{aligned}
Z_2 &= 45\,000 \cdot 0{,}045 = 2\,025{,}00 \\
T_2 &= 6\,822{,}43 - 2\,025{,}00 = 4\,797{,}43 \\
RK_2 &= 40\,202{,}57 - 4\,797{,}43 = 35\,405{,}14
\end{aligned}$$

## Auflösung

**Fehler:** In Zeile 2 wurden die Zinsen aus der Darlehenssumme von 45 000 € berechnet. Zinsen fallen aber nur auf die Schuld an, die zu Beginn des Jahres noch offen ist, also auf $RK_1=40\,202{,}57$ €. Zeile 1 ist richtig.

**Richtig:**

$$\begin{aligned}
Z_2 &= 40\,202{,}57 \cdot 0{,}045 \approx 1\,809{,}12 \\
T_2 &= 6\,822{,}43 - 1\,809{,}12 = 5\,013{,}31 \\
RK_2 &= 40\,202{,}57 - 5\,013{,}31 = 35\,189{,}26
\end{aligned}$$

**Plausibilität:** Nach dem ersten Jahr ist die Schuld kleiner, also müssen die Zinsen sinken und bei gleicher Annuität die Tilgung steigen. In der fehlerhaften Lösung sind Zinsen und Tilgung in beiden Zeilen gleich. So bliebe die Tilgung jedes Jahr bei 4 797,43 €, und nach 8 Jahren wären erst $8\cdot 4\,797{,}43=38\,379{,}44$ € getilgt.
