---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Gleichung einer quadratischen Funktion aufstellen"
check_id: analysis__quadratische-funktionen__10
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/10-gleichung-aufstellen-quad.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion ist eine **Parabel**, ihr höchster oder tiefster Punkt ist der **Scheitelpunkt**. Durch zwei Punkte verläuft genau eine Gerade. Bei Parabeln ist das anders: Die drei Parabeln im Diagramm sind verschieden, verlaufen aber alle durch die Punkte $A(0 \mid 2)$ und $B(2 \mid 4)$. Wer eine bestimmte Parabel meint, muss also mehr über sie angeben.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2+2", "color":"#e6194b", "beschriftung_x":-2.7, "beschriftung_seite":"links_unten"},{"name":"g(x)", "term":"-0.5*x^2+2*x+2", "color":"#4363d8", "beschriftung_x":4.4, "beschriftung_seite":"rechts"},{"name":"h(x)", "term":"x^2-x+2", "color":"#3cb44b", "beschriftung_x":-1.7, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":0,"y":2,"text":"A(0 | 2)","label":"A","label_seite":"rechts_unten"},{"x":2,"y":4,"text":"B(2 | 4)","label":"B","label_seite":"rechts_unten"}]'
   xmin=-4 xmax=6 ymin=-3 ymax=8
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Auf welche der drei Parabeln trifft die Angabe zu? Kreuze alle passenden an.

<table>
<thead><tr><th>Angabe</th><th style="width:16mm; text-align:center">$f$</th><th style="width:16mm; text-align:center">$g$</th><th style="width:16mm; text-align:center">$h$</th></tr></thead>
<tbody>
<tr><td>Die Parabel hat den Scheitelpunkt $A$ und verläuft durch $B$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Parabel hat den Scheitelpunkt $B$ und verläuft durch $A$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Parabel verläuft durch $A$, $B$ und $C(-1 \mid 4)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Parabel verläuft durch $A$ und ist nach oben geöffnet.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Jede der drei Funktionen hat eine Gleichung der Form $y=ax^2+bx+c$. Eine der Zahlen $a$, $b$ und $c$ ist bei allen dreien gleich. Welche ist es, und welchen Wert hat sie?

$$\luecke[15mm]=\luecke[15mm]$$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Der Reihe nach: nur $f$; nur $g$; nur $h$; $f$ und $h$. Die ersten drei Angaben treffen auf genau eine der Parabeln zu, die letzte nicht.

b) $c=2$. Alle drei Graphen schneiden die $y$-Achse im Punkt $A(0 \mid 2)$, und an der Stelle $0$ bleibt vom Term nur $c$ übrig.
</div>
</section>

<div class="ab-info" markdown="1">
Eine Gleichung aufstellen heißt, die unbekannten Zahlen in einem Ansatz zu bestimmen. In der **Normalform** $f(x)=ax^2+bx+c$ sind das drei: der Öffnungsfaktor $a$ sowie $b$ und $c$. Jeder Punkt auf dem Graphen erfüllt die Funktionsgleichung und liefert deshalb eine Gleichung für diese Zahlen. Aus $P(-2 \mid 7)$ wird zum Beispiel $f(-2)=7$, also

$$a\cdot(-2)^2+b\cdot(-2)+c=7 \quad\Rightarrow\quad 4a-2b+c=7$$

Drei Punkte ergeben zusammen ein **lineares Gleichungssystem** mit drei Unbekannten. Ist der Scheitelpunkt bekannt oder sind es beide Nullstellen, geht es schneller: Diese Angaben stecken dann schon im Ansatz, und nur $a$ ist noch offen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz** nach den Angaben wählen:
   - Scheitelpunkt $S(d \mid e)$ und ein weiterer Punkt: $f(x)=a(x-d)^2+e$
   - Nullstellen $x_1$ und $x_2$ und ein weiterer Punkt: $f(x)=a(x-x_1)(x-x_2)$
   - drei Punkte: $f(x)=ax^2+bx+c$
2. **Einsetzen und auflösen:**
   - In den ersten beiden Fällen den weiteren Punkt einsetzen und $a$ berechnen.
   - Bei drei Punkten zuerst $c$ beseitigen. Ein Punkt auf der $y$-Achse liefert $c$ sofort. Sonst zweimal zwei Gleichungen voneinander abziehen, dabei fällt $c$ weg. Die beiden Gleichungen mit $a$ und $b$ mit dem Additionsverfahren lösen.
3. **Normalform**, falls verlangt: ausmultiplizieren und zusammenfassen.
4. **Probe:** alle gegebenen Punkte in die fertige Gleichung einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gesucht ist jeweils die Gleichung einer quadratischen Funktion $f$.

