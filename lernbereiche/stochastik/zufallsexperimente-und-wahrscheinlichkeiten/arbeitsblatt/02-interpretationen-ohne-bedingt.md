---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wahrscheinlichkeiten in Worten und Symbolen angeben"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__02
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/02-interpretationen-ohne-bedingt.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend statt. Einige Gäste haben ein eigenes Spiel mitgebracht, einige nehmen am Würfelturnier teil. Zum Abschluss wird unter allen Gästen ein Preis verlost. Wer ihn bekommt, lässt sich nicht vorhersagen: Die Auslosung ist ein Zufallsexperiment, und jeder Gast ist ein mögliches Ergebnis. Wir betrachten die Ereignisse:

- $M$: Der ausgeloste Gast hat ein eigenes Spiel mitgebracht.
- $T$: Der ausgeloste Gast nimmt am Turnier teil.

Vier der Gäste sind:

|                          | Aylin | Ben  | Clara | Deniz |
| ------------------------ | :---: | :--: | :---: | :---: |
| eigenes Spiel mitgebracht | ja    | ja   | nein  | nein  |
| Teilnahme am Turnier     | ja    | nein | ja    | nein  |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Bei welchen der vier Gäste trifft die Aussage zu? Kreuze alle passenden Namen an.

<table>
<thead><tr><th>Der ausgeloste Gast …</th><th style="width:15mm; text-align:center">Aylin</th><th style="width:15mm; text-align:center">Ben</th><th style="width:15mm; text-align:center">Clara</th><th style="width:15mm; text-align:center">Deniz</th></tr></thead>
<tbody>
<tr><td>hat ein Spiel mitgebracht und nimmt am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>hat ein Spiel mitgebracht oder nimmt am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>hat entweder ein Spiel mitgebracht oder nimmt am Turnier teil, aber nicht beides.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>hat weder ein Spiel mitgebracht noch nimmt er am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>hat kein Spiel mitgebracht oder nimmt nicht am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was ist bei der Auslosung unter allen Gästen wahrscheinlicher? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Der Gast hat ein Spiel mitgebracht <strong>und</strong> nimmt am Turnier teil.</span><span class="ab-kreuz">Der Gast hat ein Spiel mitgebracht <strong>oder</strong> nimmt am Turnier teil.</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Die Aussagen treffen zu bei:

- Spiel und Turnier: Aylin
- Spiel oder Turnier: Aylin, Ben, Clara. Das mathematische „oder“ schließt den Fall ein, dass beides zutrifft.
- entweder Spiel oder Turnier, aber nicht beides: Ben, Clara
- weder Spiel noch Turnier: Deniz
- kein Spiel oder nicht am Turnier: Ben, Clara, Deniz. Nur auf Aylin trifft beides zu.

b) Die Aussage mit „oder“: Sie trifft auf alle Gäste zu, auf die auch die Aussage mit „und“ zutrifft, und zusätzlich auf Gäste wie Ben und Clara.
</div>
</section>

<div class="ab-info" markdown="1">
Wie sehr ein Ereignis zu erwarten ist, gibt seine **Wahrscheinlichkeit** an, eine Zahl zwischen 0 und 1. Für die Wahrscheinlichkeit des Ereignisses $A$ schreibt man $P(A)$ (lies: P von A). Das sichere Ereignis hat die Wahrscheinlichkeit 1, das unmögliche die Wahrscheinlichkeit 0.

- **In der Klammer** steht ein Ereignis, also eine Aussage. Sie wird mit dem Querstrich verneint, zwei Ereignisse werden mit $\cap$ oder $\cup$ verknüpft.
- **Erst $P(\ldots)$ ist eine Zahl.** Mit Zahlen wird gerechnet, zum Beispiel mit $+$ und $-$.

Können zwei Ereignisse nicht zugleich eintreten, dann ist die Summe ihrer Wahrscheinlichkeiten die Wahrscheinlichkeit, dass das eine oder das andere eintritt.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

Die Schreibweise gibt die Wahrscheinlichkeit an, dass …

