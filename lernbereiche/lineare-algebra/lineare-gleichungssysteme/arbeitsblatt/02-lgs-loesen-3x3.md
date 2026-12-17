---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Ein LGS mit drei Unbekannten lösen"
check_id: lineare-algebra__lineare-gleichungssysteme__02
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/arbeitsblatt/02-lgs-loesen-3x3.html
---

<div class="ab-szenario" markdown="1">
Ein lineares Gleichungssystem (kurz LGS) mit zwei Unbekannten löst du zum Beispiel mit dem Additionsverfahren:

$$
\begin{align*}
I:\quad 2x + y &= 13 \\
II:\quad 3x - y &= 7
\end{align*}
\qquad\xrightarrow{\ I+II\ }\qquad 5x = 20
$$

Beim Addieren fällt $y$ heraus. Aus $5x=20$ folgt $x=4$, Einsetzen in $I$ liefert $y=5$. Ein LGS mit drei Unbekannten $x_1$, $x_2$, $x_3$ hat drei Gleichungen $I$, $II$, $III$. Hier entfernt ein Additionsschritt eine Unbekannte nur aus einer Gleichung; erst mehrere Schritte nacheinander führen auf eine Gleichung mit nur einer Unbekannten.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Welche Umformungen verändern die Lösungsmenge eines LGS nicht? Kreuze alle passenden an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">zwei Gleichungen vertauschen</span><span class="ab-kreuz">eine Gleichung mit $3$ multiplizieren</span><span class="ab-kreuz">eine Gleichung mit $0$ multiplizieren</span><span class="ab-kreuz">das Doppelte einer Gleichung von einer anderen subtrahieren</span><span class="ab-kreuz">auf der linken Seite einer Gleichung $2$ addieren</span><span class="ab-kreuz">eine Gleichung streichen</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Die Lösungsmenge bleibt gleich beim Vertauschen zweier Gleichungen, beim Multiplizieren einer Gleichung mit $3$ und beim Subtrahieren des Doppelten einer Gleichung von einer anderen. Diese Umformungen lassen sich rückgängig machen.

Nicht erlaubt: Mit $0$ multipliziert wird aus der Gleichung $0=0$, ihre Information geht verloren. Wer nur auf einer Seite $2$ addiert, erhält eine andere Gleichung. Wer eine Gleichung streicht, verliert eine Bedingung; die Lösungsmenge kann größer werden.
</div>
</section>

<div class="ab-info" markdown="1">
Der **Gauß-Algorithmus** setzt das Additionsverfahren systematisch fort. Man notiert nur die Koeffizienten, sauber untereinander, und rechts vom Strich die rechten Seiten. Fehlt eine Unbekannte, steht an ihrer Stelle eine $0$. So entsteht die **erweiterte Koeffizientenmatrix**, jede ihrer Zeilen steht für eine Gleichung:

$$
\begin{alignat*}{4}
x_1 &{}-{}& 2x_2 &{}+{}& x_3 &{}={}& 4 \\
3x_1 &{}+{}& x_2 & & &{}={}& 7 \\
2x_1 & & &{}+{}& 5x_3 &{}={}& 1
\end{alignat*}
\qquad\longrightarrow\qquad
\left(\begin{array}{ccc|c}
1 & -2 & 1 & 4\\
3 & 1 & 0 & 7\\
2 & 0 & 5 & 1
\end{array}\right)
$$

Umformungen, die die Lösung eines LGS nicht ändern, heißen **elementare Zeilenumformungen** (Zeilen vertauschen, vervielfachen, Vielfache addieren). Mit ihnen bringt man die Matrix in **obere Dreiecksform**: Unterhalb der Diagonalen stehen nur Nullen. Dann enthält die letzte Zeile nur noch $x_3$, und die Zeilen lassen sich von unten nach oben lösen (**Rückwärtseinsetzen**).
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Das LGS als erweiterte Koeffizientenmatrix schreiben.
2. Erste Spalte: unter Zeile $I$ Nullen erzeugen, mit Vielfachen von Zeile $I$. Steht vor $x_1$ in Zeile $I$ keine $1$, darfst du die Zeile, die du umformst, vorher mit einer Zahl multiplizieren, damit keine Brüche entstehen (z. B. $2\cdot III+I$).
3. Zweite Spalte: unter Zeile $II$ eine Null erzeugen, mit einem Vielfachen von Zeile $II$.
4. Jede Umformung notieren, z. B. $II-4\cdot I$; sie wirkt auf die ganze Zeile, auch rechts vom Strich.
5. Rückwärtseinsetzen: $x_3$ aus Zeile $III$, dann $x_2$ aus Zeile $II$, dann $x_1$ aus Zeile $I$.
6. Probe in allen drei Ausgangsgleichungen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Löse das LGS mit dem Gauß-Algorithmus. Ergänze dazu die fehlenden Einträge und Umformungen.

