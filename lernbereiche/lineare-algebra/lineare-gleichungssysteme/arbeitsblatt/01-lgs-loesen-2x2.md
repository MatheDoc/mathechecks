---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Ein LGS mit zwei Unbekannten lösen"
check_id: lineare-algebra__lineare-gleichungssysteme__01
gebiet: lineare-algebra
lernbereich: lineare-gleichungssysteme
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/lineare-gleichungssysteme/arbeitsblatt/01-lgs-loesen-2x2.html
---

<div class="ab-szenario" markdown="1">
Anders als eine Gleichung mit einer Unbekannten wie $3x+2=17$ hat eine lineare Gleichung mit zwei Unbekannten wie $2x+y=11$ unendlich viele Lösungen: jedes Zahlenpaar $(x;y)$, das sie erfüllt, etwa $(0;11)$. Erst eine zweite Gleichung legt in der Regel ein Zahlenpaar fest. Zwei Gleichungen, die zugleich gelten sollen, bilden ein **lineares Gleichungssystem** (kurz LGS). Seine Lösung ist das Zahlenpaar, das beide Gleichungen erfüllt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Gegeben ist das LGS

$$
\begin{align*}
\mathrm{I}:\quad 2x + y &= 11 \\
\mathrm{II}:\quad x - y &= 1
\end{align*}
$$

Welche Zahlenpaare erfüllen die Gleichung? Kreuze an.

a) Gleichung $\mathrm{I}$: <span class="ab-optionen"><span class="ab-kreuz">$(5;1)$</span><span class="ab-kreuz">$(2;1)$</span><span class="ab-kreuz">$(4;3)$</span><span class="ab-kreuz">$(3;5)$</span></span>

b) Gleichung $\mathrm{II}$: <span class="ab-optionen"><span class="ab-kreuz">$(5;1)$</span><span class="ab-kreuz">$(2;1)$</span><span class="ab-kreuz">$(4;3)$</span><span class="ab-kreuz">$(3;5)$</span></span>

c) Die Lösung des LGS ist $(x;y)=$ <span class="ab-luecke"></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
| Zahlenpaar $(x;y)$ | erfüllt $\mathrm{I}$ | erfüllt $\mathrm{II}$ |
|---|---|---|
| $(5;1)$ | ja: $10+1=11$ | nein: $5-1=4$ |
| $(2;1)$ | nein: $4+1=5$ | ja: $2-1=1$ |
| $(4;3)$ | ja: $8+3=11$ | ja: $4-3=1$ |
| $(3;5)$ | ja: $6+5=11$ | nein: $3-5=-2$ |

Nur $(4;3)$ erfüllt beide Gleichungen, es ist die Lösung des LGS: $x=4$, $y=3$.
</div>
</section>

<div class="ab-info" markdown="1">
Durch Probieren ist die Lösung meist mühsam zu finden. Alle Lösungsverfahren kombinieren deshalb die beiden Gleichungen so, dass eine Gleichung mit nur noch einer Unbekannten entsteht. Das **Gleichsetzungsverfahren** lohnt sich, wenn beide Gleichungen schon nach derselben Unbekannten aufgelöst sind, das **Einsetzungsverfahren**, wenn eine Unbekannte allein steht. Das **Additionsverfahren** ist am vielseitigsten: Stehen vor einer Unbekannten Gegenzahlen oder Vielfache, fällt sie durch Addieren oder Subtrahieren der Gleichungen heraus. Statt $x$ und $y$ heißen die Unbekannten oft $x_1$ und $x_2$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. Eine Unbekannte eliminieren:
    - Gleichsetzen: beide Gleichungen nach derselben Unbekannten auflösen, die Terme gleichsetzen.
    - Einsetzen: eine Gleichung nach einer Unbekannten auflösen, den Term in die andere einsetzen.
    - Addieren: die Gleichungen so multiplizieren, dass vor einer Unbekannten Gegenzahlen stehen, dann addieren (bei gleichen Zahlen subtrahieren). Multipliziert wird die ganze Gleichung, auch die rechte Seite.
2. Die neue Gleichung nach der verbliebenen Unbekannten lösen.
3. Den Wert in eine Ausgangsgleichung einsetzen, die zweite Unbekannte berechnen.
4. Probe in beiden Ausgangsgleichungen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Löse das LGS mit dem Additionsverfahren. Ergänze dazu die Lücken: Beide Gleichungen werden so multipliziert, dass $y$ beim Addieren herausfällt; danach wird $x$ in $\mathrm{I}$ eingesetzt.

