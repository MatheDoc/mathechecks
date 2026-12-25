---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Monotonieintervalle bestimmen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__08
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/08-monotonieintervalle.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 54mm; margin: -5mm 0 0; }
.ab-info .graph-auto { height: 60mm; margin: -4mm 0; }
.ab-inhalt table.ab-ausfuelltabelle th, .ab-inhalt table.ab-ausfuelltabelle td { text-align: center; }
.ab-inhalt table.ab-ausfuelltabelle tr > :first-child { width: auto; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
.ab-inhalt table.ab-ausfuelltabelle { margin-top: 1mm; margin-bottom: 1mm; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** In einem Gewächshaus wird einen halben Tag lang die Temperatur gemessen, von 4 Uhr morgens bis 16 Uhr. Sie wird beschrieben durch

$$g(t)=-0{,}1t^3+1{,}8t^2-6t+15$$

Dabei ist $t$ die Zeit in Stunden (h) nach 4 Uhr und $g(t)$ die Temperatur in °C.

{% include graph.html
   funktionen='[{"name":"g(t)", "term":"-0.1*x^3+1.8*x^2-6*x+15", "beschriftung_x":6, "beschriftung_seite":"links"}]'
   xmin=0 xmax=12 ymin=0 ymax=40 xachse="t in h" yachse="g(t) in °C"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies ungefähr ab: Die Temperatur fällt bis $t=$ <span class="ab-luecke"></span>, steigt bis $t=$ <span class="ab-luecke"></span> und fällt dann wieder.

b) Um wie viel Uhr ist es am wärmsten? <span class="ab-optionen"><span class="ab-kreuz">10 Uhr</span><span class="ab-kreuz">12 Uhr</span><span class="ab-kreuz">14 Uhr</span><span class="ab-kreuz">16 Uhr</span></span>

c) Welches Vorzeichen hat die Steigung des Graphen bei $t=6$? <span class="ab-optionen"><span class="ab-kreuz">negativ</span><span class="ab-kreuz">positiv</span></span>

d) Welche Steigung hat der Graph im Hochpunkt und im Tiefpunkt? <span class="ab-luecke"></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) bis etwa $t=2$, dann bis etwa $t=10$

b) um 14 Uhr, denn $t=10$ bedeutet 10 Stunden nach 4 Uhr

c) positiv, denn der Graph steigt dort

d) in beiden Punkten $0$, denn die Tangente ist dort waagrecht
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.6; min-width:0" markdown="1">
Eine Funktion heißt auf einem Intervall **streng monoton wachsend**, wenn ihr Graph dort durchgehend steigt, und **streng monoton fallend**, wenn er durchgehend fällt. Ob er steigt oder fällt, zeigt das Vorzeichen der Ableitung $f'$.

Dieses Vorzeichen kann nur an den Nullstellen von $f'$ wechseln. Deshalb genügt in jedem Intervall dazwischen eine einzige Teststelle.

Intervalle schreibt man mit Klammern, z. B. $[1;3]$ für alle Zahlen von $1$ bis $3$. Die eckige Klammer bedeutet: Die Grenze gehört dazu. Das ist hier erlaubt, obwohl dort $f'(x)=0$ gilt, denn eine einzelne Stelle mit der Steigung $0$ unterbricht das Steigen oder Fallen nicht. Bei $-\infty$ und $\infty$ steht immer eine runde Klammer.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "color":"#4363d8", "beschriftung_x":4.3, "beschriftung_seite":"links"}]'
   punkte='[
     {"x":1,"y":4,"text":"x = 1","label":"x = 1","label_seite":"rechts"},
     {"x":3,"y":0,"text":"x = 3","label":"x = 3","label_seite":"unten"}
   ]'
   xmin=-1 xmax=5 ymin=-2 ymax=7
