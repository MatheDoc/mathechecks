---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Schnittpunkte zweier Geraden"
check_id: analysis__lineare-funktionen__08
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/08-schnittpunkte-vergleich.html
---

<div class="ab-szenario" markdown="1">
Eine lineare Funktion $f(x)=mx+b$ hat die **Steigung** $m$ und den **$y$-Achsenabschnitt** $b$. Ihr Graph ist eine Gerade. Zeichnet man zwei Geraden in dasselbe Koordinatensystem, stellen sich zwei Fragen: Wo treffen sie sich, und welche verläuft wo oberhalb der anderen? Das Diagramm zeigt die Graphen von $f(x)=0{,}5x-1$, $g(x)=-x+5$ und $h(x)=0{,}5x+2$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x-1", "beschriftung_x":7, "beschriftung_seite":"rechts_unten"},{"name":"g(x)", "term":"-x+5", "beschriftung_x":-1, "beschriftung_seite":"rechts"},{"name":"h(x)", "term":"0.5*x+2", "beschriftung_x":6, "beschriftung_seite":"links"}]'
   xmin=-2.5 xmax=8 ymin=-3 ymax=8 xdtick=1 ydtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Graphen von $f$ und $g$ schneiden sich im Punkt $(1 \mid 4)$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>An der Stelle $x=4$ haben $f$ und $g$ denselben Funktionswert.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Rechts von $x=4$ verläuft der Graph von $g$ oberhalb des Graphen von $f$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Graphen von $f$ und $h$ schneiden sich außerhalb des gezeigten Ausschnitts.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Der Schnittpunkt ist $(4 \mid 1)$. Zuerst steht die $x$-Koordinate, dann die $y$-Koordinate.
2. Richtig: $f(4)=0{,}5\cdot 4-1=1$ und $g(4)=-4+5=1$. Im Schnittpunkt stimmen die Funktionswerte überein.
3. Falsch: Rechts von $x=4$ liegt der Graph von $f$ oben, z. B. ist $f(6)=2$ und $g(6)=-1$.
4. Falsch: $f$ und $h$ haben dieselbe Steigung $0{,}5$. Die Geraden sind parallel und schneiden sich nie.
</div>
</section>

<div class="ab-info" markdown="1">
Im Schnittpunkt zweier Geraden haben beide Funktionen an derselben Stelle denselben Funktionswert. Deshalb werden die Funktionsterme **gleichgesetzt**: Die Lösung der Gleichung $f(x)=g(x)$ ist die **Schnittstelle** $x_S$, der Schnittpunkt ist $S(x_S \mid y_S)$. Wie viele Schnittpunkte es gibt, zeigen schon die Steigungen:

- **verschiedene Steigungen:** genau ein Schnittpunkt;
- **gleiche Steigung, verschiedene $y$-Achsenabschnitte:** Die Geraden sind parallel, es gibt keinen Schnittpunkt. Beim Gleichsetzen fällt $x$ heraus, und es bleibt eine falsche Aussage wie $-1=2$;
- **gleiche Steigung, gleicher $y$-Achsenabschnitt:** Die Geraden sind identisch und haben unendlich viele gemeinsame Punkte.

Am Schnittpunkt wechseln die Geraden ihre Reihenfolge: Die eine liegt links der Schnittstelle oben, die andere rechts davon.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** Funktionsterme gleichsetzen, $f(x)=g(x)$.
2. **$x$-Wert:** Gleichung nach $x$ auflösen, das ergibt $x_S$.
3. **$y$-Wert:** $x_S$ in eine der beiden Funktionsgleichungen einsetzen, zur Kontrolle auch in die andere.
4. **Vergleichsbereiche:** Rechts der Schnittstelle liegt der Graph mit der größeren Steigung oben, links davon der andere. Im Zweifel einen einfachen Wert einsetzen und vergleichen. Bei parallelen Geraden liegt der Graph mit dem größeren $y$-Achsenabschnitt überall oben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gegeben sind $f(x)=3x-4$ und $g(x)=-x+8$. Vervollständige die Rechnung.

a) Schnittstelle:

$$
\begin{align*}
3x-4 &= -x+8 \quad | +x\\
4x-4 &= \luecke[15mm] \quad | \luecke[15mm]\\
4x &= \luecke[15mm] \quad | \luecke[15mm]\\
x_S &= \luecke[15mm]
\end{align*}
$$

