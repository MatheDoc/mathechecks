---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Kostenkennzahlen graphisch bestimmen"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__03
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/03-kennzahlen-graphisch-k3.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Hundeanhänger für Fahrräder her. Gerechnet wird in Mengeneinheiten (ME) und Geldeinheiten (GE). Die Gesamtkosten $K(x)$ verlaufen **ertragsgesetzlich**: Sie steigen erst immer langsamer (degressiv), dann immer schneller (progressiv). Für Entscheidungen über Preis und Menge betrachtet das Controlling drei weitere Funktionen:

- **Grenzkosten** $K'(x)$: ungefährer Kostenzuwachs für eine zusätzliche ME
- **Stückkosten** $k(x)=\frac{K(x)}{x}$: Gesamtkosten pro ME
- **variable Stückkosten** $k_v(x)$: Kosten pro ME ohne die Fixkosten

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"0.8*x^2-16*x+100", "beschreibung":"Grenzkostenfunktion", "beschriftung_x":24, "beschriftung_seite":"links"},
    {"name":"k(x)", "term":"0.2666667*x^2-8*x+100+1066.6667/x", "beschreibung":"Stückkostenfunktion", "beschriftung_x":9, "beschriftung_seite":"rechts"},
    {"name":"k<sub>v</sub>(x)", "term":"0.2666667*x^2-8*x+100", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":27, "beschriftung_seite":"rechts_unten"}
   ]'
   titel="Kosten der Hundeanhänger"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=30
   ymin=0
   ymax=200
   xdtick=5
   ydtick=20
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Werden 10 ME hergestellt, kostet eine ME im Durchschnitt etwa 150 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K'(10)=20$ bedeutet: 10 ME kosten zusammen 20 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $k$ liegt über dem von $k_v$, weil $k$ auch die Fixkosten enthält.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zwischen 0 ME und 10 ME sinken die Gesamtkosten $K$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $k(10)\approx 150$ sind die Gesamtkosten pro ME.
2. Falsch: Bei 10 ME kostet eine zusätzliche ME ungefähr 20 GE. Zusammen kosten 10 ME etwa $10\cdot 150=1\,500$ GE.
3. Richtig: Der Abstand der beiden Graphen entspricht den Fixkosten pro ME.
4. Falsch: Dort sinken nur die Grenzkosten. Sie bleiben positiv, die Gesamtkosten steigen also weiter, aber immer langsamer.
</div>
</section>

<div class="ab-info" markdown="1">
Aus den drei Funktionen ergeben sich die **Kostenkennzahlen**:

| Kennzahl | Bedeutung |
|---|---|
| Übergang vom degressiven zum progressiven Kostenanstieg $x_w$ | Menge, ab der die Gesamtkosten immer schneller steigen (Wendestelle von $K$) |
| Betriebsminimum $BM$ | Menge mit den geringsten variablen Stückkosten |
| kurzfristige Preisuntergrenze $KPU$ | geringste variable Stückkosten |
| Betriebsoptimum $BO$ | Menge mit den geringsten Stückkosten |
| langfristige Preisuntergrenze $LPU$ | geringste Stückkosten |

Die Preisuntergrenzen zeigen, ob sich die Produktion bei einem bestimmten Marktpreis lohnt. Die Fixkosten fallen kurzfristig ohnehin an, auch wenn nichts hergestellt wird. Deshalb genügt vorübergehend ein Preis, der die variablen Stückkosten deckt. Auf Dauer muss der Preis alle Kosten decken, sonst macht das Unternehmen Verlust.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Graphen zuordnen:** $k$ kommt für kleine $x$ steil von oben und liegt immer über $k_v$. $K'$ und $k_v$ beginnen auf der $y$-Achse im selben Punkt, $K'$ fällt zuerst steiler und steigt später steiler.
- **Tiefpunkt von $K'$:** Der $x$-Wert ist $x_w$.
- **Tiefpunkt von $k_v$:** Der $x$-Wert ist $BM$, der $y$-Wert ist $KPU$.
- **Tiefpunkt von $k$:** Der $x$-Wert ist $BO$, der $y$-Wert ist $LPU$.
- **Schnittpunkte nutzen:** $K'$ schneidet $k_v$ und $k$ in deren Tiefpunkten. Verläuft ein Graph dort sehr flach, lässt sich der Schnittpunkt genauer ablesen.
- **Einheiten:** $x$-Werte sind Mengen in ME, $y$-Werte Beträge in GE/ME.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Graphen der Grenzkosten $K'$, der Stückkosten $k$ und der variablen Stückkosten $k_v$ eines Unternehmens. Die Graphen sind nicht beschriftet, die Achsen nicht skaliert.

