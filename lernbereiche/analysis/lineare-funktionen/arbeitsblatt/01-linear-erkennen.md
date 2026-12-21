---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Lineare Zusammenhänge erkennen"
check_id: analysis__lineare-funktionen__01
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/01-linear-erkennen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € für jede Stunde. Die Kosten hängen also von der Leihdauer ab: Jeder Dauer $t$ in Stunden werden die Kosten $K(t)$ in Euro zugeordnet. Eine solche Zuordnung, bei der zu jedem Wert von $t$ genau ein Wert $K(t)$ gehört, ist eine **Funktion**. Ihre Wertetabelle zeigt die Kosten für die ersten Stunden:

| Dauer $t$ in Stunden | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Kosten $K(t)$ in € | $4$ | $7$ | $10$ | $13$ | $16$ |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Eine Ausleihe von 5 Stunden kostet 19 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von 3 auf 4 Stunden steigen die Kosten um genauso viel wie von 0 auf 1 Stunde.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Von 1 auf 3 Stunden steigen die Kosten um 3 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>4 Stunden kosten doppelt so viel wie 2 Stunden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K(0)=4$ ist die Grundgebühr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Zu 16 € für 4 Stunden kommen 3 € dazu, $16+3=19$.
2. Richtig: Beide Male kommen 3 € dazu ($16-13=3$ und $7-4=3$). Jede Stunde kostet gleich viel, egal ob es die erste oder die vierte ist.
3. Falsch: $13-7=6$. Zwei Stunden kosten zusammen 6 € mehr.
4. Falsch: 2 Stunden kosten 10 €, 4 Stunden 16 €. Die Grundgebühr fällt nur einmal an, deshalb verdoppeln sich die Kosten nicht mit der Dauer.
5. Richtig: Bei $t=0$ ist noch keine Stunde zu bezahlen, es bleibt die Grundgebühr von 4 €.
</div>
</section>

<div class="ab-info" markdown="1">
Ein Zusammenhang heißt **linear**, wenn gleiche Schritte in $x$ immer dieselbe Änderung von $y$ bewirken. Beim Radwerk ist das so: Jede weitere Stunde kostet 3 € mehr. Zum Vergleich ein Angebot, bei dem sich der Preis mit jeder Stunde verdoppelt: 1 €, 2 €, 4 €, 8 €, 16 €. Auch hier steckt eine Regel dahinter, aber die Änderung wird von Schritt zu Schritt größer. Der Graph eines linearen Zusammenhangs ist eine Gerade, der des Verdoppelns eine Kurve, die immer steiler wird.

{% include graph.html
   funktionen='[{"name":"Radwerk", "term":"3*x+4", "beschriftung_x":4.4, "beschriftung_seite":"rechts_unten"},{"name":"Verdoppeln", "term":"2^x", "beschriftung_x":4.9, "beschriftung_seite":"links"}]'
   xachse="t in Stunden" yachse="Kosten in €"
   xmin=0 xmax=5 ymin=0 ymax=32 xdtick=1 ydtick=4
%}

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Wertetabelle mit gleichen Schritten in $x$:** Die Änderungen der Funktionswerte vergleichen. Sind alle gleich, ist der Zusammenhang linear.
- **Wertetabelle mit verschieden großen Schritten in $x$:** Jede Änderung von $y$ durch den zugehörigen Schritt in $x$ teilen. Nur wenn stets derselbe Wert herauskommt, ist der Zusammenhang linear.
- **Sachsituation linear:** Je Einheit kommt ein fester Betrag dazu oder geht ab, z. B. 5 Liter je Minute. Ein Startwert wie eine Grundgebühr ändert daran nichts.
- **Sachsituation nicht linear:** Die Änderung hängt vom aktuellen Wert ab (Prozente vom jeweiligen Wert, Verdoppeln, Halbieren), es wird quadriert, oder ein fester Wert wird geteilt (Anteil je Person bei wachsender Personenzahl).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ordne jeder Sachsituation die passende Art der Änderung zu. Eine Art kann mehrfach passen.

<table class="ab-zuordnung">
<tr><td>(1) Ein Taxi kostet 4 € Grundpreis und 2 € je Kilometer: Fahrpreis in Abhängigkeit von der Strecke&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;linear: fester Betrag je Einheit</td></tr>
<tr><td>(2) Eine Stadt wächst jedes Jahr um 2 % ihrer Einwohnerzahl: Einwohnerzahl in Abhängigkeit von der Zeit&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;nicht linear: Änderung hängt vom aktuellen Wert ab</td></tr>
<tr><td>(3) Bremsweg $s=\left(\frac{v}{10}\right)^2$ in Metern in Abhängigkeit von der Geschwindigkeit $v$ in km/h&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;nicht linear: es wird quadriert</td></tr>
<tr><td>(4) Für eine Strecke von 300 km: Fahrzeit in Abhängigkeit von der Durchschnittsgeschwindigkeit&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;nicht linear: ein fester Wert wird geteilt</td></tr>
<tr><td>(5) Ein Gartenteich verliert durch Verdunstung jeden Tag 30 Liter Wasser: Wassermenge in Abhängigkeit von der Zeit&nbsp;&nbsp;●</td><td></td><td></td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- (1) linear: Je Kilometer kommen 2 € dazu; der Grundpreis ist nur der Startwert.
- (2) nicht linear, Änderung hängt vom aktuellen Wert ab: 2 % einer größeren Stadt sind mehr Menschen, der Zuwachs wird jedes Jahr größer.
- (3) nicht linear, es wird quadriert: Bei doppelter Geschwindigkeit wird der Bremsweg viermal so lang.
- (4) nicht linear, ein fester Wert wird geteilt: Bei 50 km/h dauert die Fahrt 6 h, bei 100 km/h 3 h, bei 150 km/h 2 h. Gleiche Schritte in der Geschwindigkeit verkürzen die Fahrzeit immer weniger.
- (5) linear: Jeden Tag gehen 30 Liter ab. Auch eine gleichmäßige Abnahme ist linear.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

