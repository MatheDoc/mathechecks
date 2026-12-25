---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Extrempunkte berechnen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__07
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/07-extremstellen-bestimmen.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 56mm; margin: -5mm 0 0; }
.ab-info .graph-auto { height: 62mm; margin: -4mm 0; }
.ab-inhalt .ab-knapp { margin: 2mm 0 0; }
.ab-inhalt .ab-ueberblick h3 { margin-bottom: -1mm; }
.ab-inhalt .ab-knapp h3 + p { margin-top: -2mm; }
.ab-inhalt table.ab-ausfuelltabelle tr > :first-child { width: auto; text-align: center; }
.ab-inhalt table.ab-ausfuelltabelle th { text-align: center; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Nach starkem Regen steigt der Wasserstand eines Bachs und geht später wieder zurück. In den ersten 12 Stunden wird er beschrieben durch

$$w(t)=-0{,}5t^3+6t^2+80$$

Dabei ist $t$ die Zeit in Stunden (h) nach Beginn der Messung und $w(t)$ der Wasserstand in cm. Für den Hochwasserschutz ist wichtig, wann das Wasser am höchsten steht.

{% include graph.html
   funktionen='[{"name":"w(t)", "term":"-0.5*x^3+6*x^2+80", "beschriftung_x":3.4, "beschriftung_seite":"links"}]'
   xmin=0 xmax=12 ymin=0 ymax=240 xachse="t in h" yachse="w(t) in cm"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies den Hochpunkt ungefähr ab: Das Wasser steht nach etwa <span class="ab-luecke"></span> Stunden am höchsten, und zwar etwa <span class="ab-luecke"></span> cm hoch.

b) Welche Steigung hat der Graph im Hochpunkt? <span class="ab-optionen"><span class="ab-kreuz">negativ</span><span class="ab-kreuz">null</span><span class="ab-kreuz">positiv</span></span>

c) Wie ist der Graph rund um den Hochpunkt gekrümmt? <span class="ab-optionen"><span class="ab-kreuz">linksgekrümmt</span><span class="ab-kreuz">rechtsgekrümmt</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) nach etwa 8 Stunden, etwa 210 cm hoch

b) null, denn die Tangente verläuft dort waagrecht

c) rechtsgekrümmt, denn er beschreibt eine Rechtskurve
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.25; min-width:0" markdown="1">
Ein **Hochpunkt** liegt höher als alle Punkte in seiner Umgebung, ein **Tiefpunkt** tiefer. Diese **Extrempunkte** lassen sich am Graphen nur ungefähr ablesen, mit den Ableitungen aber genau berechnen.

An einer Extremstelle $x_0$ ist die Tangente waagrecht. Deshalb muss $f'(x_0)=0$ gelten. Das ist die **notwendige Bedingung**. Sie liefert aber nur Kandidaten, denn auch ein Sattelpunkt (Wendepunkt mit waagrechter Tangente) erfüllt sie.

Entscheidend ist die Krümmung, und die zeigt das Vorzeichen der zweiten Ableitung. Gilt $f'(x_0)=0$ und ist $f^{\prime\prime}(x_0)$ positiv oder negativ, liegt sicher ein Extrempunkt vor. Das ist die **hinreichende Bedingung**. Bei $f^{\prime\prime}(x_0)=0$ ist noch nichts entschieden.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "color":"#4363d8", "beschriftung_x":4.3, "beschriftung_seite":"links"}]'
   punkte='[
     {"x":1,"y":4,"text":"H","label":"H(1 | 4)","label_seite":"oben"},
     {"x":3,"y":0,"text":"T","label":"T(3 | 0)","label_seite":"unten"}
   ]'
   xmin=-1 xmax=5 ymin=-2 ymax=7
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ableiten:** $f'(x)$ und $f^{\prime\prime}(x)$ bestimmen.
2. **Notwendige Bedingung:** $f'(x)=0$ lösen. Linear: nach $x$ auflösen. Quadratisch: $x$ ausklammern, wenn es in jedem Summanden steht, sonst durch den Faktor vor $x^2$ teilen, dann $pq$-Formel. Fehlt das Glied mit $x$, nach $x^2$ auflösen und die Wurzel ziehen.
3. **Hinreichende Bedingung:** Jede Lösung $x_0$ in $f^{\prime\prime}$ einsetzen. Bei $f^{\prime\prime}(x_0)<0$ ist der Graph dort rechtsgekrümmt: Hochpunkt. Bei $f^{\prime\prime}(x_0)>0$ ist er linksgekrümmt: Tiefpunkt.
4. **$y$-Koordinate:** Jede Extremstelle in $f$ einsetzen und die Punkte $H$ und $T$ angeben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe ab-knapp" markdown="1">
<h3>Aufgabe 2</h3>

