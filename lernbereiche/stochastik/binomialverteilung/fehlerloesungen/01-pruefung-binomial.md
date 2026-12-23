---
layout: null
permalink: /lernbereiche/stochastik/binomialverteilung/fehlerloesungen/01-pruefung-binomial.html
fehlvorstellung: "Es werden alle möglichen Ergebnisse des Zufallsexperiments gezählt statt der Einteilung in Treffer und Niete, die durch die Zufallsgröße festgelegt ist."
---
## Aufgabe

Jeder Mensch hat eine der vier Blutgruppen A, B, AB oder 0. In einer großen Bevölkerung hat jede zufällig ausgewählte Person mit einer Wahrscheinlichkeit von 43 % die Blutgruppe A, unabhängig von den anderen ausgewählten Personen. Es werden 20 Personen zufällig ausgewählt. Die Zufallsgröße $X$ zählt die Personen mit Blutgruppe A. Prüfe, ob $X$ binomialverteilt ist.

## Fehlerhafte Lösung

**Feste Anzahl:** erfüllt, denn es werden genau 20 Personen ausgewählt.

**Zwei Ausgänge:** nicht erfüllt, denn es gibt vier Blutgruppen und damit vier mögliche Ausgänge.

**Gleiches $p$:** erfüllt, denn die Wahrscheinlichkeit für Blutgruppe A beträgt bei jeder Person 43 %.

Eine Bedingung ist verletzt, also ist $X$ nicht binomialverteilt.

## Auflösung

**Fehler bei der zweiten Bedingung:** Hier wurden alle möglichen Ergebnisse gezählt, also die vier Blutgruppen. Entscheidend ist aber, was $X$ zählt. $X$ unterscheidet nur, ob eine Person die Blutgruppe A hat oder nicht.

**Richtig:** Treffer ist „Blutgruppe A“, Niete ist „nicht Blutgruppe A“ (also B, AB oder 0). Es gibt genau zwei Ausgänge, und alle drei Bedingungen sind erfüllt. $X$ ist binomialverteilt mit $n=20$ und $p=0{,}43$.

**Andere Zufallsgröße, nicht binomialverteilt:** zum Beispiel die Anzahl der verschiedenen Blutgruppen, die unter den 20 Personen vorkommen. Sie zählt keine Treffer. Ein anderes Beispiel ist die Summe der Lebensalter aller 20 Personen.
