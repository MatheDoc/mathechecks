---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kennzahlen bei beliebigen Funktionen berechnen"
check_id: analysis__marktgleichgewicht-vertiefung__02
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/02-kennzahlen-rechnerisch-lqe.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Auf dem Markt für Fahrradhelme treffen viele Hersteller auf sehr viele Käuferinnen und Käufer. Die **Nachfragefunktion** $p_N$ gibt an, zu welchem Preis insgesamt $x$ Helme nachgefragt werden, die **Angebotsfunktion** $p_A$, zu welchem Preis insgesamt $x$ Helme angeboten werden. Eine Marktstudie liefert (Preise in € pro Helm)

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

Damit sich mehr Menschen einen Helm leisten können, wird diskutiert, den Preis staatlich auf 100 € pro Helm festzulegen.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies die Kennzahlen des Helmmarkts näherungsweise aus dem Diagramm ab.

- Höchstpreis ($y$-Achsenabschnitt von $p_N$): $p_H\approx$ <span class="ab-luecke"></span> € pro Helm
- Sättigungsmenge (Nullstelle von $p_N$): $x_S\approx$ <span class="ab-luecke"></span> Helme
- Mindestangebotspreis ($y$-Achsenabschnitt von $p_A$): $p_M\approx$ <span class="ab-luecke"></span> € pro Helm
- Marktgleichgewicht (Schnittpunkt): $x_G\approx$ <span class="ab-luecke" style="min-width:24mm"></span> Helme, $p_G\approx$ <span class="ab-luecke" style="min-width:24mm"></span> € pro Helm

b) Zeichne die waagerechte Gerade zum Preis 100 € in das Diagramm ein. Wie viele Helme werden zu diesem Preis angeboten? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">mehr als nachgefragt</span><span class="ab-kreuz">weniger als nachgefragt</span><span class="ab-kreuz">so viele wie nachgefragt</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Höchstpreis etwa 390 €, Sättigungsmenge etwa 4 700 Helme, Mindestangebotspreis etwa 60 €, Marktgleichgewicht etwa $(2\,150\mid 125)$, also rund 2 150 Helme zu je etwa 125 €.

b) Weniger als nachgefragt: Die Gerade schneidet den Graphen von $p_A$ bei etwa 1 300 Helmen, den Graphen von $p_N$ erst bei etwa 2 500 Helmen.
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
Genauer als das Ablesen ist die Rechnung: Jedes Merkmal im Diagramm wird zu einem Funktionswert oder zu einer Gleichung. So lassen sich der Höchstpreis, ab dem niemand mehr kauft, die Sättigungsmenge, die höchstens nachgefragt wird, und der Mindestangebotspreis, über dem die Hersteller erst anbieten, genau bestimmen. Bei gekrümmten Graphen lassen sich viele dieser Gleichungen nicht mehr von Hand auflösen, zum Beispiel $460e^{-0{,}0004x}-70=0{,}03x+60$. Dann hilft ein Rechner mit Computeralgebrasystem (kurz CAS). Wird ein Preis $P$ festgelegt, der vom Gleichgewichtspreis abweicht, passen die **nachgefragte Menge** $x_N$ und die **angebotene Menge** $x_A$ nicht mehr zusammen. Liegt $P$ unter $p_G$, entsteht ein **Nachfrageüberschuss**, liegt $P$ über $p_G$, ein **Angebotsüberschuss**.

<div style="display:flex; gap:6mm">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>", "term":"36-0.04*x^2", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":30, "beschriftung_x":6, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>", "term":"0.04*x^2+4", "beschreibung":"Angebotsfunktion", "color":"#d62728", "xmin":0, "xmax":28},
    {"name":"P", "term":"11", "beschreibung":"festgelegter Preis", "color":"#444444", "dash":"dash", "xmin":0, "xmax":33}
   ]'
   hilfslinien='[
    {"x":13.2288,"y":11,"xLabel":"x<sub>A</sub>"},
    {"x":25,"y":11,"xLabel":"x<sub>N</sub>"},
    {"x":20,"y":20,"yLabel":"p<sub>G</sub>"}
   ]'
   titel="Nachfrageüberschuss"
   xachse="Menge x"
   yachse="Preis p"
   xmin=0
   xmax=34
   ymin=0
   ymax=40
   xdtick=1000
   ydtick=1000
