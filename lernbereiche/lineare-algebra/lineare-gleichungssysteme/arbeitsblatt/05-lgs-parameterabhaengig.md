---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Die Lösbarkeit eines LGS mit Parameter untersuchen"
check_id: lineare-algebra__lineare-gleichungssysteme__05
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/arbeitsblatt/05-lgs-parameterabhaengig.html
---

<div class="ab-szenario" markdown="1">
Ein lineares Gleichungssystem (kurz LGS) mit drei Unbekannten $x_1$, $x_2$, $x_3$ bringst du mit dem Gauß-Algorithmus in Stufenform. Jede Zeile der erweiterten Koeffizientenmatrix $(A\mid y)$ steht dann für eine Gleichung, die letzte Zeile $\left(\begin{array}{ccc\|c}0 & 0 & 4 & 8\end{array}\right)$ zum Beispiel für $4x_3=8$. An ihr hast du abgelesen, ob das LGS keine, genau eine oder unendlich viele Lösungen hat. Oft steht in einem LGS aber statt einer Zahl ein Buchstabe, etwa $r$, der für eine noch nicht festgelegte Zahl steht. Ein solcher **Parameter** ist keine Unbekannte, nach der man auflöst, und auch nicht das $t$, mit dem du unendlich viele Lösungen beschreibst.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Zeilen sind letzte Zeilen der Stufenform eines LGS mit drei Unbekannten. Setze den Wert von $r$ ein und kreuze an, wie viele Lösungen das LGS hat.

<table>
<thead><tr><th>letzte Zeile</th><th style="width:20mm; text-align:center">Wert</th><th style="width:20mm; text-align:center">keine</th><th style="width:20mm; text-align:center">genau eine</th><th style="width:20mm; text-align:center">unendlich viele</th></tr></thead>
<tbody>
<tr><td>$\left(\begin{array}{ccc|c}0 & 0 & r+3 & 6\end{array}\right)$</td><td style="text-align:center">$r=0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}0 & 0 & r+3 & 6\end{array}\right)$</td><td style="text-align:center">$r=-3$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}0 & 0 & r+4 & r+4\end{array}\right)$</td><td style="text-align:center">$r=1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}0 & 0 & r+4 & r+4\end{array}\right)$</td><td style="text-align:center">$r=-4$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}0 & 0 & 2 & r\end{array}\right)$</td><td style="text-align:center">$r=0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
| letzte Zeile | Wert | Gleichung | Anzahl der Lösungen |
|---|---|---|---|
| $\left(\begin{array}{ccc\|c}0 & 0 & r+3 & 6\end{array}\right)$ | $r=0$ | $3x_3=6$ | genau eine: $x_3=2$ |
| $\left(\begin{array}{ccc\|c}0 & 0 & r+3 & 6\end{array}\right)$ | $r=-3$ | $0\cdot x_3=6$ | keine: $0=6$ ist falsch. |
| $\left(\begin{array}{ccc\|c}0 & 0 & r+4 & r+4\end{array}\right)$ | $r=1$ | $5x_3=5$ | genau eine: $x_3=1$ |
| $\left(\begin{array}{ccc\|c}0 & 0 & r+4 & r+4\end{array}\right)$ | $r=-4$ | $0\cdot x_3=0$ | unendlich viele: $x_3$ ist frei wählbar. |
| $\left(\begin{array}{ccc\|c}0 & 0 & 2 & r\end{array}\right)$ | $r=0$ | $2x_3=0$ | genau eine: $x_3=0$ |

Dieselbe Zeile kann je nach Wert von $r$ zu verschiedenen Anzahlen führen. Eine $0$ rechts vom Strich ist dabei kein Problem, solange links eine Zahl ungleich 0 steht.
</div>
</section>

