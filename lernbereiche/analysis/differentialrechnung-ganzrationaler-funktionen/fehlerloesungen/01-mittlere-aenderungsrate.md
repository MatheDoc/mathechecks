---
layout: null
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/fehlerloesungen/01-mittlere-aenderungsrate.html
fehlvorstellung: "Die Änderung ist der Unterschied der Funktionswerte, man zieht immer den kleineren vom größeren ab."
---
## Aufgabe

Die Anzahl der Badegäste in einem Freibad wird beschrieben durch $B(t)=-15t^2+150t$. Dabei ist $t$ die Zeit in Stunden nach der Öffnung ($0\le t\le 10$). Berechne die mittlere Änderungsrate im Intervall $[5;9]$ und deute sie.

## Fehlerhafte Lösung

$$
\begin{aligned}
B(5)&=-15\cdot 5^2+150\cdot 5=-375+750=375\\
B(9)&=-15\cdot 9^2+150\cdot 9=-1\,215+1\,350=135
\end{aligned}
$$

Die Funktionswerte unterscheiden sich um $375-135=240$, das Intervall ist $9-5=4$ Stunden lang:

$$
m_{[5;9]}=\frac{240}{4}=60
$$

Die Anzahl der Badegäste nimmt im Durchschnitt um 60 pro Stunde zu.

## Auflösung

**Fehler:** Im Zähler wurde der kleinere vom größeren Funktionswert abgezogen. Die Änderung ist aber nicht einfach der Unterschied, sondern hat eine Richtung: Wert am Ende minus Wert am Anfang, also $B(9)-B(5)$. Durch die vertauschte Reihenfolge ist das Vorzeichen falsch.

**Richtig:**

$$
m_{[5;9]}=\frac{B(9)-B(5)}{9-5}=\frac{135-375}{4}=\frac{-240}{4}=-60
$$

Die Anzahl der Badegäste nimmt im Durchschnitt um 60 pro Stunde ab.

**Ohne Rechnung erkennbar:** Nach 9 Stunden sind weniger Gäste im Bad als nach 5 Stunden. Die mittlere Änderungsrate muss deshalb negativ sein.
