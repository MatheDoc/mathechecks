---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/09-extremstellen-monotonie-spezialfaelle.html
fehlvorstellung: "Ist an einer Stelle mit waagrechter Tangente auch die zweite Ableitung null, liegt dort kein Extrempunkt, sondern ein Sattelpunkt."
---
## Aufgabe

Untersuche den Graphen der Funktion $f(x)=0{,}25x^4-2x^3+6x^2-8x+5$ mit $f'(x)=(x-2)(x^2-4x+4)$ auf Hoch-, Tief- und Sattelpunkte.

## Fehlerhafte Lösung

$f'(x)=0$ gilt für $x=2$ oder $x^2-4x+4=0$.

Mit der $pq$-Formel: $x_{1,2}=2\pm\sqrt{2^2-4}=2$. Es gibt nur den Kandidaten $x=2$.

Zweite Ableitung: $f^{\prime\prime}(x)=3x^2-12x+12$

$f^{\prime\prime}(2)=12-24+12=0$, also liegt bei $x=2$ kein Extrempunkt, sondern ein Sattelpunkt.

$f(2)=4-16+24-16+5=1$

Ergebnis: Der Graph hat nur den Sattelpunkt $S(2\mid 1)$.

## Auflösung

**Fehler:** Aus $f^{\prime\prime}(2)=0$ wurde geschlossen, dass kein Extrempunkt vorliegt. $f^{\prime\prime}(2)=0$ heißt aber nur, dass dieser Test nichts entscheidet. Dann muss der Vorzeichenwechsel von $f'$ geprüft werden.

**Richtig:** Der Kandidat und der $y$-Wert stimmen. An den Teststellen gilt

$$
\begin{aligned}
f'(1)&=(1-2)\cdot(1-4+4)=-1<0\\
f'(3)&=(3-2)\cdot(9-12+4)=1>0
\end{aligned}
$$

Das Vorzeichen wechselt von $-$ nach $+$. Der Graph hat also den Tiefpunkt $T(2\mid 1)$ und keinen Sattelpunkt.

**Am Funktionsterm erkennbar:** Der Term beginnt mit $0{,}25x^4$. Weit links und weit rechts werden die Funktionswerte also beliebig groß. Der Graph kommt von oben und geht nach oben, dazwischen muss es einen Tiefpunkt geben.
