---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Verflechtungsdiagramm und Produktionsmatrizen"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__01
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/01-verflechtungsdiagramm-matrizen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut die Smartphone-Modelle Alpha und Beta. In der Stückliste von Alpha stehen nur Bauteile: Chips, Akkus und Displays. Diese Bauteile werden vorher aus Silizium, Lithium und Glas gefertigt. Ein solcher **zweistufiger Produktionsprozess** hat drei Arten von Gütern:

- **Rohstoffe** R1, R2, R3: Silizium, Lithium und Glas,
- **Zwischenprodukte** Z1, Z2, Z3: Chip, Akku und Display, in der 1. Stufe aus Rohstoffen gefertigt,
- **Endprodukte** E1, E2: Alpha und Beta, in der 2. Stufe aus Zwischenprodukten montiert.

In jeder Stufe wird ein **Input** verbraucht und ein **Output** hergestellt. Mengen werden in Mengeneinheiten (ME) angegeben.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Ein Akku ist ein Zwischenprodukt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für Alpha wird kein Silizium benötigt, weil es in der Stückliste von Alpha nicht vorkommt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>In der 1. Stufe ist der Chip ein Output, in der 2. Stufe ein Input.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>„Für einen Akku werden 4 ME Lithium benötigt“ ist eine Angabe zur 2. Stufe.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Akkus werden aus Rohstoffen gefertigt und in die Smartphones eingebaut.
2. Falsch: Silizium steckt in den Chips, und Chips stecken in Alpha. Der Bedarf führt über die Zwischenstufe.
3. Richtig: Ob ein Gut Input oder Output ist, hängt von der Stufe ab.
4. Falsch: Lithium ist ein Rohstoff, der Akku ein Zwischenprodukt; die Angabe gehört zur 1. Stufe.
</div>
</section>

<div class="ab-info" markdown="1">
Im **Verflechtungsdiagramm** ist jedes Gut ein Knoten. Ein Pfeil zeigt immer vom Input zum Output; die Zahl am Pfeil gibt an, wie viele ME des Inputs für 1 ME des Outputs benötigt werden. Dieselbe Information steht kompakter in den **Produktionsmatrizen**, einer je Stufe. Die **Rohstoff-Zwischenprodukt-Matrix** $RZ$ hat eine Zeile je Rohstoff und eine Spalte je Zwischenprodukt, die **Zwischenprodukt-Endprodukt-Matrix** $ZE$ eine Zeile je Zwischenprodukt und eine Spalte je Endprodukt. Es gilt also immer: **Zeile = Input, Spalte = Output**, und das Format einer Matrix verrät die Anzahl der Güter. Den Eintrag in Zeile $i$ und Spalte $j$ von $RZ$ schreibt man kurz $(RZ)_{i,j}$, entsprechend bei $ZE$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Stufe wählen:** Pfeile R → Z gehören zu $RZ$, Pfeile Z → E zu $ZE$.
2. **Position bestimmen:** Pfeil von Input $i$ zu Output $j$ ↔ Eintrag in Zeile $i$, Spalte $j$.
3. **Kein Pfeil ↔ Eintrag 0**, in beide Richtungen.
4. **Deuten:** $(RZ)_{i,j}=v$ heißt: Für **1 ME** von Z$j$ werden $v$ ME von R$i$ benötigt. Eine Spalte ist das „Rezept“ eines Outputs, eine Zeile zeigt, wofür ein Input gebraucht wird.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

<div data-ab-training="3" data-raum="0,0,0,0,0,1,1" data-titel="Aufgabe 2">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) $a$ steht in $PB$ in Zeile 1, Spalte 1: Pfeil P1 → B1, also $a=3$.

b) $b$ steht am Pfeil B2 → L3: Eintrag $(BL)_{2,3}$, also $b=5$.

c) $c$ steht in $BL$ in Zeile 1, Spalte 1: Pfeil B1 → L1, also $c=2$.

d) $d$ steht in $PB$ in Zeile 2, Spalte 1: Pfeil P2 → B1, also $d=5$.

e) $e$ steht in $PB$ in Zeile 1, Spalte 2: Pfeil P1 → B2, also $e=7$.

f) $(PB)_{2,2}=5$: Für 1 ME B2 werden 5 ME P2 benötigt.

g) $(BL)_{2,1}=0$, im Diagramm führt kein Pfeil von B2 nach L1: Für L1 wird kein B2 benötigt (0 ME).

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 3" data-zusatz="Wie hättest du den Fehler ohne Blick auf die Pfeile bemerken können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 4</h3>

Beurteile, ob die Aussage für jeden zweistufigen Produktionsprozess zutrifft, und begründe.

a) In $ZE$ besteht keine Spalte nur aus Nullen.

<div class="ab-raum" style="--zeilen:2"></div>

b) Ein Eintrag $0{,}5$ in $RZ$ ist nicht möglich, weil man keine halben Rohstoffe verwenden kann.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Trifft zu: Eine Spalte von $ZE$ ist das Rezept eines Endprodukts. Bestünde sie nur aus Nullen, entstünde das Endprodukt aus nichts; in der 2. Stufe wird aber jedes Endprodukt aus Zwischenprodukten montiert.

b) Trifft nicht zu: Ein Eintrag ist eine Menge in ME, z. B. in Kilogramm oder Litern. $0{,}5$ heißt: Für 1 ME des Zwischenprodukts wird eine halbe ME des Rohstoffs benötigt. Ausgeschlossen sind nur negative Einträge, denn benötigte Mengen sind nie negativ.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="3,2,5,8,9" data-titel="Abschlusscheck"></div>
</section>
