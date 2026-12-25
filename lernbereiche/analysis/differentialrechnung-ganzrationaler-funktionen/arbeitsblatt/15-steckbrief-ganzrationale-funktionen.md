---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Von Eigenschaften zur Funktionsgleichung"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__15
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/15-steckbrief-ganzrationale-funktionen.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 60mm; margin: -4mm 0 -1mm; }
.ab-info .graph-auto { height: 56mm; margin: -4mm 0; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 1mm; padding-bottom: 1mm; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Aufzug fährt in 10 Sekunden vom Erdgeschoss in ein 20 m höher gelegenes Stockwerk. Die Fahrt beginnt und endet im Stillstand. Die Höhe $h(t)$ in Metern (m) hängt von der Zeit $t$ in Sekunden (s) ab und lässt sich durch eine ganzrationale Funktion dritten Grades beschreiben. Ihre Gleichung ist noch nicht bekannt.

{% include graph.html
   funktionen='[{"name":"h(t)", "term":"-0.04*x^3+0.6*x^2", "beschriftung_x":6, "beschriftung_seite":"links"}]'
   xmin=0 xmax=10 ymin=0 ymax=25 xachse="t in s" yachse="h(t) in m"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) In welcher Höhe ist der Aufzug ungefähr nach 5 Sekunden? $\;\luecke[15mm]$ m

b) Welche Steigung hat der Graph? $\;$ bei $t=0$: $\luecke[15mm]\;$ bei $t=10$: $\luecke[15mm]$

c) Wann fährt der Aufzug am schnellsten? <span class="ab-optionen"><span class="ab-kreuz">am Anfang</span><span class="ab-kreuz">etwa in der Mitte</span><span class="ab-kreuz">am Ende</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) 10 m

b) jeweils $0$, denn im Stillstand ändert sich die Höhe nicht

c) etwa in der Mitte, dort ist der Graph am steilsten
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Bei einer **Steckbriefaufgabe** sind Eigenschaften eines Graphen bekannt, und die Funktionsgleichung ist gesucht. Unbekannt sind die Koeffizienten $a$, $b$, $c$ usw.

Jede Eigenschaft wird zu einer Gleichung für $f$, $f'$ oder $f^{\prime\prime}$. Ein Extrempunkt liefert **zwei** Gleichungen: Er liegt auf dem Graphen, und die Steigung ist dort null. Auch ein Wendepunkt liefert zwei.
</div>
<div style="flex:1.15; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.125*(x-4)^3-1.5*(x-4)+2", "color":"#4363d8", "beschriftung_x":7.1, "beschriftung_seite":"rechts", "xmin":-0.2, "xmax":7.2}]'
   punkte='[
     {"x":2,"y":4,"text":"Hochpunkt","label":"f(2) = 4 und f\u2032(2) = 0","label_seite":"rechts"},
     {"x":4,"y":2,"text":"Wendepunkt","label":"f(4) = 2 und f\u2033(4) = 0","label_seite":"rechts"}
   ]'
   xmin=-1 xmax=9 ymin=-1 ymax=5 xdtick=1
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** allgemeine Form zum Grad aufschreiben und ableiten. Bei Achsensymmetrie zur $y$-Achse kommen nur gerade Exponenten vor (auch die Konstante), bei Punktsymmetrie zum Ursprung nur ungerade.
2. **Eigenschaften übersetzen:**
   - Punkt $P(x_P\mid y_P)$: $f(x_P)=y_P$
   - Steigung $m$ an der Stelle $x_0$: $f'(x_0)=m$
   - Tangente $t$ an der Stelle $x_0$: $f(x_0)=t(x_0)$, und $f'(x_0)$ ist die Steigung von $t$
   - Extremstelle $x_E$: $f'(x_E)=0$
   - Wendestelle $x_W$: $f^{\prime\prime}(x_W)=0$
   - Sattelstelle $x_S$: $f'(x_S)=0$ und $f^{\prime\prime}(x_S)=0$
