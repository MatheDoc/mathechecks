---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/06-matrizengleichungen.html
fehlvorstellung: "Mit der Inversen wird immer von links multipliziert, egal auf welcher Seite die Matrix neben X steht."
---
## Aufgabe

Löse die Matrizengleichung $B + X \cdot A = C$ nach $X$ auf und bestimme $X$ mit

$$
A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}, \quad
C = \begin{pmatrix} 5 & 3 \\ 1 & -2 \end{pmatrix}.
$$

## Fehlerhafte Lösung

$$
\begin{align*}
B + X \cdot A &= C &&\mid -B \\
X \cdot A &= C - B &&\mid A^{-1} \cdot \\
X &= A^{-1} \cdot (C - B)
\end{align*}
$$

Mit dem Rechner:

$$
C - B = \begin{pmatrix} 4 & 3 \\ -1 & -1 \end{pmatrix}, \quad
A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}, \quad
X = A^{-1} \cdot (C - B) = \begin{pmatrix} 5 & 4 \\ -6 & -5 \end{pmatrix}
$$

## Auflösung

**Fehler:** Im zweiten Schritt wird von links mit $A^{-1}$ multipliziert, obwohl $A$ rechts neben $X$ steht. Links entsteht dann $A^{-1} \cdot X \cdot A$, und das ist nicht $X$: $A^{-1}$ und $A$ stehen nicht nebeneinander, und die Faktoren dürfen nicht vertauscht werden. Der erste Schritt ist richtig.

**Richtig:** Von rechts mit $A^{-1}$ multiplizieren, weil $A$ rechts neben $X$ steht:

$$
\begin{align*}
X \cdot A &= C - B &&\mid \cdot\, A^{-1} \\
X &= (C - B) \cdot A^{-1} = \begin{pmatrix} 4 & 3 \\ -1 & -1 \end{pmatrix} \cdot \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix} = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}
\end{align*}
$$

**Probe:** Mit dem falschen Ergebnis ist

$$
\begin{aligned}
B + X \cdot A &= \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix} + \begin{pmatrix} 5 & 4 \\ -6 & -5 \end{pmatrix} \cdot \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix} + \begin{pmatrix} 14 & 9 \\ -17 & -11 \end{pmatrix} = \begin{pmatrix} 15 & 9 \\ -15 & -12 \end{pmatrix} \neq C.
\end{aligned}
$$

Mit dem richtigen Ergebnis ist $X \cdot A = \begin{pmatrix} 4 & 3 \\\\ -1 & -1 \end{pmatrix}$, also $B + X \cdot A = C$.
