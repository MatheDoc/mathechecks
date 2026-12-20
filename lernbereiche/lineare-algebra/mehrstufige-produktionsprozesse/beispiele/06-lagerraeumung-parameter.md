---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/beispiele/06-lagerraeumung-parameter.html
---
Gegeben: Der mehrdeutige Produktionsvektor lautet

$$
\vec{m} = \begin{pmatrix} 50 + 2t \\ 80 - 3t \\ 30 - 2t \\ t \end{pmatrix} \quad \text{mit } t \in [0;\,15]
$$

sowie $\vec{k}_v = \begin{pmatrix} 10 & 15 & 20 & 30 \end{pmatrix}$.

**Frage:** Bestimme $t$ so, dass von E2 genau 50 ME produziert werden.

**Lösung:** Es gilt $m_2 = 80 - 3t$, also:

$$
80 - 3t = 50 \quad\Rightarrow\quad 3t = 30 \quad\Rightarrow\quad t = 10
$$

Probe: $t = 10$ liegt im zulässigen Bereich $[0;\,15]$. Eingesetzt ergibt sich der Produktionsvektor

$$
\vec{m} = \begin{pmatrix} 50 + 2\cdot 10 \\ 80 - 3\cdot 10 \\ 30 - 2\cdot 10 \\ 10 \end{pmatrix} = \begin{pmatrix} 70 \\ 50 \\ 10 \\ 10 \end{pmatrix}.
$$

**Frage:** Bestimme $t$ so, dass von E4 doppelt so viele ME wie von E3 hergestellt werden.

**Lösung:** Bedingung: $m_4 = 2 \cdot m_3$, also:

$$
t = 2(30 - 2t) = 60 - 4t \quad\Rightarrow\quad 5t = 60 \quad\Rightarrow\quad t = 12
$$

Probe: $t = 12$ liegt im zulässigen Bereich $[0;\,15]$. Dann ist $m_3 = 6$ und $m_4 = 12$.

**Frage:** Bestimme $t$ so, dass die variablen Kosten 2 020 GE betragen.

**Lösung:** Zuerst die variablen Kosten in Abhängigkeit von $t$:

$$
\begin{align*}
K_v &= 10(50 + 2t) + 15(80 - 3t) + 20(30 - 2t) + 30t \\
&= 2\,300 - 35t
\end{align*}
$$

Damit:

$$
2\,300 - 35t = 2\,020 \quad\Rightarrow\quad 35t = 280 \quad\Rightarrow\quad t = 8
$$

Probe: $t = 8$ liegt im zulässigen Bereich $[0;\,15]$.
