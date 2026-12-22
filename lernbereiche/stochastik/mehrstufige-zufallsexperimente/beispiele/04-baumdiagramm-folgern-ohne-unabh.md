---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/beispiele/04-baumdiagramm-folgern-ohne-unabh.html
---

Wir betrachten die Ereignisse

- $A$: Eine Person putzt sich regelmäßig die Zähne.
- $B$: Eine Person hat gesunde Zähne.

und das zugehörige Baumdiagramm

{% include baumdiagramm.html
    pa="0.5"
    pba="0.4"
    pbna="0.1"
    titel="Zahnreinigung und -gesundheit"
%}

Dann gilt:

- Die Ergebnismenge ist $\Omega=\lbrace AB, A\overline{B}, \overline{A}B, \overline{A}\,\overline{B}\rbrace$.
- Es gilt $A=\lbrace AB, A\overline{B}\rbrace$ und $B=\lbrace AB, \overline{A}B\rbrace$.
- Auf der ersten Stufe stehen die Wahrscheinlichkeiten von $A$ und $\overline{A}$: $P(A)=0{,}5$ und $P(\overline{A})=0{,}5$.
- Auf der zweiten Stufe stehen die Wahrscheinlichkeiten von $B$ und $\overline{B}$ **in Abhängigkeit** davon, ob $A$ eingetreten ist oder nicht (diese Wahrscheinlichkeiten sind im Allgemeinen nicht $P(B)$ und $P(\overline{B})$).
- Da $B=\lbrace AB, \overline{A}B\rbrace$, haben wir $P(B)=0{,}2+0{,}05=0{,}25$. Die Wahrscheinlichkeit, dass eine Person z. B. gesunde Zähne hat, beträgt also 25&nbsp;%.
- „$\cap$-Ereignisse“: Wegen $A\cap B=\lbrace AB\rbrace$ etc. entspricht jeder Pfad genau dem entsprechenden „$\cap$-Ereignis“. Dann folgt $P(A\cap B)=0{,}2$. Die Wahrscheinlichkeit, dass eine Person sich z. B. regelmäßig die Zähne putzt und gesunde Zähne hat, beträgt also 20&nbsp;%.
- „$\cup$-Ereignisse“: Wegen $\overline{A}\cup B=\lbrace AB, \overline{A}B, \overline{A}\,\overline{B}\rbrace$ etc. gehören zu jedem „$\cup$-Ereignis“ immer genau drei Pfade. Dann folgt

$$
\begin{align*}
P(\overline{A}\cup B)&=P(\{AB\}) + P(\{\overline{A}B\}) + P(\{\overline{A}\,\overline{B}\})\\
&=0{,}2+0{,}05+0{,}45\\
&=0{,}7.
\end{align*}
$$

Die Wahrscheinlichkeit, dass eine Person sich z. B. nicht regelmäßig die Zähne putzt oder gesunde Zähne hat, beträgt also 70&nbsp;%.
