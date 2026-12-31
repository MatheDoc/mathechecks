---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Ereignisse in Worten, Symbolen und Mengen beschreiben"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__01
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/01-mengenoperationen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend statt. An einem Tisch wird ein Brettspiel mit einem achtflächigen Würfel gespielt, der die Zahlen 1 bis 8 trägt. Du bist am Zug und würfelst einmal. Dir fehlen noch sechs Felder bis zum Ziel; überzählige Felder verfallen. Ist die gewürfelte Zahl durch 3 teilbar, ziehst du außerdem eine Bonuskarte.

Welche Zahl fällt, lässt sich nicht vorhersagen: Der Wurf ist ein **Zufallsexperiment**. Die möglichen Ausgänge heißen **Ergebnisse**, zusammen bilden sie die **Ergebnismenge** $\Omega=\lbrace 1,2,3,4,5,6,7,8\rbrace$ (lies: Omega).
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Bei welchen Zahlen trifft die Aussage zu? Kreuze alle passenden Zahlen an.

<table>
<thead><tr><th>Aussage</th><th style="width:9mm; text-align:center">1</th><th style="width:9mm; text-align:center">2</th><th style="width:9mm; text-align:center">3</th><th style="width:9mm; text-align:center">4</th><th style="width:9mm; text-align:center">5</th><th style="width:9mm; text-align:center">6</th><th style="width:9mm; text-align:center">7</th><th style="width:9mm; text-align:center">8</th></tr></thead>
<tbody>
<tr><td>Du erreichst das Ziel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Du erreichst das Ziel nicht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Du ziehst eine Bonuskarte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Du erreichst das Ziel und ziehst eine Bonuskarte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mindestens eines von beiden passiert: Ziel oder Bonuskarte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Ziel erreicht: 6, 7, 8. Mit einer 6 kommst du genau an.
2. Ziel nicht erreicht: 1, 2, 3, 4, 5, also alle übrigen Zahlen.
3. Bonuskarte: 3, 6
4. Ziel erreicht und Bonuskarte: 6
5. Ziel erreicht oder Bonuskarte, auch beides: 3, 6, 7, 8
</div>
</section>

<div class="ab-info" markdown="1">
Eine Aussage über den Ausgang eines Zufallsexperiments beschreibt ein **Ereignis**: die Menge aller Ergebnisse, für die sie zutrifft, also eine Teilmenge von $\Omega$. Es lässt sich auf drei Arten angeben:

- **textuell:** $C$: Die gewürfelte Zahl ist eine Quadratzahl.
- **in aufzählender Mengenschreibweise:** $C=\lbrace 1,4\rbrace$. Jedes Ergebnis steht nur einmal in der Klammer, die Reihenfolge ist egal.
- **symbolisch:** mit einem Buchstaben und mit Verknüpfungen, zum Beispiel $\overline{C}$ (lies: C quer) für „keine Quadratzahl“.

Vom Text zur Menge kommst du, indem du jedes Ergebnis einzeln prüfst. Umgekehrt suchst du nach der gemeinsamen Eigenschaft der Ergebnisse.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- $\overline{A}$ (Gegenereignis): **nicht** $A$
- $A\cap B$ (Schnitt): $A$ **und** $B$
- $A\cup B$ (Vereinigung): $A$ **oder** $B$, möglicherweise auch beides
- $(A\cap\overline{B})\cup(\overline{A}\cap B)$: **entweder** $A$ **oder** $B$, aber nicht beides
- $\overline{A\cup B}=\overline{A}\cap\overline{B}$: **weder** $A$ **noch** $B$
- $\overline{A\cap B}=\overline{A}\cup\overline{B}$: **nicht beides** zugleich, also nicht $A$ oder nicht $B$

Die beiden Gleichungen heißen **Regeln von de Morgan**.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der achtflächige Würfel mit den Zahlen 1 bis 8 wird einmal geworfen. Gib jeweils das Gegenereignis an, in Worten ohne „nicht“ und in aufzählender Mengenschreibweise. Die erste Zeile ist vorgegeben.

<table style="width:100%">
<thead><tr><th style="width:52mm">Ereignis: Die Zahl ist …</th><th>Gegenereignis: Die Zahl ist …</th><th style="width:58mm">Gegenereignis als Menge</th></tr></thead>
<tbody>
<tr><td style="height:11mm">gerade.</td><td>ungerade.</td><td>$\lbrace 1,3,5,7\rbrace$</td></tr>
<tr><td style="height:11mm">kleiner als 3.</td><td></td><td></td></tr>
<tr><td style="height:11mm">mindestens 4.</td><td></td><td></td></tr>
<tr><td style="height:11mm">höchstens 6.</td><td></td><td></td></tr>
<tr><td style="height:11mm">größer als 1.</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
<table>
<thead><tr><th>Ereignis: Die Zahl ist …</th><th>Gegenereignis: Die Zahl ist …</th><th>Gegenereignis als Menge</th></tr></thead>
<tbody>
<tr><td>kleiner als 3.</td><td>mindestens 3 (oder: größer als 2).</td><td>$\lbrace 3,4,5,6,7,8\rbrace$</td></tr>
<tr><td>mindestens 4.</td><td>kleiner als 4 (oder: höchstens 3).</td><td>$\lbrace 1,2,3\rbrace$</td></tr>
<tr><td>höchstens 6.</td><td>größer als 6 (oder: mindestens 7).</td><td>$\lbrace 7,8\rbrace$</td></tr>
<tr><td>größer als 1.</td><td>höchstens 1 (oder: gleich 1).</td><td>$\lbrace 1\rbrace$</td></tr>
</tbody>
</table>

