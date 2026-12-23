---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/05-vierfelder-folgern.html
fehlvorstellung: "Das innere Feld P(A∩B) der Vier-Felder-Tafel wird direkt als bedingte Wahrscheinlichkeit P_A(B) abgelesen, ohne durch den Rand der Bedingung zu teilen."
---
## Aufgabe

Ein Kino wertet seine Verkaufszahlen aus. Wir betrachten die Ereignisse

- $A$: Ein Gast hat sein Ticket online gekauft.
- $B$: Ein Gast kauft im Kino Snacks.

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}27$ | $0{,}23$ | $0{,}5$ |
| $\overline{B}$ | $0{,}33$ | $0{,}17$ | $0{,}5$ |
| $\Sigma$ | $0{,}6$ | $0{,}4$ | $1$ |
{: .vft-table}


a) Bestimme die Wahrscheinlichkeit, dass ein Gast sein Ticket online gekauft hat oder Snacks kauft.

b) Bestimme die Wahrscheinlichkeit, dass ein Gast mit Onlineticket Snacks kauft.

c) Prüfe, ob $A$ und $B$ stochastisch unabhängig sind.

## Fehlerhafte Lösung

a) $P(A\cup B)=0{,}27+0{,}33+0{,}23=0{,}83$

b) Der Gast hat ein Onlineticket und kauft Snacks. In der Spalte $A$ und der Zeile $B$ steht $P_A(B)=0{,}27$. Ein Gast mit Onlineticket kauft also mit einer Wahrscheinlichkeit von 27 % Snacks.

c) $P(A)\cdot P(B)=0{,}6\cdot 0{,}5=0{,}3\neq 0{,}27=P(A\cap B)$. Also sind $A$ und $B$ stochastisch abhängig.

## Auflösung

**Fehler in b):** Das innere Feld $0{,}27$ ist $P(A\cap B)$, der Anteil an **allen** Gästen. Gefragt ist aber nur nach den Gästen mit Onlineticket, also nach einer bedingten Wahrscheinlichkeit. Sie steht nicht in der Tafel. Teil a) und c) sind richtig.

**Richtig:** $P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}27}{0{,}6}=0{,}45$. Ein Gast mit Onlineticket kauft mit einer Wahrscheinlichkeit von 45 % Snacks.

**Zur Kontrolle:** Auf dem falschen Weg wäre $P_A(\overline{B})=0{,}33$. Ein Gast mit Onlineticket kauft aber entweder Snacks oder keine, beide Werte müssen zusammen 1 ergeben. Hier ergeben sie nur $0{,}27+0{,}33=0{,}6$, also $P(A)$. Richtig ist $0{,}45+0{,}55=1$.