a) Wähle den Ansatz mit möglichst wenigen Unbekannten und setze die bekannten Zahlen ein. Notiere, welche Zahlen noch unbekannt sind.

<table>
<thead><tr><th style="width:8mm"></th><th style="width:76mm">Angaben zum Graphen von $f$</th><th style="width:62mm">Ansatz</th><th style="width:28mm">unbekannt</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>1</td><td>Nullstellen $-3$ und $7$, Punkt $(1 \mid 6)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>2</td><td>Scheitelpunkt $(0 \mid -5)$, Punkt $(2 \mid 7)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>3</td><td>Punkte $(-2 \mid 1)$, $(1 \mid 4)$ und $(5 \mid -8)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>4</td><td>Punkte $(-4 \mid 0)$, $(0 \mid -6)$ und $(6 \mid 0)$</td><td></td><td></td></tr>
<tr style="height:11mm"><td>5</td><td>höchster Punkt $(-2 \mid 9)$, Nullstelle $1$</td><td></td><td></td></tr>
</tbody>
</table>

b) Bestimme die Gleichung zu Zeile 4 in Normalform.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| | Ansatz | unbekannt |
|---|---|---|
| 1 | $f(x)=a(x+3)(x-7)$ | $a$ |
| 2 | $f(x)=ax^2-5$ | $a$ |
| 3 | $f(x)=ax^2+bx+c$ | $a$, $b$, $c$ |
| 4 | $f(x)=a(x+4)(x-6)$ | $a$ |
| 5 | $f(x)=a(x+2)^2+9$ | $a$ |

In Zeile 4 haben zwei der drei Punkte die $y$-Koordinate $0$, sie zeigen also die Nullstellen. In Zeile 5 ist der höchste Punkt der Scheitelpunkt, und die Nullstelle liefert den weiteren Punkt $(1 \mid 0)$.

b) $(0 \mid -6)$ einsetzen und ausmultiplizieren:

$$\begin{aligned}
a\cdot(0+4)\cdot(0-6) &= -6 \\
-24a &= -6 \\
a &= 0{,}25
\end{aligned}$$

$$\begin{aligned}
f(x) &= 0{,}25(x+4)(x-6) \\
&= 0{,}25(x^2-2x-24) \\
&= 0{,}25x^2-0{,}5x-6
\end{aligned}$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="6" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
Ansatz $f(x)=a(x-5)^2+2$. Punkt $P$ einsetzen:

$$\begin{aligned}
a\cdot(3-5)^2+2 &= 4 \\
4a &= 2 \\
a &= 0{,}5
\end{aligned}$$

Ausmultiplizieren:

$$\begin{aligned}
f(x) &= 0{,}5(x^2-10x+25)+2 \\
&= 0{,}5x^2-5x+14{,}5
\end{aligned}$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="8" data-raum="7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
$B$ liegt auf der $y$-Achse, also ist $c=4$. Die Punkte $A$ und $C$ einsetzen:

$$\begin{aligned}
\mathrm{I}:&\quad 4a-2b+4=2 \quad\Rightarrow\quad 4a-2b=-2 \\
\mathrm{II}:&\quad 16a+4b+4=-16 \quad\Rightarrow\quad 16a+4b=-20
\end{aligned}$$

$\mathrm{II}+2\cdot\mathrm{I}$ ergibt $24a=-24$, also $a=-1$. In $\mathrm{I}$ einsetzen: $-4-2b=-2$, also $b=-1$.

$f(x)=-x^2-x+4$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Der Graph einer quadratischen Funktion $p$ verläuft durch $A(-1 \mid -2)$, $B(2 \mid 7)$ und $C(3 \mid 6)$. Keiner der Punkte liegt auf der $y$-Achse. Vervollständige die Rechnung. Trage Vorzeichen mit ein, wo keines vorgegeben ist. Steht vor $a$ oder $b$ keine Zahl, gehört eine $1$ in die Lücke.

- Punkte in $p(x)=ax^2+bx+c$ einsetzen

    $$\begin{aligned}
    \mathrm{I}\;(A):&\quad \luecke[15mm]\,a-\luecke[15mm]\,b+c=\luecke[15mm] \\
    \mathrm{II}\;(B):&\quad \luecke[15mm]\,a+\luecke[15mm]\,b+c=\luecke[15mm] \\
    \mathrm{III}\;(C):&\quad \luecke[15mm]\,a+\luecke[15mm]\,b+c=\luecke[15mm]
    \end{aligned}$$

