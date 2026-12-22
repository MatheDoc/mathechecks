---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/fehlerloesungen/04-baumdiagramm-folgern-ohne-unabh.html
fehlvorstellung: "Das „oder“ wird ausschließend verstanden: Für P(A ∪ B) fehlt der Pfad, auf dem beide Ereignisse eintreten."
---
## Aufgabe

Ein Kino wertet aus, was seine Besucherinnen und Besucher an der Theke kaufen. Wir betrachten die Ereignisse

- $A$: Eine Person kauft Popcorn.
- $B$: Eine Person kauft ein Getränk.

{% include baumdiagramm.html
    pa="0.42"
    pba="0.64"
    pbna="0.3"
    titel="Kauf an der Kinotheke"
%}

Bestimme anhand des Baumdiagramms

a) die Wahrscheinlichkeit, dass eine Person ein Getränk kauft,

b) die Wahrscheinlichkeit, dass eine Person Popcorn, aber kein Getränk kauft,

c) die Wahrscheinlichkeit, dass eine Person Popcorn oder ein Getränk kauft.

## Fehlerhafte Lösung

a) $B=\lbrace AB, \overline{A}B\rbrace$, also $P(B)=0{,}2688+0{,}174=0{,}4428$.

b) $P(A\cap\overline{B})=0{,}1512$.

c) Zu „Popcorn oder Getränk“ gehören die Pfade $A\overline{B}$ und $\overline{A}B$, also $P(A\cup B)=0{,}1512+0{,}174=0{,}3252$.

## Auflösung

**Fehler in c):** Das mathematische „oder“ schließt den Fall ein, dass beide Ereignisse eintreten. Wer Popcorn und ein Getränk kauft, kauft auch „Popcorn oder ein Getränk“. Zu $A\cup B$ gehören deshalb drei Pfade: $AB$, $A\overline{B}$ und $\overline{A}B$. Die Rechnung hat stattdessen die Wahrscheinlichkeit bestimmt, dass genau eines von beidem gekauft wird.

**Richtig:**

$$
P(A\cup B)=0{,}2688+0{,}1512+0{,}174=0{,}594
$$

oder kürzer über den fehlenden Pfad: $P(A\cup B)=1-P(\overline{A}\cap\overline{B})=1-0{,}406=0{,}594$.

a) und b) sind richtig.

**Ohne Rechnung erkennbar:** Jede Person, die Popcorn kauft, gehört auch zu „Popcorn oder Getränk“. Deshalb kann $P(A\cup B)$ nicht kleiner sein als $P(A)=0{,}42$ (und auch nicht kleiner als $P(B)=0{,}4428$). Der Wert $0{,}3252$ ist kleiner.
