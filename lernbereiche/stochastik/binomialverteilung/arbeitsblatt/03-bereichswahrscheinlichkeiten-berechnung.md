---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Intervallwahrscheinlichkeiten berechnen"
check_id: stochastik__binomialverteilung__03
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/03-bereichswahrscheinlichkeiten-berechnung.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Im Training wirft sie 10 Freiwürfe. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an. Sie ist binomialverteilt mit $n=10$ und $p=0{,}7$, kurz $X\sim B(10;0{,}7)$.

Ihre Trainerin interessiert sich selten für genau eine Trefferanzahl, sondern meist für einen ganzen Bereich, zum Beispiel für „mindestens 5 Treffer“.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Welche Trefferanzahlen gehören zum Ereignis? Kreise sie ein.

<table>
<thead><tr><th>Ereignis</th><th>Trefferanzahlen</th></tr></thead>
<tbody>
<tr><td style="height:9mm">Sie trifft mindestens 8-mal.</td><td style="white-space:nowrap; word-spacing:3mm">0 1 2 3 4 5 6 7 8 9 10</td></tr>
<tr><td style="height:9mm">Sie trifft höchstens 3-mal.</td><td style="white-space:nowrap; word-spacing:3mm">0 1 2 3 4 5 6 7 8 9 10</td></tr>
<tr><td style="height:9mm">Sie trifft weniger als 4-mal.</td><td style="white-space:nowrap; word-spacing:3mm">0 1 2 3 4 5 6 7 8 9 10</td></tr>
<tr><td style="height:9mm">Sie trifft mehr als 4-mal und höchstens 7-mal.</td><td style="white-space:nowrap; word-spacing:3mm">0 1 2 3 4 5 6 7 8 9 10</td></tr>
<tr><td style="height:9mm">Sie trifft höchstens 2-mal oder mindestens 9-mal.</td><td style="white-space:nowrap; word-spacing:3mm">0 1 2 3 4 5 6 7 8 9 10</td></tr>
</tbody>
</table>

b) Zwei der fünf Ereignisse haben dieselbe Wahrscheinlichkeit, weil dieselben Trefferanzahlen dazugehören. Welche?

<div class="ab-raum" style="--zeilen:1"></div>

c) Die Zufallsgröße $Y$ zählt bei den 10 Freiwürfen die **Fehlwürfe**. Auch sie ist binomialverteilt. Mit welchen Werten? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$n=10$ und $p=0{,}7$</span><span class="ab-kreuz">$n=10$ und $p=0{,}3$</span><span class="ab-kreuz">$n=3$ und $p=0{,}7$</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

- mindestens 8-mal: 8, 9, 10
- höchstens 3-mal: 0, 1, 2, 3
- weniger als 4-mal: 0, 1, 2, 3
- mehr als 4-mal und höchstens 7-mal: 5, 6, 7
- höchstens 2-mal oder mindestens 9-mal: 0, 1, 2, 9, 10

b) „höchstens 3-mal“ und „weniger als 4-mal“

c) $n=10$ und $p=0{,}3$: Es bleiben 10 Würfe, und jeder geht mit der Wahrscheinlichkeit $1-0{,}7=0{,}3$ daneben.
</div>
</section>

<div class="ab-info" markdown="1">
Eine **Intervallwahrscheinlichkeit** ist die Summe der Einzelwahrscheinlichkeiten aller Trefferanzahlen, die zum Bereich gehören. Bei vielen Summanden wäre es mühsam, jedes Mal die Bernoulli-Formel anzuwenden. Dafür gibt es zwei Hilfsmittel:

- **Kumulierte Wahrscheinlichkeiten:** $P(X\leq k)$ fasst alle Trefferanzahlen von 0 bis $k$ zusammen. Diese Werte stehen in Tafelwerken. Andere Bereiche werden auf sie zurückgeführt.
- **Taschenrechner:** $\operatorname{Bcd}(a;b;n;p)$ liefert direkt $P(a\leq X\leq b)$. Name und Reihenfolge der Eingaben können bei deinem Rechner anders sein.

