---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kennzahlen graphisch bestimmen"
check_id: analysis__ganzrationale-oekonomische-funktionen__02
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/02-kennzahlen-graphisch.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Kinderanhänger für Fahrräder her. Es gibt viele Anbieter, den Preis gibt der Markt vor (**Angebotspolypol**). Velotec kann höchstens 15 Mengeneinheiten (ME) herstellen, das ist die **Kapazitätsgrenze**. Das Diagramm zeigt die Graphen der Erlösfunktion $E$ und der Kostenfunktion $K$. Erlös, Kosten und Gewinn werden in Geldeinheiten (GE) angegeben, Preise in GE/ME.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"80*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":12, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"0.5*x^3-4.5*x^2+20*x+350", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":12, "beschriftung_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=15
   ymin=0
   ymax=1400
   xdtick=1
   ydtick=200
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Zeichne bei $x=2$, $x=10$ und $x=15$ jeweils die senkrechte Strecke zwischen den beiden Graphen ein. Lies Erlös und Kosten ab und ergänze die Tabelle.

| Menge in ME | $2$ | $10$ | $15$ |
|---|---|---|---|
| Erlös in GE | | | |
| Kosten in GE | | | |
| Gewinn in GE | | | |
{: .ab-ausfuelltabelle}

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Wo sich die Graphen von $E$ und $K$ schneiden, macht Velotec weder Gewinn noch Verlust.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Velotec verkauft eine ME für 80 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei der Menge mit dem größten Erlös ist auch der Gewinn am größten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Abgelesene Werte sind Näherungen.

| Menge in ME | $2$ | $10$ | $15$ |
|---|---|---|---|
| Erlös in GE | $160$ | $800$ | $1\,200$ |
| Kosten in GE | $\approx 380$ | $600$ | $\approx 1\,330$ |
| Gewinn in GE | $\approx -220$ | $200$ | $\approx -130$ |

Die Länge der Strecke ist der Betrag des Gewinns. Liegt der Graph von $K$ über dem von $E$, macht Velotec Verlust.

b)

1. Richtig: Dort sind Erlös und Kosten gleich groß (bei 5 ME und bei 14 ME).
2. Richtig: 10 ME bringen 800 GE Erlös, eine ME also 80 GE.
3. Falsch: Der Erlös ist bei 15 ME am größten, dort macht Velotec Verlust.
</div>
</section>

<div class="ab-info" markdown="1">
**Ökonomische Kennzahlen** beschreiben besondere Mengen, Preise und Beträge eines Unternehmens:

<table>
<thead><tr><th style="width:54%">Kennzahl</th><th style="width:46%">Bedeutung</th></tr></thead>
<tbody>
<tr><td style="width:54%">Gewinnschwelle $x_{GS}$, Gewinngrenze $x_{GG}$</td><td>Anfang und Ende der <strong>Gewinnzone</strong></td></tr>
<tr><td style="width:54%">gewinnmaximale Menge $x_{Gmax}$, maximaler Gewinn $G_{max}$</td><td>Stelle und Höhe des größten Gewinns</td></tr>
<tr><td style="width:54%">erlösmaximale Menge $x_{Emax}$, maximaler Erlös $E_{max}$</td><td>Stelle und Höhe des größten Erlöses</td></tr>
<tr><td style="width:54%">Übergang vom degressiven zum progressiven Kostenwachstum $x_w$</td><td>Bis hier steigen die Kosten immer langsamer, danach immer schneller.</td></tr>
<tr><td style="width:54%">Marktpreis $p$ (nur Polypol)</td><td>Preis, den der Markt vorgibt</td></tr>
<tr><td style="width:54%">Höchstpreis $p_H$, Sättigungsmenge $s_m$ (nur Monopol)</td><td>Preis, ab dem niemand mehr kauft; Menge, die beim Preis null abgesetzt wird</td></tr>
</tbody>
</table>

Im **Angebotsmonopol** gibt es nur einen Anbieter. Er legt den Preis selbst fest, muss ihn aber senken, um mehr zu verkaufen: Der Graph der Preis-Absatz-Funktion $p$ fällt, und der Graph von $E$ ist eine Parabel statt einer Geraden.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Graph von $G$:** erste und zweite positive Nullstelle $x_{GS}$ und $x_{GG}$, Hochpunkt $(x_{Gmax}\mid G_{max})$.
- **Graph von $K$:** $x_w$ ist die Wendestelle; dort verläuft der Graph am flachsten.
- **Graph von $E$ im Polypol:** Der Marktpreis ist die Steigung der Geraden. $E_{max}$ liegt an der Kapazitätsgrenze.
- **Graph von $E$ im Monopol:** Der Hochpunkt ist $(x_{Emax}\mid E_{max})$.
- **Graph von $p$ im Monopol:** $p_H$ ist der $y$-Achsenabschnitt, $s_m$ die Nullstelle.
- **Einheiten:** Mengen in ME, Preise in GE/ME, Erlös und Gewinn in GE.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Velotec GmbH bietet als einziges Unternehmen einen faltbaren Lastenanhänger an. Das Diagramm zeigt für den Lastenanhänger die Preis-Absatz-Funktion $p$ (in GE/ME) sowie Erlös $E$, Kosten $K$ und Gewinn $G$ (in GE) in Abhängigkeit von der Menge $x$ (in ME).

