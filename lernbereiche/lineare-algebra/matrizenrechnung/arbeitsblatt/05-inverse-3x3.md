---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Inverse einer 3×3-Matrix"
check_id: lineare-algebra__matrizenrechnung__05
gebiet: lineare-algebra
lernbereich: matrizenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/matrizenrechnung/arbeitsblatt/05-inverse-3x3.html
---

<div class="ab-szenario" markdown="1">
Die **Inverse** $A^{-1}$ einer quadratischen Matrix $A$ erfüllt $A \cdot A^{-1} = A^{-1} \cdot A = E$; die Einheitsmatrix $E$ hat auf der Hauptdiagonale Einsen und sonst Nullen. Bei $2 \times 2$-Matrizen berechnet man $A^{-1}$ mit dem **Gauß-Jordan-Algorithmus**: $A$ und $E_2$ nebeneinanderschreiben, kurz $(A \mid E_2)$, und mit elementaren Zeilenumformungen (Zeilen vertauschen, eine Zeile mit einer Zahl ungleich null multiplizieren, ein Vielfaches einer Zeile zu einer anderen addieren) umformen, bis links $E_2$ steht. Rechts steht dann $A^{-1}$. Neben jeder Zeile steht, wie die neue Zeile entsteht: $\mathrm{III} - 2 \cdot \mathrm{I}$ heißt „von Zeile $\mathrm{III}$ das Doppelte von Zeile $\mathrm{I}$ abziehen“. Bei $3 \times 3$-Matrizen tritt an die Stelle von $E_2$ die Einheitsmatrix

$$
E_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Zwei Zeilen einer erweiterten Matrix lauten

$$
\begin{matrix} \mathrm{I}: \\ \mathrm{III}: \end{matrix}
\quad
\left(\begin{array}{ccc|ccc}
1 & 2 & -1 & 1 & 0 & 0 \\
2 & 3 & 1 & 0 & 0 & 1
\end{array}\right)
$$

Berechne die neue Zeile $\mathrm{III}$ nach der Umformung $\mathrm{III} - 2 \cdot \mathrm{I}$.

$$
\mathrm{III} - 2 \cdot \mathrm{I}: \quad
\left(\begin{array}{ccc|ccc}
\luecke[15mm] & \luecke[15mm] & \luecke[15mm] & \luecke[15mm] & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
$$

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für eine $3 \times 3$-Matrix $A$ hat $(A \mid E_3)$ drei Zeilen und sechs Spalten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei der Umformung $\mathrm{III} - 2 \cdot \mathrm{I}$ ändert sich auch Zeile $\mathrm{I}$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$3 \cdot \mathrm{II} - 2 \cdot \mathrm{I}$ ist eine erlaubte Zeilenumformung.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jede $3 \times 3$-Matrix besitzt eine Inverse.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Inverse erhält man, indem man jeden Eintrag durch seinen Kehrwert ersetzt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Von jedem Eintrag der Zeile $\mathrm{III}$ wird das Doppelte des Eintrags darüber abgezogen, links und rechts vom Strich:

$$
\left(\begin{array}{ccc|ccc}
2 - 2 & 3 - 4 & 1 + 2 & 0 - 2 & 0 - 0 & 1 - 0
\end{array}\right)
=
\left(\begin{array}{ccc|ccc}
0 & -1 & 3 & -2 & 0 & 1
\end{array}\right)
$$

b)

1. Richtig: links die drei Spalten von $A$, rechts die drei von $E_3$.
2. Falsch: Es ändert sich nur Zeile $\mathrm{III}$; Zeile $\mathrm{I}$ wird nur zum Rechnen benutzt.
3. Richtig: Zeile $\mathrm{II}$ wird mit $3$ multipliziert (Zahl ungleich null), dann wird das Doppelte von Zeile $\mathrm{I}$ abgezogen.
4. Falsch: Schon bei $2 \times 2$-Matrizen gibt es singuläre Matrizen ohne Inverse, z. B. wenn eine Zeile ein Vielfaches der anderen ist.
5. Falsch: Schon bei $2 \times 2$-Matrizen ergibt die Matrix der Kehrwerte mit $A$ multipliziert nicht $E_2$.
</div>
</section>

<div class="ab-info" markdown="1">
Bei einer $3 \times 3$-Matrix bleibt das Verfahren dasselbe: $(A \mid E_3) \sim \cdots \sim (E_3 \mid A^{-1})$. Es sind nur mehr Schritte nötig. Die feste Reihenfolge im folgenden Überblick sorgt dafür, dass kein Schritt eine Null zerstört, die vorher erzeugt wurde, und dass bei einer ganzzahligen Matrix alle Zwischenschritte ganzzahlig bleiben. Werden in einem Schritt mehrere Zeilen umgeformt, rechnet jede Umformung mit den Zeilen **vor** diesem Schritt. Entsteht links eine **Nullzeile**, lässt sich die linke Seite nicht mehr in $E_3$ überführen: $A$ ist singulär und hat keine Inverse.

