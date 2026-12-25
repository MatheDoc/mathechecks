---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Tangente und Normale aufstellen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__04
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/04-tangentengleichung.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Auto fährt auf einer vereisten Straße durch eine Kurve. Im Punkt $P$ verlieren die Reifen die Haftung, und das Auto rutscht geradeaus weiter. Das Bild zeigt die Straße von oben. Sie verläuft wie der Graph der Funktion

$$f(x)=-0{,}25x^2+2x$$

Das Auto fährt von links nach rechts. Durch $P$ sind drei Geraden eingezeichnet.

<div style="width:94mm; margin:0 auto">
{% include graph.html
   funktionen='[
     {"name":"Straße", "term":"-0.25*x^2+2*x", "color":"#4363d8", "beschriftung_x":7.4, "beschriftung_seite":"rechts"},
     {"name":"Gerade 1", "term":"-x+5", "color":"#3cb44b", "dash":"dash", "beschriftung_x":6.2, "beschriftung_seite":"links_unten"},
     {"name":"Gerade 2", "term":"x+1", "color":"#e6194b", "dash":"dash", "beschriftung_x":4.4, "beschriftung_seite":"links"},
     {"name":"Gerade 3", "term":"0.5*x+2", "color":"#f58231", "dash":"dash", "beschriftung_x":6.8, "beschriftung_seite":"rechts_unten"}
   ]'
   punkte='[{"x":2,"y":3,"text":"P","label":"P(2 | 3)","ax":14,"ay":62}]'
   xmin=0 xmax=9 ymin=-2 ymax=6
%}
</div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Auf welcher Geraden rutscht das Auto weiter? <span class="ab-optionen"><span class="ab-kreuz">Gerade 1</span><span class="ab-kreuz">Gerade 2</span><span class="ab-kreuz">Gerade 3</span></span>

b) Welche Gerade steht senkrecht auf der Straße? <span class="ab-optionen"><span class="ab-kreuz">Gerade 1</span><span class="ab-kreuz">Gerade 2</span><span class="ab-kreuz">Gerade 3</span></span>

c) Eine Gerade $y=mx+b$ mit der Steigung $m=2$ verläuft durch den Punkt $(3 \mid 1)$. $\;b=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Gerade 2. Sie hat in $P$ dieselbe Richtung wie die Straße.

b) Gerade 1

c) Einsetzen ergibt $1=2\cdot 3+b$, also $b=-5$.
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Die **Tangente** an den Graphen von $f$ an der Stelle $x_0$ berührt den Graphen im **Berührpunkt** $P(x_0 \mid f(x_0))$. Sie hat dort dieselbe Steigung wie der Graph: $m=f'(x_0)$.

Die **Normale** ist die Gerade, die in $P$ senkrecht auf der Tangente steht. Das Produkt der beiden Steigungen ist dann $-1$. Die Normale hat deshalb die Steigung $m_n=-\dfrac{1}{f'(x_0)}$.

**Sonderfall** $f'(x_0)=0$: Die Tangente verläuft waagerecht. Die Normale ist die senkrechte Gerade $x=x_0$.
</div>
<div style="flex:1; min-width:0; margin:-5mm 0 -6mm">
{% include graph.html
   funktionen='[
     {"name":"f(x)", "term":"0.25*x^2+1", "color":"#4363d8", "beschriftung_x":2.2, "beschriftung_seite":"links"},
     {"name":"Tangente", "term":"2*x-3", "color":"#e6194b", "dash":"dash", "beschriftung_x":2.6, "beschriftung_seite":"rechts_unten"},
     {"name":"Normale", "term":"-0.5*x+7", "color":"#3cb44b", "dash":"dot", "beschriftung_x":6.2, "beschriftung_seite":"links_unten"}
   ]'
   punkte='[{"x":4,"y":5,"text":"P","label":"P(x₀ | f(x₀))","ax":78,"ay":-26}]'
   xmin=0 xmax=8 ymin=0 ymax=8
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ableitung** $f'(x)$ bilden. Ein Produkt vorher ausmultiplizieren.
2. **Berührpunkt:** $y_0=f(x_0)$ berechnen.
3. **Steigung:** $m=f'(x_0)$ berechnen. Für die Normale daraus $m_n$ bestimmen.
4. **Gleichung:** Steigung und Berührpunkt in $y=mx+b$ einsetzen und nach $b$ auflösen.

Eine gegebene Gerade $g$ ist nur dann die Tangente an der Stelle $x_0$, wenn **Punkt und Steigung** passen: $g(x_0)=f(x_0)$, und $g$ hat die Steigung $f'(x_0)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

In jeder Spalte gehören Tangente und Normale zur selben Stelle. Ergänze die Steigungen.

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:32mm">Tangente: $m$</th><td>$4$</td><td>$-1$</td><td>$-\frac{1}{3}$</td><td>$0{,}2$</td><td></td></tr>
<tr><th>Normale: $m_n$</th><td></td><td></td><td></td><td></td><td>$10$</td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Das Produkt der beiden Steigungen ist immer $-1$.

| Tangente: $m$ | $4$ | $-1$ | $-\frac{1}{3}$ | $0{,}2$ | $-\frac{1}{10}=-0{,}1$ |
|---|---|---|---|---|---|
| **Normale: $m_n$** | $-\frac{1}{4}=-0{,}25$ | $1$ | $3$ | $-5$ | $10$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}5x^3-2x^2+3$. Vervollständige die Rechnungen.

