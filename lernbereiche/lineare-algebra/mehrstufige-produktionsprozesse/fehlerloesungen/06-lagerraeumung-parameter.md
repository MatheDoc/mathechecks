---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/06-lagerraeumung-parameter.html
fehlvorstellung: "Bei „von A doppelt so viele wie von B“ wird der Faktor 2 an die Menge von A geschrieben, also 2·m_A = m_B statt m_A = 2·m_B."
---
## Aufgabe

Ein Hersteller von Outdoorjacken fertigt die Modelle E1, E2, E3 und E4. Um das Stofflager vollständig zu räumen, ergibt sich der mehrdeutige Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 22 + t \\ 40 - 2t \\ 56 - 2t \\ t \end{pmatrix} \quad \text{mit } t \in [0;\,20]
$$

(Mengen in ME). Von E3 sollen doppelt so viele ME hergestellt werden wie von E1. Bestimme den passenden Produktionsvektor.

## Fehlerhafte Lösung

Bedingung: $2 \cdot m_3 = m_1$, also:

$$
\begin{align*}
2(56 - 2t) &= 22 + t \\
112 - 4t &= 22 + t \\
90 &= 5t \\
t &= 18
\end{align*}
$$

Probe: $t = 18$ liegt im zulässigen Bereich $[0;\,20]$.

Produktionsvektor:

$$
\vec{m} = \begin{pmatrix} 40 \\ 4 \\ 20 \\ 18 \end{pmatrix}
$$

## Auflösung

**Fehler beim Aufstellen der Bedingung:** Der Faktor 2 steht an der falschen Menge. „Von E3 doppelt so viele wie von E1“ heißt, dass E3 die größere Menge ist: $m_3 = 2 \cdot m_1$. Das Vielfache gehört zu der Menge, mit der verglichen wird. Die Gleichung $2 \cdot m_3 = m_1$ beschreibt das Gegenteil: Von E1 werden doppelt so viele ME hergestellt wie von E3.

**Richtig:**

$$
\begin{align*}
56 - 2t &= 2(22 + t) = 44 + 2t \\
12 &= 4t \\
t &= 3
\end{align*}
$$

Probe: $t = 3$ liegt im zulässigen Bereich $[0;\,20]$. Produktionsvektor:

$$
\vec{m} = \begin{pmatrix} 25 \\ 34 \\ 50 \\ 3 \end{pmatrix}
$$

Von E3 werden 50 ME hergestellt, doppelt so viele wie von E1 (25 ME).

**Am Vektor erkennbar:** Im berechneten Vektor werden von E3 nur 20 ME hergestellt, von E1 aber 40 ME. E3 ist also die kleinere Menge, die Vorgabe verlangt aber, dass E3 die größere ist.
