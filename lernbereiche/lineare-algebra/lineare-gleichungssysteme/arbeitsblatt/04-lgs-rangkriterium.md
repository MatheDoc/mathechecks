---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Die Anzahl der Lösungen mit dem Rangkriterium bestimmen"
check_id: lineare-algebra__lineare-gleichungssysteme__04
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/arbeitsblatt/04-lgs-rangkriterium.html
---

<div class="ab-szenario" markdown="1">
Ein lineares Gleichungssystem (kurz LGS) schreibst du als **erweiterte Koeffizientenmatrix** $(A\mid y)$: Links vom Strich steht die **Koeffizientenmatrix** $A$ mit den Faktoren vor den Unbekannten, je Unbekannte eine Spalte; rechts vom Strich steht die Spalte $y$ der rechten Seiten. Der Gauß-Algorithmus bringt die Matrix in Zeilenstufenform, und jede Zeile steht dann für eine Gleichung, die Zeile $\left(\begin{array}{ccc\|c}0 & 0 & 3 & 6\end{array}\right)$ zum Beispiel für $3x_3=6$. An der Zeilenstufenform hast du bisher abgelesen, ob ein LGS genau eine, keine oder unendlich viele Lösungen hat. Dabei muss ein LGS nicht gleich viele Gleichungen wie Unbekannte haben.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Matrizen sind erweiterte Koeffizientenmatrizen in Zeilenstufenform. Gib an, wie viele Unbekannte das LGS hat, und kreuze an, wie viele Lösungen es hat.

<table>
<thead><tr><th>Matrix</th><th style="width:24mm; text-align:center">Unbekannte</th><th style="width:20mm; text-align:center">keine</th><th style="width:20mm; text-align:center">genau eine</th><th style="width:20mm; text-align:center">unendlich viele</th></tr></thead>
<tbody>
<tr><td>$\left(\begin{array}{ccc|c}1 & 2 & -1 & 0\\ 0 & 3 & 1 & 5\\ 0 & 0 & 2 & 4\end{array}\right)$</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}1 & -1 & 3 & 2\\ 0 & 2 & 1 & 1\\ 0 & 0 & 0 & -5\end{array}\right)$</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{cc|c}2 & 1 & 7\\ 0 & 1 & 3\\ 0 & 0 & 0\end{array}\right)$</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$\left(\begin{array}{ccc|c}1 & 3 & 2 & 4\\ 0 & 1 & -1 & 2\end{array}\right)$</td><td></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
| Matrix | Unbekannte | Anzahl der Lösungen |
|---|---|---|
| erste | $3$ | genau eine: $x_3=2$, dann $x_2=1$ und $x_1=0$ |
| zweite | $3$ | keine: Die letzte Zeile bedeutet $0=-5$. |
| dritte | $2$ | genau eine: $x_2=3$, $x_1=2$; die Nullzeile $0=0$ liefert keine Bedingung. |
| vierte | $3$ | unendlich viele: nur zwei Stufen für drei Unbekannte, $x_3$ bleibt frei. |

Bei der dritten Matrix führt die Nullzeile nicht zu unendlich vielen Lösungen: Zwei Stufen legen beide Unbekannten fest.
</div>
</section>

<div class="ab-info" markdown="1">
Eine Matrix ist in **Zeilenstufenform**, wenn in jeder Zeile das erste von null verschiedene Element weiter rechts liegt als in der Zeile darüber; eine Stufe darf dabei mehrere Spalten breit sein. Dann heißt die Anzahl der Zeilen, in denen nicht alle Elemente 0 sind, **Rang** der Matrix, kurz $\operatorname{rg}(A)$. Für ein LGS werden zwei Ränge bestimmt: $\operatorname{rg}(A)$ der Koeffizientenmatrix und $\operatorname{rg}(A\mid y)$ der erweiterten Koeffizientenmatrix. Sie unterscheiden sich genau dann, wenn eine Zeile links vom Strich nur Nullen und rechts eine Zahl $c\neq 0$ hat, also den Widerspruch $0=c$ bedeutet. Sind beide Ränge gleich, vergleicht das **Rangkriterium** den Rang mit der Anzahl $n$ der Unbekannten: Ist er kleiner als $n$, bleibt mindestens eine Unbekannte frei wählbar. Die Anzahl der Gleichungen allein entscheidet nichts.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Die erweiterte Koeffizientenmatrix in Zeilenstufenform bringen; ist sie es noch nicht, mit dem Gauß-Algorithmus.
2. $\operatorname{rg}(A)$ bestimmen: die Zeilen zählen, die links vom Strich nicht nur Nullen enthalten.
3. $\operatorname{rg}(A\mid y)$ bestimmen: die Zeilen zählen, die irgendwo eine Zahl ungleich 0 enthalten, auch rechts vom Strich.
4. $n$ bestimmen: die Anzahl der Spalten von $A$.
5. Mit dem Rangkriterium entscheiden:
   - $\operatorname{rg}(A)<\operatorname{rg}(A\mid y)$: keine Lösung
   - $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)=n$: genau eine Lösung
   - $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)<n$: unendlich viele Lösungen
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist die bereits in Zeilenstufenform vorliegende erweiterte Koeffizientenmatrix

$$
(A\mid y)=
\left(\begin{array}{ccc|c}
1 & 4 & -2 & 3\\
0 & 0 & 5 & -10
\end{array}\right).
$$

a) Ergänze.

