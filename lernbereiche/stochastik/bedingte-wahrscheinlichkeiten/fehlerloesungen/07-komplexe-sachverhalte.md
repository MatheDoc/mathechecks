---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/07-komplexe-sachverhalte.html
fehlvorstellung: "Neben einem unbekannten Anteil x wird immer 1 − x als zweiter Anteil angesetzt, auch wenn es eine dritte Gruppe gibt."
---
## Aufgabe

Eine Volkshochschule wertet ihre Kurse aus. 40 % der Teilnehmenden besuchen einen Sprachkurs ($S$), die übrigen einen Computerkurs ($C$) oder einen Tanzkurs ($T$). Niemand besucht mehrere Kurse. Von den Teilnehmenden der Sprachkurse brechen 10 % ab ($A$), bei den Computerkursen sind es 25 %, bei den Tanzkursen 5 %. Insgesamt brechen 15 % aller Teilnehmenden ab.

a) Bestimme den Anteil der Teilnehmenden, die einen Computerkurs besuchen.

b) Eine Person hat ihren Kurs abgebrochen. Bestimme die Wahrscheinlichkeit, dass sie einen Computerkurs besucht hat.

## Fehlerhafte Lösung

a) Der Anteil von $C$ ist unbekannt, wir bezeichnen ihn mit $x$. Dann hat $T$ den Anteil $1-x$. Die drei Pfadenden mit $A$ ergeben zusammen $0{,}15$:

$$
\begin{align*}
0{,}4\cdot 0{,}1+x\cdot 0{,}25+(1-x)\cdot 0{,}05 &= 0{,}15\\
0{,}04+0{,}25x+0{,}05-0{,}05x &= 0{,}15\\
0{,}09+0{,}2x &= 0{,}15\\
x &= 0{,}3
\end{align*}
$$

30 % der Teilnehmenden besuchen einen Computerkurs.

b) $P_A(C)=\frac{P(C\cap A)}{P(A)}=\frac{0{,}3\cdot 0{,}25}{0{,}15}=\frac{0{,}075}{0{,}15}=0{,}5$, die Wahrscheinlichkeit beträgt also 50 %.

## Auflösung

**Fehler in Teil a) der vorgegebenen Lösung:** Der Anteil von $T$ ist nicht $1-x$. Die Gegenwahrscheinlichkeit $1-x$ passt nur, wenn es genau zwei Gruppen gibt. Hier gehen vom ersten Knoten drei Äste aus, und $S$ hat schon den Anteil $0{,}4$. Für $C$ und $T$ bleiben zusammen $0{,}6$, also hat $T$ den Anteil $0{,}6-x$. Der Rechenweg in Teil b) ist richtig, er verwendet aber den falschen Wert.

**Richtig:**

$$
\begin{align*}
0{,}4\cdot 0{,}1+x\cdot 0{,}25+(0{,}6-x)\cdot 0{,}05 &= 0{,}15\\
0{,}04+0{,}25x+0{,}03-0{,}05x &= 0{,}15\\
0{,}07+0{,}2x &= 0{,}15\\
x &= 0{,}4
\end{align*}
$$

40 % der Teilnehmenden besuchen einen Computerkurs, 20 % einen Tanzkurs. Damit ist

$$
P_A(C)=\frac{0{,}4\cdot 0{,}25}{0{,}15}=\frac{0{,}1}{0{,}15}\approx 0{,}6667.
$$

Die Person hat mit einer Wahrscheinlichkeit von etwa 66,67 % einen Computerkurs besucht.

**Kontrolle:** Die Äste am ersten Knoten müssen zusammen 1 ergeben. In der fehlerhaften Lösung sind es $0{,}4+0{,}3+0{,}7=1{,}4$, richtig ist $0{,}4+0{,}4+0{,}2=1$.
