---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Rechnungen mit der Bernoulli-Formel deuten"
check_id: stochastik__binomialverteilung__02
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/02-interpretation-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 %, unabhängig vom Ausgang der anderen Würfe. Im Training wirft sie 4 Freiwürfe. Für jeden Wurf notiert ihr Trainer T (Treffer) oder N (Niete), zum Beispiel TTTN: Die ersten drei Würfe treffen, der letzte nicht. Die Zufallsgröße $X$ gibt die Anzahl der Treffer an. Sie ist binomialverteilt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Mit welcher Wahrscheinlichkeit notiert der Trainer genau die Reihenfolge TTTN? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$0{,}7\cdot 3+0{,}3$</span><span class="ab-kreuz">$0{,}7^3\cdot 0{,}3$</span><span class="ab-kreuz">$0{,}7^3+0{,}3$</span></div>

b) Notiere alle anderen Reihenfolgen mit genau 3 Treffern.

<div class="ab-raum" style="--zeilen:1"></div>

c) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>„Höchstens 1 Treffer“ heißt: 0 Treffer oder 1 Treffer.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>„Mindestens 3 Treffer“ heißt: 3 Treffer oder 4 Treffer.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Das Gegenereignis zu „kein Treffer“ ist „4 Treffer“.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Genau 3 Treffer bedeutet dasselbe wie genau 1 Niete.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $0{,}7^3\cdot 0{,}3$ (Pfadmultiplikationsregel: dreimal Treffer, einmal Niete)

b) TTNT, TNTT, NTTT

c)

1. Richtig.
2. Richtig: Mehr als 4 Treffer sind bei 4 Würfen nicht möglich.
3. Falsch: Das Gegenereignis ist „mindestens 1 Treffer“, also 1, 2, 3 oder 4 Treffer.
4. Richtig: Bei 4 Würfen bleibt neben 3 Treffern genau eine Niete.
</div>
</section>

<div class="ab-info" markdown="1">
Bei $n$ Versuchen mit der Trefferwahrscheinlichkeit $p$ gibt die **Bernoulli-Formel** die Wahrscheinlichkeit für **genau** $k$ Treffer an:

$$
P(X=k)=\binom{n}{k}\cdot p^k\cdot (1-p)^{n-k}
$$

Der Teil $p^k\cdot (1-p)^{n-k}$ ist die Wahrscheinlichkeit für **eine** bestimmte Reihenfolge aus $k$ Treffern und $n-k$ Nieten. Der **Binomialkoeffizient** $\binom{n}{k}$ (lies: $n$ über $k$) zählt, wie viele solche Reihenfolgen es gibt. Für genau 2 Treffer bei 4 Freiwürfen sind das $\binom{4}{2}=6$ Reihenfolgen:

$$
P(X=2)=\binom{4}{2}\cdot 0{,}7^2\cdot 0{,}3^2=6\cdot 0{,}0441=0{,}2646
$$

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

So erkennst du, welches Ereignis zu einer Rechnung gehört:

- **Was wird gezählt?** Eine Wahrscheinlichkeit und ihr Exponent gehören zur selben Gruppe. „Treffer“ kann auch etwas Unerwünschtes sein, etwa ein Defekt.
- **Summe:** Lies ab, welche Trefferanzahlen vorkommen. Von 0 bis $k$ heißt „höchstens $k$“, von $k$ bis $n$ heißt „mindestens $k$“.
- **1 minus …:** Gesucht ist das Gegenereignis des abgezogenen Terms.
- **Kein Binomialkoeffizient:** Die Reihenfolge ist festgelegt, oder alle Versuche gehen gleich aus.
- **Antwort:** Nenne Anzahl und Merkmal im Sachzusammenhang.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Basketballspielerin wirft 10 Freiwürfe und trifft jeweils mit einer Wahrscheinlichkeit von 70 %. Verbinde jede Rechnung mit dem passenden Ereignis. Ein Ereignis bleibt übrig.

