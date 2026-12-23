---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kennzahlen bei gekrümmten Graphen bestimmen"
check_id: analysis__marktgleichgewicht-vertiefung__01
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/01-kennzahlen-graphisch-allgemein.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Auf dem Markt für Fahrradhelme treffen viele Hersteller auf sehr viele Käuferinnen und Käufer. Die **Nachfragefunktion** $p_N$ gibt an, zu welchem Preis insgesamt $x$ Helme nachgefragt werden, die **Angebotsfunktion** $p_A$, zu welchem Preis insgesamt $x$ Helme angeboten werden. Preise sind in € pro Helm angegeben. Eine Marktstudie liefert

$$
p_N(x)=460e^{-0{,}0004x}-70\qquad\text{und}\qquad p_A(x)=0{,}03x+60.
$$

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":600, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Markt für Fahrradhelme"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=5000
   ymin=0
   ymax=400
   xdtick=500
   ydtick=50
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$p_N(2\,000)\approx 137$ bedeutet: 2 000 Helme kosten zusammen etwa 137 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 150 € je Helm bieten die Hersteller 3 000 Helme an.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 90 € je Helm werden 1 000 Helme nachgefragt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Sinkt der Preis von 100 € auf 50 €, wächst die nachgefragte Menge stärker als bei einer Senkung von 300 € auf 250 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: 137 € ist der Preis für einen Helm. Bei etwa 137 € je Helm werden 2 000 Helme nachgefragt.
2. Richtig: $p_A(3\,000)=0{,}03\cdot 3\,000+60=150$.
3. Falsch: $p_A(1\,000)=90$ gehört zum Angebot. Bei 90 € je Helm werden 1 000 Helme angeboten, nachgefragt werden deutlich mehr (rund 2 600).
4. Richtig: Der Graph von $p_N$ verläuft bei hohen Preisen steil und bei niedrigen flach. Von 300 € auf 250 € wächst die nachgefragte Menge um rund 350 Helme, von 100 € auf 50 € um rund 850 Helme. Eine Gerade könnte das nicht beschreiben.
</div>
</section>

<div class="ab-info" markdown="1">
Die Kennzahlen eines Marktes sind immer dieselben besonderen Punkte, egal ob die Graphen gerade oder gekrümmt sind. Zum **Höchstpreis** $p_H$ oder darüber kauft niemand mehr. Mehr als die **Sättigungsmenge** $x_S$ wird selbst dann nicht nachgefragt, wenn das Produkt verschenkt würde. Erst über dem **Mindestangebotspreis** $p_M$ bieten die Produzenten überhaupt an. Im **Marktgleichgewicht** stimmen angebotene und nachgefragte Menge überein; seine Koordinaten sind die **Gleichgewichtsmenge** $x_G$ und der **Gleichgewichtspreis** $p_G$. Was die Konsumenten dort insgesamt bezahlen, ist der **Umsatz im Marktgleichgewicht** $U_G$, im Diagramm die Fläche des grauen Rechtecks.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.09*x^2+36", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":20, "beschriftung_x":15, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.2*x^2+7", "beschreibung":"Angebotsfunktion", "color":"#d62728", "xmin":0, "xmax":13}
   ]'
   flaechen='[
    {"term":"27", "von":0, "bis":10, "farbe":"rgba(120,120,120,0.25)"}
   ]'
   punkte='[
    {"x":0,"y":36,"text":"Höchstpreis","label":"Höchstpreis","ax":80,"ay":-14},
    {"x":0,"y":7,"text":"Mindestangebotspreis","label":"Mindestangebotspreis","ax":100,"ay":24},
    {"x":20,"y":0,"text":"Sättigungsmenge","label":"Sättigungsmenge","ax":50,"ay":-30},
    {"x":10,"y":27,"text":"Marktgleichgewicht","label":"Marktgleichgewicht","ax":95,"ay":0},
    {"x":3.2,"y":20,"text":"Umsatz","label":"Umsatz U<sub>G</sub>","label_seite":"unten","ohne_punkt":true}
   ]'
   hilfslinien='[
    {"x":0,"y":36,"yLabel":"p<sub>H</sub>"},
    {"x":0,"y":7,"yLabel":"p<sub>M</sub>"},
    {"x":20,"y":0,"xLabel":"x<sub>S</sub>"},
    {"x":10,"y":27,"xLabel":"x<sub>G</sub>","yLabel":"p<sub>G</sub>"}
   ]'
   titel="Kennzahlen eines Marktes"
   xachse="Menge x"
   yachse="Preis p"
   xmin=0
   xmax=25
   ymin=0
   ymax=44
   xdtick=1000
   ydtick=1000