Die vollständige Probe $A \cdot A^{-1} = E_3$ kostet neun Zeile-mal-Spalte-Produkte. Schneller ist eine **Teilprobe**: $A$ mal eine Spalte von $A^{-1}$ muss die passende Spalte von $E_3$ ergeben.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. $(A \mid E_3)$ aufstellen.
2. Unterhalb der Diagonale Nullen erzeugen, Spalte für Spalte von links nach rechts. Steht auf der Diagonale eine Null, vorher mit einer Zeile darunter tauschen, z. B. $\mathrm{II} \leftrightarrow \mathrm{III}$. Damit alles ganzzahlig bleibt, darf die Zeile, in der die Null entstehen soll, vorher vervielfacht werden, z. B. $3 \cdot \mathrm{III} - 2 \cdot \mathrm{I}$.
3. Oberhalb der Diagonale Nullen erzeugen, jetzt von der letzten Spalte aus nach links.
4. Diagonaleinträge auf $1$ bringen: jede Zeile durch ihren Diagonaleintrag teilen.
5. $A^{-1}$ rechts ablesen, zur Kontrolle $A \cdot A^{-1} = E_3$ prüfen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist

$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}.
$$

a) Führe an $(A \mid E_3)$ nacheinander die Umformungen $\mathrm{III} - \mathrm{I}$, dann $\mathrm{II} - \mathrm{III}$, dann $\mathrm{I} - 2 \cdot \mathrm{II}$ aus und lies $A^{-1}$ ab. Die erste Umformung ist schon eingetragen.

$$
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
1 & 2 & 1 & 0 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\phantom{0} \\
\mathrm{III} - \mathrm{I}
\end{matrix}
$$

<div class="ab-raum" style="--zeilen:8"></div>

b) In welchen Spalten der linken Seite entstehen bei jedem Schritt neue Nullen?

$$
\mathrm{III} - \mathrm{I}: \ \text{Spalten } \luecke[20mm] \quad
\mathrm{II} - \mathrm{III}: \ \text{Spalten } \luecke[20mm] \quad
\mathrm{I} - 2 \cdot \mathrm{II}: \ \text{Spalten } \luecke[20mm]
$$

c) Begründe, warum hier am Ende kein Teilen nötig ist.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} - \mathrm{III} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} - 2 \cdot \mathrm{II} \\
\phantom{0} \\
\phantom{0}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & -1 & -2 & 2 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\qquad
A^{-1} = \begin{pmatrix} -1 & -2 & 2 \\ 1 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix}
$$

b) $\mathrm{III} - \mathrm{I}$: Spalten 1 und 2, denn $\begin{pmatrix} 1 & 2 & 1 \end{pmatrix} - \begin{pmatrix} 1 & 2 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$; damit stehen unterhalb der Diagonale nur noch Nullen. $\mathrm{II} - \mathrm{III}$: Spalte 3. $\mathrm{I} - 2 \cdot \mathrm{II}$: Spalte 2. Erst entstehen die Nullen unterhalb der Diagonale, dann die oberhalb, von der letzten Spalte aus nach links.

c) Nach dem Erzeugen der Nullen stehen auf der Diagonale bereits Einsen. Teilen durch $1$ ändert nichts.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="19" data-raum="12" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
$$
\left(\begin{array}{ccc|ccc}
1 & -1 & 2 & 1 & 0 & 0 \\
-2 & 3 & -4 & 0 & 1 & 0 \\
-2 & 3 & -5 & 0 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} + 2 \cdot \mathrm{I} \\
\mathrm{III} + 2 \cdot \mathrm{I}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & -1 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & 2 & 1 & 0 \\
0 & 1 & -1 & 2 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\phantom{0} \\
\mathrm{III} - \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|ccc}
1 & -1 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & 2 & 1 & 0 \\
0 & 0 & -1 & 0 & -1 & 1
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + 2 \cdot \mathrm{III} \\
\phantom{0} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & -1 & 0 & 1 & -2 & 2 \\
0 & 1 & 0 & 2 & 1 & 0 \\
0 & 0 & -1 & 0 & -1 & 1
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
1 & 0 & 0 & 3 & -1 & 2 \\
0 & 1 & 0 & 2 & 1 & 0 \\
0 & 0 & -1 & 0 & -1 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\phantom{0} \\
(-1) \cdot \mathrm{III}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 3 & -1 & 2 \\
0 & 1 & 0 & 2 & 1 & 0 \\
0 & 0 & 1 & 0 & 1 & -1
\end{array}\right)
$$

