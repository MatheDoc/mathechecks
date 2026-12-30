---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Regression im Sachzusammenhang"
check_id: analysis__regression__03
gebiet: analysis
lernbereich: regression
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/regression/arbeitsblatt/03-regression-anwendung.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Schule hat auf ihrem Dach eine Solaranlage und möchte damit Elektroautos laden. Um zu planen, wann der eigene Strom dafür reicht, wurde an einem wolkenlosen Tag viermal die Leistung der Anlage gemessen ($t$: Stunden nach 8 Uhr, Leistung in Kilowatt, kurz kW):

| Uhrzeit | 9 Uhr | 11 Uhr | 13 Uhr | 15 Uhr |
|---|---|---|---|---|
| $t$ in Stunden | $1$ | $3$ | $5$ | $7$ |
| Leistung in kW | $20$ | $36$ | $45$ | $37$ |

Für die Zeiten dazwischen und danach gibt es keine Messwerte. Hier hilft eine **Regressionsfunktion**: die Funktion $P$, die von allen quadratischen Funktionen am besten zu den Messpunkten passt.

{% include graph.html
   funktionen='[{"name":"P(t)", "term":"-1.5*x^2+15*x+6", "color":"#4363d8", "beschriftung_x":8.6, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":1,"y":20,"text":"9 Uhr"},{"x":3,"y":36,"text":"11 Uhr"},{"x":5,"y":45,"text":"13 Uhr"},{"x":7,"y":37,"text":"15 Uhr"}]'
   xachse="t (Stunden nach 8 Uhr)" yachse="Leistung (kW)"
   xmin=0 xmax=10 ymin=0 ymax=50
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze: $\quad t=6$ steht für $\luecke[20mm]$ Uhr. $\quad$ Zu 16:30 Uhr gehört $t=\luecke[20mm]$.

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Graph von $P$ geht genau durch alle vier Messpunkte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Gerade würde den Verlauf der Messpunkte schlechter beschreiben als eine Parabel.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$P(4)$ ist die Leistung um 4 Uhr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Leistung von 40 kW erreicht die Anlage nach dem Modell zweimal am Tag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $t=6$ steht für 14 Uhr. Zu 16:30 Uhr gehört $t=8{,}5$.

b)

1. Falsch: Der Punkt bei $t=5$ liegt über dem Graphen, der bei $t=3$ darunter. Der Graph passt nur möglichst gut zu allen Punkten zusammen.
2. Richtig: Die Leistung steigt erst und fällt dann. Eine Gerade kann das nicht wiedergeben.
3. Falsch: $t$ zählt die Stunden nach 8 Uhr, $P(4)$ ist die Leistung um 12 Uhr.
4. Richtig: einmal, während die Leistung steigt, und einmal, während sie fällt.
</div>
</section>

<div class="ab-info" markdown="1">
Mit einer Regressionsfunktion lassen sich Fragen beantworten, für die es keine Messwerte gibt. Auch ihre **Koeffizienten** haben eine Bedeutung im Sachzusammenhang: Der Summand ohne Variable ist der Wert an der Stelle $0$, also zum Beispiel zu Beginn der Zeitzählung. Bei einer Regressionsgeraden gibt die Steigung an, um wie viel sich die Größe je Einheit der Variablen ändert.

Liegt eine Stelle zwischen den gemessenen Stellen, spricht man von **Interpolation**, liegt sie außerhalb, von **Extrapolation**. Je weiter eine Prognose den Datenbereich verlässt, desto unsicherer wird sie, denn das Modell kennt nur den bisherigen Verlauf. Unmögliche Werte wie eine negative Anzahl zeigen, dass es dort nicht mehr gilt.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Summe $S$ der quadrierten Abweichungen:** je Datenpunkt ein Summand (Messwert − Funktionswert)².
2. **Koeffizienten:** $S$ nach jedem Koeffizienten ableiten, die übrigen dabei wie feste Zahlen behandeln (bei $S'_{b,c}(a)$ sind $b$ und $c$ fest). Alle Ableitungen null setzen und das lineare Gleichungssystem (kurz LGS) mit dem Taschenrechner lösen.
3. **Frage übersetzen:** Ist die Stelle gegeben, einsetzen (Prognose). Ist der Funktionswert gegeben, die Gleichung $f(x)=y$ lösen (Umkehrfrage).
4. **Lösung prüfen:** Liegt sie im sinnvollen Bereich? Passt sie zur Frage (Anstieg oder Rückgang)?
5. **Antwort:** mit Einheit, bei Zeitangaben auf den Beginn der Zählung achten.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Leistung der Solaranlage auf dem Schuldach soll durch $P(t)=at^2+bt+c$ beschrieben werden ($t$: Stunden nach 8 Uhr, $P(t)$ in kW). Gemessen wurden $(1 \mid 20)$, $(3 \mid 36)$, $(5 \mid 45)$ und $(7 \mid 37)$.

a) Vervollständige die Summe der quadrierten Abweichungen.

