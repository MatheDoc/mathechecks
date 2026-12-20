---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Graph der Ableitung einer Produktlebenszyklusfunktion interpretieren"
check_id: analysis__produktlebenszyklus__02
gebiet: analysis
lernbereich: produktlebenszyklus
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/produktlebenszyklus/arbeitsblatt/02-kennzahlen-graphisch-ableitung.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller bringt eine neue Spielkonsole auf den Markt. Die Marketingabteilung erwartet den monatlichen Absatz

$$
a(t)=(t^2+t-4)e^{-0{,}25t}+4
$$

Dabei ist $t$ die Zeit in Monaten seit der Markteinführung und $a(t)$ der Absatz in Mengeneinheiten pro Monat (ME/Monat); 1 ME entspricht 1 000 Konsolen. Das obere Diagramm zeigt den Graphen von $a$, das untere den Graphen der Ableitungsfunktion $a'$ mit $a'(t)=(-0{,}25t^2+1{,}75t+2)e^{-0{,}25t}$.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":20, "beschriftung_seite":"oben"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=24
   ymin=0
   ymax=14
   xdtick=2
   ydtick=2
%}

{% include graph.html
   funktionen='[
    {"name":"a\u2032(t)", "term":"(-0.25*x^2+1.75*x+2)*exp(-0.25*x)", "beschreibung":"Änderungsrate des monatlichen Absatzes", "color":"#d62728", "beschriftung_x":20, "beschriftung_seite":"oben"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="a′(t) in ME/Monat pro Monat"
   xmin=0
   xmax=24
   ymin=-1
   ymax=3
   xdtick=2
   ydtick=0.5
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für $0&lt;t&lt;8$ liegt der Graph von $a'$ oberhalb der $t$-Achse. In dieser Zeit steigt der Graph von $a$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wo der Graph von $a$ eine waagrechte Tangente hat, hat der Graph von $a'$ eine Nullstelle.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Graph von $a'$ ist nach ca. 1,5 Monaten am höchsten. Dann ist auch der monatliche Absatz am höchsten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach 18 Monaten steigt der Graph von $a'$. Also nimmt der monatliche Absatz dort wieder zu.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Am unteren Graphen liest man $a'(2)\approx 2{,}7$ ab. Was bedeutet das? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">Nach 2 Monaten werden ca. 2 700 Konsolen pro Monat verkauft.</span><span class="ab-kreuz">In den ersten 2 Monaten werden insgesamt ca. 2 700 Konsolen verkauft.</span><span class="ab-kreuz">Nach 2 Monaten wächst der monatliche Absatz um ca. 2,7 ME/Monat pro Monat.</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Wo $a'(t)>0$ gilt, hat der Graph von $a$ eine positive Steigung.
2. Richtig: $a'(t)$ ist die Steigung des Graphen von $a$; eine waagrechte Tangente hat die Steigung 0.
3. Falsch: Der Graph von $a$ steigt nach 1,5 Monaten noch (sogar am stärksten). Am höchsten ist der Absatz erst nach 8 Monaten, wo $a'$ die Nullstelle hat.
4. Falsch: $a'(18)$ ist negativ, der Graph von $a$ fällt dort. Der monatliche Absatz nimmt weiter ab, nur immer langsamer.

b) Nach 2 Monaten wächst der monatliche Absatz um ca. 2,7 ME/Monat pro Monat. Der Absatz selbst beträgt dann nur ca. 5,2 ME/Monat, wie der obere Graph zeigt.
</div>
</section>

<div class="ab-info" markdown="1">
Die Ableitung $a'(t)$ ist die momentane **Änderungsrate** des monatlichen Absatzes. Ihre Einheit ist ME/Monat pro Monat: $a'(t)$ gibt an, um wie viel ME/Monat der monatliche Absatz zum Zeitpunkt $t$ je Monat zu- oder abnimmt. Zugleich ist $a'(t)$ die Steigung des Graphen von $a$; je steiler der Graph von $a$ steigt, desto größer ist $a'(t)$. Der Graph von $a'$ zeigt also, *wie schnell* sich der Absatz ändert, aber nicht, *wie hoch* er ist. In vielen Aufgaben ist nur der Graph von $a'$ gegeben, und man liest an ihm ab, was sich über die Entwicklung des Absatzes sagen lässt.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Änderungsrate zum Zeitpunkt $t_0$:** Funktionswert $a'(t_0)$ ablesen, Einheit ME/Monat pro Monat.
- **Absatz nimmt zu bzw. ab:** $a'(t)>0$ bzw. $a'(t)<0$, also Graph von $a'$ oberhalb bzw. unterhalb der $t$-Achse. Ob der Graph von $a'$ dort steigt oder fällt, sagt nur, ob die Zu- bzw. Abnahme stärker oder schwächer wird.
- **Zeitpunkt des höchsten Absatzes:** Nullstelle von $a'$ mit Vorzeichenwechsel von $+$ nach $-$.
- **Stärkster Anstieg bzw. Rückgang:** Hoch- bzw. Tiefpunkt von $a'$. **Randstellen beachten:** Ist $a'$ bei $t=0$ am größten, steigt der Absatz bei der Markteinführung am stärksten.
- **Umsatz:** Für $u'$ gilt dasselbe, Einheit GE/Jahr pro Jahr.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>
Ein Hersteller bringt ein neues Modell einer Wärmepumpe auf den Markt. Die Funktion $u$ beschreibt den jährlichen Umsatz mit der Wärmepumpe in GE/Jahr ($t$ in Jahren seit der Markteinführung). Das Diagramm zeigt den Graphen der Ableitungsfunktion $u'$.

{% include graph.html
   funktionen='[
    {"name":"u\u2032(t)", "term":"0.6*x*(5-x)*exp(-0.3*x)", "beschreibung":"Änderungsrate des jährlichen Umsatzes", "color":"#d62728", "beschriftung_x":17, "beschriftung_seite":"unten"}
   ]'
   xachse="Zeit t in Jahren"
   yachse="u′(t) in GE/Jahr pro Jahr"
   xmin=0
   xmax=20
   ymin=-2
   ymax=2.5
   xdtick=2
   ydtick=0.5
%}

