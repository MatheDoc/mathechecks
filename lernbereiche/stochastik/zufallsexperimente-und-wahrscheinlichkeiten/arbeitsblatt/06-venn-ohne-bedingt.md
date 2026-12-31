---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Venn-Diagramme interpretieren"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__06
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/06-venn-ohne-bedingt.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend statt. Unter allen Gästen wird ein Preis verlost. Wir betrachten die Ereignisse:

- $M$: Der ausgeloste Gast hat ein eigenes Spiel mitgebracht.
- $T$: Der ausgeloste Gast nimmt am Würfelturnier teil.

Das Diagramm ordnet die Gäste. Das Rechteck $\Omega$ steht für alle Gäste, der Kreis $M$ für alle, die ein eigenes Spiel mitgebracht haben, der Kreis $T$ für alle, die am Turnier teilnehmen. Vier Gäste sind schon eingetragen.

<div style="margin:2mm 0" markdown="0">{% include venn-druck.html leer=true label_a="M" label_b="T" breite="105mm" schrift="4.2" text_a="Emil" text_ab="Fatma" text_b="Greta" text_n="Hasan" %}</div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Auf welche der vier Gäste trifft die Aussage zu? Kreuze alle passenden Namen an.

<table>
<thead><tr><th>Der Gast …</th><th style="width:15mm; text-align:center">Emil</th><th style="width:15mm; text-align:center">Fatma</th><th style="width:15mm; text-align:center">Greta</th><th style="width:15mm; text-align:center">Hasan</th></tr></thead>
<tbody>
<tr><td>hat ein eigenes Spiel mitgebracht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>nimmt nicht am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>hat ein eigenes Spiel mitgebracht oder nimmt am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Trage zwei weitere Gäste in das Diagramm ein: Ida hat ein eigenes Spiel mitgebracht und nimmt am Turnier teil. Jonas nimmt am Turnier teil, hat aber kein eigenes Spiel mitgebracht.

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Die Aussagen treffen zu auf:

- eigenes Spiel mitgebracht: Emil und Fatma
- keine Teilnahme am Turnier: Emil und Hasan
- eigenes Spiel oder Turnier: Emil, Fatma und Greta. Das „oder“ schließt den Fall ein, dass beides zutrifft.

b) Ida gehört zu Fatma in die Überlappung der beiden Kreise, Jonas zu Greta in den Teil von $T$, der außerhalb von $M$ liegt.
</div>
</section>

<div class="ab-info" markdown="1">
Ein solches Diagramm heißt **Venn-Diagramm**. Das Rechteck stellt die Ergebnismenge dar, die hier $\Omega$ heißt (manchmal auch $X$ genannt), die Kreise stellen Ereignisse dar. Zwei Ereignisse $A$ und $B$ zerlegen das Rechteck in vier Teilflächen ($\cap$ bedeutet „und“, der Querstrich „nicht“):

<div style="margin:2mm 0" markdown="0">{% include venn-druck.html leer=true ereignisse=true breite="88mm" schrift="4.6" %}</div>

- **Flächen** stehen für Ereignisse. Jedes Ereignis, das sich mit $A$ und $B$ beschreiben lässt, setzt sich aus diesen Teilflächen zusammen.
- **Flächeninhalte** stehen für Wahrscheinlichkeiten. Das ganze Rechteck hat den Inhalt 1. Die Wahrscheinlichkeit eines Ereignisses ist die Summe der Wahrscheinlichkeiten seiner Teilflächen.

Die Kreise werden meist nicht maßstabsgetreu gezeichnet. Entscheidend ist, welche Teilflächen gemeint sind, nicht wie groß sie aussehen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Teilflächen prüfen:** Gehe alle vier Teilflächen durch. Welche sind markiert, welche nicht?
2. **In Worten beschreiben:** Was haben die markierten Teilflächen gemeinsam? Oft hilft auch die Frage, was nicht markiert ist.
3. **In Symbolen angeben:** „nicht“ ist der Querstrich, „und“ ist $\cap$, „oder“ ist $\cup$ (auch beides zugleich). Lassen sich die Teilflächen nicht zusammenfassen, addiert man ihre Wahrscheinlichkeiten.
4. **Kontrollieren:** Gehören genau die markierten Teilflächen zum Ergebnis, keine zu viel und keine zu wenig?
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Spieleabend wird unter allen Gästen der Preis verlost. $M$ ist das Ereignis, dass der ausgeloste Gast ein eigenes Spiel mitgebracht hat, und $T$ das Ereignis, dass er am Turnier teilnimmt.

a) Ergänze die Tabelle zum Diagramm.

