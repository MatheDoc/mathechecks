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

Rohstoffe: R1 (Silizium), R2 (Lithium), R3 (Glas); Zwischenprodukte: Z1 (Chip), Z2 (Akku), Z3 (Display); Endprodukte: E1 (Alpha), E2 (Beta).

**Frage:** Es sollen 100 ME Alpha und 200 ME Beta produziert werden. Bestimmen Sie die benötigten Rohstoffe.

**Lösung:** Vom Output zum Input wird multipliziert:

$$
\begin{align*}
\vec{r} &= RE \cdot \vec{m} \\
&= \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix} \cdot \begin{pmatrix} 100 \\ 200 \end{pmatrix} \\
&= \begin{pmatrix} 13 \cdot 100 + 21 \cdot 200 \\ 4 \cdot 100 + 8 \cdot 200 \\ 8 \cdot 100 + 15 \cdot 200 \end{pmatrix}
= \begin{pmatrix} 5500 \\ 2000 \\ 3800 \end{pmatrix}
\end{align*}
$$

Es werden **5500 ME Silizium**, **2000 ME Lithium** und **3800 ME Glas** benötigt.

**Frage:** Im Lager liegen 2000 ME Silizium, 800 ME Lithium und 900 ME Glas. Sie sollen vollständig zu Zwischenprodukten verarbeitet werden. Bestimmen Sie die herstellbaren Zwischenprodukte.

**Lösung:** Gesucht ist $\vec{z}$ mit $RZ \cdot \vec{z} = \vec{r}$. Da $RZ$ quadratisch und invertierbar ist:

$$
\begin{align*}
\vec{z} &= RZ^{-1} \cdot \vec{r} \\
&= \begin{pmatrix} 5 & 2 & 1 \\ 0 & 4 & 0 \\ 1 & 0 & 6 \end{pmatrix}^{-1} \cdot \begin{pmatrix} 2000 \\ 800 \\ 900 \end{pmatrix}
= \begin{pmatrix} 300 \\ 200 \\ 100 \end{pmatrix}
\end{align*}
$$

Es können **300 Chips**, **200 Akkus** und **100 Displays** hergestellt werden.

**Frage:** Für den Auftrag über 100 ME Alpha und 200 ME Beta liegen 6000 ME Silizium, 1800 ME Lithium und 3800 ME Glas im Lager. Bestimmen Sie die Nachbestellmengen.

**Lösung:** Lagerbestand minus Bedarf (Bedarf aus der ersten Frage):

$$
\begin{pmatrix} 6000 \\ 1800 \\ 3800 \end{pmatrix} - \begin{pmatrix} 5500 \\ 2000 \\ 3800 \end{pmatrix} = \begin{pmatrix} 500 \\ -200 \\ 0 \end{pmatrix}
$$

Nur die negative Komponente fehlt: Es müssen **200 ME Lithium** nachbestellt werden; Silizium und Glas reichen.

**Frage:** Mit demselben Lagerbestand sollen Alpha und Beta im Verhältnis $1:2$ hergestellt werden. Bestimmen Sie die höchstens herstellbaren Mengen.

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
55x \leq 6000 \;\Rightarrow\; x \leq 109{,}1, \qquad 20x \leq 1800 \;\Rightarrow\; x \leq 90, \qquad 38x \leq 3800 \;\Rightarrow\; x \leq 100
$$

Der Engpass ist Lithium, also $x = 90$. Es können höchstens **90 ME Alpha** und **180 ME Beta** hergestellt werden.

**Frage:** Von den Chips (Z1) sind noch 1600 ME vorrätig, die vollständig verbraucht werden sollen; Akkus und Displays werden passend hergestellt. Alpha und Beta sollen im Verhältnis $1:1$ produziert werden. Bestimmen Sie die Endproduktmengen.

**Lösung:** Ansatz

$$
\vec{m} = \begin{pmatrix} x \\ x \end{pmatrix}.
$$

Nur die Chip-Zeile von $ZE$ ist vorgegeben:

$$
2x + 3x = 1600 \quad\Rightarrow\quad x = 320
$$

Es werden **320 ME Alpha** und **320 ME Beta** produziert.
