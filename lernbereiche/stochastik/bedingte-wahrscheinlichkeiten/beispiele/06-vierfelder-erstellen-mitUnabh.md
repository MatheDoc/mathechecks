---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/06-vierfelder-erstellen-mitUnabh.html
---
Eine Vier-Felder-Tafel mit stochastisch unabhängigen Ereignissen $A$ und $B$ habe die Gestalt

|                | $B$     | $\overline{B}$ | $\Sigma$ |
| -------------- | ------- | -------------- | -------- |
| $A$            | $x$     |                | $0{,}7$  |
| $\overline{A}$ |         |                |          |
| $\Sigma$       | $0{,}2$ |                | $1$      |

Da $A$ und $B$ stochastisch unabhängig sind, ist die Vier-Felder-Tafel multiplikativ, und es gilt $P(A\cap B)=P(A)\cdot P(B)$. Die Wahrscheinlichkeit $x$ ist also $0{,}2\cdot 0{,}7=0{,}14$. Die übrigen Felder ergeben sich über die Zeilen- und Spaltensummen, z. B. $P(A\cap\overline{B})=0{,}7-0{,}14=0{,}56$ und $P(\overline{A})=1-0{,}7=0{,}3$:

|                | $B$      | $\overline{B}$ | $\Sigma$ |
| -------------- | -------- | -------------- | -------- |
| $A$            | $0{,}14$ | $0{,}56$       | $0{,}7$  |
| $\overline{A}$ | $0{,}06$ | $0{,}24$       | $0{,}3$  |
| $\Sigma$       | $0{,}2$  | $0{,}8$        | $1$      |