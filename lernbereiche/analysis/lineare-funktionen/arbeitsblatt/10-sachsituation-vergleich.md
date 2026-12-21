---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Zwei Zusammenhänge vergleichen"
check_id: analysis__lineare-funktionen__10
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/10-sachsituation-vergleich.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € für jede Stunde. Die Kosten einer Ausleihe von $t$ Stunden beschreibt die lineare Funktion $K_R(t)=3t+4$, $K_R(t)$ in €. In derselben Straße hat die Velo-Station eröffnet. Sie verlangt 10 € Grundgebühr, aber nur 1,50 € je Stunde: $K_V(t)=1{,}5t+10$, $K_V(t)$ in €. Wer ein Rad leihen will, muss sich zwischen den beiden Verleihen entscheiden.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze die Kosten in € bei beiden Verleihen.

| $t$ in Stunden | $0$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|---|
| $K_R(t)$ in € | | | | | |
| $K_V(t)$ in € | | | | | |
{: .ab-ausfuelltabelle}

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Velo-Station ist immer teurer als das Radwerk, weil ihre Grundgebühr höher ist.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit jeder weiteren Stunde wird das Radwerk im Vergleich zur Velo-Station um 1,50 € teurer.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für einen Ausflug von 3 Stunden ist das Radwerk günstiger.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei einem Ausflug von 10 Stunden spart man an der Velo-Station 6 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| $t$ in Stunden | $0$ | $2$ | $4$ | $6$ | $8$ |
|---|---|---|---|---|---|
| $K_R(t)$ in € | $4$ | $10$ | $16$ | $22$ | $28$ |
| $K_V(t)$ in € | $10$ | $13$ | $16$ | $19$ | $22$ |

b)

1. Falsch: Bis 4 Stunden ist das Radwerk günstiger, danach die Velo-Station, z. B. bei 8 Stunden 22 € statt 28 €.
2. Richtig: Das Radwerk verlangt 3 € je Stunde, die Velo-Station 1,50 €. Der Unterschied je Stunde beträgt $3-1{,}5=1{,}5$, also 1,50 €.
3. Richtig: $K_R(3)=13$ und $K_V(3)=14{,}5$. Das Radwerk kostet 13 €, die Velo-Station 14,50 €.
4. Falsch: $K_R(10)=34$ und $K_V(10)=25$. Man spart 9 €.
</div>
</section>

<div class="ab-info" markdown="1">
Zwei Angebote, deren Kosten sich gleichmäßig ändern, sind zwei lineare Funktionen. Die Dauer, bei der beide Verleihe gleich teuer sind, ist die **Schnittstelle** der beiden Graphen: Dort nehmen beide Funktionen denselben Wert an, $K_R(t)=K_V(t)$.

{% include graph.html
   funktionen='[{"name":"Radwerk", "term":"3*x+4"},{"name":"Velo-Station", "term":"1.5*x+10", "beschriftung_x":7, "beschriftung_seite":"rechts_unten"}]'
   punkte='[{"x":4,"y":16,"text":"(4 | 16)","label":"(4 | 16)","label_seite":"links"}]'
   xachse="t in Stunden" yachse="Kosten in €"
   xmin=0 xmax=8 ymin=0 ymax=30 xdtick=1 ydtick=5
%}

Links und rechts der Schnittstelle liegt jeweils ein anderes Angebot vorn; am Graphen ist das günstigere die untere Gerade. Bei Kosten ist der kleinere Wert der bessere, bei Füllmengen, Ersparnissen oder Einnahmen meist der größere. Bei gleicher Steigung und verschiedenen Startwerten sind die Geraden parallel, und ein Angebot liegt überall vorn.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Vorüberlegung:** festhalten, wofür $x$ und $y$ stehen, jeweils mit Einheit.
2. **Funktionsgleichungen:** für jedes Angebot Startwert $b$ und Änderungsrate $m$ bestimmen. Ist B über A beschrieben („um … höher“), von den Werten von A ausgehen.
3. **Stelle gleicher Werte:** Funktionsterme gleichsetzen und nach $x$ auflösen; den gemeinsamen Wert durch Einsetzen berechnen.
4. **Vergleich:** einen Testwert links oder rechts der Stelle in beide Terme einsetzen. Kontrolle: Rechts der Stelle hat das Angebot mit der größeren Steigung den größeren Wert.
5. **Antwort:** Bereiche mit Einheit im Sachzusammenhang angeben.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Angebot B ist jeweils über Angebot A beschrieben. Gib für beide Angebote die Funktionsgleichung an.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:40%">Situation</th><th style="width:30%">Angebot A</th><th style="width:30%">Angebot B</th></tr></thead>
<tbody>
<tr><td style="width:40%">Bowling, $x$: Anzahl der Spiele, $K(x)$: Kosten in €<br>A: 3 € Schuhmiete und 4 € je Spiel<br>B: keine Schuhmiete, dafür kostet jedes Spiel 1 € mehr als bei A</td><td>$K_A(x)=$</td><td>$K_B(x)=$</td></tr>
<tr><td style="width:40%">Carsharing, $x$: gefahrene Kilometer im Monat, $K(x)$: Kosten in €<br>A: 9 € Monatsbeitrag und 0,35 € je km<br>B: Monatsbeitrag um 6 € höher als bei A, dafür jeder km um 0,10 € günstiger</td><td>$K_A(x)=$</td><td>$K_B(x)=$</td></tr>
<tr><td style="width:40%">Sparplan, $x$: Zeit in Monaten, $S(x)$: Guthaben in €<br>A: 200 € Startguthaben, jeden Monat 25 € dazu<br>B: Startguthaben um 90 € niedriger als bei A, dafür jeden Monat 15 € mehr</td><td>$S_A(x)=$</td><td>$S_B(x)=$</td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Situation | Angebot A | Angebot B |
|---|---|---|
| Bowling | $K_A(x)=4x+3$ | $K_B(x)=5x$ |
| Carsharing | $K_A(x)=0{,}35x+9$ | $K_B(x)=0{,}25x+15$ |
| Sparplan | $S_A(x)=25x+200$ | $S_B(x)=40x+110$ |

