---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Testparameter aus Fehlerwahrscheinlichkeiten bestimmen"
check_id: stochastik__hypothesentests__03
gebiet: stochastik
lernbereich: hypothesentests
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/hypothesentests/arbeitsblatt/03-parameter-aus-fehlerwahrscheinlichkeit.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Laut langjähriger Erfahrung kommen 10 % der Schüler verspätet zum Unterricht. Eine Lehrerin vermutet, dass dieser Anteil gestiegen ist, und prüft das mit einem **Hypothesentest** an einer Stichprobe von 50 Schülern. Die Nullhypothese lautet $H_0: p\leq 0{,}1$, die Gegenhypothese $H_1: p>0{,}1$. Die Testgröße $X$ ist die Anzahl der verspäteten Schüler unter den 50.

Kommen mindestens 8 der 50 Schüler zu spät, verwirft die Lehrerin $H_0$ und geht von einem gestiegenen Anteil aus: Der Ablehnungsbereich ist $\overline{A}=\\{8,\ldots,50\\}$, der Annahmebereich $A=\\{0,\ldots,7\\}$. Die Wahrscheinlichkeit für den **Fehler 1. Art** ($H_0$ wird verworfen, obwohl sie wahr ist) wird mit $p_0=0{,}1$ berechnet. Zur Kontrolle:

$$
P(X\geq 8)=\operatorname{Bcd}(8;50;50;0{,}1)=0{,}1221
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Was vermutest du? Kreuze an, wie sich die Wahrscheinlichkeiten ändern. Die Entscheidungsregel „mindestens 8“ bleibt dabei gleich.

<table>
<thead><tr><th></th><th style="width:22mm; text-align:center">wird größer</th><th style="width:22mm; text-align:center">wird kleiner</th></tr></thead>
<tbody>
<tr><td>Der Anteil $p$ ist größer als 10 %. Dann wird $P(X\geq 8)$ …</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Anteil $p$ ist größer als 10 %. Dann wird $P(X\leq 7)$ …</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Lehrerin beobachtet mehr als 50 Schüler. Dann wird $P(X\geq 8)$ …</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Lehrerin beobachtet mehr als 50 Schüler. Dann wird $P(X\leq 7)$ …</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Größer: Bei einem größeren Anteil kommen im Mittel mehr Schüler zu spät ($n\cdot p$ steigt), 8 oder mehr werden wahrscheinlicher.
2. Kleiner: $P(X\leq 7)=1-P(X\geq 8)$ nimmt ab, wenn $P(X\geq 8)$ zunimmt.
3. Größer: Unter mehr Schülern sind im Mittel mehr Verspätete, mindestens 8 werden wahrscheinlicher.
4. Kleiner: aus demselben Grund wie bei 2.
</div>
</section>

<div class="ab-info" markdown="1">
Bisher waren Stichprobenumfang $n$, Wahrscheinlichkeit $p$ und Entscheidungsregel bekannt, gesucht war eine Fehlerwahrscheinlichkeit. Man kann auch umgekehrt fragen: Ist eine Fehlerwahrscheinlichkeit gegeben, welcher Parameter passt dazu? Gesucht ist dann $p$ (also $p_0$ oder ein tatsächlicher Anteil $p_1$) oder $n$. Kurz schreibt man $\alpha$ für die Wahrscheinlichkeit des Fehlers 1. Art und $\beta$ für die des Fehlers 2. Art; $P_{p_0}(X\geq k)$ bedeutet $P(X\geq k)$, berechnet mit $p_0$.

Nach $p$ oder $n$ lässt sich die Gleichung mit $\operatorname{Bcd}$ nicht umformen. Man bestimmt den Parameter deshalb durch **Probieren** mit dem Rechner: $p$ in Schritten von $0{,}01$, $n$ in Einerschritten.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Bereiche** angeben: $\overline{A}$ und $A$ aus der Entscheidungsregel, bei unbekanntem $n$ mit $n$ als obere Grenze.
2. **Ansatz** aufstellen: Fehler 1. Art gegeben: Wahrscheinlichkeit von $\overline{A}$ mit $p_0$ gleich dem gegebenen Wert; Fehler 2. Art gegeben: Wahrscheinlichkeit von $A$ mit $p_1$ gleich dem gegebenen Wert.
3. **Probieren**: Werte für $p$ bzw. $n$ einsetzen, bis der gegebene Wert getroffen ist; den Nachbarwert auf jeder Seite mit angeben. Größere Werte von $p$ oder $n$ verschieben die Verteilung nach rechts: $P(X\geq k)$ wächst, $P(X\leq k)$ sinkt.
4. **Antwort** im Sachzusammenhang formulieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Stelle zu jedem Test den Ansatz mit $\operatorname{Bcd}$ auf. Gib an, welcher Bereich verwendet wird. Probieren musst du nicht.

