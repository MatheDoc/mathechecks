---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kennzahlen graphisch bestimmen"
check_id: analysis__marktgleichgewicht-grundlagen__01
gebiet: analysis
lernbereich: marktgleichgewicht-grundlagen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/arbeitsblatt/01-kennzahlen-graphisch-linear.html
---

<div class="ab-szenario" markdown="1">
{% include_relative 00-szenario.md %}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Was bedeutet $p_N(1\,000)=240$? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Bei 1 000 € je Helm werden 240 Helme gekauft.</span><span class="ab-kreuz">Bei 240 € je Helm werden 1 000 Helme gekauft.</span><span class="ab-kreuz">Bei 240 € je Helm werden 1 000 Helme angeboten.</span><span class="ab-kreuz">1 000 Helme kosten zusammen 240 €.</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Bei 240 € je Helm werden 1 000 Helme gekauft. In der Klammer steht die Menge $x$, der Funktionswert ist der Preis pro Helm. Weil es um $p_N$ geht, beschreibt die Gleichung die Käuferinnen und Käufer, nicht die Hersteller.
</div>
</section>

<div class="ab-info" markdown="1">
Die Kennzahlen des Marktes sind besondere Punkte der beiden Geraden. Zum **Höchstpreis** $p_H$ oder darüber kauft niemand mehr; mehr als die **Sättigungsmenge** $x_S$ wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. Erst über dem **Mindestangebotspreis** $p_M$ bieten die Hersteller überhaupt an. Im Schnittpunkt der Geraden stimmen angebotene und nachgefragte Menge überein: Das ist das **Marktgleichgewicht** mit der **Gleichgewichtsmenge** $x_G$ und dem **Gleichgewichtspreis** $p_G$. Liegt der Preis darüber, bleiben die Hersteller auf Helmen sitzen und senken ihn; liegt er darunter, sind Helme knapp, und er steigt. Was die Käuferinnen und Käufer im Marktgleichgewicht insgesamt bezahlen, ist der **Umsatz im Marktgleichgewicht** $U_G$.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-2*x+40", "xmin":0, "xmax":20, "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":3, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"1.2*x+8", "xmin":0, "xmax":26, "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"20", "von":0, "bis":10, "farbe":"rgba(120,120,120,0.25)"}
   ]'
   punkte='[
    {"x":0,"y":40,"text":"Höchstpreis","label":"Höchstpreis"},
    {"x":0,"y":8,"text":"Mindestangebotspreis","label":"Mindestangebotspreis","ax":120,"ay":24},
    {"x":20,"y":0,"text":"Sättigungsmenge","label":"Sättigungsmenge"},
    {"x":10,"y":20,"text":"Marktgleichgewicht","label":"Marktgleichgewicht","ax":60,"ay":-45},
    {"x":3.5,"y":19.5,"text":"Umsatz","label":"Umsatz U<sub>G</sub>","label_seite":"unten","ohne_punkt":true}
   ]'
   hilfslinien='[
    {"x":0,"y":40,"yLabel":"p<sub>H</sub>"},
    {"x":0,"y":8,"yLabel":"p<sub>M</sub>"},
    {"x":20,"y":0,"xLabel":"x<sub>S</sub>"},
    {"x":10,"y":20,"xLabel":"x<sub>G</sub>","yLabel":"p<sub>G</sub>"}
   ]'
   titel="Kennzahlen eines Marktes"
   xachse="Menge x"
   yachse="Preis p"
   xmin=0
   xmax=28
   ymin=0
   ymax=44
   xdtick=1000
   ydtick=1000
%}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Gerade zuordnen:** Prüfe zuerst, zu welcher Geraden ein Punkt gehört. Die fallende ist die Nachfragegerade $p_N$, die steigende die Angebotsgerade $p_A$.
- **Einteilung prüfen:** Bestimme vor dem Ablesen, welchen Abstand zwei Gitterlinien auf jeder Achse haben. Die beiden Achsen sind meist verschieden eingeteilt.
- **Koordinaten nicht vertauschen:** Auf der $x$-Achse steht die Menge, auf der $y$-Achse der Preis. Den Schnittpunkt schreibt man $(x_G\mid p_G)$, erst die Menge, dann der Preis.
- **Umsatz berechnen:** $U_G=x_G\cdot p_G$ mit den abgelesenen Werten.
- **Einheiten angeben:** Mengen in Mengeneinheiten (ME), Preise in Geldeinheiten pro Mengeneinheit (GE/ME), den Umsatz in GE. Beim Helmmarkt sind das Helme, € pro Helm und €.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Graphen von $p_N$ und $p_A$ für den Helmmarkt. Vervollständige die Lösung.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.12*x+360", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.04*x+40", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Helmmarkt"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=3500
   ymin=0
   ymax=400
   xdtick=500
   ydtick=40
