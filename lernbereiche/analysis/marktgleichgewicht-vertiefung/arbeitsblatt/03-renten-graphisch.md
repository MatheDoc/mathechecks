---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Konsumenten- und Produzentenrente graphisch deuten"
check_id: analysis__marktgleichgewicht-vertiefung__03
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/03-renten-graphisch.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Auf dem Markt für Fahrradhelme gibt die **Nachfragefunktion** $p_N$ an, zu welchem Preis insgesamt $x$ Helme nachgefragt werden, die **Angebotsfunktion** $p_A$, zu welchem Preis insgesamt $x$ Helme angeboten werden. Im **Marktgleichgewicht** treffen sich beide: Rund 2 150 Helme werden zu je etwa 125 € verkauft. Viele Käuferinnen und Käufer hätten für ihren Helm aber mehr bezahlt, und manche Hersteller hätten ihn auch billiger angeboten.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":600, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"124.543", "von":0, "bis":2151.4332, "farbe":"rgba(120,120,120,0.25)"}
   ]'
   hilfslinien='[
    {"x":2151.4332,"y":124.543}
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

a) Vier Personen überlegen, einen Helm für 125 € zu kaufen. Trage ein, wie viel sie gegenüber dem Preis sparen, den sie höchstens zahlen würden.

| | Anton | Berta | Cem | Daria |
|---|---|---|---|---|
| würde höchstens zahlen | 300 € | 200 € | 150 € | 100 € |
| spart | | | | |
{: .ab-ausfuelltabelle}

b) Ein Hersteller hätte auch für 90 € verkauft, erhält aber 125 €, also <span class="ab-luecke"></span> € mehr.

c) Was gibt das graue Rechteck im Diagramm an? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Preis pro Helm</span><span class="ab-kreuz">Ausgaben aller Käufer</span><span class="ab-kreuz">Zahl der Helme</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Anton spart 175 €, Berta 75 €, Cem 25 €. Daria kauft nicht, weil ihr der Helm zu teuer ist; sie spart also auch nichts.

b) $125-90=35$, also 35 €.

c) Ausgaben aller Käufer: Menge mal Preis, etwa $2\,150\cdot 125=268\,750$ €. Das ist zugleich der Umsatz der Hersteller.
</div>
</section>

<div class="ab-info" markdown="1">
Alle Ersparnisse der Käufer zusammen heißen **Konsumentenrente** $KR$, alle Mehreinnahmen der Hersteller **Produzentenrente** $PR$. $p_N(x)$ ist der Preis, der für das $x$-te Stück gerade noch gezahlt würde. Summiert man diese Preise bis zur Gleichgewichtsmenge $x_G$, entsteht die Fläche unter dem Graphen von $p_N$. Die Grenze zwischen beiden Renten ist der Gleichgewichtspreis $p_G$.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"-0.09*x^2+36", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "xmin":0, "xmax":20, "beschriftung_x":15, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.11*x^2+4", "beschreibung":"Angebotsfunktion", "color":"#d62728", "xmin":0, "xmax":18}
   ]'
   flaechen='[
    {"term":"-0.09*x^2+36", "von":0, "bis":12.6491, "basis":21.6, "farbe":"rgba(31,119,180,0.3)"},
    {"term":"0.11*x^2+4", "von":0, "bis":12.6491, "basis":21.6, "farbe":"rgba(214,39,40,0.3)"}
   ]'
   punkte='[
    {"x":0.3,"y":27,"text":"KR","label":"Konsumentenrente KR","label_seite":"rechts","ohne_punkt":true},
    {"x":0.3,"y":14,"text":"PR","label":"Produzentenrente PR","label_seite":"rechts","ohne_punkt":true}
   ]'
   hilfslinien='[
    {"x":0,"y":36,"yLabel":"p<sub>H</sub>"},
    {"x":0,"y":4,"yLabel":"p<sub>M</sub>"},
    {"x":12.6491,"y":21.6,"xLabel":"x<sub>G</sub>","yLabel":"p<sub>G</sub>"}
   ]'
   titel="Konsumenten- und Produzentenrente"
   xachse="Menge x"
   yachse="Preis p"
   xmin=0
   xmax=22
   ymin=0
   ymax=40
   xdtick=1000
   ydtick=1000
