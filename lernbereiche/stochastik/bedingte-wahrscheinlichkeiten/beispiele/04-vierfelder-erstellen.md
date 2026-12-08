---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/04-vierfelder-erstellen.html
---

**a)** Gegeben ist die folgende unvollständige Vier-Felder-Tafel:

|                | $B$      | $\overline{B}$ | $\Sigma$ |
| -------------- | -------- | -------------- | -------- |
| $A$            | $0{,}08$ | $0{,}52$       | ①        |
| $\overline{A}$ | ③        | ④              | ②        |
| $\Sigma$       | $0{,}2$  | ⑤              | $1$      |

Wie lauten die fehlenden Wahrscheinlichkeiten?

Die äußeren Wahrscheinlichkeiten sind die Summen der inneren, und die Randwahrscheinlichkeiten ergänzen sich jeweils zu 1:

$$
\begin{align*}
① &= 0{,}08+0{,}52=0{,}6\\
② &= 1-0{,}6=0{,}4\\
③ &= 0{,}2-0{,}08=0{,}12\\
⑤ &= 1-0{,}2=0{,}8\\
④ &= 0{,}8-0{,}52=0{,}28
\end{align*}
$$

Zur Kontrolle: Auch die $\overline{A}$-Zeile passt, denn $0{,}12+0{,}28=0{,}4$.

**b)** Die Ereignisse $A$ und $B$ seien stochastisch unabhängig mit $P(A)=0{,}7$ und $P(B)=0{,}2$:

|                | $B$     | $\overline{B}$ | $\Sigma$ |
| -------------- | ------- | -------------- | -------- |
| $A$            | ①       | ②              | $0{,}7$  |
| $\overline{A}$ | ③       | ④              | ⑤        |
| $\Sigma$       | $0{,}2$ | ⑥              | $1$      |

Mit nur zwei Werten ließe sich eine Vier-Felder-Tafel normalerweise nicht vervollständigen. **Da $A$ und $B$ stochastisch unabhängig sind**, ist die Tafel aber multiplikativ: Jedes innere Feld ist das Produkt der zugehörigen äußeren Wahrscheinlichkeiten.

$$
\begin{align*}
① &= 0{,}7\cdot 0{,}2=0{,}14\\
⑤ &= 1-0{,}7=0{,}3\\
⑥ &= 1-0{,}2=0{,}8\\
② &= 0{,}7-0{,}14=0{,}56\\
③ &= 0{,}2-0{,}14=0{,}06\\
④ &= 0{,}3-0{,}06=0{,}24
\end{align*}
$$

Zur Kontrolle: Auch die übrigen Felder sind Produkte, z. B. $④=0{,}3\cdot 0{,}8=0{,}24$.
