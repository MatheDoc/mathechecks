---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Funktion und Ableitung auswerten"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__03
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/03-funktion-und-ableitung-auswerten.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Nach starkem Regen steigt der Wasserstand eines Bachs und geht später wieder zurück. In den ersten 12 Stunden wird er beschrieben durch

$$w(t)=-0{,}5t^3+6t^2+80$$

Dabei ist $t$ die Zeit in Stunden (h) nach Beginn der Messung und $w(t)$ der Wasserstand in cm.

{% include graph.html
   funktionen='[{"name":"w(t)", "term":"-0.5*x^3+6*x^2+80", "beschriftung_x":3.4, "beschriftung_seite":"links"}]'
   xmin=0 xmax=12 ymin=0 ymax=240 xachse="t in h" yachse="w(t) in cm"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Lies am Graphen ab.

a) Wie hoch steht das Wasser nach 4 Stunden? <span class="ab-luecke"></span>

b) Wann steht das Wasser 160 cm hoch? <span class="ab-luecke" style="min-width:60mm"></span>

c) Wann steigt das Wasser schneller? <span class="ab-optionen"><span class="ab-kreuz">nach 4 Stunden</span><span class="ab-kreuz">nach 7 Stunden</span></span>

d) Wie ändert sich der Wasserstand nach 11 Stunden? <span class="ab-optionen"><span class="ab-kreuz">er steigt</span><span class="ab-kreuz">er sinkt</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) etwa 144 cm

b) zweimal: nach etwa 4,7 Stunden und nach etwa 10,6 Stunden

c) nach 4 Stunden, denn dort verläuft der Graph steiler

d) Er sinkt, denn der Graph fällt dort.
</div>
</section>

<div class="ab-info" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Zu jeder Stelle $x_0$ gehören zwei verschiedene Werte:

- Der **Funktionswert** $f(x_0)$ sagt, wie hoch der Graph an dieser Stelle liegt. Er ist die <span style="white-space:nowrap">$y$-Koordinate</span> des Punktes $P(x_0 \mid f(x_0))$.
- Der **Wert der Ableitung** $f'(x_0)$ sagt, wie steil der Graph dort verläuft. Er ist die Steigung der Tangente in $P$ und heißt deshalb auch **Tangentensteigung**.

Im Bild ist $f(x)=0{,}25x^2+1$ und $f'(x)=0{,}5x$. An der Stelle $x_0=4$ ist der Funktionswert $f(4)=5$, die Tangentensteigung aber $f'(4)=2$.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
     {"name":"f(x)", "term":"0.25*x^2+1", "color":"#4363d8", "beschriftung_x":1.6, "beschriftung_seite":"oben"},
     {"name":"Tangente", "term":"2*x-3", "color":"#3cb44b", "dash":"dot", "beschriftung_x":2.4, "beschriftung_seite":"rechts_unten"}
   ]'
   punkte='[{"x":4,"y":5,"text":"P","label":"P(4 | 5)","label_seite":"links"}]'
   steigungsdreiecke='[{"x":4,"y":5,"dx":1,"dy":2,"dxLabel":"1","dyLabel":"2"}]'
   xmin=0 xmax=7 ymin=0 ymax=10
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Funktion oder Ableitung?** Geht es um den Funktionswert, arbeitest du mit $f(x)$. Geht es um die Steigung oder darum, wie schnell sich etwas ändert, arbeitest du mit $f'(x)$.
2. **Einsetzen oder Gleichung lösen?** Ist die Stelle gegeben, setzt du sie ein. Ist der Wert gegeben, löst du eine Gleichung: $f(x)=y_0$ für den Funktionswert $y_0$, $f'(x)=m$ für die Steigung $m$.
3. **Gleichung lösen:** Eine lineare Gleichung löst du nach $x$ auf. Sonst bringst du alles auf eine Seite. Kommt $x$ in jedem Summanden vor, klammerst du $x$ aus. Bei einer quadratischen Gleichung teilst du sonst durch den Faktor vor $x^2$ und verwendest die $pq$-Formel. Gib alle Lösungen an.
4. **Ist ein Punkt gesucht**, gehört zur Stelle noch die $y$-Koordinate. Sie wird immer mit $f(x)$ berechnet.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gesucht ist etwas über eine Funktion $f$. Verbinde mit dem passenden Ansatz.

