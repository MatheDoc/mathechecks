---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/beispiele/04-vierfelder-erstellen.html
---

a) Gegeben ist die folgende unvollständige Vier-Felder-Tafel:

|                | $A$      | $\overline{A}$ | $\Sigma$ |
| -------------- | -------- | -------------- | -------- |
| $B$            | $0{,}08$ | ③              | $0{,}2$  |
| $\overline{B}$ | $0{,}52$ | ④              | ⑧        |
| $\Sigma$       | ⑤        | ⑥              | $1$      |
{: .vft-table}

Wie lauten die fehlenden Wahrscheinlichkeiten?

Jeder Randwert ist die Summe der beiden inneren Felder seiner Zeile oder Spalte. Außerdem ergänzen sich $P(A)$ und $P(\overline{A})$ sowie $P(B)$ und $P(\overline{B})$ jeweils zu 1:

$$
\begin{align*}
⑤ &= 0{,}08+0{,}52=0{,}6\\
⑥ &= 1-0{,}6=0{,}4\\
③ &= 0{,}2-0{,}08=0{,}12\\
⑧ &= 1-0{,}2=0{,}8\\
④ &= 0{,}8-0{,}52=0{,}28
\end{align*}
$$

Zur Kontrolle: Auch die $\overline{A}$-Spalte passt, denn $0{,}12+0{,}28=0{,}4$.

b) Die Ereignisse $A$ und $B$ seien stochastisch unabhängig mit $P(A)=0{,}7$ und $P(B)=0{,}2$:

|                | $A$     | $\overline{A}$ | $\Sigma$ |
| -------------- | ------- | -------------- | -------- |
| $B$            | ①       | ③              | $0{,}2$  |
| $\overline{B}$ | ②       | ④              | ⑧        |
| $\Sigma$       | $0{,}7$ | ⑥              | $1$      |
{: .vft-table}

Mit nur zwei Werten ließe sich eine Vier-Felder-Tafel normalerweise nicht vervollständigen. **Da $A$ und $B$ stochastisch unabhängig sind**, ist die Tafel aber multiplikativ: Jedes innere Feld ist das Produkt seiner beiden Randwerte.

$$
\begin{align*}
① &= 0{,}7\cdot 0{,}2=0{,}14\\
⑥ &= 1-0{,}7=0{,}3\\
⑧ &= 1-0{,}2=0{,}8\\
② &= 0{,}7-0{,}14=0{,}56\\
③ &= 0{,}2-0{,}14=0{,}06\\
④ &= 0{,}3-0{,}06=0{,}24
\end{align*}
$$

Zur Kontrolle: Auch die übrigen Felder sind Produkte, z. B. $④=0{,}3\cdot 0{,}8=0{,}24$.
