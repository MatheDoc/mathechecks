---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Gleichung einer Parabel aus dem Graphen"
check_id: analysis__quadratische-funktionen__03
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/03-graph-zu-gleichung-quad.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion heißt **Parabel**. Ihr tiefster oder höchster Punkt ist der **Scheitelpunkt** $S$, und sie ist symmetrisch zur senkrechten Geraden durch $S$. Wie breit die Parabel ist und ob sie nach oben oder unten geöffnet ist, bestimmt der **Öffnungsfaktor** $a$, der Faktor vor $x^2$. Oft ist wie im Diagramm nur die Parabel gegeben und die Gleichung gesucht.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"(x+1)^2-4", "beschriftung_x":1.9, "beschriftung_seite":"links"}]'
   xmin=-5 xmax=4 ymin=-5 ymax=6 xdtick=1 ydtick=1
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Scheitelpunkt ist $S(-1 \mid -4)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Funktion $f$ hat die Nullstellen $-3$ und $-1$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Öffnungsfaktor $a$ ist negativ.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Geht man vom Scheitelpunkt 1 Einheit nach rechts, steigt der Graph um 1.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Geht man vom Scheitelpunkt 2 Einheiten nach rechts, steigt der Graph um 2.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der tiefste Punkt des Graphen ist $S(-1 \mid -4)$.
2. Falsch: Der Graph schneidet die $x$-Achse bei $-3$ und bei $1$. Die Stelle $-1$ gehört zum Scheitelpunkt.
3. Falsch: Die Parabel ist nach oben geöffnet, $a$ ist positiv.
4. Richtig: Der Graph verläuft durch $(0 \mid -3)$.
5. Falsch: Der Graph verläuft durch $(1 \mid 0)$. Er steigt auf diesem Stück um 4, nicht um 2.
</div>
</section>

<div class="ab-info" markdown="1">
Zwei Formen der Gleichung passen zu dem, was du am Graphen ablesen kannst:

| Form | Gleichung | dafür ablesen |
|---|---|---|
| **Scheitelpunktform** | $f(x)=a(x-d)^2+e$ | Scheitelpunkt $S(d \mid e)$ |
| **faktorisierte Form** | $f(x)=a(x-x_1)(x-x_2)$ | Nullstellen $x_1$ und $x_2$ |

In den Klammern steht jeweils ein Minus. Eine Nullstelle bei $-7$ ergibt deshalb den Faktor $x-(-7)=x+7$. Offen bleibt in beiden Formen der Öffnungsfaktor $a$. Wie er sich am Graphen zeigt, untersuchst du in Aufgabe 2.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Dargestellt sind die Graphen von $p(x)=2(x+4)^2-3$ und $q(x)=-0{,}5(x-3)^2+4$.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[{"name":"p(x)", "term":"2*(x+4)^2-3", "color":"#e6194b", "beschriftung_x":-2.2, "beschriftung_seite":"rechts"},{"name":"q(x)", "term":"-0.5*(x-3)^2+4", "color":"#4363d8", "beschriftung_x":1.2, "beschriftung_seite":"links"}]'
   xmin=-6 xmax=5 ymin=-6 ymax=5 xdtick=1 ydtick=1
%}
</div>

a) Lies am Graphen ab. Gehe dazu vom Scheitelpunkt aus nach rechts und notiere, um wie viel der Funktionswert steigt ($+$) oder fällt ($-$).

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:12%">Graph</th><th style="width:28%">Scheitelpunkt</th><th style="width:30%">Änderung bei 1 Einheit nach rechts</th><th style="width:30%">Änderung bei 2 Einheiten nach rechts</th></tr></thead>
<tbody>
<tr><td>$p$</td><td></td><td></td><td></td></tr>
<tr><td>$q$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Vergleiche mit den Gleichungen. Ergänze allgemein für den Öffnungsfaktor $a$.

Bei 1 Einheit nach rechts ändert sich der Funktionswert um $\luecke[20mm]$, bei 2 Einheiten um $\luecke[20mm]$.

c) Der Graph von $p$ wird so verschoben, dass sein Scheitelpunkt bei $(-1 \mid -5)$ liegt. Zeichne den Graphen der neuen Funktion $r$ mithilfe von b) in das Koordinatensystem und gib ihre Gleichung an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Graph | Scheitelpunkt | 1 Einheit nach rechts | 2 Einheiten nach rechts |
|---|---|---|---|
| $p$ | $(-4 \mid -3)$ | $+2$ | $+8$ |
| $q$ | $(3 \mid 4)$ | $-0{,}5$ | $-2$ |

b) Bei 1 Einheit ändert sich der Funktionswert um $a$, bei 2 Einheiten um $4a$. Der Grund: Der Abstand zum Scheitelpunkt wird quadriert, $1^2=1$ und $2^2=4$.

c) $r(x)=2(x+1)^2-5$. Der Öffnungsfaktor bleibt gleich. Gut zu zeichnen sind neben dem Scheitelpunkt $(0 \mid -3)$ und $(-2 \mid -3)$, denn $-5+2=-3$, sowie $(1 \mid 3)$ und $(-3 \mid 3)$, denn $-5+8=3$.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** Scheitelpunkt oder Nullstellen ablesen und in die passende Form einsetzen.
2. **Öffnungsfaktor $a$:** Liegt 1 Einheit neben dem Scheitelpunkt ein Gitterpunkt, $a$ als Änderung des Funktionswerts ablesen. Sonst einen anderen Gitterpunkt der Parabel in den Ansatz einsetzen und nach $a$ auflösen.
3. **Zweite Form:** $a$ übernehmen, es ist in beiden Formen gleich. Ohne Nullstellen gibt es keine faktorisierte Form.
4. **Kontrolle:** Einen weiteren abgelesenen Punkt in die Gleichung einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Dargestellt ist der Graph einer quadratischen Funktion $g$.