$$
\begin{align*}
x_1 + x_2 + 2x_3 &= 7 \\
2x_1 + 3x_2 + x_3 &= 4 \\
3x_1 + x_2 + 4x_3 &= 17
\end{align*}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 7\\
2 & 3 & 1 & 4\\
3 & 1 & 4 & 17
\end{array}\right)
\quad
\begin{matrix}
\\
II-2\cdot I\\
III-3\cdot I
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 7\\
0 & 1 & -3 & -10\\
0 & \luecke[15mm] & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
III+\luecke[15mm]\cdot II
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 7\\
0 & 1 & -3 & -10\\
0 & 0 & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\phantom{III+2\cdot II}
\end{matrix}
$$

Rückwärtseinsetzen:

$$
\begin{alignat*}{2}
III:\quad & \luecke[15mm]\cdot x_3=\luecke[15mm] &&\Rightarrow\ x_3=\luecke[15mm]\\[1mm]
II:\quad  & x_2-3\cdot\luecke[15mm]=-10 &&\Rightarrow\ x_2=\luecke[15mm]\\[1mm]
I:\quad   & x_1+(\luecke[15mm])+2\cdot\luecke[15mm]=7 &&\Rightarrow\ x_1=\luecke[15mm]
\end{alignat*}
$$

Mache die Probe in allen drei Ausgangsgleichungen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 7\\
0 & 1 & -3 & -10\\
0 & -2 & -2 & -4
\end{array}\right)
\xrightarrow{III+2\cdot II}
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 7\\
0 & 1 & -3 & -10\\
0 & 0 & -8 & -24
\end{array}\right)
$$

$-8x_3=-24$, also $x_3=3$. Aus $x_2-3\cdot 3=-10$ folgt $x_2=-1$, aus $x_1+(-1)+2\cdot 3=7$ folgt $x_1=2$.

Probe: $2-1+6=7$, $\ 4-3+3=4$, $\ 6-1+12=17$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="6" data-raum="12" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 2 & -2 & 7\\
-1 & -3 & 3 & -6\\
-2 & -7 & 6 & -19
\end{array}\right)
\xrightarrow[III+2\cdot I]{II+I}
\left(\begin{array}{ccc|c}
1 & 2 & -2 & 7\\
0 & -1 & 1 & 1\\
0 & -3 & 2 & -5
\end{array}\right)
\xrightarrow{III-3\cdot II}
\left(\begin{array}{ccc|c}
1 & 2 & -2 & 7\\
0 & -1 & 1 & 1\\
0 & 0 & -1 & -8
\end{array}\right)
$$

$-x_3=-8$, also $x_3=8$. Aus $-x_2+8=1$ folgt $x_2=7$, aus $x_1+2\cdot 7-2\cdot 8=7$ folgt $x_1=9$.

Probe: $9+14-16=7$, $\ -9-21+24=-6$, $\ -18-49+48=-19$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="12" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
$$
\left(\begin{array}{ccc|c}
2 & -1 & 2 & 9\\
2 & 0 & 1 & 15\\
-1 & 2 & -3 & 4
\end{array}\right)
\xrightarrow[2\cdot III+I]{II-I}
\left(\begin{array}{ccc|c}
2 & -1 & 2 & 9\\
0 & 1 & -1 & 6\\
0 & 3 & -4 & 17
\end{array}\right)
\xrightarrow{III-3\cdot II}
\left(\begin{array}{ccc|c}
2 & -1 & 2 & 9\\
0 & 1 & -1 & 6\\
0 & 0 & -1 & -1
\end{array}\right)
$$

$-x_3=-1$, also $x_3=1$. Aus $x_2-1=6$ folgt $x_2=7$, aus $2x_1-7+2\cdot 1=9$ folgt $2x_1=14$, also $x_1=7$.

Probe: $14-7+2=9$, $\ 14+1=15$, $\ -7+14-3=4$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,8,4" data-titel="Aufgabe 5" data-zusatz="Mache mit der fehlerhaften Lösung die Probe in allen drei Gleichungen. Was zeigt sie?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

In der ersten Gleichung des folgenden LGS fehlt die Unbekannte $x_1$.

$$
\begin{align*}
x_2 + 4x_3 &= 2 \\
x_1 + x_2 + 2x_3 &= 3 \\
2x_1 + 3x_2 + x_3 &= 1
\end{align*}
$$

Beschreibe, wie du den Gauß-Algorithmus hier beginnst, und löse das LGS.

<div class="ab-raum" style="--zeilen:12"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
In der Matrix steht links oben eine $0$. Mit Vielfachen dieser Zeile lassen sich die Einträge darunter nicht zu null machen. Deshalb zuerst zwei Zeilen vertauschen, sodass oben eine Gleichung mit $x_1$ steht, hier $I\leftrightarrow II$. Danach ist die erste Spalte in Zeile $II$ schon null, nur Zeile $III$ muss noch umgeformt werden.

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & 4 & 2\\
2 & 3 & 1 & 1
\end{array}\right)
\xrightarrow{III-2\cdot I}
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & 4 & 2\\
0 & 1 & -3 & -5
\end{array}\right)
\xrightarrow{III-II}
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & 4 & 2\\
0 & 0 & -7 & -7
\end{array}\right)
$$

$-7x_3=-7$, also $x_3=1$. Aus $x_2+4\cdot 1=2$ folgt $x_2=-2$, aus $x_1+(-2)+2\cdot 1=3$ folgt $x_1=3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,4,5,8" data-titel="Abschlusscheck"></div>
</section>
