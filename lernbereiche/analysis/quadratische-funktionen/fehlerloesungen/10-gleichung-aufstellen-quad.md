---
layout: null
permalink: /lernbereiche/analysis/quadratische-funktionen/fehlerloesungen/10-gleichung-aufstellen-quad.html
fehlvorstellung: "Die y-Koordinate des Scheitelpunkts wird für das c der Normalform gehalten; dass S ein Scheitelpunkt ist, geht in die Rechnung nicht ein."
---
## Aufgabe

Gesucht ist die Gleichung einer quadratischen Funktion $f$ in Normalform. Ihr Graph hat den Scheitelpunkt $S(4 \mid -1)$ und verläuft durch den Punkt $P(6 \mid 5)$.

## Fehlerhafte Lösung

- Ansatz: $f(x)=ax^2+bx+c$. Der Scheitelpunkt hat die $y$-Koordinate $-1$, also ist $c=-1$.

- $S$ einsetzen

    $$16a+4b-1=-1 \quad\Rightarrow\quad 4b=-16a \quad\Rightarrow\quad b=-4a$$

- $P$ einsetzen, dabei $b$ durch $-4a$ ersetzen

    $$36a-24a-1=5 \quad\Rightarrow\quad 12a=6 \quad\Rightarrow\quad a=0{,}5$$

- Gleichung: Mit $b=-4\cdot 0{,}5=-2$ ist $f(x)=0{,}5x^2-2x-1$.

- Probe: $f(4)=8-8-1=-1$ und $f(6)=18-12-1=5$

## Auflösung

**Fehler:** $c$ ist der Funktionswert an der Stelle $0$, nicht die $y$-Koordinate des Scheitelpunkts. $S$ liegt bei $x=4$ und verrät $c$ deshalb nicht. Der Wert $-1$ gehört in die Scheitelpunktform, dort ist er das $e$.

**Richtig:** Ansatz $f(x)=a(x-4)^2-1$. Punkt $P$ einsetzen:

$$\begin{aligned}
a\cdot(6-4)^2-1 &= 5 \\
4a &= 6 \\
a &= 1{,}5
\end{aligned}$$

Ausmultiplizieren:

$$\begin{aligned}
f(x) &= 1{,}5(x^2-8x+16)-1 \\
&= 1{,}5x^2-12x+23
\end{aligned}$$

**Zusatz:** Für die gefundene Gleichung ist $f(0)=-1$ und auch $f(4)=-1$. Wegen der Symmetrie liegt ihr Scheitelpunkt in der Mitte bei $x=2$, nicht bei $x=4$. Dasselbe zeigt $d=-\frac{b}{2a}=-\frac{-2}{2\cdot 0{,}5}=2$. Die Probe zeigt nur, dass $S$ und $P$ auf dem Graphen liegen, nicht, dass $S$ der Scheitelpunkt ist.
