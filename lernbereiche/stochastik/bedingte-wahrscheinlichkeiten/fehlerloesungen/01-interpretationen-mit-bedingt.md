---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/01-interpretationen-mit-bedingt.html
fehlvorstellung: "Bei P_B(A) wird die Klammer als Bedingung und der Index als gefragtes Ereignis gelesen, Bedingung und Ereignis werden also vertauscht."
---
## Aufgabe

Eine Wetter-App sagt für jeden Tag voraus, ob es regnet. Wir betrachten die Ereignisse:

- $A$: Die App sagt für einen Tag Regen voraus.
- $B$: An einem Tag regnet es.

a) Beschreibe $P(\overline{A}\cap\overline{B})$ und $P_B(A)$ im Sachzusammenhang.

b) Gib in Symbolen die Wahrscheinlichkeit an, dass es an einem Tag ohne Regenvorhersage regnet, und die Wahrscheinlichkeit, dass die App Regen voraussagt oder es regnet.

## Fehlerhafte Lösung

a)

- $P(\overline{A}\cap\overline{B})$ ist die Wahrscheinlichkeit, dass die App für einen Tag keinen Regen voraussagt und es nicht regnet.
- $P_B(A)$ ist die Wahrscheinlichkeit, dass es an einem Tag mit Regenvorhersage regnet.

b)

- Regen an einem Tag ohne Regenvorhersage: $P_{\overline{A}}(B)$
- Regenvorhersage oder Regen: $P(A\cup B)$

## Auflösung

a) Der Fehler steckt in der Beschreibung von $P_B(A)$. Im Index steht $B$, die Bedingung ist also, dass es regnet. Die Beschreibung bezieht sich aber auf die Tage mit Regenvorhersage, also auf die Bedingung $A$. Sie gehört zu $P_A(B)$. Bedingung und gefragtes Ereignis wurden vertauscht.

b) $P_B(A)$ ist die Wahrscheinlichkeit, dass die App für einen Tag, an dem es regnet, Regen vorausgesagt hat. Alle anderen Antworten sind richtig.

c) Die andere App sagt auch für jeden Regentag Regen voraus, also ist $P_B(A)=1$. Trotzdem ist sie nutzlos, denn sie sagt auch für jeden trockenen Tag Regen voraus. Ein hoher Wert von $P_B(A)$ allein spricht also noch nicht für eine gute App. Wichtig ist auch $P_A(B)$, die Wahrscheinlichkeit, dass es bei einer Regenvorhersage wirklich regnet.
