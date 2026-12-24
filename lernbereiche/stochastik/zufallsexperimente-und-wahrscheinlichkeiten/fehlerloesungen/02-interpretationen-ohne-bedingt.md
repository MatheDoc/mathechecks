---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/fehlerloesungen/02-interpretationen-ohne-bedingt.html
fehlvorstellung: "„Weder … noch“ wird als „nicht A oder nicht B“ gelesen und mit der Vereinigung der Gegenereignisse statt mit ihrem Schnitt geschrieben."
---
## Aufgabe

An der Kasse eines Kinos wird ein Besucher zufällig ausgewählt. Wir betrachten die Ereignisse:

- $A$: Der Besucher kauft Popcorn.
- $B$: Der Besucher kauft ein Getränk.

(1) Beschreibe $P(A\cap\overline{B})$ im Sachzusammenhang.

(2) Gib in Symbolen die Wahrscheinlichkeit an, dass der Besucher weder Popcorn noch ein Getränk kauft.

(3) Gib in Symbolen die Wahrscheinlichkeit an, dass der Besucher Popcorn oder ein Getränk kauft.

## Fehlerhafte Lösung

(1) $P(A\cap\overline{B})$ ist die Wahrscheinlichkeit, dass der Besucher Popcorn, aber kein Getränk kauft.

(2) Der Besucher kauft kein Popcorn, das ist $\overline{A}$, und kein Getränk, das ist $\overline{B}$. Gesucht ist $P(\overline{A}\cup\overline{B})$.

(3) Gesucht ist $P(A\cup B)$.

## Auflösung

**Fehler bei (2):** „Weder … noch“ wurde wie ein „oder“ zwischen zwei Verneinungen gelesen. Es verlangt aber, dass beide Verneinungen zugleich zutreffen: kein Popcorn **und** kein Getränk. Die Gegenereignisse $\overline{A}$ und $\overline{B}$ sind richtig, sie müssen nur mit $\cap$ verknüpft werden. $P(\overline{A}\cup\overline{B})$ ist die Wahrscheinlichkeit, dass der Besucher kein Popcorn oder kein Getränk kauft, also nicht beides.

**Richtig:** Die gesuchte Wahrscheinlichkeit ist $P(\overline{A}\cap\overline{B})$. (1) und (3) sind richtig.

**Beispiel für einen Einkauf:** Ein Besucher kauft Popcorn, aber kein Getränk. Dann tritt $\overline{A}\cup\overline{B}$ ein, denn er kauft kein Getränk. „Weder Popcorn noch ein Getränk“ trifft auf ihn aber nicht zu. Ebenso eignet sich ein Besucher, der nur ein Getränk kauft.
