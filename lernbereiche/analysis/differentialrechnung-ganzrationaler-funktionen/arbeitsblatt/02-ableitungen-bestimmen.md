---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Polynome ableiten"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__02
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/02-ableitungen-bestimmen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Kugel wird oben auf einer schrägen Bahn losgelassen und rollt hinunter. In den ersten 3 Sekunden gilt für die zurückgelegte Strecke

$$s(t)=t^2$$

Dabei ist $t$ die Zeit in Sekunden (s) seit dem Loslassen und $s(t)$ die Strecke in Metern (m). Die mittlere Änderungsrate $\frac{s(b)-s(a)}{b-a}$ gibt an, wie schnell die Kugel im Intervall $[a;b]$ **im Durchschnitt** rollt, in Metern pro Sekunde (m/s).
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wie weit ist die Kugel nach 3 Sekunden gerollt? <span class="ab-luecke"></span>

b) Wie schnell rollt sie in den ersten 3 Sekunden im Durchschnitt? <span class="ab-luecke"></span>

c) Was vermutest du: Wie schnell rollt sie genau nach 3 Sekunden? <span class="ab-optionen"><span class="ab-kreuz">langsamer als in b)</span><span class="ab-kreuz">genauso schnell wie in b)</span><span class="ab-kreuz">schneller als in b)</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $s(3)=3^2=9$, also 9 m.

b) $\frac{s(3)-s(0)}{3-0}=\frac{9-0}{3}=3$, also 3 m/s.

c) Schneller als in b): Die Kugel wird immer schneller. Am Anfang rollt sie langsamer als im Durchschnitt, am Ende schneller.
</div>
</section>

<div class="ab-info" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Oft interessiert die Änderung **genau an einer Stelle** $x_0$. Dazu betrachtet man Intervalle der Länge $h$, die an der Stelle $x_0$ beginnen, und macht $h$ immer kleiner. Der Punkt $Q$ rückt dann auf $P$ zu, und aus der **Sekante** durch $P$ und $Q$ wird die **Tangente**, die den Graphen in $P$ berührt.

Die mittlere Änderungsrate nähert sich dabei einem festen Wert, der **momentanen Änderungsrate** oder **Ableitung** $f'(x_0)$. Sie ist die Steigung der Tangente. Die Funktion $f'$, die jeder Stelle $x$ diese Steigung zuordnet, heißt **Ableitungsfunktion** oder kurz Ableitung von $f$.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
     {"name":"f(x)", "term":"0.25*x^2+1", "color":"#4363d8", "beschriftung_x":6.4, "beschriftung_seite":"links"},
     {"name":"Sekante", "term":"2.25*x-3.5", "color":"#e6194b", "dash":"dash", "beschriftung_x":4.6, "beschriftung_seite":"links"},
     {"name":"Tangente", "term":"1.5*x-1.25", "color":"#3cb44b", "dash":"dot", "beschriftung_x":6.6, "beschriftung_seite":"rechts_unten"}
   ]'
   punkte='[
     {"x":3,"y":3.25,"text":"P","label":"P(x₀ | f(x₀))","label_seite":"links"},
     {"x":6,"y":10,"text":"Q","label":"Q","label_seite":"rechts_unten"}
   ]'
   steigungsdreiecke='[{"x":3,"y":3.25,"dx":3,"dy":6.75,"dxLabel":"h","dyLabel":""}]'
   xmin=0 xmax=8 ymin=0 ymax=12
%}
</div>
</div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Für die Strecke der Kugel gilt $s(t)=t^2$ ($t$ in Sekunden, $s(t)$ in Metern). Wie schnell ist die Kugel genau nach 1 Sekunde?

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[{"name":"s(t)", "term":"x^2", "beschriftung_x":2.6, "beschriftung_seite":"links"}]'
   punkte='[{"x":1,"y":1,"text":"P","label":"P(1 | 1)","label_seite":"rechts_unten"}]'
   xmin=0 xmax=3.5 ymin=0 ymax=10 xachse="t in s" yachse="s(t) in m"
%}
</div>

a) Zeichne für $h=2$ und für $h=1$ die Sekante durch $P(1 \mid 1)$ und $Q(1+h \mid s(1+h))$ ein.

b) Ergänze die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th>Länge $h$</th><th>Intervall</th><th>$s(1+h)$</th><th>mittlere Änderungsrate $\frac{s(1+h)-s(1)}{h}$</th></tr></thead>
<tbody>
<tr><td>$2$</td><td>$[1;3]$</td><td>$9$</td><td>$\frac{9-1}{2}=4$</td></tr>
<tr><td>$1$</td><td>$[1;2]$</td><td></td><td></td></tr>
<tr><td>$0{,}5$</td><td>$[1;1{,}5]$</td><td></td><td></td></tr>
<tr><td>$0{,}1$</td><td>$[1;1{,}1]$</td><td></td><td></td></tr>
</tbody>
</table>

c) Welchem Wert nähert sich die mittlere Änderungsrate, wenn $h$ immer kleiner wird? $\;s'(1)=\luecke[15mm]$

d) Genauso erhält man $s'(1{,}5)=3$, $s'(2)=4$ und $s'(3)=6$. Welcher Term passt zu allen Werten? $\;s'(t)=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Sekante für $h=2$: durch $(1 \mid 1)$ und $(3 \mid 9)$; für $h=1$: durch $(1 \mid 1)$ und $(2 \mid 4)$.

b)

