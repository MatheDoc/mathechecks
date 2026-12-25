---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Mittlere Änderungsrate berechnen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__01
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/01-mittlere-aenderungsrate.html
---

<div class="ab-szenario" markdown="1">
Bei einer Geraden ist die Steigung überall gleich: $m=\frac{\Delta y}{\Delta x}$, die Änderung von $y$ geteilt durch die Änderung von $x$. Die Graphen anderer ganzrationaler Funktionen verlaufen dagegen mal steiler, mal flacher, viele steigen und fallen abwechselnd. Das zeigt der Graph der Funktion

$$f(x)=x^3-6x^2+9x$$

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "beschriftung_x":4.2, "beschriftung_seite":"rechts"}]'
   punkte='[
     {"x":0,"y":0,"text":"(0 | 0)","label":"(0 | 0)","label_seite":"rechts_unten"},
     {"x":1,"y":4,"text":"(1 | 4)","label":"(1 | 4)","label_seite":"oben"},
     {"x":3,"y":0,"text":"(3 | 0)","label":"(3 | 0)","label_seite":"unten"},
     {"x":4,"y":4,"text":"(4 | 4)","label":"(4 | 4)","label_seite":"rechts"}
   ]'
   xmin=-1 xmax=5 ymin=-2.5 ymax=6
%}

Einen Abschnitt der $x$-Achse gibt man als **Intervall** an: $[1;3]$ enthält alle Stellen von $x=1$ bis $x=3$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Im Intervall $[1;3]$ fällt der Graph von $f$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von $x=1$ bis $x=3$ ändert sich der Funktionswert von $f$ um $+4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Es gilt $f(-1)=-4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Gerade durch die Punkte $(3 \mid 0)$ und $(4 \mid 4)$ hat die Steigung $4$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Graph fällt von $(1 \mid 4)$ bis $(3 \mid 0)$.
2. Falsch: Der Funktionswert sinkt von $4$ auf $0$, er ändert sich um $0-4=-4$.
3. Falsch: $f(-1)=(-1)^3-6\cdot(-1)^2+9\cdot(-1)=-1-6-9=-16$.
4. Richtig: $m=\frac{4-0}{4-3}=4$.
</div>
</section>

<div class="ab-info" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Die **mittlere Änderungsrate** beschreibt, wie stark sich eine Funktion in einem ganzen Intervall im Durchschnitt verändert. Für eine Funktion $f$ auf dem Intervall $[a;b]$ gilt:

$$m_{[a;b]}=\frac{f(b)-f(a)}{b-a}$$

Graphisch ist sie die Steigung der **Sekante**, also der Geraden durch die Punkte $(a \mid f(a))$ und $(b \mid f(b))$. Es zählen nur diese beiden Punkte. Wie der Graph dazwischen verläuft, spielt keine Rolle.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
     {"name":"f(x)", "term":"0.25*x^2+1", "color":"#4363d8", "beschriftung_x":6.4, "beschriftung_seite":"links"},
     {"name":"Sekante", "term":"2.25*x-3.5", "color":"#e6194b", "dash":"dash", "beschriftung_x":4.6, "beschriftung_seite":"links"}
   ]'
   punkte='[
     {"x":3,"y":3.25,"text":"(a | f(a))","label":"(a | f(a))","label_seite":"links"},
     {"x":6,"y":10,"text":"(b | f(b))","label":"(b | f(b))","label_seite":"rechts_unten"}
   ]'
   steigungsdreiecke='[{"x":3,"y":3.25,"dx":3,"dy":6.75,"dxLabel":"b − a","dyLabel":"f(b) − f(a)"}]'
   xmin=0 xmax=8 ymin=0 ymax=12
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Funktionswerte** an beiden Intervallgrenzen berechnen. Negative Zahlen in Klammern einsetzen.
2. **Formel anwenden:** oben die Änderung des Funktionswerts, unten die Länge des Intervalls. In beiden Differenzen steht der Wert zur rechten Grenze vorn.
3. **Deuten:** Das Ergebnis ist die durchschnittliche Änderung pro Einheit. Ist es positiv, nimmt der Funktionswert im Durchschnitt zu, ist es negativ, nimmt er ab. In Sachaufgaben gehört eine Einheit dazu, z. B. Meter pro Sekunde.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Graph gehört zur Funktion $f(x)=x^3-6x^2+9x$.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "beschriftung_x":4.2, "beschriftung_seite":"rechts"}]'
   xmin=-1 xmax=5 ymin=-2.5 ymax=6