{% include graph.html
   funktionen='[
    {"name":"p(x)", "term":"-10*x+200", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e", "beschriftung_x":16, "beschriftung_seite":"rechts"},
    {"name":"E(x)", "term":"-10*x^2+200*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":16.5, "beschriftung_seite":"rechts"},
    {"name":"K(x)", "term":"0.5*x^3-7.5*x^2+63*x+260", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":14.5, "beschriftung_seite":"links"},
    {"name":"G(x)", "term":"-0.5*x^3-2.5*x^2+137*x-260", "beschreibung":"Gewinnfunktion", "color":"#1f77b4", "beschriftung_x":11.3, "beschriftung_seite":"rechts"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag y in GE bzw. GE/ME"
   xmin=0
   xmax=21
   ymin=-300
   ymax=1200
   xdtick=1
   ydtick=100
%}

Vervollständige die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:36%">Kennzahl</th><th style="width:38%">abzulesen am Graphen von …</th><th style="width:26%">Ergebnis mit Einheit</th></tr></thead>
<tbody>
<tr><td style="width:36%">Gewinngrenze</td><td>$G$: zweite positive Nullstelle</td><td>$x_{GG}=13$ ME</td></tr>
<tr><td style="width:36%">Gewinnschwelle</td><td>$G$:</td><td></td></tr>
<tr><td style="width:36%">Höchstpreis</td><td></td><td></td></tr>
<tr><td style="width:36%">Sättigungsmenge</td><td></td><td></td></tr>
<tr><td style="width:36%">erlösmaximale Menge</td><td></td><td></td></tr>
<tr><td style="width:36%">maximaler Gewinn</td><td></td><td></td></tr>
<tr><td style="width:36%">Übergang vom degressiven zum progressiven Kostenwachstum</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Kennzahl | abzulesen am Graphen von … | Ergebnis mit Einheit |
|---|---|---|
| Gewinnschwelle | $G$: erste positive Nullstelle | $x_{GS}=2$ ME |
| Höchstpreis | $p$: $y$-Achsenabschnitt | $p_H=200$ GE/ME |
| Sättigungsmenge | $p$: Nullstelle | $s_m=20$ ME |
| erlösmaximale Menge | $E$: $x$-Koordinate des Hochpunkts $(10\mid 1\,000)$ | $x_{Emax}=10$ ME |
| maximaler Gewinn | $G$: $y$-Koordinate des Hochpunkts $(8\mid 420)$ | $G_{max}\approx 420$ GE |
| Übergang vom degressiven zum progressiven Kostenwachstum | $K$: Wendestelle | $x_w\approx 5$ ME |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="6" data-raum="1,1,1,1,2,1" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Der Hochpunkt von $G$ liegt etwa bei $(48\mid 175)$. Die gewinnmaximale Menge beträgt etwa 48 ME.

b) Die zweite positive Nullstelle von $G$ ist etwa $69$. Die Gewinngrenze liegt bei etwa 69 ME.

c) An der Kapazitätsgrenze von 87 ME liest man an $E$ etwa $700$ ab. Der maximale Erlös beträgt etwa 700 GE.

d) Der Wendepunkt von $K$ liegt bei $x\approx 24$. Der Übergang liegt bei etwa 24 ME.

e) Der Marktpreis ist die Steigung von $E$: $p\approx\frac{700}{87}\approx 8$ GE/ME.

f) Aus dem Hochpunkt in a) folgt: Der maximale Gewinn beträgt etwa 175 GE.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="19" data-raum="1,1,1,1,1,1" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
a) Die zweite positive Nullstelle von $G$ ist etwa $8{,}7$. Die Gewinngrenze liegt bei etwa 8,7 ME.

b) Der Hochpunkt von $G$ liegt etwa bei $(6{,}5\mid 13)$. Der maximale Gewinn beträgt etwa 13 GE.

c) Aus dem Hochpunkt in b) folgt: Die gewinnmaximale Menge beträgt etwa 6,5 ME.

d) Der Graph von $p$ schneidet die $x$-Achse bei etwa $14{,}4$. Die Sättigungsmenge beträgt etwa 14,4 ME.

