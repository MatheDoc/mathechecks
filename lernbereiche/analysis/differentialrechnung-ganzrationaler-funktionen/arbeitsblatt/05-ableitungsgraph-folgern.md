---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Vom Ableitungsgraphen auf die Funktion schließen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__05
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/05-ableitungsgraph-folgern.html
---

<style>
/* Nur dieses Blatt: viele Graphen, deshalb flacher als der Standard (80 mm) */
.ab-inhalt .graph-auto { height: 62mm; }
.ab-inhalt .ab-zeichnen .graph-auto { height: 80mm; }
.ab-training-visual .intro, .ab-training-visual .js-plotly-plot { height: 74mm !important; }
.ab-beispiel .graph-auto { margin: -5mm 0 -5mm; }
.ab-inhalt .ab-training-visual { height: 62mm; margin: -3mm 0 0; }
.ab-graph { margin: -6mm auto -4mm; }
.ab-neben { display: flex; gap: 6mm; align-items: center; break-inside: avoid; }
.ab-neben > div { flex: 1; min-width: 0; }
</style>

<div class="ab-szenario" markdown="1">
Der Graph der Funktion $f(x)=x^3-6x^2+9x$ hat drei besondere Punkte: einen **Hochpunkt** $H$, einen **Tiefpunkt** $T$ und einen **Wendepunkt** $W$.

<div class="ab-graph" style="width:120mm">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "color":"#4363d8", "beschriftung_x":4.2, "beschriftung_seite":"rechts"}]'
   punkte='[
     {"x":1,"y":4,"text":"H","label":"H(1 | 4)","label_seite":"oben"},
     {"x":2,"y":2,"text":"W","label":"W(2 | 2)","label_seite":"rechts"},
     {"x":3,"y":0,"text":"T","label":"T(3 | 0)","label_seite":"unten"}
   ]'
   xmin=-1 xmax=5 ymin=-2.5 ymax=6
%}
</div>

Die $x$-Werte von Hoch- und Tiefpunkten heißen **Extremstellen**, der $x$-Wert eines Wendepunkts heißt **Wendestelle**. Im Wendepunkt wechselt die Krümmung. Von links nach rechts durchlaufen beschreibt der Graph hier bis $W$ eine Rechtskurve (**rechtsgekrümmt**) und danach eine Linkskurve (**linksgekrümmt**).

Die Ableitung $f'(x)$ gibt an jeder Stelle die Steigung des Graphen von $f$ an.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ist die Steigung $f'(x)$ an der Stelle negativ, null oder positiv? Kreuze an.

<table>
<thead><tr><th>Stelle</th><th style="width:24mm; text-align:center">$f'(x)<0$</th><th style="width:24mm; text-align:center">$f'(x)=0$</th><th style="width:24mm; text-align:center">$f'(x)>0$</th></tr></thead>
<tbody>
<tr><td>$x=0$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$x=1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$x=2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$x=3$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$x=4$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Wo fällt der Graph am steilsten? <span class="ab-optionen"><span class="ab-kreuz">bei $x=1$</span><span class="ab-kreuz">bei $x=2$</span><span class="ab-kreuz">bei $x=3$</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $f'(0)>0$, $f'(1)=0$, $f'(2)<0$, $f'(3)=0$, $f'(4)>0$

b) bei $x=2$, also im Wendepunkt
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Das Bild zeigt nicht $f$, sondern die **Ableitung** $f'(x)=3x^2-12x+9$. Die Höhe dieses Graphen ist die Steigung von $f$: Liegt er über der $x$-Achse, steigt $f$, liegt er darunter, fällt $f$.

An einer **Extremstelle** von $f$ geht Steigen in Fallen über oder umgekehrt. Der Graph von $f'$ wechselt dort die Seite der $x$-Achse.

An einer **Wendestelle** von $f$ ist die Steigung in der Umgebung am größten oder am kleinsten. Der Graph von $f'$ hat dort selbst einen Hoch- oder Tiefpunkt. Solange $f'$ fällt, ist $f$ rechtsgekrümmt, solange $f'$ steigt, linksgekrümmt.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"3*x^2-12*x+9", "color":"#e6194b", "beschriftung_x":4.1, "beschriftung_seite":"links"}]'
   punkte='[
     {"x":1,"y":0,"text":"Extremstelle von f"},
     {"x":3,"y":0,"text":"Extremstelle von f"},
     {"x":2,"y":3.4,"label":"Extremstellen","label_seite":"oben","ohne_punkt":true},
     {"x":2,"y":1.4,"label":"von f","label_seite":"oben","ohne_punkt":true},
     {"x":2,"y":-3,"text":"Wendestelle von f","label":"Wendestelle von f","label_seite":"unten"}
   ]'
   xmin=-1 xmax=5 ymin=-6 ymax=10
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Nullstellen von $f'$ ablesen** und das Vorzeichen von $f'$ links und rechts davon vergleichen:
   - Wechsel von $+$ nach $-$: **Hochpunkt** von $f$
   - Wechsel von $-$ nach $+$: **Tiefpunkt** von $f$
   - kein Wechsel, der Graph berührt die $x$-Achse nur: kein Extrempunkt von $f$