%}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Graphen zuordnen:** Entscheidend ist die Monotonie, nicht die Form. Der fallende Graph gehört zu $p_N$, der steigende zu $p_A$.
- **An den Achsen ablesen:** Höchstpreis und Sättigungsmenge am Graphen von $p_N$, Mindestangebotspreis am Graphen von $p_A$.
- **Schnittpunkt ablesen:** Das Marktgleichgewicht schreibt man $(x_G\mid p_G)$, erst die Menge, dann der Preis.
- **Zwischenwerte schätzen:** Prüfe an jeder Achse, wie viel ein Kästchen bedeutet, und schätze Werte zwischen den Gitterlinien. Abgelesene Werte sind Näherungen („etwa“, $\approx$).
- **Umsatz berechnen:** $U_G=x_G\cdot p_G$ mit den abgelesenen Werten.
- **Diagramm beschriften:** waagerecht die Menge $x$ in Mengeneinheiten (ME), senkrecht der Preis $p$ in Geldeinheiten pro Mengeneinheit (GE/ME). Die Skalierung geht in gleichmäßigen Schritten und passt zu bekannten Kennzahlen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Graphen der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$ eines Marktes. Vervollständige die Lösung.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"0.1*x^2-6*x+80", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":20, "beschriftung_x":4, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.2*x^2+10", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=24
   ymin=0
   ymax=90
   xdtick=2
   ydtick=10
%}