| Länge $h$ | Intervall | $s(1+h)$ | mittlere Änderungsrate |
|---|---|---|---|
| $2$ | $[1;3]$ | $9$ | $\frac{9-1}{2}=4$ |
| $1$ | $[1;2]$ | $4$ | $\frac{4-1}{1}=3$ |
| $0{,}5$ | $[1;1{,}5]$ | $2{,}25$ | $\frac{2{,}25-1}{0{,}5}=2{,}5$ |
| $0{,}1$ | $[1;1{,}1]$ | $1{,}21$ | $\frac{1{,}21-1}{0{,}1}=2{,}1$ |

c) $s'(1)=2$. Genau nach 1 Sekunde rollt die Kugel mit 2 m/s.

d) $s'(t)=2t$. Die Ableitung ist immer das Doppelte der Stelle.
</div>
</section>

<div class="ab-info" markdown="1">
Für ganzrationale Funktionen muss man diese Annäherung nicht jedes Mal durchrechnen. Drei **Ableitungsregeln** genügen:

| Regel | Aussage | Beispiel |
|---|---|---|
| **Potenzregel** | Der Exponent wandert als Faktor nach vorn und sinkt um $1$. | $(x^5)'=5x^4$ |
| **Faktorregel** | Ein konstanter Faktor bleibt erhalten. | $(2x^5)'=2\cdot 5x^4=10x^4$ |
| **Summenregel** | Eine Summe wird Summand für Summand abgeleitet. | $(x^5+x^3)'=5x^4+3x^2$ |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Normalform herstellen:** Steht der Term als Produkt da, zuerst ausmultiplizieren und zusammenfassen.
2. **Termweise ableiten**, Vorzeichen mitnehmen. Aus $ax$ wird $a$, eine Konstante ohne $x$ fällt weg.
3. **Kontrollieren:** Der Grad der Ableitung ist um $1$ kleiner als der Grad der Funktion (außer bei Konstanten).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Verbinde jeden Term mit seiner Ableitung.

<table class="ab-zuordnung">
<tr><td>$4x^2$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$0$</td></tr>
<tr><td>$4x$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$4x^3$</td></tr>
<tr><td>$4$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$-4x$</td></tr>
<tr><td>$x^4$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$8x$</td></tr>
<tr><td>$-2x^2$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$4$</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$(4x^2)'=8x$, $\;(4x)'=4$, $\;(4)'=0$, $\;(x^4)'=4x^3$, $\;(-2x^2)'=-4x$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Bestimme die erste Ableitung der Funktion $f(x)=x(x-3)^2$. Vervollständige die Rechnung.

Ausmultiplizieren:

$$
\begin{aligned}
f(x)&=x\cdot(x^2-\luecke[15mm]+\luecke[15mm])\\[2mm]
&=\luecke[60mm]
\end{aligned}
$$

Termweise ableiten:

$$f'(x)=\luecke[60mm]$$

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
$$
\begin{aligned}
f(x)&=x\cdot(x^2-6x+9)=x^3-6x^2+9x\\
f'(x)&=3x^2-12x+9
\end{aligned}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Nach starkem Regen wird der Wasserstand eines Bachs für $0\le t\le 12$ beschrieben durch

$$w(t)=-0{,}5t^3+6t^2+80$$

Dabei ist $t$ die Zeit in Stunden nach Beginn der Messung und $w(t)$ der Wasserstand in cm.

a) Bestimme $w'(t)$.

<div class="ab-raum" style="--zeilen:2"></div>

b) Was gibt $w'(t)$ an? Kreuze an.

<span class="ab-kreuz"></span>&nbsp;den Wasserstand zum Zeitpunkt $t$ in cm

<span class="ab-kreuz"></span>&nbsp;wie schnell sich der Wasserstand zum Zeitpunkt $t$ ändert, in cm pro Stunde

<span class="ab-kreuz"></span>&nbsp;die durchschnittliche Änderung des Wasserstands seit Beginn der Messung, in cm pro Stunde

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $w'(t)=-0{,}5\cdot 3t^2+6\cdot 2t=-1{,}5t^2+12t$

b) $w'(t)$ gibt an, wie schnell sich der Wasserstand zum Zeitpunkt $t$ ändert, in cm pro Stunde (momentane Änderungsrate).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="17" data-raum="0,0,0,0,2,5" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $f'(x)=0$

b) $g'(x)=1$

c) $h'(x)=-4x-0{,}5$

d) $k'(x)=1{,}5x^2-2x+1$

e) $p(x)=-x^2+2x$, also $p'(x)=-2x+2$

f) Ausmultiplizieren und ableiten:

$$
\begin{aligned}
q(x)&=-(x^4+3x^3+x^2-3x^2-9x-3)\\
&=-(x^4+3x^3-2x^2-9x-3)\\
&=-x^4-3x^3+2x^2+9x+3\\
q'(x)&=-4x^3-9x^2+4x+9
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Von einer Funktion $f$ ist nur die Ableitung bekannt: $f'(x)=6x^2-4x+3$.

a) Gib einen möglichen Funktionsterm $f(x)$ an.

<div class="ab-raum" style="--zeilen:2"></div>

b) Gib zwei weitere Funktionen mit derselben Ableitung an. Wie unterscheiden sich die Graphen der drei Funktionen?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Zum Beispiel $f(x)=2x^3-2x^2+3x$, denn $(2x^3)'=6x^2$, $(-2x^2)'=-4x$ und $(3x)'=3$.

b) Zum Beispiel $2x^3-2x^2+3x+1$ und $2x^3-2x^2+3x-5$. Eine Konstante fällt beim Ableiten weg, deshalb ist jede Zahl als letzter Summand möglich. Die Graphen haben dieselbe Form und sind nur nach oben oder unten verschoben.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,6,7,8,9" data-titel="Abschlusscheck"></div>
</section>