<table class="ab-zuordnung">
<tr><td>Funktionswert an der Stelle $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)=3$ lösen</td></tr>
<tr><td>Stellen mit dem Funktionswert $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)=0$ lösen</td></tr>
<tr><td>Tangentensteigung an der Stelle $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(3)$ berechnen</td></tr>
<tr><td>Stellen mit der Tangentensteigung $3$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(x)=0$ lösen</td></tr>
<tr><td>Nullstellen&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f(x)=3$ lösen</td></tr>
<tr><td>Stellen mit waagerechter Tangente&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(3)$ berechnen</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Funktionswert an der Stelle $3$: $f(3)$ berechnen
- Stellen mit dem Funktionswert $3$: $f(x)=3$ lösen
- Tangentensteigung an der Stelle $3$: $f'(3)$ berechnen
- Stellen mit der Tangentensteigung $3$: $f'(x)=3$ lösen
- Nullstellen: $f(x)=0$ lösen
- Stellen mit waagerechter Tangente: $f'(x)=0$ lösen, denn waagerechte Geraden haben die Steigung $0$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=x^3-6x^2+9x$ mit $f'(x)=3x^2-12x+9$. Vervollständige die Rechnungen.

a) Funktionswert an der Stelle $x=4$:

$$f(4)=\luecke[60mm]=\luecke[15mm]$$

b) Alle Stellen mit $f(x)=0$:

$$
\begin{aligned}
x^3-6x^2+9x&=0\\[2mm]
x\cdot(\luecke[45mm])&=0
\end{aligned}
$$

Also gilt $x=\luecke[15mm]$ oder $\luecke[45mm]=0$.

Mit der $pq$-Formel: $\;x=3\pm\sqrt{\luecke[25mm]}=\luecke[15mm]$

Stellen: $\;x=\luecke[15mm]\;$ und $\;x=\luecke[15mm]$

c) Tangentensteigung an der Stelle $x=2$:

$$f'(2)=\luecke[60mm]=\luecke[15mm]$$

d) Alle Punkte des Graphen, in denen die Tangente die Steigung $24$ hat:

$$
\begin{aligned}
\luecke[45mm]&=24 && \mid -24\\[2mm]
3x^2-12x-\luecke[15mm]&=0 && \mid :3\\[2mm]
\luecke[45mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[25mm]}=\luecke[15mm]\pm\luecke[15mm]$

Zugehörige $y$-Koordinaten:

$$
\begin{aligned}
x_1&=\luecke[15mm] & f(x_1)&=\luecke[60mm]=\luecke[15mm]\\[2mm]
x_2&=\luecke[15mm] & f(x_2)&=\luecke[60mm]=\luecke[15mm]
\end{aligned}
$$

Punkte: $\;P_1(\luecke[15mm] \mid \luecke[15mm])\;$ und $\;P_2(\luecke[15mm] \mid \luecke[15mm])$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $f(4)=4^3-6\cdot 4^2+9\cdot 4=64-96+36=4$

b)

$$
\begin{aligned}
x^3-6x^2+9x&=0\\
x\cdot(x^2-6x+9)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $x^2-6x+9=0$. Mit der $pq$-Formel: $x=3\pm\sqrt{3^2-9}=3$. Die Stellen sind $x=0$ und $x=3$.

c) $f'(2)=3\cdot 2^2-12\cdot 2+9=12-24+9=-3$

d)

$$
\begin{aligned}
3x^2-12x+9&=24 && \mid -24\\
3x^2-12x-15&=0 && \mid :3\\
x^2-4x-5&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=2\pm\sqrt{2^2+5}=2\pm 3$, also $x_1=-1$ und $x_2=5$.

