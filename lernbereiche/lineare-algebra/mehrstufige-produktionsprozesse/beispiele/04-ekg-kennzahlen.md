---
layout: null
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/beispiele/04-ekg-kennzahlen.html
---
Gegeben:

$$
RE = \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix}, \quad
ZE = \begin{pmatrix} 2 & 3 \\ 1 & 2 \\ 1 & 2 \end{pmatrix}, \quad
\vec{m} = \begin{pmatrix} 100 \\ 200 \end{pmatrix}
$$

$$
\vec{k}_R = \begin{pmatrix} 2 & 8 & 3 \end{pmatrix}, \quad
\vec{k}_Z = \begin{pmatrix} 10 & 15 & 5 \end{pmatrix}, \quad
\vec{k}_E = \begin{pmatrix} 20 & 25 \end{pmatrix}, \quad
\vec{p} = \begin{pmatrix} 500 & 800 \end{pmatrix}, \quad
K_f = 10\,000
$$

**Frage:** Berechne die variablen Stückkosten, die variablen Kosten, den Erlös, den Deckungsbeitrag und den Gewinn.

**Lösung:**

Variable Stückkosten:

$$
\begin{align*}
\vec{k}_v &= \vec{k}_R \cdot RE + \vec{k}_Z \cdot ZE + \vec{k}_E \\
&= \begin{pmatrix} 2 & 8 & 3 \end{pmatrix} \cdot \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix} + \begin{pmatrix} 10 & 15 & 5 \end{pmatrix} \cdot \begin{pmatrix} 2 & 3 \\ 1 & 2 \\ 1 & 2 \end{pmatrix} + \begin{pmatrix} 20 & 25 \end{pmatrix} \\
&= \begin{pmatrix} 82 & 151 \end{pmatrix} + \begin{pmatrix} 40 & 70 \end{pmatrix} + \begin{pmatrix} 20 & 25 \end{pmatrix} = \begin{pmatrix} 142 & 246 \end{pmatrix}
\end{align*}
$$

Variable Kosten:

$$
K_v = \vec{k}_v \cdot \vec{m} = 142 \cdot 100 + 246 \cdot 200 = 63\,400
$$

Erlös:

$$
E = \vec{p} \cdot \vec{m} = 500 \cdot 100 + 800 \cdot 200 = 210\,000
$$

Stückdeckungsbeitrag:

$$
\vec{db} = \vec{p} - \vec{k}_v = \begin{pmatrix} 358 & 554 \end{pmatrix}
$$

Deckungsbeitrag:

$$
DB = \vec{db} \cdot \vec{m} = 358 \cdot 100 + 554 \cdot 200 = 146\,600
$$

Gewinn:

$$
G = DB - K_f = 146\,600 - 10\,000 = 136\,600
$$

**Frage:** Berechne die Kosten, die für die Rohstoffe, die Zwischenprodukte und die Endprodukte jeweils insgesamt anfallen.

**Lösung:** Die Kosten je Endprodukt stehen schon in den drei Summanden von $\vec{k}_v$. Jeder wird mit $\vec{m}$ multipliziert:

$$
\begin{align*}
\text{Rohstoffe:} \quad \vec{k}_R \cdot RE \cdot \vec{m} &= 82 \cdot 100 + 151 \cdot 200 = 38\,400 \\
\text{Zwischenprodukte:} \quad \vec{k}_Z \cdot ZE \cdot \vec{m} &= 40 \cdot 100 + 70 \cdot 200 = 18\,000 \\
\text{Endprodukte:} \quad \vec{k}_E \cdot \vec{m} &= 20 \cdot 100 + 25 \cdot 200 = 7\,000
\end{align*}
$$

Zusammen sind das die variablen Kosten von 63 400 GE.

**Frage:** Bei unverändertem Preis von E2 soll der Gewinn 150 000 GE betragen. Bestimme den dafür nötigen Preis von E1.

**Lösung:** Mit dem gesuchten Preis $p_1$ für E1 gilt

$$
\begin{align*}
G &= p_1 \cdot 100 + 800 \cdot 200 - K_v - K_f \\
150\,000 &= 100\,p_1 + 160\,000 - 63\,400 - 10\,000 \\
150\,000 &= 100\,p_1 + 86\,600 \\
p_1 &= 634
\end{align*}
$$

E1 muss für **634 GE** je ME verkauft werden.