3. **Zählen:** Es sind so viele Gleichungen nötig wie Koeffizienten im Ansatz.
4. **Lösen:** Das fertige Gleichungssystem darf der Taschenrechner lösen. Gleichungen mit $x=0$ liefern oft sofort einen Koeffizienten.
5. **Kontrollieren:** Bei einem Hochpunkt muss $f^{\prime\prime}(x_E)<0$ sein, bei einem Tiefpunkt $f^{\prime\prime}(x_E)>0$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist der Ansatz $f(x)=ax^3+bx^2+cx+d$ mit $f'(x)=3ax^2+2bx+c$ und $f^{\prime\prime}(x)=6ax+2b$. Übersetze jede Eigenschaft in eine Bedingung und in eine Gleichung für die Koeffizienten. Die erste Zeile ist ein Beispiel.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:64mm">Eigenschaft</th><th style="width:36mm">Bedingung</th><th>Gleichung</th></tr></thead>
<tbody>
<tr><td>Der Graph verläuft durch $P(2\mid 5)$.</td><td>$f(2)=5$</td><td>$8a+4b+2c+d=5$</td></tr>
<tr><td>Der Graph schneidet die $y$-Achse bei $y=-4$.</td><td></td><td></td></tr>
<tr><td>An der Stelle $x=-1$ hat der Graph die Steigung $6$.</td><td></td><td></td></tr>
<tr><td>$f$ hat die Wendestelle $x=4$.</td><td></td><td></td></tr>
<tr><td rowspan="2">Der Graph hat im Punkt $T(3\mid -2)$ einen Tiefpunkt.</td><td></td><td></td></tr>
<tr><td></td><td></td></tr>
<tr><td rowspan="2">Die Tangente an der Stelle $x=1$ hat die Gleichung $t(x)=2x+3$.</td><td></td><td></td></tr>
<tr><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Eigenschaft | Bedingung | Gleichung |
|---|---|---|
| $y$-Achse bei $y=-4$ | $f(0)=-4$ | $d=-4$ |
| Steigung $6$ bei $x=-1$ | $f'(-1)=6$ | $3a-2b+c=6$ |
| Wendestelle $x=4$ | $f^{\prime\prime}(4)=0$ | $24a+2b=0$ |
| Tiefpunkt $T(3\mid -2)$ | $f(3)=-2$ | $27a+9b+3c+d=-2$ |
| | $f'(3)=0$ | $27a+6b+c=0$ |
| Tangente $t(x)=2x+3$ bei $x=1$ | $f(1)=t(1)=5$ | $a+b+c+d=5$ |
| | $f'(1)=2$ | $3a+2b+c=2$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Graph einer ganzrationalen Funktion dritten Grades schneidet die $y$-Achse bei $y=6$. Er hat im Punkt $W(2\mid 2)$ einen Wendepunkt, die Tangente dort hat die Steigung $-4$. Vervollständige die Rechnung.

Ansatz und Ableitungen:

$$
\begin{aligned}
f(x)&=ax^3+bx^2+cx+d\\
f'(x)&=3ax^2+2bx+c\\
f^{\prime\prime}(x)&=6ax+2b
\end{aligned}
$$

Bedingungen und Gleichungen:

$$
\begin{aligned}
f(0)=6 &\Rightarrow d=\luecke[15mm]\\[2mm]
f(\luecke[15mm])=\luecke[15mm] &\Rightarrow \luecke[60mm]\\[2mm]
f'(\luecke[15mm])=\luecke[15mm] &\Rightarrow \luecke[60mm]\\[2mm]
f^{\prime\prime}(\luecke[15mm])=\luecke[15mm] &\Rightarrow \luecke[60mm]
\end{aligned}
$$

Löse das Gleichungssystem mit dem Taschenrechner:

$$
a=\luecke[15mm]\qquad b=\luecke[15mm]\qquad c=\luecke[15mm]\qquad d=\luecke[15mm]
$$

