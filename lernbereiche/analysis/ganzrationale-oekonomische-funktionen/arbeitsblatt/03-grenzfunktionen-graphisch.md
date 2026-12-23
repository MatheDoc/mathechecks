---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kennzahlen an Grenzfunktionen ablesen"
check_id: analysis__ganzrationale-oekonomische-funktionen__03
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/03-grenzfunktionen-graphisch.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Kinderanhänger für Fahrräder her. Es gibt viele Anbieter, den Preis gibt der Markt vor (**Angebotspolypol**). Velotec kann höchstens 15 Mengeneinheiten (ME) herstellen und produziert zurzeit 6 ME. Lohnt es sich, die Menge zu erhöhen? Dafür kommt es darauf an, wie stark Erlös und Kosten bei einer weiteren ME steigen, also auf die Ableitungen. Links stehen die Erlösfunktion $E$ und die Kostenfunktion $K$ in Geldeinheiten (GE), rechts ihre Ableitungen $E'$ und $K'$ in GE/ME.

<div style="display:flex; gap:6mm">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"80*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":11, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"0.5*x^3-4.5*x^2+20*x+350", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":11, "beschriftung_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="GE"
   xmin=0
   xmax=15
   ymin=0
   ymax=1400
%}
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"E′(x)", "term":"80", "beschreibung":"Ableitung der Erlösfunktion", "color":"#2ca02c", "beschriftung_x":3, "beschriftung_seite":"oben"},
    {"name":"K′(x)", "term":"1.5*x^2-9*x+20", "beschreibung":"Ableitung der Kostenfunktion", "color":"#d62728", "beschriftung_x":12.5, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=15
   ymin=0
   ymax=240
%}
</div>
</div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Was weißt du über den Graphen einer Funktion $f$ und den ihrer Ableitung $f'$? Verbinde.

<table class="ab-zuordnung">
<tr><td>Graph von $f$ steigt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'$ ist konstant</td></tr>
<tr><td>Hochpunkt von $f$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Hoch- oder Tiefpunkt von $f'$</td></tr>
<tr><td>Wendepunkt von $f$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$f'(x)&gt;0$</td></tr>
<tr><td>Graph von $f$ ist eine Gerade&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Nullstelle von $f'$, Wechsel von $+$ nach $-$</td></tr>
</table>

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Jede weitere ME bringt Velotec 80 GE zusätzlichen Erlös.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Rechts schneiden sich die Graphen bei 10 ME. Dort sind Erlös und Kosten gleich groß.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 6 ME steigt der Erlös stärker als die Kosten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Graph von $f$ | Ableitung $f'$ |
|---|---|
| steigt | $f'(x)>0$ |
| Hochpunkt | Nullstelle von $f'$ mit Wechsel von $+$ nach $-$ |
| Wendepunkt | Hoch- oder Tiefpunkt von $f'$ |
| Gerade | $f'$ ist konstant |

b)

1. Richtig: $E'(x)=80$ GE/ME gilt für jede Menge.
2. Falsch: Bei 10 ME sind die Steigungen von $E$ und $K$ gleich. Der Erlös beträgt dort 800 GE, die Kosten betragen nur 600 GE.
3. Richtig: $E'(6)=80$ GE/ME ist größer als $K'(6)=20$ GE/ME.
</div>
</section>

<div class="ab-info" markdown="1">
Die Ableitungen der ökonomischen Funktionen heißen **Grenzfunktionen**. Sie geben an, um wie viel sich eine Größe ungefähr ändert, wenn die Menge um eine ME steigt. Grenzgrößen werden wie Preise in GE/ME angegeben.

- **Grenzerlös** $E'(x)$: zusätzlicher Erlös durch eine weitere ME
- **Grenzkosten** $K'(x)$: zusätzliche Kosten durch eine weitere ME
- **Grenzgewinn** $G'(x)=E'(x)-K'(x)$: Änderung des Gewinns durch eine weitere ME

Bringt eine weitere ME mehr Erlös, als sie kostet, lohnt sie sich. Im **Angebotsmonopol** gibt es nur einen Anbieter. Um mehr zu verkaufen, muss er den Preis für alle Stücke senken. Deshalb fällt dort der Graph von $E'$.

Wie hoch der Gewinn ist und wo **Gewinnschwelle** und **Gewinngrenze** liegen (Anfang und Ende der Gewinnzone), lässt sich an Grenzfunktionen nicht ablesen. Dafür braucht man $E$, $K$ oder $G$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Marktpreis $p$ (Polypol):** konstanter Wert von $E'$
- **erlösmaximale Menge $x_{Emax}$ (Monopol):** Nullstelle von $E'$
- **Übergang vom degressiven zum progressiven Kostenwachstum $x_w$:** $x$-Koordinate des Tiefpunkts von $K'$; seine $y$-Koordinate sind die minimalen Grenzkosten.
- **gewinnmaximale Menge $x_{Gmax}$:** Stelle, an der $K'$ von unten nach oben durch $E'$ läuft, bzw. Nullstelle von $G'$ mit Vorzeichenwechsel von $+$ nach $-$
- **Grenzgewinn an einer Stelle:** $E'(x)-K'(x)$ bzw. Wert von $G'$. Liegt $E'$ über $K'$, ist er positiv und der Gewinn steigt. Liegt $E'$ unter $K'$, ist er negativ und der Gewinn fällt.
- **stärkster Gewinnanstieg:** $x$-Koordinate des Hochpunkts von $G'$
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Velotec GmbH bietet als einziges Unternehmen einen faltbaren Lastenanhänger an. Die Diagramme zeigen dazu links Erlös $E$ und Kosten $K$ (in GE), rechts Grenzerlös $E'$ und Grenzkosten $K'$ (in GE/ME), jeweils in Abhängigkeit von der Menge $x$ (in ME).

