---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Inverse einer 2×2-Matrix"
check_id: lineare-algebra__matrizenrechnung__04
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/04-inverse-2x2.html
---

<div class="ab-szenario" markdown="1">
Die Gleichung $5 \cdot x = 10$ löst man, indem man beide Seiten mit dem **Kehrwert** $\frac{1}{5}$ multipliziert, denn $\frac{1}{5} \cdot 5 = 1$. Eine Division durch eine Matrix gibt es nicht. Die Rolle der Zahl $1$ übernimmt bei Matrizen die **Einheitsmatrix** $E$: Sie ist quadratisch, hat auf der Hauptdiagonale Einsen und sonst Nullen. Bei $2 \times 2$-Matrizen schreibt man auch $E_2$:

$$
E_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad A \cdot E_2 = E_2 \cdot A = A \quad \text{für jede } 2 \times 2\text{-Matrix } A.
$$

Multipliziert werden Matrizen nach der Regel „Zeile mal Spalte“: Der Eintrag in Zeile $i$ und Spalte $j$ von $A \cdot B$ ist die $i$-te Zeile von $A$ mal die $j$-te Spalte von $B$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Gegeben sind

$$
A = \begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}, \quad
B = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}, \quad
C = \begin{pmatrix} \frac{1}{2} & \frac{1}{5} \\[1mm] 1 & \frac{1}{3} \end{pmatrix}.
$$

$C$ enthält die Kehrwerte der Einträge von $A$.

a) Berechne $A \cdot B$.

<div class="ab-raum" style="--zeilen:2"></div>

b) Berechne den Eintrag in Zeile 1 und Spalte 1 von $A \cdot C$. <span class="ab-luecke"></span>

c) Welche Matrix spielt für $A$ dieselbe Rolle wie $\frac{1}{5}$ für $5$? <span class="ab-optionen"><span class="ab-kreuz">$B$</span><span class="ab-kreuz">$C$</span><span class="ab-kreuz">keine von beiden</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

$$
A \cdot B = \begin{pmatrix} 2 \cdot 3 + 5 \cdot (-1) & 2 \cdot (-5) + 5 \cdot 2 \\ 1 \cdot 3 + 3 \cdot (-1) & 1 \cdot (-5) + 3 \cdot 2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = E_2
$$

b) $2 \cdot \frac{1}{2} + 5 \cdot 1 = 6$, also schon nicht $1$.

c) $B$: Mit $A$ multipliziert ergibt $B$ die Einheitsmatrix, so wie $\frac{1}{5} \cdot 5 = 1$. Die Matrix $C$ der Kehrwerte leistet das nicht.
</div>
</section>

<div class="ab-info" markdown="1">
Ist $A$ eine quadratische Matrix und gilt für eine Matrix $A^{-1}$

$$
A \cdot A^{-1} = A^{-1} \cdot A = E,
$$

dann heißt $A^{-1}$ die **inverse Matrix** (kurz: **Inverse**) von $A$. Eine Matrix mit Inverse heißt **invertierbar**, sonst **singulär**; eine nicht quadratische Matrix hat keine Inverse. Ob eine Matrix $B$ die Inverse von $A$ ist, prüft man, indem man $A \cdot B$ berechnet und mit $E$ vergleicht; bei quadratischen Matrizen genügt dieses eine Produkt.

Berechnet wird die Inverse einer $2 \times 2$-Matrix mit dem **Gauß-Jordan-Algorithmus**: Man schreibt $A$ und $E_2$ nebeneinander und formt mit elementaren Zeilenumformungen (Zeilen vertauschen, eine Zeile mit einer Zahl ungleich null multiplizieren, ein Vielfaches einer Zeile zu einer anderen addieren) um, bis links $E_2$ steht. Rechts steht dann $A^{-1}$:

$$
(A \mid E_2) \;\sim\; \cdots \;\sim\; (E_2 \mid A^{-1})
$$

Jede Umformung gilt für die ganze Zeile, links und rechts vom Strich.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Spalte für Spalte umformen: Diagonaleintrag zu $1$ machen (mit seinem Kehrwert multiplizieren oder Zeilen tauschen), den anderen Eintrag der Spalte zu $0$ (Vielfaches der anderen Zeile abziehen). Die Umformung neben die Zeile schreiben, z. B. $\mathrm{II} - 2 \cdot \mathrm{I}$.
2. Entsteht links eine Nullzeile, ist $A$ singulär: Es gibt keine Inverse.
3. Zur Kontrolle $A \cdot A^{-1}$ berechnen: Es muss $E_2$ herauskommen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Gegeben ist

$$
A = \begin{pmatrix} 2 & 6 \\ 1 & 4 \end{pmatrix}.
$$

Berechne $A^{-1}$ mit dem Gauß-Jordan-Algorithmus. Vervollständige dazu die Rechnung.

**Schritt 1:** Diagonaleintrag oben links zu $1$ machen

