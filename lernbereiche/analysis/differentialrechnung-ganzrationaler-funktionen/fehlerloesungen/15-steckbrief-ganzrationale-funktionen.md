---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/15-steckbrief-ganzrationale-funktionen.html
fehlvorstellung: "Ein Extrempunkt liefert nur eine Gleichung."
---
## Aufgabe

Der Graph einer ganzrationalen Funktion $f$ vierten Grades ist achsensymmetrisch zur $y$-Achse. Er schneidet die $y$-Achse bei $y=5$ und hat im Punkt $T(2\mid -3)$ einen Tiefpunkt. Bestimme die Funktionsgleichung.

## Fehlerhafte Lösung

Ansatz: $f(x)=ax^4+bx^2+c$

$$
\begin{aligned}
f(0)=5 &\Rightarrow c=5\\
f(2)=-3 &\Rightarrow 16a+4b+c=-3
\end{aligned}
$$

Mit $c=5$ bleibt $16a+4b=-8$. Ein Koeffizient ist frei wählbar. Mit $a=1$ folgt

$$
\begin{aligned}
16+4b&=-8\\
b&=-6
\end{aligned}
$$

Ergebnis: $f(x)=x^4-6x^2+5$

## Auflösung

**Fehler:** Der Tiefpunkt wurde nur als Punkt auf dem Graphen verwendet. Er liefert aber zwei Gleichungen, denn dort ist auch die Steigung null. Frei wählen darf man $a$ nicht.

**Richtig:** Mit $f'(x)=4ax^3+2bx$ kommt eine dritte Gleichung hinzu:

$$
\begin{aligned}
f(0)=5 &\Rightarrow c=5\\
f(2)=-3 &\Rightarrow 16a+4b+c=-3\\
f'(2)=0 &\Rightarrow 32a+4b=0
\end{aligned}
$$

Der Taschenrechner liefert $a=0{,}5$, $b=-4$ und $c=5$, also $f(x)=0{,}5x^4-4x^2+5$. Kontrolle: $f^{\prime\prime}(x)=6x^2-8$ und $f^{\prime\prime}(2)=16>0$, also liegt dort ein Tiefpunkt.

**Am Ergebnis erkennbar:** Für $f(x)=x^4-6x^2+5$ ist $f'(x)=4x^3-12x$ und $f'(2)=8$. Die Steigung ist nicht null, bei $x=2$ kann also kein Tiefpunkt liegen.
