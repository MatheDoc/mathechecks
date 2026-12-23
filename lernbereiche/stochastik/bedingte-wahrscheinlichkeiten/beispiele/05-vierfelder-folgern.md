---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/05-vierfelder-folgern.html
---

Wir betrachten die Ereignisse

- $A$: Eine Person putzt sich regelmäßig die Zähne.
- $B$: Eine Person hat gesunde Zähne.

und die zugehörige Vier-Felder-Tafel

|                | $A$      | $\overline{A}$ | $\Sigma$ |
| -------------- | -------- | -------------- | -------- |
| $B$            | $0{,}36$ | $0{,}04$       | $0{,}4$  |
| $\overline{B}$ | $0{,}44$ | $0{,}16$       | $0{,}6$  |
| $\Sigma$       | $0{,}8$  | $0{,}2$        | $1$      |
{: .vft-table}


**Direkt ablesen.**

- Am Rand stehen die Wahrscheinlichkeiten der einzelnen Ereignisse. So ist $P(A)=0{,}8$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt.
- Innen stehen die Schnittwahrscheinlichkeiten. So ist $P(A\cap B)=0{,}36$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt und gesunde Zähne hat.
- Zu einem „oder“-Ereignis gehören drei innere Felder. So ist $P(A\cup B)=0{,}36+0{,}44+0{,}04=0{,}84$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt oder gesunde Zähne hat (oder beides).

**Bedingte Wahrscheinlichkeiten** stehen nicht in der Tafel. Wir teilen das innere Feld durch den Rand der Bedingung:

$$
\begin{align*}
P_A(B) &= \frac{P(A\cap B)}{P(A)} = \frac{0{,}36}{0{,}8} = 0{,}45\\
P_B(A) &= \frac{P(A\cap B)}{P(B)} = \frac{0{,}36}{0{,}4} = 0{,}9
\end{align*}
$$

Die Wahrscheinlichkeit, dass eine Person, die sich regelmäßig die Zähne putzt, gesunde Zähne hat, beträgt also 45&nbsp;%. Von den Personen mit gesunden Zähnen putzen sich dagegen 90&nbsp;% regelmäßig die Zähne.

**Unabhängigkeit prüfen.** Wir vergleichen ein inneres Feld mit dem Produkt seiner Randwahrscheinlichkeiten:

$$
P(A)\cdot P(B)=0{,}8\cdot 0{,}4=0{,}32\neq 0{,}36=P(A\cap B).
$$

Das innere Feld ist nicht das Produkt seiner Randwerte, die Tafel ist also nicht multiplikativ. Die Ereignisse $A$ und $B$ sind stochastisch abhängig.
