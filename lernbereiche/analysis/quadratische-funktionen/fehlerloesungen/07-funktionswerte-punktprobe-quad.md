---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/07-funktionswerte-punktprobe-quad.html
fehlvorstellung: "Die pq-Formel wird auf x² + px + q = y₀ angewendet, ohne y₀ vorher auf die linke Seite zu bringen. Berechnet werden dadurch die Nullstellen."
---
## Aufgabe

Gegeben ist $f(x)=0{,}5x^2-3x+2{,}5$. Bestimme alle Stellen $x$ mit $f(x)=-1{,}5$.

## Fehlerhafte Lösung

- Gleichung aufstellen und durch $0{,}5$ teilen

    $$\begin{aligned}
    0{,}5x^2-3x+2{,}5 &= -1{,}5 \\
    x^2-6x+5 &= -3
    \end{aligned}$$

- pq-Formel mit $p=-6$, $q=5$

    $$x_{1,2}=3\pm\sqrt{9-5}=3\pm 2$$

- Ergebnis: $x_1=1$ und $x_2=5$

## Auflösung

**Fehler:** Vor $x^2$ steht zwar der Faktor $1$, aber auf der rechten Seite steht $-3$ statt $0$. Die pq-Formel gilt nur für Gleichungen der Form $x^2+px+q=0$. Hier wurde die rechte Seite einfach nicht beachtet.

**Richtig:** Zuerst $-3$ auf die linke Seite bringen, also auf beiden Seiten $3$ addieren:

$$x^2-6x+8=0$$

Mit $p=-6$ und $q=8$:

$$x_{1,2}=3\pm\sqrt{9-8}=3\pm 1$$

Die Stellen sind $x_1=2$ und $x_2=4$. Probe: $f(4)=8-12+2{,}5=-1{,}5$

**Zusatz:** $f(5)=0{,}5\cdot 5^2-3\cdot 5+2{,}5=12{,}5-15+2{,}5=0$. Berechnet wurden die Nullstellen von $f$, nicht die Stellen mit dem Funktionswert $-1{,}5$.