%}
</div>

a) Zeichne für jedes Intervall aus der Tabelle die Sekante ein.

b) Lies die Funktionswerte an den Intervallgrenzen ab und berechne die mittlere Änderungsrate.

<table class="ab-ausfuelltabelle">
<thead><tr><th>Intervall $[a;b]$</th><th>$f(a)$</th><th>$f(b)$</th><th>$m_{[a;b]}$</th></tr></thead>
<tbody>
<tr><td>$[0;1]$</td><td></td><td></td><td></td></tr>
<tr><td>$[1;3]$</td><td></td><td></td><td></td></tr>
<tr><td>$[0;3]$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

c) Woran erkennst du an der Sekante, ob die mittlere Änderungsrate positiv, negativ oder null ist?

<div class="ab-raum" style="--zeilen:2"></div>

d) „Im Intervall $[0;3]$ ist $f$ konstant.“ Stimmt das?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Sekante zu $[0;1]$: durch $(0 \mid 0)$ und $(1 \mid 4)$; zu $[1;3]$: durch $(1 \mid 4)$ und $(3 \mid 0)$; zu $[0;3]$: durch $(0 \mid 0)$ und $(3 \mid 0)$, sie liegt auf der $x$-Achse.

b)

| Intervall $[a;b]$ | $f(a)$ | $f(b)$ | $m_{[a;b]}$ |
|---|---|---|---|
| $[0;1]$ | $0$ | $4$ | $\frac{4-0}{1-0}=4$ |
| $[1;3]$ | $4$ | $0$ | $\frac{0-4}{3-1}=-2$ |
| $[0;3]$ | $0$ | $0$ | $\frac{0-0}{3-0}=0$ |

c) Positiv: Die Sekante steigt. Negativ: Die Sekante fällt. Null: Die Sekante verläuft waagerecht.

d) Nein. $f(0)$ und $f(3)$ sind zwar gleich, aber dazwischen steigt der Graph bis $4$ und fällt wieder.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Berechne die mittlere Änderungsrate der Funktion $f(x)=-x^3+3x^2+2$ im Intervall $[-2;1]$. Vervollständige die Rechnung.

Funktionswerte an den Intervallgrenzen:

$$
\begin{aligned}
f(-2)&=-(-2)^3+3\cdot(\luecke[15mm])^2+2=\luecke[15mm]+\luecke[15mm]+2=\luecke[15mm]\\[2mm]
f(1)&=\luecke[45mm]=\luecke[15mm]
\end{aligned}
$$

Formel anwenden:

$$
m_{[-2;1]}=\frac{f(1)-f(-2)}{1-(-2)}=\frac{\luecke[15mm]-\luecke[15mm]}{\luecke[15mm]}=\frac{\luecke[15mm]}{\luecke[15mm]}=\luecke[15mm]
$$

Im Durchschnitt nimmt der Funktionswert um <span class="ab-luecke"></span> pro $x$-Einheit <span class="ab-luecke"></span>.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f(-2)&=-(-2)^3+3\cdot(-2)^2+2=8+12+2=22\\
f(1)&=-1^3+3\cdot 1^2+2=4\\
m_{[-2;1]}&=\frac{f(1)-f(-2)}{1-(-2)}=\frac{4-22}{3}=\frac{-18}{3}=-6
\end{aligned}
$$

