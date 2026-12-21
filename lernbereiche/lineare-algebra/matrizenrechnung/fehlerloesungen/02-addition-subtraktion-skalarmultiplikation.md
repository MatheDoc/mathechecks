---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/02-addition-subtraktion-skalarmultiplikation.html
fehlvorstellung: "Bei einem Ausdruck wie 3 · A − B wird der Faktor auch auf B angewendet, als stünde 3 · (A − B) da."
---
## Aufgabe

Gegeben sind

$$
A = \begin{pmatrix} 4 & -1 \\ 2 & 3 \end{pmatrix}, \quad B = \begin{pmatrix} 5 & -2 \\ -1 & 6 \end{pmatrix}.
$$

Berechne $3 \cdot A - B$.

## Fehlerhafte Lösung

$A$ und $B$ sind beide $2 \times 2$-Matrizen, der Ausdruck ist also definiert. Zuerst wird die Differenz gebildet:

$$
A - B = \begin{pmatrix} 4 - 5 & -1 - (-2) \\ 2 - (-1) & 3 - 6 \end{pmatrix} = \begin{pmatrix} -1 & 1 \\ 3 & -3 \end{pmatrix}
$$

Dann wird mit $3$ multipliziert:

$$
3 \cdot A - B = \begin{pmatrix} 3 \cdot (-1) & 3 \cdot 1 \\ 3 \cdot 3 & 3 \cdot (-3) \end{pmatrix} = \begin{pmatrix} -3 & 3 \\ 9 & -9 \end{pmatrix}
$$

## Auflösung

**Fehler:** Es wurde $3 \cdot (A - B)$ berechnet statt $3 \cdot A - B$. Ohne Klammer gilt wie bei Zahlen „Vervielfachen vor Subtrahieren“: Nur $A$ wird mit $3$ multipliziert, $B$ wird unverändert abgezogen. Bei $3 \cdot (A - B) = 3 \cdot A - 3 \cdot B$ wird dagegen auch $B$ verdreifacht. Dimensionsprüfung und eintragsweises Subtrahieren sind richtig.

**Richtig:**

$$
3 \cdot A = \begin{pmatrix} 12 & -3 \\ 6 & 9 \end{pmatrix}, \qquad
3 \cdot A - B = \begin{pmatrix} 12 - 5 & -3 - (-2) \\ 6 - (-1) & 9 - 6 \end{pmatrix} = \begin{pmatrix} 7 & -1 \\ 7 & 3 \end{pmatrix}
$$

**Kontrolle:** Bei $3 \cdot (A - B)$ ist jeder Eintrag das Dreifache einer ganzen Zahl, also durch $3$ teilbar. Bei $3 \cdot A - B$ wird von einem Vielfachen von $3$ ein beliebiger Eintrag von $B$ abgezogen; durch $3$ teilbar ist das Ergebnis nur, wenn der Eintrag von $B$ es ist. Hier sind die Einträge $5$, $-2$, $-1$ nicht durch $3$ teilbar, also können die zugehörigen Ergebnisse es auch nicht sein.
