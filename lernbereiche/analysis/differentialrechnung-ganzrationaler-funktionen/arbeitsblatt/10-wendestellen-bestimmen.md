---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wendepunkte berechnen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__10
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/10-wendestellen-bestimmen.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 56mm; margin: -5mm 0 0; }
.ab-info .graph-auto { height: 62mm; margin: -4mm 0; }
.ab-inhalt table.ab-zuordnung { margin-top: 1mm; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Sonnenblume wird ins Beet gepflanzt und 12 Wochen lang gemessen. Ihre Höhe wird beschrieben durch

$$s(t)=-0{,}2t^3+3{,}6t^2+10$$

Dabei ist $t$ die Zeit in Wochen nach dem Einpflanzen und $s(t)$ die Höhe in cm.

{% include graph.html
   funktionen='[{"name":"s(t)", "term":"-0.2*x^3+3.6*x^2+10", "beschriftung_x":7.5, "beschriftung_seite":"links"}]'
   xmin=0 xmax=12 ymin=0 ymax=200 xachse="t in Wochen" yachse="s(t) in cm"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Um wie viel cm wächst die Sonnenblume in den 12 Wochen insgesamt? etwa <span class="ab-luecke"></span>

b) In welchen zwei Wochen wächst sie am meisten?

<span class="ab-optionen"><span class="ab-kreuz">von $t=0$ bis $t=2$</span><span class="ab-kreuz">von $t=5$ bis $t=7$</span><span class="ab-kreuz">von $t=10$ bis $t=12$</span></span>

c) Wie ist der Graph bei $t=2$ gekrümmt? <span class="ab-optionen"><span class="ab-kreuz">linksgekrümmt</span><span class="ab-kreuz">rechtsgekrümmt</span></span>

d) Wie ist er bei $t=10$ gekrümmt? <span class="ab-optionen"><span class="ab-kreuz">linksgekrümmt</span><span class="ab-kreuz">rechtsgekrümmt</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) um etwa 170 cm, nämlich von 10 cm auf etwa 180 cm

b) von $t=5$ bis $t=7$, denn dort ist der Graph am steilsten

c) linksgekrümmt, denn er beschreibt dort eine Linkskurve

d) rechtsgekrümmt, denn er beschreibt dort eine Rechtskurve
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.25; min-width:0" markdown="1">
In einem **Wendepunkt** wechselt die Krümmung des Graphen. Der zugehörige $x$-Wert heißt **Wendestelle**. Dort ist die Steigung **lokal maximal** oder **lokal minimal**. Im Bild fällt der Graph bei $W$ am steilsten: Die Steigung ist minimal.

An einer Wendestelle $x_0$ hat $f'$ also eine Extremstelle. Deshalb muss die Ableitung von $f'$ dort null sein: $f^{\prime\prime}(x_0)=0$. Diese **notwendige Bedingung** liefert nur Kandidaten.

Gilt $f^{\prime\prime}(x_0)=0$ und $f^{\prime\prime\prime}(x_0)\neq 0$, liegt sicher eine Wendestelle vor (**hinreichende Bedingung**). Bei $f^{\prime\prime\prime}(x_0)=0$ ist noch nichts entschieden.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
     {"name":"f(x)", "term":"x^3-6*x^2+9*x", "color":"#4363d8", "beschriftung_x":4.1, "beschriftung_seite":"links"},
     {"name":"Tangente in W", "term":"-3*x+8", "color":"#e6194b", "dash":"dash", "beschriftung_x":0.5, "beschriftung_seite":"rechts"}
   ]'
   punkte='[
     {"x":2,"y":2,"text":"W","label":"W","label_seite":"rechts"}
   ]'
   xmin=-1 xmax=5 ymin=-2 ymax=7
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ableiten:** $f'(x)$, $f^{\prime\prime}(x)$ und $f^{\prime\prime\prime}(x)$ bestimmen.
2. **Notwendige Bedingung:** $f^{\prime\prime}(x)=0$ lösen. Linear: nach $x$ auflösen. Quadratisch: $x$ ausklammern, wenn es in jedem Summanden steht, sonst durch den Faktor vor $x^2$ teilen, dann $pq$-Formel.
3. **Hinreichende Bedingung:** Jede Lösung $x_0$ in $f^{\prime\prime\prime}$ einsetzen. Bei $f^{\prime\prime\prime}(x_0)<0$ ist die Steigung dort maximal, bei $f^{\prime\prime\prime}(x_0)>0$ minimal.
4. **$y$-Koordinate:** Jede Wendestelle in $f$ einsetzen und den Wendepunkt $W$ angeben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Wozu braucht man was? Verbinde.

