---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Konsumenten- und Produzentenrente berechnen"
check_id: analysis__marktgleichgewicht-vertiefung__04
gebiet: analysis
lernbereich: marktgleichgewicht-vertiefung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/arbeitsblatt/04-renten-bestimmung-prkr.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Der Markt für Fahrradhelme wird durch die **Nachfragefunktion** $p_N$ und die **Angebotsfunktion** $p_A$ beschrieben ($x$ ist die Anzahl der Helme, die Preise sind in € pro Helm angegeben):

$$
p_N(x)=460e^{-0{,}0004x}-70\qquad\text{und}\qquad p_A(x)=0{,}03x+60.
$$

Im **Marktgleichgewicht** werden rund 2 151 Helme zu je etwa 124,54 € verkauft. Viele Käuferinnen und Käufer hätten mehr bezahlt. Was sie zusammen sparen, heißt **Konsumentenrente**. Manche Hersteller hätten auch billiger angeboten. Was sie zusammen mehr einnehmen, heißt **Produzentenrente**. Im Diagramm lassen sich diese Beträge als Flächen ablesen.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4", "beschriftung_x":600, "beschriftung_seite":"rechts"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"460*exp(-0.0004*x)-70", "von":0, "bis":2151.4332, "basis":124.543, "farbe":"rgba(31,119,180,0.45)"},
    {"term":"0.03*x+60", "von":0, "bis":2151.4332, "basis":124.543, "farbe":"rgba(214,39,40,0.2)"},
    {"term":"0.03*x+60", "von":0, "bis":2151.4332, "farbe":"rgba(120,120,120,0.2)"}
   ]'
   punkte='[
    {"x":450,"y":185,"text":"Fläche 1","label":"①","label_seite":"rechts","ohne_punkt":true},
    {"x":450,"y":78,"text":"Fläche 2","label":"②","label_seite":"rechts","ohne_punkt":true},
    {"x":450,"y":13,"text":"Fläche 3","label":"③","label_seite":"rechts","ohne_punkt":true}
   ]'
   hilfslinien='[
    {"x":2151.4332,"y":124.543}
   ]'
   titel="Markt für Fahrradhelme"
   xachse="Menge x in Helmen"
   yachse="Preis p in € pro Helm"
   xmin=0
   xmax=3500
   ymin=0
   ymax=400
   xdtick=500
   ydtick=50
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Aus welchen der Flächen ①, ② und ③ setzen sich die Beträge zusammen? Kreuze an.

<table>
<thead><tr><th>Betrag</th><th style="width:14mm; text-align:center">①</th><th style="width:14mm; text-align:center">②</th><th style="width:14mm; text-align:center">③</th></tr></thead>
<tbody>
<tr><td>Umsatz im Marktgleichgewicht: $x_G\cdot p_G$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zahlungsbereitschaft der Konsumenten: Fläche unter dem Graphen von $p_N$ bis $x_G$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Angebotsbereitschaft der Produzenten: Fläche unter dem Graphen von $p_A$ bis $x_G$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Konsumentenrente</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Produzentenrente</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Umsatz: ② und ③ (Rechteck). Zahlungsbereitschaft: ①, ② und ③. Angebotsbereitschaft: ③. Konsumentenrente: ①. Produzentenrente: ②.
</div>
</section>

<div class="ab-info" markdown="1">
Sind die Funktionsterme bekannt, lassen sich die Konsumentenrente $KR$ und die Produzentenrente $PR$ als Integrale berechnen. $x_G$ ist die Gleichgewichtsmenge, $p_G$ der Gleichgewichtspreis. Die Konsumentenrente ist die Zahlungsbereitschaft minus Umsatz, die Produzentenrente der Umsatz minus Angebotsbereitschaft:

