---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Ein LGS mit unendlich vielen Lösungen lösen"
check_id: lineare-algebra__lineare-gleichungssysteme__03
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/arbeitsblatt/03-lgs-parameter.html
---

<div class="ab-szenario" markdown="1">
Ein lineares Gleichungssystem (kurz LGS) mit drei Unbekannten $x_1$, $x_2$, $x_3$ löst du mit dem **Gauß-Algorithmus**: Elementare Zeilenumformungen bringen die erweiterte Koeffizientenmatrix in obere Dreiecksform, auch **Stufenform** genannt. Unterhalb der Diagonalen stehen dann nur Nullen. Jede Zeile steht für eine Gleichung, die Zeile $\left(\begin{array}{ccc\|c}0 & 0 & 4 & 8\end{array}\right)$ zum Beispiel für $0x_1+0x_2+4x_3=8$, kurz $4x_3=8$. Daraus folgt $x_3=2$, und beim Rückwärtseinsetzen ergeben sich nacheinander $x_2$ und $x_1$. Bisher hatte so jedes LGS genau eine Lösung. Es kann aber auch eine Zeile entstehen, in der links vom Strich nur Nullen stehen.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wie viele Zahlen $x_3$ erfüllen die Gleichung? Kreuze an.

<table>
<thead><tr><th>Gleichung</th><th style="width:20mm; text-align:center">keine</th><th style="width:20mm; text-align:center">genau eine</th><th style="width:20mm; text-align:center">unendlich viele</th></tr></thead>
<tbody>
<tr><td>$4x_3=8$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$0\cdot x_3=0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$-x_3=0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$0\cdot x_3=-3$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Die Gleichung $x_1+2x_2=7$ hat zwei Unbekannte. Ergänze zu jedem Wert von $x_2$ den Wert von $x_1$, sodass die Gleichung erfüllt ist.

| $x_2$ | $0$ | $1$ | $3$ | $-2$ |
|---|---|---|---|---|
| $x_1$ | | | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Gleichung | Anzahl der Lösungen |
|---|---|
| $4x_3=8$ | genau eine: $x_3=2$ |
| $0\cdot x_3=0$ | unendlich viele: Jede Zahl erfüllt sie. |
| $-x_3=0$ | genau eine: $x_3=0$ |
| $0\cdot x_3=-3$ | keine: Links steht immer $0$. |

b) $x_1=7-2x_2$:

| $x_2$ | $0$ | $1$ | $3$ | $-2$ |
|---|---|---|---|---|
| $x_1$ | $7$ | $5$ | $1$ | $11$ |

Zu jedem Wert von $x_2$ gibt es genau ein passendes $x_1$, die Gleichung hat also unendlich viele Lösungen.
</div>
</section>

<div class="ab-info" markdown="1">
Eine Zeile wie $\left(\begin{array}{ccc\|c}0 & 0 & 0 & -3\end{array}\right)$ in der Stufenform bedeutet $0=-3$, ein Widerspruch: Das LGS hat **keine Lösung**. Eine Nullzeile $\left(\begin{array}{ccc\|c}0 & 0 & 0 & 0\end{array}\right)$ bedeutet dagegen $0=0$. Sie ist immer erfüllt und liefert keine Bedingung; gibt es keine Widerspruchszeile, bleiben für drei Unbekannte nur zwei Gleichungen, und das LGS hat **unendlich viele Lösungen**. Jede Zeile der Stufenform außer der Nullzeile beginnt mit einer anderen Unbekannten, genauer mit ihrem Koeffizienten ungleich null. Eine Unbekannte, mit der keine Zeile beginnt, meist $x_3$, ist frei wählbar und wird zum **Parameter** $x_3=t$ mit $t\in\mathbb{R}$; jeder Wert von $t$ liefert eine Lösung. Schreibt man die drei Werte untereinander, entsteht der **Lösungsvektor**, zum Beispiel

