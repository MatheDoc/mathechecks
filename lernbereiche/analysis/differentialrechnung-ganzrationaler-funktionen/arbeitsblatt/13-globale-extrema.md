---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Der größte und der kleinste Wert"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__13
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/13-globale-extrema.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 62mm; margin: -4mm 0 -1mm; }
.ab-info .graph-auto { height: 58mm; margin: -4mm 0; }
.ab-aufgabe .graph-auto { height: 62mm; margin: -4mm 0 -1mm; }
.ab-inhalt table.ab-ausfuelltabelle th, .ab-inhalt table.ab-ausfuelltabelle td { text-align: center; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Handy wird unterwegs benutzt, zwischendurch aufgeladen und danach weiter benutzt. In diesen 6 Stunden wird der Ladestand des Akkus beschrieben durch

$$a(t)=-2t^3+21t^2-60t+90$$

Dabei ist $t$ die Zeit in Stunden (h) und $a(t)$ der Ladestand in Prozent.

{% include graph.html
   funktionen='[{"name":"a(t)", "term":"-2*x^3+21*x^2-60*x+90", "beschriftung_x":3.6, "beschriftung_seite":"links"}]'
   xmin=0 xmax=6 ymin=0 ymax=100 xachse="t in h" yachse="a(t) in %"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wann hängt das Handy am Ladegerät?

<span class="ab-optionen"><span class="ab-kreuz">von $t=0$ bis $t=2$</span><span class="ab-kreuz">von $t=2$ bis $t=5$</span><span class="ab-kreuz">von $t=5$ bis $t=6$</span></span>

b) An welcher Stelle hat der Graph einen Hochpunkt? $\;t=\luecke[15mm]$

c) Zu welchem Zeitpunkt ist der Akku am vollsten? $\;t=\luecke[15mm]$

d) Zu welchem Zeitpunkt ist er am leersten? $\;t=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) von $t=2$ bis $t=5$, denn dort steigt der Ladestand

b) $t=5$

c) $t=0$, denn 90 % ist mehr als die 65 % im Hochpunkt

d) $t=2$
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.15; min-width:0" markdown="1">
Ein lokaler Hochpunkt liegt nur höher als seine Umgebung. Das **globale Maximum** ist der größte Funktionswert auf dem ganzen Definitionsbereich $D$, das **globale Minimum** der kleinste. Beide zusammen heißen globale Extremwerte.

Im Bild ist $f$ auf einem Intervall definiert. Ein globaler Extremwert kann an einer lokalen Extremstelle im Inneren liegen oder am Rand.

Reicht $D$ bis ins Unendliche, kann ein globales Extremum fehlen: Wachsen die Funktionswerte über jede Grenze, gibt es keinen größten.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*(x-3)^3-1.5*(x-3)^2+4", "color":"#4363d8", "beschriftung_x":6.1, "beschriftung_seite":"rechts", "xmin":2.5, "xmax":6.5}]'
   punkte='[
     {"x":6.5,"y":7.0625,"text":"globales Maximum","label":"globales Maximum","label_seite":"links"},
     {"x":3,"y":4,"text":"lokaler Hochpunkt","label":"lokaler Hochpunkt","label_seite":"oben"},
     {"x":5,"y":2,"text":"globales Minimum","label":"globales Minimum","label_seite":"unten"}
   ]'
   xmin=0 xmax=8 ymin=0 ymax=8 xdtick=1
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Kandidaten im Inneren:** $f'(x)=0$ lösen. Nur Lösungen behalten, die in $D$ liegen.
2. **Kandidaten am Rand:** die Randstellen von $D$ dazunehmen.
3. **Funktionswerte berechnen:** jeden Kandidaten in $f$ einsetzen. Die Art der Extremstelle muss man nicht prüfen.
4. **Unbeschränkte Seiten:** Für $x\to\infty$ bzw. $x\to-\infty$ entscheidet der Summand mit der höchsten Potenz, ob $f(x)$ gegen $\infty$ oder $-\infty$ geht.
5. **Vergleichen:** Der größte Wert ist das globale Maximum, der kleinste das globale Minimum. Geht $f(x)$ gegen $\infty$, gibt es kein Maximum, bei $-\infty$ kein Minimum.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Funktion $f(x)=0{,}25x^4-2x^2+3$. Sie wird auf verschiedenen Definitionsbereichen $D$ betrachtet. Gib jeweils alle Stellen an, an denen das globale Maximum bzw. Minimum angenommen wird. Trage einen Strich ein, wenn es keines gibt.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.25*x^4-2*x^2+3", "color":"#4363d8", "beschriftung_x":2.9, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=4 ymin=-2 ymax=7 xdtick=1
%}

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:38mm">$D$</th><th>globales Maximum bei</th><th>globales Minimum bei</th></tr></thead>
<tbody>
<tr><td>$[0;3]$</td><td></td><td></td></tr>
<tr><td>$[-1;1]$</td><td></td><td></td></tr>
<tr><td>$[1;\infty)$</td><td></td><td></td></tr>
<tr><td>$(-\infty;\infty)=\mathbb{R}$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| $D$ | globales Maximum bei | globales Minimum bei |
|---|---|---|
| $[0;3]$ | $x=3$ | $x=2$ |
| $[-1;1]$ | $x=0$ | $x=-1$ und $x=1$ |
| $[1;\infty)$ | – | $x=2$ |
| $(-\infty;\infty)$ | – | $x=-2$ und $x=2$ |

Der kleinste Wert kann an zwei Stellen angenommen werden, dann gehören beide zur Antwort.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}5x^3-1{,}5x^2-12x+5$.

a) Bestimme die globalen Extremwerte auf $D=[-4;3]$. Vervollständige die Rechnung.