$$
A^{-1} = \begin{pmatrix} 3 & -1 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & -1 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="12" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
$$
\left(\begin{array}{ccc|ccc}
-2 & 1 & -5 & 1 & 0 & 0 \\
-2 & 1 & -4 & 0 & 1 & 0 \\
-1 & 0 & -2 & 0 & 0 & 1
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} - \mathrm{I} \\
2 \cdot \mathrm{III} - \mathrm{I}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
-2 & 1 & -5 & 1 & 0 & 0 \\
0 & 0 & 1 & -1 & 1 & 0 \\
0 & -1 & 1 & -1 & 0 & 2
\end{array}\right)
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} \leftrightarrow \mathrm{III} \\
\phantom{0}
\end{matrix}
$$

Auf der Diagonale steht in Zeile $\mathrm{II}$ eine Null, deshalb werden $\mathrm{II}$ und $\mathrm{III}$ getauscht. Unterhalb der Diagonale stehen danach nur Nullen.

$$
\left(\begin{array}{ccc|ccc}
-2 & 1 & -5 & 1 & 0 & 0 \\
0 & -1 & 1 & -1 & 0 & 2 \\
0 & 0 & 1 & -1 & 1 & 0
\end{array}\right)
\quad
\begin{matrix}
\mathrm{I} + 5 \cdot \mathrm{III} \\
\mathrm{II} - \mathrm{III} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
-2 & 1 & 0 & -4 & 5 & 0 \\
0 & -1 & 0 & 0 & -1 & 2 \\
0 & 0 & 1 & -1 & 1 & 0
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
-2 & 0 & 0 & -4 & 4 & 2 \\
0 & -1 & 0 & 0 & -1 & 2 \\
0 & 0 & 1 & -1 & 1 & 0
\end{array}\right)
\quad
\begin{matrix}
\left(-\tfrac{1}{2}\right) \cdot \mathrm{I} \\
(-1) \cdot \mathrm{II} \\
\phantom{0}
\end{matrix}
\qquad
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & 2 & -2 & -1 \\
0 & 1 & 0 & 0 & 1 & -2 \\
0 & 0 & 1 & -1 & 1 & 0
\end{array}\right)
$$

$$
A^{-1} = \begin{pmatrix} 2 & -2 & -1 \\ 0 & 1 & -2 \\ -1 & 1 & 0 \end{pmatrix}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,4" data-titel="Aufgabe 5" data-zusatz="Prüfe das Ergebnis der fehlerhaften Lösung mit einer Teilprobe: Berechne $A$ mal die erste Spalte des Ergebnisses und begründe damit, dass das Ergebnis falsch ist."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gegeben ist die Matrix

$$
A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & a \\ 1 & 3 & 2 \end{pmatrix}.
$$

a) Bestimme $a$ so, dass $A$ keine Inverse besitzt. Erzeuge dazu in $A$ mit Zeilenumformungen unterhalb der Diagonale Nullen; die rechte Seite $E_3$ wird dafür nicht gebraucht.

<div class="ab-raum" style="--zeilen:5"></div>

b) Gib für diesen Wert von $a$ an, wie sich die dritte Zeile von $A$ aus den ersten beiden Zeilen ergibt.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a)

$$
\begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & a \\ 1 & 3 & 2 \end{pmatrix}
\quad
\begin{matrix}
\phantom{0} \\
\mathrm{II} - 2 \cdot \mathrm{I} \\
\mathrm{III} - \mathrm{I}
\end{matrix}
\qquad
\begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & a - 2 \\ 0 & 1 & 1 \end{pmatrix}
\quad
\begin{matrix}
\phantom{0} \\
\phantom{0} \\
\mathrm{III} - \mathrm{II}
\end{matrix}
\qquad
\begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & a - 2 \\ 0 & 0 & 3 - a \end{pmatrix}
$$

Die dritte Zeile wird zur Nullzeile, wenn $3 - a = 0$ ist, also für $a = 3$. Dann hat $A$ keine Inverse. Für jeden anderen Wert lässt sich weiter zu $E_3$ umformen.

b) Für $a = 3$ ist die dritte Zeile die zweite minus die erste:

$$
\begin{pmatrix} 2 & 5 & 3 \end{pmatrix} - \begin{pmatrix} 1 & 2 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 3 & 2 \end{pmatrix}
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,5,7,8,9" data-titel="Abschlusscheck"></div>
</section>