$$
\vec x=\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=\begin{pmatrix} t-5 \\ 4-t \\ t \end{pmatrix}=\begin{pmatrix} -5 \\ 4 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}.
$$

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Die erweiterte Koeffizientenmatrix mit dem Gauß-Algorithmus in Stufenform bringen. Eine Zeile darf vor dem Addieren mit einer Zahl multipliziert werden, z. B. $2\cdot\mathrm{III}-\mathrm{II}$.
2. Entsteht die Nullzeile $\left(\begin{array}{ccc\|c}0 & 0 & 0 & 0\end{array}\right)$, die freie Unbekannte als Parameter setzen, meist $x_3=t$ mit $t\in\mathbb{R}$.
3. Rückwärtseinsetzen: Zeile $\mathrm{II}$ nach $x_2$ auflösen, dann Zeile $\mathrm{I}$ nach $x_1$. Dabei $t$ wie eine bekannte Zahl behandeln und Zahlen und Vielfache von $t$ getrennt zusammenfassen.
4. Die Lösung angeben: $x_1$ und $x_2$ als Terme in $t$ und $x_3=t$, oder als Lösungsvektor $\vec x=\vec a+t\cdot\vec b$ mit den Zahlen in $\vec a$ und den Faktoren von $t$ in $\vec b$.
5. Probe: einen Wert für $t$ wählen, z. B. $t=1$, und die Lösung in alle Ausgangsgleichungen einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das folgende LGS hat unendlich viele Lösungen. Löse es mit dem Gauß-Algorithmus. Ergänze dazu die fehlenden Einträge und Umformungen.

$$
\begin{align*}
x_1 + 2x_2 - x_3 &= 3 \\
2x_1 + 5x_2 + x_3 &= 4 \\
3x_1 + 8x_2 + 3x_3 &= 5
\end{align*}
$$

$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3\\
2 & 5 & 1 & 4\\
3 & 8 & 3 & 5
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II}-2\cdot \mathrm{I}\\
\mathrm{III}-3\cdot \mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3\\
0 & 1 & 3 & -2\\
0 & \luecke[15mm] & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\mathrm{III}-\luecke[15mm]\cdot \mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3\\
0 & 1 & 3 & -2\\
\luecke[15mm] & \luecke[15mm] & \luecke[15mm] & \luecke[15mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\phantom{\mathrm{III}-2\cdot \mathrm{II}}
\end{matrix}
$$

Setze $x_3=t$ mit $t\in\mathbb{R}$ und löse rückwärts:

$$
\begin{alignat*}{2}
\mathrm{II}:\quad & x_2+3t=-2 &&\Rightarrow\ x_2=\luecke[30mm]\\[1mm]
\mathrm{I}:\quad  & x_1+2\cdot(\luecke[30mm])-t=3 &&\Rightarrow\ x_1=\luecke[30mm]
\end{alignat*}
$$

$$
\vec x=\begin{pmatrix} \luecke[15mm] \\[1mm] \luecke[15mm] \\[1mm] \luecke[15mm] \end{pmatrix}+t\cdot\begin{pmatrix} \luecke[15mm] \\[1mm] \luecke[15mm] \\[1mm] \luecke[15mm] \end{pmatrix}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3\\
0 & 1 & 3 & -2\\
0 & 2 & 6 & -4
\end{array}\right)
\xrightarrow{\mathrm{III}-2\cdot \mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3\\
0 & 1 & 3 & -2\\
0 & 0 & 0 & 0
\end{array}\right)
$$

Aus $x_2+3t=-2$ folgt $x_2=-2-3t$, aus $x_1+2\cdot(-2-3t)-t=3$ folgt $x_1-4-7t=3$, also $x_1=7+7t$.

$$
\vec x=\begin{pmatrix} 7 \\ -2 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} 7 \\ -3 \\ 1 \end{pmatrix}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="13" data-raum="12" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 3 & 1 & 13\\
1 & 1 & -1 & 3\\
1 & 2 & 0 & 8
\end{array}\right)
\xrightarrow[\mathrm{III}-\mathrm{I}]{\mathrm{II}-\mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 3 & 1 & 13\\
0 & -2 & -2 & -10\\
0 & -1 & -1 & -5
\end{array}\right)
\xrightarrow{2\cdot \mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 3 & 1 & 13\\
0 & -2 & -2 & -10\\
0 & 0 & 0 & 0
\end{array}\right)
$$

