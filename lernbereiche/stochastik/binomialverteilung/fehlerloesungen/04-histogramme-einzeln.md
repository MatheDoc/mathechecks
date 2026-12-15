---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/04-histogramme-einzeln.html
fehlvorstellung: "Die Höhe des Balkens über k wird als Wahrscheinlichkeit für höchstens k Treffer gedeutet, als wäre das Histogramm kumuliert."
---
## Aufgabe

Bei einem Quiz mit 8 Fragen hat jede Frage vier Antworten, von denen genau eine richtig ist. Tom kennt keine Antwort und rät bei jeder Frage. Die Zufallsgröße $X$ gibt die Anzahl seiner richtigen Antworten an. Das Histogramm zeigt ihre Verteilung.

{% include histogramm-binomial-einzel.html n="8" p="0.25" %}

a) Bestimme die Wahrscheinlichkeit, dass Tom genau 2 Fragen richtig beantwortet.

b) Bestimme die Wahrscheinlichkeit, dass Tom höchstens eine Frage richtig beantwortet.

c) Das Quiz gilt ab 4 richtigen Antworten als bestanden. Bestimme die Wahrscheinlichkeit, dass Tom besteht.

## Fehlerhafte Lösung

a) $P(X=2)\approx 0{,}31$

b) $P(X\leq 1)$ ist die Höhe des Balkens über 1, also $P(X\leq 1)\approx 0{,}27$.

c) Die Balken über 6, 7 und 8 sind kaum zu sehen und zählen als 0.

$$
P(X\geq 4)=P(X=4)+P(X=5)+\ldots+P(X=8)\approx 0{,}09+0{,}02=0{,}11
$$

## Auflösung

**Fehler in b):** Im Histogramm der Einzelwahrscheinlichkeiten ist die Höhe des Balkens über 1 nur $P(X=1)$, die Wahrscheinlichkeit für **genau** eine richtige Antwort. Die Fehlvorstellung: Der Balken wird gelesen, als zeige das Histogramm kumulierte Wahrscheinlichkeiten $P(X\leq k)$. „Höchstens eine“ umfasst aber 0 und 1 richtige Antworten, also zwei Balken.

**Richtig:**

$$
P(X\leq 1)=P(X=0)+P(X=1)\approx 0{,}10+0{,}27=0{,}37
$$

a) und c) sind richtig.

**Ohne Rechnung erkennbar:** Zu „höchstens eine“ gehört auch „keine richtige Antwort“, und der Balken über 0 ist deutlich höher als 0. Die Wahrscheinlichkeit für höchstens eine richtige Antwort muss also größer sein als die Höhe des Balkens über 1.