{% include graph.html
   funktionen='[
    {"name":"①", "term":"0.25*x^2-3*x+20", "beschreibung":"Graph 1", "beschriftung_x":13, "beschriftung_seite":"rechts_unten"},
    {"name":"②", "term":"0.75*x^2-6*x+20", "beschreibung":"Graph 2", "beschriftung_x":11, "beschriftung_seite":"links"},
    {"name":"③", "term":"0.25*x^2-3*x+20+121.5/x", "beschreibung":"Graph 3", "beschriftung_x":3.5, "beschriftung_seite":"rechts"}
   ]'
   punkte='[
    {"x":4,"y":8,"text":"P","label":"P","label_seite":"unten"},
    {"x":6,"y":11,"text":"Q","label":"Q","label_seite":"rechts_unten"},
    {"x":9,"y":26.75,"text":"R","label":"R","label_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=14
   ymin=0
   ymax=60
   xdtick=1000
   ydtick=1000
%}

a) Ordne die Funktionen zu:&nbsp; ① <span class="ab-luecke"></span>&nbsp; ② <span class="ab-luecke"></span>&nbsp; ③ <span class="ab-luecke"></span>

b) Vervollständige die Tabelle. Nicht jeder Wert ist eine Kostenkennzahl; setze dort einen Strich.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:13%">Punkt</th><th style="width:29%">Tiefpunkt des Graphen von …</th><th style="width:29%">Kennzahl am $x$-Wert</th><th style="width:29%">Kennzahl am $y$-Wert</th></tr></thead>
<tbody>
<tr><td style="width:13%; height:10mm">$P$</td><td></td><td></td><td></td></tr>
<tr><td style="width:13%; height:10mm">$Q$</td><td></td><td></td><td></td></tr>
<tr><td style="width:13%; height:10mm">$R$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) ① $k_v$, ② $K'$, ③ $k$

b)

| Punkt | Tiefpunkt des Graphen von … | Kennzahl am $x$-Wert | Kennzahl am $y$-Wert |
|---|---|---|---|
| $P$ | $K'$ | Übergang $x_w$ | – (geringste Grenzkosten) |
| $Q$ | $k_v$ | Betriebsminimum $BM$ | kurzfristige Preisuntergrenze $KPU$ |
| $R$ | $k$ | Betriebsoptimum $BO$ | langfristige Preisuntergrenze $LPU$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Das Diagramm zeigt für die Hundeanhänger der Velotec GmbH die Grenzkosten $K'$, die Stückkosten $k$ und die variablen Stückkosten $k_v$ ($x$ in ME, Kosten in GE/ME).

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"0.8*x^2-16*x+100", "beschreibung":"Grenzkostenfunktion", "beschriftung_x":24, "beschriftung_seite":"links"},
    {"name":"k(x)", "term":"0.2666667*x^2-8*x+100+1066.6667/x", "beschreibung":"Stückkostenfunktion", "beschriftung_x":9, "beschriftung_seite":"rechts"},
    {"name":"k<sub>v</sub>(x)", "term":"0.2666667*x^2-8*x+100", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":27, "beschriftung_seite":"rechts_unten"}
   ]'
   titel="Kosten der Hundeanhänger"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=30
   ymin=0
   ymax=200
   xdtick=5
   ydtick=20
%}

a) Vervollständige die Lösung.

- **Übergang vom degressiven zum progressiven Kostenanstieg:** Der Tiefpunkt von $K'$ liegt bei $x=\luecke[15mm]$, also $x_w=\luecke[15mm]$ ME.
- **Betriebsminimum und kurzfristige Preisuntergrenze:** Der Tiefpunkt von $\luecke[15mm]$ liegt bei $(\luecke[15mm]\mid\luecke[15mm])$, also $BM=\luecke[15mm]$ ME und $KPU=\luecke[15mm]$ GE/ME.
- **Betriebsoptimum und langfristige Preisuntergrenze:** Der Tiefpunkt von $\luecke[15mm]$ liegt bei $(\luecke[15mm]\mid\luecke[15mm])$, also $\luecke[40mm]$ und $\luecke[45mm]$.

b) Der Marktpreis für Hundeanhänger sinkt auf 60 GE/ME. Zeichne ihn als waagerechte Gerade in das Diagramm ein. Soll Velotec kurzfristig weiterproduzieren? Und auf Dauer? Begründe mit den Preisuntergrenzen.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

- Übergang: Tiefpunkt von $K'$ bei $x=10$, also $x_w=10$ ME.
- Tiefpunkt von $k_v$ bei $(15\mid 40)$, also $BM=15$ ME und $KPU=40$ GE/ME.
- Tiefpunkt von $k$ bei $(20\mid 100)$, also $BO=20$ ME und $LPU=100$ GE/ME.

b) Die Gerade verläuft auf der Höhe 60 zwischen den Tiefpunkten von $k_v$ und $k$.

- Kurzfristig ja: Der Preis liegt über der kurzfristigen Preisuntergrenze (60 > 40). Er deckt z. B. bei 15 ME die variablen Stückkosten und einen Teil der Fixkosten.
- Auf Dauer nein: Der Preis liegt unter der langfristigen Preisuntergrenze (60 < 100). Bei keiner Menge sind alle Kosten gedeckt, Velotec macht Verlust.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) Der Tiefpunkt von $k_v$ liegt etwa bei $(12\mid 34)$. Das Betriebsminimum beträgt etwa 12 ME.