%}
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>", "term":"36-0.04*x^2", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":30, "beschriftung_x":6, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>", "term":"0.04*x^2+4", "beschreibung":"Angebotsfunktion", "color":"#d62728", "xmin":0, "xmax":28},
    {"name":"P", "term":"27", "beschreibung":"festgelegter Preis", "color":"#444444", "dash":"dash", "xmin":0, "xmax":33}
   ]'
   hilfslinien='[
    {"x":15,"y":27,"xLabel":"x<sub>N</sub>"},
    {"x":23.9792,"y":27,"xLabel":"x<sub>A</sub>"},
    {"x":20,"y":20,"yLabel":"p<sub>G</sub>"}
   ]'
   titel="Angebotsüberschuss"
   xachse="Menge x"
   yachse="Preis p"
   xmin=0
   xmax=34
   ymin=0
   ymax=40
   xdtick=1000
   ydtick=1000
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Höchstpreis und Mindestangebotspreis:** $p_H=p_N(0)$ und $p_M=p_A(0)$
- **Sättigungsmenge:** $p_N(x)=0$ nach $x$ lösen.
- **Marktgleichgewicht:** $p_N(x)=p_A(x)$ nach $x$ lösen, dann $p_G=p_N(x_G)$ berechnen. Umsatz: $U_G=x_G\cdot p_G$
- **Überschuss beim Preis** $P$: $x_N$ aus $p_N(x)=P$ und $x_A$ aus $p_A(x)=P$ bestimmen, dann die kleinere Menge von der größeren abziehen.
- **Mehrere Lösungen:** Ökonomisch sinnvoll sind nur Mengen $x\geq 0$, zu denen kein negativer Preis gehört.
- **Runden:** Erst das Ergebnis runden, mit den ungerundeten Werten im Rechner weiterrechnen.
- **Einheiten:** Mengen in Mengeneinheiten (ME), Preise in Geldeinheiten pro Mengeneinheit (GE/ME), Umsatz in GE. Bei 1 ME = 1 000 Stück und 1 GE = 1 000 € ist 1 GE/ME = 1 € pro Stück.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Für den Markt für Fahrradhelme gilt $p_N(x)=460e^{-0{,}0004x}-70$ und $p_A(x)=0{,}03x+60$. Dabei ist $x$ die Anzahl der Helme, die Preise sind in € pro Helm angegeben. Der Preis soll auf 100 € pro Helm festgelegt werden. Vervollständige die Rechnung und runde auf zwei Nachkommastellen, den Umsatz und den Überschuss auf ganze Zahlen.

**Höchstpreis und Mindestangebotspreis**

$$
p_N(0)=460-70=\luecke[20mm]\qquad p_A(0)=\luecke[20mm]
$$

**Sättigungsmenge**

$$
\begin{align*}
\luecke[50mm]&=0 \quad |\text{ CAS}\\
x_S&\approx\luecke[30mm]
\end{align*}
$$

**Marktgleichgewicht**

$$
\begin{align*}
460e^{-0{,}0004x}-70&=\luecke[40mm] \quad |\text{ CAS}\\
x_G&\approx\luecke[30mm]\\
p_G&=p_N(x_G)\approx\luecke[30mm]
\end{align*}
$$

**Umsatz im Marktgleichgewicht**

$$
U_G=x_G\cdot p_G\approx\luecke[35mm]
$$

**Überschuss bei festgelegtem Preis von 100 € pro Helm**

$$
\begin{align*}
p_N(x)=100 &\;\Rightarrow\; \luecke[50mm]=100 \;\Rightarrow\; x_N\approx\luecke[30mm]\\
p_A(x)=100 &\;\Rightarrow\; \luecke[50mm]=100 \;\Rightarrow\; x_A\approx\luecke[30mm]
\end{align*}
$$

Es besteht ein <span class="ab-luecke" style="min-width:50mm"></span> von rund <span class="ab-luecke"></span> Helmen.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Höchstpreis: $p_N(0)=390$, also 390 € pro Helm. Mindestangebotspreis: $p_A(0)=60$, also 60 € pro Helm.

Sättigungsmenge: $460e^{-0{,}0004x}-70=0$ ergibt $x_S\approx 4\,706{,}83$, also rund 4 707 Helme.

Marktgleichgewicht: $460e^{-0{,}0004x}-70=0{,}03x+60$ ergibt $x_G\approx 2\,151{,}43$ und $p_G\approx 124{,}54$. Es werden rund 2 151 Helme zu je etwa 124,54 € verkauft.