So berechnest du die Wahrscheinlichkeiten der wichtigsten Bereiche:

| Bereich | mit kumulierten Wahrscheinlichkeiten | mit dem Taschenrechner |
|---|---|---|
| genau $k$ | $P(X=k)=P(X\leq k)-P(X\leq k-1)$ | $\operatorname{Bcd}(k;k;n;p)$ |
| höchstens $k$ | $P(X\leq k)$ | $\operatorname{Bcd}(0;k;n;p)$ |
| mindestens $k$ | $P(X\geq k)=1-P(X\leq k-1)$ | $\operatorname{Bcd}(k;n;n;p)$ |
| von $a$ bis $b$ | $P(a\leq X\leq b)=P(X\leq b)-P(X\leq a-1)$ | $\operatorname{Bcd}(a;b;n;p)$ |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Prüfen:** Geht es um eine **Anzahl** von Treffern? Ist dagegen festgelegt, **welche** Versuche Treffer sind, rechnest du mit der Pfadmultiplikationsregel.
2. **Treffer festlegen:** Was wird gezählt? Notiere $n$ und das dazu passende $p$.
3. **Grenzen bestimmen:** Was ist die kleinste, was die größte Trefferanzahl im Bereich? Einen Anteil multiplizierst du mit $n$. Ist das Ergebnis nicht ganzzahlig, nimmst du die nächste ganze Zahl, die **im Bereich** liegt. Ist es ganzzahlig, prüfst du, ob die Zahl selbst dazugehört.
4. **Berechnen:** Besteht das Ereignis aus zwei getrennten Bereichen („oder“), addierst du ihre Wahrscheinlichkeiten.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

An einem anderen Tag wirft die Basketballspielerin 20 Freiwürfe. Sie trifft jeweils mit einer Wahrscheinlichkeit von 70 %, unabhängig von den anderen Würfen. Die Anzahl $X$ der Treffer ist also binomialverteilt mit $n=20$ und $p=0{,}7$. Die Tabelle zeigt einige kumulierte Wahrscheinlichkeiten.

| $k$ | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 |
|---|---|---|---|---|---|---|---|---|
| $P(X\leq k)$ | 0,0480 | 0,1133 | 0,2277 | 0,3920 | 0,5836 | 0,7625 | 0,8929 | 0,9645 |

Vervollständige a) bis c) mithilfe der Tabelle. Kontrolliere mit dem Taschenrechner.

a) mindestens 14 Treffer

$$
\begin{align*}
P(X\geq 14)&=1-P(X\leq \luecke[15mm])\approx 1-\luecke[30mm]=\luecke[30mm]\\
P(X\geq 14)&=\operatorname{Bcd}(\luecke[15mm];\luecke[15mm];20;0{,}7)\approx\luecke[30mm]
\end{align*}
$$

b) mindestens 12, aber weniger als 16 Treffer

$$
\begin{align*}
P(12\leq X<16)&=P(X\leq \luecke[15mm])-P(X\leq \luecke[15mm])\\
&\approx\luecke[30mm]-\luecke[30mm]=\luecke[30mm]\\
P(12\leq X<16)&=\operatorname{Bcd}(\luecke[15mm];\luecke[15mm];20;0{,}7)\approx\luecke[30mm]
\end{align*}
$$

c) genau 15 Treffer

$$
P(X=15)=P(X\leq \luecke[15mm])-P(X\leq \luecke[15mm])\approx\luecke[30mm]
$$

d) Berechne die Wahrscheinlichkeit, dass sie höchstens 11-mal oder mehr als 16-mal trifft.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
\begin{aligned}
P(X\geq 14)&=1-P(X\leq 13)\approx 1-0{,}3920=0{,}6080\\
P(X\geq 14)&=\operatorname{Bcd}(14;20;20;0{,}7)\approx 0{,}6080
\end{aligned}
$$

b) „Weniger als 16“ schließt die 16 aus, die größte Trefferanzahl ist 15.