Ergebnis: $\;f(x)=\luecke[80mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f(0)=6 &\Rightarrow d=6\\
f(2)=2 &\Rightarrow 8a+4b+2c+d=2\\
f'(2)=-4 &\Rightarrow 12a+4b+c=-4\\
f^{\prime\prime}(2)=0 &\Rightarrow 12a+2b=0
\end{aligned}
$$

Der Taschenrechner liefert $a=0{,}5$, $b=-3$, $c=2$ und $d=6$, also $f(x)=0{,}5x^3-3x^2+2x+6$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Gib jeweils den Ansatz mit möglichst wenigen Koeffizienten an. Wie viele Gleichungen sind nötig?

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:16mm">Grad</th><th style="width:58mm">Symmetrie des Graphen</th><th>Ansatz</th><th style="width:28mm">Gleichungen</th></tr></thead>
<tbody>
<tr><td>$2$</td><td>achsensymmetrisch zur $y$-Achse</td><td></td><td></td></tr>
<tr><td>$3$</td><td>punktsymmetrisch zum Ursprung</td><td></td><td></td></tr>
<tr><td>$4$</td><td>achsensymmetrisch zur $y$-Achse</td><td></td><td></td></tr>
<tr><td>$4$</td><td>keine bekannt</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
| Grad | Symmetrie | Ansatz | Gleichungen |
|---|---|---|---|
| $2$ | achsensymmetrisch | $f(x)=ax^2+b$ | $2$ |
| $3$ | punktsymmetrisch | $f(x)=ax^3+bx$ | $2$ |
| $4$ | achsensymmetrisch | $f(x)=ax^4+bx^2+c$ | $3$ |
| $4$ | keine bekannt | $f(x)=ax^4+bx^3+cx^2+dx+e$ | $5$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="11" data-raum="0,5" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
a) $f(x)=ax^2+bx+c$

b) $f'(x)=2ax+b$

Der Berührpunkt liegt auf der Tangente: $t(4)=8{,}2\cdot 4-1{,}4=31{,}4$. Die Steigung der Tangente ist $8{,}2$.

$$
\begin{aligned}
f(0)=5 &\Rightarrow c=5\\
f(4)=31{,}4 &\Rightarrow 16a+4b+c=31{,}4\\
f'(4)=8{,}2 &\Rightarrow 8a+b=8{,}2
\end{aligned}
$$

Der Taschenrechner liefert $a=0{,}4$, $b=5$ und $c=5$, also $f(x)=0{,}4x^2+5x+5$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="13" data-raum="0,5" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) $f(x)=ax^5+bx^3+cx$

b) $f'(x)=5ax^4+3bx^2+c$

$$
\begin{aligned}
f'(0)=-5 &\Rightarrow c=-5\\
f(1)=-3{,}45 &\Rightarrow a+b+c=-3{,}45\\
f'(-2)=0 &\Rightarrow 80a+12b+c=0
\end{aligned}
$$

Der Taschenrechner liefert $a=-0{,}2$, $b=1{,}75$ und $c=-5$, also $f(x)=-0{,}2x^5+1{,}75x^3-5x$.

Kontrolle: $f^{\prime\prime}(x)=-4x^3+10{,}5x$ und $f^{\prime\prime}(-2)=11\ne 0$, also ist $x=-2$ eine Extremstelle.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-training="8" data-raum="0,9" data-titel="Aufgabe 7">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
a) $f(x)=ax^4+bx^3+cx^2+dx+e$

b) $f'(x)=4ax^3+3bx^2+2cx+d$ und $f^{\prime\prime}(x)=12ax^2+6bx+2c$

$$
\begin{aligned}
f(0)=5 &\Rightarrow e=5\\
f'(0)=0 &\Rightarrow d=0\\
f^{\prime\prime}(0)=0 &\Rightarrow 2c=0\\
f(1)=4{,}75 &\Rightarrow a+b+c+d+e=4{,}75\\
f'(1)=0 &\Rightarrow 4a+3b+2c+d=0
\end{aligned}
$$

Der Taschenrechner liefert $a=0{,}75$, $b=-1$, $c=0$, $d=0$ und $e=5$, also $f(x)=0{,}75x^4-x^3+5$.