<div style="display:flex; gap:6mm">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"-10*x^2+200*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":6, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"0.5*x^3-7.5*x^2+64*x+260", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":10, "beschriftung_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="GE"
   xmin=0
   xmax=14
   ymin=0
   ymax=1200
%}
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[
    {"name":"E′(x)", "term":"-20*x+200", "beschreibung":"Grenzerlösfunktion", "color":"#2ca02c", "beschriftung_x":2, "beschriftung_seite":"rechts"},
    {"name":"K′(x)", "term":"1.5*x^2-15*x+64", "beschreibung":"Grenzkostenfunktion", "color":"#d62728", "beschriftung_x":12, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=14
   ymin=-80
   ymax=200
%}
</div>
</div>

a) Zeichne bei $x=4$, $x=8$ und $x=10$ in beiden Diagrammen die senkrechte Strecke zwischen den Graphen ein, soweit es eine gibt. Lies rechts ab und ergänze die Tabelle.

| Menge in ME | $4$ | $8$ | $10$ |
|---|---|---|---|
| Grenzerlös in GE/ME | | | |
| Grenzkosten in GE/ME | | | |
| Grenzgewinn in GE/ME | | | |
| Der Gewinn steigt, fällt oder ist maximal. | | | |
{: .ab-ausfuelltabelle}

b) Was fällt dir bei 8 ME auf, wenn du beide Diagramme vergleichst? Erkläre den Zusammenhang.

<div class="ab-raum" style="--zeilen:3"></div>

c) Lies im rechten Diagramm die Nullstelle von $E'$ und die $x$-Koordinate des Tiefpunkts von $K'$ ab. Welche besonderen Punkte haben die Graphen von $E$ und $K$ an diesen Stellen, und was bedeuten sie für Velotec?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Menge in ME | $4$ | $8$ | $10$ |
|---|---|---|---|
| Grenzerlös in GE/ME | $120$ | $40$ | $0$ |
| Grenzkosten in GE/ME | $28$ | $40$ | $64$ |
| Grenzgewinn in GE/ME | $92$ | $0$ | $-64$ |
| Der Gewinn … | steigt | ist maximal | fällt |

Im rechten Diagramm gibt es bei 8 ME keine Strecke, weil sich die Graphen dort schneiden.

b) Links ist die Strecke zwischen $E$ und $K$ bei 8 ME am längsten: Der Gewinn ist maximal. Rechts schneiden sich die Graphen: Erlös und Kosten steigen dort gleich stark, der Gewinn nimmt nicht mehr zu. Bei kleineren Mengen steigt der Erlös stärker als die Kosten, bei größeren ist es umgekehrt.

c) $E'$ hat die Nullstelle $10$. Dort hat der Graph von $E$ seinen Hochpunkt: Die erlösmaximale Menge beträgt 10 ME. Der Tiefpunkt von $K'$ liegt bei $x=5$. Dort hat der Graph von $K$ seinen Wendepunkt: Bei 5 ME geht das degressive in progressives Kostenwachstum über.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="1,1,1,1,1" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) Abgelesen: $E'(9{,}6)=13{,}7$ und $K'(9{,}6)=3{,}9$. Der Grenzgewinn beträgt 9,8 GE/ME.

b) $E'$ hat die Nullstelle $26{,}1$. Die erlösmaximale Menge beträgt 26,1 ME.

c) Der Tiefpunkt von $K'$ ist $(11{,}8\mid 3{,}6)$. Die minimalen Grenzkosten betragen 3,6 GE/ME.

d) Aus dem Tiefpunkt in c) folgt: Der Übergang liegt bei 11,8 ME.

e) $K'$ läuft bei $x=18{,}5$ von unten nach oben durch $E'$. Die gewinnmaximale Menge beträgt 18,5 ME.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="1,1,1,1,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) Der Hochpunkt von $G'$ ist $(6\mid 28{,}7)$. Der maximale Grenzgewinn beträgt 28,7 GE/ME.

b) Aus dem Hochpunkt in a) folgt: Der Gewinn steigt bei 6 ME am stärksten.

c) $G'$ hat bei $x=12{,}4$ eine Nullstelle mit Vorzeichenwechsel von $+$ nach $-$. Die gewinnmaximale Menge beträgt 12,4 ME.

