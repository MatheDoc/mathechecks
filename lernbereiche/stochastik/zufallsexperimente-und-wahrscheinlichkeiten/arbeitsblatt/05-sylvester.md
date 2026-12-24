---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Gegenwahrscheinlichkeit und Satz von Sylvester"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__05
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/05-sylvester.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend mit 120 Gästen statt. Am Eingang liegen zwei Listen aus:

- **Spieleliste:** Hier stehen die 30 Gäste, die ein eigenes Spiel mitgebracht haben.
- **Turnierliste:** Hier stehen die 54 Gäste, die am Würfelturnier teilnehmen.

18 Gäste stehen auf beiden Listen. Wer auf mindestens einer der Listen steht, bekommt einen Getränkegutschein.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Stimmt das? Kreuze an.

<table style="width:100%">
<thead><tr><th>Aussage</th><th style="width:20mm; text-align:center">stimmt</th><th style="width:30mm; text-align:center">stimmt nicht</th></tr></thead>
<tbody>
<tr><td>90 Gäste haben kein eigenes Spiel mitgebracht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Auf den beiden Listen stehen zusammen 84 Einträge.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Es werden 84 Getränkegutscheine gebraucht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Bestimme, wie viele Gäste einen Gutschein bekommen und wie viele keinen.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Die ersten beiden Aussagen stimmen: $120-30=90$ und $30+54=84$. Die dritte stimmt nicht: Die 18 Gäste, die auf beiden Listen stehen, bekommen trotzdem nur einen Gutschein.

b) Einen Gutschein bekommen $30+54-18=66$ Gäste, keinen bekommen $120-66=54$ Gäste.
</div>
</section>

<div class="ab-info" markdown="1">
Was für Anzahlen gilt, gilt auch für Wahrscheinlichkeiten. $A$ und $B$ sind im Folgenden zwei Ereignisse eines Zufallsexperiments.

**Satz von der Gegenwahrscheinlichkeit:** Entweder tritt $A$ ein oder das Gegenereignis $\overline{A}$ (nicht $A$). Zusammen haben beide die Wahrscheinlichkeit 1, also gilt

$$
P(\overline{A})=1-P(A).
$$

**Satz von Sylvester:** In der Summe $P(A)+P(B)$ ist der Fall, dass beide Ereignisse eintreten ($A\cap B$), doppelt enthalten. Für die Wahrscheinlichkeit, dass mindestens eines eintritt ($A\cup B$), wird er deshalb einmal abgezogen:

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Können $A$ und $B$ nicht zugleich eintreten, heißen sie **unvereinbar** (auch: disjunkt). Dann ist $P(A\cap B)=0$, und es bleibt $P(A\cup B)=P(A)+P(B)$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Angaben in Symbole übersetzen:** „und“ ist $A\cap B$ (Schnittmenge), „oder“ und „mindestens eines“ sind $A\cup B$ (Vereinigung).
2. **Fehlende Wahrscheinlichkeit berechnen:** Der Satz von Sylvester enthält vier Wahrscheinlichkeiten. Sind drei bekannt, setzt man sie ein und löst nach der vierten auf.
3. **Verneinung erkennen und von 1 abziehen:**
   - „nicht $A$“: $P(\overline{A})=1-P(A)$
   - „weder $A$ noch $B$“: $P(\overline{A}\cap\overline{B})=1-P(A\cup B)$
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim nächsten Spieleabend soll es außer dem Würfelturnier auch eine Kartenrunde geben. Die Gäste werden gefragt, woran sie teilnehmen möchten. Ein Gast wird zufällig ausgewählt. Wir betrachten die Ereignisse:

- $T$: Der Gast möchte am Turnier teilnehmen.
- $K$: Der Gast möchte an der Kartenrunde teilnehmen.

60 % der Gäste möchten am Turnier teilnehmen, 35 % an der Kartenrunde und 80 % an mindestens einem von beiden. Ergänze.

a) Angaben: $P(T)=\luecke[20mm]\qquad P(K)=\luecke[20mm]\qquad P(\luecke[25mm])=0{,}8$

b) Wahrscheinlichkeit, dass der Gast an beidem teilnehmen möchte:

$$
\begin{aligned}
P(\luecke[25mm])&=P(T)+P(K)-P(T\cap K)\\
\luecke[20mm]&=\luecke[20mm]+\luecke[20mm]-P(T\cap K)\\
P(T\cap K)&=\luecke[25mm]
\end{aligned}
$$

c) Der Gast möchte nicht am Turnier teilnehmen: $P(\luecke[20mm])=1-\luecke[20mm]=\luecke[20mm]$

d) Der Gast möchte an keinem von beiden teilnehmen: $P(\luecke[30mm])=1-\luecke[20mm]=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $P(T)=0{,}6$, $P(K)=0{,}35$, $P(T\cup K)=0{,}8$

b) $P(T\cup K)=P(T)+P(K)-P(T\cap K)$ ergibt $0{,}8=0{,}6+0{,}35-P(T\cap K)$, also $P(T\cap K)=0{,}95-0{,}8=0{,}15$

c) $P(\overline{T})=1-0{,}6=0{,}4$

