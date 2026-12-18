---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/fehlerloesungen/03-input-output-lager.html
fehlvorstellung: "Vom Input zum Output wird mit der Produktionsmatrix multipliziert, obwohl sie Output in Input umrechnet; nötig ist die Inverse."
---
## Aufgabe

Eine Seifenmanufaktur stellt aus den Ölen O1 und O2 die Seifen S1 und S2 her. Die Öl-Seifen-Matrix ist

$$
OS = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}.
$$

Im Lager liegen 70 ME O1 und 50 ME O2. Sie sollen vollständig zu Seifen verarbeitet werden. Bestimme die Mengen der Seifen, die damit hergestellt werden können.

## Fehlerhafte Lösung

Mit dem Vektor $\vec{o}$ der Öle und dem Vektor $\vec{s}$ der Seifen gilt

$$
\begin{align*}
\vec{s} &= OS \cdot \vec{o} \\
&= \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix} \cdot \begin{pmatrix} 70 \\ 50 \end{pmatrix} \\
&= \begin{pmatrix} 3 \cdot 70 + 1 \cdot 50 \\ 2 \cdot 70 + 1 \cdot 50 \end{pmatrix}
= \begin{pmatrix} 260 \\ 190 \end{pmatrix}.
\end{align*}
$$

Es können 260 ME S1 und 190 ME S2 hergestellt werden.

## Auflösung

**Fehler im Ansatz:** Die Matrix $OS$ rechnet den Output (Seifen) in den Input (Öle) um: $\vec{o}=OS\cdot\vec{s}$. Hier ist aber der Input gegeben und der Output gesucht. In der fehlerhaften Lösung wird trotzdem mit $OS$ multipliziert, als ließe sich die Matrix in beide Richtungen verwenden. Die Gleichung muss nach $\vec{s}$ aufgelöst werden, also mit der Inversen.

**Richtig:**

$$
\begin{align*}
\vec{s} &= OS^{-1} \cdot \vec{o} \\
&= \begin{pmatrix} 1 & -1 \\ -2 & 3 \end{pmatrix} \cdot \begin{pmatrix} 70 \\ 50 \end{pmatrix}
= \begin{pmatrix} 20 \\ 10 \end{pmatrix}
\end{align*}
$$

Es können 20 ME S1 und 10 ME S2 hergestellt werden. Probe: $3\cdot 20+1\cdot 10=70$ und $2\cdot 20+1\cdot 10=50$.

**Ohne Rechnung erkennbar:** Für 1 ME S1 werden 3 ME O1 benötigt. Aus 70 ME O1 können deshalb höchstens 23 ME S1 entstehen, niemals 260 ME.