Umsatz: $U_G\approx 2\,151{,}4332\cdot 124{,}5430\approx 267\,946$. Der Umsatz beträgt rund 267 946 €.

Überschuss: $460e^{-0{,}0004x}-70=100$ ergibt $x_N\approx 2\,488{,}57$, $0{,}03x+60=100$ ergibt $x_A\approx 1\,333{,}33$. Es werden mehr Helme nachgefragt als angeboten. Wegen $2\,488{,}57-1\,333{,}33=1\,155{,}24$ besteht ein Nachfrageüberschuss von rund 1 155 Helmen. Das Ziel wird also verfehlt: Verkauft werden können nur die rund 1 333 angebotenen Helme statt 2 151 im Marktgleichgewicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Auf dem Markt für Rucksäcke gilt $p_N(x)=-0{,}05x^2-0{,}5x+60$ und $p_A(x)=0{,}04x^2+0{,}4x+15$ ($x$ in ME, $p$ in GE/ME). Dabei ist 1 ME = 1 000 Rucksäcke und 1 GE = 1 000 €. Der Preis wird auf 24 GE/ME festgelegt. Das CAS liefert zu jeder Gleichung zwei Lösungen.

a) Kreise jeweils die ökonomisch sinnvolle Lösung ein und ergänze die beiden rechten Spalten.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:21%">Gleichung</th><th style="width:27%">Lösungen des CAS</th><th style="width:30%">Bedeutung der Lösung</th><th style="width:22%">Anzahl der Rucksäcke</th></tr></thead>
<tbody>
<tr><td style="height:12mm">$p_N(x)=0$</td><td>$-40$ und $30$</td><td></td><td></td></tr>
<tr><td style="height:12mm">$p_N(x)=p_A(x)$</td><td>$-27{,}913$ und $17{,}913$</td><td></td><td></td></tr>
<tr><td style="height:12mm">$p_N(x)=24$</td><td>$-32{,}295$ und $22{,}295$</td><td></td><td></td></tr>
<tr><td style="height:12mm">$p_A(x)=24$</td><td>$-20{,}811$ und $10{,}811$</td><td></td><td></td></tr>
</tbody>
</table>

b) Wie viel kostet ein Rucksack im Marktgleichgewicht, und wie viel Euro beträgt der Umsatz?

<div class="ab-raum" style="--zeilen:4"></div>

c) Bestimme Art und Höhe des Überschusses beim festgelegten Preis.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Negative Mengen gibt es nicht, sinnvoll ist jeweils die positive Lösung.

| Gleichung | sinnvolle Lösung | Bedeutung der Lösung | Anzahl der Rucksäcke |
|---|---|---|---|
| $p_N(x)=0$ | $30$ | Sättigungsmenge $x_S$ | 30 000 |
| $p_N(x)=p_A(x)$ | $17{,}913$ | Gleichgewichtsmenge $x_G$ | 17 913 |
| $p_N(x)=24$ | $22{,}295$ | nachgefragte Menge $x_N$ | 22 295 |
| $p_A(x)=24$ | $10{,}811$ | angebotene Menge $x_A$ | 10 811 |

b) $p_G=p_N(17{,}913)\approx 35{,}00$ GE/ME. Das sind 35 000 € für 1 000 Rucksäcke, ein Rucksack kostet also 35 €. $U_G\approx 17{,}913\cdot 35\approx 627$ GE, der Umsatz beträgt rund 627 000 €.

c) $x_N-x_A\approx 22{,}295-10{,}811=11{,}484$. Es besteht ein Nachfrageüberschuss von etwa 11,48 ME, also rund 11 480 Rucksäcken.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="3,1,5,1,1,1,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) $-0{,}15x^2-0{,}063x+30=0$ hat die Lösungen $x\approx -14{,}35$ (entfällt) und $x\approx 13{,}93$. Die Sättigungsmenge beträgt etwa 13,93 ME.

b) $p_N(0)=30$. Der Höchstpreis beträgt 30 GE/ME.

c) Zuerst das Marktgleichgewicht: $-0{,}15x^2-0{,}063x+30=-8{,}6e^{-0{,}046x}+18$ hat die Lösungen $x\approx -13{,}96$ (entfällt) und $x_G\approx 10{,}5308$. Damit ist $p_G=p_N(x_G)\approx 12{,}7019$ und $U_G\approx 10{,}5308\cdot 12{,}7019\approx 133{,}76$. Der Umsatz beträgt etwa 133,76 GE.

