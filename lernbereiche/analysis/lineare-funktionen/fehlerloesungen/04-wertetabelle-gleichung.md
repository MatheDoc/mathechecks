---
layout: null
permalink: /lernbereiche/analysis/lineare-funktionen/fehlerloesungen/04-wertetabelle-gleichung.html
fehlvorstellung: "Die Änderung des Funktionswerts von Spalte zu Spalte wird als Steigung genommen, obwohl die Schrittweite in x nicht 1 ist."
---
## Aufgabe

Die Wertetabelle gehört zu einer linearen Funktion $f$. Ergänze die fehlenden Werte und gib die Funktionsgleichung an.

| $x$ | $3$ | $6$ | $9$ | $12$ | $15$ |
|---|---|---|---|---|---|
| $f(x)$ | $11$ | $17$ | | $29$ | |

## Fehlerhafte Lösung

Steigung: Von $x=3$ zu $x=6$ wächst der Funktionswert um $17-11=6$, also ist $m=6$.

Fehlende Werte:

$$f(9)=17+6=23 \qquad f(15)=29+6=35$$

$y$-Achsenabschnitt: Die Spalte $x=0$ fehlt. Von $x=3$ einen Schritt zurück:

$$b=f(0)=11-6=5$$

Funktionsgleichung: $f(x)=6x+5$

## Auflösung

**Fehler:** Die Steigung ist nicht $6$. Der Funktionswert wächst um $6$, wenn $x$ um $3$ wächst. Die Steigung ist die Änderung je Einheit in $x$, also muss die Änderung durch die Schrittweite geteilt werden. Die fehlenden Werte und $b$ sind richtig, weil dort mit der Änderung je Spalte gerechnet wurde.

**Richtig:**

$$m=\frac{6}{3}=2 \qquad b=5 \qquad f(x)=2x+5$$

Die fehlenden Werte sind $f(9)=23$ und $f(15)=35$.

**Plausibilität:** Bei der Steigung $6$ müsste der Funktionswert von $x=3$ bis $x=6$ um $3\cdot 6=18$ wachsen. In der Tabelle wächst er nur um $6$. Auch die Probe zeigt den Fehler: Mit $f(x)=6x+5$ wäre $f(3)=23$, in der Tabelle steht $11$.