- **Höchstpreis:** Der Graph von $p_N$ schneidet die $y$-Achse bei $80$. Der Höchstpreis beträgt $80$ GE/ME.
- **Sättigungsmenge:** Der Graph von $\luecke[15mm]$ schneidet die $x$-Achse bei $\luecke[15mm]$. Die Sättigungsmenge beträgt $\luecke[15mm]\text{ ME}$.
- **Mindestangebotspreis:** Der Graph von $\luecke[15mm]$ schneidet die $\luecke[15mm]$-Achse bei $\luecke[15mm]$. Der Mindestangebotspreis beträgt $\luecke[15mm]\text{ GE/ME}$.
- **Marktgleichgewicht:** Die Graphen schneiden sich im Punkt $(\luecke[15mm]\mid\luecke[15mm])$. Die Gleichgewichtsmenge beträgt $\luecke[15mm]\text{ ME}$, der Gleichgewichtspreis $\luecke[15mm]\text{ GE/ME}$.
- **Umsatz im Marktgleichgewicht:** Schraffiere das zugehörige Rechteck im Diagramm und berechne den Umsatz: $U_G=\luecke[70mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Sättigungsmenge: Der Graph von $p_N$ schneidet die $x$-Achse bei 20. Die Sättigungsmenge beträgt 20 ME.
- Mindestangebotspreis: Der Graph von $p_A$ schneidet die $y$-Achse bei 10. Der Mindestangebotspreis beträgt 10 GE/ME.
- Marktgleichgewicht: Schnittpunkt $(10\mid 30)$, also $x_G=10$ ME und $p_G=30$ GE/ME.
- Umsatz: Rechteck mit den Ecken $(0\mid 0)$ und $(10\mid 30)$; $U_G=10\cdot 30=300$ GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Das Diagramm zeigt die Graphen der Angebots- und der Nachfragefunktion eines Marktes, aber ohne jede Beschriftung. Bekannt ist: Der Höchstpreis beträgt 100 GE/ME, die Sättigungsmenge 50 ME.

<svg viewBox="0 0 178 102" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ein fallender und ein steigender Graph ohne Beschriftung und Skalierung" style="display:block; font-family: inherit; break-inside: avoid;">
<g stroke="#ccc" stroke-width="0.25">
<line x1="49" y1="86" x2="49" y2="8"/>
<line x1="26" y1="73" x2="164" y2="73"/>
<line x1="72" y1="86" x2="72" y2="8"/>
<line x1="26" y1="60" x2="164" y2="60"/>
<line x1="95" y1="86" x2="95" y2="8"/>
<line x1="26" y1="47" x2="164" y2="47"/>
<line x1="118" y1="86" x2="118" y2="8"/>
<line x1="26" y1="34" x2="164" y2="34"/>
<line x1="141" y1="86" x2="141" y2="8"/>
<line x1="26" y1="21" x2="164" y2="21"/>
<line x1="164" y1="86" x2="164" y2="8"/>
<line x1="26" y1="8" x2="164" y2="8"/>
</g>
<g stroke="#1a1a2e" stroke-width="0.4"><line x1="26" y1="86" x2="169" y2="86"/><line x1="26" y1="86" x2="26" y2="4"/></g>
<g fill="#1a1a2e"><path d="M 171 86 l -2.6 -1 v 2 z"/><path d="M 26 2 l -1 2.6 h 2 z"/></g>
<g fill="none" stroke-width="0.7">
<polyline stroke="#1f77b4" points="26.00,21.00 28.30,23.36 30.60,25.68 32.90,27.95 35.20,30.19 37.50,32.38 39.80,34.52 42.10,36.62 44.40,38.68 46.70,40.69 49.00,42.67 51.30,44.59 53.60,46.48 55.90,48.32 58.20,50.12 60.50,51.88 62.80,53.59 65.10,55.25 67.40,56.88 69.70,58.46 72.00,60.00 74.30,61.49 76.60,62.95 78.90,64.35 81.20,65.72 83.50,67.04 85.80,68.32 88.10,69.56 90.40,70.75 92.70,71.89 95.00,73.00 97.30,74.06 99.60,75.08 101.90,76.06 104.20,76.99 106.50,77.87 108.80,78.72 111.10,79.52 113.40,80.28 115.70,81.00 118.00,81.67 120.30,82.29 122.60,82.88 124.90,83.42 127.20,83.92 129.50,84.38 131.80,84.79 134.10,85.15 136.40,85.48 138.70,85.76 141.00,86.00"/>
<polyline stroke="#d62728" points="26.00,73.00 28.30,72.00 30.60,71.04 32.90,70.14 35.20,69.27 37.50,68.45 39.80,67.67 42.10,66.93 44.40,66.22 46.70,65.55 49.00,64.91 51.30,64.30 53.60,63.72 55.90,63.17 58.20,62.65 60.50,62.15 62.80,61.67 65.10,61.22 67.40,60.80 69.70,60.39 72.00,60.00 74.30,59.63 76.60,59.28 78.90,58.95 81.20,58.63 83.50,58.33 85.80,58.04 88.10,57.77 90.40,57.51 92.70,57.26 95.00,57.02 97.30,56.80 99.60,56.59 101.90,56.38 104.20,56.19 106.50,56.01 108.80,55.83 111.10,55.67 113.40,55.51 115.70,55.36 118.00,55.22 120.30,55.08 122.60,54.95 124.90,54.83 127.20,54.71 129.50,54.60 131.80,54.50 134.10,54.40 136.40,54.30 138.70,54.21 141.00,54.12 143.30,54.04 145.60,53.96 147.90,53.89 150.20,53.82 152.50,53.75 154.80,53.68 157.10,53.62 159.40,53.57 161.70,53.51 164.00,53.46"/></g>
</svg>

a) Beschrifte die beiden Graphen mit $p_N$ und $p_A$ und die Achsen mit Größe und Einheit.

b) Trage an beiden Achsen eine passende Skalierung ein.

c) Markiere das Marktgleichgewicht und beschrifte es mit seinen Koordinaten.

d) Gib den Mindestangebotspreis und den Umsatz im Marktgleichgewicht an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Der fallende Graph gehört zu $p_N$, der steigende zu $p_A$.