- $P(\overline{A})$: $A$ **nicht** eintritt ($\overline{A}$: Gegenereignis von $A$).
- $P(A\cap B)$: $A$ **und** $B$ eintreten.
- $P(A\cup B)$: $A$ **oder** $B$ eintritt, möglicherweise auch beide (**mindestens eines**).
- $P(\overline{A}\cap\overline{B})$: **weder** $A$ **noch** $B$ eintritt.
- $P(\overline{A}\cup\overline{B})$: $A$ nicht oder $B$ nicht eintritt, also **nicht beide** zugleich.
- $P(A\cup B)-P(A\cap B)$ oder $P(A\cap\overline{B})+P(\overline{A}\cap B)$: **entweder** $A$ **oder** $B$ eintritt, aber nicht beide (**genau eines**). In der ersten Form wird vom „oder“ der Fall „beide“ abgezogen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

$A$ und $B$ sind zwei Ereignisse eines Zufallsexperiments. Ist die Schreibweise sinnvoll? Kreuze an.

<table>
<thead><tr><th style="width:50mm">Schreibweise</th><th style="width:26mm; text-align:center">sinnvoll</th><th style="width:26mm; text-align:center">nicht sinnvoll</th></tr></thead>
<tbody>
<tr><td>$P(A)=0{,}4$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$A=0{,}4$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(A\cap\overline{B})=0{,}15$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(A)\cup P(B)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(A)-P(A\cap B)$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(B)=1{,}2$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Sinnvoll sind $P(A)=0{,}4$, $P(A\cap\overline{B})=0{,}15$ und $P(A)-P(A\cap B)$. Nicht sinnvoll sind:

- $A=0{,}4$: $A$ ist ein Ereignis und keine Zahl.
- $P(A)\cup P(B)$: $\cup$ verknüpft Ereignisse, $P(A)$ und $P(B)$ sind aber Zahlen. Richtig wäre $P(A\cup B)$.
- $P(B)=1{,}2$: Eine Wahrscheinlichkeit ist höchstens 1.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Beim Spieleabend wird unter allen Gästen der Preis verlost. $M$ ist das Ereignis, dass der ausgeloste Gast ein eigenes Spiel mitgebracht hat, und $T$ das Ereignis, dass er am Turnier teilnimmt. Ergänze die Tabelle.

<table style="width:100%">
<thead><tr><th style="width:62mm">Schreibweise</th><th>Wahrscheinlichkeit, dass der ausgeloste Gast …</th></tr></thead>
<tbody>
<tr><td style="height:17mm">$P(M\cap\overline{T})$</td><td></td></tr>
<tr><td style="height:15mm"></td><td>ein eigenes Spiel mitgebracht hat oder am Turnier teilnimmt.</td></tr>
<tr><td style="height:17mm">$P(\overline{M}\cup\overline{T})$</td><td></td></tr>
<tr><td style="height:15mm"></td><td>weder ein eigenes Spiel mitgebracht hat noch am Turnier teilnimmt.</td></tr>
<tr><td style="height:21mm">$P(M\cap\overline{T})+P(\overline{M}\cap T)$</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
<table>
<thead><tr><th>Schreibweise</th><th>Wahrscheinlichkeit, dass der ausgeloste Gast …</th></tr></thead>
<tbody>
<tr><td>$P(M\cap\overline{T})$</td><td>ein eigenes Spiel mitgebracht hat und nicht am Turnier teilnimmt.</td></tr>
<tr><td>$P(M\cup T)$</td><td>ein eigenes Spiel mitgebracht hat oder am Turnier teilnimmt.</td></tr>
<tr><td>$P(\overline{M}\cup\overline{T})$</td><td>kein eigenes Spiel mitgebracht hat oder nicht am Turnier teilnimmt.</td></tr>
<tr><td>$P(\overline{M}\cap\overline{T})$</td><td>weder ein eigenes Spiel mitgebracht hat noch am Turnier teilnimmt.</td></tr>
<tr><td>$P(M\cap\overline{T})+P(\overline{M}\cap T)$</td><td>entweder ein eigenes Spiel mitgebracht hat oder am Turnier teilnimmt, aber nicht beides.</td></tr>
</tbody>
</table>

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

An einem Bahnhof wird ein ankommender Zug zufällig ausgewählt. Es gibt dort nur Fernzüge und Regionalzüge. Wir betrachten die Ereignisse:

- $A$: Der Zug hat mehr als 5 Minuten Verspätung.
- $B$: Der Zug ist ein Fernzug.

Gib jede Angabe in Symbolen an, zum Beispiel in der Form $P(A)=0{,}2$.

