---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/14-globale-steigungsextrema.html
fehlvorstellung: "Die Steigung ist dort am größten, wo der Funktionswert am größten ist."
---
## Aufgabe

Bestimme die größte und die kleinste Steigung der Funktion $f(x)=-0{,}5x^3+4{,}5x^2-2x+4$ auf dem Intervall $D=[1;7]$.

## Fehlerhafte Lösung

$$
\begin{aligned}
f'(x)&=-1{,}5x^2+9x-2\\
f^{\prime\prime}(x)=-3x+9&=0\\
x&=3
\end{aligned}
$$

Kandidaten sind $x=3$ und die Ränder $x=1$ und $x=7$.

$$
\begin{aligned}
f(1)&=-0{,}5+4{,}5-2+4=6\\
f(3)&=-13{,}5+40{,}5-6+4=25\\
f(7)&=-171{,}5+220{,}5-14+4=39
\end{aligned}
$$

Ergebnis: Die größte Steigung ist $39$ bei $x=7$, die kleinste ist $6$ bei $x=1$.

## Auflösung

**Fehler:** Die Kandidaten wurden in $f$ statt in $f'$ eingesetzt. Verglichen wurden also Funktionswerte, nicht Steigungen. Ein hoher Punkt des Graphen muss aber keine große Steigung haben.

**Richtig:** Die Kandidaten stimmen. Die Steigungen sind

$$
\begin{aligned}
f'(1)&=-1{,}5+9-2=5{,}5\\
f'(3)&=-13{,}5+27-2=11{,}5\\
f'(7)&=-73{,}5+63-2=-12{,}5
\end{aligned}
$$

Die größte Steigung ist $11{,}5$ bei $x=3$, die kleinste ist $-12{,}5$ bei $x=7$.

**Am Verlauf erkennbar:** Rechts vom Hochpunkt fällt der Graph. Bei $x=7$ ist die Steigung also negativ und kann nicht die größte sein.