Mit $x_3=t$: Aus $-2x_2-2t=-10$ folgt $x_2=5-t$, aus $x_1+3\cdot(5-t)+t=13$ folgt $x_1+15-2t=13$, also $x_1=-2+2t$.

Probe mit $t=1$, also $x_1=0$, $x_2=4$, $x_3=1$: $\ 0+12+1=13$, $\ 0+4-1=3$, $\ 0+8=8$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div style="display:flex; align-items:center; gap:6mm" markdown="1">
<div style="flex:1 1 62%" markdown="1">
Ein Taschenrechner formt die erweiterte Koeffizientenmatrix eines LGS mit den Unbekannten $x_1$, $x_2$, $x_3$ so weit wie möglich um und zeigt die Matrix rechts. Setze $x_3=t$ mit $t\in\mathbb{R}$ und gib die Lösung des LGS als Lösungsvektor an.
</div>
<div style="flex:1 1 38%" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 0 & -3 & 4\\
0 & 1 & 2 & -1\\
0 & 0 & 0 & 0
\end{array}\right)
$$

</div>
</div>

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
Die Zeilen bedeuten $x_1-3t=4$ und $x_2+2t=-1$, also $x_1=4+3t$ und $x_2=-1-2t$:

$$
\vec x=\begin{pmatrix} 4 \\ -1 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} 3 \\ -2 \\ 1 \end{pmatrix}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="12" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
$$
\left(\begin{array}{ccc|c}
2 & -2 & 6 & 2\\
2 & -3 & 8 & -3\\
-4 & 3 & -10 & -9
\end{array}\right)
\xrightarrow[\mathrm{III}+2\cdot \mathrm{I}]{\mathrm{II}-\mathrm{I}}
\left(\begin{array}{ccc|c}
2 & -2 & 6 & 2\\
0 & -1 & 2 & -5\\
0 & -1 & 2 & -5
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
2 & -2 & 6 & 2\\
0 & -1 & 2 & -5\\
0 & 0 & 0 & 0
\end{array}\right)
$$

Mit $x_3=t$: Aus $-x_2+2t=-5$ folgt $x_2=5+2t$, aus $2x_1-2\cdot(5+2t)+6t=2$ folgt $2x_1-10+2t=2$, also $2x_1=12-2t$ und $x_1=6-t$.

Probe mit $t=1$, also $x_1=5$, $x_2=7$, $x_3=1$: $\ 10-14+6=2$, $\ 10-21+8=-3$, $\ -20+21-10=-9$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,6,6" data-titel="Aufgabe 6" data-zusatz="Setze $t=0$ und $t=1$ in die fehlerhafte Lösung ein und mache jeweils die Probe in allen drei Gleichungen. Was zeigt das?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Das folgende LGS hat nur zwei Gleichungen für drei Unbekannte. Bestimme seine Lösung als Lösungsvektor.

$$
\begin{align*}
x_1 + 2x_2 - 2x_3 &= 1 \\
3x_1 + 7x_2 - 4x_3 &= 6
\end{align*}
$$

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 2 & -2 & 1\\
3 & 7 & -4 & 6
\end{array}\right)
\xrightarrow{\mathrm{II}-3\cdot \mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 2 & -2 & 1\\
0 & 1 & 2 & 3
\end{array}\right)
$$

Mit $x_3=t$: Aus $x_2+2t=3$ folgt $x_2=3-2t$, aus $x_1+2\cdot(3-2t)-2t=1$ folgt $x_1+6-6t=1$, also $x_1=-5+6t$.

$$
\vec x=\begin{pmatrix} -5 \\ 3 \\ 0 \end{pmatrix}+t\cdot\begin{pmatrix} 6 \\ -2 \\ 1 \end{pmatrix}
$$

Zwei Gleichungen ergeben höchstens zwei Stufen, also beginnen höchstens zwei Zeilen mit einer Unbekannten. Mindestens eine Unbekannte bleibt frei: Ein solches LGS hat nie genau eine Lösung, sondern unendlich viele oder keine.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,8,7,2,9" data-titel="Abschlusscheck"></div>
</section>
