---
layout: arbeitsblatt
title: "Kennzahlen des Marktgleichgewichts graphisch bestimmen"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Kennzahlen des Marktgleichgewichts graphisch bestimmen."
check_id: analysis__marktgleichgewicht-grundlagen__01
gebiet: analysis
lernbereich: marktgleichgewicht-grundlagen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/einheiten/01-kennzahlen-graphisch-linear.html
---

<div class="ab-szenario" markdown="1">
{% include_relative 00-szenario.md %}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Für den Helmmarkt gilt $p_N(1000)=240$. Was bedeutet das? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">1 000 Helme kosten zusammen 240 €.</span><span class="ab-kreuz">Kostet ein Helm 240 €, werden insgesamt 1 000 Helme nachgefragt.</span><span class="ab-kreuz">Kostet ein Helm 1 000 €, werden 240 Helme nachgefragt.</span><span class="ab-kreuz">Zum Preis von 240 € bieten die Hersteller 1 000 Helme an.</span></div>

Formuliere ebenso, was $p_A(1000)=80$ bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Richtig ist: Kostet ein Helm 240 €, werden insgesamt 1 000 Helme nachgefragt.

$p_A(1000)=80$: Bei einem Preis von 80 € pro Helm bieten die Hersteller insgesamt 1 000 Helme an.
</div>
</section>

## Kennzahlen eines Marktes

<div class="ab-info" markdown="1">
Aus den Graphen von $p_N$ und $p_A$ lassen sich Kennzahlen ablesen, die den Markt beschreiben:

| Kennzahl | Symbol | Bedeutung |
|---|---|---|
| Höchstpreis | $p_H$ | Zu diesem oder einem höheren Preis kauft niemand mehr. |
| Sättigungsmenge | $x_S$ | Mehr wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. |
| Mindestangebotspreis | $p_M$ | Erst über diesem Preis bieten die Produzenten überhaupt an. |
| Gleichgewichtsmenge | $x_G$ | Menge, bei der angebotene und nachgefragte Menge übereinstimmen |
| Gleichgewichtspreis | $p_G$ | Preis, der sich im Marktgleichgewicht bildet |
| Umsatz im Marktgleichgewicht | $U_G$ | Betrag, den die Konsumenten im Gleichgewicht insgesamt bezahlen: $U_G=x_G\cdot p_G$ |

Warum stellt sich gerade das Marktgleichgewicht ein? Liegt der Preis darüber, wollen die Produzenten mehr verkaufen, als gekauft wird. Sie bleiben auf ihrer Ware sitzen und senken den Preis. Liegt er darunter, wollen mehr Konsumenten kaufen, als Ware da ist, und der Preis steigt.
</div>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

<div class="ab-zeichnen" markdown="1">
Das Diagramm zeigt den Helmmarkt.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.12*x+360", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.04*x+40", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Helmmarkt"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=3500
   ymin=0
   ymax=400
   xdtick=250
   ydtick=20
%}
</div>

Überlege an der Bedeutung der Kennzahl, wo sie im Graphen liegt, und lies ihren Wert ab. Die erste Zeile ist vorgegeben.

| Kennzahl | Stelle im Graphen | Wert |
|---|---|---|
| Höchstpreis $p_H$ | $y$-Achsenabschnitt von $p_N$ | $360$ € |
| Sättigungsmenge $x_S$ | | |
| Mindestangebotspreis $p_M$ | | |
| Gleichgewichtsmenge $x_G$ | | |
| Gleichgewichtspreis $p_G$ | | |
| Umsatz $U_G$ | | |
{: .ab-ausfuelltabelle}

Schraffiere im Diagramm die Fläche, die dem Umsatz im Marktgleichgewicht entspricht.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Kennzahl | Stelle im Graphen | Wert |
|---|---|---|
| Sättigungsmenge $x_S$ | Nullstelle von $p_N$ | $3000$ Helme |
| Mindestangebotspreis $p_M$ | $y$-Achsenabschnitt von $p_A$ | $40$ € |
| Gleichgewichtsmenge $x_G$ | $x$-Koordinate des Schnittpunkts von $p_N$ und $p_A$ | $2000$ Helme |
| Gleichgewichtspreis $p_G$ | $y$-Koordinate des Schnittpunkts von $p_N$ und $p_A$ | $120$ € |
| Umsatz $U_G$ | Rechteck mit den Seiten $x_G$ und $p_G$ | $2000\cdot 120=240\,000$ € |

Schraffiert wird das Rechteck zwischen den Achsen und dem Gleichgewichtspunkt $(2000\mid 120)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Die Herstellung von Helmen wird teurer. Der Mindestangebotspreis steigt von $40$ € auf $120$ €, die Angebotsgerade verschiebt sich parallel nach oben.

1. Zeichne die neue Angebotsgerade in das Diagramm von Aufgabe 2 ein. Sie verläuft durch die Punkte $(0\mid 120)$ und $(2000\mid 200)$.
2. Lies das neue Marktgleichgewicht ab.
3. Beschreibe, wie sich Gleichgewichtsmenge und Gleichgewichtspreis verändern, und begründe das im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
1. Gerade durch $(0\mid 120)$ und $(2000\mid 200)$.
2. Neues Marktgleichgewicht bei $(1500\mid 180)$: $x_G=1500$ Helme, $p_G=180$ €.
3. Die Gleichgewichtsmenge sinkt von 2 000 auf 1 500 Helme, der Gleichgewichtspreis steigt von 120 € auf 180 €. Die Hersteller verlangen für jede Menge 80 € mehr. Zum alten Preis bieten sie weniger an, der Preis steigt, und zum höheren Preis kaufen weniger Konsumenten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgabe. Notiere zu jedem Wert, an welcher Stelle des Graphen du ihn abgelesen hast.

<div data-ab-training="auto" data-titel="Aufgabe 4"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="5" data-titel="Aufgabe 5" data-zusatz="Woran erkennt man am Graphen von $p_N$, dass 8 ME nicht die Sättigungsmenge sein können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Zusatz</span></h3>

Ab welchem Mindestangebotspreis kommt auf dem Helmmarkt kein Handel mehr zustande, wenn die Angebotsgerade wie in Aufgabe 3 nur parallel verschoben wird? Begründe am Diagramm und im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Ab einem Mindestangebotspreis von $360$ €, also dem Höchstpreis. Dann beginnt die Angebotsgerade auf oder über dem Punkt, an dem die Nachfragegerade die $y$-Achse schneidet, und die Geraden schneiden sich nicht mehr bei einer positiven Menge. Die Produzenten verlangen mindestens so viel, wie kein Konsument mehr zu zahlen bereit ist.
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

Halte fest, wo du die Kennzahlen im Graphen findest.

<div data-ab-merkkasten data-titel="Merkkasten"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