%}
<p style="text-align:center; margin:0">wachsend auf $(-\infty;1]$ und $[3;\infty)$,<br>fallend auf $[1;3]$</p>
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ableiten:** $f'(x)$ bestimmen.
2. **Nullstellen von $f'$:** $f'(x)=0$ lösen. Die Lösungen zerlegen die Zahlengerade in Intervalle.
3. **Vorzeichen prüfen:** In jedem Intervall eine Teststelle wählen (keine Nullstelle von $f'$) und in $f'$ einsetzen.
4. **Folgern:** Bei $f'(x)>0$ ist $f$ dort streng monoton wachsend, bei $f'(x)<0$ streng monoton fallend.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Von drei Funktionen sind alle Nullstellen von $f'$ und einige Werte von $f'$ bekannt. Gib die größtmöglichen Intervalle an, auf denen $f$ streng monoton wachsend bzw. fallend ist.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:27mm">Nullstellen von $f'$</th><th style="width:36mm">Werte von $f'$</th><th>wachsend auf</th><th>fallend auf</th></tr></thead>
<tbody>
<tr><td>$3$</td><td>$f'(0)=6$<br>$f'(4)=-2$</td><td></td><td></td></tr>
<tr><td>$-2$ und $5$</td><td>$f'(-4)=9$<br>$f'(0)=-5$<br>$f'(6)=4$</td><td></td><td></td></tr>
<tr><td>$-4$ und $0$</td><td>$f'(-5)=-5$<br>$f'(-1)=3$<br>$f'(1)=-5$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Nullstelle $3$: wachsend auf $(-\infty;3]$, fallend auf $[3;\infty)$
- Nullstellen $-2$ und $5$: wachsend auf $(-\infty;-2]$ und $[5;\infty)$, fallend auf $[-2;5]$
- Nullstellen $-4$ und $0$: wachsend auf $[-4;0]$, fallend auf $(-\infty;-4]$ und $[0;\infty)$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}2x^3-0{,}3x^2-7{,}2x+4$. Vervollständige die Bestimmung der Monotonieintervalle.

Nullstellen von $f'$ bestimmen:

$$
\begin{aligned}
f'(x)&=\luecke[60mm]\\[2mm]
\luecke[60mm]&=0 && \mid :\luecke[15mm]\\[2mm]
x^2-x-\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Nullstellen: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$

Vorzeichen von $f'$ prüfen:

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:34mm">Intervall</th><td></td><td></td><td></td></tr>
<tr><th>Teststelle</th><td></td><td></td><td></td></tr>
<tr><th>Wert von $f'(x)$</th><td></td><td></td><td></td></tr>
<tr><th>Vorzeichen</th><td></td><td></td><td></td></tr>
<tr><th>Folgerung</th><td></td><td></td><td></td></tr>
</tbody>
</table>

Ergebnis: $f$ ist streng monoton wachsend auf $\;\luecke[55mm]\;$ und streng monoton fallend auf $\;\luecke[55mm]$.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f'(x)&=0{,}6x^2-0{,}6x-7{,}2\\
0{,}6x^2-0{,}6x-7{,}2&=0 && \mid :0{,}6\\
x^2-x-12&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=0{,}5\pm\sqrt{0{,}5^2+12}=0{,}5\pm 3{,}5$, also $x_1=-3$ und $x_2=4$.

| Intervall | $(-\infty;-3]$ | $[-3;4]$ | $[4;\infty)$ |
|---|---|---|---|
| Teststelle (z. B.) | $x=-4$ | $x=0$ | $x=5$ |
| Wert von $f'(x)$ | $4{,}8$ | $-7{,}2$ | $4{,}8$ |
| Vorzeichen | $+$ | $-$ | $+$ |
| Folgerung | wachsend | fallend | wachsend |

Ergebnis: $f$ ist streng monoton wachsend auf $(-\infty;-3]$ und $[4;\infty)$, streng monoton fallend auf $[-3;4]$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-raum="4,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$f'(x)=0{,}8x-4$. Aus $0{,}8x-4=0$ folgt $x=5$.