b) Der Graph von $p_N$ beginnt an der senkrechten Achse bei der fünften Gitterlinie. Das sind 100 GE/ME, ein Kästchen steht also für 20 GE/ME. Die waagerechte Achse erreicht er ebenfalls bei der fünften Gitterlinie. Das sind 50 ME, ein Kästchen steht also für 10 ME.

<svg viewBox="0 0 178 102" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vollständig beschriftetes Diagramm mit Marktgleichgewicht" style="display:block; font-family: inherit; break-inside: avoid;">
<g stroke="#ccc" stroke-width="0.25">
<line x1="49" y1="86" x2="49" y2="8"/>
<line x1="26" y1="73" x2="164" y2="73"/>
<line x1="72" y1="86" x2="72" y2="8"/>
<line x1="26" y1="60" x2="164" y2="60"/>
<line x1="95" y1="86" x2="95" y2="8"/>
<line x1="26" y1="47" x2="164" y2="47"/>
<line x1="118" y1="86" x2="118" y2="8"/>
<line x1="26" y1="34" x2="164" y2="34"/>
<line x1="141" y1="86" x2="141" y2="8"/>
<line x1="26" y1="21" x2="164" y2="21"/>
<line x1="164" y1="86" x2="164" y2="8"/>
<line x1="26" y1="8" x2="164" y2="8"/>
</g>
<g stroke="#1a1a2e" stroke-width="0.4"><line x1="26" y1="86" x2="169" y2="86"/><line x1="26" y1="86" x2="26" y2="4"/></g>
<g fill="#1a1a2e"><path d="M 171 86 l -2.6 -1 v 2 z"/><path d="M 26 2 l -1 2.6 h 2 z"/></g>
<g fill="none" stroke-width="0.7">
<polyline stroke="#1f77b4" points="26.00,21.00 28.30,23.36 30.60,25.68 32.90,27.95 35.20,30.19 37.50,32.38 39.80,34.52 42.10,36.62 44.40,38.68 46.70,40.69 49.00,42.67 51.30,44.59 53.60,46.48 55.90,48.32 58.20,50.12 60.50,51.88 62.80,53.59 65.10,55.25 67.40,56.88 69.70,58.46 72.00,60.00 74.30,61.49 76.60,62.95 78.90,64.35 81.20,65.72 83.50,67.04 85.80,68.32 88.10,69.56 90.40,70.75 92.70,71.89 95.00,73.00 97.30,74.06 99.60,75.08 101.90,76.06 104.20,76.99 106.50,77.87 108.80,78.72 111.10,79.52 113.40,80.28 115.70,81.00 118.00,81.67 120.30,82.29 122.60,82.88 124.90,83.42 127.20,83.92 129.50,84.38 131.80,84.79 134.10,85.15 136.40,85.48 138.70,85.76 141.00,86.00"/>
<polyline stroke="#d62728" points="26.00,73.00 28.30,72.00 30.60,71.04 32.90,70.14 35.20,69.27 37.50,68.45 39.80,67.67 42.10,66.93 44.40,66.22 46.70,65.55 49.00,64.91 51.30,64.30 53.60,63.72 55.90,63.17 58.20,62.65 60.50,62.15 62.80,61.67 65.10,61.22 67.40,60.80 69.70,60.39 72.00,60.00 74.30,59.63 76.60,59.28 78.90,58.95 81.20,58.63 83.50,58.33 85.80,58.04 88.10,57.77 90.40,57.51 92.70,57.26 95.00,57.02 97.30,56.80 99.60,56.59 101.90,56.38 104.20,56.19 106.50,56.01 108.80,55.83 111.10,55.67 113.40,55.51 115.70,55.36 118.00,55.22 120.30,55.08 122.60,54.95 124.90,54.83 127.20,54.71 129.50,54.60 131.80,54.50 134.10,54.40 136.40,54.30 138.70,54.21 141.00,54.12 143.30,54.04 145.60,53.96 147.90,53.89 150.20,53.82 152.50,53.75 154.80,53.68 157.10,53.62 159.40,53.57 161.70,53.51 164.00,53.46"/></g>
<g stroke="#555" stroke-width="0.35" stroke-dasharray="1.5 1.2"><line x1="72.00" y1="60.00" x2="72.00" y2="86"/><line x1="72.00" y1="60.00" x2="26" y2="60.00"/></g><circle cx="72.00" cy="60.00" r="1.2" fill="#1a1a2e"/>
<g font-size="4" fill="#1a1a2e">
<text x="24" y="87.4" text-anchor="end">0</text>
<text x="49" y="91" text-anchor="middle">10</text>
<text x="24" y="74.4" text-anchor="end">20</text>
<text x="72" y="91" text-anchor="middle">20</text>
<text x="24" y="61.4" text-anchor="end">40</text>
<text x="95" y="91" text-anchor="middle">30</text>
<text x="24" y="48.4" text-anchor="end">60</text>
<text x="118" y="91" text-anchor="middle">40</text>
<text x="24" y="35.4" text-anchor="end">80</text>
<text x="141" y="91" text-anchor="middle">50</text>
<text x="24" y="22.4" text-anchor="end">100</text>
<text x="164" y="91" text-anchor="middle">60</text>
<text x="24" y="9.4" text-anchor="end">120</text>
<text x="164" y="97" text-anchor="end">Menge x in ME</text>
<text x="29" y="4.5">Preis p in GE/ME</text>
<text x="39" y="34">p<tspan font-size="2.8" dy="1">N</tspan></text><text x="141" y="52.85">p<tspan font-size="2.8" dy="1">A</tspan></text>
<text x="75.0" y="55.0">Marktgleichgewicht (20 | 40)</text></g>
</svg>

