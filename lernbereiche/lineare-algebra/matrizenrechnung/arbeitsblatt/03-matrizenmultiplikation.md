---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Matrizen multiplizieren"
check_id: lineare-algebra__matrizenrechnung__03
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/03-matrizenmultiplikation.html
---

<div class="ab-szenario" markdown="1">
Eine Matrix mit $m$ Zeilen und $n$ Spalten heißt $m \times n$-Matrix, die Zeilenzahl steht immer zuerst. Den Eintrag in Zeile $i$ und Spalte $j$ bezeichnet man mit $a_{ij}$. Auch Vektoren sind Matrizen: Ein **Spaltenvektor** hat nur eine Spalte, ein **Zeilenvektor** nur eine Zeile. Zum Beispiel:

$$
A = \begin{pmatrix} 3 & 0 & -2 \\ 1 & 4 & 5 \end{pmatrix}, \qquad
\vec{v} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}, \qquad
\vec{w} = \begin{pmatrix} 4 & 0 & -2 \end{pmatrix}
$$

Matrizen gleicher Dimension addiert man Eintrag für Eintrag. Beim Multiplizieren zweier Matrizen oder einer Matrix mit einem Vektor geht es um die Dimensionen der beiden Faktoren, ihre Reihenfolge und die Zeilen und Spalten, aus denen jeder Eintrag des Ergebnisses entsteht.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Aussagen beziehen sich auf $A$, $\vec{v}$ und $\vec{w}$ aus dem Kasten. Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$A$ ist eine $2 \times 3$-Matrix.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$a_{21} = 0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\vec{v}$ ist eine $3 \times 1$-Matrix.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\vec{v}$ und $\vec{w}$ haben dieselbe Dimension, weil beide drei Einträge haben.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zu $A$ lässt sich jede Matrix mit sechs Einträgen addieren, z. B. auch eine $3 \times 2$-Matrix.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: 2 Zeilen, 3 Spalten.
2. Falsch: $a_{21}$ steht in Zeile 2 und Spalte 1, also $a_{21} = 1$. Die $0$ ist $a_{12}$.
3. Richtig: 3 Zeilen, 1 Spalte.
4. Falsch: $\vec{v}$ ist eine $3 \times 1$-Matrix, $\vec{w}$ eine $1 \times 3$-Matrix.
5. Falsch: Addieren lassen sich nur Matrizen gleicher Dimension, zu $A$ also nur $2 \times 3$-Matrizen.
</div>
</section>

<div class="ab-info" markdown="1">
Der Grundbaustein der Matrizenmultiplikation ist **Zeile mal Spalte**: Ein Zeilenvektor wird mit einem gleich langen Spaltenvektor multipliziert, indem man die Einträge paarweise multipliziert und die Produkte addiert. Das Ergebnis ist eine Zahl:

$$
\begin{pmatrix} 2 & 1 & 3 \end{pmatrix} \cdot \begin{pmatrix} 4 \\ 5 \\ 1 \end{pmatrix} = 2 \cdot 4 + 1 \cdot 5 + 3 \cdot 1 = 16
$$

Beim Produkt $C = A \cdot B$ zweier Matrizen wird jede Zeile von $A$ mit jeder Spalte von $B$ multipliziert: Der Eintrag $c_{ij}$ ist die $i$-te Zeile von $A$ mal die $j$-te Spalte von $B$. Bei einer Matrix mal einem Spaltenvektor liefert so jede Zeile der Matrix einen Eintrag des Ergebnisvektors. Das funktioniert nur, wenn die Zeilen von $A$ genauso lang sind wie die Spalten von $B$. Anders als bei Zahlen kommt es auf die Reihenfolge an: Im Allgemeinen ist $A \cdot B \neq B \cdot A$, und manchmal ist nur eines der beiden Produkte definiert.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Dimensionen in der gegebenen Reihenfolge nebeneinanderschreiben, z. B. $(2 \times \underline{3}) \cdot (\underline{3} \times 1)$. Ein Spaltenvektor mit $n$ Einträgen ist eine $n \times 1$-Matrix, ein Zeilenvektor eine $1 \times n$-Matrix.
2. Innere Zahlen gleich: Das Produkt ist definiert, die äußeren Zahlen geben seine Dimension. Innere Zahlen verschieden: Das Produkt ist nicht definiert.
3. Jeden Eintrag als „Zeile mal Spalte“ ausschreiben, einzeln ($c_{11}$, $c_{12}$, …) oder direkt in der Matrix, negative Einträge in Klammern; erst dann zusammenfassen.
4. Potenzen nur bei quadratischen Matrizen: $A^2 = A \cdot A$, $A^3 = A \cdot A \cdot A$; nicht die Einträge einzeln quadrieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Matrizen $A$ und $B$ haben die angegebenen Dimensionen. Trage die Dimension von $A \cdot B$ und von $B \cdot A$ ein oder schreibe „n. d.“, wenn das Produkt nicht definiert ist. Die erste Zeile ist ausgefüllt.