<table style="width:100%">
<thead><tr><th>Mit einer Wahrscheinlichkeit von …</th><th style="width:58mm">In Symbolen</th></tr></thead>
<tbody>
<tr><td style="height:12mm">a) 70 % ist der Zug ein Regionalzug.</td><td></td></tr>
<tr><td style="height:12mm">b) 18 % ist der Zug ein Fernzug und hat höchstens 5 Minuten Verspätung.</td><td></td></tr>
<tr><td style="height:12mm">c) 38 % ist der Zug ein Fernzug oder hat mehr als 5 Minuten Verspätung.</td><td></td></tr>
<tr><td style="height:12mm">d) 62 % ist der Zug weder ein Fernzug noch hat er mehr als 5 Minuten Verspätung.</td><td></td></tr>
<tr><td style="height:12mm">e) 88 % trifft höchstens eines zu: Der Zug ist ein Fernzug, der Zug hat mehr als 5 Minuten Verspätung.</td><td></td></tr>
<tr><td style="height:18mm">f) 26 % ist der Zug entweder ein Fernzug oder hat mehr als 5 Minuten Verspätung, aber nicht beides.</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $P(\overline{B})=0{,}7$: Jeder Zug, der kein Fernzug ist, ist ein Regionalzug.

b) $P(\overline{A}\cap B)=0{,}18$: „Höchstens 5 Minuten“ ist die Verneinung von „mehr als 5 Minuten“.

c) $P(A\cup B)=0{,}38$

d) $P(\overline{A}\cap\overline{B})=0{,}62$

e) $P(\overline{A}\cup\overline{B})=0{,}88$, auch $P(\overline{A\cap B})=0{,}88$: „Höchstens eines“ heißt „nicht beides“.

f) $P(A\cap\overline{B})+P(\overline{A}\cap B)=0{,}26$ oder $P(A\cup B)-P(A\cap B)=0{,}26$

Die Reihenfolge bei $\cap$ und $\cup$ ist beliebig, $P(B\cup A)$ ist also ebenso richtig wie $P(A\cup B)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="17" data-raum="1,2,2,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
Gesucht ist jeweils die Wahrscheinlichkeit, dass …

a) ein Kunde Gebrauchtware kauft.

b) ein Kunde Neuware kauft oder das Produkt reklamiert.

c) ein Kunde das Produkt reklamiert oder nicht reklamiert. Eines von beiden trifft immer zu, das Ereignis ist sicher: $P(B\cup\overline{B})=1$.

d) ein Kunde Neuware kauft und sie reklamiert.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="12" data-raum="2,2,3,1" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
Gesucht ist jeweils die Wahrscheinlichkeit, dass …

a) ein Empfänger älter als 60 Jahre ist oder nicht auf den Link klickt.

b) ein Empfänger höchstens 60 Jahre alt ist und nicht auf den Link klickt, also weder älter als 60 Jahre ist noch auf den Link klickt.

c) ein Empfänger älter als 60 Jahre ist und auf den Link klickt oder höchstens 60 Jahre alt ist und nicht auf den Link klickt. Es trifft also beides zu oder keines von beidem.

d) ein Empfänger höchstens 60 Jahre alt ist („nicht älter als 60“, die 60-Jährigen gehören dazu).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 7" data-zusatz="Beschreibe einen Einkauf, an dem man erkennt, dass die falsche und die richtige Schreibweise nicht dasselbe bedeuten."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Aus einer Klasse wird eine Person zufällig ausgewählt. Wir betrachten die Ereignisse:

- $A$: Die Person hat ein Haustier.
- $B$: Die Person hat einen Hund.

a) Beschreibe $P(\overline{A}\cap B)$ im Sachzusammenhang. Gib den Wert an und begründe ihn.

<div class="ab-raum" style="--zeilen:3"></div>

b) $P(A\cup B)$ lässt sich hier durch eine kürzere Schreibweise ersetzen. Gib sie an und begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $P(\overline{A}\cap B)$ ist die Wahrscheinlichkeit, dass die Person kein Haustier und einen Hund hat. Ein Hund ist ein Haustier, das Ereignis ist also unmöglich: $P(\overline{A}\cap B)=0$.

b) $P(A\cup B)=P(A)$: Wer einen Hund hat, hat auch ein Haustier. „Haustier oder Hund“ trifft deshalb auf dieselben Personen zu wie „Haustier“.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,7,9" data-titel="Abschlusscheck"></div>
</section>
