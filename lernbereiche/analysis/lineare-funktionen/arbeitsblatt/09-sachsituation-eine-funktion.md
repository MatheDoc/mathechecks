---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Sachsituationen modellieren"
check_id: analysis__lineare-funktionen__09
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/09-sachsituation-eine-funktion.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € für jede Stunde. Die Kosten einer Ausleihe von $t$ Stunden beschreibt die lineare Funktion $K(t)=3t+4$, $K(t)$ in €. Stammkunden können stattdessen eine Guthabenkarte kaufen: Sie wird mit 24 € aufgeladen, und für jede Stunde Ausleihe werden 3 € abgebucht.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze das Guthaben der Karte nach $t$ Stunden Ausleihe.

| $t$ in Stunden | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Guthaben in € | | | | | |
{: .ab-ausfuelltabelle}

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$K(5)=19$ bedeutet: Eine Ausleihe von 5 Stunden kostet 19 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Frage „Wie lange kann man für 22 € fahren?“ beantwortet man, indem man $K(22)$ berechnet.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Das Guthaben der Karte nimmt jede Stunde um denselben Betrag ab. Es hängt linear von der Ausleihdauer ab.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach 8 Stunden Ausleihe ist das Guthaben der Karte aufgebraucht.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| $t$ in Stunden | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Guthaben in € | $24$ | $21$ | $18$ | $15$ | $12$ |

b)

1. Richtig: $K(5)=3\cdot 5+4=19$. Gegeben ist die Dauer, gesucht der Preis.
2. Falsch: Gegeben ist der Preis, gesucht die Dauer. Man löst die Gleichung $3t+4=22$. Ihre Lösung $t=6$ bedeutet: Für 22 € kann man 6 Stunden fahren.
3. Richtig: Jede Stunde werden genau 3 € abgebucht, die Änderung pro Stunde ist immer gleich.
4. Richtig: $24:3=8$. Nach 8 Stunden sind alle 24 € abgebucht.
</div>
</section>

<div class="ab-info" markdown="1">
Ändert sich eine Größe gleichmäßig, etwa um 3 € je Stunde, lässt sie sich durch eine lineare Funktion $f(x)=mx+b$ beschreiben. In der Sachsituation haben beide Parameter eine feste Bedeutung:

- $m$ ist die **Änderungsrate**, die Änderung je Einheit von $x$. Nimmt die Größe ab, ist $m$ negativ.
- $b$ ist der **Startwert**, der Wert bei $x=0$.

| Situation | Änderungsrate $m$ | Startwert $b$ |
|---|---|---|
| Radwerk: 4 € Grundgebühr, 3 € je Stunde | $3$ (Preis je Stunde) | $4$ (Grundgebühr) |
| Guthabenkarte: 24 € Startguthaben, 3 € Abbuchung je Stunde | $-3$ (Abbuchung je Stunde) | $24$ (Startguthaben) |

Das Restguthaben der Karte nach $t$ Stunden beträgt also $R(t)=-3t+24$ in €. Nicht immer nennt der Text Startwert und Änderungsrate. Oft sind nur zwei Wertepaare bekannt, z. B. zwei Rechnungen; sie sind zwei Punkte des Graphen und legen die Gerade fest.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Vorüberlegung:** festhalten, wofür $x$ und $f(x)$ stehen, jeweils mit Einheit.
2. **Gleichung aufstellen:**
   - Startwert und Änderungsrate gegeben: $b$ und $m$ direkt aus dem Text ablesen.
   - Zwei Wertepaare gegeben: $m=\frac{y_2-y_1}{x_2-x_1}$, dann $b$ durch Einsetzen eines Wertepaars.
3. **Auswerten:** Wert zu gegebenem $x$: einsetzen. $x$ zu gegebenem Wert: Gleichung $f(x)=\text{Wert}$ lösen. Größe aufgebraucht: Nullstelle, $f(x)=0$.
4. **Antwort:** Ergebnis mit Einheit im Sachzusammenhang deuten und prüfen, ob es zur Situation passt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Übersetze jede Situation. Gib an, wofür $x$ steht (mit Einheit), und bestimme die Änderungsrate $m$ und den Startwert $b$ der linearen Funktion.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:46%">Situation</th><th style="width:26%">$x$ steht für</th><th style="width:14%">$m$</th><th style="width:14%">$b$</th></tr></thead>
<tbody>
<tr><td style="width:46%">Ein Handwerker berechnet 38 € je Arbeitsstunde und einmalig 45 € für die Anfahrt. $f(x)$: Rechnungsbetrag in €</td><td></td><td></td><td></td></tr>
<tr><td style="width:46%">Ein Tablet-Akku ist zu Beginn zu 90 % geladen. Beim Filmeschauen sinkt der Ladestand um 12 Prozentpunkte je Stunde. $f(x)$: Ladestand in %</td><td></td><td></td><td></td></tr>
<tr><td style="width:46%">Ein Streaming-Abo kostet 9,99 € im Monat. $f(x)$: insgesamt gezahlter Betrag in €</td><td></td><td></td><td></td></tr>
<tr><td style="width:46%">Eine Bambuspflanze ist beim Kauf 40 cm hoch und wächst jede Woche um 6 cm. $f(x)$: Höhe in cm</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Situation | $x$ steht für | $m$ | $b$ |
|---|---|---|---|
| Handwerker | Arbeitszeit in Stunden | $38$ | $45$ |
| Tablet-Akku | Zeit in Stunden | $-12$ | $90$ |
| Streaming-Abo | Zeit in Monaten | $9{,}99$ | $0$ |
| Bambuspflanze | Zeit in Wochen | $6$ | $40$ |

