---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Gleichung einer linearen Funktion aus zwei Punkten"
check_id: analysis__lineare-funktionen__05
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/05-gleichung-aus-punkten.html
---

<div class="ab-szenario" markdown="1">
Eine lineare Funktion hat die Gleichung $f(x)=mx+b$. Die **Steigung** $m$ gibt an, um wie viel sich der Funktionswert ändert, wenn $x$ um 1 wächst. Der **$y$-Achsenabschnitt** $b$ ist der Funktionswert an der Stelle $x=0$. Ist der Graph gezeichnet, liest du $b$ an der $y$-Achse ab und $m$ an einem Steigungsdreieck: $m=\frac{\Delta y}{\Delta x}$, Änderung nach oben geteilt durch Änderung nach rechts. Oft ist aber kein Graph gegeben, sondern nur zwei Punkte mit ihren Koordinaten.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph von $f(x)=4x-3$ schneidet die $y$-Achse bei $-3$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wächst $x$ um 2, wächst der Funktionswert von $f(x)=4x-3$ um 4.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Punkt $(2 \mid 5)$ liegt auf dem Graphen von $f(x)=4x-3$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ein Steigungsdreieck muss genau 1 Einheit breit sein.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine fallende Gerade hat eine negative Steigung.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $f(0)=4\cdot 0-3=-3$.
2. Falsch: Je Einheit in $x$ wächst der Funktionswert um $m=4$, bei 2 Einheiten also um 8.
3. Richtig: $f(2)=4\cdot 2-3=5$. Der Punkt erfüllt die Gleichung.
4. Falsch: Jedes Steigungsdreieck an der Geraden liefert dieselbe Steigung $\frac{\Delta y}{\Delta x}$.
5. Richtig: Geht es nach rechts nach unten, ist $\Delta y$ negativ und damit auch $m$.
</div>
</section>

<div class="ab-info" markdown="1">
Durch zwei verschiedene Punkte verläuft genau eine Gerade. Zwei Punkte $P_1(x_1 \mid y_1)$ und $P_2(x_2 \mid y_2)$ legen deshalb die Funktionsgleichung fest, auch ohne Zeichnung. Die beiden Punkte sind die Ecken eines Steigungsdreiecks, dessen Breite und Höhe du aus den Koordinaten berechnest. Ist $m$ bekannt, fehlt nur noch $b$. Dafür nutzt du: Jeder Punkt der Geraden erfüllt die Gleichung $y=mx+b$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Gerade verläuft durch die Punkte $P_1(1 \mid 2)$ und $P_2(5 \mid 8)$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"1.5*x+0.5", "beschriftung_x":6.2, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":1,"y":2,"text":"P1(1 | 2)","label":"P<sub>1</sub>(1 | 2)","label_seite":"rechts_unten"},{"x":5,"y":8,"text":"P2(5 | 8)","label":"P<sub>2</sub>(5 | 8)","label_seite":"links"}]'
   xmin=-1 xmax=7 ymin=0 ymax=10 xdtick=1 ydtick=1
%}

a) Zeichne das Steigungsdreieck zwischen $P_1$ und $P_2$ ein. Lies ab:

$$\Delta x=\luecke[15mm] \qquad \Delta y=\luecke[15mm] \qquad m=\luecke[20mm]$$

b) Berechne $\Delta x$ und $\Delta y$ aus den Koordinaten der beiden Punkte, ohne abzulesen.

$$\Delta x=5-\luecke[15mm]=\luecke[15mm] \qquad \Delta y=\luecke[15mm]-\luecke[15mm]=\luecke[15mm]$$

Ergänze allgemein für zwei Punkte $P_1(x_1 \mid y_1)$ und $P_2(x_2 \mid y_2)$:

$$\Delta x=\luecke[25mm] \qquad \Delta y=\luecke[25mm]$$

c) Rechne mit vertauschten Rollen, also mit $\frac{2-8}{1-5}$. Was fällt dir auf?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $\Delta x=4$, $\Delta y=6$, $m=\frac{6}{4}=1{,}5$