$$
\operatorname{rg}(A)=\luecke[15mm],\qquad \operatorname{rg}(A\mid y)=\luecke[15mm],\qquad n=\luecke[15mm]
$$

Rangkriterium: $\ \operatorname{rg}(A)\;\luecke[15mm]\;\operatorname{rg}(A\mid y)\;\luecke[15mm]\;n$, also hat das LGS <span class="ab-luecke" style="width:45mm"></span> Lösung(en).

b) Ändere genau eine Zahl links vom Strich so, dass das LGS keine Lösung hat. Gib die neue Matrix und die beiden Ränge an.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $\operatorname{rg}(A)=2$, $\operatorname{rg}(A\mid y)=2$, $n=3$ (drei Spalten links vom Strich). Rangkriterium: $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)<n$, also hat das LGS unendlich viele Lösungen.

b) Die $5$ wird zu $0$:

$$
\left(\begin{array}{ccc|c}
1 & 4 & -2 & 3\\
0 & 0 & 0 & -10
\end{array}\right)
$$

Jetzt ist $\operatorname{rg}(A)=1<2=\operatorname{rg}(A\mid y)$: keine Lösung. Die zweite Zeile bedeutet $0=-10$. Jede andere Änderung links vom Strich lässt beide Ränge bei $2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="18" data-raum="1,1,1,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
$$
A=\begin{pmatrix}
-6 & 0\\
0 & -2\\
0 & 0
\end{pmatrix}
$$

a) $\operatorname{rg}(A)=2$: Die dritte Zeile von $A$ besteht nur aus Nullen.

b) $\operatorname{rg}(A\mid y)=2$: Auch hinter dem Strich steht in der dritten Zeile eine $0$.

c) $n=2$: $A$ hat zwei Spalten.

d) $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)=n=2$: Das LGS hat genau eine Lösung, obwohl es drei Gleichungen hat.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="13" data-raum="1,1,1,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
$$
A=\begin{pmatrix}
-7 & -3 & 2 & 1\\
0 & 0 & 0 & -7\\
0 & 0 & 0 & 0
\end{pmatrix}
$$

a) $\operatorname{rg}(A)=2$: Die dritte Zeile von $A$ besteht nur aus Nullen; die zweite Zeile zählt, weil die $-7$ links vom Strich steht.

b) $\operatorname{rg}(A\mid y)=3$: Die dritte Zeile hat hinter dem Strich die $-5$.

c) $n=4$: $A$ hat vier Spalten.

d) $\operatorname{rg}(A)=2<3=\operatorname{rg}(A\mid y)$: Das LGS hat keine Lösung. Die dritte Zeile bedeutet $0=-5$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Bestimme mit dem Rangkriterium, wie viele Lösungen das folgende LGS hat. Bringe die erweiterte Koeffizientenmatrix dazu zuerst mit dem Gauß-Algorithmus in Zeilenstufenform.

$$
\begin{align*}
x_1 + 2x_2 + x_3 &= 4 \\
2x_1 + 3x_2 + 4x_3 &= 5 \\
x_1 + x_2 + 3x_3 &= 1
\end{align*}
$$

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
$$
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 4\\
2 & 3 & 4 & 5\\
1 & 1 & 3 & 1
\end{array}\right)
\xrightarrow[\mathrm{III}-\mathrm{I}]{\mathrm{II}-2\cdot \mathrm{I}}
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 4\\
0 & -1 & 2 & -3\\
0 & -1 & 2 & -3
\end{array}\right)
\xrightarrow{\mathrm{III}-\mathrm{II}}
\left(\begin{array}{ccc|c}
1 & 2 & 1 & 4\\
0 & -1 & 2 & -3\\
0 & 0 & 0 & 0
\end{array}\right)
$$

$\operatorname{rg}(A)=2$, $\operatorname{rg}(A\mid y)=2$, $n=3$. Wegen $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)<n$ hat das LGS unendlich viele Lösungen, obwohl es gleich viele Gleichungen wie Unbekannte hat.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3" data-titel="Aufgabe 6"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein LGS heißt **homogen**, wenn auf der rechten Seite jeder Gleichung $0$ steht, in der erweiterten Koeffizientenmatrix also rechts vom Strich nur Nullen.

a) Begründe mit dem Rangkriterium, dass ein homogenes LGS immer mindestens eine Lösung hat.

<div class="ab-raum" style="--zeilen:3"></div>

b) Gib eine Lösung an, die jedes homogene LGS hat.

<div class="ab-raum" style="--zeilen:1"></div>

c) Ein homogenes LGS hat drei Gleichungen und vier Unbekannte. Begründe, dass es unendlich viele Lösungen hat.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Rechts vom Strich steht in jeder Zeile eine $0$. Eine Zeile zählt deshalb für $\operatorname{rg}(A\mid y)$ genau dann, wenn sie schon links vom Strich eine Zahl ungleich 0 hat. Also ist immer $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)$, und der Fall „keine Lösung“ kann nicht eintreten.

b) $x_1=x_2=\ldots=0$: Alle Unbekannten gleich $0$ erfüllen jede Gleichung.

c) Die Zeilenstufenform hat höchstens drei Zeilen, also $\operatorname{rg}(A)=\operatorname{rg}(A\mid y)\le 3<4=n$. Nach dem Rangkriterium hat das LGS unendlich viele Lösungen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,1,8,9" data-titel="Abschlusscheck"></div>
</section>
