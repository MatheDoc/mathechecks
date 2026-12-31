---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Entscheidungsregel anwenden und Fehlerwahrscheinlichkeiten bestimmen"
check_id: stochastik__hypothesentests__01
gebiet: stochastik
lernbereich: hypothesentests
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/hypothesentests/arbeitsblatt/01-hypothesenergebnis.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Laut langjähriger Erfahrung kommen 10 % der Schüler verspätet zum Unterricht. Eine Lehrerin vermutet, dass dieser Anteil gestiegen ist. Ob ihre Vermutung zutrifft, kann sie nicht an allen Schülern prüfen, sondern nur an einer Stichprobe von 50 Schülern. Ein solches Verfahren heißt **Hypothesentest**.

Der Test entscheidet zwischen zwei Aussagen: der **Nullhypothese** $H_0$ (der Anteil beträgt weiterhin 10 %) und der **Gegenhypothese** $H_1$ (der Anteil ist gestiegen). Die **Testgröße** $X$ ist die Anzahl der verspäteten Schüler unter den 50. Beträgt der Anteil weiterhin 10 %, ist $X$ binomialverteilt mit $n=50$ und $p=0{,}1$.

Schon vor der Beobachtung einigen sich Lehrerin und Schüler auf eine **Entscheidungsregel**: Kommen mehr als 7 der 50 Schüler zu spät, geht die Lehrerin von einem gestiegenen Anteil aus, sonst weiterhin von 10 %.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Beträgt der Anteil weiterhin 10 %, kommen unter 50 Schülern im Mittel 5 zu spät.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kommen 6 der 50 Schüler zu spät, ist bewiesen, dass der Anteil gestiegen ist.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Auch wenn der Anteil weiterhin 10 % beträgt, können zufällig 9 der 50 Schüler zu spät kommen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kommen genau 8 der 50 Schüler zu spät, geht die Lehrerin weiterhin von 10 % aus.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kommen 4 der 50 Schüler zu spät, ist bewiesen, dass der Anteil nicht gestiegen ist.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Erwartungswert ist $n\cdot p=50\cdot 0{,}1=5$.
2. Falsch: 6 liegt nur knapp über dem Mittel von 5 und kann bei 10 % leicht zufällig auftreten. Nach der Regel bleibt die Lehrerin bei 10 %.
3. Richtig: Ergebnisse schwanken zufällig um den Mittelwert; auch 9 ist möglich, nur seltener.
4. Falsch: „mehr als 7“ umfasst die 8. Die Lehrerin geht von einem gestiegenen Anteil aus.
5. Falsch: Ein Ergebnis von 4 passt zu 10 %, schließt aber einen etwas höheren Anteil nicht aus. Eine Stichprobe beweist keine der beiden Hypothesen.
</div>
</section>

<div class="ab-info" markdown="1">
Die Entscheidungsregel teilt die möglichen Werte der Testgröße $X$ in zwei Bereiche: Im **Annahmebereich** $A$ wird $H_0$ beibehalten, im **Ablehnungsbereich** $\overline{A}$ wird $H_0$ verworfen. Bewiesen ist $H_0$ auch im Annahmebereich nicht, das Ergebnis reicht nur nicht aus, um sie zu verwerfen.

Weil die Entscheidung auf einer Stichprobe beruht, kann sie falsch sein. Dabei gibt es zwei Arten von Fehlern:

| | $H_0$ ist wahr. | $H_1$ ist wahr. |
|---|---|---|
| $H_0$ wird beibehalten. | richtige Entscheidung | **Fehler 2. Art** |
| $H_0$ wird verworfen. | **Fehler 1. Art** | richtige Entscheidung |

