---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/06-npk.html
fehlvorstellung: "Der Wert, dessen Wahrscheinlichkeit am nächsten an der Schranke liegt, wird gewählt, auch wenn er die Bedingung knapp verfehlt."
---
## Aufgabe

Eine Gärtnerin möchte Sonnenblumen aussäen. Jeder Samen keimt mit einer Wahrscheinlichkeit von 80 %, unabhängig von den anderen Samen. Bestimme, wie viele Samen sie mindestens aussäen muss, damit mit einer Wahrscheinlichkeit von mindestens 95 % mindestens 60 Samen keimen.

## Fehlerhafte Lösung

Die Zufallsgröße $X$ gibt die Anzahl der keimenden Samen an. Sie ist binomialverteilt mit $p=0{,}8$. Gesucht ist das kleinste $n$ mit $P(X\geq 60)\geq 0{,}95$.

**Probieren:** Mit mehr Samen wird die Wahrscheinlichkeit größer.

$$
\begin{align*}
\text{für }n=81 \text{ gilt: } P(X\geq 60)&\approx 0{,}9259\\
\text{für }n=82 \text{ gilt: } P(X\geq 60)&\approx 0{,}9498\\
\text{für }n=83 \text{ gilt: } P(X\geq 60)&\approx 0{,}9668
\end{align*}
$$

**Antwort:** $0{,}9498$ liegt am nächsten an $0{,}95$. Die Gärtnerin muss mindestens 82 Samen aussäen.

## Auflösung

a) **Fehler bei der Auswahl:** Es wurde der Wert gewählt, dessen Wahrscheinlichkeit am nächsten an $0{,}95$ liegt. Verlangt ist aber keine möglichst gute Näherung, sondern eine Wahrscheinlichkeit von **mindestens** $0{,}95$. Wegen $0{,}9498<0{,}95$ ist die Bedingung für $n=82$ nicht erfüllt.

b) **Richtig:** Für $n=82$ gilt $0{,}9498<0{,}95$, für $n=83$ gilt $0{,}9668\geq 0{,}95$. Die Gärtnerin muss mindestens 83 Samen aussäen.

c) **Mittelwert genügt nicht:** 60 ist nur der Durchschnitt. Oft keimen weniger Samen, oft mehr. Mit 75 Samen werden 60 Keimlinge deshalb nur in gut der Hälfte der Fälle erreicht ($P(X\geq 60)\approx 0{,}5685$), nicht in mindestens 95 % der Fälle.
