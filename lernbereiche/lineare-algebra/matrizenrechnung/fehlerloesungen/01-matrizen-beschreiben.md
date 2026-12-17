---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/01-matrizen-beschreiben.html
fehlvorstellung: "Beim Einsetzen in die Bildungsvorschrift wird der erste Index als Spaltennummer und der zweite als Zeilennummer gelesen."
---
## Aufgabe

Die $3 \times 2$-Matrix $A = (a_{ij})$ ist gegeben durch die Bildungsvorschrift $a_{ij} = 2i + j$. Bestimme $A$.

## Fehlerhafte Lösung

$A$ hat 3 Zeilen und 2 Spalten. Für jeden Eintrag werden die Nummern in $a_{ij} = 2i + j$ eingesetzt:

$$
\begin{align*}
a_{11} &= 2 \cdot 1 + 1 = 3, & a_{12} &= 2 \cdot 2 + 1 = 5, \\
a_{21} &= 2 \cdot 1 + 2 = 4, & a_{22} &= 2 \cdot 2 + 2 = 6, \\
a_{31} &= 2 \cdot 1 + 3 = 5, & a_{32} &= 2 \cdot 2 + 3 = 7.
\end{align*}
$$

$$
A = \begin{pmatrix} 3 & 5 \\ 4 & 6 \\ 5 & 7 \end{pmatrix}
$$

## Auflösung

**Fehler:** Beim Einsetzen wurden die Indizes vertauscht: Für $i$ wurde die Spaltennummer eingesetzt, für $j$ die Zeilennummer, z. B. $a_{12} = 2 \cdot 2 + 1$ statt $a_{12} = 2 \cdot 1 + 2$. Der erste Index nennt aber immer die Zeile ($i$), der zweite die Spalte ($j$). Die Dimension ist richtig bestimmt, und die Einträge sind an die richtigen Plätze geschrieben.

**Richtig:**

$$
\begin{align*}
a_{11} &= 2 \cdot 1 + 1 = 3, & a_{12} &= 2 \cdot 1 + 2 = 4, \\
a_{21} &= 2 \cdot 2 + 1 = 5, & a_{22} &= 2 \cdot 2 + 2 = 6, \\
a_{31} &= 2 \cdot 3 + 1 = 7, & a_{32} &= 2 \cdot 3 + 2 = 8.
\end{align*}
$$

$$
A = \begin{pmatrix} 3 & 4 \\ 5 & 6 \\ 7 & 8 \end{pmatrix}
$$

**Kontrolle:** Geht man eine Zeile nach unten, wächst $i$ um $1$ und der Eintrag $2i + j$ damit um $2$. Geht man eine Spalte nach rechts, wächst $j$ um $1$ und der Eintrag ebenfalls um $1$. In der fehlerhaften Lösung ist es umgekehrt: nach unten $+1$, nach rechts $+2$.