Beim Handwerker steht die Änderungsrate im Text vor dem Startwert. Beim Akku nimmt der Ladestand ab, deshalb ist $m$ negativ. Beim Abo gibt es keine Grundgebühr: Nach $0$ Monaten ist noch nichts gezahlt, also $b=0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Bei einem Kanuverleih am See kennt man nur zwei Rechnungen: Für 2 Stunden zahlt man 18 €, für 5 Stunden 33 €. Die Kosten hängen linear von der Ausleihdauer ab. $t$ ist die Ausleihdauer in Stunden, $K(t)$ sind die Kosten in €. Vervollständige die Rechnung.

a) Gleichung aus den Wertepaaren $(2 \mid 18)$ und $(5 \mid 33)$:

$$
m=\frac{33-18}{5-2}=\luecke[15mm]
$$

Einsetzen von $(2 \mid 18)$: $\quad 18=\luecke[15mm]\cdot 2+b$, also $\;b=\luecke[15mm]$

$$
K(t)=\luecke[50mm]
$$

Kontrolle mit $(5 \mid 33)$: $\quad K(5)=\luecke[40mm]$

Bedeutung im Sachzusammenhang:

$m$: <span class="ab-luecke" style="width:120mm"></span>

$b$: <span class="ab-luecke" style="width:120mm"></span>

b) Berechne die Kosten für eine Ausleihe von 3,5 Stunden.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $m=\frac{15}{3}=5$; $\;18=5\cdot 2+b$, also $b=8$; $\;K(t)=5t+8$. Kontrolle: $K(5)=5\cdot 5+8=33$.

$m=5$ ist der Preis je Stunde (5 € je Stunde), $b=8$ die Grundgebühr (8 €).

b) $K(3{,}5)=5\cdot 3{,}5+8=25{,}5$. Eine Ausleihe von 3,5 Stunden kostet 25,50 €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-raum="2,2,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) $x$: Datenmenge in GB, $K(x)$: Kosten in €. Startwert $b=14$ (Grundgebühr), Änderungsrate $m=1{,}5$ (Preis je GB): $K(x)=1{,}5x+14$.

b) $K(14)=1{,}5\cdot 14+14=21+14=35$. Bei 14 GB kostet der Tarif 35 € im Monat.

c) $1{,}5x+14=47 \;\vert -14$, $\;1{,}5x=33 \;\vert \div 1{,}5$, $\;x=22$. Bei 22 GB fallen 47 € an.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="0" data-raum="5,2,4,4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) Wertepaare $(4 \mid 68)$ und $(8 \mid 36)$: $\;m=\frac{36-68}{8-4}=\frac{-32}{4}=-8$. Einsetzen von $(4 \mid 68)$: $68=-8\cdot 4+b$, also $b=100$. $\;G(t)=-8t+100$.

b) $G(12)=-8\cdot 12+100=4$. Nach 12 Tagen lagern noch 4 Tonnen im Silo.

c) $-8t+100=12 \;\vert -100$, $\;-8t=-88 \;\vert \div(-8)$, $\;t=11$. Nach 11 Tagen lagern noch 12 Tonnen.

d) $-8t+100=0 \;\vert -100$, $\;-8t=-100 \;\vert \div(-8)$, $\;t=12{,}5$. Nach 12,5 Tagen ist das Silo rechnerisch leer.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass der berechnete Lagerbestand nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Bei Dauerregen füllt sich ein Regenfass, das 200 Liter fasst, gleichmäßig. Um 8 Uhr enthält es 40 Liter, um 11 Uhr 100 Liter. $V(t)$ ist die Wassermenge im Fass in Litern, $t$ die Zeit in Stunden nach 8 Uhr.

a) Bestimme die Funktionsgleichung von $V$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Um wie viel Uhr läuft das Fass über?

<div class="ab-raum" style="--zeilen:4"></div>

c) Das Fass war vor dem Regen leer. Um wie viel Uhr hat der Regen eingesetzt?

<div class="ab-raum" style="--zeilen:4"></div>

d) Gib an, für welche Zeiten $t$ die Funktion $V$ die Wassermenge im Fass beschreibt.

<div class="ab-raum" style="--zeilen:1"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Um 8 Uhr ist $t=0$, also $b=40$. Um 11 Uhr ist $t=3$: $m=\frac{100-40}{3-0}=20$. $\;V(t)=20t+40$.

b) $20t+40=200 \;\vert -40$, $\;20t=160 \;\vert \div 20$, $\;t=8$. Das Fass läuft 8 Stunden nach 8 Uhr über, also um 16 Uhr.

c) $20t+40=0 \;\vert -40$, $\;20t=-40 \;\vert \div 20$, $\;t=-2$. Der negative Wert bedeutet einen Zeitpunkt vor 8 Uhr: Der Regen hat um 6 Uhr eingesetzt.

d) Für $-2\le t\le 8$, also von 6 Uhr bis 16 Uhr. Davor war das Fass leer, danach läuft es über und enthält immer 200 Liter.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,8,9" data-titel="Abschlusscheck"></div>
</section>