a) Rechtsseitiger Test mit $n=60$ und $\overline{A}=\\{15,\ldots,60\\}$. Die Wahrscheinlichkeit für den Fehler 1. Art beträgt $0{,}0291$. Gesucht ist $p_0$.

Bereich: <span class="ab-luecke" style="width:45mm"></span>  Ansatz: <span class="ab-luecke" style="width:85mm"></span>

b) Linksseitiger Test mit $p_0=0{,}3$ und $\overline{A}=\\{0,\ldots,20\\}$. Die Wahrscheinlichkeit für den Fehler 1. Art beträgt $0{,}0645$. Gesucht ist $n$.

Bereich: <span class="ab-luecke" style="width:45mm"></span>  Ansatz: <span class="ab-luecke" style="width:85mm"></span>

c) Linksseitiger Test mit $n=100$, $p_0=0{,}25$ und $\overline{A}=\\{0,\ldots,17\\}$. Die Wahrscheinlichkeit für den Fehler 2. Art beträgt $0{,}2367$. Gesucht ist der tatsächliche Anteil $p_1$.

Bereich: <span class="ab-luecke" style="width:45mm"></span>  Ansatz: <span class="ab-luecke" style="width:85mm"></span>

d) Rechtsseitiger Test mit $p_0=0{,}2$ und $\overline{A}=\\{15,\ldots,n\\}$. Tatsächlich beträgt der Anteil $p_1=0{,}35$, die Wahrscheinlichkeit für den Fehler 2. Art beträgt $0{,}1878$. Gesucht ist $n$.

Bereich: <span class="ab-luecke" style="width:45mm"></span>  Ansatz: <span class="ab-luecke" style="width:85mm"></span>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| | Bereich | Ansatz |
|---|---|---|
| a) | $\overline{A}=\\{15,\ldots,60\\}$ | $\operatorname{Bcd}(15;60;60;p_0)=0{,}0291$ |
| b) | $\overline{A}=\\{0,\ldots,20\\}$ | $\operatorname{Bcd}(0;20;n;0{,}3)=0{,}0645$ |
| c) | $A=\\{18,\ldots,100\\}$ | $\operatorname{Bcd}(18;100;100;p_1)=0{,}2367$ |
| d) | $A=\\{0,\ldots,14\\}$ | $\operatorname{Bcd}(0;14;n;0{,}35)=0{,}1878$ |

Beim Fehler 1. Art steht der Ablehnungsbereich im Ansatz, beim Fehler 2. Art der Annahmebereich. Zur Kontrolle: a) $p_0=0{,}15$, b) $n=90$, c) $p_1=0{,}15$, d) $n=50$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Lehrerin aus dem Szenario verwirft $H_0: p\leq 0{,}1$, wenn unter 50 Schülern mindestens 8 zu spät kommen. Angenommen, der Anteil ist tatsächlich auf einen Wert $p_1$ gestiegen. Die Wahrscheinlichkeit, dass die Lehrerin trotzdem bei 10 % bleibt (Fehler 2. Art), beträgt $0{,}1126$. Bestimme $p_1$. Vervollständige die Lösung; trage dabei auch die Vergleichszeichen ($<$, $=$ oder $>$) ein.

Fehler 2. Art: Das Ergebnis liegt im Annahmebereich $A=\\{0,\ldots,7\\}$, berechnet mit $p_1$:

$$
P(X\leq 7)=\operatorname{Bcd}(0;7;50;p_1)=0{,}1126
$$

Probieren mit dem Rechner:

$$
\begin{align*}
\operatorname{Bcd}(0;7;50;0{,}20)&=0{,}1904>0{,}1126\\
\operatorname{Bcd}(0;7;50;\luecke[20mm])&=\luecke[30mm]\quad\luecke[15mm]\quad 0{,}1126\\
\operatorname{Bcd}(0;7;50;\luecke[20mm])&=\luecke[30mm]\quad\luecke[15mm]\quad 0{,}1126\\
\operatorname{Bcd}(0;7;50;\luecke[20mm])&=\luecke[30mm]\quad\luecke[15mm]\quad 0{,}1126
\end{align*}
$$

