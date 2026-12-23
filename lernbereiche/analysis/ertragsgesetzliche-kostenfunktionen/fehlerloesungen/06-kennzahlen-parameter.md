---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/06-kennzahlen-parameter.html
fehlvorstellung: "Aus „die Preisuntergrenze soll kleiner sein“ wird „der Parameter muss kleiner sein“, ohne zu prüfen, wie die Kennzahl vom Parameter abhängt."
---
## Aufgabe

Die Kosten einer Kerzenmanufaktur werden durch die ertragsgesetzliche Kostenfunktion $K_b(x)=0{,}5x^3-bx^2+26x+60$ mit $0 < b\leq 6$ beschrieben ($x$ in ME, $K_b(x)$ in GE). Ein Konkurrent bietet Kerzen für 18 GE/ME an. Bestimme die Werte von $b$, für die die kurzfristige Preisuntergrenze der Manufaktur unter diesem Preis liegt.

## Fehlerhafte Lösung

**Betriebsminimum:** $k_{v,b}(x)=0{,}5x^2-bx+26$ und $k_{v,b}'(x)=x-b=0$ ergeben $x_{BM}=b$. Wegen $k_{v,b}^{\prime\prime}(x)=1>0$ liegt ein Minimum vor.

**Kurzfristige Preisuntergrenze:**

$$
KPU=k_{v,b}(b)=0{,}5b^2-b^2+26=26-0{,}5b^2
$$

**Grenze:**

$$
\begin{align*}
26-0{,}5b^2&=18\\
b^2&=16
\end{align*}
$$

Wegen $b>0$ ist $b=4$.

**Bereich:** Die kurzfristige Preisuntergrenze soll kleiner als 18 GE/ME sein, also muss $b$ kleiner als 4 sein. Das Ergebnis lautet $0 < b < 4$.

## Auflösung

**Fehler:** Der Schluss im letzten Schritt. Eine kleinere Preisuntergrenze gehört hier nicht zu einem kleineren, sondern zu einem größeren Wert von $b$: In $KPU=26-0{,}5b^2$ wird umso mehr abgezogen, je größer $b$ ist.

**Richtig:** Die kurzfristige Preisuntergrenze liegt für $b>4$ unter 18 GE/ME. Zusammen mit $0 < b\leq 6$ ergibt sich $4 < b\leq 6$.

**Testwert:** $b=2$ liegt im falschen Bereich, ergibt aber $KPU=26-0{,}5\cdot 4=24>18$. Dagegen ergibt $b=6$ den Wert $KPU=26-0{,}5\cdot 36=8<18$.
