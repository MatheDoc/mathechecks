---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Bedingungen der Binomialverteilung überprüfen"
check_id: stochastik__binomialverteilung__01
gebiet: stochastik
lernbereich: binomialverteilung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/binomialverteilung/arbeitsblatt/01-pruefung-binomial.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Basketballspielerin wirft im Training 10 Freiwürfe. Jeden Freiwurf verwandelt sie mit einer Wahrscheinlichkeit von 70 %, egal wie die anderen Würfe ausgehen. Ihr Trainer notiert nach jedem Wurf, ob der Ball in den Korb geht oder nicht. Am Ende zählt er zusammen: Die Zufallsgröße $X$ gibt an, wie viele der 10 Freiwürfe sie verwandelt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$X$ kann 11 verschiedene Werte annehmen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Spielerin verwandelt sicher genau 7 der 10 Freiwürfe.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die ersten beiden Freiwürfe verwandelt sie beide mit einer Wahrscheinlichkeit von 49 %.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach drei Fehlwürfen hintereinander ist die Wahrscheinlichkeit, den nächsten Freiwurf zu verwandeln, größer als 70 %.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Zur Erinnerung an das Ziehen aus einer Urne: In einer Urne liegen 10 Kugeln, davon 4 rote. Die erste gezogene Kugel ist rot. Mit welcher Wahrscheinlichkeit ist auch die zweite Kugel rot?

<table>
<tbody>
<tr><td style="height:10mm">Die erste Kugel wird zurückgelegt: <span class="ab-luecke"></span></td></tr>
<tr><td style="height:10mm">Die erste Kugel wird nicht zurückgelegt: <span class="ab-luecke"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: $X$ kann die Werte 0, 1, 2, …, 10 annehmen, das sind 11 Werte.
2. Falsch: Es kann jede Anzahl von 0 bis 10 vorkommen. 7 von 10 ist nur zu erwarten, nicht sicher.
3. Richtig: $0{,}7\cdot 0{,}7=0{,}49$ (Pfadmultiplikationsregel)
4. Falsch: Die Wahrscheinlichkeit beträgt bei jedem Wurf 70 %, egal wie die anderen Würfe ausgehen.

b) Mit Zurücklegen liegen wieder 4 rote unter 10 Kugeln: $\frac{4}{10}=40\,\%$. Ohne Zurücklegen sind noch 3 rote unter 9 Kugeln: $\frac{3}{9}\approx 33{,}3\,\%$.
</div>
</section>

<div class="ab-info" markdown="1">
Ein Zufallsexperiment mit nur zwei möglichen Ergebnissen, **Treffer** oder **Niete**, heißt **Bernoulli-Experiment**. Die Wahrscheinlichkeit für einen Treffer bezeichnen wir mit $p$, die für eine Niete ist dann $1-p$. Wird ein Bernoulli-Experiment $n$-mal unabhängig voneinander mit gleichbleibender Trefferwahrscheinlichkeit durchgeführt, entsteht eine **Bernoulli-Kette** der Länge $n$. Die 10 Freiwürfe bilden eine solche Kette:

|  | 1. Wurf | 2. Wurf | 3. Wurf | … | 10. Wurf |
| --- | :---: | :---: | :---: | :---: | :---: |
| Treffer | $p=0{,}7$ | $p=0{,}7$ | $p=0{,}7$ | … | $p=0{,}7$ |
| Niete | $1-p=0{,}3$ | $1-p=0{,}3$ | $1-p=0{,}3$ | … | $1-p=0{,}3$ |

Eine Zufallsgröße, die bei einer Bernoulli-Kette die Anzahl der Treffer angibt, heißt **binomialverteilt**.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

Kläre zuerst, was ein Versuch und was ein Treffer ist. Die Zufallsgröße $X$ muss die **Anzahl der Treffer** angeben. Prüfe dann drei Bedingungen:

1. **Feste Anzahl:** Steht schon vor dem ersten Versuch fest, wie viele Versuche es gibt?
2. **Zwei Ausgänge:** Geht es bei jedem Versuch nur darum, ob ein Treffer eintritt oder nicht?
3. **Gleiches $p$:** Ist die Trefferwahrscheinlichkeit in jedem Versuch dieselbe, unabhängig davon, wie die anderen Versuche ausgehen?

Dreimal ja: $X$ ist binomialverteilt. Schon ein Nein genügt für „nicht binomialverteilt“.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Verbinde jede Situation mit dem passenden Ergebnis. Ein Ergebnis kann mehrfach passen.

