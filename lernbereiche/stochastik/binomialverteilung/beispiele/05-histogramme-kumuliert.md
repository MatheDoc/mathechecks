---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/beispiele/05-histogramme-kumuliert.html
---
Hier sehen wir ein Histogramm der kumulierten Wahrscheinlichkeiten.

{% include histogramm-binomial-kumuliert.html n="10" p="0.4" a="5" b="5" %}

Die Höhe jedes Balkens gibt die Wahrscheinlichkeit für höchstens $k$ Treffer an. Daher ist z. B.:

- $P(X\leq 2)$ die Höhe des Balkens über 2, also ca. $0{,}17$.
- $P(X=5)$ die Differenz der Höhen der Balken über 5 und 4, da $P(X=5)=P(X\leq 5)-P(X\leq 4)$, also ca. $0{,}83-0{,}63=0{,}20$ (siehe Markierung).
- $P(3\leq X\leq 6)$ die Differenz der Höhen der Balken über 6 und 2, da $P(3\leq X\leq 6)=P(X\leq 6)-P(X\leq 2)$, also ca. $0{,}95-0{,}17=0{,}78$.
- $P(X\geq 7)$ die Differenz von 1 und der Höhe des Balkens über 6, da $P(X\geq 7)=1-P(X\leq 6)$, also ca. $1-0{,}95=0{,}05$.
