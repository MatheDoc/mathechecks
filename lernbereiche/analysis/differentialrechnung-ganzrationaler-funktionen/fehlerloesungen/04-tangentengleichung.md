---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/04-tangentengleichung.html
fehlvorstellung: "Die Steigung der Normale erhält man, indem man nur das Vorzeichen der Tangentensteigung ändert."
---
## Aufgabe

Bestimme die Gleichung der Normale an den Graphen von $f(x)=x^2-3x+4$ an der Stelle $x=3$.

## Fehlerhafte Lösung

Mit $f'(x)=2x-3$ ergeben sich Berührpunkt und Steigung der Tangente:

$$
\begin{aligned}
f(3)&=3^2-3\cdot 3+4=4\\
f'(3)&=2\cdot 3-3=3
\end{aligned}
$$

Die Normale hat die Steigung $m_n=-3$. Einsetzen von $P(3 \mid 4)$ ergibt $4=-3\cdot 3+b$, also $b=13$. Die Normale hat die Gleichung $n(x)=-3x+13$.

## Auflösung

**Fehler:** Für die Steigung der Normale wurde nur das Vorzeichen geändert. Damit zwei Geraden senkrecht aufeinander stehen, muss man zusätzlich den Kehrwert bilden: $m_n=-\frac{1}{f'(3)}=-\frac{1}{3}$.

**Richtig:**

$$
\begin{aligned}
4&=-\frac{1}{3}\cdot 3+b\\
4&=-1+b\\
b&=5
\end{aligned}
$$

Die Normale hat die Gleichung $n(x)=-\frac{1}{3}x+5$.

**Ohne neue Rechnung erkennbar:** Die Tangente steigt steil, also muss die Normale flach fallen. Mit der Steigung $-3$ fällt sie aber genauso steil, wie die Tangente steigt. Auch das Produkt der Steigungen ist nicht $-1$.