<table class="ab-zuordnung">
<tr><td style="text-align:left; height:11mm; white-space:nowrap">(1) $\binom{10}{8}\cdot 0{,}7^8\cdot 0{,}3^2$</td><td style="width:8mm; text-align:right">●</td><td style="width:14mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;Sie trifft mindestens einmal.</td></tr>
<tr><td style="text-align:left; height:11mm; white-space:nowrap">(2) $0{,}7^8\cdot 0{,}3^2$</td><td style="width:8mm; text-align:right">●</td><td style="width:14mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;Sie trifft genau 8-mal.</td></tr>
<tr><td style="text-align:left; height:11mm; white-space:nowrap">(3) $\binom{10}{9}\cdot 0{,}7^9\cdot 0{,}3^1+\binom{10}{10}\cdot 0{,}7^{10}\cdot 0{,}3^0$</td><td style="width:8mm; text-align:right">●</td><td style="width:14mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;Sie trifft höchstens 9-mal.</td></tr>
<tr><td style="text-align:left; height:11mm; white-space:nowrap">(4) $1-0{,}3^{10}$</td><td style="width:8mm; text-align:right">●</td><td style="width:14mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;Sie trifft höchstens 8-mal.</td></tr>
<tr><td style="text-align:left; height:11mm; white-space:nowrap">(5) $1-\binom{10}{10}\cdot 0{,}7^{10}\cdot 0{,}3^0$</td><td style="width:8mm; text-align:right">●</td><td style="width:14mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;Sie trifft mindestens 9-mal.</td></tr>
<tr><td></td><td></td><td></td><td style="white-space:nowrap; height:11mm">●&nbsp;&nbsp;Nur die letzten beiden Würfe gehen daneben.</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- (1) Sie trifft genau 8-mal.
- (2) Nur die letzten beiden Würfe gehen daneben. Ohne Binomialkoeffizient ist die Reihenfolge festgelegt.
- (3) Sie trifft mindestens 9-mal: 9 oder 10 Treffer.
- (4) Sie trifft mindestens einmal: $0{,}3^{10}$ ist die Wahrscheinlichkeit für 10 Nieten.
- (5) Sie trifft höchstens 9-mal: Abgezogen wird der Fall „alle 10 treffen“.

Übrig bleibt „Sie trifft höchstens 8-mal“.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Aus größerer Entfernung, von der Dreierlinie, trifft die Basketballspielerin nur mit einer Wahrscheinlichkeit von 30 %.

a) Sie wirft mehrere Dreier. Ihr Trainer rechnet: $\binom{12}{3}\cdot 0{,}3^3\cdot 0{,}7^9\approx 0{,}2397$. Ergänze die Bedeutung der Zahlen.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:22mm">Zahl</th><th>Bedeutung im Sachzusammenhang</th></tr></thead>
<tbody>
<tr><td>$12$</td><td style="height:10mm"></td></tr>
<tr><td>$9$</td><td style="height:10mm"></td></tr>
<tr><td>$0{,}3$</td><td style="height:10mm"></td></tr>
<tr><td>$0{,}2397$</td><td style="height:18mm"></td></tr>
</tbody>
</table>

b) An einem anderen Tag geht es um die Wahrscheinlichkeit für eine bestimmte Anzahl von **Fehlwürfen**. Ergänze die fehlenden Zahlen.

<div class="ab-antwortzeile" markdown="0"><span class="matrix-eingabe binom-eingabe"><span class="matrix-zeile"><span class="ab-luecke"></span></span><span class="matrix-zeile"><span class="ab-luecke"></span></span></span>$ \cdot $<span class="potenz-eingabe"><span class="ab-luecke"></span><sup>11</sup></span>$ {}\cdot 0{,}3^4 $</div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

- $12$: Anzahl aller Würfe
- $9$: Anzahl der Fehlwürfe
- $0{,}3$: Wahrscheinlichkeit, dass sie einen Dreier trifft
- $0{,}2397$: Wahrscheinlichkeit, dass sie bei 12 Würfen genau 3-mal trifft

