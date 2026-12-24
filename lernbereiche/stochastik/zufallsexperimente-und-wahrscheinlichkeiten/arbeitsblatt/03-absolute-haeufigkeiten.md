---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wahrscheinlichkeiten aus Häufigkeiten berechnen"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__03
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/03-absolute-haeufigkeiten.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend statt. Am Eingang wird für jeden Gast notiert, ob er ein eigenes Spiel mitgebracht hat und ob er am Würfelturnier teilnimmt. Daraus ergeben sich vier Gruppen:

| Gruppe | Anzahl der Gäste |
| --- | :---: |
| eigenes Spiel mitgebracht, nimmt am Turnier teil | 18 |
| eigenes Spiel mitgebracht, nimmt nicht am Turnier teil | 12 |
| kein eigenes Spiel mitgebracht, nimmt am Turnier teil | 36 |
| kein eigenes Spiel mitgebracht, nimmt nicht am Turnier teil | 54 |

Zum Abschluss wird unter allen Gästen ein Preis verlost. In der Lostrommel liegt für jeden Gast genau ein Los.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze die Anzahlen.

<table style="width:100%">
<tbody>
<tr><td style="height:11mm">Gäste, die ein eigenes Spiel mitgebracht haben</td><td style="width:40mm"></td></tr>
<tr><td style="height:11mm">Gäste, die am Turnier teilnehmen</td><td></td></tr>
<tr><td style="height:11mm">Gäste insgesamt</td><td></td></tr>
</tbody>
</table>

b) Stimmt das? Kreuze an.

<table style="width:100%">
<thead><tr><th>Aussage</th><th style="width:20mm; text-align:center">stimmt</th><th style="width:30mm; text-align:center">stimmt nicht</th></tr></thead>
<tbody>
<tr><td>Jeder Gast gehört zu genau einer der vier Gruppen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jeder Gast hat dieselbe Chance auf den Preis.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jede der vier Gruppen hat dieselbe Chance, dass der Preis an einen ihrer Gäste geht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Preis geht eher an einen Gast, der am Turnier teilnimmt, als an einen, der nicht teilnimmt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Eigenes Spiel: $18+12=30$, Turnier: $18+36=54$, insgesamt: $18+12+36+54=120$

b) Die ersten beiden Aussagen stimmen, die letzten beiden nicht:

- Gruppen: Je mehr Gäste eine Gruppe hat, desto mehr Lose hat sie in der Trommel.
- Turnier: 54 Gäste nehmen teil, $12+54=66$ Gäste nicht.
</div>
</section>

<div class="ab-info" markdown="1">
Wie oft etwas gezählt wurde, heißt **absolute Häufigkeit**. Teilt man sie durch die Gesamtanzahl, erhält man die **relative Häufigkeit**, also den Anteil an der Gesamtheit. Umgekehrt ist die absolute Häufigkeit das Produkt aus Gesamtanzahl und relativer Häufigkeit.

Bei der Verlosung ist jeder Gast ein mögliches Ergebnis. Haben alle Ergebnisse dieselbe Chance, dann ist die Wahrscheinlichkeit eines Ereignisses $E$ genau seine relative Häufigkeit. Das ist die **Laplace-Regel**:

$$
P(E)=\frac{\text{Anzahl der Ergebnisse in }E}{\text{Anzahl aller Ergebnisse}}
$$

Wahrscheinlichkeiten und relative Häufigkeiten liegen immer zwischen 0 und 1. Man kann sie auch in Prozent angeben, zum Beispiel $0{,}35=35\,\%$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Würfelturnier des Spieleabends wurde 50-mal mit einem achtflächigen Würfel geworfen, der die Zahlen 1 bis 8 trägt.

a) Ergänze die Tabelle.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:42mm">Gewürfelte Zahl</th><th style="text-align:center">1</th><th style="text-align:center">2</th><th style="text-align:center">3</th><th style="text-align:center">4</th><th style="text-align:center">5</th><th style="text-align:center">6</th><th style="text-align:center">7</th><th style="text-align:center">8</th></tr></thead>
<tbody>
<tr><td style="height:12mm">absolute Häufigkeit</td><td style="text-align:center">7</td><td style="text-align:center">4</td><td style="text-align:center"></td><td style="text-align:center">5</td><td style="text-align:center">9</td><td style="text-align:center">6</td><td style="text-align:center"></td><td style="text-align:center"></td></tr>
<tr><td style="height:12mm">relative Häufigkeit</td><td style="text-align:center"></td><td style="text-align:center"></td><td style="text-align:center">$0{,}16$</td><td style="text-align:center"></td><td style="text-align:center"></td><td style="text-align:center"></td><td style="text-align:center">$0{,}06$</td><td style="text-align:center"></td></tr>
</tbody>
</table>

b) Berechne die relative Häufigkeit der Würfe, bei denen die Zahl größer als 5 war.

<div class="ab-raum" style="--zeilen:2"></div>