$$\begin{aligned}
S(a,b,c)=\;&\big(20-(a\cdot 1^2+b\cdot 1+c)\big)^2+\big(36-(\luecke[45mm])\big)^2\\
+\;&\big(\luecke[15mm]-(\luecke[45mm])\big)^2\\
+\;&\big(\luecke[15mm]-(\luecke[45mm])\big)^2
\end{aligned}$$

b) Ergänze die Bedingungen für das Minimum. Die letzte Ableitung bestimmst du selbst, gern mit dem Taschenrechner.

<table>
<thead><tr><th style="width:26mm">Variable</th><th style="width:26mm">fest</th><th>Bedingung</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>$a$</td><td>$b$, $c$</td><td>$S'_{b,c}(a)=6\,216a+992b+168c-6\,564=0$</td></tr>
<tr style="height:11mm"><td>$b$</td><td></td><td>$S'_{a,c}(b)=992a+168b+32c-1\,224=0$</td></tr>
<tr style="height:14mm"><td>$c$</td><td></td><td>$S'_{a,b}(c)=\luecke[15mm]\,a+\luecke[15mm]\,b+\luecke[15mm]\,c-\luecke[18mm]=0$</td></tr>
</tbody>
</table>

c) Löse das LGS mit dem Taschenrechner und gib die Regressionsfunktion an.

$$a=\luecke[18mm] \qquad b=\luecke[18mm] \qquad c=\luecke[18mm] \qquad P(t)=\luecke[45mm]$$

d) Was bedeutet der Wert von $c$ für die Solaranlage?

<div class="ab-raum" style="--zeilen:2"></div>

e) Welche Leistung ist um 17 Uhr zu erwarten?

<div class="ab-raum" style="--zeilen:2"></div>

f) Berechne $P(12)$ und beurteile das Ergebnis.

<div class="ab-raum" style="--zeilen:3"></div>

g) Die Ladestation für die Elektroautos benötigt 30 kW. Ab welcher Uhrzeit reicht die Leistung am Vormittag dafür aus?

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$\begin{aligned}
S(a,b,c)=\;&\big(20-(a\cdot 1^2+b\cdot 1+c)\big)^2+\big(36-(a\cdot 3^2+b\cdot 3+c)\big)^2\\
+\;&\big(45-(a\cdot 5^2+b\cdot 5+c)\big)^2+\big(37-(a\cdot 7^2+b\cdot 7+c)\big)^2
\end{aligned}$$

b) Beim Ableiten nach $b$ sind $a$ und $c$ fest, beim Ableiten nach $c$ sind $a$ und $b$ fest:

$$S'_{a,b}(c)=168a+32b+8c-276=0$$

c) $a=-1{,}5$, $b=15$ und $c=6$, also $P(t)=-1{,}5t^2+15t+6$

d) $c=P(0)=6$: Um 8 Uhr liefert die Anlage nach dem Modell 6 kW.

e) 17 Uhr entspricht $t=9$: $P(9)=-1{,}5\cdot 9^2+15\cdot 9+6=-121{,}5+135+6=19{,}5$. Zu erwarten sind 19,5 kW. Die Stelle liegt etwas außerhalb des Datenbereichs, die Prognose ist deshalb etwas unsicherer.

f) $P(12)=-1{,}5\cdot 12^2+15\cdot 12+6=-216+180+6=-30$. Eine negative Leistung ist unmöglich, die Anlage liefert mindestens 0 kW. $t=12$ (20 Uhr) liegt weit außerhalb des Datenbereichs von 9 bis 15 Uhr, dort gilt das Modell nicht mehr.

g) Ansatz $P(t)=30$:

$$\begin{aligned}
-1{,}5t^2+15t+6 &= 30 \\
-1{,}5t^2+15t-24 &= 0 \\
t^2-10t+16 &= 0 \\
t_1=2, \qquad t_2 &= 8
\end{aligned}$$

Gefragt ist der Anstieg am Vormittag, also passt $t_1=2$: Ab 10 Uhr reicht die Leistung aus. Bei $t_2=8$ (16 Uhr) sinkt sie wieder unter 30 kW.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Kiosk eines Freibads hat an Tagen mit Höchsttemperaturen zwischen 20 °C und 34 °C seinen Umsatz notiert. Die Regressionsgerade ist $U(x)=0{,}4x-5$ ($x$: Höchsttemperatur in °C, $U(x)$: Tagesumsatz in 100 €).