Die Grenze gehört immer zu genau einem der beiden Ereignisse: Das Gegenereignis von „kleiner als 3“ enthält auch die 3, „größer als 3“ wäre falsch.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Beim Brettspiel des Spieleabends wird der achtflächige Würfel mit den Zahlen 1 bis 8 einmal geworfen. Wir betrachten die Ereignisse:

- $A$: Die gewürfelte Zahl ist größer als 5 (du erreichst das Ziel).
- $B$: Die gewürfelte Zahl ist durch 3 teilbar (du ziehst eine Bonuskarte).

Ergänze die Tabelle. Jede Zeile beschreibt dasselbe Ereignis auf drei Arten.

<table style="width:100%">
<thead><tr><th>Text: Die gewürfelte Zahl ist …</th><th style="width:58mm">Symbol (mit $A$ und $B$)</th><th style="width:50mm">Menge</th></tr></thead>
<tbody>
<tr><td style="height:15mm">größer als 5 und nicht durch 3 teilbar.</td><td>$A\cap\overline{B}$</td><td></td></tr>
<tr><td style="height:15mm">weder größer als 5 noch durch 3 teilbar.</td><td></td><td></td></tr>
<tr><td style="height:15mm"></td><td>$\overline{A}\cup B$</td><td></td></tr>
<tr><td style="height:15mm"></td><td></td><td>$\lbrace 3\rbrace$</td></tr>
<tr><td style="height:15mm">entweder größer als 5 oder durch 3 teilbar, aber nicht beides.</td><td></td><td></td></tr>
<tr><td style="height:15mm"></td><td>$\overline{A\cap B}$</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
<table>
<thead><tr><th>Text: Die gewürfelte Zahl ist …</th><th>Symbol</th><th>Menge</th></tr></thead>
<tbody>
<tr><td>größer als 5 und nicht durch 3 teilbar.</td><td>$A\cap\overline{B}$</td><td>$\lbrace 7,8\rbrace$</td></tr>
<tr><td>weder größer als 5 noch durch 3 teilbar.</td><td>$\overline{A}\cap\overline{B}$ oder $\overline{A\cup B}$</td><td>$\lbrace 1,2,4,5\rbrace$</td></tr>
<tr><td>höchstens 5 oder durch 3 teilbar.</td><td>$\overline{A}\cup B$</td><td>$\lbrace 1,2,3,4,5,6\rbrace$</td></tr>
<tr><td>höchstens 5 und durch 3 teilbar.</td><td>$\overline{A}\cap B$</td><td>$\lbrace 3\rbrace$</td></tr>
<tr><td>entweder größer als 5 oder durch 3 teilbar, aber nicht beides.</td><td>$(A\cap\overline{B})\cup(\overline{A}\cap B)$</td><td>$\lbrace 3,7,8\rbrace$</td></tr>
<tr><td>höchstens 5 oder nicht durch 3 teilbar.</td><td>$\overline{A\cap B}$</td><td>$\lbrace 1,2,3,4,5,7,8\rbrace$</td></tr>
</tbody>
</table>

In der letzten Zeile fehlt nur die 6: Sie ist die einzige Zahl, für die beides zutrifft.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
Es ist $A=\lbrace 3,4,5,6\rbrace$ und $B=\lbrace 2,4,6\rbrace$.

a) $A\cup B$: „oder“ wird mit $\cup$ übersetzt.

b) Die Augenzahl ist weder größer als 2 noch gerade.

c) $A\cup\overline{B}$: Es fehlt nur die 2. Sie ist die einzige Zahl, die höchstens 2 und gerade ist.

d) $A\cap B=\lbrace 4,6\rbrace$

e) $\overline{A}\cap B=\lbrace 2\rbrace$: höchstens 2 und gerade

f) Die Augenzahl ist größer als 2 und ungerade, in Symbolen $A\cap\overline{B}$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
Es ist $A=\lbrace 1,4,9\rbrace$ und $B=\lbrace 3,6,9\rbrace$.

a) $\lbrace 1,3,4,6\rbrace$: genau eines der beiden Ereignisse tritt ein, die 9 liegt in beiden und gehört nicht dazu.

b) $\overline{B}=\lbrace 1,2,4,5,7,8\rbrace$

c) Die Zahl auf der Karte ist eine Quadratzahl und durch 3 teilbar, in Symbolen $A\cap B$.

d) $\overline{A}\cup B$: „keine Quadratzahl“ ist $\overline{A}$, „oder“ ist $\cup$.