d) Aus c): Der Gleichgewichtspreis beträgt etwa 12,70 GE/ME.

e) $p_A(0)=-8{,}6+18=9{,}4$. Der Mindestangebotspreis beträgt 9,4 GE/ME.

f) Aus c): Die Gleichgewichtsmenge beträgt etwa 10,53 ME.

g) $p_N(x)=10$ ergibt $x_N\approx 11{,}34$ ($x\approx -11{,}76$ entfällt), $p_A(x)=10$ ergibt $x_A\approx 1{,}57$. Es besteht ein Nachfrageüberschuss von $11{,}34-1{,}57=9{,}77$ ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

In einer Region bieten viele landwirtschaftliche Betriebe Weizen an, viele Mühlen kaufen ihn. Nachfrage und Angebot werden beschrieben durch $p_N(x)=500e^{-0{,}02x}-20$ und $p_A(x)=0{,}04x^2+80$ ($x$ in ME, $p$ in GE/ME). Dabei ist 1 ME = 1 000 Tonnen und 1 GE = 1 000 €.

a) Berechne, wie viele Tonnen Weizen im Marktgleichgewicht verkauft werden und wie viel eine Tonne dann kostet. Runde auf ganze Tonnen bzw. auf Cent.

<div class="ab-raum" style="--zeilen:5"></div>

b) Um die Betriebe zu unterstützen, legt der Staat den Preis auf 220 € pro Tonne fest. Bestimme Art und Höhe des Überschusses in ganzen Tonnen.

<div class="ab-raum" style="--zeilen:6"></div>

c) Der Staat kauft den gesamten Überschuss zum festgelegten Preis auf. Berechne, wie viel er dafür ausgibt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $500e^{-0{,}02x}-20=0{,}04x^2+80$ ergibt mit dem CAS $x_G\approx 47{,}907$. $p_G=p_A(x_G)\approx 171{,}80$. Es werden rund 47 907 Tonnen zu je etwa 171,80 € verkauft.

b) 220 € pro Tonne sind 220 GE/ME.

$500e^{-0{,}02x}-20=220$ ergibt $x_N\approx 36{,}6985$.

$0{,}04x^2+80=220$ ergibt $x_A\approx 59{,}1608$ ($x\approx -59{,}1608$ entfällt).

Es wird mehr angeboten als nachgefragt. Der Angebotsüberschuss beträgt $59{,}1608-36{,}6985=22{,}4623$ ME, das sind rund 22 462 Tonnen.

c) $22{,}4623\cdot 220\approx 4\,942$ GE. Der Staat gibt rund 4,94 Millionen Euro aus.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass die Art des Überschusses nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Auf einem Markt gilt $p_N(x)=0{,}05x^2-5x+105$ und $p_A(x)=0{,}5x+15$ ($x$ in ME, $p$ in GE/ME).

a) Bestimme alle Lösungen der Gleichungen $p_N(x)=0$ und $p_N(x)=p_A(x)$.

<div class="ab-raum" style="--zeilen:2"></div>

b) Berechne zu beiden Lösungen von $p_N(x)=p_A(x)$ den Preis. Entscheide, welche Lösung das Marktgleichgewicht beschreibt, und begründe mit dem Verlauf des Graphen von $p_N$.

<div class="ab-raum" style="--zeilen:5"></div>

c) Gib an, für welche Mengen $x$ der Term von $p_N$ die Nachfrage sinnvoll beschreibt.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $p_N(x)=0$ hat die Lösungen $x=30$ und $x=70$. $p_N(x)=p_A(x)$ hat die Lösungen $x=20$ und $x=90$.

b) $p_A(20)=25$ und $p_A(90)=60$. Beide Mengen und beide Preise sind positiv, trotzdem beschreibt nur $x_G=20$ das Marktgleichgewicht. Der Graph von $p_N$ fällt von 105 GE/ME auf 0 GE/ME bei der Sättigungsmenge von 30 ME. Mehr als 30 ME werden nicht nachgefragt, also können auch keine 90 ME verkauft werden. Außerdem steigt der Graph dort wieder; eine größere Nachfrage bei höherem Preis passt nicht zu einer Nachfragefunktion. Das Marktgleichgewicht ist $(20\mid 25)$.

c) Für $0\leq x\leq 30$, also vom Höchstpreis bis zur Sättigungsmenge: Dort fällt der Graph, und die Preise sind nicht negativ.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,7,8,9" data-titel="Abschlusscheck"></div>
</section>