a) Was bedeutet die Steigung $0{,}4$ für den Umsatz? Gib den Betrag in Euro an.

<div class="ab-raum" style="--zeilen:2"></div>

b) Der Kiosk braucht für eine Aushilfe einen Tagesumsatz von mindestens 700 €. Ab welcher Höchsttemperatur ist das zu erwarten?

<div class="ab-raum" style="--zeilen:4"></div>

c) Berechne die Prognosen und beurteile, wie verlässlich sie sind. Liegt Interpolation oder Extrapolation vor?

<table style="width:100%">
<thead><tr><th style="width:30mm">Höchsttemperatur</th><th style="width:62mm">Umsatz in €</th><th>Beurteilung</th></tr></thead>
<tbody>
<tr style="height:16mm"><td>26 °C</td><td></td><td></td></tr>
<tr style="height:16mm"><td>42 °C</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Je Grad mehr steigt der Tagesumsatz nach dem Modell um $0{,}4\cdot 100=40$ €.

b) 700 € entsprechen dem Funktionswert $7$: $0{,}4x-5=7$ ergibt $0{,}4x=12$, also $x=30$. Ab einer Höchsttemperatur von 30 °C ist ein Umsatz von mindestens 700 € zu erwarten.

c)

| Höchsttemperatur | Umsatz in € | Beurteilung |
|---|---|---|
| 26 °C | $U(26)=5{,}4$, also 540 € | im Datenbereich (Interpolation), recht verlässlich |
| 42 °C | $U(42)=11{,}8$, also 1 180 € | außerhalb (Extrapolation), unsicher: Bei großer Hitze bleiben vielleicht Gäste weg. |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="13" data-raum="9,2,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) Summe der quadrierten Abweichungen:

$$\begin{aligned}
S(a,b,c)=\;&\big(150-(a\cdot 1^2+b\cdot 1+c)\big)^2+\big(365-(a\cdot 2^2+b\cdot 2+c)\big)^2\\
+\;&\big(770-(a\cdot 3^2+b\cdot 3+c)\big)^2+\big(1\,265-(a\cdot 4^2+b\cdot 4+c)\big)^2
\end{aligned}$$

Bedingungen für das Minimum:

$$\begin{aligned}
S'_{b,c}(a)&=708a+200b+60c-57\,560=0\\
S'_{a,c}(b)&=200a+60b+20c-16\,500=0\\
S'_{a,b}(c)&=60a+20b+8c-5\,100=0
\end{aligned}$$

Der Taschenrechner liefert $a=70$, $b=25$ und $c=50$, also $K(x)=70x^2+25x+50$.

b) $K(7)=70\cdot 7^2+25\cdot 7+50=3\,430+175+50=3\,655$, also 3 655 €

c) $70x^2+25x+50=4\,730$ führt auf $70x^2+25x-4\,680=0$ mit den Lösungen $x_1=8$ und $x_2\approx -8{,}36$. Eine Kantenlänge ist nicht negativ, die Tafel ist also 8 m lang und breit.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man an den Messwerten der Tabelle erkennen können, dass die Antwort nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Carsharing-Verein hat aus den Daten der Jahre 2020 bis 2024 die Regressionsgerade $M(t)=35t+260$ bestimmt ($t$: Jahre seit 2020, $M(t)$: Anzahl der Mitglieder). Für einen Bericht soll stattdessen die Jahreszahl selbst eingesetzt werden, also $x=2020$ für das Jahr 2020.

a) Bestimme die passende lineare Funktion $f$ ohne neue Regression. Prüfe sie am Jahr 2026.

<div class="ab-raum" style="--zeilen:5"></div>

b) Welcher Koeffizient bleibt gleich, welcher ändert sich? Erkläre mit der Bedeutung der Koeffizienten.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Zum Jahr $x$ gehört $t=x-2020$. Einsetzen in $M$:

$$f(x)=35\cdot(x-2020)+260=35x-70\,700+260=35x-70\,440$$

Probe für 2026: $f(2026)=70\,910-70\,440=470$ und $M(6)=35\cdot 6+260=470$

b) Die Steigung $35$ bleibt gleich: Der Verein gewinnt nach dem Modell jedes Jahr 35 Mitglieder, egal wie die Jahre gezählt werden. Der $y$-Achsenabschnitt ändert sich, weil die Stelle $0$ etwas anderes bedeutet: $260$ ist die Mitgliederzahl im Jahr 2020, $-70\,440$ gehört zum Jahr 0 und hat keine sinnvolle Bedeutung.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,4,5,7" data-titel="Abschlusscheck"></div>
</section>