| $A$ | $B$ | $A \cdot B$ | $B \cdot A$ |
|---|---|---|---|
| $2 \times 3$ | $3 \times 4$ | $2 \times 4$ | n. d. |
| $3 \times 2$ | $2 \times 2$ | | |
| $2 \times 2$ | $2 \times 2$ | | |
| $1 \times 3$ | $3 \times 1$ | | |
| $2 \times 3$ | $2 \times 3$ | | |
| $3 \times 1$ | $3 \times 3$ | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| $A$ | $B$ | $A \cdot B$ | $B \cdot A$ |
|---|---|---|---|
| $3 \times 2$ | $2 \times 2$ | $3 \times 2$ | n. d. |
| $2 \times 2$ | $2 \times 2$ | $2 \times 2$ | $2 \times 2$ |
| $1 \times 3$ | $3 \times 1$ | $1 \times 1$ (eine Zahl) | $3 \times 3$ |
| $2 \times 3$ | $2 \times 3$ | n. d. | n. d. |
| $3 \times 1$ | $3 \times 3$ | n. d. | $3 \times 1$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben sind

$$
A = \begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & 0 & 2 \\ 4 & -1 & 1 \end{pmatrix}, \quad
\vec{v} = \begin{pmatrix} 3 \\ -1 \end{pmatrix}.
$$

a) Berechne $A \cdot B$. Vervollständige dazu die Rechnung.

$(2 \times \luecke[15mm]) \cdot (\luecke[15mm] \times 3)$: Das Produkt ist definiert und hat die Dimension $\luecke[20mm]$.

$$
\begin{align*}
c_{11} &= 2 \cdot 1 + 1 \cdot 4 = 6 \\[1mm]
c_{12} &= 2 \cdot 0 + 1 \cdot (-1) = \luecke[15mm] \\[1mm]
c_{13} &= 2 \cdot \luecke[15mm] + 1 \cdot \luecke[15mm] = \luecke[15mm] \\[1mm]
c_{21} &= \luecke[15mm] \cdot 1 + \luecke[15mm] \cdot 4 = \luecke[15mm] \\[1mm]
c_{22} &= \luecke[50mm] = \luecke[15mm] \\[1mm]
c_{23} &= \luecke[50mm] = \luecke[15mm]
\end{align*}
$$

$$
A \cdot B = \begin{pmatrix} 6 & \luecke[15mm] & \luecke[15mm] \\ \luecke[15mm] & \luecke[15mm] & \luecke[15mm] \end{pmatrix}
$$

b) Berechne $A^2$. Vervollständige dazu die Rechnung.

$$
\begin{aligned}
A^2 &= \begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix} \cdot \begin{pmatrix} 2 & 1 \\ -1 & 3 \end{pmatrix}\\[2mm]
&= \begin{pmatrix} 2 \cdot 2 + 1 \cdot (-1) & \luecke[40mm] \\[1mm] \luecke[40mm] & \luecke[40mm] \end{pmatrix}
= \begin{pmatrix} 3 & \luecke[15mm] \\ \luecke[15mm] & \luecke[15mm] \end{pmatrix}
\end{aligned}
$$

c) Berechne $A \cdot \vec{v}$ ohne Vorgaben.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $(2 \times 2) \cdot (2 \times 3)$: definiert, Dimension $2 \times 3$.

$$
\begin{align*}
c_{12} &= 2 \cdot 0 + 1 \cdot (-1) = -1 \\
c_{13} &= 2 \cdot 2 + 1 \cdot 1 = 5 \\
c_{21} &= (-1) \cdot 1 + 3 \cdot 4 = 11 \\
c_{22} &= (-1) \cdot 0 + 3 \cdot (-1) = -3 \\
c_{23} &= (-1) \cdot 2 + 3 \cdot 1 = 1
\end{align*}
\qquad
A \cdot B = \begin{pmatrix} 6 & -1 & 5 \\ 11 & -3 & 1 \end{pmatrix}
$$