2. **Hoch- und Tiefpunkte von $f'$ ablesen.** Dort liegen die Wendestellen von $f$:
   - Hochpunkt von $f'$: $f$ wechselt von linksgekrümmt nach rechtsgekrümmt
   - Tiefpunkt von $f'$: $f$ wechselt von rechtsgekrümmt nach linksgekrümmt
3. **Nur $x$-Werte angeben.** Wie hoch der Graph von $f$ liegt, verrät $f'$ nicht.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt den Graphen der **Ableitung** $f'$ einer Funktion $f$.

<div class="ab-graph" style="width:120mm">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"0.5*x^3-1.5*x+1", "color":"#e6194b", "beschriftung_x":2.2, "beschriftung_seite":"rechts_unten"}]'
   xmin=-4 xmax=4 ymin=-4 ymax=5
%}
</div>

a) Lies die Nullstellen von $f'$ ab und ergänze die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th>Nullstelle von $f'$</th><th>Vorzeichen von $f'$ links davon</th><th>Vorzeichen von $f'$ rechts davon</th><th>Hat $f$ dort einen Hochpunkt, Tiefpunkt oder keins von beiden?</th></tr></thead>
<tbody>
<tr><td>$x=\luecke[15mm]$</td><td></td><td></td><td></td></tr>
<tr><td>$x=\luecke[15mm]$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Lies die Extremstellen von $f'$ ab und ergänze die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th>Extremstelle von $f'$</th><th>Hoch- oder Tiefpunkt von $f'$?</th><th>$f$ wechselt von …</th><th>nach …</th></tr></thead>
<tbody>
<tr><td>$x=\luecke[15mm]$</td><td></td><td></td><td></td></tr>
<tr><td>$x=\luecke[15mm]$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Nullstelle von $f'$ | links davon | rechts davon | $f$ hat dort |
|---|---|---|---|
| $x=-2$ | $-$ | $+$ | einen Tiefpunkt |
| $x=1$ | $+$ | $+$ | keinen Extrempunkt |

b)

| Extremstelle von $f'$ | $f'$ hat dort | $f$ wechselt von | nach |
|---|---|---|---|
| $x=-1$ | einen Hochpunkt | linksgekrümmt | rechtsgekrümmt |
| $x=1$ | einen Tiefpunkt | rechtsgekrümmt | linksgekrümmt |

Beide Stellen sind Wendestellen von $f$. Bei $x=1$ ist die Steigung $f'(1)=0$: Dort hat $f$ einen Wendepunkt mit waagerechter Tangente (Sattelpunkt).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Das Diagramm zeigt den Graphen der **Ableitung** $f'$ einer Funktion $f$. Was lässt sich daraus über $f$ im Bereich $-4\le x\le 4$ sagen? Kreuze an.

<div class="ab-neben">
<div class="ab-graph" style="margin-left:-9mm; margin-right:-9mm">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"0.0225*x^5+0.0075*x^3-1.89*x", "color":"#e6194b", "beschriftung_x":-2, "beschriftung_seite":"oben"}]'
   xmin=-4 xmax=4 ymin=-5 ymax=5 xdtick=1
%}
</div>
<div style="flex:1.3">
<table>
<thead><tr><th>Aussage</th><th style="width:14mm; text-align:center">richtig</th><th style="width:14mm; text-align:center">falsch</th><th style="width:21mm; text-align:center">nicht zu entscheiden</th></tr></thead>
<tbody>
<tr><td>1. $f$ hat bei $x=-2$ einen Hochpunkt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>2. $f$ hat genau zwei Tiefpunkte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>3. Es gilt $f(0)=0$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>4. Es gilt $f(1)>f(2)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>5. Bei $x=2$ wechselt $f$ von links- nach rechtsgekrümmt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
1. Falsch: Bei $x=-2$ hat $f'$ einen Hochpunkt, $f$ also eine Wendestelle.
2. Richtig: Bei $x=-3$ und bei $x=3$ wechselt $f'$ von $-$ nach $+$.
3. Nicht zu entscheiden: Abzulesen ist nur $f'(0)=0$. Wie hoch der Graph von $f$ liegt, verrät $f'$ nicht.
4. Richtig: Zwischen $x=0$ und $x=3$ ist $f'(x)<0$, also fällt $f$ dort.
5. Falsch: $f'$ hat bei $x=2$ einen Tiefpunkt, also wechselt $f$ von rechtsgekrümmt nach linksgekrümmt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="0,0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) $x_1=2$, denn $f'$ wechselt dort von $+$ nach $-$. $x_2$ existiert nicht.

b) $x_1=0$, denn $f'$ wechselt dort von $-$ nach $+$. $x_2$ existiert nicht. Bei $x=-3$ berührt der Graph von $f'$ die $x$-Achse nur, dort hat $f$ keinen Extrempunkt.

c) $x_1=-3$ und $x_2=1$, denn $f'$ hat dort Hochpunkte.