d) Am Graphen liest man $G'(5{,}3)=28{,}3$ ab. Der Grenzgewinn beträgt 28,3 GE/ME.

e) Bei 14 ME liegt der Graph von $G'$ unterhalb der $x$-Achse. Der Gewinn fällt.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Sägewerk verkauft Holzpellets zum Marktpreis. Das Diagramm zeigt die Graphen der Grenzerlösfunktion $E'$ und der Grenzkostenfunktion $K'$ (in GE/ME) in Abhängigkeit von der Menge $x$ (in ME).

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[
    {"name":"E′(x)", "term":"60", "beschreibung":"Grenzerlösfunktion", "color":"#2ca02c", "beschriftung_x":2.5, "beschriftung_seite":"oben"},
    {"name":"K′(x)", "term":"x^2-10*x+36", "beschreibung":"Grenzkostenfunktion", "color":"#d62728", "beschriftung_x":13, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=14
   ymin=-40
   ymax=100
%}
</div>

a) Gib den Marktpreis und die minimalen Grenzkosten an.

<div class="ab-raum" style="--zeilen:1"></div>

b) Bestimme den Grenzgewinn bei 0 ME, 5 ME, 12 ME und 14 ME. Zeichne damit den Graphen der Grenzgewinnfunktion $G'$ ein.

<div class="ab-raum" style="--zeilen:2"></div>

c) Bei welcher Menge steigt der Gewinn am stärksten, bei welcher ist er maximal? Gib jeweils an, woran du das am Graphen von $G'$ erkennst.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $E'$ ist konstant bei $60$, der Marktpreis beträgt 60 GE/ME. Der Tiefpunkt von $K'$ ist $(5\mid 11)$, die minimalen Grenzkosten betragen 11 GE/ME.

b) Der Grenzgewinn ist $E'(x)-K'(x)$:

| Menge in ME | $0$ | $5$ | $12$ | $14$ |
|---|---|---|---|---|
| Grenzgewinn in GE/ME | $60-36=24$ | $60-11=49$ | $60-60=0$ | $60-92=-32$ |

{% include graph.html
   funktionen='[
    {"name":"E′(x)", "term":"60", "beschreibung":"Grenzerlösfunktion", "color":"#2ca02c", "beschriftung_x":2.5, "beschriftung_seite":"oben"},
    {"name":"K′(x)", "term":"x^2-10*x+36", "beschreibung":"Grenzkostenfunktion", "color":"#d62728", "beschriftung_x":13, "beschriftung_seite":"links"},
    {"name":"G′(x)", "term":"-x^2+10*x+24", "beschreibung":"Grenzgewinnfunktion", "color":"#1f77b4", "beschriftung_x":12.8, "beschriftung_seite":"links_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=14
   ymin=-40
   ymax=100
%}

c) Der Gewinn steigt bei 5 ME am stärksten, dort hat der Graph von $G'$ seinen Hochpunkt. Er ist bei 12 ME maximal, dort hat $G'$ eine Nullstelle mit Vorzeichenwechsel von $+$ nach $-$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,2,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man am Ergebnis für 6 ME erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Eine Ziegelei verkauft ihre Dachziegel zum Marktpreis. Das Diagramm zeigt die Graphen der Grenzerlösfunktion $E'$ und der Grenzkostenfunktion $K'$ (in GE/ME) in Abhängigkeit von der Menge $x$ (in ME). Sie schneiden sich an zwei Stellen.

{% include graph.html
   funktionen='[
    {"name":"E′(x)", "term":"40", "beschreibung":"Grenzerlösfunktion", "color":"#2ca02c", "beschriftung_x":6, "beschriftung_seite":"oben"},
    {"name":"K′(x)", "term":"1.5*x^2-18*x+70", "beschreibung":"Grenzkostenfunktion", "color":"#d62728", "beschriftung_x":11.5, "beschriftung_seite":"links"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=13
   ymin=0
   ymax=100
%}

a) Beschreibe, wie sich der Gewinn mit zunehmender Menge verändert. Entscheide damit, welche Bedeutung die beiden Schnittstellen haben.

<div class="ab-raum" style="--zeilen:4"></div>

b) „Bei 10 ME macht die Ziegelei auf jeden Fall Gewinn.“ Nimm Stellung und gehe dabei auf die Fixkosten ein.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Von 0 ME bis 2 ME liegt $K'$ über $E'$: Der Grenzgewinn ist negativ, der Gewinn fällt. Von 2 ME bis 10 ME liegt $K'$ unter $E'$, der Gewinn steigt. Ab 10 ME fällt er wieder. Bei 2 ME hat der Gewinn also ein lokales Minimum, bei 10 ME liegt die gewinnmaximale Menge.

b) Die Aussage lässt sich mit diesem Diagramm nicht begründen. Die Grenzfunktionen zeigen nur, wie sich der Gewinn ändert, nicht wie hoch er ist. Dafür fehlen die Fixkosten: Sie fallen beim Ableiten weg. Sind sie hoch genug, macht die Ziegelei auch bei 10 ME Verlust.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,4,9" data-titel="Abschlusscheck"></div>
</section>