<table class="ab-zuordnung">
<tr><td style="text-align:left">(1) Ein Glücksrad mit fünf gleich großen Feldern in fünf Farben wird 20-mal gedreht. $X$ zählt, wie oft Blau kommt.</td><td style="width:8mm; text-align:right">●</td><td style="width:22mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;keine feste Anzahl von Versuchen</td></tr>
<tr><td style="text-align:left">(2) In einer Schublade liegen 6 schwarze und 4 weiße Socken. Im Dunkeln werden 3 Socken herausgenommen. $X$ zählt die schwarzen.</td><td style="width:8mm; text-align:right">●</td><td style="width:22mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;mehr als zwei Ausgänge</td></tr>
<tr><td style="text-align:left">(3) Ein Kind kauft Überraschungseier, bis es seine Lieblingsfigur bekommt. $X$ zählt die gekauften Eier.</td><td style="width:8mm; text-align:right">●</td><td style="width:22mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;$p$ ändert sich</td></tr>
<tr><td style="text-align:left">(4) 25 Gäste bewerten ein Restaurant mit 1 bis 5 Sternen. $X$ ist die Summe aller Sterne.</td><td style="width:8mm; text-align:right">●</td><td style="width:22mm"></td><td style="white-space:nowrap">●&nbsp;&nbsp;binomialverteilt</td></tr>
<tr><td style="text-align:left">(5) Eine Bogenschützin schießt 12 Pfeile. Nach jedem Treffer vergrößert sie den Abstand zur Scheibe. $X$ zählt die Treffer.</td><td style="width:8mm; text-align:right">●</td><td style="width:22mm"></td><td style="white-space:nowrap"></td></tr>
</table>

b) Wähle eine der Situationen aus, in denen $X$ nicht binomialverteilt ist. Ändere sie so ab, dass $X$ binomialverteilt ist.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

- (1) binomialverteilt: 20 Drehungen, jeweils Blau oder nicht Blau, immer mit $p=\frac{1}{5}=0{,}2$.
- (2) $p$ ändert sich: Die Socken werden ohne Zurücklegen herausgenommen.
- (3) keine feste Anzahl von Versuchen: Vorher ist nicht bekannt, wie viele Eier das Kind kauft.
- (4) mehr als zwei Ausgänge: Für die Summe zählt jede der fünf möglichen Bewertungen.
- (5) $p$ ändert sich: Aus größerem Abstand trifft sie seltener.

b) Zum Beispiel:

- (2) Jede Socke wird vor dem nächsten Griff zurückgelegt und die Schublade gemischt.
- (3) Das Kind kauft genau 10 Eier, $X$ zählt die Eier mit der Lieblingsfigur, und jedes Ei enthält sie unabhängig von den anderen mit derselben Wahrscheinlichkeit.
- (4) $X$ zählt die Gäste, die 5 Sterne vergeben, und jeder Gast tut das unabhängig von den anderen mit derselben Wahrscheinlichkeit.
- (5) Sie schießt alle 12 Pfeile aus demselben Abstand, jeweils unabhängig von den anderen Schüssen mit derselben Trefferwahrscheinlichkeit.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Basketballspielerin verwandelt einen Freiwurf mit einer Wahrscheinlichkeit von 70 % und einen Dreier mit einer Wahrscheinlichkeit von 30 %, jeweils unabhängig von den anderen Würfen. Prüfe jeweils, ob $X$ binomialverteilt ist, und begründe.

a) Sie wirft 25 Freiwürfe. $X$ zählt die **Fehlwürfe**. Vervollständige:

<table>
<tbody>
<tr><td style="height:10mm">Treffer: <span class="ab-luecke" style="min-width:45mm"></span></td><td>Niete: <span class="ab-luecke" style="min-width:45mm"></span></td></tr>
<tr><td style="height:10mm">Anzahl der Versuche: <span class="ab-luecke" style="min-width:20mm"></span></td><td>fest? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span></td></tr>
<tr><td style="height:10mm">Trefferwahrscheinlichkeit: <span class="ab-luecke" style="min-width:20mm"></span></td><td>immer gleich? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span></td></tr>
<tr><td colspan="2" style="height:10mm">Ergebnis: $X$ ist <span class="ab-luecke" style="min-width:70mm"></span></td></tr>
</tbody>
</table>

b) Sie wirft Freiwürfe, bis sie zum ersten Mal verfehlt. $X$ zählt ihre Würfe.

<div class="ab-raum" style="--zeilen:2"></div>

c) Sie wirft erst 15 Freiwürfe und danach 10 Dreier. $X$ zählt, wie viele der 25 Würfe sie verwandelt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Treffer: Fehlwurf (der Ball geht nicht in den Korb); Niete: verwandelter Freiwurf. Die Anzahl $n=25$ ist fest, die Trefferwahrscheinlichkeit $p=1-0{,}7=0{,}3$ immer gleich. Damit sind alle Bedingungen erfüllt, $X$ ist binomialverteilt. „Treffer“ heißt immer das, was $X$ zählt, auch wenn es hier ein verfehlter Wurf ist.