<table class="ab-zuordnung">
<tbody>
<tr><td>Kandidaten für Wendestellen ●</td><td></td><td>● $f(x_0)$ berechnen</td></tr>
<tr><td>Steigung maximal oder minimal? ●</td><td></td><td>● $f'(x_0)$ berechnen</td></tr>
<tr><td>$y$-Koordinate des Wendepunkts ●</td><td></td><td>● $f^{\prime\prime}(x)=0$ lösen</td></tr>
<tr><td>Wert der Steigung im Wendepunkt ●</td><td></td><td>● Vorzeichen von $f^{\prime\prime\prime}(x_0)$ prüfen</td></tr>
</tbody>
</table>

b) Von einer Funktion $f$ sind die Werte $f(3)=5$, $f'(3)=4$, $f^{\prime\prime}(3)=0$ und $f^{\prime\prime\prime}(3)=-2$ bekannt. Ergänze.

Wendepunkt $\;W(\luecke[15mm] \mid \luecke[15mm])$, Steigung in $W$: $\;\luecke[15mm]\;$ Sie ist dort <span class="ab-optionen"><span class="ab-kreuz">maximal</span><span class="ab-kreuz">minimal</span></span>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

- Kandidaten für Wendestellen: $f^{\prime\prime}(x)=0$ lösen
- Steigung maximal oder minimal: Vorzeichen von $f^{\prime\prime\prime}(x_0)$ prüfen
- $y$-Koordinate des Wendepunkts: $f(x_0)$ berechnen
- Wert der Steigung im Wendepunkt: $f'(x_0)$ berechnen

b) $W(3\mid 5)$, Steigung $f'(3)=4$. Sie ist maximal, denn $f^{\prime\prime\prime}(3)=-2<0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}5x^4-x^3-6x^2+2x+3$. Vervollständige die Berechnung der Wendepunkte.

Notwendige Bedingung:

$$
\begin{aligned}
f'(x)&=\luecke[60mm]\\[2mm]
f^{\prime\prime}(x)&=\luecke[60mm]\\[2mm]
\luecke[60mm]&=0 && \mid :\luecke[15mm]\\[2mm]
x^2-\luecke[15mm]-\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Kandidaten: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$

Hinreichende Bedingung (vor der $0$ fehlt $<$ oder $>$):

$$
\begin{aligned}
f^{\prime\prime\prime}(x)&=\luecke[40mm]\\[2mm]
f^{\prime\prime\prime}(x_1)&=\luecke[40mm]=\luecke[15mm]\;\luecke[10mm]\;0\\[2mm]
f^{\prime\prime\prime}(x_2)&=\luecke[40mm]=\luecke[15mm]\;\luecke[10mm]\;0
\end{aligned}
$$

Also ist die Steigung bei $x_1$ $\;\luecke[30mm]\;$ und bei $x_2$ $\;\luecke[30mm]$.

Zugehörige $y$-Werte:

$$
\begin{aligned}
f(x_1)&=\luecke[110mm]\\[2mm]
&=\luecke[70mm]=\luecke[15mm]\\[2mm]
f(x_2)&=\luecke[110mm]\\[2mm]
&=\luecke[70mm]=\luecke[15mm]
\end{aligned}
$$

Ergebnis: $\;W_1(\luecke[15mm] \mid \luecke[15mm])\;$ und $\;W_2(\luecke[15mm] \mid \luecke[15mm])$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Notwendige Bedingung:

$$
\begin{aligned}
f'(x)&=2x^3-3x^2-12x+2\\
f^{\prime\prime}(x)&=6x^2-6x-12\\
6x^2-6x-12&=0 && \mid :6\\
x^2-x-2&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=0{,}5\pm\sqrt{0{,}5^2+2}=0{,}5\pm 1{,}5$, also $x_1=-1$ und $x_2=2$.

Hinreichende Bedingung:

$$
\begin{aligned}
f^{\prime\prime\prime}(x)&=12x-6\\
f^{\prime\prime\prime}(-1)&=12\cdot(-1)-6=-18<0\\
f^{\prime\prime\prime}(2)&=12\cdot 2-6=18>0
\end{aligned}
$$

Also ist die Steigung bei $x_1=-1$ maximal und bei $x_2=2$ minimal.

Zugehörige $y$-Werte:

$$
\begin{aligned}
f(-1)&=0{,}5\cdot(-1)^4-(-1)^3-6\cdot(-1)^2+2\cdot(-1)+3\\
&=0{,}5+1-6-2+3=-3{,}5\\
f(2)&=0{,}5\cdot 2^4-2^3-6\cdot 2^2+2\cdot 2+3=8-8-24+4+3=-17
\end{aligned}
$$