b)

$$
A^2 = \begin{pmatrix} 2 \cdot 2 + 1 \cdot (-1) & 2 \cdot 1 + 1 \cdot 3 \\ (-1) \cdot 2 + 3 \cdot (-1) & (-1) \cdot 1 + 3 \cdot 3 \end{pmatrix} = \begin{pmatrix} 3 & 5 \\ -5 & 8 \end{pmatrix}
$$

c) $(2 \times 2) \cdot (2 \times 1)$: definiert, Dimension $2 \times 1$.

$$
A \cdot \vec{v} = \begin{pmatrix} 2 \cdot 3 + 1 \cdot (-1) \\ (-1) \cdot 3 + 3 \cdot (-1) \end{pmatrix} = \begin{pmatrix} 5 \\ -6 \end{pmatrix}
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="11" data-raum="0,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
a) Nur $A \cdot B$ ist definiert: $(2 \times \underline{3}) \cdot (\underline{3} \times 1)$, die inneren Zahlen sind gleich, das Produkt hat die Dimension $2 \times 1$. Bei $B \cdot A$ sind sie verschieden: $(3 \times \underline{1}) \cdot (\underline{2} \times 3)$.

b)

$$
A \cdot B = \begin{pmatrix} (-3) \cdot 5 + (-2) \cdot (-2) + (-1) \cdot 3 \\ 0 \cdot 5 + 0 \cdot (-2) + (-5) \cdot 3 \end{pmatrix} = \begin{pmatrix} -14 \\ -15 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="0,6" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) Nur $B \cdot A$ ist definiert: $(2 \times \underline{2}) \cdot (\underline{2} \times 3)$, das Produkt hat die Dimension $2 \times 3$. Bei $A \cdot B$ sind die inneren Zahlen verschieden: $(2 \times \underline{3}) \cdot (\underline{2} \times 2)$.

b)

$$
\begin{align*}
c_{11} &= (-4) \cdot 3 + (-4) \cdot (-3) = 0 & c_{21} &= 0 \cdot 3 + (-3) \cdot (-3) = 9 \\
c_{12} &= (-4) \cdot (-2) + (-4) \cdot (-2) = 16 & c_{22} &= 0 \cdot (-2) + (-3) \cdot (-2) = 6 \\
c_{13} &= (-4) \cdot (-4) + (-4) \cdot 5 = -4 & c_{23} &= 0 \cdot (-4) + (-3) \cdot 5 = -15
\end{align*}
$$

$$
B \cdot A = \begin{pmatrix} 0 & 16 & -4 \\ 9 & 6 & -15 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,4,5" data-titel="Aufgabe 6" data-zusatz="Es gilt $A^2 \cdot \vec{v} = A \cdot (A \cdot \vec{v})$. Berechne $A \cdot (A \cdot \vec{v})$ und vergleiche mit der fehlerhaften Lösung."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben ist die Matrix

$$
A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.
$$

a) Berechne $A^2$ und $A^3$.

<div class="ab-raum" style="--zeilen:4"></div>

b) Vermute, wie $A^{10}$ aussieht. Begründe deine Vermutung, indem du das folgende Produkt berechnest ($k$ ist eine beliebige Zahl):

$$
\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix} \cdot A
$$

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a)

$$
A^2 = \begin{pmatrix} 1 \cdot 1 + 2 \cdot 0 & 1 \cdot 2 + 2 \cdot 1 \\ 0 \cdot 1 + 1 \cdot 0 & 0 \cdot 2 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}, \qquad
A^3 = A^2 \cdot A = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}
$$

b) Vermutung: Der Eintrag oben rechts wächst mit jedem Faktor $A$ um $2$, denn

$$
\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix} \cdot \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 \cdot 1 + k \cdot 0 & 1 \cdot 2 + k \cdot 1 \\ 0 \cdot 1 + 1 \cdot 0 & 0 \cdot 2 + 1 \cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & k + 2 \\ 0 & 1 \end{pmatrix}
$$

Von $A$ mit $k = 2$ aus kommen bis $A^{10}$ neun Faktoren $A$ hinzu, also $k = 2 + 9 \cdot 2 = 20$:

$$
A^{10} = \begin{pmatrix} 1 & 20 \\ 0 & 1 \end{pmatrix}
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,4,6,8" data-titel="Abschlusscheck"></div>
</section>