c) Addiere alle relativen Häufigkeiten der Tabelle. Erkläre das Ergebnis.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Von absolut zu relativ wird durch 50 geteilt, umgekehrt mit 50 multipliziert, zum Beispiel $50\cdot 0{,}16=8$. Die 8 wurde $50-(7+4+8+5+9+6+3)=8$-mal gewürfelt.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:42mm">Gewürfelte Zahl</th><th style="text-align:center">1</th><th style="text-align:center">2</th><th style="text-align:center">3</th><th style="text-align:center">4</th><th style="text-align:center">5</th><th style="text-align:center">6</th><th style="text-align:center">7</th><th style="text-align:center">8</th></tr></thead>
<tbody>
<tr><td>absolute Häufigkeit</td><td style="text-align:center">7</td><td style="text-align:center">4</td><td style="text-align:center">8</td><td style="text-align:center">5</td><td style="text-align:center">9</td><td style="text-align:center">6</td><td style="text-align:center">3</td><td style="text-align:center">8</td></tr>
<tr><td>relative Häufigkeit</td><td style="text-align:center">$0{,}14$</td><td style="text-align:center">$0{,}08$</td><td style="text-align:center">$0{,}16$</td><td style="text-align:center">$0{,}10$</td><td style="text-align:center">$0{,}18$</td><td style="text-align:center">$0{,}12$</td><td style="text-align:center">$0{,}06$</td><td style="text-align:center">$0{,}16$</td></tr>
</tbody>
</table>

b) Größer als 5 sind 6, 7 und 8: $\frac{6+3+8}{50}=\frac{17}{50}=0{,}34$

c) Die Summe ist 1. Die absoluten Häufigkeiten ergeben zusammen alle 50 Würfe, und $\frac{50}{50}=1$.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Gesamtanzahl** ablesen. Fehlt sie, die Anzahlen aller Gruppen addieren.
2. **Passende Gruppen** auswählen:
   - „nicht“: alle Gruppen, auf die die Eigenschaft nicht zutrifft
   - „und“: die Gruppe, auf die beide Eigenschaften zutreffen
   - „oder“: alle Gruppen, auf die mindestens eine Eigenschaft zutrifft
   - „entweder … oder“: alle Gruppen, auf die genau eine Eigenschaft zutrifft
   - „weder … noch“: die Gruppe, auf die keine der Eigenschaften zutrifft
3. Die Anzahlen dieser Gruppen **addieren** und durch die Gesamtanzahl **teilen**. Falls nötig, auf vier Nachkommastellen runden.

Sind statt der Anzahlen schon die relativen Häufigkeiten der Gruppen gegeben, genügt es, sie zu addieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Unter den 120 Gästen des Spieleabends wird ein Preis verlost, jeder Gast hat dieselbe Chance. Die Gäste verteilen sich auf vier Gruppen:

| | Gruppe | Anzahl |
| :---: | --- | :---: |
| ① | eigenes Spiel mitgebracht, nimmt am Turnier teil | 18 |
| ② | eigenes Spiel mitgebracht, nimmt nicht am Turnier teil | 12 |
| ③ | kein eigenes Spiel mitgebracht, nimmt am Turnier teil | 36 |
| ④ | kein eigenes Spiel mitgebracht, nimmt nicht am Turnier teil | 54 |

Kreuze an, welche Gruppen zum Ereignis gehören, und berechne die Wahrscheinlichkeit. Die erste Zeile ist vorgegeben.

<table style="width:100%">
<thead><tr><th>Der ausgeloste Gast …</th><th style="width:9mm; text-align:center">①</th><th style="width:9mm; text-align:center">②</th><th style="width:9mm; text-align:center">③</th><th style="width:9mm; text-align:center">④</th><th style="width:62mm">Wahrscheinlichkeit</th></tr></thead>
<tbody>
<tr><td style="height:15mm">hat ein eigenes Spiel mitgebracht.</td><td style="text-align:center">×</td><td style="text-align:center">×</td><td></td><td></td><td>$\dfrac{18+12}{120}=\dfrac{30}{120}=0{,}25$</td></tr>
<tr><td style="height:15mm">nimmt nicht am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td style="height:15mm">hat kein eigenes Spiel mitgebracht und nimmt am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td style="height:15mm">hat ein eigenes Spiel mitgebracht oder nimmt nicht am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td style="height:15mm">hat entweder ein eigenes Spiel mitgebracht oder nimmt am Turnier teil, aber nicht beides.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td style="height:15mm">hat weder ein eigenes Spiel mitgebracht noch nimmt er am Turnier teil.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
<table style="width:100%">
<thead><tr><th>Der ausgeloste Gast …</th><th style="width:9mm; text-align:center">①</th><th style="width:9mm; text-align:center">②</th><th style="width:9mm; text-align:center">③</th><th style="width:9mm; text-align:center">④</th><th style="width:62mm">Wahrscheinlichkeit</th></tr></thead>
<tbody>
<tr><td>nimmt nicht am Turnier teil.</td><td></td><td style="text-align:center">×</td><td></td><td style="text-align:center">×</td><td>$\dfrac{12+54}{120}=\dfrac{66}{120}=0{,}55$</td></tr>
<tr><td>hat kein eigenes Spiel mitgebracht und nimmt am Turnier teil.</td><td></td><td></td><td style="text-align:center">×</td><td></td><td>$\dfrac{36}{120}=0{,}3$</td></tr>
<tr><td>hat ein eigenes Spiel mitgebracht oder nimmt nicht am Turnier teil.</td><td style="text-align:center">×</td><td style="text-align:center">×</td><td></td><td style="text-align:center">×</td><td>$\dfrac{18+12+54}{120}=\dfrac{84}{120}=0{,}7$</td></tr>
<tr><td>hat entweder ein eigenes Spiel mitgebracht oder nimmt am Turnier teil, aber nicht beides.</td><td></td><td style="text-align:center">×</td><td style="text-align:center">×</td><td></td><td>$\dfrac{12+36}{120}=\dfrac{48}{120}=0{,}4$</td></tr>
<tr><td>hat weder ein eigenes Spiel mitgebracht noch nimmt er am Turnier teil.</td><td></td><td></td><td></td><td style="text-align:center">×</td><td>$\dfrac{54}{120}=0{,}45$</td></tr>
</tbody>
</table>

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="2,2,2,2,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Alle Gruppen außer „Metall und drehbarer Griff“: $\dfrac{14+32+47}{160}=\dfrac{93}{160}\approx 0{,}5813$