<div style="display:grid; grid-template-columns:60mm 1fr; gap:5mm; align-items:center; margin:2mm 0 4mm; break-inside:avoid" markdown="0">
{% include venn-druck.html markiert="a,n" label_a="M" label_b="T" breite="60mm" %}
<table style="width:100%; margin:0">
<thead><tr><th>Teilfläche</th><th style="width:32mm">Ereignis</th><th style="width:24mm">markiert?</th></tr></thead>
<tbody>
<tr><td style="height:10mm">in $M$, nicht in $T$</td><td>$M\cap\overline{T}$</td><td></td></tr>
<tr><td style="height:10mm">in $M$ und in $T$ (Überlappung)</td><td></td><td></td></tr>
<tr><td style="height:10mm">in $T$, nicht in $M$</td><td></td><td></td></tr>
<tr><td style="height:10mm">außerhalb beider Kreise</td><td></td><td></td></tr>
</tbody>
</table>
</div>

b) Welche Wahrscheinlichkeit stellt die markierte Fläche dar? Beschreibe im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:2"></div>

c) Gib diese Wahrscheinlichkeit in Symbolen an: $P(\luecke[30mm])$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Teilfläche | Ereignis | markiert? |
| --- | --- | --- |
| in $M$, nicht in $T$ | $M\cap\overline{T}$ | ja |
| in $M$ und in $T$ (Überlappung) | $M\cap T$ | nein |
| in $T$, nicht in $M$ | $\overline{M}\cap T$ | nein |
| außerhalb beider Kreise | $\overline{M}\cap\overline{T}$ | ja |

b) Die markierten Teilflächen liegen beide außerhalb von $T$. Dargestellt ist die Wahrscheinlichkeit, dass der ausgeloste Gast nicht am Turnier teilnimmt.

c) $P(\overline{T})$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

a) $A$ und $B$ sind zwei Ereignisse. Schraffiere in (1) bis (4) die Fläche, deren Inhalt die Wahrscheinlichkeit darstellt. Gib in (5) und (6) die dargestellte Wahrscheinlichkeit in Symbolen an.

<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:3mm; margin:1mm 0 3mm; break-inside:avoid; align-items:end" markdown="0">
<div style="text-align:center"><p style="margin:0 0 1mm">(1) $P(B)$</p>{% include venn-druck.html leer=true breite="43mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(2) $P(\overline{A}\cap B)$</p>{% include venn-druck.html leer=true breite="43mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(3) $P(A\cup B)$</p>{% include venn-druck.html leer=true breite="43mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(4) $P(A\cup\overline{B})$</p>{% include venn-druck.html leer=true breite="43mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(5) $\luecke[50mm]$</p>{% include venn-druck.html markiert="b,n" breite="43mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(6) $\luecke[50mm]$</p>{% include venn-druck.html markiert="ab,n" breite="43mm" %}</div>
</div>

b) Welche Teilfläche unterscheidet (1) von (2)? Schreibe $P(B)$ als Summe von zwei Wahrscheinlichkeiten.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:3mm; margin:1mm 0 3mm; break-inside:avoid; align-items:end" markdown="0">
<div style="text-align:center"><p style="margin:0 0 1mm">(1) $P(B)$</p>{% include venn-druck.html markiert="ab,b" breite="46mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(2) $P(\overline{A}\cap B)$</p>{% include venn-druck.html markiert="b" breite="46mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(3) $P(A\cup B)$</p>{% include venn-druck.html markiert="a,ab,b" breite="46mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(4) $P(A\cup\overline{B})$</p>{% include venn-druck.html markiert="a,ab,n" breite="46mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(5) $P(\overline{A})$</p>{% include venn-druck.html markiert="b,n" breite="46mm" %}</div>
<div style="text-align:center"><p style="margin:0 0 1mm">(6) $P(A\cap B)+P(\overline{A}\cap\overline{B})$</p>{% include venn-druck.html markiert="ab,n" breite="46mm" %}</div>
</div>

Zu (4): Zu „$A$ oder nicht $B$“ gehört der ganze Kreis $A$ und außerdem alles, was außerhalb von $B$ liegt. Es fehlt nur $\overline{A}\cap B$.

Zu (6): Die Überlappung und die Fläche außerhalb beider Kreise lassen sich nicht kürzer zusammenfassen, deshalb werden ihre Wahrscheinlichkeiten addiert.

b) Sie unterscheiden sich um die Überlappung $A\cap B$: Sie gehört zu $B$, aber nicht zu $\overline{A}\cap B$. Es ist $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$P(\overline{A}\cup B)$: Alles außerhalb von $A$ ist markiert, dazu der ganze Kreis $B$, also „$B$ oder nicht $A$“. Es fehlt nur $A\cap\overline{B}$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Beim Spieleabend wird unter allen Gästen der Preis verlost. $M$ ist das Ereignis, dass der ausgeloste Gast ein eigenes Spiel mitgebracht hat, und $T$ das Ereignis, dass er am Turnier teilnimmt. Im Diagramm steht in jeder Teilfläche ihre Wahrscheinlichkeit.

<div style="margin:2mm 0 3mm" markdown="0">{% include venn-druck.html leer=true label_a="M" label_b="T" breite="60mm" text_a="0,15" text_ab="0,1" text_b="0,3" text_n="0,45" %}</div>

a) Welches Ereignis hat die Wahrscheinlichkeit $0{,}3$? Gib es in Symbolen an und beschreibe es im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:2"></div>

b) Bestimme $P(T)$ und $P(M\cup T)$.

<div class="ab-raum" style="--zeilen:2"></div>

c) Bestimme die Wahrscheinlichkeit, dass höchstens eines der beiden Ereignisse eintritt, auch in Symbolen.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $\overline{M}\cap T$: Der ausgeloste Gast nimmt am Turnier teil, hat aber kein eigenes Spiel mitgebracht.