Kontrolle: $f^{\prime\prime}(1)=9-6=3>0$, also liegt dort ein Tiefpunkt.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

Ein Aufzug fährt in 10 Sekunden vom Erdgeschoss (Höhe 0 m) in ein 20 m höher gelegenes Stockwerk. Die Fahrt beginnt und endet im Stillstand. Die Höhe $h(t)$ in Metern nach $t$ Sekunden wird durch eine ganzrationale Funktion dritten Grades beschrieben.

a) Bestimme die Gleichung von $h$.

<div class="ab-raum" style="--zeilen:8"></div>

b) Der Aufzug darf höchstens 3,5 Meter pro Sekunde schnell sein. Am schnellsten ist er nach 5 Sekunden. Hält er die Vorgabe ein?

<div class="ab-raum" style="--zeilen:3"></div>

c) Begründe, warum eine Funktion zweiten Grades für diese Fahrt nicht passt.

<div class="ab-raum" style="--zeilen:2"></div>

d) Kontrolliere mit der zweiten Ableitung, dass der Graph von $h$ bei $t=10$ einen Hochpunkt hat.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $h(t)=at^3+bt^2+ct+d$ und $h'(t)=3at^2+2bt+c$

$$
\begin{aligned}
h(0)=0 &\Rightarrow d=0\\
h'(0)=0 &\Rightarrow c=0\\
h(10)=20 &\Rightarrow 1\,000a+100b+10c+d=20\\
h'(10)=0 &\Rightarrow 300a+20b+c=0
\end{aligned}
$$

Der Taschenrechner liefert $a=-0{,}04$, $b=0{,}6$, $c=0$ und $d=0$, also $h(t)=-0{,}04t^3+0{,}6t^2$.

b) Die Geschwindigkeit ist die Ableitung der Höhe.

$$
\begin{aligned}
h'(t)&=-0{,}12t^2+1{,}2t\\
h'(5)&=-3+6=3
\end{aligned}
$$

Der Aufzug ist höchstens 3 Meter pro Sekunde schnell und hält die Vorgabe ein.

c) Zu Beginn und am Ende muss die Steigung null sein. Eine Parabel hat aber nur an einer einzigen Stelle, dem Scheitelpunkt, die Steigung null.

d) $h^{\prime\prime}(t)=-0{,}24t+1{,}2$ und $h^{\prime\prime}(10)=-1{,}2<0$, also liegt dort ein Hochpunkt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 9</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 9" data-zusatz="Wie hätte man am Ergebnis erkennen können, dass es nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 10</h3>

Der Graph einer ganzrationalen Funktion $f$ dritten Grades soll im Punkt $T(0\mid 2)$ einen Tiefpunkt und im Punkt $W(2\mid -2)$ einen Wendepunkt haben.

Daraus ergeben sich vier Gleichungen. Bestimme die einzige Funktion, die alle vier erfüllt. Zeige, dass sie trotzdem nicht passt.

<div class="ab-raum" style="--zeilen:9"></div>

<div class="ab-loesung" data-titel="Aufgabe 10" markdown="1">
$f(x)=ax^3+bx^2+cx+d$, $f'(x)=3ax^2+2bx+c$ und $f^{\prime\prime}(x)=6ax+2b$

$$
\begin{aligned}
f(0)=2 &\Rightarrow d=2\\
f'(0)=0 &\Rightarrow c=0\\
f(2)=-2 &\Rightarrow 8a+4b+2c+d=-2\\
f^{\prime\prime}(2)=0 &\Rightarrow 12a+2b=0
\end{aligned}
$$

Der Taschenrechner liefert $a=0{,}25$, $b=-1{,}5$, $c=0$ und $d=2$. Die Funktion ist $f(x)=0{,}25x^3-1{,}5x^2+2$.

Es gilt $f^{\prime\prime}(x)=1{,}5x-3$ und $f^{\prime\prime}(0)=-3<0$. Bei $x=0$ liegt ein Hochpunkt, kein Tiefpunkt. Eine passende Funktion gibt es nicht.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,4,6,8" data-titel="Abschlusscheck"></div>
</section>