Ableitung:

$$f'(x)=\luecke[45mm]$$

a) Tangente an der Stelle $x=2$:

$$
\begin{aligned}
f(2)&=\luecke[55mm]=\luecke[15mm]\\[2mm]
m=f'(2)&=\luecke[55mm]=\luecke[15mm]
\end{aligned}
$$

$m$ und $P(2 \mid \luecke[15mm])$ in $y=mx+b$ einsetzen:

$$
\begin{aligned}
\luecke[15mm]&=\luecke[15mm]\cdot 2+b\\[2mm]
b&=\luecke[15mm]
\end{aligned}
$$

Ergebnis: $\;t(x)=\luecke[35mm]$

b) Normale an der Stelle $x=2$:

$$
\begin{aligned}
m_n&=-\frac{1}{\luecke[15mm]}=\luecke[15mm]\\[2mm]
\luecke[15mm]&=\luecke[15mm]\cdot 2+b\\[2mm]
b&=\luecke[15mm]
\end{aligned}
$$

Ergebnis: $\;n(x)=\luecke[35mm]$

c) Ist die Gerade $g(x)=8x-30$ die Tangente an der Stelle $x=4$?

<table class="ab-ausfuelltabelle">
<thead><tr><th>An der Stelle $x=4$</th><th>Graph von $f$</th><th>Gerade $g$</th></tr></thead>
<tbody>
<tr><td>Funktionswert</td><td></td><td></td></tr>
<tr><td>Steigung</td><td></td><td></td></tr>
</tbody>
</table>

<span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein, der Punkt passt nicht</span><span class="ab-kreuz">nein, die Steigung passt nicht</span></span>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Ableitung: $f'(x)=1{,}5x^2-4x$

a)

$$
\begin{aligned}
f(2)&=0{,}5\cdot 2^3-2\cdot 2^2+3=4-8+3=-1\\
m=f'(2)&=1{,}5\cdot 2^2-4\cdot 2=6-8=-2
\end{aligned}
$$

$m$ und $P(2 \mid -1)$ einsetzen: $-1=-2\cdot 2+b$, also $b=3$ und $t(x)=-2x+3$.

b) $m_n=-\frac{1}{-2}=0{,}5$. Einsetzen: $-1=0{,}5\cdot 2+b$, also $b=-2$ und $n(x)=0{,}5x-2$.

c)

$$
\begin{aligned}
f(4)&=0{,}5\cdot 4^3-2\cdot 4^2+3=32-32+3=3\\
g(4)&=8\cdot 4-30=2\\
f'(4)&=1{,}5\cdot 4^2-4\cdot 4=24-16=8
\end{aligned}
$$

Nein, der Punkt passt nicht: $g$ hat zwar mit $8$ die richtige Steigung, geht aber nicht durch $(4 \mid 3)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Der Graph gehört zur Funktion $f(x)=0{,}5x^2-2x+3$.

<div class="ab-zeichnen" style="width:124mm; margin:0 auto" markdown="1">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2-2*x+3", "beschriftung_x":0.2, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":4,"y":3,"text":"P","label":"P(4 | 3)","label_seite":"rechts_unten"}]'
   xmin=-1 xmax=8 ymin=-1 ymax=8 xdtick=1 ydtick=1