b) $P(T)=0{,}1+0{,}3=0{,}4$ und $P(M\cup T)=0{,}15+0{,}1+0{,}3=0{,}55$

c) „Höchstens eines“ heißt „nicht beide“. Dazu gehören alle Teilflächen außer der Überlappung: $P(\overline{M}\cup\overline{T})=0{,}15+0{,}3+0{,}45=0{,}9$, kürzer $1-P(M\cap T)=1-0{,}1=0{,}9$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 6" data-zusatz="Wie hätte man durch einen Vergleich der Diagramme bemerken können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein achtflächiger Würfel mit den Zahlen 1 bis 8 wird einmal geworfen. Wir betrachten die Ereignisse:

- $A$: Die Zahl ist größer als 5.
- $B$: Die Zahl ist kleiner als 3.
- $C$: Die Zahl ist größer als 6.

a) Zeichne ein Venn-Diagramm zu $A$ und $B$ und eines zu $A$ und $C$. Trage alle acht Zahlen ein und zeichne die Kreise so, dass keine Teilfläche leer bleibt.

<div class="ab-raum" style="--zeilen:6"></div>

b) Welche der vier üblichen Teilflächen fehlt jeweils? Allgemein gilt $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Wie lassen sich $P(A\cup B)$ und $P(A\cup C)$ hier einfacher berechnen?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a)

<div style="display:grid; grid-template-columns:repeat(2,1fr); gap:4mm 3mm; margin:2mm 0 4mm; break-inside:avoid" markdown="0">
<div style="text-align:center"><p style="margin:0 0 1mm">$A$ und $B$</p><svg viewBox="-0.5 -0.5 101 61" style="display:block; width:60mm; height:auto; margin:0 auto" font-family="Arial, sans-serif" font-size="6" text-anchor="middle" fill="#1a1a2e"><g fill="none" stroke="#1a1a2e" stroke-width="0.6"><rect width="100" height="60"/><circle cx="28" cy="32" r="18"/><circle cx="72" cy="32" r="18"/></g><text x="10" y="14">A</text><text x="90" y="14">B</text><text x="4.5" y="7">Ω</text><text x="28" y="34">6, 7, 8</text><text x="72" y="34">1, 2</text><text x="50" y="57">3, 4, 5</text></svg></div>
<div style="text-align:center"><p style="margin:0 0 1mm">$A$ und $C$</p><svg viewBox="-0.5 -0.5 101 61" style="display:block; width:60mm; height:auto; margin:0 auto" font-family="Arial, sans-serif" font-size="6" text-anchor="middle" fill="#1a1a2e"><g fill="none" stroke="#1a1a2e" stroke-width="0.6"><rect width="100" height="60"/><circle cx="45" cy="30" r="25"/><circle cx="53" cy="30" r="12"/></g><text x="19" y="14">A</text><text x="53" y="25">C</text><text x="4.5" y="7">Ω</text><text x="30" y="33">6</text><text x="53" y="35">7, 8</text><text x="82" y="50">1, 2, 3, 4, 5</text></svg></div>
</div>

b) Bei $A$ und $B$ fehlt die Überlappung $A\cap B$, denn keine Zahl ist zugleich größer als 5 und kleiner als 3. Deshalb gilt $P(A\cup B)=P(A)+P(B)$.

Bei $A$ und $C$ fehlt $\overline{A}\cap C$, denn jede Zahl größer als 6 ist auch größer als 5. Der Kreis $C$ liegt ganz in $A$, also ist $P(A\cup C)=P(A)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="8,3,5,6,9" data-titel="Abschlusscheck"></div>
</section>