{% include graph.html
   funktionen='[{"name":"g(x)", "term":"-0.5*(x+4)*(x-2)", "beschriftung_x":1.2, "beschriftung_seite":"rechts"}]'
   xmin=-6 xmax=4 ymin=-5 ymax=6 xdtick=1 ydtick=1
%}

a) Vervollständige die Rechnung zur faktorisierten Form.

- Nullstellen $x_1=\luecke[15mm]$ und $x_2=\luecke[15mm]$, Ansatz $g(x)=a(\luecke[20mm])(\luecke[20mm])$
- Schnittpunkt mit der $y$-Achse: $(0 \mid \luecke[15mm])$. Einsetzen:

$$\begin{aligned}
a\cdot\luecke[15mm]\cdot\luecke[15mm] &= \luecke[15mm] \\
a &= \luecke[20mm]
\end{aligned}$$

- Faktorisierte Form: $g(x)=\luecke[60mm]$

b) Gib die Scheitelpunktform von $g$ an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Nullstellen $x_1=-4$ und $x_2=2$, Ansatz $g(x)=a(x+4)(x-2)$, Schnittpunkt mit der $y$-Achse $(0 \mid 4)$.

$$\begin{aligned}
a\cdot 4\cdot(-2) &= 4 \\
a &= -0{,}5
\end{aligned}$$

$g(x)=-0{,}5(x+4)(x-2)$

b) Der Scheitelpunkt ist $S(-1 \mid 4{,}5)$. Seine Stelle liegt in der Mitte der Nullstellen, und $g(-1)=-0{,}5\cdot 3\cdot(-3)=4{,}5$. Der Öffnungsfaktor ist derselbe: $g(x)=-0{,}5(x+1)^2+4{,}5$.

Zur Kontrolle: $g(0)=-0{,}5\cdot 1^2+4{,}5=4$. Das passt zum Graphen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Im Koordinatensystem sind Ausschnitte der Graphen von zwei quadratischen Funktionen $h$ und $k$ dargestellt.

{% include graph.html
   funktionen='[{"name":"h(x)", "term":"0.25*(x-3)^2+1", "color":"#3cb44b", "beschriftung_x":4.6, "beschriftung_seite":"links"},{"name":"k(x)", "term":"1.5*(x+4)*(x-1)", "color":"#f58231", "beschriftung_x":-4.3, "beschriftung_seite":"rechts"}]'
   xmin=-6 xmax=5 ymin=-7 ymax=4 xdtick=1 ydtick=1
%}

a) Scheitelpunktform oder faktorisierte Form? Entscheide für $h$ und für $k$ und begründe kurz.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme die Gleichung von $h$ in der gewählten Form.

<div class="ab-raum" style="--zeilen:5"></div>

c) Bestimme die Gleichung von $k$ in der gewählten Form.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $h$: Scheitelpunktform. Der Scheitelpunkt ist ablesbar, Nullstellen hat $h$ nicht, also gibt es keine faktorisierte Form. $k$: faktorisierte Form. Die Nullstellen sind ablesbar, der Scheitelpunkt liegt außerhalb des Ausschnitts.

b) $S(3 \mid 1)$, Ansatz $h(x)=a(x-3)^2+1$. Gitterpunkt $(5 \mid 2)$ einsetzen:

$$\begin{aligned}
a\cdot(5-3)^2+1 &= 2 \\
4a &= 1 \\
a &= 0{,}25
\end{aligned}$$

$h(x)=0{,}25(x-3)^2+1$

c) Nullstellen $-4$ und $1$, Ansatz $k(x)=a(x+4)(x-1)$. Gitterpunkt $(0 \mid -6)$ einsetzen:

$$\begin{aligned}
a\cdot(0+4)\cdot(0-1) &= -6 \\
-4a &= -6 \\
a &= 1{,}5
\end{aligned}$$

$k(x)=1{,}5(x+4)(x-1)$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="13" data-raum="5,3" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) Scheitelpunkt $S(-2 \mid 2)$, Ansatz $f(x)=a(x+2)^2+2$. Gitterpunkt $(0 \mid 0)$ einsetzen:

$$\begin{aligned}
a\cdot(0+2)^2+2 &= 0 \\
4a &= -2 \\
a &= -0{,}5
\end{aligned}$$

$f(x)=-0{,}5(x-(-2))^2+2=-0{,}5(x+2)^2+2$

b) Die Nullstellen sind $-4$ und $0$, der Öffnungsfaktor ist derselbe.

$f(x)=-0{,}5(x-(-4))(x-0)=-0{,}5x(x+4)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,3" data-titel="Aufgabe 6" data-zusatz="Berechne $f(1)$ mit beiden Gleichungen der fehlerhaften Lösung. Was zeigt das Ergebnis?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Eine Parabel hat den Scheitelpunkt $S(3 \mid -8)$ und schneidet die $x$-Achse bei $1$. Bestimme ohne Zeichnung ihre Gleichung in Scheitelpunktform und in faktorisierter Form.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Ansatz $f(x)=a(x-3)^2-8$. Punkt $(1 \mid 0)$ einsetzen:

$$\begin{aligned}
a\cdot(1-3)^2-8 &= 0 \\
4a &= 8 \\
a &= 2
\end{aligned}$$

Scheitelpunktform: $f(x)=2(x-3)^2-8$. Die Nullstelle $1$ liegt 2 Einheiten links von der Stelle $3$. Wegen der Symmetrie liegt die zweite 2 Einheiten rechts davon, bei $5$. Faktorisierte Form: $f(x)=2(x-1)(x-5)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,5,8,9" data-titel="Abschlusscheck"></div>
</section>