Teststellen: $f'(0)=-4<0$ und $f'(6)=4{,}8-4=0{,}8>0$

a) $I_1=(-\infty;5]$, $I_2$ existiert nicht

b) $I_1=[5;\infty)$, $I_2$ existiert nicht
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="7,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
$$
\begin{aligned}
f'(x)&=-0{,}3x^2-1{,}2x\\
-0{,}3x^2-1{,}2x&=0\\
x\cdot(-0{,}3x-1{,}2)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $-0{,}3x-1{,}2=0$, das ergibt $x=-4$.

Teststellen:

$$
\begin{aligned}
f'(-5)&=-0{,}3\cdot(-5)^2-1{,}2\cdot(-5)=-7{,}5+6=-1{,}5<0\\
f'(-1)&=-0{,}3\cdot(-1)^2-1{,}2\cdot(-1)=-0{,}3+1{,}2=0{,}9>0\\
f'(1)&=-0{,}3\cdot 1^2-1{,}2\cdot 1=-0{,}3-1{,}2=-1{,}5<0
\end{aligned}
$$

a) $I_1=(-\infty;-4]$, $I_2=[0;\infty)$

b) $I_1=[-4;0]$, $I_2$ existiert nicht
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Die Temperatur im Gewächshaus wird für $0\le t\le 12$ beschrieben durch

$$g(t)=-0{,}1t^3+1{,}8t^2-6t+15$$

Dabei ist $t$ die Zeit in Stunden nach 4 Uhr und $g(t)$ die Temperatur in °C.

Berechne, in welchen Zeiträumen die Temperatur steigt und in welchen sie fällt. Gib die Zeiträume auch als Uhrzeiten an.

<div class="ab-raum" style="--zeilen:11"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
$$
\begin{aligned}
g'(t)&=-0{,}3t^2+3{,}6t-6\\
-0{,}3t^2+3{,}6t-6&=0 && \mid :(-0{,}3)\\
t^2-12t+20&=0
\end{aligned}
$$

Mit der $pq$-Formel: $t_{1,2}=6\pm\sqrt{6^2-20}=6\pm 4$, also $t_1=2$ und $t_2=10$.

Teststellen:

$$
\begin{aligned}
g'(0)&=-6<0\\
g'(5)&=-7{,}5+18-6=4{,}5>0\\
g'(11)&=-36{,}3+39{,}6-6=-2{,}7<0
\end{aligned}
$$

$g$ ist streng monoton fallend auf $[0;2]$ und $[10;12]$ und streng monoton wachsend auf $[2;10]$. Weil nur von $t=0$ bis $t=12$ gemessen wird, enden die äußeren Intervalle dort.

Die Temperatur fällt von 4 Uhr bis 6 Uhr, steigt von 6 Uhr bis 14 Uhr und fällt von 14 Uhr bis 16 Uhr.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Ergebnis erkennen können, dass es nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=x^3+kx$. Dabei steht $k$ für eine beliebige Zahl.

a) Bestimme die Monotonieintervalle für $k=-12$.

<div class="ab-raum" style="--zeilen:6"></div>

b) Begründe: Für jede positive Zahl $k$ ist $f$ überall streng monoton wachsend.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $f'(x)=3x^2-12$. Aus $3x^2-12=0$ folgt $x^2=4$, also $x_1=-2$ und $x_2=2$.

Teststellen: $f'(-3)=15>0$, $f'(0)=-12<0$, $f'(3)=15>0$

$f$ ist streng monoton wachsend auf $(-\infty;-2]$ und $[2;\infty)$ und streng monoton fallend auf $[-2;2]$.

b) $f'(x)=3x^2+k$. Weil $3x^2$ nie negativ ist und $k$ positiv ist, gilt $f'(x)>0$ für alle $x$. Es gibt keine Nullstelle von $f'$ und nur ein einziges Intervall $(-\infty;\infty)$, auf dem $f$ streng monoton wachsend ist.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,5,7,9" data-titel="Abschlusscheck"></div>
</section>