$$
\begin{align*}
KR&=\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G=\int_0^{x_G}\left(p_N(x)-p_G\right)dx\\
PR&=x_G\cdot p_G-\int_0^{x_G}p_A(x)\,dx=\int_0^{x_G}\left(p_G-p_A(x)\right)dx
\end{align*}
$$

Beide Formen liefern dasselbe, denn der Umsatz ist das Integral der konstanten Funktion $p_G$ von $0$ bis $x_G$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Marktgleichgewicht:** Falls nicht gegeben, $p_N(x)=p_A(x)$ lösen, dann $p_G=p_N(x_G)$ berechnen. Mit ungerundeten Werten weiterrechnen.
2. **Renten berechnen:** Integrale mit dem Computeralgebrasystem (CAS) auswerten oder von Hand mit einer Stammfunktion $F$: $\int_0^{x_G}f(x)\,dx=F(x_G)-F(0)$.
3. **Deuten:** Die Konsumentenrente ist eine Ersparnis, die Produzentenrente eine Mehreinnahme, jeweils insgesamt und in Geldeinheiten (GE).
4. **Vergleichen:** $KR$ ist mehr als $k$-mal so groß wie $PR$, wenn $KR>k\cdot PR$ gilt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Für den Markt für Fahrradhelme gilt $p_N(x)=460e^{-0{,}0004x}-70$ und $p_A(x)=0{,}03x+60$ ($x$ in Helmen, Preise in € pro Helm). Im Marktgleichgewicht ist $x_G\approx 2\,151{,}4332$ und $p_G\approx 124{,}5430$. Vervollständige. Runde den Umsatz und die Renten auf ganze Euro.

a) Umsatz: $x_G\cdot p_G\approx\luecke[35mm]$

b) Konsumentenrente (Integral mit dem CAS):

$$
\begin{align*}
KR&=\int_0^{x_G}\luecke[45mm]\,dx-x_G\cdot p_G\\
&\approx\luecke[30mm]-\luecke[30mm]=\luecke[30mm]
\end{align*}
$$

c) Produzentenrente (Integral von Hand):

$$
\begin{align*}
PR&=x_G\cdot p_G-\int_0^{x_G}(0{,}03x+60)\,dx=x_G\cdot p_G-\Big[\,\luecke[40mm]\,\Big]_0^{x_G}\\
&\approx\luecke[30mm]-\luecke[30mm]=\luecke[30mm]
\end{align*}
$$

d) Die Käuferinnen und Käufer, die mehr als <span class="ab-luecke"></span> € pro Helm bezahlt hätten, sparen zusammen rund <span class="ab-luecke"></span> €. Die Hersteller, die auch billiger <span class="ab-luecke" style="min-width:40mm"></span> hätten, nehmen zusammen rund <span class="ab-luecke"></span> € zusätzlich ein.

e) Ist die Konsumentenrente mehr als dreimal so groß wie die Produzentenrente?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $2\,151{,}4332\cdot 124{,}5430\approx 267\,946$ €

b) $KR=\int_0^{x_G}\left(460e^{-0{,}0004x}-70\right)dx-x_G\cdot p_G\approx 513\,042-267\,946=245\,096$ €

c) $PR=x_G\cdot p_G-\left[0{,}015x^2+60x\right]_0^{x_G}\approx 267\,946-198\,516=69\,430$ €

d) Die Käuferinnen und Käufer, die mehr als 124,54 € pro Helm bezahlt hätten, sparen zusammen rund 245 096 €. Die Hersteller, die auch billiger angeboten (verkauft) hätten, nehmen zusammen rund 69 430 € zusätzlich ein.

e) Ja, denn $3\cdot 69\,430=208\,290<245\,096$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="9" data-raum="4,4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) Produzentenrente:

$$
\begin{aligned}
PR&=22{,}9361\cdot 9{,}0072-\int_0^{22{,}9361}\left(0{,}0064x^2+0{,}15x+2{,}2\right)dx\\
&\approx 206{,}59-115{,}65=90{,}94
\end{aligned}
$$

