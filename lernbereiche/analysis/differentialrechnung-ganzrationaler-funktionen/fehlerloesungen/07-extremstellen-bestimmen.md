---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/07-extremstellen-bestimmen.html
fehlvorstellung: "Ist die zweite Ableitung positiv, liegt ein Hochpunkt vor, ist sie negativ, ein Tiefpunkt."
---
## Aufgabe

Bestimme den Hochpunkt und den Tiefpunkt des Graphen der Funktion $f(x)=0{,}5x^3-1{,}5x^2-12x+8$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)=1{,}5x^2-3x-12&=0 && \mid :1{,}5\\
x^2-2x-8&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1^2+8}=1\pm 3$, also $x_1=-2$ und $x_2=4$.

Zweite Ableitung: $f^{\prime\prime}(x)=3x-3$

$f^{\prime\prime}(-2)=-9$ ist negativ, also liegt bei $x_1=-2$ ein Tiefpunkt.

$f^{\prime\prime}(4)=9$ ist positiv, also liegt bei $x_2=4$ ein Hochpunkt.

$$
\begin{aligned}
f(-2)&=-4-6+24+8=22\\
f(4)&=32-24-48+8=-32
\end{aligned}
$$

Ergebnis: $T(-2\mid 22)$ und $H(4\mid -32)$

## Auflösung

**Fehler:** Das Vorzeichen der zweiten Ableitung wurde falsch gedeutet („negativ gleich tief, positiv gleich hoch“). $f^{\prime\prime}$ sagt aber nichts über die Höhe, sondern über die Krümmung. Gilt $f'(x_0)=0$ und ist $f^{\prime\prime}(x_0)$ negativ, ist der Graph dort rechtsgekrümmt und hat einen Hochpunkt.

**Richtig:** $f^{\prime\prime}(-2)=-9<0$, also Hochpunkt $H(-2\mid 22)$. $f^{\prime\prime}(4)=9>0$, also Tiefpunkt $T(4\mid -32)$. Stellen und $y$-Werte stimmen.

**Am Ergebnis erkennbar:** Von einem Tiefpunkt aus steigt der Graph bis zum nächsten Hochpunkt. Der Hochpunkt müsste hier also höher liegen als der Tiefpunkt. Es ist aber $-32<22$.