Ergebnis: $W_1(-1\mid -3{,}5)$ und $W_2(2\mid -17)$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="4,2,2,1" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) $f'(x)=-6x^2-18x+3$ und $f^{\prime\prime}(x)=-12x-18$. Aus $-12x-18=0$ folgt $x_1=-1{,}5$. Eine zweite Stelle existiert nicht.

b) $f^{\prime\prime\prime}(x)=-12$, also $f^{\prime\prime\prime}(-1{,}5)=-12<0$: maximale Steigung. $f^{\prime\prime\prime}(x_2)$ existiert nicht, Art: keine.

c) $f(-1{,}5)=-2\cdot(-1{,}5)^3-9\cdot(-1{,}5)^2+3\cdot(-1{,}5)+9=6{,}75-20{,}25-4{,}5+9=-9$, also $W_{\max}(-1{,}5\mid -9)$

d) existiert nicht
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="13" data-raum="5,3,2,1" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a)

$$
\begin{aligned}
f'(x)&=-x^3+6x^2-6\\
f^{\prime\prime}(x)&=-3x^2+12x\\
x\cdot(-3x+12)&=0
\end{aligned}
$$

Also gilt $x_1=0$ oder $-3x+12=0$, das ergibt $x_2=4$.

b) $f^{\prime\prime\prime}(x)=-6x+12$

$f^{\prime\prime\prime}(0)=12>0$: minimale Steigung

$f^{\prime\prime\prime}(4)=-24+12=-12<0$: maximale Steigung

c) $f(4)=-0{,}25\cdot 4^4+2\cdot 4^3-6\cdot 4+7=-64+128-24+7=47$, also $W_{\max}(4\mid 47)$

d) $f(0)=7$, also $W_{\min}(0\mid 7)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Die Höhe der Sonnenblume in den ersten 12 Wochen wird beschrieben durch

$$s(t)=-0{,}2t^3+3{,}6t^2+10$$

Dabei ist $t$ die Zeit in Wochen nach dem Einpflanzen und $s(t)$ die Höhe in cm.

a) Berechne den Wendepunkt des Graphen von $s$.

<div class="ab-raum" style="--zeilen:7"></div>

b) Berechne die Steigung im Wendepunkt. Was bedeuten der Wendepunkt und diese Steigung für die Sonnenblume?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Notwendige Bedingung:

$$
\begin{aligned}
s'(t)&=-0{,}6t^2+7{,}2t\\
s^{\prime\prime}(t)&=-1{,}2t+7{,}2\\
-1{,}2t+7{,}2&=0\\
t&=6
\end{aligned}
$$

Hinreichende Bedingung: $s^{\prime\prime\prime}(t)=-1{,}2$, also $s^{\prime\prime\prime}(6)=-1{,}2<0$: maximale Steigung

$y$-Koordinate: $s(6)=-0{,}2\cdot 6^3+3{,}6\cdot 6^2+10=-43{,}2+129{,}6+10=96{,}4$, also $W(6\mid 96{,}4)$

b) $s'(6)=-0{,}6\cdot 6^2+7{,}2\cdot 6=-21{,}6+43{,}2=21{,}6$

Nach 6 Wochen ist die Sonnenblume 96,4 cm hoch und wächst am schnellsten, nämlich mit 21,6 cm pro Woche. Vorher wächst sie immer schneller, danach immer langsamer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man schon am Funktionsterm erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=x^3-3kx^2+12x$. Dabei steht $k$ für eine beliebige Zahl.

a) Berechne die Wendestelle von $f$. Sie hängt von $k$ ab.

<div class="ab-raum" style="--zeilen:4"></div>

b) Für welche Werte von $k$ ist der Wendepunkt ein Sattelpunkt, hat also eine waagrechte Tangente?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $f'(x)=3x^2-6kx+12$ und $f^{\prime\prime}(x)=6x-6k$. Aus $6x-6k=0$ folgt $x=k$.

$f^{\prime\prime\prime}(x)=6$, also $f^{\prime\prime\prime}(k)=6>0$: Bei $x=k$ liegt eine Wendestelle mit minimaler Steigung.

b) Im Sattelpunkt ist die Steigung $0$:

$$
\begin{aligned}
f'(k)=3k^2-6k\cdot k+12&=0\\
-3k^2+12&=0\\
k^2&=4
\end{aligned}
$$

Also gilt $k=-2$ oder $k=2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,4,6" data-titel="Abschlusscheck"></div>
</section>