Bei B rechnet man von A aus: „höher“ und „mehr“ addieren, „niedriger“ und „günstiger“ subtrahieren. „Keine Schuhmiete“ bedeutet $b=0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Verleih Pedalo verlangt keine Grundgebühr, jede Stunde kostet 3,50 €. Die Velo-Station verlangt 10 € Grundgebühr und 1,50 € je Stunde, also $K_V(t)=1{,}5t+10$. Dabei ist $t$ die Ausleihdauer in Stunden, die Kosten sind in €. Vervollständige die Rechnung.

a) Modellierung: $\quad K_P(t)=\luecke[40mm]$

b) Stelle gleicher Kosten:

$$
\begin{align*}
\luecke[20mm] &= 1{,}5t+10 \quad | -1{,}5t\\
\luecke[20mm] &= \luecke[20mm] \quad | \luecke[20mm]\\
t_S &= \luecke[15mm]
\end{align*}
$$

Kosten: $\quad K_P(t_S)=\luecke[50mm]$

Bei $\luecke[15mm]$ Stunden kosten beide Verleihe $\luecke[20mm]$ €.

c) Vergleich mit dem Testwert $t=2$: $\quad K_P(2)=\luecke[25mm]$, $\quad K_V(2)=\luecke[25mm]$

Für weniger als $\luecke[15mm]$ Stunden ist <span class="ab-luecke" style="width:45mm"></span> günstiger.

Für mehr als $\luecke[15mm]$ Stunden ist <span class="ab-luecke" style="width:45mm"></span> günstiger.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $K_P(t)=3{,}5t$ (Startwert $b=0$, Änderungsrate $m=3{,}5$)

b) $3{,}5t=1{,}5t+10 \;\vert -1{,}5t$, $\;2t=10 \;\vert \div 2$, $\;t_S=5$. Kosten: $K_P(5)=3{,}5\cdot 5=17{,}5$. Bei 5 Stunden kosten beide Verleihe 17,50 €.

c) $K_P(2)=7$, $K_V(2)=13$. Für weniger als 5 Stunden ist Pedalo günstiger, für mehr als 5 Stunden die Velo-Station. Das passt zu den Steigungen: Bei Pedalo kostet jede Stunde mehr ($3{,}5>1{,}5$), rechts der Stelle liegt Pedalo also oben.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="1,1,4,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) $t$: Füllzeit in Stunden, $W_A(t)$: Wasservolumen in m³. Startwert $b=20$, Änderungsrate $m=8$: $W_A(t)=8t+20$.

b) Becken B ist zu Beginn leer, also $b=0$: $W_B(t)=12t$.

c) $8t+20=12t \;\vert -8t$, $\;20=4t \;\vert \div 4$, $\;t_S=5$. Nach 5 Stunden enthalten beide Becken $W_B(5)=60$, also 60 m³.

d) Becken A: $W_A(3)=8\cdot 3+20=44$, Becken B: $W_B(3)=12\cdot 3=36$. Nach 3 Stunden enthält Becken A mehr Wasser. Gefragt ist hier der größere Wert.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="12" data-raum="1,2,4,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a) $x$: Anzahl der Kursbesuche im Monat, $K_F(x)$: Kosten in €. $K_F(x)=5x+20$.

b) Monatsbeitrag $20+20=40$, Preis je Kurs $5-2{,}5=2{,}5$: $K_S(x)=2{,}5x+40$.

c) $5x+20=2{,}5x+40 \;\vert -2{,}5x$, $\;2{,}5x+20=40 \;\vert -20$, $\;2{,}5x=20 \;\vert \div 2{,}5$, $\;x_S=8$. Bei 8 Kursbesuchen kosten beide Studios $K_F(8)=60$, also 60 €.

d) $K_F(12)=5\cdot 12+20=80$, $K_S(12)=2{,}5\cdot 12+40=70$. Bei 12 Kursen ist SportPlus günstiger.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne weitere Rechnung erkennen können, dass Teil c) der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € je Stunde, die Velo-Station 10 € Grundgebühr und 1,50 € je Stunde. $t$ ist die Ausleihdauer in Stunden.

Die Velo-Station will ihre Grundgebühr behalten und den Stundenpreis so ändern, dass beide Verleihe schon bei 3 Stunden gleich teuer sind. Bestimme den neuen Stundenpreis und gib an, für welche Ausleihdauern die Velo-Station dann günstiger ist.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Radwerk bei 3 Stunden: $3\cdot 3+4=13$. Für den neuen Stundenpreis $p$ muss gelten: $10+3p=13 \;\vert -10$, $\;3p=3 \;\vert \div 3$, $\;p=1$. Der neue Stundenpreis beträgt 1 €. Er ist kleiner als der Stundenpreis des Radwerks von 3 €, rechts der Stelle liegt die Velo-Station also unten: Für mehr als 3 Stunden ist sie günstiger (z. B. 4 Stunden: Velo-Station 14 €, Radwerk 16 €).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,5,4,8,9" data-titel="Abschlusscheck"></div>
</section>
