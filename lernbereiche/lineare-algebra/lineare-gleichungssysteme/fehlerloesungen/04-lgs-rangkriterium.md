---
layout: null
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/fehlerloesungen/04-lgs-rangkriterium.html
fehlvorstellung: "Beim Rang der Koeffizientenmatrix $A$ wird eine Widerspruchszeile mitgezählt, weil die Zahl hinter dem Strich ungleich 0 ist."
---
## Aufgabe

Bestimme mit dem Rangkriterium, wie viele Lösungen das folgende LGS hat.

$$
\begin{align*}
x_1 + 2x_2 - x_3 &= 2 \\
3x_1 + x_2 + 2x_3 &= 1 \\
4x_1 + 3x_2 + x_3 &= 7
\end{align*}
$$

## Fehlerhafte Lösung

$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 2\\
3 & 1 & 2 & 1\\
4 & 3 & 1 & 7
\end{array}\right)
\xrightarrow[\mathrm{III}-4\cdot \mathrm{I}]{\mathrm{II}-3\cdot \mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 2\\
0 & -5 & 5 & -5\\
0 & -5 & 5 & -1
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 2\\
0 & -5 & 5 & -5\\
0 & 0 & 0 & 4
\end{array}\right)
$$

Alle drei Zeilen enthalten eine Zahl ungleich 0, also ist $\operatorname{rg}(A)=3$ und $\operatorname{rg}(A\mid y)=3$. Das LGS hat drei Unbekannte, also ist $n=3$.

Wegen $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)=n=3$ hat das LGS genau eine Lösung.

## Auflösung

**Fehler:** Beim Rang von $A$ wurde die dritte Zeile mitgezählt. Die Koeffizientenmatrix $A$ endet aber vor dem Strich; ihre dritte Zeile $\begin{pmatrix}0 & 0 & 0\end{pmatrix}$ besteht nur aus Nullen. Die $4$ hinter dem Strich gehört zur Spalte $y$ und zählt nur für $\operatorname{rg}(A\mid y)$.

**Richtig:** $\operatorname{rg}(A)=2$, $\operatorname{rg}(A\mid y)=3$, $n=3$. Wegen $\operatorname{rg}(A)=2<3=\operatorname{rg}(A\mid y)$ hat das LGS **keine Lösung**.

**Kontrolle:** Die dritte Zeile der Zeilenstufenform bedeutet $0x_1+0x_2+0x_3=4$, also $0=4$. Das ist ein Widerspruch, keine Wahl von $x_1$, $x_2$, $x_3$ erfüllt diese Gleichung. Das LGS kann also gar keine Lösung haben.
