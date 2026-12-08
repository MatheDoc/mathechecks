---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/05-vierfelder-folgern.html
---

Wir betrachten die Ereignisse

- $A$: Eine Person putzt sich regelmäßig die Zähne.
- $B$: Eine Person hat gesunde Zähne.

und die zugehörige Vier-Felder-Tafel

|                | $B$      | $\overline{B}$ | $\Sigma$ |
| -------------- | -------- | -------------- | -------- |
| $A$            | $0{,}08$ | $0{,}52$       | $0{,}6$  |
| $\overline{A}$ | $0{,}12$ | $0{,}28$       | $0{,}4$  |
| $\Sigma$       | $0{,}2$  | $0{,}8$        | $1$      |

**Direkt ablesen.**

- Am Rand stehen die Wahrscheinlichkeiten der einzelnen Ereignisse. So ist $P(A)=0{,}6$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt.
- Innen stehen die Schnittwahrscheinlichkeiten. So ist $P(A\cap B)=0{,}08$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt und gesunde Zähne hat.
- Zu einem „oder“-Ereignis gehören drei innere Felder. So ist $P(A\cup B)=0{,}08+0{,}52+0{,}12=0{,}72$ die Wahrscheinlichkeit, dass eine Person sich regelmäßig die Zähne putzt oder gesunde Zähne hat (oder beides).

**Bedingte Wahrscheinlichkeiten** stehen nicht in der Tafel. Wir teilen das innere Feld durch den Rand der Bedingung:

$$
\begin{align*}
P_A(B) &= \frac{P(A\cap B)}{P(A)} = \frac{0{,}08}{0{,}6} \approx 0{,}1333\\
P_B(A) &= \frac{P(A\cap B)}{P(B)} = \frac{0{,}08}{0{,}2} = 0{,}4
\end{align*}
$$

Die Wahrscheinlichkeit, dass eine Person, die sich regelmäßig die Zähne putzt, gesunde Zähne hat, beträgt also etwa 13,33&nbsp;%. Von den Personen mit gesunden Zähnen putzen sich 40&nbsp;% regelmäßig die Zähne.

**Unabhängigkeit prüfen.** Wir vergleichen ein inneres Feld mit dem Produkt seiner Randwahrscheinlichkeiten:

$$
P(A)\cdot P(B)=0{,}6\cdot 0{,}2=0{,}12\neq 0{,}08=P(A\cap B).
$$

Die Tafel ist nicht multiplikativ, die Ereignisse $A$ und $B$ sind also stochastisch abhängig.