Kandidaten im Inneren:

$$
\begin{aligned}
f'(x)=\luecke[60mm]&=0 && \mid :1{,}5\\[2mm]
x^2-\luecke[15mm]\,x-\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Ergebnis: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$. Davon liegt nur $\;x=\luecke[15mm]\;$ in $D$.

Funktionswerte der Kandidaten:

$$
\begin{aligned}
f(-4)&=\luecke[100mm]=\luecke[15mm]\\[2mm]
f(\luecke[15mm])&=\luecke[100mm]=\luecke[15mm]\\[2mm]
f(3)&=\luecke[100mm]=\luecke[15mm]
\end{aligned}
$$

Globales Maximum: $\;\luecke[15mm]\;$ bei $\;x=\luecke[15mm]$

Globales Minimum: $\;\luecke[15mm]\;$ bei $\;x=\luecke[15mm]$

b) Nun ist $D=(-\infty;3]$. Ergänze und gib die globalen Extremwerte an.

Für $x\to-\infty$ entscheidet der Summand $\;\luecke[20mm]$, also gilt $\;f(x)\to\luecke[15mm]$.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Kandidaten im Inneren:

$$
\begin{aligned}
f'(x)=1{,}5x^2-3x-12&=0 && \mid :1{,}5\\
x^2-2x-8&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1^2+8}=1\pm 3$, also $x_1=-2$ und $x_2=4$. Nur $x=-2$ liegt in $D$.

$$
\begin{aligned}
f(-4)&=-32-24+48+5=-3\\
f(-2)&=-4-6+24+5=19\\
f(3)&=13{,}5-13{,}5-36+5=-31
\end{aligned}
$$

Globales Maximum: $19$ bei $x=-2$. Globales Minimum: $-31$ bei $x=3$.

b) Für $x\to-\infty$ entscheidet $0{,}5x^3$, also gilt $f(x)\to-\infty$.

Es gibt kein globales Minimum. Das globale Maximum ist weiterhin $19$ bei $x=-2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="8,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $2(x+4)(x^2+2x+2)=0$, also $x=-4$ oder $x^2+2x+2=0$.

Mit der $pq$-Formel: $x_{1,2}=-1\pm\sqrt{1^2-2}$. Unter der Wurzel steht $-1$, es gibt keine weitere Lösung.

$$
\begin{aligned}
f(-4)&=128-256+160-64+3=-29\\
f(0)&=3
\end{aligned}
$$

Für $x\to-\infty$ entscheidet $0{,}5x^4$, also gilt $f(x)\to\infty$. Das globale Minimum ist $y_{\min}=-29$ bei $x_{\min}=-4$.

b) Das globale Maximum existiert nicht, denn $f(x)$ wächst für $x\to-\infty$ über jede Grenze.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Der Ladestand des Handyakkus wird in den 6 Stunden, in denen das Handy benutzt und zwischendurch geladen wird, beschrieben durch

$$a(t)=-2t^3+21t^2-60t+90$$

Dabei ist $t$ die Zeit in Stunden und $a(t)$ der Ladestand in Prozent.

a) Berechne den höchsten und den niedrigsten Ladestand in den 6 Stunden.

<div class="ab-raum" style="--zeilen:9"></div>

b) Wie verhält sich $a(t)$ für $t\to\infty$? Warum passt die Funktion nur auf einem begrenzten Zeitraum zum Akku?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Kandidaten im Inneren von $D=[0;6]$:

$$
\begin{aligned}
a'(t)=-6t^2+42t-60&=0 && \mid :(-6)\\
t^2-7t+10&=0
\end{aligned}
$$

Mit der $pq$-Formel: $t_{1,2}=3{,}5\pm\sqrt{3{,}5^2-10}=3{,}5\pm 1{,}5$, also $t_1=2$ und $t_2=5$.

$$
\begin{aligned}
a(0)&=90\\
a(2)&=-16+84-120+90=38\\
a(5)&=-250+525-300+90=65\\
a(6)&=-432+756-360+90=54
\end{aligned}
$$

Der höchste Ladestand ist 90 % zu Beginn, der niedrigste 38 % nach 2 Stunden.

b) Für $t\to\infty$ entscheidet $-2t^3$, also gilt $a(t)\to-\infty$. Ein Ladestand kann aber nicht unter 0 % fallen, deshalb passt die Funktion nur auf einem begrenzten Zeitraum.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 6" data-zusatz="Wie verläuft der Graph rechts vom Tiefpunkt, und warum hätte das misstrauisch machen müssen?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Die Funktion $f(x)=0{,}5x^2-3x+2$ wird auf dem Intervall $D=[0;b]$ betrachtet. Dabei steht $b$ für eine beliebige positive Zahl. Für welche Werte von $b$ wird das globale Maximum am rechten Rand angenommen? Begründe.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
$f'(x)=x-3=0$ liefert $x=3$. Der Graph ist eine nach oben geöffnete Parabel, bei $x=3$ liegt also ein Tiefpunkt. Das Maximum wird deshalb an einem der Ränder angenommen.

Am rechten Rand liegt es, wenn $f(b)\ge f(0)=2$ gilt. Gleichheit gilt für

$$
\begin{aligned}
0{,}5b^2-3b+2&=2\\
b\cdot(0{,}5b-3)&=0
\end{aligned}
$$

Das ergibt $b=0$ oder $b=6$. Für $b>6$ ist $f(b)>2$, das Maximum liegt dann am rechten Rand. Für $b=6$ wird es an beiden Rändern angenommen, für $0<b<6$ nur bei $x=0$.

Das globale Maximum wird also für $b\ge 6$ am rechten Rand angenommen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,5,7" data-titel="Abschlusscheck"></div>
</section>
