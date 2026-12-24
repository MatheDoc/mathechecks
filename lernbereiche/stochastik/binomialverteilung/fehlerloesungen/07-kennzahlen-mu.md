---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/07-kennzahlen-mu.html
fehlvorstellung: "Der gegebene Erwartungswert wird wie eine Versuchsanzahl behandelt und mit p multipliziert, statt durch p geteilt."
---
## Aufgabe

In einem Kino kauft jeder Besucher mit einer Wahrscheinlichkeit von 60 % Popcorn, unabhängig von den anderen Besuchern. An einem Abend sind im Mittel 90 Popcornkäufer zu erwarten. Berechne, wie viele Besucher an diesem Abend im Kino sind, und die Standardabweichung der Anzahl der Popcornkäufer.

## Fehlerhafte Lösung

Die Zufallsgröße $X$ gibt die Anzahl der Popcornkäufer an. Sie ist binomialverteilt mit $p=0{,}6$.

**Versuchsanzahl:** 60 % von 90 sind

$$
n=90\cdot 0{,}6=54
$$

**Standardabweichung:**

$$
\sigma=\sqrt{54\cdot 0{,}6\cdot (1-0{,}6)}=\sqrt{12{,}96}=3{,}6
$$

**Antwort:** Im Kino sind 54 Besucher. Die Standardabweichung beträgt 3,6 Popcornkäufer.

## Auflösung

a) **Fehler bei der Versuchsanzahl:** Der Erwartungswert 90 wurde mit $p$ multipliziert, als wäre er die Anzahl der Besucher. Die 90 Popcornkäufer sind aber schon das Ergebnis der Multiplikation $\mu=n\cdot p$. Gesucht ist $n$, also muss durch $p$ geteilt werden.

b) **Richtig:**

$$
\begin{align*}
90 &= n\cdot 0{,}6 \quad |:0{,}6\\
n &= 150\\
\sigma &= \sqrt{150\cdot 0{,}6\cdot (1-0{,}6)}=\sqrt{36}=6
\end{align*}
$$

Im Kino sind 150 Besucher. Die Standardabweichung beträgt 6 Popcornkäufer.

c) **Plausibilität:** Die Popcornkäufer sind ein Teil der Besucher. Wenn im Mittel 90 Besucher Popcorn kaufen, müssen mehr als 90 Besucher im Kino sein.