- Gleichungen voneinander abziehen, damit $c$ wegfällt

    $$\begin{aligned}
    \mathrm{IV}=\mathrm{II}-\mathrm{I}:&\quad \luecke[15mm]\,a+\luecke[15mm]\,b=\luecke[15mm] \\
    \mathrm{V}=\mathrm{III}-\mathrm{II}:&\quad \luecke[15mm]\,a+\luecke[15mm]\,b=\luecke[15mm]
    \end{aligned}$$

- Additionsverfahren: $\mathrm{IV}-3\cdot\mathrm{V}$

    $$\luecke[15mm]\,a=\luecke[15mm] \quad\Rightarrow\quad a=\luecke[15mm]$$

- $a$ in $\mathrm{V}$ einsetzen: $\ b=\luecke[15mm]$. Dann $a$ und $b$ in $\mathrm{I}$ einsetzen: $\ c=\luecke[15mm]$

- Gleichung: $\ p(x)=\luecke[60mm]$

- Probe mit $C$: $\ p(3)=\luecke[60mm]=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
Einsetzen:

$$\begin{aligned}
\mathrm{I}:&\quad a-b+c=-2 \\
\mathrm{II}:&\quad 4a+2b+c=7 \\
\mathrm{III}:&\quad 9a+3b+c=6
\end{aligned}$$

Abziehen:

$$\begin{aligned}
\mathrm{IV}:&\quad 3a+3b=9 \\
\mathrm{V}:&\quad 5a+b=-1
\end{aligned}$$

$\mathrm{IV}-3\cdot\mathrm{V}$ ergibt $-12a=12$, also $a=-1$.

$\mathrm{V}$: $-5+b=-1$, also $b=4$. $\mathrm{I}$: $-1-4+c=-2$, also $c=3$.

$p(x)=-x^2+4x+3$. Probe: $p(3)=-9+12+3=6$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="7" data-raum="10" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
Punkte einsetzen:

$$\begin{aligned}
\mathrm{I}:&\quad 16a-4b+c=19 \\
\mathrm{II}:&\quad 9a+3b+c=-2 \\
\mathrm{III}:&\quad 25a+5b+c=10
\end{aligned}$$

$c$ beseitigen und vereinfachen:

$$\begin{aligned}
\mathrm{IV}=\mathrm{I}-\mathrm{II}:&\quad 7a-7b=21 \quad\Rightarrow\quad a-b=3 \\
\mathrm{V}=\mathrm{III}-\mathrm{II}:&\quad 16a+2b=12 \quad\Rightarrow\quad 8a+b=6
\end{aligned}$$

$\mathrm{IV}+\mathrm{V}$ ergibt $9a=9$, also $a=1$. Aus $\mathrm{IV}$ folgt $b=-2$. Einsetzen in $\mathrm{II}$: $9-6+c=-2$, also $c=-5$.

$f(x)=x^2-2x-5$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-training="12" data-raum="6" data-titel="Aufgabe 7">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
Ansatz $f(x)=a(x+5)(x-2{,}5)$. Punkt $P$ einsetzen:

$$\begin{aligned}
a\cdot(-1+5)\cdot(-1-2{,}5) &= 56 \\
-14a &= 56 \\
a &= -4
\end{aligned}$$

Ausmultiplizieren:

$$\begin{aligned}
f(x) &= -4(x^2+2{,}5x-12{,}5) \\
&= -4x^2-10x+50
\end{aligned}$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-fehler data-raum="3,6,3" data-titel="Aufgabe 8" data-zusatz="Beide gegebenen Punkte erfüllen die gefundene Gleichung. Woran erkennst du trotzdem, dass $S$ nicht der Scheitelpunkt ihres Graphen ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 9</h3>

Gegeben sind die Punkte $A(-1 \mid -5)$, $B(1 \mid 1)$ und $C(4 \mid 10)$.

Setze die Punkte in $f(x)=ax^2+bx+c$ ein und bestimme $a$, $b$ und $c$. Was bedeutet das Ergebnis für die Lage der drei Punkte?

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 9" markdown="1">
Punkte einsetzen:

$$\begin{aligned}
\mathrm{I}:&\quad a-b+c=-5 \\
\mathrm{II}:&\quad a+b+c=1 \\
\mathrm{III}:&\quad 16a+4b+c=10
\end{aligned}$$

$\mathrm{II}-\mathrm{I}$ ergibt $2b=6$, also $b=3$. $\mathrm{III}-\mathrm{II}$ ergibt $15a+3b=9$, also $15a=0$ und $a=0$. Aus $\mathrm{II}$ folgt $c=-2$.

Wegen $a=0$ fällt $x^2$ weg. Die drei Punkte liegen auf der Geraden mit der Gleichung $y=3x-2$, durch sie verläuft keine Parabel.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,4,7,9" data-titel="Abschlusscheck"></div>
</section>