Vervollständige die Tabelle.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:30%">Frage</th><th style="width:35%">Merkmal des Graphen von $u'$</th><th style="width:35%">Ergebnis</th></tr></thead>
<tbody>
<tr><td>Nimmt der Umsatz nach 4 Jahren zu oder ab, und wie schnell?</td><td>$u'(4)\approx 0{,}7&gt;0$: Graph oberhalb der $t$-Achse</td><td>Der Umsatz nimmt zu, um ca. 0,7 GE/Jahr pro Jahr.</td></tr>
<tr><td>Zeitpunkt des höchsten Umsatzes</td><td>Nullstelle mit Vorzeichenwechsel von $\luecke[15mm]$ nach $\luecke[15mm]$ bei $t=\luecke[15mm]$</td><td>nach $\luecke[15mm]$ Jahren</td></tr>
<tr><td>Zeitpunkt des stärksten Anstiegs</td><td></td><td></td></tr>
<tr><td>Zeitpunkt des stärksten Rückgangs</td><td></td><td></td></tr>
<tr><td>Nimmt der Umsatz nach 13 Jahren zu oder ab?</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | Merkmal des Graphen von $u'$ | Ergebnis |
|---|---|---|
| Zeitpunkt des höchsten Umsatzes | Nullstelle mit Vorzeichenwechsel von $+$ nach $-$ bei $t=5$ | nach 5 Jahren |
| Zeitpunkt des stärksten Anstiegs | Hochpunkt von $u'$ bei ca. $(1{,}7\mid 2{,}0)$ | nach ca. 1,7 Jahren |
| Zeitpunkt des stärksten Rückgangs | Tiefpunkt von $u'$ bei ca. $(10\mid -1{,}5)$ | nach ca. 10 Jahren |
| Nimmt der Umsatz nach 13 Jahren zu oder ab? | $u'(13)\approx -1{,}3&lt;0$: Graph unterhalb der $t$-Achse (er steigt dort zwar, das zählt aber nicht) | Der Umsatz nimmt ab, aber immer langsamer. |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="10" data-raum="1,1,1,0,1" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
a) Nullstelle von $a'$ mit Vorzeichenwechsel von $+$ nach $-$: nach ca. 5,3 Monaten

b) $a'(1{,}9)\approx 2{,}0$ ME/Monat pro Monat

c) $a'$ hat keinen Hochpunkt und fällt von Anfang an; der größte Wert ist $a'(0)=3$ am Rand: bei der Markteinführung

d) $a'(9)\approx -0{,}7&lt;0$: Der Absatz nimmt ab.

e) Tiefpunkt von $a'$ bei ca. $(9{,}9\mid -0{,}7)$: nach ca. 9,9 Monaten

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Ein Hersteller plant einen neuen Akku-Staubsauger. Die Marketingabteilung erwartet für den monatlichen Absatz $a(t)$ in ME/Monat ($t$ in Monaten seit der Markteinführung) folgende Entwicklung:

