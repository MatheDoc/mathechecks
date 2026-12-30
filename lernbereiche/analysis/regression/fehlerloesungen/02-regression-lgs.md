---
layout: null
permalink: /lernbereiche/analysis/regression/fehlerloesungen/02-regression-lgs.html
fehlvorstellung: "Einen Koeffizienten beim Ableiten festzuhalten bedeutet, ihn null zu setzen, sodass er in der Bedingung nicht mehr vorkommt."
---
## Aufgabe

Bestimme zu den Datenpunkten $(1 \mid 8)$, $(2 \mid 4)$, $(3 \mid 2)$ und $(4 \mid 2)$ die lineare Regressionsfunktion $f(x)=mx+b$.

## Fehlerhafte Lösung

- Summe der quadrierten Abweichungen

    $$\begin{aligned}
    S(m,b)=\;&\big(8-(m\cdot 1+b)\big)^2+\big(4-(m\cdot 2+b)\big)^2\\
    +\;&\big(2-(m\cdot 3+b)\big)^2+\big(2-(m\cdot 4+b)\big)^2
    \end{aligned}$$

- Ableitung nach $m$, dabei wird $b$ festgehalten

    $$S'_b(m)=60m-60=0 \quad\Rightarrow\quad m=1$$

- Ableitung nach $b$, dabei wird $m$ festgehalten

    $$S'_m(b)=8b-32=0 \quad\Rightarrow\quad b=4$$

- Ergebnis: $f(x)=x+4$

## Auflösung

**Fehler:** In der Ableitung nach $m$ fehlt $b$, in der Ableitung nach $b$ fehlt $m$. Der festgehaltene Koeffizient wurde null gesetzt. Festhalten heißt aber nur, dass er beim Ableiten wie eine Zahl behandelt wird. Sein Wert ist noch offen, deshalb bleibt er in der Bedingung stehen.

**Richtig:**

$$\begin{aligned}
S'_b(m)&=60m+20b-60=0\\
S'_m(b)&=20m+8b-32=0
\end{aligned}$$

Beide Gleichungen gehören zusammen und bilden ein LGS. Es hat die Lösung $m=-2$ und $b=9$, die Regressionsfunktion ist $f(x)=-2x+9$.

**Zusatz:** Die $y$-Werte der Datenpunkte werden mit wachsendem $x$ kleiner oder bleiben gleich. Die Regressionsgerade muss also fallen, die Gerade zu $f(x)=x+4$ steigt aber.