Im Durchschnitt nimmt der Funktionswert um $6$ pro $x$-Einheit ab.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
$$
\begin{aligned}
f(5)&=-3\cdot 5^2+24\cdot 5-36=-75+120-36=9\\
f(8)&=-3\cdot 8^2+24\cdot 8-36=-192+192-36=-36\\
m_{[5;8]}&=\frac{f(8)-f(5)}{8-5}=\frac{-36-9}{3}=\frac{-45}{3}=-15
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="2" data-raum="5" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
$$
\begin{aligned}
f(-6)&=0{,}2\cdot(-6)^2+2{,}4\cdot(-6)+7=7{,}2-14{,}4+7=-0{,}2\\
f(-3)&=0{,}2\cdot(-3)^2+2{,}4\cdot(-3)+7=1{,}8-7{,}2+7=1{,}6\\
m_{[-6;-3]}&=\frac{f(-3)-f(-6)}{-3-(-6)}=\frac{1{,}6-(-0{,}2)}{3}=\frac{1{,}8}{3}=0{,}6
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Nach starkem Regen steigt der Wasserstand eines Bachs und geht später wieder zurück. Für $0\le t\le 12$ wird er beschrieben durch

$$h(t)=-0{,}5t^3+6t^2+80$$

Dabei ist $t$ die Zeit in Stunden nach Beginn der Messung und $h(t)$ der Wasserstand in cm.

a) Berechne die mittlere Änderungsrate im Intervall $[0;6]$ und deute sie im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:6"></div>

b) Berechne die mittlere Änderungsrate im Intervall $[6;10]$.

<div class="ab-raum" style="--zeilen:4"></div>

c) „Von $t=6$ bis $t=10$ ist der Wasserstand die ganze Zeit gesunken.“ Prüfe die Aussage mithilfe von $h(8)$.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a)

$$
\begin{aligned}
h(0)&=80\\
h(6)&=-0{,}5\cdot 6^3+6\cdot 6^2+80=-108+216+80=188\\
m_{[0;6]}&=\frac{h(6)-h(0)}{6-0}=\frac{188-80}{6}=\frac{108}{6}=18
\end{aligned}
$$

In den ersten 6 Stunden steigt der Wasserstand im Durchschnitt um 18 cm pro Stunde.

b)

$$
\begin{aligned}
h(10)&=-0{,}5\cdot 10^3+6\cdot 10^2+80=-500+600+80=180\\
m_{[6;10]}&=\frac{h(10)-h(6)}{10-6}=\frac{180-188}{4}=\frac{-8}{4}=-2
\end{aligned}
$$

Die mittlere Änderungsrate beträgt $-2$ cm pro Stunde.

c) $h(8)=-0{,}5\cdot 8^3+6\cdot 8^2+80=-256+384+80=208$. Nach 8 Stunden steht das Wasser mit 208 cm höher als nach 6 Stunden (188 cm). Die Aussage ist falsch: Der Wasserstand steigt zunächst noch und sinkt erst danach. Die mittlere Änderungsrate vergleicht nur Anfang und Ende des Intervalls.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=x^2-4x$. Bestimme $b>1$ so, dass die mittlere Änderungsrate von $f$ im Intervall $[1;b]$ den Wert $3$ hat.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
$f(1)=1-4=-3$ und $f(b)=b^2-4b$.

$$
\begin{aligned}
\frac{b^2-4b-(-3)}{b-1}&=3 && \mid \cdot\,(b-1)\\
b^2-4b+3&=3b-3 && \mid -3b+3\\
b^2-7b+6&=0
\end{aligned}
$$

Mit der $pq$-Formel: $b_{1,2}=3{,}5\pm\sqrt{3{,}5^2-6}=3{,}5\pm 2{,}5$, also $b_1=1$ und $b_2=6$. Wegen $b>1$ gilt $b=6$.

Probe: $f(6)=36-24=12$ und $\frac{12-(-3)}{6-1}=\frac{15}{5}=3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,5,6,8,9" data-titel="Abschlusscheck"></div>
</section>