$$
\begin{aligned}
P(12\leq X<16)&=P(X\leq 15)-P(X\leq 11)\approx 0{,}7625-0{,}1133=0{,}6492\\
P(12\leq X<16)&=\operatorname{Bcd}(12;15;20;0{,}7)\approx 0{,}6492
\end{aligned}
$$

c) $P(X=15)=P(X\leq 15)-P(X\leq 14)\approx 0{,}7625-0{,}5836=0{,}1789$

d) Zum Ereignis gehören 0 bis 11 und 17 bis 20 Treffer.

$$
\begin{aligned}
P(X\leq 11\text{ oder }X>16)&=P(X\leq 11)+\big(1-P(X\leq 16)\big)\\
&\approx 0{,}1133+(1-0{,}8929)=0{,}1133+0{,}1071=0{,}2204
\end{aligned}
$$

Mit dem Taschenrechner: $\operatorname{Bcd}(0;11;20;0{,}7)+\operatorname{Bcd}(17;20;20;0{,}7)\approx 0{,}2204$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Vor einem Turnier wirft die Basketballspielerin 25 Freiwürfe. Sie trifft jeweils mit einer Wahrscheinlichkeit von 70 %, unabhängig von den anderen Würfen. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an.

a) Die Trainerin gibt die Bereiche als Anteile an. Ergänze die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:58mm">Sie trifft bei …</th><th>Anteil $\cdot\, n$</th><th>kleinste Trefferanzahl</th><th>größte Trefferanzahl</th></tr></thead>
<tbody>
<tr><td>höchstens 35 % der Würfe</td><td>$0{,}35\cdot 25=8{,}75$</td><td></td><td></td></tr>
<tr><td>mindestens 35 % der Würfe</td><td></td><td></td><td></td></tr>
<tr><td>mehr als 60 % der Würfe</td><td></td><td></td><td></td></tr>
<tr><td>weniger als 90 % der Würfe</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Berechne die Wahrscheinlichkeit, dass höchstens 20 % der 25 Würfe **danebengehen**.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

| Sie trifft bei … | Anteil $\cdot\, n$ | kleinste Trefferanzahl | größte Trefferanzahl |
|---|---|---|---|
| höchstens 35 % der Würfe | $8{,}75$ | 0 | 8 |
| mindestens 35 % der Würfe | $8{,}75$ | 9 | 25 |
| mehr als 60 % der Würfe | $15$ | 16 | 25 |
| weniger als 90 % der Würfe | $22{,}5$ | 0 | 22 |

Bei „mehr als 60 %“ ist die Grenze 15 ganzzahlig, gehört aber nicht zum Bereich.

b) Gezählt werden die Fehlwürfe: $Y$ ist binomialverteilt mit $n=25$ und $p=0{,}3$. Die Grenze ist $0{,}2\cdot 25=5$.

$$
P(Y\leq 5)=\operatorname{Bcd}(0;5;25;0{,}3)\approx 0{,}1935
$$

Oder über die Treffer: Höchstens 5 Fehlwürfe bedeuten mindestens 20 Treffer, also $P(X\geq 20)=\operatorname{Bcd}(20;25;25;0{,}7)\approx 0{,}1935$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Zum Abschluss wirft die Basketballspielerin noch 5 Freiwürfe, wieder unabhängig voneinander und mit einer Trefferwahrscheinlichkeit von 70 %. Berechne die Wahrscheinlichkeiten. Entscheide jeweils zuerst, ob eine Anzahl gefragt ist oder ob die Stellen festgelegt sind.

a) Genau zwei Würfe gehen daneben.

<div class="ab-raum" style="--zeilen:2"></div>

b) Nur die ersten beiden Würfe gehen daneben.

<div class="ab-raum" style="--zeilen:2"></div>

c) Die ersten beiden Würfe gehen daneben. Wie die übrigen Würfe ausgehen, ist egal.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Gefragt ist eine Anzahl. Für die Anzahl $Y$ der Fehlwürfe gilt $n=5$ und $p=0{,}3$:

