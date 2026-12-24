---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/01-mengenoperationen.html
fehlvorstellung: "Das mathematische „oder“ wird als „entweder … oder“ gelesen; Ergebnisse, die in beiden Ereignissen liegen, fehlen in der Vereinigung A ∪ B."
---
## Aufgabe

Bei einer Tombola gibt es 20 Lose mit den Nummern 1 bis 20. Ein Los gewinnt, wenn seine Nummer durch 5 teilbar oder größer als 15 ist. Ein Los wird zufällig gezogen, die Ergebnismenge ist $\Omega=\lbrace 1,2,\ldots,20\rbrace$. Wir betrachten die Ereignisse

- $A$: Die Losnummer ist durch 5 teilbar.
- $B$: Die Losnummer ist größer als 15.

Gib die folgenden Ereignisse symbolisch und in aufzählender Mengenschreibweise an: (1) „Das Los gewinnt“, (2) „Das Los gewinnt nicht“.

## Fehlerhafte Lösung

Es ist $A=\lbrace 5,10,15,20\rbrace$ und $B=\lbrace 16,17,18,19,20\rbrace$.

(1) Das Los gewinnt, wenn $A$ oder $B$ eintritt:

$$
A\cup B=\lbrace 5,10,15,16,17,18,19\rbrace
$$

(2) Das ist das Gegenereignis von (1), es enthält alle übrigen Losnummern:

$$
\overline{A\cup B}=\lbrace 1,2,3,4,6,7,8,9,11,12,13,14,20\rbrace
$$

## Auflösung

**Fehler bei (1):** In $A\cup B$ fehlt die $20$. Sie liegt in beiden Ereignissen und wurde deshalb weggelassen. Dahinter steckt die Vorstellung, „oder“ bedeute „entweder … oder“. Das mathematische „oder“ schließt den Fall ein, dass beides zutrifft. Die $20$ in (2) ist ein Folgefehler, die Symbole sind richtig.

**Richtig:**

$$
\begin{aligned}
A\cup B&=\lbrace 5,10,15,16,17,18,19,20\rbrace\\
\overline{A\cup B}&=\lbrace 1,2,3,4,6,7,8,9,11,12,13,14\rbrace
\end{aligned}
$$

**Am Ergebnis erkennbar:** Das Los $20$ steht unter den Losen, die nicht gewinnen, obwohl seine Nummer sogar beide Gewinnbedingungen erfüllt.