%}
</div>

a) Berechne die Steigung der Tangente im Punkt $P$ und die Steigung der Normale in $P$. Zeichne beide Geraden ein.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme die Gleichungen der beiden Geraden aus a).

<div class="ab-raum" style="--zeilen:4"></div>

c) Zeichne auch an der Stelle $x=2$ die Tangente und die Normale ein und gib ihre Gleichungen an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $f'(x)=x-2$, also $m=f'(4)=2$ und $m_n=-\frac{1}{2}=-0{,}5$. Die Tangente verläuft von $P$ aus 1 nach rechts und 2 nach oben, die Normale 2 nach rechts und 1 nach unten.

b) Tangente: $3=2\cdot 4+b$, also $b=-5$ und $t(x)=2x-5$.

Normale: $3=-0{,}5\cdot 4+b$, also $b=5$ und $n(x)=-0{,}5x+5$.

c) $f(2)=1$ und $f'(2)=0$. Die Tangente ist die waagerechte Gerade $t(x)=1$, die Normale die senkrechte Gerade $x=2$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="11" data-raum="6,5,4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
Ausmultiplizieren und ableiten: $f(x)=0{,}25x^3-0{,}5x^2$ und $f'(x)=0{,}75x^2-x$

a)

$$
\begin{aligned}
f(-2)&=0{,}25\cdot(-2)^3-0{,}5\cdot(-2)^2=-2-2=-4\\
m=f'(-2)&=0{,}75\cdot(-2)^2-(-2)=3+2=5
\end{aligned}
$$

Einsetzen: $-4=5\cdot(-2)+b$, also $b=6$ und $t(x)=5x+6$.

b)

$$
\begin{aligned}
f(2)&=0{,}25\cdot 2^3-0{,}5\cdot 2^2=2-2=0\\
f'(2)&=0{,}75\cdot 2^2-2=3-2=1\\
m_n&=-\frac{1}{1}=-1
\end{aligned}
$$

Einsetzen: $0=-1\cdot 2+b$, also $b=2$ und $n(x)=-x+2$.

c) Punkt: $f(1)=0{,}25-0{,}5=-0{,}25$ und $g(1)=-1{,}25+1=-0{,}25$, das passt. Steigung: $f'(1)=0{,}75-1=-0{,}25$, aber $g$ hat die Steigung $-1{,}25$. Also nein, die Steigung passt nicht.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Die vereiste Straße verläuft von oben gesehen wie der Graph der Funktion $f(x)=-0{,}25x^2+2x$. Das Auto fährt von links nach rechts und rutscht ab dem Punkt $P(2 \mid 3)$ auf der Tangente weiter. Im Punkt $B(6 \mid 7)$ steht ein Baum. Rutscht das Auto genau auf den Baum zu? Rechne nach.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
$f'(x)=-0{,}5x+2$, also $m=f'(2)=-1+2=1$. Einsetzen von $P(2 \mid 3)$: $3=1\cdot 2+b$, also $b=1$ und $t(x)=x+1$.

Baum: $t(6)=6+1=7$. Der Punkt $B(6 \mid 7)$ liegt auf der Tangente, das Auto rutscht genau auf den Baum zu.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Durch den Punkt $Q(0 \mid -3)$ verlaufen zwei Tangenten an den Graphen der Funktion $f(x)=x^2+1$. Bezeichne die unbekannte Berührstelle mit $u$. Bestimme die beiden Berührpunkte und die Gleichungen der Tangenten.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
Mit $f'(x)=2x$ hat die Tangente an der Stelle $u$ die Steigung $2u$. Weil sie durch $Q(0 \mid -3)$ verläuft, ist $b=-3$, also $t(x)=2u\cdot x-3$. Außerdem verläuft sie durch den Berührpunkt $P(u \mid u^2+1)$:

$$
\begin{aligned}
u^2+1&=2u\cdot u-3 && \mid -u^2+3\\
4&=u^2
\end{aligned}
$$

Also ist $u_1=-2$ und $u_2=2$. Die Berührpunkte sind $P_1(-2 \mid 5)$ und $P_2(2 \mid 5)$, die Tangenten $t_1(x)=-4x-3$ und $t_2(x)=4x-3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,5,7,9" data-titel="Abschlusscheck"></div>
</section>