$$
P(Y=2)=\operatorname{Bcd}(2;2;5;0{,}3)\approx 0{,}3087
$$

b) Alle fünf Stellen sind festgelegt: $0{,}3^2\cdot 0{,}7^3\approx 0{,}0309$

c) Nur die ersten beiden Stellen sind festgelegt, die übrigen drei Würfe spielen keine Rolle: $0{,}3^2=0{,}09$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="2,2,3,3,2,2,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
$X$ zählt die Pakete mit Gutschein ($n=46$, $p=0{,}38$), $Y$ die Pakete ohne Gutschein ($n=46$, $p=0{,}62$). Rechnest du mit gerundeten kumulierten Wahrscheinlichkeiten, kann die letzte Stelle um 1 abweichen.

a)

$$
\begin{aligned}
P(16<X\leq 21)&=P(X\leq 21)-P(X\leq 16)=\operatorname{Bcd}(17;21;46;0{,}38)\\
&\approx 0{,}5007
\end{aligned}
$$

b) $P(X=14)=\operatorname{Bcd}(14;14;46;0{,}38)\approx 0{,}0714$

c) Zwei getrennte Bereiche, die addiert werden:

$$
\begin{aligned}
&\operatorname{Bcd}(0;9;46;0{,}38)+\operatorname{Bcd}(25;46;46;0{,}38)\\
&\approx 0{,}0059+0{,}0177=0{,}0236
\end{aligned}
$$

d) $0{,}52\cdot 46=23{,}92$, die kleinste passende Anzahl ist 24:

$$
P(Y\geq 24)=1-P(Y\leq 23)=\operatorname{Bcd}(24;46;46;0{,}62)\approx 0{,}9349
$$

e) $P(X<20)=P(X\leq 19)=\operatorname{Bcd}(0;19;46;0{,}38)\approx 0{,}7326$

f) $P(Y\geq 23)=1-P(Y\leq 22)=\operatorname{Bcd}(23;46;46;0{,}62)\approx 0{,}9648$

g) Die Stellen sind festgelegt, die übrigen Pakete spielen keine Rolle: $0{,}38^5\approx 0{,}0079$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Mit welcher kurzen Kontrolle, ganz ohne Binomialverteilung, hätte man den Fehler bemerken können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Paketdienst trifft bei jeder Zustellung mit einer Wahrscheinlichkeit von 15 % niemanden an, unabhängig von den anderen Zustellungen. Eine Fahrerin stellt nacheinander 16 Pakete zu. Berechne die Wahrscheinlichkeiten.

a) Genau zweimal trifft sie niemanden an, und zwar bei zwei direkt aufeinanderfolgenden Zustellungen.

<div class="ab-raum" style="--zeilen:4"></div>

b) Bei den ersten 8 Zustellungen trifft sie immer jemanden an, bei den letzten 8 höchstens einmal niemanden.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Eine feste Reihenfolge mit zweimal „niemand“ und 14-mal „jemand“ hat die Wahrscheinlichkeit $0{,}15^2\cdot 0{,}85^{14}$. Die beiden erfolglosen Zustellungen können die 1. und 2., die 2. und 3., …, die 15. und 16. sein. Das sind 15 Möglichkeiten:

$$
15\cdot 0{,}15^2\cdot 0{,}85^{14}\approx 0{,}0347
$$

b) Beide Abschnitte sind unabhängig voneinander, ihre Wahrscheinlichkeiten werden multipliziert. Für die Anzahl der erfolglosen Zustellungen in einem Abschnitt gilt $n=8$ und $p=0{,}15$.

- erste 8 Zustellungen, keine erfolglos: $0{,}85^8\approx 0{,}2725$
- letzte 8 Zustellungen, höchstens eine erfolglos: $\operatorname{Bcd}(0;1;8;0{,}15)\approx 0{,}6572$

$$
0{,}2725\cdot 0{,}6572\approx 0{,}1791
$$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,9,6,7,8" data-titel="Abschlusscheck"></div>
</section>