%}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Zahlungsbereitschaft** der Konsumenten: $\int_0^{x_G}p_N(x)\,dx$ (Fläche unter $p_N$)
- **Angebotsbereitschaft** der Produzenten: $\int_0^{x_G}p_A(x)\,dx$ (Fläche unter $p_A$)
- **Umsatz:** $x_G\cdot p_G$ (Rechteck)
- **Konsumentenrente** = Zahlungsbereitschaft − Umsatz
- **Produzentenrente** = Umsatz − Angebotsbereitschaft
- **Mit einem Dreieck schätzen:** $\frac{1}{2}\cdot$ Breite $\cdot$ Höhe. Die Breite ist $x_G$. Höhe bei $KR$: $p_H-p_G$ (Höchstpreis $p_H$), Höhe bei $PR$: $p_G-p_M$ (Mindestangebotspreis $p_M$). Ragt die Fläche über das Dreieck hinaus, ist die Rente größer, füllt sie es nicht aus, kleiner.
- **Genauer mit der Mitte** (links ein Trapez, rechts ein Dreieck, je $\frac{x_G}{2}$ breit)**:** Rente $\approx\frac{x_G}{4}\left(h_0+2h_m\right)$ mit der Höhe $h_0$ der Fläche bei $x=0$ und der Höhe $h_m$ bei $x=\frac{x_G}{2}$
- **Einheit:** Mengeneinheiten (ME) mal Geldeinheiten pro Mengeneinheit (GE/ME) ergibt Geldeinheiten (GE).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Graphen von $p_N$ und $p_A$ eines Marktes. Das Marktgleichgewicht liegt bei $(20\mid 25)$.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"0.05*x^2-3*x+65", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.025*x^2+0.25*x+10", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   hilfslinien='[
    {"x":20,"y":25}
   ]'
   titel="Angebot und Nachfrage"
   xachse="Menge x in ME"
   yachse="Preis p in GE/ME"
   xmin=0
   xmax=28
   ymin=0
   ymax=70
   xdtick=2
   ydtick=5
%}

a) Verbinde jeden Term mit seiner Bedeutung.

<table class="ab-zuordnung">
<tr><td>$\int_0^{20}p_N(x)\,dx$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Produzentenrente</td></tr>
<tr><td>$20\cdot 25$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Angebotsbereitschaft der Produzenten</td></tr>
<tr><td>$20\cdot 25-\int_0^{20}p_A(x)\,dx$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Zahlungsbereitschaft der Konsumenten</td></tr>
<tr><td>$\int_0^{20}p_N(x)\,dx-20\cdot 25$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Umsatz im Marktgleichgewicht</td></tr>
<tr><td>$\int_0^{20}p_A(x)\,dx$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Konsumentenrente</td></tr>
</table>

b) Schraffiere die Konsumentenrente und die Produzentenrente verschieden. Zeichne zu jeder das passende Dreieck ein.

c) Vervollständige die Schätzung.

| | Konsumentenrente | Produzentenrente |
|---|---|---|
| Dreieck | $\frac{1}{2}\cdot 20\cdot\luecke[15mm]=\luecke[18mm]$ GE | $\frac{1}{2}\cdot 20\cdot\luecke[15mm]=\luecke[18mm]$ GE |
| Rente ist … als das Dreieck | <span class="ab-luecke"></span> | <span class="ab-luecke"></span> |
| Höhen der Fläche | $h_0=\luecke[15mm]$, $h_m=\luecke[15mm]$ | $h_0=\luecke[15mm]$, $h_m=\luecke[15mm]$ |
| genauer mit der Mitte | $KR\approx\luecke[18mm]$ GE | $PR\approx\luecke[18mm]$ GE |

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $\int_0^{20}p_N(x)\,dx$: Zahlungsbereitschaft der Konsumenten; $20\cdot 25$: Umsatz im Marktgleichgewicht; $20\cdot 25-\int_0^{20}p_A(x)\,dx$: Produzentenrente; $\int_0^{20}p_N(x)\,dx-20\cdot 25$: Konsumentenrente; $\int_0^{20}p_A(x)\,dx$: Angebotsbereitschaft der Produzenten.