<div class="ab-info" markdown="1">
Ein **Parameter** $r\in\mathbb{R}$ steht für eine feste Zahl, die man nicht kennt. Bei einem Eintrag wie $r-3$ weiß man deshalb nicht, ob er null ist, und genau daran hängt die Anzahl der Lösungen. Im Gauß-Algorithmus landet der Parameter in der letzten Zeile der Stufenform, der Gleichung $a\cdot x_3=b$, in der $a$ und $b$ von $r$ abhängen. Durch $a$ teilen darf man nur, wenn $a\neq 0$ ist. Wird $a$ für einen Wert von $r$ null, verschwindet $x_3$ aus der Gleichung, und es bleibt $0=b$. Deshalb endet jede solche Untersuchung in einer **Fallunterscheidung** nach den Werten von $r$. Im Sinne des Rangkriteriums: Für $a=0$ ist $\operatorname{rg}(A)=2$, also kleiner als die Anzahl $3$ der Unbekannten, und $b$ entscheidet, ob $\operatorname{rg}(A\mid y)$ größer ist.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Den Gauß-Algorithmus durchführen, $r$ wie eine Zahl mitführen und Einträge wie $r-1$ oder $3r+5$ als Terme zusammenfassen; die Gleichung mit $r$ als letzte Zeile behalten, notfalls Zeilen tauschen.
2. Die letzte Zeile als $a\cdot x_3=b$ schreiben.
3. $a=0$ setzen und nach $r$ auflösen.
4. Für die Werte von $r$ aus Schritt 3 auch $b$ berechnen, dann entscheiden:
   - $a\neq 0$: genau eine Lösung (das LGS ist **eindeutig lösbar**)
   - $a=0$ und $b\neq 0$: keine Lösung
   - $a=0$ und $b=0$: unendlich viele Lösungen
5. Die Antwort für alle $r$ geben; tritt ein Fall für kein $r$ ein, auch das sagen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist das LGS mit dem Parameter $r\in\mathbb{R}$:

$$
\begin{align*}
x_1 + x_2 + 2x_3 &= 3 \\
2x_1 + 3x_2 + 3x_3 &= 4 \\
x_1 + 2x_2 + (r+2)\,x_3 &= 2r+3
\end{align*}
$$

Untersuche, für welche Werte von $r$ das LGS keine, genau eine oder unendlich viele Lösungen hat. Ergänze dazu die fehlenden Einträge und Angaben.

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
2 & 3 & 3 & 4\\
1 & 2 & r+2 & 2r+3
\end{array}\right)
\quad
\begin{matrix}
\\
\mathrm{II}-2\cdot \mathrm{I}\\
\mathrm{III}-\mathrm{I}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & -1 & -2\\
0 & 1 & \luecke[20mm] & \luecke[20mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\mathrm{III}-\mathrm{II}
\end{matrix}
$$

$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & -1 & -2\\
0 & 0 & \luecke[20mm] & \luecke[20mm]
\end{array}\right)
\quad
\begin{matrix}
\\
\\
\phantom{\mathrm{III}-\mathrm{II}}
\end{matrix}
$$

Der Koeffizient vor $x_3$ in der letzten Zeile ist null für $r=\luecke[15mm]$. Dann lautet die letzte Zeile $\luecke[30mm]$, und das LGS hat <span class="ab-luecke" style="width:45mm"></span> Lösung(en).

Für $r\neq\luecke[15mm]$ folgt $x_3=\luecke[15mm]$, und das LGS hat <span class="ab-luecke" style="width:45mm"></span> Lösung(en).

Für keinen Wert von $r$ hat das LGS <span class="ab-luecke" style="width:45mm"></span> Lösung(en).

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & -1 & -2\\
0 & 1 & r & 2r
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 1 & 2 & 3\\
0 & 1 & -1 & -2\\
0 & 0 & r+1 & 2r+2
\end{array}\right)
$$

Die letzte Zeile lautet $(r+1)\cdot x_3=2r+2$.

- $r=-1$: Die letzte Zeile wird zu $0\cdot x_3=0$, also $0=0$. Das LGS hat **unendlich viele** Lösungen.
- $r\neq -1$: $x_3=\frac{2r+2}{r+1}=2$, also **genau eine** Lösung (mit $x_2=0$ und $x_1=-1$).

Für keinen Wert von $r$ hat das LGS **keine** Lösung: Für $r=-1$ ist auch die rechte Seite $2\cdot(-1)+2=0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="12" data-raum="12,0,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a)

$$
\left(\begin{array}{ccc|c}
1 & 0 & 3 & -3\\
2 & 2 & 7 & -6\\
1 & -4 & r+5 & -r-4
\end{array}\right)
\xrightarrow[\mathrm{III}-\mathrm{I}]{\mathrm{II}-2\cdot \mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 0 & 3 & -3\\
0 & 2 & 1 & 0\\
0 & -4 & r+2 & -r-1
\end{array}\right)
\xrightarrow{\mathrm{III}+2\cdot \mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 0 & 3 & -3\\
0 & 2 & 1 & 0\\
0 & 0 & r+4 & -r-1
\end{array}\right)
$$

