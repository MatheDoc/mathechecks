---
layout: arbeitsblatt
title: "Gauß-Algorithmus: LGS mit drei Unbekannten lösen"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Gauß-Algorithmus."
check_id: lineare-algebra__lineare-gleichungssysteme__02
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/einheiten/02-lgs-loesen-3x3.html
---

<div class="ab-szenario" markdown="1">
Ein **lineares Gleichungssystem** (kurz LGS) besteht aus mehreren linearen Gleichungen, die alle zugleich erfüllt sein sollen. Die Gleichungen werden mit römischen Ziffern I, II, III … bezeichnet. Ein LGS mit zwei Gleichungen und zwei Unbekannten kannst du schon lösen, zum Beispiel mit dem Additionsverfahren: Du addierst die Gleichungen so, dass eine Unbekannte wegfällt.

$$
\begin{align*}
\text{I:}\quad 2x + y &= 13 \\
\text{II:}\quad 3x - y &= 7
\end{align*}
\qquad\xrightarrow{\ \text{I}+\text{II}\ }\qquad 5x = 20
$$

Also ist $x=4$, und aus Gleichung I folgt $y=5$. Auf diesem Blatt lernst du, LGS mit drei Gleichungen und drei Unbekannten zu lösen. Dafür wird das Additionsverfahren zu einem festen Schema erweitert, dem Gauß-Algorithmus.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Beim Additionsverfahren formst du die Gleichungen um. Welche Umformungen darfst du auf ein LGS anwenden, ohne dass sich seine Lösung ändert? Kreuze alle passenden an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Zwei Gleichungen vertauschen.</span><span class="ab-kreuz">Eine Gleichung mit $3$ multiplizieren.</span><span class="ab-kreuz">Eine Gleichung mit $0$ multiplizieren.</span><span class="ab-kreuz">Zu Gleichung II das $(-2)$-Fache von Gleichung I addieren.</span><span class="ab-kreuz">Gleichung II durch das Produkt aus Gleichung I und Gleichung II ersetzen.</span></div>

Begründe bei einer Umformung, die du nicht angekreuzt hast, warum sie nicht erlaubt ist.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Erlaubt sind: Vertauschen, Multiplizieren mit $3$, Addieren des $(-2)$-Fachen von Gleichung I.

Nicht erlaubt: Multiplizieren mit $0$ macht aus der Gleichung $0=0$. Die Information geht verloren und lässt sich nicht zurückgewinnen, das LGS hat dann mehr Lösungen. Das Produkt zweier Gleichungen ist keine lineare Gleichung mehr (es entstehen Produkte von Unbekannten).
</div>
</section>

## Der Gauß-Algorithmus

<div class="ab-info" markdown="1">
Der Gauß-Algorithmus funktioniert für beliebig viele Gleichungen und Unbekannte. Man lässt die Unbekannten und Rechenzeichen weg und schreibt die Koeffizienten konsequent untereinander, die rechten Seiten hinter einen Strich. So entsteht die **erweiterte Koeffizientenmatrix**:

$$
\begin{align*}
x_1 + 2x_2 + 3x_3 &= 6 \\
2x_1 + 3x_2 + x_3 &= 6 \\
3x_1 + x_2 + 2x_3 &= 6
\end{align*}
\qquad\longrightarrow\qquad
\begin{pmatrix}
1 & 2 & 3 & | & 6\\
2 & 3 & 1 & | & 6\\
3 & 1 & 2 & | & 6
\end{pmatrix}
$$

Diese Matrix wird mit **elementaren Zeilenumformungen** in die **obere Dreiecksform** gebracht, in der alle Elemente unterhalb der Diagonalen null sind:

- Vertauschen zweier Zeilen
- Multiplizieren einer Zeile mit einem von null verschiedenen Faktor
- Addieren oder Subtrahieren eines Vielfachen einer Zeile zu einer anderen Zeile

Sie ändern die Lösungsmenge nicht, denn jede lässt sich durch eine entsprechende Umformung rückgängig machen. In der Dreiecksform enthält die letzte Zeile nur noch eine Unbekannte. Beim **Rückwärtseinsetzen** werden die Zeilen von unten nach oben gelöst. Setzt man die Umformungen nach oben fort, bis auf der Diagonalen Einsen und sonst nur Nullen stehen (**Diagonalform**), steht die Lösung direkt rechts vom Strich.
</div>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