b) Genau eine Eigenschaft trifft zu bei „Metall und drehbarer Griff“ und bei „Kunststoff und kein drehbarer Griff“: $\dfrac{67+47}{160}=\dfrac{114}{160}= 0{,}7125$

c) Eine Gruppe: $\dfrac{67}{160}\approx 0{,}4188$

d) Kunststoff und kein drehbarer Griff: $\dfrac{47}{160}\approx 0{,}2938$

e) Die Gruppen mit drehbarem Griff: $\dfrac{67+32}{160}=\dfrac{99}{160}\approx 0{,}6188$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Freibad hatte am Samstag 800 Gäste. Erfasst wurde, ob sie mit dem Fahrrad kamen und welche Karte sie hatten:

| Gruppe | Anteil der Gäste |
| --- | :---: |
| mit dem Fahrrad, Saisonkarte | 26 % |
| mit dem Fahrrad, Tageskarte | 14 % |
| ohne Fahrrad, Saisonkarte | 19 % |
| ohne Fahrrad, Tageskarte | 41 % |

a) Berechne, wie viele Gäste mit dem Fahrrad kamen und eine Saisonkarte hatten.

<div class="ab-raum" style="--zeilen:2"></div>

b) Ein Gast vom Samstag wird zufällig ausgewählt. Bestimme die Wahrscheinlichkeit, dass er mit dem Fahrrad kam oder eine Saisonkarte hatte.

<div class="ab-raum" style="--zeilen:2"></div>

c) Am Sonntag kamen 350 von 1 000 Gästen mit dem Fahrrad. An welchem der beiden Tage kamen mehr Gäste mit dem Fahrrad? An welchem Tag war die Wahrscheinlichkeit größer, dass ein zufällig ausgewählter Gast mit dem Fahrrad kam? Begründe durch Rechnung.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $800\cdot 0{,}26=208$ Gäste

b) Drei Gruppen gehören dazu, ihre Anteile werden addiert: $0{,}26+0{,}14+0{,}19=0{,}59$

c) Am Samstag betrug der Anteil $0{,}26+0{,}14=0{,}4$, das sind $800\cdot 0{,}4=320$ Gäste. Am Sonntag kamen mit 350 mehr Gäste mit dem Fahrrad. Ihr Anteil war aber nur $\frac{350}{1\,000}=0{,}35$. Die Wahrscheinlichkeit war also am Samstag größer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 6" data-zusatz="Woran hätte man an den Anzahlen in (2) und (3) erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

In einem Beutel liegen 12 rote und 8 blaue Spielchips. Ein Chip wird zufällig gezogen. Die Wahrscheinlichkeit, einen roten Chip zu ziehen, soll auf $0{,}75$ steigen.

a) Bestimme, wie viele rote Chips man dafür dazulegen muss.

<div class="ab-raum" style="--zeilen:5"></div>

b) Kann die Wahrscheinlichkeit 1 werden, wenn man nur rote Chips dazulegt? Begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Mit $x$ zusätzlichen roten Chips sind es $12+x$ rote von insgesamt $20+x$ Chips:

$$
\begin{aligned}
\frac{12+x}{20+x}&=0{,}75\\
12+x&=15+0{,}75x\\
0{,}25x&=3\\
x&=12
\end{aligned}
$$

Man legt 12 rote Chips dazu. Probe: $\frac{24}{32}=0{,}75$. Kürzer: Die 8 blauen Chips müssen ein Viertel aller Chips sein, also liegen am Ende 32 Chips im Beutel.

b) Nein. Die 8 blauen Chips bleiben im Beutel, es gibt also immer mehr Chips insgesamt als rote Chips. Der Bruch ist deshalb immer kleiner als 1.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,6,7,8,9" data-titel="Abschlusscheck"></div>
</section>