Die letzte Zeile lautet $(r+4)\cdot x_3=-r-1$. Der Koeffizient $r+4$ ist null für $r=-4$.

b) Für $r=-4$ ist die rechte Seite $-(-4)-1=3$. Die letzte Zeile wird zu $0\cdot x_3=3$, also $0=3$: **keine Lösung**.

c) Für $r=0$ ist $r+4=4\neq 0$, also $4x_3=-1$ und $x_3=-\frac{1}{4}$: **genau eine Lösung**.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="13" data-raum="12,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) Die Gleichung mit $r$ kommt als letzte Zeile in die Matrix:

$$
\left(\begin{array}{ccc|c}
1 & -3 & 3 & -3\\
-1 & 5 & -2 & 0\\
1 & 1 & 3-r & -9
\end{array}\right)
\xrightarrow[\mathrm{III}-\mathrm{I}]{\mathrm{II}+\mathrm{I}}
\left(\begin{array}{ccc|c}
1 & -3 & 3 & -3\\
0 & 2 & 1 & -3\\
0 & 4 & -r & -6
\end{array}\right)
\xrightarrow{\mathrm{III}-2\cdot \mathrm{II}}
\left(\begin{array}{ccc|c}
1 & -3 & 3 & -3\\
0 & 2 & 1 & -3\\
0 & 0 & -r-2 & 0
\end{array}\right)
$$

Die letzte Zeile lautet $(-r-2)\cdot x_3=0$. Der Koeffizient $-r-2$ ist null für $r=-2$.

b) Für $r=-2$ wird die letzte Zeile zu $0\cdot x_3=0$, also $0=0$: **unendlich viele Lösungen**.

c) Für $r=4$ ist $-r-2=-6\neq 0$, also $-6x_3=0$ und $x_3=0$: **genau eine Lösung**. Die $0$ auf der rechten Seite ändert daran nichts.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 5" data-zusatz="Setze $r=3$ in die dritte Gleichung ein und vergleiche sie mit der Summe der ersten beiden Gleichungen. Was zeigt das?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gegeben ist das LGS mit dem Parameter $r\in\mathbb{R}$:

$$
\begin{align*}
x_1 + x_2 + x_3 &= 1 \\
x_2 + 2x_3 &= 1 \\
x_1 + 2x_2 + (r^2-1)\,x_3 &= r
\end{align*}
$$

a) Untersuche, für welche Werte von $r$ das LGS keine, genau eine oder unendlich viele Lösungen hat.

<div class="ab-raum" style="--zeilen:12"></div>

b) In der letzten Zeile $a\cdot x_3=b$ eines anderen LGS ist $a$ ein Term der Form $m\cdot r+c$ mit Zahlen $m\neq 0$ und $c$. Begründe, dass dieses LGS nicht für einen Wert von $r$ keine und für einen anderen Wert unendlich viele Lösungen haben kann.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a)

$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 1\\
0 & 1 & 2 & 1\\
1 & 2 & r^2-1 & r
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 1\\
0 & 1 & 2 & 1\\
0 & 1 & r^2-2 & r-1
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 1\\
0 & 1 & 2 & 1\\
0 & 0 & r^2-4 & r-2
\end{array}\right)
$$

Die letzte Zeile lautet $(r^2-4)\cdot x_3=r-2$. Es ist $r^2-4=0$ für $r=2$ und für $r=-2$.

- $r=2$: $0\cdot x_3=0$, also **unendlich viele Lösungen**.
- $r=-2$: $0\cdot x_3=-4$, also $0=-4$: **keine Lösung**.
- $r\neq 2$ und $r\neq -2$: $x_3=\frac{r-2}{r^2-4}=\frac{1}{r+2}$, also **genau eine Lösung**.

b) $m\cdot r+c=0$ gilt nur für den einen Wert $r=-\frac{c}{m}$. Nur für diesen Wert kann das LGS keine oder unendlich viele Lösungen haben, und für ihn ist $b$ eine feste Zahl: Ist sie ungleich 0, gibt es keine Lösung, ist sie 0, unendlich viele. Für alle anderen $r$ gibt es genau eine Lösung. Beide Sonderfälle zugleich braucht also zwei Nullstellen von $a$, wie bei $r^2-4$ in a).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="9,0,2,7,6" data-titel="Abschlusscheck"></div>
</section>
