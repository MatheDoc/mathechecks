---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/02-ableitungen-bestimmen.html
fehlvorstellung: "Ein Produkt leitet man ab, indem man jeden Faktor einzeln ableitet und die Ergebnisse multipliziert."
---
## Aufgabe

Bestimme die erste Ableitung der Funktion $f(x)=(x^2+3)(2x-5)$.

## Fehlerhafte Lösung

Ableitungen der beiden Klammern:

$$
\begin{aligned}
(x^2+3)'&=2x\\
(2x-5)'&=2
\end{aligned}
$$

Ableitung von $f$:

$$
f'(x)=2x\cdot 2=4x
$$

## Auflösung

**Fehler:** Das Produkt wurde faktorweise abgeleitet. Summand für Summand ableiten darf man nur eine Summe, für die Faktoren eines Produkts gilt das nicht. Deshalb muss man zuerst ausmultiplizieren.

**Richtig:**

$$
\begin{aligned}
f(x)&=(x^2+3)(2x-5)=2x^3-5x^2+6x-15\\
f'(x)&=6x^2-10x+6
\end{aligned}
$$

**Ohne Rechnung erkennbar:** Aus $x^2\cdot 2x$ entsteht $2x^3$, $f$ hat also den Grad $3$. Die Ableitung muss den Grad $2$ haben, $4x$ hat aber nur den Grad $1$.