c) Marktgleichgewicht $(20\mid 40)$, also $x_G=20$ ME und $p_G=40$ GE/ME.

d) Der Mindestangebotspreis beträgt 20 GE/ME, der Umsatz $U_G=20\cdot 40=800$ GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) Der Graph von $p_A$ schneidet die $y$-Achse bei etwa 8. Der Mindestangebotspreis beträgt etwa 8 GE/ME.

b) Der Graph von $p_N$ schneidet die $y$-Achse bei etwa 42. Der Höchstpreis beträgt etwa 42 GE/ME.

c) Der Graph von $p_N$ schneidet die $x$-Achse bei etwa 23. Die Sättigungsmenge beträgt etwa 23 ME.

d) Die Graphen schneiden sich etwa im Punkt $(13\mid 28)$. Die Gleichgewichtsmenge beträgt etwa 13 ME.

e) Die Graphen schneiden sich etwa im Punkt $(13\mid 28)$. Der Gleichgewichtspreis beträgt etwa 28 GE/ME.

f) $U_G=x_G\cdot p_G\approx 13\cdot 28=364$. Der Umsatz beträgt etwa 364 GE.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="16" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
a) Der Graph von $p_A$ schneidet die $y$-Achse bei etwa 8. Der Mindestangebotspreis beträgt etwa 8 GE/ME.

b) Der Graph von $p_N$ schneidet die $y$-Achse bei etwa 33. Der Höchstpreis beträgt etwa 33 GE/ME.

c) Der Graph von $p_N$ schneidet die $x$-Achse bei etwa 68. Die Sättigungsmenge beträgt etwa 68 ME.

d) Die Graphen schneiden sich etwa im Punkt $(22\mid 11)$. Die Gleichgewichtsmenge beträgt etwa 22 ME.

e) Die Graphen schneiden sich etwa im Punkt $(22\mid 11)$. Der Gleichgewichtspreis beträgt etwa 11 GE/ME.

f) $U_G=x_G\cdot p_G\approx 22\cdot 11=242$. Der Umsatz beträgt etwa 242 GE.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Für den Markt für Regenjacken ($x$ in ME, Preise in GE/ME) sind einige Werte der Nachfrage- und der Angebotsfunktion bekannt:

| $x$ | 0 | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|---|
| $p_N(x)$ | 50 | 48 | 42 | 32 | 18 | 0 |
| $p_A(x)$ | 5 | 8 | 17 | 32 | 53 | 80 |

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel="Markt für Regenjacken"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=55
   ymin=0
   ymax=80
   xdtick=5
   ydtick=10
