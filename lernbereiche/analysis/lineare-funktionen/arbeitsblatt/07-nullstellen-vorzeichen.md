---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Nullstellen, Achsenschnittpunkte und Vorzeichen"
check_id: analysis__lineare-funktionen__07
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/07-nullstellen-vorzeichen.html
---

<div class="ab-szenario" markdown="1">
Eine lineare Funktion $f(x)=mx+b$ hat die **Steigung** $m$ und den **$y$-Achsenabschnitt** $b$, den Funktionswert an der Stelle $x=0$. Ihr Graph ist eine Gerade. Wo sie oberhalb der $x$-Achse verläuft, sind die Funktionswerte positiv, wo sie unterhalb verläuft, negativ. Das Diagramm zeigt die Graphen von $f(x)=0{,}5x-2$ und $g(x)=-x+3$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x-2", "beschriftung_x":7, "beschriftung_seite":"oben"},{"name":"g(x)", "term":"-x+3", "beschriftung_x":-1, "beschriftung_seite":"rechts"}]'
   xmin=-2.5 xmax=8 ymin=-4 ymax=5 xdtick=1 ydtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph von $f$ schneidet die $x$-Achse an der Stelle $x=4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Funktionswert $f(6)$ ist positiv.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $g$ schneidet die $y$-Achse im Punkt $(3 \mid 0)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für alle $x<3$ sind die Funktionswerte von $g$ negativ.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $f(4)=0{,}5\cdot 4-2=0$.
2. Richtig: $f(6)=0{,}5\cdot 6-2=1>0$; rechts von $x=4$ verläuft der Graph von $f$ oberhalb der $x$-Achse.
3. Falsch: Auf der $y$-Achse ist $x=0$. Der Schnittpunkt ist $(0 \mid 3)$; $(3 \mid 0)$ ist der Schnittpunkt mit der $x$-Achse.
4. Falsch: $g$ fällt. Links von $x=3$ verläuft der Graph oberhalb der $x$-Achse, die Funktionswerte sind dort positiv.
</div>
</section>

<div class="ab-info" markdown="1">
Eine Stelle, an der der Funktionswert $0$ ist, heißt **Nullstelle** $x_0$. Dort schneidet der Graph die $x$-Achse. Die Nullstelle ist ein Sonderfall der Frage nach der Stelle zu einem gegebenen Funktionswert: Du löst eine Gleichung. Nullstelle und $y$-Achsenabschnitt liefern die beiden **Achsenschnittpunkte**, mit denen sich die Gerade schnell zeichnen lässt. Eine Gerade mit $m\neq 0$ wechselt nur an der Nullstelle die Seite der $x$-Achse. Links und rechts davon haben die Funktionswerte deshalb jeweils ein einheitliches Vorzeichen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Nullstelle:** $f(x)=0$ setzen und nach $x$ auflösen. Schnittpunkt mit der $x$-Achse: $N(x_0 \mid 0)$.
2. **Schnittpunkt mit der $y$-Achse:** $S_y(0 \mid b)$.
3. **Vorzeichen:** Ist $m>0$, ist $f(x)$ links der Nullstelle negativ und rechts positiv. Ist $m<0$, ist es umgekehrt. Im Zweifel einen Wert links der Nullstelle einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben ist $f(x)=-4x+6$. Vervollständige die Rechnung.

a) Nullstelle:

$$
\begin{align*}
-4x+6&=0 \quad | \luecke[15mm]\\
-4x&=\luecke[15mm] \quad | \luecke[20mm]\\
x_0&=\luecke[15mm]
\end{align*}
$$

Schnittpunkt mit der $x$-Achse: $\quad N\big(\luecke[15mm] \mid \luecke[15mm]\big)$

b) Schnittpunkt mit der $y$-Achse: $\quad S_y\big(\luecke[15mm] \mid \luecke[15mm]\big)$

c) Die Steigung ist $m=\luecke[15mm]$, der Graph <span class="ab-luecke"></span>.

Für $x<x_0$ gilt $f(x)\luecke[15mm]0$, für $x>x_0$ gilt $f(x)\luecke[15mm]0$.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $-4x+6=0 \;\vert -6$, $\;-4x=-6 \;\vert \div(-4)$, $\;x_0=1{,}5$. Also $N(1{,}5 \mid 0)$.

b) $S_y(0 \mid 6)$

c) $m=-4<0$, der Graph fällt. Für $x<1{,}5$ gilt $f(x)>0$, für $x>1{,}5$ gilt $f(x)<0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="14" data-raum="3,0,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
a) $2x+13=0 \;\vert -13$, $\;2x=-13 \;\vert \div 2$, $\;x_0=-6{,}5$

b) $S_y(0 \mid 13)$

c) für $x>x_0$, denn $m=2>0$: Der Graph steigt und verläuft rechts der Nullstelle oberhalb der $x$-Achse.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 4" data-zusatz="Woran hätte man am Schnittpunkt mit der $y$-Achse erkennen können, dass die Vorzeichenbereiche nicht stimmen?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

a) Die Funktion $f(x)=-4x+b$ hat die Nullstelle $x_0=-1{,}5$. Bestimme $b$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Gib eine lineare Funktion an, die keine Nullstelle hat, und begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $f(-1{,}5)=0$: $\;-4\cdot(-1{,}5)+b=0$, also $6+b=0$ und $b=-6$.

b) Zum Beispiel $f(x)=2$: Die Steigung ist $m=0$, der Graph verläuft parallel zur $x$-Achse auf der Höhe $2$ und schneidet sie nie. Jede konstante Funktion $f(x)=b$ mit $b\neq 0$ ist richtig.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,7,8,9" data-titel="Abschlusscheck"></div>
</section>