a) Bei der Wertetabelle von $h$ sind die Schritte in $x$ verschieden groß. Vervollständige die Rechnung, berechne den letzten Quotienten selbst und kreuze an.

| $x$ | $0$ | $1$ | $3$ | $4$ | $7$ |
|---|---|---|---|---|---|
| $h(x)$ | $1$ | $3$ | $7$ | $9$ | $15$ |

$$\frac{3-1}{1-0}=2 \qquad \frac{7-3}{3-1}=\luecke[20mm] \qquad \frac{9-7}{4-3}=\luecke[20mm]$$

<div class="ab-raum" style="--zeilen:1"></div>

Die Wertetabelle gehört <span class="ab-kreuz"></span> zu einer linearen Funktion <span class="ab-kreuz"></span> nicht zu einer linearen Funktion.

b) Entscheide, ob die Wertetabelle von $k$ zu einer linearen Funktion gehört.

| $x$ | $1$ | $2$ | $4$ | $5$ | $10$ |
|---|---|---|---|---|---|
| $k(x)$ | $10$ | $13$ | $19$ | $22$ | $34$ |

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $\frac{7-3}{3-1}=\frac{4}{2}=2$, $\frac{9-7}{4-3}=2$ und selbst berechnet $\frac{15-9}{7-4}=\frac{6}{3}=2$. Es kommt stets $2$ heraus: Die Tabelle gehört zu einer linearen Funktion.

b) $\frac{13-10}{2-1}=3$, $\frac{19-13}{4-2}=\frac{6}{2}=3$, $\frac{22-19}{5-4}=3$, $\frac{34-22}{10-5}=\frac{12}{5}=2{,}4$. Der letzte Wert weicht ab: Die Tabelle gehört nicht zu einer linearen Funktion. Linear wäre $k(10)=22+5\cdot 3=37$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-raum="0,0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
a) linear: Die Schritte in $x$ sind gleich (je $5$), die Funktionswerte nehmen jedes Mal um $10$ ab.

b) nicht linear: Bei gleichen Schritten wachsen die Funktionswerte um $2$, $6$, $10$, $14$.

c) nicht linear: Die Temperatur sinkt in gleichen Zeitabschnitten nicht um denselben Betrag, sondern erst schnell, dann immer langsamer.

d) linear: Jede Stunde gehen 2 cm ab.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="0" data-raum="2,0,0,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) linear: Die Schritte in $x$ sind verschieden groß, aber $\frac{11-6}{2-1}=5$, $\frac{21-11}{4-2}=\frac{10}{2}=5$, $\frac{26-21}{5-4}=5$, $\frac{41-26}{8-5}=\frac{15}{3}=5$: stets derselbe Wert.

b) nicht linear: Bei gleichen Schritten ändern sich die Funktionswerte um $-2$, $-2$, $-2$, aber zuletzt nur um $-1$.

c) linear: Jede Stunde sinkt die Temperatur um 1,5 °C. Der Startwert 20 °C ändert daran nichts.

d) nicht linear: Ein fester Betrag wird geteilt. Bei 2 Personen erhält jede 300 €, bei 3 Personen 200 €, bei 4 Personen 150 €.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 6" data-zusatz="Wie viel Wasser müsste nach 4 Stunden im Fass sein, wenn jede Stunde so viel zuläuft wie in der ersten Stunde?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

a) Die Wertetabelle gehört zu einer linearen Funktion $f$. Ergänze die fehlenden Werte.

| $x$ | $2$ | $4$ | $5$ | $8$ | |
|---|---|---|---|---|---|
| $f(x)$ | $9$ | $6$ | | | $-3$ |
{: .ab-ausfuelltabelle}

<div class="ab-raum" style="--zeilen:3"></div>

b) Ein Monatsgehalt beträgt anfangs 2 000 €. In Tarif A steigt es jedes Jahr um 3 % des Anfangsgehalts, in Tarif B jedes Jahr um 3 % des jeweiligen Gehalts. Berechne für beide Tarife das Gehalt nach 1, 2 und 3 Jahren und entscheide, ob das Gehalt linear von der Zeit abhängt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Von $x=2$ auf $x=4$ nimmt $f(x)$ um $3$ ab, je Einheit also um $\frac{-3}{2}=-1{,}5$. Damit ist $f(5)=6-1{,}5=4{,}5$ und $f(8)=4{,}5-3\cdot 1{,}5=0$. Bis $-3$ fehlt von $f(8)=0$ aus noch eine Abnahme um $3$, also $2$ Schritte: $x=10$.

b) Tarif A: Jedes Jahr kommen $0{,}03\cdot 2\,000=60$ € dazu: 2 060 €, 2 120 €, 2 180 €. Der Zuwachs ist immer gleich, das Gehalt hängt linear von der Zeit ab.

Tarif B: $2\,000\cdot 1{,}03=2\,060$ €, $2\,060\cdot 1{,}03=2\,121{,}80$ €, $2\,121{,}80\cdot 1{,}03\approx 2\,185{,}45$ €. Die Zuwächse $60$ €, $61{,}80$ € und $63{,}65$ € werden größer, das Gehalt hängt nicht linear von der Zeit ab.

Eine Prozentangabe allein entscheidet also nicht: Linear ist der Zusammenhang, wenn die Prozente immer vom selben Wert genommen werden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,7,8,9" data-titel="Abschlusscheck"></div>
</section>