%}
</div>

a) Zeichne die Graphen von $p_N$ und $p_A$ als glatte Kurven in das Diagramm und beschrifte sie.

b) Markiere das Marktgleichgewicht und berechne den Umsatz.

<div class="ab-raum" style="--zeilen:2"></div>

c) Das Material wird teurer. Zu jeder Menge liegt der Angebotspreis jetzt um 25 GE/ME höher. Zeichne den neuen Graphen der Angebotsfunktion ein. Wie ändern sich Gleichgewichtsmenge, Gleichgewichtspreis und Umsatz?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) und c)

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.02*x^2+50", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":50, "beschriftung_x":44, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x^2+5", "beschreibung":"Angebotsfunktion", "color":"#d62728", "beschriftung_x":45, "beschriftung_seite":"rechts_unten"},
    {"name":"neuer Graph von p<sub>A</sub>", "term":"0.03*x^2+30", "beschreibung":"Angebotsfunktion nach der Verteuerung", "color":"#d62728", "beschriftung_x":36, "beschriftung_seite":"links", "dash":"dash"}
   ]'
   hilfslinien='[
    {"x":30,"y":32},
    {"x":20,"y":42}
   ]'
   titel="Markt für Regenjacken"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=55
   ymin=0
   ymax=80
   xdtick=5
   ydtick=10
%}

b) Marktgleichgewicht $(30\mid 32)$: $x_G=30$ ME, $p_G=32$ GE/ME, $U_G=30\cdot 32=960$ GE.

c) Der Graph der Angebotsfunktion verschiebt sich um 25 nach oben: Er beginnt bei 30 und verläuft durch $(10\mid 33)$, $(20\mid 42)$ und $(30\mid 57)$. Das neue Marktgleichgewicht ist $(20\mid 42)$. Die Gleichgewichtsmenge sinkt um 10 ME auf 20 ME, der Gleichgewichtspreis steigt um 10 GE/ME auf 42 GE/ME. Der Umsatz sinkt auf $20\cdot 42=840$ GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man durch einen Vergleich mit den anderen Kennzahlen erkennen können, dass die Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Das Diagramm zeigt den Graphen der Nachfragefunktion $p_N(x)=60e^{-0{,}1x}$ eines Marktes ($x$ in ME, $p$ in GE/ME).

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"60*exp(-0.1*x)", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":8, "beschriftung_seite":"rechts"}
   ]'
   titel="Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=60
   ymin=0
   ymax=70
   xdtick=10
   ydtick=10
%}

a) Jemand liest ab: „Die Sättigungsmenge beträgt etwa 60 ME.“ Begründe mit der Funktionsgleichung, dass dieser Markt gar keine Sättigungsmenge hat, und deute das im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:3"></div>

b) Von der Angebotsfunktion ist nur bekannt, dass ihr Graph eine durchgehende, steigende Kurve ist und der Mindestangebotspreis 20 GE/ME beträgt. Begründe am Diagramm, dass es trotzdem genau ein Marktgleichgewicht gibt. In welchem Bereich liegt die Gleichgewichtsmenge?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Für jedes $x$ gilt $e^{-0{,}1x}>0$, also auch $p_N(x)>0$. Der Graph nähert sich der $x$-Achse, erreicht sie aber nie: $p_N$ hat keine Nullstelle. Zu jeder noch so großen Menge gibt es also einen (sehr niedrigen) Preis, zu dem sie nachgefragt wird; der Markt ist nie gesättigt.

b) Bei $x=0$ liegt der Graph von $p_A$ bei 20, also unter dem Höchstpreis 60. Der Graph von $p_N$ fällt bei etwa 11 ME auf 20 GE/ME, der Graph von $p_A$ liegt dort schon über 20. Dazwischen müssen sich die Graphen schneiden. Weil $p_N$ nur fällt und $p_A$ nur steigt, gibt es keinen zweiten Schnittpunkt. Die Gleichgewichtsmenge liegt zwischen 0 ME und etwa 11 ME.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,1,2,3,7" data-titel="Abschlusscheck"></div>
</section>