- Bei der Markteinführung ist die Änderungsrate des Absatzes null.
- Am stärksten steigt der Absatz nach 2 Monaten, und zwar um 3 ME/Monat pro Monat.
- Nach 6 Monaten erreicht der Absatz seinen höchsten Wert.
- Am stärksten geht der Absatz nach 12 Monaten zurück, um ca. 2,2 ME/Monat pro Monat.
- Danach ändert sich der Absatz immer weniger.

<div class="ab-zeichnen" markdown="1">
{% include graph.html
   funktionen='[]'
   titel="Änderungsrate des Absatzes des Akku-Staubsaugers"
   xachse="Zeit t in Monaten"
   yachse="a′(t) in ME/Monat pro Monat"
   xmin=0
   xmax=24
   ymin=-3
   ymax=4
   xdtick=2
   ydtick=1
%}
</div>

a) Skizziere einen möglichen Graphen der Ableitungsfunktion $a'$ in das Diagramm.

b) Gib den Zeitraum an, in dem der Absatz steigt, aber immer langsamer.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Ein möglicher Graph: Er beginnt im Ursprung, hat den Hochpunkt $(2\mid 3)$, schneidet die $t$-Achse bei $t=6$ von oben nach unten, hat den Tiefpunkt bei ca. $(12\mid -2{,}2)$ und nähert sich danach von unten der $t$-Achse.

{% include graph.html
   funktionen='[
    {"name":"a\u2032(t)", "term":"0.6182705*x*(6-x)*exp(-0.25*x)", "beschreibung":"mögliche Änderungsrate", "color":"#d62728", "beschriftung_x":20, "beschriftung_seite":"unten"}
   ]'
   titel="Änderungsrate des Absatzes des Akku-Staubsaugers"
   xachse="Zeit t in Monaten"
   yachse="a′(t) in ME/Monat pro Monat"
   xmin=0
   xmax=24
   ymin=-3
   ymax=4
   xdtick=2
   ydtick=1
%}

b) Von 2 bis 6 Monaten: Dort ist $a'(t)>0$, der Absatz steigt also, und $a'$ fällt, der Anstieg wird also immer schwächer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,2,2" data-titel="Aufgabe 5" data-zusatz="Begründe ohne Ablesen: Warum können der stärkste Anstieg und der höchste Absatz nie zum selben Zeitpunkt sein?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Hersteller bringt eine Spielzeugdrohne auf den Markt. Nach der ersten Verkaufswelle startet er eine Werbekampagne. Das Diagramm zeigt den Graphen der Ableitungsfunktion $a'$ des monatlichen Absatzes $a$ der Drohne ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat).

{% include graph.html
   funktionen='[
    {"name":"a\u2032(t)", "term":"0.05*(x-3)^2*(9-x)*exp(-0.2*x)", "beschreibung":"Änderungsrate des monatlichen Absatzes", "color":"#d62728", "beschriftung_x":26, "beschriftung_seite":"unten"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="a′(t) in ME/Monat pro Monat"
   xmin=0
   xmax=30
   ymin=-3.5
   ymax=4.5
   xdtick=3
   ydtick=1
%}

a) Ein Mitarbeiter behauptet: „Weil $a'(3)=0$ gilt, ist der monatliche Absatz nach 3 Monaten am höchsten.“ Nimm Stellung.

<div class="ab-raum" style="--zeilen:3"></div>

b) Beschreibe, wie sich der monatliche Absatz im ersten Jahr entwickelt, und gib den Zeitpunkt des höchsten Absatzes an.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Die Behauptung ist falsch. Der Graph von $a'$ berührt die $t$-Achse bei $t=3$ nur, ohne Vorzeichenwechsel: Davor und danach ist $a'(t)>0$, der Absatz steigt also weiter. Bei $t=3$ hat $a$ kein Extremum, sondern einen Sattelpunkt.

b) Von 0 bis 3 Monaten steigt der Absatz, aber immer langsamer ($a'>0$, $a'$ fällt). Nach 3 Monaten ändert er sich einen Moment lang nicht. Danach steigt er wieder schneller, bis ca. 6,4 Monate (Hochpunkt von $a'$), dann wieder langsamer. Nach 9 Monaten wechselt $a'$ das Vorzeichen von $+$ nach $-$: Dann ist der Absatz am höchsten. Danach sinkt er, im Rest des ersten Jahres immer schneller.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an. $u(t)$ ist der jährliche Umsatz eines Produkts nach $t$ Jahren.

<div data-ab-test="0,2,5,7,9" data-titel="Abschlusscheck"></div>
</section>