b) $\Delta x=5-1=4$, $\Delta y=8-2=6$. Allgemein: $\Delta x=x_2-x_1$ und $\Delta y=y_2-y_1$, also $m=\frac{y_2-y_1}{x_2-x_1}$.

c) $\frac{2-8}{1-5}=\frac{-6}{-4}=1{,}5$: dieselbe Steigung. Es ist gleich, welcher Punkt vorn steht, solange es im Zähler und im Nenner derselbe ist.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Steigung** berechnen: $m=\frac{y_2-y_1}{x_2-x_1}$. Im Zähler stehen die $y$-Werte, und oben wie unten steht derselbe Punkt vorn.
2. **$y$-Achsenabschnitt** berechnen: $m$ und die Koordinaten eines der beiden Punkte in $y=mx+b$ einsetzen und nach $b$ auflösen.
3. **Funktionsgleichung** $f(x)=mx+b$ angeben. Zur Kontrolle den anderen Punkt einsetzen.

Sind statt zweier Punkte ein Punkt und die Steigung gegeben, entfällt Schritt 1.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Punkte $P_1(-2 \mid 5)$ und $P_2(4 \mid 2)$ liegen auf dem Graphen einer linearen Funktion $f$. Vervollständige die Rechnung.

Steigung:

$$y_2-y_1=2-5=\luecke[15mm] \qquad x_2-x_1=\luecke[30mm]=\luecke[15mm] \qquad m=\luecke[20mm]$$

$y$-Achsenabschnitt mit $P_1$:

$$
\begin{align*}
5&=\luecke[20mm]\cdot(-2)+b\\
5&=\luecke[15mm]+b \quad | \luecke[15mm]\\
b&=\luecke[15mm]
\end{align*}
$$

Funktionsgleichung: $\quad f(x)=\luecke[40mm]$

Kontrolle mit $P_2$: $\quad f(4)=\luecke[50mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$m=\frac{2-5}{4-(-2)}=\frac{-3}{6}=-0{,}5$

$5=-0{,}5\cdot(-2)+b$, also $5=1+b$ und $b=4$.

$f(x)=-0{,}5x+4$. Kontrolle: $f(4)=-0{,}5\cdot 4+4=2$, das ist der $y$-Wert von $P_2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
$m=\frac{-4-8}{-1-3}=\frac{-12}{-4}=3$

$8=3\cdot 3+b$, also $8=9+b$ und $b=-1$.

$f(x)=3x-1$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="19" data-raum="4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
$-2=1{,}25\cdot(-8)+b$, also $-2=-10+b$ und $b=8$.

$f(x)=1{,}25x+8$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="10" data-raum="5" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$m=\frac{1-(-6)}{4-8}=\frac{7}{-4}=-1{,}75$

$-6=-1{,}75\cdot 8+b$, also $-6=-14+b$ und $b=8$.

$f(x)=-1{,}75x+8$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Steigung nicht negativ sein kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

a) Die Gerade durch $P_1(-1 \mid 2)$ und $P_2(3 \mid a)$ hat die Steigung $m=-1{,}5$. Bestimme $a$.

<div class="ab-raum" style="--zeilen:4"></div>

b) Begründe, warum es keine lineare Funktion gibt, deren Graph durch die Punkte $(2 \mid 3)$ und $(2 \mid 7)$ verläuft.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $\frac{a-2}{3-(-1)}=-1{,}5$, also $\frac{a-2}{4}=-1{,}5$, $a-2=-6$ und $a=-4$.

b) Beide Punkte haben denselben $x$-Wert. In der Steigungsformel stünde im Nenner $2-2=0$, und durch $0$ kann man nicht teilen. Die Punkte liegen senkrecht übereinander; eine senkrechte Gerade ist kein Graph einer Funktion, weil zur Stelle $x=2$ zwei Funktionswerte gehören würden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,4,6" data-titel="Abschlusscheck"></div>
</section>
