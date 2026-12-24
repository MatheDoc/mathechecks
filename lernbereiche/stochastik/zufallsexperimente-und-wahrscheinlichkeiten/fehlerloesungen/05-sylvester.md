---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/05-sylvester.html
fehlvorstellung: "„Weder … noch“ wird für das Gegenereignis von „und“ gehalten; abgezogen wird deshalb P(A ∩ B) statt P(A ∪ B)."
---
## Aufgabe

Auf einem Campingplatz wird ein Gast zufällig ausgewählt. Wir betrachten die Ereignisse:

- $A$: Der Gast reist mit einem Wohnmobil an.
- $B$: Der Gast hat einen Hund dabei.

Es gilt $P(A)=0{,}55$, $P(B)=0{,}3$ und $P(A\cap B)=0{,}2$. Berechne die Wahrscheinlichkeit, dass der Gast (1) mit einem Wohnmobil anreist oder einen Hund dabeihat, (2) weder mit einem Wohnmobil anreist noch einen Hund dabeihat, (3) nicht mit einem Wohnmobil anreist.

## Fehlerhafte Lösung

(1) $P(A\cup B)=0{,}55+0{,}3-0{,}2=0{,}65$

(2) „Weder Wohnmobil noch Hund“ ist das Gegenereignis von „Wohnmobil und Hund“:

$$
P(\overline{A}\cap\overline{B})=1-P(A\cap B)=1-0{,}2=0{,}8
$$

(3) $P(\overline{A})=1-0{,}55=0{,}45$

## Auflösung

**Fehler bei (2):** Das Gegenereignis von „Wohnmobil und Hund“ ist „nicht beides zugleich“. Dazu gehören auch Gäste, die nur ein Wohnmobil oder nur einen Hund haben. „Weder … noch“ schließt diese Gäste aus. Es ist das Gegenereignis von „Wohnmobil **oder** Hund“.

**Richtig:** Abgezogen wird das Ergebnis von (1):

$$
P(\overline{A}\cap\overline{B})=1-P(A\cup B)=1-0{,}65=0{,}35
$$

**An den Ergebnissen erkennbar:** Auf jeden Gast trifft entweder (1) oder (2) zu, zusammen müssten sie also 1 ergeben. Es ist aber $0{,}65+0{,}8=1{,}45$. Auch der Vergleich von (2) und (3) hilft: Wer weder ein Wohnmobil noch einen Hund hat, hat erst recht kein Wohnmobil. Die Wahrscheinlichkeit in (2) kann also nicht größer sein als die in (3). $0{,}8$ ist aber größer als $0{,}45$.
