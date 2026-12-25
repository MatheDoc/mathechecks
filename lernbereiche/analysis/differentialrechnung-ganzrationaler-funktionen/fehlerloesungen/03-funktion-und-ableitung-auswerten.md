---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/03-funktion-und-ableitung-auswerten.html
fehlvorstellung: "Die Stellen mit der Steigung m findet man, indem man den Funktionsterm gleich m setzt."
---
## Aufgabe

Gegeben ist die Funktion $f(x)=x^2-6x+12$ mit $f'(x)=2x-6$. Bestimme alle Stellen, an denen die Tangente an den Graphen von $f$ die Steigung $4$ hat.

## Fehlerhafte Lösung

$$
\begin{aligned}
x^2-6x+12&=4 && \mid -4\\
x^2-6x+8&=0
\end{aligned}
$$

Mit der $pq$-Formel:

$$
x_{1,2}=3\pm\sqrt{3^2-8}=3\pm 1
$$

An den Stellen $x_1=2$ und $x_2=4$ hat die Tangente die Steigung $4$.

## Auflösung

**Fehler:** Der Funktionsterm wurde gleich $4$ gesetzt. Damit findet man die Stellen, an denen der **Funktionswert** $4$ ist. Die Steigung der Tangente gibt aber die Ableitung an, also muss $f'(x)=4$ gelöst werden.

**Richtig:**

$$
\begin{aligned}
2x-6&=4 && \mid +6\\
2x&=10 && \mid :2\\
x&=5
\end{aligned}
$$

**Ohne Rechnung erkennbar:** Der Graph von $f$ ist eine Parabel. Ihre Steigung ist an jeder Stelle anders, deshalb kann es nicht zwei Stellen mit der Steigung $4$ geben.
