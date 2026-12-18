---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/beispiele/03-input-output-lager.html
---
Gegeben:

$$
RZ = \begin{pmatrix} 5 & 2 & 1 \\ 0 & 4 & 0 \\ 1 & 0 & 6 \end{pmatrix}, \quad
ZE = \begin{pmatrix} 2 & 3 \\ 1 & 2 \\ 1 & 2 \end{pmatrix}, \quad
RE = \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix}
$$

In einem zweistufigen Produktionsprozess werden aus den Rohstoffen R1, R2 und R3 die Zwischenprodukte Z1, Z2 und Z3 und daraus die Endprodukte E1 und E2 hergestellt.

**Frage:** Es sollen 100 ME E1 und 200 ME E2 produziert werden. Bestimme die benötigten Rohstoffe.

**Lösung:** Vom Output zum Input wird multipliziert:

$$
\begin{align*}
\vec{r} &= RE \cdot \vec{m} \\
&= \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix} \cdot \begin{pmatrix} 100 \\ 200 \end{pmatrix} \\
&= \begin{pmatrix} 13 \cdot 100 + 21 \cdot 200 \\ 4 \cdot 100 + 8 \cdot 200 \\ 8 \cdot 100 + 15 \cdot 200 \end{pmatrix}
= \begin{pmatrix} 5\,500 \\ 2\,000 \\ 3\,800 \end{pmatrix}
\end{align*}
$$

Es werden **5 500 ME R1**, **2 000 ME R2** und **3 800 ME R3** benötigt.

**Frage:** Im Lager liegen 2 000 ME R1, 800 ME R2 und 900 ME R3. Sie sollen vollständig zu Zwischenprodukten verarbeitet werden. Bestimme die herstellbaren Zwischenprodukte.

**Lösung:** Gesucht ist $\vec{z}$ mit $RZ \cdot \vec{z} = \vec{r}$. Da $RZ$ quadratisch und invertierbar ist:

$$
\begin{align*}
\vec{z} &= RZ^{-1} \cdot \vec{r} \\
&= \begin{pmatrix} 5 & 2 & 1 \\ 0 & 4 & 0 \\ 1 & 0 & 6 \end{pmatrix}^{-1} \cdot \begin{pmatrix} 2\,000 \\ 800 \\ 900 \end{pmatrix}
= \begin{pmatrix} 300 \\ 200 \\ 100 \end{pmatrix}
\end{align*}
$$

Es können **300 ME Z1**, **200 ME Z2** und **100 ME Z3** hergestellt werden.

**Frage:** Für den Auftrag über 100 ME E1 und 200 ME E2 liegen 6 000 ME R1, 1 800 ME R2 und 3 800 ME R3 im Lager. Bestimme die Nachbestellmengen.

**Lösung:** Lagerbestand minus Bedarf (Bedarf aus der ersten Frage):

$$
\begin{pmatrix} 6\,000 \\ 1\,800 \\ 3\,800 \end{pmatrix} - \begin{pmatrix} 5\,500 \\ 2\,000 \\ 3\,800 \end{pmatrix} = \begin{pmatrix} 500 \\ -200 \\ 0 \end{pmatrix}
$$

Nur die negative Komponente fehlt: Es müssen **200 ME R2** nachbestellt werden; R1 und R3 reichen.

**Frage:** Mit demselben Lagerbestand sollen E1 und E2 im Verhältnis $1:2$ hergestellt werden. Bestimme die höchstens herstellbaren Mengen.

**Lösung:** Ansatz

$$
\vec{m} = \begin{pmatrix} x \\ 2x \end{pmatrix}.
$$

Der Rohstoffbedarf ist

$$
RE \cdot \begin{pmatrix} x \\ 2x \end{pmatrix} = \begin{pmatrix} 13x + 42x \\ 4x + 16x \\ 8x + 30x \end{pmatrix} = \begin{pmatrix} 55x \\ 20x \\ 38x \end{pmatrix}.
$$

Jeder Rohstoff begrenzt $x$:

$$
55x \leq 6\,000 \;\Rightarrow\; x \leq 109{,}09, \qquad 20x \leq 1\,800 \;\Rightarrow\; x \leq 90, \qquad 38x \leq 3\,800 \;\Rightarrow\; x \leq 100
$$

Der Engpass ist R2, also $x = 90$. Es können höchstens **90 ME E1** und **180 ME E2** hergestellt werden.

**Frage:** Von Z1 sind noch 1 600 ME vorrätig, die vollständig verbraucht werden sollen; Z2 und Z3 werden passend hergestellt. E1 und E2 sollen im Verhältnis $1:1$ produziert werden. Bestimme die Endproduktmengen.

**Lösung:** Ansatz

$$
\vec{m} = \begin{pmatrix} x \\ x \end{pmatrix}.
$$

Nur die Z1-Zeile von $ZE$ liefert eine Bedingung:

$$
2x + 3x = 1\,600 \quad\Rightarrow\quad x = 320
$$

Es werden **320 ME E1** und **320 ME E2** produziert.