$$
\begin{align*}
\mathrm{I}:\quad 2x + 3y &= 1 \\
\mathrm{II}:\quad 3x - 2y &= 8
\end{align*}
$$

$$
\begin{alignat*}{2}
2\cdot\mathrm{I}:\quad & 4x + 6y &&= \luecke[15mm]\\[1mm]
\luecke[15mm]\cdot\mathrm{II}:\quad & \luecke[15mm]\,x - 6y &&= \luecke[15mm]\\[1mm]
2\cdot\mathrm{I}+\luecke[15mm]\cdot\mathrm{II}:\quad & \luecke[15mm]\,x &&= \luecke[15mm] \qquad\Rightarrow\quad x=\luecke[15mm]\\[1mm]
\mathrm{I}:\quad & 2\cdot\luecke[15mm]+3y &&= 1 \qquad\Rightarrow\quad y=\luecke[15mm]
\end{alignat*}
$$

Mache die Probe in $\mathrm{II}$.

<div class="ab-raum" style="--zeilen:1"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
\begin{align*}
2\cdot\mathrm{I}:\quad 4x + 6y &= 2\\
3\cdot\mathrm{II}:\quad 9x - 6y &= 24
\end{align*}
$$

$2\cdot\mathrm{I}+3\cdot\mathrm{II}$: $13x=26$, also $x=2$. Einsetzen in $\mathrm{I}$: $2\cdot 2+3y=1$, also $3y=-3$ und $y=-1$.

Probe in $\mathrm{II}$: $3\cdot 2-2\cdot(-1)=6+2=8$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="17" data-raum="5" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
$\mathrm{I}+\mathrm{II}$: $x_2=7$. Einsetzen in $\mathrm{II}$: $x_1-7=-2$, also $x_1=5$.

Probe: $-5+2\cdot 7=9$, $\ 5-7=-2$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="6" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
$2\cdot\mathrm{II}$: $6x_1-2x_2=38$. Dann $\mathrm{I}-2\cdot\mathrm{II}$: $x_1=8$. Einsetzen in $\mathrm{II}$: $3\cdot 8-x_2=19$, also $x_2=5$.

Probe: $7\cdot 8-2\cdot 5=46$, $\ 3\cdot 8-5=19$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="8" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
$$
\begin{align*}
2\cdot\mathrm{I}:\quad 6x_1-8x_2 &= -14\\
3\cdot\mathrm{II}:\quad -6x_1+9x_2 &= 18
\end{align*}
$$

Addieren: $x_2=4$. Einsetzen in $\mathrm{I}$: $3x_1-4\cdot 4=-7$, also $3x_1=9$ und $x_1=3$.

Probe: $3\cdot 3-4\cdot 4=-7$, $\ -2\cdot 3+3\cdot 4=6$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,4,3" data-titel="Aufgabe 6" data-zusatz="Mache mit der fehlerhaften Lösung die Probe in beiden Gleichungen. Was zeigt sie?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

a) Stelle ein LGS mit zwei Gleichungen auf, dessen Lösung $x=-2$, $y=5$ ist. Vor $x$ und $y$ soll in keiner Gleichung $0$, $1$ oder $-1$ stehen.

<div class="ab-raum" style="--zeilen:3"></div>

b) Begründe, warum die zweite Gleichung kein Vielfaches der ersten sein darf.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Zum Beispiel: Koeffizienten frei wählen und die rechte Seite durch Einsetzen von $x=-2$, $y=5$ berechnen.

$$
\begin{align*}
\mathrm{I}:\quad 3x + 2y &= 4 \\
\mathrm{II}:\quad 4x - 3y &= -23
\end{align*}
$$

Probe: $3\cdot(-2)+2\cdot 5=4$, $\ 4\cdot(-2)-3\cdot 5=-23$. Viele andere LGS sind richtig.

b) Ein Vielfaches der ersten Gleichung enthält dieselbe Information. Jedes Zahlenpaar, das die erste Gleichung erfüllt, erfüllt dann auch die zweite. Das LGS legt also kein einzelnes Zahlenpaar fest, $x=-2$, $y=5$ wäre nur eine von unendlich vielen Lösungen.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,5,6,7,8" data-titel="Abschlusscheck"></div>
</section>