%}
</div>

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $360$. Der Höchstpreis beträgt $360$ €.
- **Sättigungsmenge:** Der Graph von $p_N$ schneidet die $x$-Achse bei $\luecke[25mm]$. Die Sättigungsmenge beträgt $\luecke[25mm]\text{ Helme}$.
- **Mindestangebotspreis:** Der Graph von $\luecke[15mm]$ schneidet die $y$-Achse bei $\luecke[20mm]$. Der Mindestangebotspreis beträgt $\luecke[20mm]\text{ €}$.
- **Gleichgewichtsmenge und Gleichgewichtspreis:** Die Graphen schneiden sich im Punkt $(\luecke[25mm]\mid\luecke[20mm])$, also $x_G=\luecke[25mm]\text{ Helme}$ und $p_G=\luecke[20mm]\text{ €}$.
- **Umsatz im Marktgleichgewicht:** Schraffiere das zugehörige Rechteck im Diagramm und bestimme den Umsatz: $U_G=\luecke[80mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Sättigungsmenge: $p_N$ schneidet die $x$-Achse bei 3 000, die Sättigungsmenge beträgt 3 000 Helme.
- Mindestangebotspreis: $p_A$ schneidet die $y$-Achse bei 40, der Mindestangebotspreis beträgt 40 €.
- Schnittpunkt $(2\,000\mid 120)$: $x_G=2\,000$ Helme, $p_G=120$ €.
- Umsatz: Rechteck mit den Ecken $(0\mid 0)$ und $(2\,000\mid 120)$; $U_G=2\,000\cdot 120=240\,000$ €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="6" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Der Graph von $p_A$ schneidet die $y$-Achse bei 10. Der Mindestangebotspreis beträgt 10 GE/ME.

b) Der Gleichgewichtspreis beträgt $p_G=30$ GE/ME.

c) Der Graph von $p_N$ schneidet die $y$-Achse bei 50. Der Höchstpreis beträgt 50 GE/ME.

d) Der Graph von $p_N$ schneidet die $x$-Achse bei 100. Die Sättigungsmenge beträgt 100 ME.

e) Die Graphen schneiden sich im Punkt $(40\mid 30)$. Die Gleichgewichtsmenge beträgt $x_G=40$ ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Auf dem Markt für Trinkflaschen ($x$ in ME, $p$ in GE/ME) sind Angebots- und Nachfragefunktion linear. Der Höchstpreis beträgt 60 GE/ME, die Sättigungsmenge 30 ME. Der Mindestangebotspreis beträgt 15 GE/ME; zu einem Preis von 35 GE/ME bieten die Hersteller 20 ME an.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel="Markt für Trinkflaschen"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=35
   ymin=0
   ymax=65
   xdtick=5
   ydtick=5
%}
</div>

a) Zeichne die Graphen von $p_N$ und $p_A$ in das Diagramm.

b) Lies Gleichgewichtsmenge und Gleichgewichtspreis ab und bestimme den Umsatz im Marktgleichgewicht.

<div class="ab-raum" style="--zeilen:2"></div>

c) Die Herstellung wird teurer: Der Mindestangebotspreis steigt auf 30 GE/ME, die Angebotsgerade verschiebt sich parallel nach oben. Zeichne die neue Angebotsgerade ein. Wie ändern sich Gleichgewichtsmenge und Gleichgewichtspreis?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Nachfragegerade durch $(0\mid 60)$ und $(30\mid 0)$, Angebotsgerade durch $(0\mid 15)$ und $(20\mid 35)$.

b) Schnittpunkt $(15\mid 30)$: $x_G=15$ ME, $p_G=30$ GE/ME, $U_G=15\cdot 30=450$ GE.

c) Neue Angebotsgerade durch $(0\mid 30)$, parallel zur alten. Neuer Schnittpunkt $(10\mid 40)$: Die Gleichgewichtsmenge sinkt von 15 ME auf 10 ME, der Gleichgewichtspreis steigt von 30 GE/ME auf 40 GE/ME.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-2*x+60", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"x+15", "beschreibung":"Angebotsfunktion", "color":"#d62728"},
    {"name":"neue Angebotsgerade", "term":"x+30", "beschreibung":"Angebotsfunktion nach der Verteuerung", "color":"#d62728", "dash":"dash"}
   ]'
   hilfslinien='[
    {"x":15,"y":30},
    {"x":10,"y":40}
   ]'
   titel="Markt für Trinkflaschen"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=35
   ymin=0
   ymax=65
   xdtick=5
   ydtick=5
%}
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-titel="Aufgabe 5" data-zusatz="Woran hätte man am Diagramm sofort erkennen können, dass die Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Auf einem Markt mit linearer Angebots- und Nachfragefunktion beträgt der Höchstpreis 40 GE/ME, die Sättigungsmenge 20 ME und der Mindestangebotspreis 45 GE/ME.

Skizziere die Situation. Begründe, dass sich kein Marktgleichgewicht bildet, und deute das im Sachzusammenhang. Gib allgemein an, welche Bedingung Höchstpreis und Mindestangebotspreis erfüllen müssen, damit es ein Marktgleichgewicht gibt.

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Skizze: Die Nachfragegerade fällt von $(0\mid 40)$ bis $(20\mid 0)$. Die Angebotsgerade beginnt bei $(0\mid 45)$ und steigt.

Für $x\geq 0$ gilt $p_A(x)\geq 45>40\geq p_N(x)$: Die Angebotsgerade verläuft überall oberhalb der Nachfragegeraden, die Graphen schneiden sich nicht. Die Hersteller verlangen mindestens 45 GE/ME, aber niemand ist bereit, 40 GE/ME oder mehr zu zahlen. Es kommt kein Handel zustande.

Ein Marktgleichgewicht gibt es nur, wenn der Mindestangebotspreis unter dem Höchstpreis liegt: $p_M<p_H$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,6,8" data-titel="Abschlusscheck"></div>
</section>