Bei der Lehrerin ist ein Fehler 1. Art, dass sie von einem gestiegenen Anteil ausgeht, obwohl er weiterhin 10 % beträgt. Ein Fehler 2. Art ist, dass sie bei 10 % bleibt, obwohl der Anteil tatsächlich gestiegen ist. Die Hypothesen schreibt man als Ungleichungen, bei der Lehrerin $H_0: p\leq 0{,}1$ und $H_1: p>0{,}1$; gerechnet wird mit dem Grenzwert $p_0=0{,}1$ der Nullhypothese. Die Gegenhypothese legt dagegen meist nur eine Richtung fest; die Wahrscheinlichkeit für den Fehler 2. Art lässt sich deshalb nur berechnen, wenn ein tatsächlicher Anteil $p_1$ angegeben ist.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Bereiche** aus der Regel ablesen: „höchstens $k$“ ergibt $\overline{A}=\\{0,\ldots,k\\}$ und $A=\\{k+1,\ldots,n\\}$ (linksseitiger Test: $\overline{A}$ liegt am linken Rand, $H_1: p<p_0$); „mindestens $k$“ ergibt $A=\\{0,\ldots,k-1\\}$ und $\overline{A}=\\{k,\ldots,n\\}$ (rechtsseitiger Test: $\overline{A}$ liegt am rechten Rand, $H_1: p>p_0$). „Mehr als“ und „weniger als“ schließen die genannte Zahl aus.
2. **Entscheiden:** Liegt das Stichprobenergebnis in $\overline{A}$, wird $H_0$ verworfen, sonst beibehalten; Entscheidung im Sachzusammenhang formulieren.
3. **Fehler 1. Art:** Wahrscheinlichkeit des Ablehnungsbereichs, berechnet mit $p_0$.
4. **Fehler 2. Art:** Wahrscheinlichkeit des Annahmebereichs, berechnet mit $p_1$.

Der Rechner liefert $P(a\leq X\leq b)=\operatorname{Bcd}(a;b;n;p)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Gib zu jeder Entscheidungsregel die Testrichtung (links- oder rechtsseitig), den Annahme- und den Ablehnungsbereich an und entscheide über $H_0$.

a) Werden unter 80 Kunden höchstens 12 Beschwerden gezählt, geht man von einem gesunkenen Anteil aus. Gezählt werden 12 Beschwerden.<br>
b) Werden unter 60 Bauteilen mehr als 20 defekte gefunden, geht man von einem gestiegenen Anteil aus. Gefunden werden 20 defekte.<br>
c) Werden unter 150 Befragten weniger als 45 Raucher gezählt, geht man von einem gesunkenen Anteil aus. Gezählt werden 46 Raucher.<br>
d) Werden unter 90 Besuchern mindestens 34 Erstbesucher gezählt, geht man von einem gestiegenen Anteil aus. Gezählt werden 34 Erstbesucher.

| | Test | $A$ | $\overline{A}$ | Entscheidung |
|---|---|---|---|---|
| a) | | | | |
| b) | | | | |
| c) | | | | |
| d) | | | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| | Test | $A$ | $\overline{A}$ | Entscheidung |
|---|---|---|---|---|
| a) | linksseitig | $\\{13,\ldots,80\\}$ | $\\{0,\ldots,12\\}$ | verwerfen |
| b) | rechtsseitig | $\\{0,\ldots,20\\}$ | $\\{21,\ldots,60\\}$ | beibehalten |
| c) | linksseitig | $\\{45,\ldots,150\\}$ | $\\{0,\ldots,44\\}$ | beibehalten |
| d) | rechtsseitig | $\\{0,\ldots,33\\}$ | $\\{34,\ldots,90\\}$ | verwerfen |

Die Grenze gehört bei „höchstens“ und „mindestens“ zum Ablehnungsbereich, bei „mehr als“ und „weniger als“ zum Annahmebereich. Liegt das Ergebnis genau auf der Grenze, entscheidet allein diese Zuordnung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Lehrerin prüft, ob der Anteil verspäteter Schüler über die bisherigen 10 % gestiegen ist. $X$ ist die Anzahl der verspäteten unter 50 Schülern. Kommen mehr als 7 zu spät, geht sie von einem gestiegenen Anteil aus, also $A=\\{0,\ldots,7\\}$ und $\overline{A}=\\{8,\ldots,50\\}$. Die Histogramme zeigen die Verteilung von $X$, wenn der Anteil 10 % beträgt (oben) und wenn er tatsächlich auf 20 % gestiegen ist (unten). Mehr als 18 Verspätete sind nicht dargestellt, ihre Wahrscheinlichkeiten sind sehr klein.

