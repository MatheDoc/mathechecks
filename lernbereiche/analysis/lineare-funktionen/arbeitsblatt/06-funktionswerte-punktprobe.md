---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Funktionswerte, Stellen und Punktprobe"
check_id: analysis__lineare-funktionen__06
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/06-funktionswerte-punktprobe.html
---

<div class="ab-szenario" markdown="1">
Eine lineare Funktion $f(x)=mx+b$ ordnet jeder **Stelle** $x$ einen **Funktionswert** $f(x)$ zu. Am Graphen gehört dazu der Punkt $(x \mid f(x))$: Die $x$-Koordinate ist die Stelle, die $y$-Koordinate der Funktionswert. Das Diagramm zeigt den Graphen von $f(x)=0{,}5x+1$ und drei Punkte $A$, $B$ und $C$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x+1", "beschriftung_x":7, "beschriftung_seite":"oben"}]'
   punkte='[{"x":-4,"y":-1,"text":"A(-4 | -1)","label":"A","label_seite":"rechts_unten"},{"x":-2,"y":2,"text":"B(-2 | 2)","label":"B","label_seite":"oben"},{"x":6,"y":2,"text":"C(6 | 2)","label":"C","label_seite":"rechts_unten"}]'
   xmin=-5 xmax=8 ymin=-2.5 ymax=6 xdtick=1 ydtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies ab: $\quad f(2)=\luecke[15mm]$

b) Lies die Stelle ab, an der der Funktionswert $3$ beträgt: $\quad x=\luecke[15mm]$

c) Kreuze an, wie die Punkte zum Graphen liegen.

<table>
<thead><tr><th>Punkt</th><th style="width:24mm; text-align:center">auf dem Graphen</th><th style="width:24mm; text-align:center">oberhalb</th><th style="width:24mm; text-align:center">unterhalb</th></tr></thead>
<tbody>
<tr><td>$A(-4 \mid -1)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$B(-2 \mid 2)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$C(6 \mid 2)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $f(2)=2$: An der Stelle $x=2$ liegt die Gerade auf der Höhe $2$.

b) $x=4$: Auf der Höhe $3$ liegt die Gerade an der Stelle $4$.

c) $A$ liegt auf dem Graphen ($f(-4)=-1$), $B$ oberhalb (an der Stelle $-2$ liegt die Gerade auf der Höhe $0$), $C$ unterhalb (an der Stelle $6$ liegt die Gerade auf der Höhe $4$).
</div>
</section>

<div class="ab-info" markdown="1">
Ablesen gelingt nur ungefähr und nur im gezeichneten Ausschnitt. Mit der Gleichung beantwortest du dieselben Fragen genau. Lies dabei genau, was gegeben ist: $f(4)$ verlangt, $4$ für $x$ einzusetzen. „$f(x)=4$“ verlangt dagegen die Stelle, an der der Funktionswert $4$ beträgt; dann wird nicht eingesetzt, sondern eine Gleichung gelöst. Ob ein Punkt auf dem Graphen, darüber oder darunter liegt, klärt die **Punktprobe**: Sie vergleicht den Punkt mit der Höhe der Geraden an derselben Stelle.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Funktionswert** $f(x_0)$: $x_0$ in die Funktionsgleichung einsetzen.
- **Stelle** $x$ mit $f(x)=y_0$: die Gleichung $mx+b=y_0$ nach $x$ auflösen, erst die Zahl ohne $x$ auf die andere Seite bringen, dann durch $m$ teilen.
- **Punktprobe** für $P(x_0 \mid y_0)$: $f(x_0)$ berechnen und mit $y_0$ vergleichen.
  - $y_0=f(x_0)$: $P$ liegt auf dem Graphen.
  - $y_0>f(x_0)$: $P$ liegt oberhalb des Graphen.
  - $y_0<f(x_0)$: $P$ liegt unterhalb des Graphen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist $f(x)=2x+6$. Verbinde jede Frage mit dem passenden Ansatz. Ein Ansatz bleibt übrig.

<table class="ab-zuordnung">
<tr><td>(1) Funktionswert an der Stelle $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$2x+6=3$ lösen</td></tr>
<tr><td>(2) Stelle mit dem Funktionswert $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(10)$ berechnen und mit $3$ vergleichen</td></tr>
<tr><td>(3) Lage von $P(3 \mid 10)$ zum Graphen&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(3)=2\cdot 3+6$ berechnen</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$f(3)$ berechnen und mit $10$ vergleichen</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- (1) $f(3)=2\cdot 3+6$ berechnen. Ergebnis: $f(3)=12$.
- (2) $2x+6=3$ lösen. Ergebnis: $x=-1{,}5$.
- (3) $f(3)$ berechnen und mit $10$ vergleichen: Wegen $10<12$ liegt $P$ unterhalb des Graphen.

Übrig bleibt „$f(10)$ berechnen und mit $3$ vergleichen“: Hier wäre die $y$-Koordinate eingesetzt worden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist $f(x)=1{,}5x-3$. Vervollständige die Rechnung.

a) Funktionswert an der Stelle $-4$:

$$f(-4)=1{,}5\cdot(-4)-3=\luecke[15mm]$$

b) Stelle mit $f(x)=9$:

$$
\begin{align*}
1{,}5x-3&=9 \quad | \luecke[15mm]\\
1{,}5x&=\luecke[15mm] \quad | \luecke[20mm]\\
x&=\luecke[15mm]
\end{align*}
$$

c) Punktprobe für $P(-2 \mid -5)$:

$$f(-2)=\luecke[40mm]=\luecke[15mm]$$

Vergleich: $\quad -5 \luecke[15mm] f(-2)$, also liegt $P$ <span class="ab-luecke"></span> des Graphen.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $f(-4)=-6-3=-9$

b) $1{,}5x-3=9 \;\vert +3$, $\;1{,}5x=12 \;\vert \div 1{,}5$, $\;x=8$

c) $f(-2)=1{,}5\cdot(-2)-3=-6$. Wegen $-5>-6$ liegt $P$ oberhalb des Graphen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="2,3,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $f(-3)=-1{,}5\cdot(-3)-3=1{,}5$

b) $-1{,}5x-3=-4{,}5 \;\vert +3$, $\;-1{,}5x=-1{,}5 \;\vert \div(-1{,}5)$, $\;x=1$

c) $f(-4)=-1{,}5\cdot(-4)-3=3$. Wegen $-1<3$ liegt $P$ unterhalb des Graphen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,3" data-titel="Aufgabe 5"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Gegeben ist $f(x)=-2x+6$.

a) Für welche Werte von $c$ liegt der Punkt $Q(1 \mid c)$ unterhalb des Graphen von $f$?

<div class="ab-raum" style="--zeilen:2"></div>

b) Der Punkt $R(a \mid a)$ hat zwei gleiche Koordinaten und liegt auf dem Graphen von $f$. Bestimme $a$.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $f(1)=-2\cdot 1+6=4$. $Q$ liegt unterhalb, wenn $c<4$.

b) Punktprobe mit $x=a$ und $y=a$: $-2a+6=a \;\vert +2a$, $\;6=3a \;\vert \div 3$, $\;a=2$. Also $R(2 \mid 2)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,5,7,6" data-titel="Abschlusscheck"></div>
</section>