d) $x_1=-1{,}5$, denn $f'$ hat dort einen Tiefpunkt. $x_2$ existiert nicht.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div class="ab-neben" markdown="1">
<div markdown="1">
Nach starkem Regen ändert sich der Wasserstand $w(t)$ eines Bachs. Eine Messstation zeichnet auf, **wie schnell** er sich ändert. Das Diagramm zeigt diese Ableitung $w'(t)$ in cm pro Stunde. Dabei ist $t$ die Zeit in Stunden (h) nach Beginn der Messung.
</div>
<div class="ab-graph" style="flex:1.5; margin-bottom:1mm">
{% include graph.html
   funktionen='[{"name":"w\u2032(t)", "term":"-1.5*x^2+12*x", "color":"#e6194b", "beschriftung_x":6.4, "beschriftung_seite":"rechts"}]'
   xmin=0 xmax=10 ymin=-30 ymax=30 xachse="t in h" yachse="w′(t) in cm pro h"
%}
</div>
</div>

a) Wann steigt das Wasser am schnellsten? Wie schnell steigt es dann?

<div class="ab-raum" style="--zeilen:2"></div>

b) Wann steht das Wasser am höchsten? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

c) „Nach 6 Stunden sinkt der Wasserstand, denn der Graph fällt.“ Stimmt das? Begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Nach 4 Stunden, denn dort hat $w'$ den Hochpunkt. Das Wasser steigt dann um 24 cm pro Stunde.

b) Nach 8 Stunden. Bis dahin ist $w'(t)$ positiv, das Wasser steigt. Danach ist $w'(t)$ negativ, das Wasser sinkt. Bei $t=8$ hat $w$ also einen Hochpunkt.

c) Nein. Nach 6 Stunden steigt das Wasser noch um $w'(6)=18$ cm pro Stunde. Es steigt nur immer langsamer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div class="ab-neben" markdown="1">
<div markdown="1">
Von einer Funktion $f$ ist bekannt:

- $f$ hat einen Hochpunkt bei $x=-3$ und einen Tiefpunkt bei $x=1$. Weitere Extrempunkte gibt es nicht.
- $f$ hat nur eine Wendestelle, bei $x=-1$. Die Steigung des Graphen von $f$ beträgt dort $-4$.

Skizziere einen passenden Graphen der **Ableitung** $f'$.

</div>
<div class="ab-zeichnen ab-graph" style="flex:1.3" markdown="1">
{% include graph.html
   funktionen='[]'
   xmin=-6 xmax=4 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Der Graph von $f'$ schneidet die $x$-Achse bei $x=-3$ (von $+$ nach $-$) und bei $x=1$ (von $-$ nach $+$). Dazwischen hat er den Tiefpunkt $(-1 \mid -4)$. Zum Beispiel passt die Parabel mit $f'(x)=x^2+2x-3$:

<div class="ab-graph" style="width:90mm">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"x^2+2*x-3", "color":"#e6194b", "beschriftung_x":1.8, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":-3,"y":0,"text":"Nullstelle"},{"x":1,"y":0,"text":"Nullstelle"},{"x":-1,"y":-4,"text":"Tiefpunkt"}]'
   xmin=-6 xmax=4 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 7" data-zusatz="Woran erkennt man am Diagramm sofort, dass $f$ an der angegebenen Stelle keinen Tiefpunkt haben kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Das Diagramm zeigt den Graphen der **Ableitung** $f'$ einer Funktion $f$.

<div class="ab-graph" style="width:110mm">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"0.5*x^2-2*x", "color":"#e6194b", "beschriftung_x":4.8, "beschriftung_seite":"rechts_unten"}]'
   xmin=-2 xmax=6 ymin=-3 ymax=4 xdtick=1
%}
</div>

Bestimme jeweils die Stellen, an denen die neue Funktion Hoch- und Tiefpunkte hat. Bilde dazu zuerst ihre Ableitung.

a) $g(x)=f(x)+5$

<div class="ab-raum" style="--zeilen:2"></div>

b) $h(x)=f(x)+1{,}5x$

<div class="ab-raum" style="--zeilen:4"></div>

c) $k(x)=f(x)+2x$

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $g'(x)=f'(x)$. Der Graph von $f$ wird nur nach oben verschoben, die Stellen bleiben gleich: Hochpunkt bei $x=0$, Tiefpunkt bei $x=4$.

b) $h'(x)=f'(x)+1{,}5$. Der Graph von $f'$ wird um $1{,}5$ nach oben verschoben. Nullstellen von $h'$ liegen dort, wo $f'(x)=-1{,}5$ ist, also bei $x=1$ und $x=3$. Bei $x=1$ wechselt $h'$ von $+$ nach $-$: Hochpunkt. Bei $x=3$ wechselt $h'$ von $-$ nach $+$: Tiefpunkt.

c) $k'(x)=f'(x)+2$. Der Tiefpunkt $(2 \mid -2)$ von $f'$ rückt auf die $x$-Achse. $k'$ hat dort zwar eine Nullstelle, aber das Vorzeichen wechselt nicht. $k$ hat keine Extrempunkte.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,8,9" data-titel="Abschlusscheck"></div>
</section>