$$
\left(\begin{array}{cc|cc}
2 & 6 & 1 & 0 \\
1 & 4 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\tfrac{1}{2} \cdot \mathrm{I} \\
\\
\end{matrix}
$$

**Schritt 2:** unter der Diagonale eine Null erzeugen

$$
\left(\begin{array}{cc|cc}
1 & 3 & 0{,}5 & 0 \\
1 & 4 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II} - \mathrm{I}
\end{matrix}
$$

**Schritt 3:** über der Diagonale eine Null erzeugen

$$
\left(\begin{array}{cc|cc}
1 & 3 & 0{,}5 & 0 \\[1mm]
\luecke[15mm] & \luecke[15mm] & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
\quad
\begin{matrix}
\luecke[25mm] \\[1mm]
\\
\end{matrix}
$$

**Ergebnis**

$$
\left(\begin{array}{cc|cc}
1 & 0 & \luecke[15mm] & \luecke[15mm] \\[1mm]
0 & 1 & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
$$

Rechts steht $A^{-1}$. Kontrolliere dein Ergebnis mit $A \cdot A^{-1}$.

<div class="ab-raum" style="--zeilen:2"></div>

b) Gegeben ist

$$
M = \begin{pmatrix} 2 & -1 \\ -4 & 2 \end{pmatrix}.
$$

Führe an $(M \mid E_2)$ die Umformung $\mathrm{II} + 2 \cdot \mathrm{I}$ aus. Was folgt für $M$?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
\left(\begin{array}{cc|cc}
1 & 3 & 0{,}5 & 0 \\
0 & 1 & -0{,}5 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} - 3 \cdot \mathrm{II} \\
\\
\end{matrix}
\qquad
\left(\begin{array}{cc|cc}
1 & 0 & 2 & -3 \\
0 & 1 & -0{,}5 & 1
\end{array}\right)
\qquad
A^{-1} = \begin{pmatrix} 2 & -3 \\ -0{,}5 & 1 \end{pmatrix}
$$

Kontrolle:

$$
A \cdot A^{-1} = \begin{pmatrix} 2 \cdot 2 + 6 \cdot (-0{,}5) & 2 \cdot (-3) + 6 \cdot 1 \\ 1 \cdot 2 + 4 \cdot (-0{,}5) & 1 \cdot (-3) + 4 \cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}
$$

b)

$$
\left(\begin{array}{cc|cc}
2 & -1 & 1 & 0 \\
-4 & 2 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II} + 2 \cdot \mathrm{I}
\end{matrix}
\qquad
\left(\begin{array}{cc|cc}
2 & -1 & 1 & 0 \\
0 & 0 & 2 & 1
\end{array}\right)
$$

Links entsteht eine Nullzeile. Die linke Seite lässt sich nicht mehr in $E_2$ überführen: $M$ ist singulär und hat keine Inverse.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="9" data-raum="9" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
$$
\left(\begin{array}{cc|cc}
2 & 2 & 1 & 0 \\
5 & 4 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\tfrac{1}{2} \cdot \mathrm{I} \\
\\
\end{matrix}
\qquad
\left(\begin{array}{cc|cc}
1 & 1 & 0{,}5 & 0 \\
5 & 4 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II} - 5 \cdot \mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{cc|cc}
1 & 1 & 0{,}5 & 0 \\
0 & -1 & -2{,}5 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
(-1) \cdot \mathrm{II}
\end{matrix}
\qquad
\left(\begin{array}{cc|cc}
1 & 1 & 0{,}5 & 0 \\
0 & 1 & 2{,}5 & -1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} - \mathrm{II} \\
\\
\end{matrix}
$$

$$
\left(\begin{array}{cc|cc}
1 & 0 & -2 & 1 \\
0 & 1 & 2{,}5 & -1
\end{array}\right)
\qquad
A^{-1} = \begin{pmatrix} -2 & 1 \\ 2{,}5 & -1 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
$$
A \cdot B = \begin{pmatrix} (-3) \cdot 1 + (-2) \cdot (-2) & (-3) \cdot 2t + (-2) \cdot (-3) \\ 2 \cdot 1 + 1 \cdot (-2) & 2 \cdot 2t + 1 \cdot (-3) \end{pmatrix} = \begin{pmatrix} 1 & 6 - 6t \\ 0 & 4t - 3 \end{pmatrix}
$$

Vergleich mit $E_2$: Die erste Spalte stimmt. Aus $6 - 6t = 0$ folgt $t = 1$, aus $4t - 3 = 1$ ebenfalls $t = 1$. Für $t = 1$ ist $B$ die Inverse von $A$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hättest du mit $t = 3$ schnell erkennen können, dass die Lösung nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gegeben ist die Matrix

$$
A = \begin{pmatrix} 2 & a \\ 3 & 6 \end{pmatrix}.
$$

a) Bestimme $a$ so, dass $A$ keine Inverse besitzt. Wende dazu den Gauß-Jordan-Algorithmus auf $(A \mid E_2)$ an und erzeuge unter der Diagonale eine Null.

<div class="ab-raum" style="--zeilen:4"></div>

b) Begründe für diesen Wert von $a$ ohne Rechnung, warum links eine Nullzeile entstehen muss.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Damit unter der Diagonale eine Null entsteht, rechnet man $\mathrm{II} - 1{,}5 \cdot \mathrm{I}$:

$$
\left(\begin{array}{cc|cc}
2 & a & 1 & 0 \\
3 & 6 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II} - 1{,}5 \cdot \mathrm{I}
\end{matrix}
\qquad
\left(\begin{array}{cc|cc}
2 & a & 1 & 0 \\
0 & 6 - 1{,}5a & -1{,}5 & 1
\end{array}\right)
$$

Links steht eine Nullzeile, wenn $6 - 1{,}5a = 0$ ist, also für $a = 4$. Für jeden anderen Wert lässt sich weiter zu $E_2$ umformen, $A$ ist dann invertierbar.

b) Für $a = 4$ ist die zweite Zeile $\begin{pmatrix} 3 & 6 \end{pmatrix}$ das $1{,}5$-Fache der ersten Zeile $\begin{pmatrix} 2 & 4 \end{pmatrix}$. Zieht man dieses Vielfache ab, bleibt links nur $\begin{pmatrix} 0 & 0 \end{pmatrix}$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,7,8,9" data-titel="Abschlusscheck"></div>
</section>