**Anteil 10 %** ($H_0$ ist wahr)

<div class="histogramm-allgemein-auto diagramm" data-x="[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]" data-y="[0.0052,0.0286,0.0779,0.1386,0.1809,0.1849,0.1541,0.1076,0.0643,0.0333,0.0152,0.0061,0.0022,0.0007,0.0002,0.0001,0,0,0]" data-titel="" data-balkenbreite="" style="height:58mm"></div>

**Anteil 20 %** ($H_1$ ist wahr)

<div class="histogramm-allgemein-auto diagramm" data-x="[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]" data-y="[0,0.0002,0.0011,0.0044,0.0128,0.0295,0.0554,0.087,0.1169,0.1364,0.1398,0.1271,0.1033,0.0755,0.0499,0.0299,0.0164,0.0082,0.0037]" data-titel="" data-balkenbreite="" style="height:58mm"></div>

a) Schraffiere oben die Balken, die zum Fehler 1. Art gehören, und unten die Balken, die zum Fehler 2. Art gehören.

b) Vervollständige die Berechnung beider Fehlerwahrscheinlichkeiten.

*Fehler 1. Art:*

$$
P(X\geq 8)=\operatorname{Bcd}(8;50;50;\luecke[15mm])=\luecke[25mm]
$$

*Fehler 2. Art:*

$$
P(X\leq\luecke[15mm])=\operatorname{Bcd}(\luecke[15mm];\luecke[15mm];\luecke[15mm];\luecke[15mm])=\luecke[25mm]
$$

Prüfe am Histogramm, ob dein Ergebnis für den Fehler 1. Art ungefähr passt. Balken unter $0{,}005$ zählen als 0.

<div class="ab-raum" style="--zeilen:2"></div>

c) Die Lehrerin überlegt, erst bei mehr als 9 Verspäteten von einem gestiegenen Anteil auszugehen. Kreuze an, wie sich die Wahrscheinlichkeiten ändern.

<table>
<thead><tr><th></th><th style="width:22mm; text-align:center">wird größer</th><th style="width:22mm; text-align:center">wird kleiner</th></tr></thead>
<tbody>
<tr><td>Wahrscheinlichkeit für den Fehler 1. Art</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wahrscheinlichkeit für den Fehler 2. Art</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

d) Kann die Lehrerin bei 50 Schülern beide Fehlerwahrscheinlichkeiten zugleich verkleinern, indem sie die Grenze verschiebt? Begründe am Histogramm.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Oben schraffiert: die Balken über 8, 9, 10, … (Ablehnungsbereich, $H_0$ wahr). Unten schraffiert: die Balken über 0 bis 7 (Annahmebereich, $H_1$ wahr).

b) Fehler 1. Art: $P(X\geq 8)=\operatorname{Bcd}(8;50;50;0{,}1)=0{,}1221$

Fehler 2. Art: $P(X\leq 7)=\operatorname{Bcd}(0;7;50;0{,}2)=0{,}1904$

Am Histogramm: Die Balken über 8, 9, 10 und 11 sind etwa $0{,}06$, $0{,}03$, $0{,}02$ und $0{,}01$ hoch, zusammen etwa $0{,}12$. Das passt.

c) Fehler 1. Art: wird kleiner, oben fallen die Balken über 8 und 9 aus dem Ablehnungsbereich ($P(X\geq 10)=0{,}0245$). Fehler 2. Art: wird größer, unten kommen die Balken über 8 und 9 zum Annahmebereich hinzu ($P(X\leq 9)=0{,}4437$).

