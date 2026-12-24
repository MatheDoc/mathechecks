---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/09-umgebungen.html
fehlvorstellung: "„Mindestens 5 vom Erwartungswert entfernt“ wird für das Gegenereignis zu „höchstens 5 entfernt“ gehalten, obwohl ganzzahlige Grenzen zu beiden Ereignissen gehören."
---
## Aufgabe

Vor einer Schule werden 80 zufällig ausgewählte Fahrräder kontrolliert. An einem Fahrrad ist die Beleuchtung mit einer Wahrscheinlichkeit von 25 % defekt. Die binomialverteilte Zufallsgröße $X$ gibt die Anzahl der Fahrräder mit defekter Beleuchtung an. Berechne die Wahrscheinlichkeit, dass $X$ um mindestens 5 vom Erwartungswert abweicht.

## Fehlerhafte Lösung

**Erwartungswert und Grenzen:** Es ist $\mu=80\cdot 0{,}25=20$. Die Grenzen sind $20-5=15$ und $20+5=25$.

**Wahrscheinlichkeit:** „Mindestens 5 entfernt“ ist das Gegenereignis zu „höchstens 5 entfernt“.

$$
\begin{align*}
1-P(20-5\leq X\leq 20+5)&=1-P(15\leq X\leq 25)\\
&\approx 1-0{,}8455\\
&=0{,}1545
\end{align*}
$$

**Antwort:** Die Anzahl der Fahrräder mit defekter Beleuchtung weicht mit einer Wahrscheinlichkeit von etwa 15,45 % um mindestens 5 vom Erwartungswert ab.

## Auflösung

a) **Fehler beim Gegenereignis:** Die Werte 15 und 25 sind genau 5 vom Erwartungswert entfernt. Sie gehören sowohl zu „höchstens 5 entfernt“ als auch zu „mindestens 5 entfernt“. Die beiden Ereignisse sind also keine Gegenereignisse, und in der Rechnung fehlen die Werte 15 und 25.

b) **Richtig:** Außerhalb liegen alle Werte bis 15 und ab 25, dazwischen bleiben 16 bis 24.

$$
\begin{align*}
P(X\leq 15 \text{ oder } X\geq 25)&=1-P(16\leq X\leq 24)\\
&\approx 1-0{,}7554\\
&=0{,}2446
\end{align*}
$$

Die Wahrscheinlichkeit beträgt etwa 24,46 %.

c) **Passende Frage:** Wie groß ist die Wahrscheinlichkeit, dass $X$ um mehr als 5 vom Erwartungswert abweicht? „Mehr als 5 entfernt“ ist das Gegenereignis zu „höchstens 5 entfernt“.