b) Beide Flächen liegen zwischen $x=0$ und $x=20$, die Konsumentenrente über der Geraden $p=25$, die Produzentenrente darunter. Die Dreiecke haben die Ecken $(0\mid 25)$, $(20\mid 25)$ und $(0\mid 65)$ bzw. $(0\mid 10)$.

c) Konsumentenrente: Dreieck $\frac{1}{2}\cdot 20\cdot 40=400$ GE. Der Graph von $p_N$ liegt unter der schrägen Dreieckskante, die Rente ist also kleiner. Mit $h_0=65-25=40$ und $h_m=40-25=15$ ergibt sich $KR\approx\frac{20}{4}(40+2\cdot 15)=350$ GE.

Produzentenrente: Dreieck $\frac{1}{2}\cdot 20\cdot 15=150$ GE. Der Graph von $p_A$ liegt unter der schrägen Dreieckskante, hier ist die Rente dadurch größer. Mit $h_0=25-10=15$ und $h_m=25-15=10$ ergibt sich $PR\approx\frac{20}{4}(15+2\cdot 10)=175$ GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="0,0,4,3,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) Zahlungsbereitschaft minus Umsatz: $\int_0^{80}p_N(x)\,dx-80\cdot 35$

b) Zahlungsbereitschaft der Konsumenten

c) Abgelesen: Höchstpreis etwa 74, $p_N(40)\approx 63$. Das Dreieck hat den Flächeninhalt $\frac{1}{2}\cdot 80\cdot 39=1\,560$ GE, der Graph liegt aber über der schrägen Kante. Mit $h_0\approx 39$ und $h_m\approx 28$ ergibt sich $KR\approx\frac{80}{4}(39+2\cdot 28)=1\,900$ GE (exakt etwa 2 037 GE).

d) Abgelesen: Mindestangebotspreis etwa 21, $p_A(40)\approx 26$. Dreieck: $\frac{1}{2}\cdot 80\cdot 14=560$ GE, die Fläche ragt darüber hinaus. Mit $h_0\approx 14$ und $h_m\approx 9$ ergibt sich $PR\approx\frac{80}{4}(14+2\cdot 9)=640$ GE (exakt etwa 667 GE).

e) Wahr: $2\cdot 640=1\,280<1\,900$.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-fehler data-raum="2,2,5" data-titel="Aufgabe 4" data-zusatz="Skizziere den Graphen von \(p_N\) und das Dreieck der fehlerhaften Lösung. Woran erkennst du ohne Rechnung, dass 750 GE zu viel sind?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 5</h3>

Auf einem Markt fällt der Graph von $p_N$ vom Höchstpreis 50 GE/ME bis zum Marktgleichgewicht $(40\mid 20)$.

a) Skizziere je einen Graphen von $p_N$ mit $KR=600$ GE, $KR>600$ GE und $KR<600$ GE.

<div class="ab-raum" style="--zeilen:5"></div>

b) Begründe, dass die Konsumentenrente auf diesem Markt immer kleiner als 1 200 GE ist.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Alle drei Graphen fallen von $(0\mid 50)$ nach $(40\mid 20)$. Die Strecke zwischen den Punkten ergibt genau $\frac{1}{2}\cdot 40\cdot 30=600$ GE. Verläuft der Graph über der Strecke, ist die Konsumentenrente größer, verläuft er darunter, kleiner.

b) Die Fläche ist 40 ME breit. Weil $p_N$ fällt, liegt der Graph überall unter dem Höchstpreis, die Fläche ist also höchstens $50-20=30$ GE/ME hoch. Sie passt in ein Rechteck mit dem Flächeninhalt $40\cdot 30=1\,200$ GE, füllt es aber nicht aus.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="3,5,6,7,8" data-titel="Abschlusscheck"></div>
</section>
