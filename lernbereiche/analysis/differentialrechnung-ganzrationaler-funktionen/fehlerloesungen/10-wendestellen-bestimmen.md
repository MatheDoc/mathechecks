---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/10-wendestellen-bestimmen.html
fehlvorstellung: "Im Wendepunkt ist die Steigung null, also liefert die erste Ableitung die Kandidaten."
---
## Aufgabe

Bestimme alle Wendepunkte des Graphen der Funktion $f(x)=0{,}5x^3-3x^2-7{,}5x+4$.

## Fehlerhafte Lösung

Notwendige Bedingung:

$$
\begin{aligned}
f'(x)=1{,}5x^2-6x-7{,}5&=0 && \mid :1{,}5\\
x^2-4x-5&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=2\pm\sqrt{2^2+5}=2\pm 3$, also $x_1=-1$ und $x_2=5$.

Hinreichende Bedingung: $f^{\prime\prime\prime}(x)=3$

$f^{\prime\prime\prime}(-1)=3>0$ und $f^{\prime\prime\prime}(5)=3>0$, also sind beide Stellen Wendestellen mit minimaler Steigung.

$$
\begin{aligned}
f(-1)&=-0{,}5-3+7{,}5+4=8\\
f(5)&=62{,}5-75-37{,}5+4=-46
\end{aligned}
$$

Ergebnis: $W_1(-1\mid 8)$ und $W_2(5\mid -46)$

## Auflösung

**Fehler:** Als notwendige Bedingung wurde $f'(x)=0$ statt $f^{\prime\prime}(x)=0$ verwendet, als wäre die Steigung im Wendepunkt null. Sie ist dort aber maximal oder minimal, meist nicht null. Mit $f'(x)=0$ findet man die Kandidaten für Extremstellen.

**Richtig:** $f^{\prime\prime}(x)=3x-6$. Aus $3x-6=0$ folgt $x=2$. Wegen $f^{\prime\prime\prime}(2)=3>0$ liegt dort eine Wendestelle mit minimaler Steigung.

$f(2)=4-12-15+4=-19$, also $W(2\mid -19)$

**Am Funktionsterm erkennbar:** Bei einer Funktion dritten Grades ist $f^{\prime\prime}$ linear und hat nur eine Nullstelle. Es kann also nur einen Wendepunkt geben, nicht zwei.