b) $\binom{15}{11}\cdot 0{,}7^{11}\cdot 0{,}3^4$: Es sind $11+4=15$ Würfe, davon 11 Fehlwürfe. Ein Wurf geht mit der Wahrscheinlichkeit $1-0{,}3=0{,}7$ daneben. Unten steht 11, weil die Fehlwürfe gezählt werden; mit 4 ergäbe sich derselbe Wert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="14" data-raum="0,0,0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
- a) Anzahl der Tests in der Stichprobe: $54=46+8$
- b) Wahrscheinlichkeit, dass ein Test bestanden wird: Die meisten Tests werden bestanden, also gehört die größere Wahrscheinlichkeit dazu.
- c) Von 16 Tests werden mindestens 14 bestanden: Die Summanden gehören zu 14, 15 und 16 bestandenen Tests.
- d) Die ersten 9 Tests werden bestanden, der letzte wird nicht bestanden: Der Binomialkoeffizient fehlt, die Reihenfolge ist festgelegt.
- e) $\binom{41}{34}\cdot 0{,}81^{34}\cdot 0{,}19^7$: $n=34+7=41$, $k=34$, $p=1-0{,}19=0{,}81$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Samenkorn einer Blumensorte keimt mit einer Wahrscheinlichkeit von 80 %, unabhängig von den anderen Samenkörnern. Eine Gärtnerin sät mehrere Samenkörner nacheinander aus. Formuliere im Sachzusammenhang jeweils ein Ereignis, das die angegebene Wahrscheinlichkeit hat.

a) $\binom{15}{12}\cdot 0{,}8^{12}\cdot 0{,}2^3$

<div class="ab-raum" style="--zeilen:2"></div>

b) $0{,}8^{14}\cdot 0{,}2$

<div class="ab-raum" style="--zeilen:2"></div>

c) $1-\binom{15}{15}\cdot 0{,}8^{15}\cdot 0{,}2^0$

<div class="ab-raum" style="--zeilen:2"></div>

d) $\binom{15}{0}\cdot 0{,}2^0\cdot 0{,}8^{15}+\binom{15}{1}\cdot 0{,}2^1\cdot 0{,}8^{14}+\binom{15}{2}\cdot 0{,}2^2\cdot 0{,}8^{13}$

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
Zum Beispiel:

a) Von 15 Samenkörnern keimen genau 12. (Oder: Genau 3 keimen nicht.)

b) Die ersten 14 Samenkörner keimen, das letzte keimt nicht. (Auch jede andere feste Stelle ist richtig, z. B. „nur das erste keimt nicht“.)

c) Von 15 Samenkörnern keimt mindestens eins nicht. (Oder: Es keimen höchstens 14.)

d) Von 15 Samenkörnern keimen höchstens 2 nicht. (Oder: Es keimen mindestens 13.) Die Exponenten 0, 1 und 2 gehören zu $0{,}2$, gezählt werden also die Körner, die nicht keimen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 6" data-zusatz="Gib einen Term an, mit dem man die Wahrscheinlichkeit des Ereignisses aus der fehlerhaften Lösung tatsächlich berechnet."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Bei einem Glücksrad gewinnt man bei jeder Drehung mit einer Wahrscheinlichkeit von 20 %. Es wird 10-mal gedreht.

a) Beschreibe ein Ereignis mit der Wahrscheinlichkeit $0{,}2^2\cdot \binom{8}{3}\cdot 0{,}2^3\cdot 0{,}8^5$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Vergleiche mit der Wahrscheinlichkeit $\binom{10}{5}\cdot 0{,}2^5\cdot 0{,}8^5$. Begründe ohne Taschenrechner, welche der beiden Wahrscheinlichkeiten größer ist.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Zum Beispiel: Bei den ersten beiden Drehungen gewinnt man, bei den übrigen 8 Drehungen genau 3-mal.

b) Größer ist $\binom{10}{5}\cdot 0{,}2^5\cdot 0{,}8^5$, die Wahrscheinlichkeit für genau 5 Gewinne bei 10 Drehungen. Dabei dürfen die 5 Gewinne an beliebigen Stellen liegen. Beim Ereignis aus a) müssen zwei davon auf die ersten beiden Drehungen fallen, es zählen also nur einige dieser Reihenfolgen. Jede einzelne Reihenfolge hat dieselbe Wahrscheinlichkeit $0{,}2^5\cdot 0{,}8^5$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,5,7,8,9" data-titel="Abschlusscheck"></div>
</section>