b) $X$ ist nicht binomialverteilt: Vor dem ersten Wurf steht nicht fest, wie oft sie wirft. Es gibt keine feste Anzahl von Versuchen.

c) $X$ ist nicht binomialverteilt: Die Anzahl 25 ist fest, und jeder Wurf wird verwandelt oder nicht. Die Trefferwahrscheinlichkeit ist aber nicht in allen Versuchen gleich, bei den Freiwürfen beträgt sie $0{,}7$, bei den Dreiern $0{,}3$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
- a) ja: Es wird genau 30-mal gespielt, $n=30$.
- b) ja: Treffer ist Rot, Niete ist nicht Rot. Dass es 37 verschiedene Zahlen gibt, spielt keine Rolle.
- c) ja: In jedem Spiel sind 18 von 37 Feldern rot, also immer $p=\frac{18}{37}\approx 0{,}4865$.
- d) ja: Alle drei Bedingungen sind erfüllt.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="10" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
- a) ja: Es werden genau 60 Bauteile geprüft, $n=60$.
- b) ja: Ein Bauteil wird als fehlerhaft eingestuft (Treffer) oder nicht (Niete).
- c) nein: Werden Fehler im Verlauf der Schicht häufiger übersehen, wird ein Bauteil seltener als fehlerhaft eingestuft. Die Trefferwahrscheinlichkeit sinkt.
- d) nein: Die dritte Bedingung ist verletzt.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Ein Hersteller produziert Powerbanks in sehr großer Stückzahl. Jede Powerbank ist unabhängig von den anderen mit einer Wahrscheinlichkeit von 4 % defekt.

a) Aus der laufenden Produktion werden 50 Powerbanks zufällig entnommen. Die Zufallsgröße $X$ gibt die Anzahl der defekten Powerbanks an. Prüfe, ob $X$ binomialverteilt ist, und begründe.

<div class="ab-raum" style="--zeilen:4"></div>

b) In einem Karton liegen 8 Powerbanks, von denen genau 2 defekt sind. Nacheinander werden 3 Powerbanks ohne Zurücklegen entnommen. Die Zufallsgröße $Y$ gibt an, wie viele davon defekt sind. Zeige durch eine Rechnung, dass $Y$ nicht binomialverteilt ist.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Es werden genau 50 Powerbanks entnommen, die Anzahl der Versuche $n=50$ ist also fest. Jede Powerbank ist entweder defekt (Treffer) oder nicht defekt (Niete). Die Wahrscheinlichkeit für einen Defekt beträgt bei jeder Powerbank $p=0{,}04$, unabhängig von den anderen. $X$ gibt die Anzahl der Treffer an und ist deshalb binomialverteilt.

b) Die erste Powerbank ist mit der Wahrscheinlichkeit $\frac{2}{8}=25\,\%$ defekt. War sie defekt, ist unter den 7 übrigen noch eine defekt, und die Wahrscheinlichkeit beträgt nur noch $\frac{1}{7}\approx 14{,}3\,\%$. War sie nicht defekt, beträgt sie $\frac{2}{7}\approx 28{,}6\,\%$. Die Trefferwahrscheinlichkeit hängt also davon ab, was vorher gezogen wurde, und $Y$ ist nicht binomialverteilt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 7" data-zusatz="Gib eine andere Zufallsgröße zu den 20 Personen an, die tatsächlich nicht binomialverteilt ist."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Für einen Flug liegen 180 Buchungen vor, jede für eine Person. Erfahrungsgemäß wird eine Buchung mit einer Wahrscheinlichkeit von 95 % angetreten. Die Fluggesellschaft nimmt an, dass die Anzahl $X$ der angetretenen Buchungen binomialverteilt ist.

a) Erläutere, unter welcher Voraussetzung diese Annahme berechtigt ist.

<div class="ab-raum" style="--zeilen:3"></div>

b) In den Schulferien reisen viele Familien gemeinsam. Beurteile, ob die Annahme dann noch passt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Die Anzahl $n=180$ ist fest, und jede Buchung wird angetreten oder nicht. Vorausgesetzt werden muss, dass jede Buchung mit derselben Wahrscheinlichkeit $p=0{,}95$ angetreten wird, unabhängig davon, ob die anderen Personen ihren Flug antreten.

b) Die Annahme passt dann nicht mehr gut: Wird ein Kind krank, bleibt oft die ganze Familie zu Hause. Fehlt eine Person, ist es also wahrscheinlicher, dass auch die übrigen Familienmitglieder fehlen. Die Buchungen sind nicht unabhängig voneinander, und die Binomialverteilung ist höchstens eine grobe Näherung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,3,2,6,9" data-titel="Abschlusscheck"></div>
</section>