b) Der Tiefpunkt von $k$ liegt etwa bei $(15\mid 46)$. Die langfristige Preisuntergrenze beträgt etwa 46 GE/ME.

c) Der Tiefpunkt von $K'$ liegt bei $x\approx 8$. Der Übergang liegt bei etwa 8 ME.

d) Der $x$-Wert des Tiefpunkts von $k$ ist etwa 15. Das Betriebsoptimum beträgt etwa 15 ME.

e) Der $y$-Wert des Tiefpunkts von $k_v$ ist etwa 34. Die kurzfristige Preisuntergrenze beträgt etwa 34 GE/ME.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Eine Kerzenmanufaktur mit ertragsgesetzlichem Kostenverlauf kennt ihre Kostenkennzahlen ($x$ in ME, Kosten in GE/ME):

- Für sehr kleine Mengen ($x$ nahe 0) betragen die Grenzkosten und die variablen Stückkosten jeweils etwa 50 GE/ME.
- Der Übergang vom degressiven zum progressiven Kostenanstieg liegt bei 6 ME, die Grenzkosten betragen dort 10 GE/ME.
- Das Betriebsminimum liegt bei 9 ME, die kurzfristige Preisuntergrenze beträgt 20 GE/ME.
- Das Betriebsoptimum liegt bei 12 ME, die langfristige Preisuntergrenze beträgt 50 GE/ME.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel="Kosten der Kerzenmanufaktur"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=18
   ymin=0
   ymax=100
   xdtick=1
   ydtick=10
%}
</div>

a) Zeichne die Tiefpunkte der Graphen von $K'$, $k_v$ und $k$ in das Diagramm ein und beschrifte sie.

b) Skizziere die drei Graphen und beschrifte sie. Beachte, wo sie sich schneiden.

c) „Zwischen 9 ME und 12 ME sinken die Stückkosten, obwohl die variablen Stückkosten steigen.“ Stimmt das? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) und b) Tiefpunkte: $(6\mid 10)$ für $K'$, $(9\mid 20)$ für $k_v$, $(12\mid 50)$ für $k$. Der Graph von $K'$ verläuft durch alle drei Punkte. Ein möglicher Verlauf:

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"1.1111111*x^2-13.3333333*x+50", "beschreibung":"Grenzkostenfunktion", "beschriftung_x":14, "beschriftung_seite":"links"},
    {"name":"k(x)", "term":"0.3703704*x^2-6.6666667*x+50+320/x", "beschreibung":"Stückkostenfunktion", "beschriftung_x":5.5, "beschriftung_seite":"rechts"},
    {"name":"k<sub>v</sub>(x)", "term":"0.3703704*x^2-6.6666667*x+50", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":16, "beschriftung_seite":"rechts_unten"}
   ]'
   punkte='[
    {"x":6,"y":10,"text":"Tiefpunkt von K\u2032"},
    {"x":9,"y":20,"text":"Tiefpunkt von k_v"},
    {"x":12,"y":50,"text":"Tiefpunkt von k"}
   ]'
   titel="Kosten der Kerzenmanufaktur"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=18
   ymin=0
   ymax=100
   xdtick=1
   ydtick=10
%}

c) Ja. Rechts vom Betriebsminimum (9 ME) steigen die variablen Stückkosten, die Stückkosten sinken aber bis zum Betriebsoptimum (12 ME). Die Fixkosten verteilen sich auf immer mehr ME, und dieser Rückgang ist dort noch größer als der Anstieg der variablen Stückkosten.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man allein an den Ergebnissen erkennen können, dass etwas nicht stimmt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Gegeben sind die Stückkosten $k$ und die variablen Stückkosten $k_v$ zu einer ertragsgesetzlichen Kostenfunktion ($x$ in ME, Kosten in GE/ME).

a) Bei 40 ME liest man an den Graphen $k(40)=70$ und $k_v(40)=45$ ab. Bestimme daraus die Fixkosten in GE.

<div class="ab-raum" style="--zeilen:2"></div>

b) Links vom Betriebsminimum verläuft der Graph der Grenzkosten $K'$ immer unter dem von $k_v$. Begründe damit, dass das Betriebsoptimum immer größer ist als das Betriebsminimum.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Der Abstand der Graphen von $k$ und $k_v$ entspricht den Fixkosten pro ME. Bei 40 ME sind das $70-45=25$ GE/ME. Die Fixkosten betragen $25\cdot 40=1\,000$ GE.

b) Der Graph von $k$ liegt überall über dem von $k_v$. Links vom Betriebsminimum liegt $K'$ unter $k_v$ und damit erst recht unter $k$. Im Betriebsminimum ist $K'$ genauso groß wie $k_v$, also ebenfalls kleiner als $k$. Bis dorthin schneiden sich $K'$ und $k$ also nicht. Ihr Schnittpunkt, an dem das Betriebsoptimum liegt, muss rechts vom Betriebsminimum liegen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,9,3,5,6" data-titel="Abschlusscheck"></div>
</section>