$y$-Koordinaten: $f(-1)=-1-6-9=-16$ und $f(5)=125-150+45=20$. Die Punkte sind $P_1(-1 \mid -16)$ und $P_2(5 \mid 20)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="2,2,6,6" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) $f(2)=0{,}4\cdot 2^3+2{,}4\cdot 2^2+3{,}2\cdot 2+3=3{,}2+9{,}6+6{,}4+3=22{,}2$

b) $m=f'(-3)=1{,}2\cdot(-3)^2+4{,}8\cdot(-3)+3{,}2=10{,}8-14{,}4+3{,}2=-0{,}4$

c)

$$
\begin{aligned}
1{,}2x^2+4{,}8x+3{,}2&=9{,}2 && \mid -9{,}2\\
1{,}2x^2+4{,}8x-6&=0 && \mid :1{,}2\\
x^2+4x-5&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=-2\pm\sqrt{(-2)^2+5}=-2\pm 3$. Die Stellen sind $x_1=-5$ und $x_2=1$.

d)

$$
\begin{aligned}
0{,}4x^3+2{,}4x^2+3{,}2x+3&=3 && \mid -3\\
0{,}4x^3+2{,}4x^2+3{,}2x&=0\\
x\cdot(0{,}4x^2+2{,}4x+3{,}2)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $0{,}4x^2+2{,}4x+3{,}2=0$. Teilen durch $0{,}4$ ergibt $x^2+6x+8=0$. Mit der $pq$-Formel: $x=-3\pm\sqrt{(-3)^2-8}=-3\pm 1$. Die Stellen sind $x_1=-4$, $x_2=-2$ und $x_3=0$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Der Wasserstand des Bachs nach starkem Regen wird für $0\le t\le 12$ beschrieben durch

$$w(t)=-0{,}5t^3+6t^2+80 \quad\text{mit}\quad w'(t)=-1{,}5t^2+12t$$

Dabei ist $t$ die Zeit in Stunden nach Beginn der Messung und $w(t)$ der Wasserstand in cm.

a) Wie schnell ändert sich der Wasserstand nach 10 Stunden? Steigt oder sinkt er?

<div class="ab-raum" style="--zeilen:3"></div>

b) Zu welchen Zeitpunkten steigt das Wasser um 18 cm pro Stunde?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $w'(10)=-1{,}5\cdot 10^2+12\cdot 10=-150+120=-30$. Der Wasserstand sinkt zu diesem Zeitpunkt um 30 cm pro Stunde.

b)

$$
\begin{aligned}
-1{,}5t^2+12t&=18 && \mid -18\\
-1{,}5t^2+12t-18&=0 && \mid :(-1{,}5)\\
t^2-8t+12&=0
\end{aligned}
$$

Mit der $pq$-Formel: $t_{1,2}=4\pm\sqrt{4^2-12}=4\pm 2$. Das Wasser steigt nach 2 Stunden und nach 6 Stunden um 18 cm pro Stunde.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben ist die Funktion $f(x)=x^3-3x^2$ mit $f'(x)=3x^2-6x$.

Manche Steigungen kommen beim Graphen von $f$ an zwei Stellen vor, andere gar nicht. Nur eine Steigung $m$ kommt genau einmal vor. Bestimme $m$ und den zugehörigen Punkt des Graphen.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
$$
\begin{aligned}
3x^2-6x&=m && \mid -m\\
3x^2-6x-m&=0 && \mid :3\\
x^2-2x-\tfrac{m}{3}&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=1\pm\sqrt{1+\frac{m}{3}}$. Genau eine Lösung gibt es, wenn unter der Wurzel $0$ steht: $1+\frac{m}{3}=0$, also $m=-3$. Dann ist $x=1$, und mit $f(1)=1-3=-2$ ergibt sich der Punkt $(1 \mid -2)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="3,6,7,8,9" data-titel="Abschlusscheck"></div>
</section>