Im Musterbeispiel wird im zweiten Schritt $III-10\cdot II$ gerechnet. Erkläre, wie man auf den Faktor $10$ kommt und was mit diesem Schritt erreicht wird.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
In Zeile III steht in der zweiten Spalte $-20$, in Zeile II $-2$. Wegen $-20-10\cdot(-2)=0$ wird der Eintrag mit dem Faktor $10$ zu null. Damit ist die obere Dreiecksform erreicht: Die letzte Zeile enthält nur noch $x_3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse das LGS aus dem Infotext. Führe die rechts notierten Zeilenumformungen aus und ergänze die fehlenden Einträge.

$$
\begin{pmatrix}
1 & 2 & 3 & | & 6\\
2 & 3 & 1 & | & 6\\
3 & 1 & 2 & | & 6
\end{pmatrix}
\quad
\begin{matrix}
\\
II-2\cdot I\\
III-3\cdot I
\end{matrix}
$$

$$
\begin{pmatrix}
1 & 2 & 3 & | & 6\\
0 & -1 & -5 & | & -6\\
0 & \luecke[15mm] & \luecke[15mm] & | & \luecke[15mm]
\end{pmatrix}
\quad
\begin{matrix}
\\
\\
III-5\cdot II
\end{matrix}
$$

$$
\begin{pmatrix}
1 & 2 & 3 & | & 6\\
0 & -1 & -5 & | & -6\\
0 & 0 & \luecke[15mm] & | & \luecke[15mm]
\end{pmatrix}
$$

Bestimme die Lösung durch Rückwärtseinsetzen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Zweite Matrix, Zeile III: $(0\;\; -5\;\; -7\mid -12)$. Dritte Matrix, Zeile III: $(0\;\; 0\;\; 18\mid 18)$.

$18x_3=18$, also $x_3=1$. Aus $-x_2-5\cdot 1=-6$ folgt $x_2=1$, aus $x_1+2\cdot 1+3\cdot 1=6$ folgt $x_1=1$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

Ein Taschenrechner gibt zum LGS des Musterbeispiels die folgende Matrix in Diagonalform aus. Gib die Lösung an und mache die Probe mit der dritten Gleichung des Musterbeispiels.

$$
\begin{pmatrix}
1 & 0 & 0 & | & 2\\
0 & 1 & 0 & | & 5\\
0 & 0 & 1 & | & -4
\end{pmatrix}
$$

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
$x_1=2$, $x_2=5$, $x_3=-4$. Probe: $16\cdot 2-4\cdot 5+(-4)=32-20-4=8$ ✓
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgabe mit dem Gauß-Algorithmus und vollständigem Rechenweg.

<div data-ab-training="auto" data-raum="12" data-titel="Aufgabe 5"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="10" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Nachrechnen der Umformungen erkennen können, dass die Lösung falsch ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7 <span class="ab-sozialform">Zusatz</span></h3>

Gegeben ist das LGS

$$
\begin{align*}
x_2 + 2x_3 &= 7 \\
x_1 + 2x_2 + x_3 &= 8 \\
2x_1 + 3x_2 + x_3 &= 13
\end{align*}
$$

Warum lässt sich die erste Spalte hier nicht wie gewohnt räumen? Welche Umformung hilft? Löse das LGS.

<div class="ab-raum" style="--zeilen:12"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Links oben steht eine $0$. Mit keinem Vielfachen der ersten Zeile lassen sich die Einträge darunter zu null machen. Abhilfe: Zeilen I und II vertauschen.

$$
\begin{pmatrix}
1 & 2 & 1 & | & 8\\
0 & 1 & 2 & | & 7\\
2 & 3 & 1 & | & 13
\end{pmatrix}
\xrightarrow{III-2\cdot I}
\begin{pmatrix}
1 & 2 & 1 & | & 8\\
0 & 1 & 2 & | & 7\\
0 & -1 & -1 & | & -3
\end{pmatrix}
\xrightarrow{III+II}
\begin{pmatrix}
1 & 2 & 1 & | & 8\\
0 & 1 & 2 & | & 7\\
0 & 0 & 1 & | & 4
\end{pmatrix}
$$

$x_3=4$, $x_2=7-2\cdot 4=-1$, $x_1=8-2\cdot(-1)-4=6$.
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

<div data-ab-merkkasten></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