Damit gilt $p_1=\luecke[20mm]$: Der Anteil verspäteter Schüler ist tatsächlich auf <span class="ab-luecke"></span> gestiegen.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
P(X\leq 7)=\operatorname{Bcd}(0;7;50;p_1)=0{,}1126
$$

$$
\begin{align*}
\operatorname{Bcd}(0;7;50;0{,}20)&=0{,}1904>0{,}1126\\
\operatorname{Bcd}(0;7;50;0{,}21)&=0{,}1477>0{,}1126\\
\operatorname{Bcd}(0;7;50;0{,}22)&=0{,}1126\\
\operatorname{Bcd}(0;7;50;0{,}23)&=0{,}0844<0{,}1126
\end{align*}
$$

Damit gilt $p_1=0{,}22$: Der Anteil ist tatsächlich auf 22 % gestiegen. Mit wachsendem $p_1$ kommen im Mittel mehr Schüler zu spät, $P(X\leq 7)$ sinkt; deshalb wird $p$ von $0{,}20$ aus vergrößert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="13" data-raum="7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
Linksseitiger Test, $\overline{A}=\\{0,\ldots,30\\}$. Fehler 1. Art gegeben, also mit $p_0$:

$$
P(X\leq 30)=\operatorname{Bcd}(0;30;104;p_0)=0{,}1571
$$

$$
\begin{align*}
\operatorname{Bcd}(0;30;104;0{,}33)&=0{,}2142>0{,}1571\\
\operatorname{Bcd}(0;30;104;0{,}34)&=0{,}1571\\
\operatorname{Bcd}(0;30;104;0{,}35)&=0{,}1115<0{,}1571
\end{align*}
$$

Damit gilt $p_0=0{,}34$: Bisher waren 34 % der Bewerber erfolgreich.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="18" data-raum="7" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
Rechtsseitiger Test, $\overline{A}=\\{55,\ldots,n\\}$ und $A=\\{0,\ldots,54\\}$. Fehler 2. Art gegeben, also Annahmebereich mit $p_1=0{,}62$:

$$
P(X\leq 54)=\operatorname{Bcd}(0;54;n;0{,}62)=0{,}4376
$$

$$
\begin{align*}
\operatorname{Bcd}(0;54;88;0{,}62)&=0{,}4912>0{,}4376\\
\operatorname{Bcd}(0;54;89;0{,}62)&=0{,}4376\\
\operatorname{Bcd}(0;54;90;0{,}62)&=0{,}3859<0{,}4376
\end{align*}
$$

Damit gilt $n=89$: Es wurden 89 Prüfungen betrachtet.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="9" data-titel="Aufgabe 6" data-zusatz="Woran hättest du ohne Rechnung erkennen können, dass $p_0=0{,}48$ nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Bisher kamen 10 % der Schüler verspätet zum Unterricht. Eine Lehrerin prüft an 50 Schülern, ob der Anteil gestiegen ist: $H_0: p\leq 0{,}1$, $H_1: p>0{,}1$. Damit die Wahrscheinlichkeit für den Fehler 1. Art höchstens 5 % beträgt, verwirft sie $H_0$ erst, wenn mindestens 10 Schüler zu spät kommen.

Ab welchem tatsächlichen Anteil $p_1$ (auf zwei Nachkommastellen) erkennt dieser Test einen Anstieg mit einer Wahrscheinlichkeit von mindestens 90 %? Beurteile das Ergebnis.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Erkannt wird ein Anstieg, wenn $H_0$ verworfen wird. Mit mindestens 90 % Wahrscheinlichkeit heißt: Die Wahrscheinlichkeit für den Fehler 2. Art beträgt höchstens 10 %. Gesucht ist also das kleinste $p_1$ mit

$$
P(X\leq 9)=\operatorname{Bcd}(0;9;50;p_1)\leq 0{,}1
$$

$$
\begin{align*}
\operatorname{Bcd}(0;9;50;0{,}26)&=0{,}1276>0{,}1\\
\operatorname{Bcd}(0;9;50;0{,}27)&=0{,}0979\leq 0{,}1
\end{align*}
$$

Ab einem tatsächlichen Anteil von 27 % erkennt der Test den Anstieg mit mindestens 90 % Wahrscheinlichkeit. Erst ein fast verdreifachter Anteil wird also zuverlässig erkannt; kleinere Anstiege bleiben bei 50 Schülern oft unentdeckt. Abhilfe schafft eine größere Stichprobe.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,3,5,7" data-titel="Abschlusscheck"></div>
</section>