e) Nach de Morgan ist $\overline{A\cap B}=\overline{A}\cup\overline{B}$: Die Zahl auf der Karte ist keine Quadratzahl oder nicht durch 3 teilbar.

f) $A\cup\overline{B}$: Es fehlen 3 und 6. Sie sind durch 3 teilbar, aber keine Quadratzahlen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

In einem Beutel liegen fünf rote Spielchips mit den Zahlen 1 bis 5 und drei gelbe Spielchips mit den Zahlen 1 bis 3. Ein Chip wird zufällig gezogen. Das Ergebnis $\mathrm{R2}$ bedeutet: Der Chip ist rot und trägt die Zahl 2. Wir betrachten die Ereignisse:

- $A$: Der Chip ist rot.
- $B$: Die Zahl auf dem Chip ist gerade.

a) Gib die Ergebnismenge $\Omega$ und die Ereignisse $A$ und $B$ in aufzählender Mengenschreibweise an.

<div class="ab-raum" style="--zeilen:3"></div>

b) Gib das Ereignis „Der Chip ist gelb und trägt eine ungerade Zahl“ symbolisch und in aufzählender Mengenschreibweise an.

<div class="ab-raum" style="--zeilen:2"></div>

c) Beschreibe das Ereignis $\overline{A}\cup B$ in Worten und gib es in aufzählender Mengenschreibweise an.

<div class="ab-raum" style="--zeilen:2"></div>

d) Beschreibe das Ereignis $\lbrace \mathrm{R1},\mathrm{R3},\mathrm{R5},\mathrm{G2}\rbrace$ in Worten und symbolisch.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $\Omega=\lbrace \mathrm{R1},\mathrm{R2},\mathrm{R3},\mathrm{R4},\mathrm{R5},\mathrm{G1},\mathrm{G2},\mathrm{G3}\rbrace$, $A=\lbrace \mathrm{R1},\mathrm{R2},\mathrm{R3},\mathrm{R4},\mathrm{R5}\rbrace$, $B=\lbrace \mathrm{R2},\mathrm{R4},\mathrm{G2}\rbrace$

b) $\overline{A}\cap\overline{B}=\lbrace \mathrm{G1},\mathrm{G3}\rbrace$: „Gelb“ ist das Gegenereignis von „rot“, „ungerade“ das von „gerade“.

c) „Der Chip ist gelb oder trägt eine gerade Zahl.“ $\overline{A}\cup B=\lbrace \mathrm{R2},\mathrm{R4},\mathrm{G1},\mathrm{G2},\mathrm{G3}\rbrace$. Der Chip $\mathrm{G2}$ erfüllt beides und gehört dazu.

d) $\mathrm{R1}$, $\mathrm{R3}$ und $\mathrm{R5}$ sind rot, aber nicht gerade; $\mathrm{G2}$ ist gerade, aber nicht rot: „Entweder ist der Chip rot oder seine Zahl ist gerade, aber nicht beides.“ In Symbolen: $(A\cap\overline{B})\cup(\overline{A}\cap B)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Ergebnis von (2) erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

a) Bei einem Zufallsexperiment mit der Ergebnismenge $\Omega=\lbrace 1,2,\ldots,9\rbrace$ ist von zwei Ereignissen $A$ und $B$ bekannt:

$$
A\cap B=\lbrace 5\rbrace,\qquad A\cap\overline{B}=\lbrace 2,8\rbrace,\qquad \overline{A\cup B}=\lbrace 3,6,7\rbrace.
$$

Bestimme $A$ und $B$ in aufzählender Mengenschreibweise.

<div class="ab-raum" style="--zeilen:4"></div>

b) „Wenn zwei Ereignisse $A$ und $B$ kein gemeinsames Ergebnis haben, dann ist $B$ das Gegenereignis von $A$.“ Nimm Stellung zu dieser Aussage.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $A$ besteht aus den Ergebnissen, die auch in $B$ liegen, und denen, die nicht in $B$ liegen: $A=\lbrace 2,5,8\rbrace$. In $\overline{A\cup B}$ stehen die Ergebnisse, die weder in $A$ noch in $B$ liegen, also ist $A\cup B=\lbrace 1,2,4,5,8,9\rbrace$. Davon gehören $1$, $4$ und $9$ nicht zu $A$, also nur zu $B$. Mit der $5$ aus $A\cap B$ folgt $B=\lbrace 1,4,5,9\rbrace$.

b) Die Aussage ist falsch. Beim Gegenereignis muss außerdem jedes Ergebnis aus $\Omega$ in einem der beiden Ereignisse liegen, also $A\cup B=\Omega$ gelten. Gegenbeispiel: Beim Wurf eines Würfels mit den Zahlen 1 bis 6 haben $A=\lbrace 1\rbrace$ und $B=\lbrace 6\rbrace$ kein gemeinsames Ergebnis, aber das Gegenereignis von $A$ ist $\overline{A}=\lbrace 2,3,4,5,6\rbrace$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,4,6" data-titel="Abschlusscheck"></div>
</section>