d) $P(\overline{T}\cap\overline{K})=1-0{,}8=0{,}2$. „An keinem von beiden“ heißt „weder am Turnier noch an der Kartenrunde“. Abgezogen wird $P(T\cup K)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

In jeder Zeile geht es um zwei Ereignisse $A$ und $B$ eines anderen Zufallsexperiments.

a) Berechne die fehlenden Wahrscheinlichkeiten.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:12mm"></th><th style="text-align:center">$P(A)$</th><th style="text-align:center">$P(B)$</th><th style="text-align:center">$P(A\cap B)$</th><th style="text-align:center">$P(A\cup B)$</th><th style="text-align:center">$P(\overline{A}\cap\overline{B})$</th></tr></thead>
<tbody>
<tr><td style="text-align:center; height:11mm">(1)</td><td style="text-align:center">$0{,}5$</td><td style="text-align:center">$0{,}3$</td><td style="text-align:center">$0{,}1$</td><td></td><td></td></tr>
<tr><td style="text-align:center; height:11mm">(2)</td><td style="text-align:center">$0{,}35$</td><td></td><td style="text-align:center">$0{,}25$</td><td style="text-align:center">$0{,}6$</td><td></td></tr>
<tr><td style="text-align:center; height:11mm">(3)</td><td style="text-align:center">$0{,}2$</td><td style="text-align:center">$0{,}55$</td><td></td><td style="text-align:center">$0{,}75$</td><td></td></tr>
<tr><td style="text-align:center; height:11mm">(4)</td><td></td><td style="text-align:center">$0{,}45$</td><td style="text-align:center">$0{,}15$</td><td></td><td style="text-align:center">$0{,}1$</td></tr>
</tbody>
</table>

<div class="ab-raum" style="--zeilen:5"></div>

b) In welcher Zeile können $A$ und $B$ unvereinbar sein? Begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Die letzte Spalte ist jeweils $1-P(A\cup B)$.

- (1): $P(A\cup B)=0{,}5+0{,}3-0{,}1=0{,}7$ und $P(\overline{A}\cap\overline{B})=1-0{,}7=0{,}3$
- (2): $0{,}6=0{,}35+P(B)-0{,}25$, also $P(B)=0{,}5$, und $P(\overline{A}\cap\overline{B})=1-0{,}6=0{,}4$
- (3): $0{,}75=0{,}2+0{,}55-P(A\cap B)$, also $P(A\cap B)=0$, und $P(\overline{A}\cap\overline{B})=1-0{,}75=0{,}25$
- (4): Zuerst $P(A\cup B)=1-0{,}1=0{,}9$. Dann $0{,}9=P(A)+0{,}45-0{,}15$, also $P(A)=0{,}6$.

b) In Zeile (3): Bei unvereinbaren Ereignissen ist $P(A\cap B)=0$, und das gilt nur dort.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="8" data-raum="3,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
a) $P(A\cup B)=0{,}62+0{,}4192-0{,}2976=0{,}7416$

b) „Weder Home-Office noch Vollzeit“ ist das Gegenereignis von „Home-Office oder Vollzeit“: $P(\overline{A}\cap\overline{B})=1-0{,}7416=0{,}2584$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="0" data-raum="2,4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) „Basis“ ist das Gegenereignis von „Premium“: $P(\overline{B})=1-0{,}4975=0{,}5025$

b) Gegeben sind $P(A)=0{,}45$, $P(B)=0{,}4975$ und $P(A\cup B)=0{,}7855$, gesucht ist $P(A\cap B)$. Aus $0{,}7855=0{,}45+0{,}4975-P(A\cap B)$ folgt $P(A\cap B)=0{,}9475-0{,}7855=0{,}1620$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 6" data-zusatz="Vergleiche die Ergebnisse von (1), (2) und (3) miteinander. Woran hätte man erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von zwei Ereignissen $A$ und $B$ eines Zufallsexperiments ist nur $P(A)=0{,}7$ und $P(B)=0{,}6$ bekannt.

a) Begründe, dass $A$ und $B$ nicht unvereinbar sein können.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme den kleinsten und den größten Wert, den $P(A\cap B)$ annehmen kann.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Wären $A$ und $B$ unvereinbar, dann wäre $P(A\cup B)=0{,}7+0{,}6=1{,}3$. Eine Wahrscheinlichkeit ist aber höchstens 1.

b) Nach dem Satz von Sylvester ist $P(A\cap B)=0{,}7+0{,}6-P(A\cup B)=1{,}3-P(A\cup B)$.

- **Kleinster Wert:** $P(A\cup B)$ ist höchstens 1, also ist $P(A\cap B)$ mindestens $1{,}3-1=0{,}3$. Dann tritt immer mindestens eines der Ereignisse ein.
- **Größter Wert:** „$A$ und $B$“ kann nicht wahrscheinlicher sein als $B$ allein, also ist $P(A\cap B)$ höchstens $0{,}6$. Dann tritt $B$ nur zusammen mit $A$ ein, und es ist $P(A\cup B)=1{,}3-0{,}6=0{,}7=P(A)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,4,6,1,8" data-titel="Abschlusscheck"></div>
</section>