Vier Funktionen, je eine Stelle $x_0$: Gib den Extrempunkt $H(\ldots)$ bzw. $T(\ldots)$ an oder schreibe „keiner“.

<table class="ab-ausfuelltabelle">
<thead><tr><th>$x_0$</th><th>$f(x_0)$</th><th>$f'(x_0)$</th><th>$f^{\prime\prime}(x_0)$</th><th style="width:60mm">Extrempunkt</th></tr></thead>
<tbody>
<tr><td>$-4$</td><td style="text-align:center">$2$</td><td style="text-align:center">$0$</td><td style="text-align:center">$-0{,}5$</td><td></td></tr>
<tr><td>$6$</td><td style="text-align:center">$5$</td><td style="text-align:center">$0$</td><td style="text-align:center">$1{,}5$</td><td></td></tr>
<tr><td>$1$</td><td style="text-align:center">$0$</td><td style="text-align:center">$2$</td><td style="text-align:center">$-3$</td><td></td></tr>
<tr><td>$0$</td><td style="text-align:center">$-3$</td><td style="text-align:center">$0$</td><td style="text-align:center">$-4$</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $x_0=-4$: $H(-4\mid 2)$
- $x_0=6$: $T(6\mid 5)$
- $x_0=1$: keiner, denn $f'(1)=2\neq 0$. Die notwendige Bedingung ist nicht erfüllt.
- $x_0=0$: $H(0\mid -3)$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}2x^3-2{,}1x^2+6x-1$. Vervollständige die Berechnung der Extrempunkte.

Notwendige Bedingung:

$$
\begin{aligned}
f'(x)&=\luecke[60mm]\\[2mm]
\luecke[60mm]&=0 && \mid :\luecke[15mm]\\[2mm]
x^2-\luecke[15mm]\,x+\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Kandidaten: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$

Hinreichende Bedingung (vor der $0$ fehlt $<$ oder $>$):

$$
\begin{aligned}
f^{\prime\prime}(x)&=\luecke[40mm]\\[2mm]
f^{\prime\prime}(x_1)&=\luecke[40mm]=\luecke[15mm]\;\luecke[10mm]\;0\quad\Rightarrow\quad\luecke[42mm]\\[2mm]
f^{\prime\prime}(x_2)&=\luecke[40mm]=\luecke[15mm]\;\luecke[10mm]\;0\quad\Rightarrow\quad\luecke[42mm]
\end{aligned}
$$

Zugehörige $y$-Werte:

$$
\begin{aligned}
f(x_1)&=\luecke[90mm]=\luecke[15mm]\\[2mm]
f(x_2)&=\luecke[90mm]=\luecke[15mm]
\end{aligned}
$$

Ergebnis: $\;H(\luecke[15mm] \mid \luecke[15mm])\;$ und $\;T(\luecke[15mm] \mid \luecke[15mm])$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Notwendige Bedingung:

$$
\begin{aligned}
f'(x)&=0{,}6x^2-4{,}2x+6\\
0{,}6x^2-4{,}2x+6&=0 && \mid :0{,}6\\
x^2-7x+10&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=3{,}5\pm\sqrt{3{,}5^2-10}=3{,}5\pm 1{,}5$, also $x_1=2$ und $x_2=5$.

Hinreichende Bedingung:

$$
\begin{aligned}
f^{\prime\prime}(x)&=1{,}2x-4{,}2\\
f^{\prime\prime}(2)&=1{,}2\cdot 2-4{,}2=-1{,}8<0\quad\Rightarrow\quad\text{Hochpunkt}\\
f^{\prime\prime}(5)&=1{,}2\cdot 5-4{,}2=1{,}8>0\quad\Rightarrow\quad\text{Tiefpunkt}
\end{aligned}
$$

Zugehörige $y$-Werte:

$$
\begin{aligned}
f(2)&=0{,}2\cdot 2^3-2{,}1\cdot 2^2+6\cdot 2-1=1{,}6-8{,}4+12-1=4{,}2\\
f(5)&=0{,}2\cdot 5^3-2{,}1\cdot 5^2+6\cdot 5-1=25-52{,}5+30-1=1{,}5
\end{aligned}
$$

Ergebnis: $H(2\mid 4{,}2)$ und $T(5\mid 1{,}5)$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="4" data-raum="3,2,1,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) $f'(x)=0{,}5x+2$. Aus $0{,}5x+2=0$ folgt $x_1=-4$. Eine zweite Stelle existiert nicht.

b) $f^{\prime\prime}(x)=0{,}5$, also $f^{\prime\prime}(-4)=0{,}5>0$: Tiefpunkt. $f^{\prime\prime}(x_2)$ existiert nicht, Art: keine.

c) existiert nicht

d) $f(-4)=0{,}25\cdot(-4)^2+2\cdot(-4)-6=4-8-6=-10$, also $T(-4\mid -10)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="11" data-raum="6,3,2,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
a)

$$
\begin{aligned}
f'(x)&=-3x^2-3x+18\\
-3x^2-3x+18&=0 && \mid :(-3)\\
x^2+x-6&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=-0{,}5\pm\sqrt{0{,}5^2+6}=-0{,}5\pm 2{,}5$, also $x_1=-3$ und $x_2=2$.

b) $f^{\prime\prime}(x)=-6x-3$

$f^{\prime\prime}(-3)=18-3=15>0$: Tiefpunkt

$f^{\prime\prime}(2)=-12-3=-15<0$: Hochpunkt

c) $f(2)=-2^3-1{,}5\cdot 2^2+18\cdot 2+1=-8-6+36+1=23$, also $H(2\mid 23)$

d) $f(-3)=-(-3)^3-1{,}5\cdot(-3)^2+18\cdot(-3)+1=27-13{,}5-54+1=-39{,}5$, also $T(-3\mid -39{,}5)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Der Wasserstand des Bachs nach starkem Regen wird für $0\le t\le 12$ beschrieben durch

$$w(t)=-0{,}5t^3+6t^2+80$$

Dabei ist $t$ die Zeit in Stunden nach Beginn der Messung und $w(t)$ der Wasserstand in cm.

Berechne den Hochpunkt des Graphen von $w$. Wann steht das Wasser am höchsten und wie hoch steht es dann?

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Notwendige Bedingung:

$$
\begin{aligned}
w'(t)&=-1{,}5t^2+12t\\
-1{,}5t^2+12t&=0\\
t\cdot(-1{,}5t+12)&=0
\end{aligned}
$$

Also gilt $t_1=0$ oder $-1{,}5t+12=0$, das ergibt $t_2=8$.

Hinreichende Bedingung: $w^{\prime\prime}(t)=-3t+12$

$w^{\prime\prime}(0)=12>0$: Tiefpunkt

$w^{\prime\prime}(8)=-24+12=-12<0$: Hochpunkt

$y$-Koordinate: $w(8)=-0{,}5\cdot 8^3+6\cdot 8^2+80=-256+384+80=208$, also $H(8\mid 208)$

Vergleich mit dem Rand: $w(0)=80$ und $w(12)=-864+864+80=80$ sind kleiner als $208$.

Das Wasser steht nach 8 Stunden am höchsten, und zwar 208 cm hoch.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Ergebnis erkennen können, dass es nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=0{,}5x^2-kx+8$. Dabei steht $k$ für eine beliebige Zahl.

a) Berechne den Extrempunkt des Graphen von $f$. Seine Koordinaten hängen von $k$ ab.

<div class="ab-raum" style="--zeilen:5"></div>

b) Für welche Werte von $k$ liegt der Extrempunkt auf der $x$-Achse?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $f'(x)=x-k$. Aus $x-k=0$ folgt $x=k$.

$f^{\prime\prime}(x)=1$, also $f^{\prime\prime}(k)=1>0$: Tiefpunkt

$f(k)=0{,}5k^2-k\cdot k+8=-0{,}5k^2+8$, also $T(k\mid -0{,}5k^2+8)$

b) Auf der $x$-Achse ist die $y$-Koordinate $0$. Aus $-0{,}5k^2+8=0$ folgt $k^2=16$, also $k=-4$ oder $k=4$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,6,7,8" data-titel="Abschlusscheck"></div>
</section>