b) $y$-Koordinate: $\quad f(x_S)=\luecke[25mm]$, Kontrolle: $\quad g(x_S)=\luecke[25mm]$

Schnittpunkt: $\quad S\big(\luecke[15mm] \mid \luecke[15mm]\big)$

c) Die größere Steigung hat die Funktion $\luecke[15mm]$.

Für $x<x_S$ gilt $f(x)\luecke[15mm]g(x)$, für $x>x_S$ gilt $f(x)\luecke[15mm]g(x)$.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $4x-4=8 \;\vert +4$, $\;4x=12 \;\vert \div 4$, $\;x_S=3$

b) $f(3)=3\cdot 3-4=5$, Kontrolle: $g(3)=-3+8=5$. Schnittpunkt $S(3 \mid 5)$.

c) $f$ hat die größere Steigung, denn $3>-1$. Für $x<3$ gilt $f(x)<g(x)$, für $x>3$ gilt $f(x)>g(x)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Wie viele Schnittpunkte haben die Graphen? Entscheide ohne Rechnung und kreuze an.

<table>
<thead><tr><th>Funktionen</th><th style="width:20mm; text-align:center">keinen</th><th style="width:20mm; text-align:center">genau einen</th><th style="width:20mm; text-align:center">unendlich viele</th></tr></thead>
<tbody>
<tr><td>$f(x)=-3x+2$ und $g(x)=-3x-1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f(x)=4x-1$ und $g(x)=-x-1$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f(x)=0{,}5x+3$ und $g(x)=3+0{,}5x$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$f(x)=2x+5$ und $g(x)=5x+2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

Beim Paar ohne Schnittpunkt liegt der Graph von $\luecke[15mm]$ überall oberhalb des anderen.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
1. Keinen: gleiche Steigung $-3$, verschiedene $y$-Achsenabschnitte, die Geraden sind parallel.
2. Genau einen: Die Steigungen $4$ und $-1$ sind verschieden. Der gleiche $y$-Achsenabschnitt bedeutet nur, dass sich die Geraden auf der $y$-Achse schneiden, in $(0 \mid -1)$.
3. Unendlich viele: Steigung und $y$-Achsenabschnitt stimmen überein, nur die Reihenfolge der Summanden ist anders. Die Geraden sind identisch.
4. Genau einen: Die Steigungen $2$ und $5$ sind verschieden.

Parallel sind $f(x)=-3x+2$ und $g(x)=-3x-1$. Oben liegt der Graph von $f$, denn sein $y$-Achsenabschnitt ist größer, $2>-1$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="0" data-raum="5,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) $-4x-10=-3x-6 \;\vert +3x$, $\;-x-10=-6 \;\vert +10$, $\;-x=4 \;\vert \cdot(-1)$, $\;x_S=-4$

$f(-4)=-4\cdot(-4)-10=6$, Kontrolle: $g(-4)=-3\cdot(-4)-6=6$. Schnittpunkt $S(-4 \mid 6)$.

b) für $x<x_S$: $g$ hat die größere Steigung, denn $-3>-4$. Der Graph von $g$ liegt rechts der Schnittstelle oben, links davon der Graph von $f$. Probe mit $x=-5$: $f(-5)=10$, $g(-5)=9$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man an den $y$-Achsenabschnitten erkennen können, dass die Vergleichsbereiche nicht stimmen?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

a) Die Graphen von $f(x)=2x+b$ und $g(x)=-x+4$ schneiden sich an der Stelle $x_S=-2$. Bestimme $b$ und den Schnittpunkt.

<div class="ab-raum" style="--zeilen:4"></div>

b) Gib zwei verschiedene lineare Funktionen an, deren Graphen sich im Punkt $P(1 \mid 2)$ schneiden.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Im Schnittpunkt gilt $f(-2)=g(-2)$. Es ist $g(-2)=2+4=6$, also $2\cdot(-2)+b=6$, $\;-4+b=6$ und $b=10$. Schnittpunkt $S(-2 \mid 6)$.

b) Zum Beispiel $f(x)=3x-1$ und $g(x)=-2x+4$: $f(1)=2$ und $g(1)=2$. Richtig ist jedes Paar mit verschiedenen Steigungen, dessen Graphen beide durch $P$ gehen, also $f(x)=mx+b$ mit $m+b=2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,5,8,9" data-titel="Abschlusscheck"></div>
</section>