e) Der Graph von $p$ schneidet die $y$-Achse bei etwa $23$. Der Höchstpreis beträgt etwa 23 GE/ME.

f) Der Wendepunkt von $K$ liegt bei $x\approx 5$. Der Übergang liegt bei etwa 5 ME.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Eine Gärtnerei verkauft Blumenerde zum Marktpreis von 50 GE/ME. Sie kann höchstens 11 ME herstellen. Das Diagramm zeigt den Graphen ihrer Kostenfunktion $K$ ($x$ in ME, $K(x)$ in GE).

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[
    {"name":"K(x)", "term":"x^3-10*x^2+41*x+90", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":10.6, "beschriftung_seite":"links"}
   ]'
   titel="Kosten der Gärtnerei"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=11
   ymin=-150
   ymax=700
   xdtick=1
   ydtick=50
%}
</div>

a) Zeichne den Graphen der Erlösfunktion $E$ bis zur Kapazitätsgrenze ein und gib den maximalen Erlös an.

<div class="ab-raum" style="--zeilen:1"></div>

b) Skizziere den Graphen der Gewinnfunktion $G$. Beginne mit den Nullstellen von $G$ und nutze dann den Abstand der Graphen von $E$ und $K$ bei weiteren Mengen.

c) Gib die Gewinnzone, die gewinnmaximale Menge und den maximalen Gewinn an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $E$ ist eine Ursprungsgerade durch $(10\mid 500)$. Der maximale Erlös wird an der Kapazitätsgrenze erreicht: $E_{max}=50\cdot 11=550$ GE.

b) $G$ hat Nullstellen, wo sich $E$ und $K$ schneiden, also bei 3 ME und 10 ME. Weitere Punkte: $G(0)=0-90=-90$ und $G(7)\approx 350-230=120$.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"50*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":8, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"x^3-10*x^2+41*x+90", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":8.5, "beschriftung_seite":"rechts_unten"},
    {"name":"G(x)", "term":"-x^3+10*x^2+9*x-90", "beschreibung":"Gewinnfunktion", "color":"#1f77b4", "beschriftung_x":9, "beschriftung_seite":"rechts"}
   ]'
   titel="Erlös, Kosten und Gewinn der Gärtnerei"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=11
   ymin=-150
   ymax=700
   xdtick=1
   ydtick=50
%}

c) Die Gewinnzone reicht von 3 ME bis 10 ME. Der Abstand ist bei etwa 7 ME am größten: Die gewinnmaximale Menge beträgt etwa 7 ME, der maximale Gewinn etwa 120 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,2,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man allein an den Ergebnissen erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Unternehmen ist alleiniger Anbieter eines Spezialklebers. Das Diagramm zeigt nur die Graphen der Preis-Absatz-Funktion $p$ (in GE/ME) und der Gewinnfunktion $G$ (in GE), $x$ ist die Menge in ME. Die Graphen von $E$ und $K$ fehlen.

{% include graph.html
   funktionen='[
    {"name":"p(x)", "term":"-15*x+240", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e", "beschriftung_x":13, "beschriftung_seite":"rechts"},
    {"name":"G(x)", "term":"-x^3-3*x^2+144*x-140", "beschreibung":"Gewinnfunktion", "color":"#1f77b4", "beschriftung_x":8, "beschriftung_seite":"rechts"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag y in GE bzw. GE/ME"
   xmin=0
   xmax=17
   ymin=-150
   ymax=450
   xdtick=1
   ydtick=50
%}

a) Das Unternehmen verkauft die gewinnmaximale Menge. Bestimme mit abgelesenen Werten den Preis, den Erlös und die Kosten.

<div class="ab-raum" style="--zeilen:4"></div>

b) Bestimme die erlösmaximale Menge, ohne eine Funktionsgleichung aufzustellen. Begründe dein Vorgehen mit dem Verlauf des Graphen von $E$.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Der Hochpunkt von $G$ ist $(6\mid 400)$, die gewinnmaximale Menge beträgt also 6 ME und der Gewinn 400 GE. Der Preis ist $p(6)=150$ GE/ME. Daraus folgen der Erlös $6\cdot 150=900$ GE und die Kosten $900-400=500$ GE.

b) Der Erlös ist null, wenn nichts verkauft wird ($x=0$) oder wenn der Preis null ist (Sättigungsmenge $s_m=16$ ME). Der Graph von $E$ ist eine nach unten geöffnete Parabel mit diesen beiden Nullstellen. Ihr Hochpunkt liegt aus Symmetriegründen genau in der Mitte: Die erlösmaximale Menge beträgt $16:2=8$ ME.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,6,7,9" data-titel="Abschlusscheck"></div>
</section>