Die Produzentenrente beträgt etwa 90,94 GE.

b) Konsumentenrente:

$$
\begin{aligned}
KR&=\int_0^{22{,}9361}\left(-0{,}027x^2-0{,}078x+25\right)dx-22{,}9361\cdot 9{,}0072\\
&\approx 444{,}29-206{,}59=237{,}70
\end{aligned}
$$

Die Konsumentenrente beträgt etwa 237,70 GE.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Auf dem Markt für Yogamatten gilt $p_N(x)=-0{,}03x^2+48$ und $p_A(x)=0{,}06x^2+12$ ($x$ in ME, $p$ in GE/ME). Dabei ist 1 ME = 1 000 Matten und 1 GE = 1 000 €. Löse die Aufgabe ohne CAS.

a) Berechne das Marktgleichgewicht.

<div class="ab-raum" style="--zeilen:4"></div>

b) Berechne die Konsumentenrente und die Produzentenrente.

<div class="ab-raum" style="--zeilen:7"></div>

c) Deute beide Ergebnisse im Sachzusammenhang, mit Beträgen in Euro. Welche Seite profitiert stärker vom Marktgleichgewicht?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $-0{,}03x^2+48=0{,}06x^2+12$ ergibt $0{,}09x^2=36$, also $x^2=400$ und $x_G=20$ ($x=-20$ entfällt). $p_G=p_N(20)=-0{,}03\cdot 400+48=36$. Es werden 20 ME, also 20 000 Matten, verkauft. 1 GE/ME entspricht 1 € pro Matte, eine Matte kostet also 36 €.

b) Der Umsatz beträgt $20\cdot 36=720$ GE.

$$
\begin{aligned}
KR&=\left[-0{,}01x^3+48x\right]_0^{20}-720=(-80+960)-720=160\\
PR&=720-\left[0{,}02x^3+12x\right]_0^{20}=720-(160+240)=320
\end{aligned}
$$

Die Konsumentenrente beträgt 160 GE, die Produzentenrente 320 GE.

c) Die Käuferinnen und Käufer, die mehr als 36 € pro Matte bezahlt hätten, sparen insgesamt 160 000 €. Die Hersteller, die auch zu einem niedrigeren Preis angeboten hätten, nehmen insgesamt 320 000 € zusätzlich ein. Die Hersteller profitieren stärker, ihre Rente ist doppelt so groß.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,3,3" data-titel="Aufgabe 5" data-zusatz="Vergleiche den Höchstpreis mit dem Gleichgewichtspreis: Wie viel kann pro ME höchstens gespart werden? Woran hätte man also erkennen können, dass 1 320 GE zu viel sind?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Auf einem Markt gilt $p_N(x)=-0{,}04x^2+70$ und $p_A(x)=0{,}02x^2+16$ ($x$ in ME, $p$ in GE/ME). Die Gleichgewichtsmenge beträgt $x_G=30$ ME.

a) Zeige: Die Summe beider Renten ist $KR+PR=\int_0^{x_G}\left(p_N(x)-p_A(x)\right)dx$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Berechne $KR+PR$ für diesen Markt, ohne den Gleichgewichtspreis zu bestimmen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Beim Addieren fällt der Umsatz weg:

$$
\begin{aligned}
KR+PR&=\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G+x_G\cdot p_G-\int_0^{x_G}p_A(x)\,dx\\
&=\int_0^{x_G}\left(p_N(x)-p_A(x)\right)dx
\end{aligned}
$$

Graphisch ist das die Fläche zwischen den Graphen von $p_N$ und $p_A$ bis zum Schnittpunkt.

b) $\int_0^{30}\left(-0{,}06x^2+54\right)dx=\left[-0{,}02x^3+54x\right]_0^{30}=-540+1\,620=1\,080$. Beide Renten betragen zusammen 1 080 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,5,6,8" data-titel="Abschlusscheck"></div>
</section>