d) Nein. Verschiebt sie die Grenze nach rechts, werden oben Balken frei, unten kommen aber Balken hinzu; nach links ist es umgekehrt. Weil sich die beiden Verteilungen überlappen, wird immer eine Fehlerwahrscheinlichkeit größer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="3,0,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
$X$ ist die Anzahl der Mitglieder unter 111, die den Newsletter lesen. Vermutet wird ein gestiegener Anteil, die Regel lautet „mindestens 27“: rechtsseitiger Test mit $H_0: p\leq 0{,}2$, $A=\\{0,\ldots,26\\}$ und $\overline{A}=\\{27,\ldots,111\\}$.

a) $P(X\geq 27)=\operatorname{Bcd}(27;111;111;0{,}2)=0{,}1538$

b) Da $23\in A$, wird $H_0$ beibehalten: Man geht weiterhin von einem Anteil von 20 % aus.

c) $P(X\leq 26)=\operatorname{Bcd}(0;26;111;0{,}25)=0{,}3987$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="14" data-raum="3,0,3" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
$X$ ist die Anzahl der Besucher unter 82, die Popcorn kaufen. Vermutet wird ein gesunkener Anteil, die Regel lautet „höchstens 42“: linksseitiger Test mit $H_0: p\geq 0{,}58$, $A=\\{43,\ldots,82\\}$ und $\overline{A}=\\{0,\ldots,42\\}$.

a) $P(X\leq 42)=\operatorname{Bcd}(0;42;82;0{,}58)=0{,}1291$

b) Da $39\in\overline{A}$, wird $H_0$ verworfen: Man geht davon aus, dass der Anteil der Besucher, die Popcorn kaufen, gesunken ist.

c) $P(X\geq 43)=\operatorname{Bcd}(43;82;82;0{,}46)=0{,}1448$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 6" data-zusatz="Woran hättest du ohne Rechnung erkennen können, dass $0{,}9575$ als Wahrscheinlichkeit für den Fehler 2. Art nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Eine Lehrerin prüft an 50 Schülern, ob der Anteil verspäteter Schüler über die bisherigen 10 % gestiegen ist. Kommen mehr als 7 zu spät, geht sie von einem gestiegenen Anteil aus. Die Wahrscheinlichkeit für den Fehler 1. Art beträgt $0{,}1221$.

a) Berechne die Wahrscheinlichkeit für den Fehler 2. Art für die tatsächlichen Anteile $p_1$ in der Tabelle.

| tatsächlicher Anteil $p_1$ | $0{,}12$ | $0{,}15$ | $0{,}3$ |
|---|---|---|---|
| Wahrscheinlichkeit für den Fehler 2. Art | | | |
{: .ab-ausfuelltabelle}

b) Beschreibe, wie diese Wahrscheinlichkeit vom tatsächlichen Anteil abhängt. Welchem Wert nähert sie sich, wenn er nur knapp über 10 % liegt? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Fehler 2. Art: $P(X\leq 7)$, berechnet mit $p_1$, also $\operatorname{Bcd}(0;7;50;p_1)$.

| tatsächlicher Anteil $p_1$ | $0{,}12$ | $0{,}15$ | $0{,}3$ |
|---|---|---|---|
| Wahrscheinlichkeit für den Fehler 2. Art | $0{,}7533$ | $0{,}5188$ | $0{,}0073$ |

b) Je weiter der tatsächliche Anteil über 10 % liegt, desto kleiner ist die Wahrscheinlichkeit für den Fehler 2. Art: Ein deutlich gestiegener Anteil fällt in der Stichprobe meist auf. Liegt er nur knapp über 10 %, ist die Verteilung von $X$ fast dieselbe wie bei 10 %. Die Wahrscheinlichkeit, im Annahmebereich zu landen, nähert sich dann $P(X\leq 7)$ bei $p=0{,}1$, also $1-0{,}1221=0{,}8779$. Einen kleinen Anstieg erkennt der Test also kaum.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,4,8" data-titel="Abschlusscheck"></div>
</section>
