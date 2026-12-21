---
layout: null
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/fehlerloesungen/05-inverse-3x3.html
fehlvorstellung: "Beim Teilen durch den Diagonaleintrag wird nur der Diagonaleintrag auf 1 gebracht; der Rest der Zeile, vor allem die rechte Seite, bleibt unverändert."
---
## Aufgabe

Bestimme die Inverse der Matrix

$$
A = \begin{pmatrix} 1 & -2 & -1 \\ 1 & 0 & 1 \\ -1 & -2 & -2 \end{pmatrix}.
$$

## Fehlerhafte Lösung

$$
\left(\begin{array}{ccc|ccc}
1 & -2 & -1 & 1 & 0 & 0 \\
1 & 0 & 1 & 0 & 1 & 0 \\
-1 & -2 & -2 & 0 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} - \mathrm{I} \\
\mathrm{III} + \mathrm{I}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & -2 & -1 & 1 & 0 & 0 \\
0 & 2 & 2 & -1 & 1 & 0 \\
0 & -4 & -3 & 1 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\phantom{0} \\
\mathrm{III} + 2 \cdot \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & -2 & -1 & 1 & 0 & 0 \\
0 & 2 & 2 & -1 & 1 & 0 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + \mathrm{III} \\
\mathrm{II} - 2 \cdot \mathrm{III} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & -2 & 0 & 0 & 2 & 1 \\
0 & 2 & 0 & 1 & -3 & -2 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + \mathrm{II} \\
\phantom{0} \\
\phantom{0}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 1 & -1 & -1 \\
0 & 2 & 0 & 1 & -3 & -2 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\tfrac{1}{2} \cdot \mathrm{II} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 1 & -1 & -1 \\
0 & 1 & 0 & 1 & -3 & -2 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
$$

Damit ist

$$
A^{-1} = \begin{pmatrix} 1 & -1 & -1 \\ 1 & -3 & -2 \\ -1 & 2 & 1 \end{pmatrix}.
$$

## Auflösung

**Fehler:** Im letzten Schritt $\tfrac{1}{2} \cdot \mathrm{II}$ wurde nur der Diagonaleintrag $2$ zu $1$ gemacht, die rechte Seite der Zeile blieb unverändert. Eine Zeilenumformung gilt aber für die ganze Zeile, links und rechts vom Strich. Alle Schritte davor sind richtig.

**Richtig:** Die ganze zweite Zeile wird halbiert:

$$
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 1 & -1 & -1 \\
0 & 2 & 0 & 1 & -3 & -2 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\tfrac{1}{2} \cdot \mathrm{II} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 1 & -1 & -1 \\
0 & 1 & 0 & 0{,}5 & -1{,}5 & -1 \\
0 & 0 & 1 & -1 & 2 & 1
\end{array}\right)
$$

$$
A^{-1} = \begin{pmatrix} 1 & -1 & -1 \\ 0{,}5 & -1{,}5 & -1 \\ -1 & 2 & 1 \end{pmatrix}
$$

**Kontrolle:** $A$ mal die erste Spalte des falschen Ergebnisses ergibt

$$
\begin{pmatrix} 1 \cdot 1 + (-2) \cdot 1 + (-1) \cdot (-1) \\ 1 \cdot 1 + 0 \cdot 1 + 1 \cdot (-1) \\ (-1) \cdot 1 + (-2) \cdot 1 + (-2) \cdot (-1) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ -1 \end{pmatrix}
$$

statt der ersten Spalte $\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \end{pmatrix}$ von $E_3$. Mit der richtigen ersten Spalte $\begin{pmatrix} 1 \\\\ 0{,}5 \\\\ -1 \end{pmatrix}$ kommt $\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \end{pmatrix}$ heraus.
