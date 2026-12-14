---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/03-matrizenmultiplikation.html
fehlvorstellung: "Die Potenz einer Matrix wird berechnet, indem man jeden Eintrag einzeln potenziert."
---
## Aufgabe

Gegeben sind

$$
A = \begin{pmatrix} 1 & 2 \\ -3 & 1 \end{pmatrix} \quad \text{und} \quad \vec{v} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}.
$$

Berechne $A^2$ und $A^2 \cdot \vec{v}$.

## Fehlerhafte Lösung

$A$ ist quadratisch, also ist $A^2$ definiert:

$$
A^2 = \begin{pmatrix} 1^2 & 2^2 \\ (-3)^2 & 1^2 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 9 & 1 \end{pmatrix}
$$

$(2 \times \underline{2}) \cdot (\underline{2} \times 1)$: Das Produkt ist definiert und hat die Dimension $2 \times 1$.

$$
A^2 \cdot \vec{v} = \begin{pmatrix} 1 \cdot 2 + 4 \cdot 1 \\ 9 \cdot 2 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} 6 \\ 19 \end{pmatrix}
$$

## Auflösung

**Fehler:** $A^2$ wurde berechnet, indem jeder Eintrag quadriert wurde. $A^2$ bedeutet aber $A \cdot A$, und dabei wird Zeile mal Spalte gerechnet. Das Quadrieren der Einträge überträgt die Rechenregel für Zahlen auf Matrizen. Die Multiplikation $A^2 \cdot \vec{v}$ selbst ist richtig ausgeführt, nur mit dem falschen $A^2$.

**Richtig:**

$$
A^2 = \begin{pmatrix} 1 & 2 \\ -3 & 1 \end{pmatrix} \cdot \begin{pmatrix} 1 & 2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} 1 \cdot 1 + 2 \cdot (-3) & 1 \cdot 2 + 2 \cdot 1 \\ (-3) \cdot 1 + 1 \cdot (-3) & (-3) \cdot 2 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} -5 & 4 \\ -6 & -5 \end{pmatrix}
$$

$$
A^2 \cdot \vec{v} = \begin{pmatrix} (-5) \cdot 2 + 4 \cdot 1 \\ (-6) \cdot 2 + (-5) \cdot 1 \end{pmatrix} = \begin{pmatrix} -6 \\ -17 \end{pmatrix}
$$

**Kontrolle:** Weil $A^2 \cdot \vec{v} = A \cdot (A \cdot \vec{v})$ gilt, lässt sich das Ergebnis auf einem zweiten Weg prüfen:

$$
A \cdot \vec{v} = \begin{pmatrix} 1 \cdot 2 + 2 \cdot 1 \\ (-3) \cdot 2 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} 4 \\ -5 \end{pmatrix}, \qquad
A \cdot \begin{pmatrix} 4 \\ -5 \end{pmatrix} = \begin{pmatrix} 1 \cdot 4 + 2 \cdot (-5) \\ (-3) \cdot 4 + 1 \cdot (-5) \end{pmatrix} = \begin{pmatrix} -6 \\ -17 \end{pmatrix}
$$

Das stimmt mit der richtigen Lösung überein, nicht mit der fehlerhaften.
