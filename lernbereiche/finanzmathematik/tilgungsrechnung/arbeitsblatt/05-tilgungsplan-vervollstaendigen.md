---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Tilgungsplan vervollständigen"
check_id: finanzmathematik__tilgungsrechnung__05
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/05-tilgungsplan-vervollstaendigen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Mara hat für ihr Café ein **Annuitätendarlehen** über 60 000 € zu einem Zinssatz von 5 % aufgenommen. Zehn Jahre lang zahlt sie am Ende jedes Jahres denselben Betrag, die **Annuität** von 7 770,27 €. Darin stecken die **Zinsen** auf die noch offene Schuld (die **Restschuld**) und die **Tilgung**, die die Schuld verringert. Der **Tilgungsplan** zeigt das Jahr für Jahr (Beträge in €):

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 1 | 60 000,00 | 3 000,00 | 4 770,27 | 7 770,27 | 55 229,73 |
| 2 | 55 229,73 | 2 761,49 | 5 008,78 | 7 770,27 | 50 220,95 |
| … | … | … | … | … | … |

Oft liegt nicht der ganze Plan vor: Kontoauszüge und Jahresbescheinigungen der Bank zeigen nur einzelne Werte, etwa die Restschuld am Jahresende oder die Zinsen eines Jahres.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Kennt man von einer Zeile nur die Zinsen und die Tilgung, kennt man auch die Annuität.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Zinsen eines Jahres werden aus der Restschuld am Ende dieses Jahres berechnet.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kennt man Maras Restschuld am Ende des 6. Jahres, kennt man auch ihre Restschuld zu Beginn des 7. Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Restschuld am Jahresende plus Tilgung desselben Jahres ergibt die Restschuld am Jahresanfang.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kennt man die Zinsen eines Jahres und den Zinssatz, kann man die Restschuld zu Beginn dieses Jahres berechnen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Die Annuität besteht aus Zinsen und Tilgung, $A=Z_k+T_k$.
2. Falsch: Die Zinsen werden aus der Restschuld zu Beginn des Jahres berechnet, im 2. Jahr etwa $55\,229{,}73\cdot 0{,}05\approx 2\,761{,}49$.
3. Richtig: Zwischen dem Ende des 6. und dem Beginn des 7. Jahres wird nichts gezahlt, beide Restschulden sind gleich.
4. Richtig: Im Jahr hat die Tilgung die Schuld verringert, rückwärts wird sie wieder addiert, z. B. $50\,220{,}95+5\,008{,}78=55\,229{,}73$.
5. Richtig: Die Zinsen sind $p\,\%$ der Restschuld zu Jahresbeginn, also ist diese Restschuld $Z_k\cdot\frac{100}{p}$, z. B. $2\,761{,}49\cdot\frac{100}{5}\approx 55\,229{,}80$ (bis auf Rundung).
</div>
</section>

<div class="ab-info" markdown="1">
Im Tilgungsplan bezeichnen $A$ die Annuität, $p$ den Zinssatz in Prozent, $Z_k$ und $T_k$ die Zinsen und die Tilgung im Jahr $k$, $RK_k$ die Restschuld nach $k$ Jahren und $q=1+\frac{p}{100}$ den Zinsfaktor. Jede Zeile folgt demselben Schema:

$$
Z_k=RK_{k-1}\cdot\frac{p}{100}\qquad\qquad T_k=A-Z_k\qquad\qquad RK_k=RK_{k-1}-T_k
$$

Annuität und Zinssatz sind in allen Zeilen gleich, und die Restschuld am Ende eines Jahres ist die Restschuld zu Beginn des nächsten. Deshalb genügen wenige Werte, um einen lückenhaften Plan zu vervollständigen: Jede dieser Gleichungen lässt sich nach jeder ihrer Größen auflösen, man kann also vorwärts und rückwärts rechnen.

Fehlen in einer Zeile Zinsen und Tilgung, fasst man die Zeile zusammen: Die Restschuld wächst ein Jahr lang mit Zinsen, dann wird die Annuität abgezogen, also $RK_k=RK_{k-1}\cdot q-A$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zinssatz** bestimmen, falls er fehlt: aus einer Zeile, in der Restschuld (Jahresanfang) und Zinsen stehen, $p=\frac{Z_k}{RK_{k-1}}\cdot 100$.
2. Mit der **Zeile beginnen, in der die meisten Werte bekannt sind**.
3. **Vorwärts** nach dem Zeilenschema: Zinsen, Tilgung, Restschuld (Jahresende).
4. **Rückwärts** zur Restschuld (Jahresanfang):
   - aus Restschuld (Jahresende) und Tilgung: $RK_{k-1}=RK_k+T_k$,
   - aus den Zinsen: $RK_{k-1}=Z_k\cdot\frac{100}{p}$,
   - fehlen Zinsen und Tilgung: $RK_{k-1}=\frac{RK_k+A}{q}$.
5. Jede Zelle auf Cent runden. Weicht ein rückwärts berechneter Wert um wenige Cent vom Original ab, liegt das an dieser Rundung.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Mara zahlt ihr Darlehen über 60 000 € zu 5 % mit einer Annuität von 7 770,27 € zurück. Am Ende des 6. Jahres beträgt ihre Restschuld 27 553,05 €. Vervollständige die Rechnungen.

a) Das 7. Jahr:

$$\begin{aligned}
Z_7 &= 27\,553{,}05\cdot 0{,}05\approx\luecke[35mm] \\
T_7 &= 7\,770{,}27-\luecke[35mm]=\luecke[35mm] \\
RK_7 &= 27\,553{,}05-\luecke[35mm]=\luecke[40mm]
\end{aligned}$$

b) Das 6. Jahr: Hier fehlen Zinsen und Tilgung.

$$\begin{aligned}
RK_5 &= \left(\luecke[40mm]+\luecke[35mm]\right):1{,}05\approx\luecke[40mm] \\
Z_6 &= \luecke[40mm]\cdot 0{,}05\approx\luecke[35mm] \\
T_6 &= 7\,770{,}27-\luecke[35mm]=\luecke[35mm]
\end{aligned}$$

Probe: $RK_5-T_6=\luecke[40mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$\begin{aligned}
Z_7 &= 27\,553{,}05\cdot 0{,}05\approx 1\,377{,}65 \\
T_7 &= 7\,770{,}27-1\,377{,}65=6\,392{,}62 \\
RK_7 &= 27\,553{,}05-6\,392{,}62=21\,160{,}43
\end{aligned}$$

b)

$$\begin{aligned}
RK_5 &= \frac{27\,553{,}05+7\,770{,}27}{1{,}05}=\frac{35\,323{,}32}{1{,}05}\approx 33\,641{,}26 \\
Z_6 &= 33\,641{,}26\cdot 0{,}05\approx 1\,682{,}06 \\
T_6 &= 7\,770{,}27-1\,682{,}06=6\,088{,}21
\end{aligned}$$

Probe: $33\,641{,}26-6\,088{,}21=27\,553{,}05$, das ist die gegebene Restschuld am Ende des 6. Jahres.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Annuitätendarlehen wird mit 4 % verzinst. Im Tilgungsplan stehen für das 5. Jahr Zinsen von 1 438,40 € und eine Tilgung von 3 561,60 €. Bestimme die Annuität sowie die Restschuld zu Beginn und am Ende des 5. Jahres.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$\begin{aligned}
A &= 1\,438{,}40+3\,561{,}60=5\,000{,}00\,\text{€} \\
RK_4 &= 1\,438{,}40\cdot\frac{100}{4}=35\,960{,}00\,\text{€} \\
RK_5 &= 35\,960{,}00-3\,561{,}60=32\,398{,}40\,\text{€}
\end{aligned}$$

Die Annuität beträgt 5 000 €, die Restschuld sinkt im 5. Jahr von 35 960,00 € auf 32 398,40 €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-raum="7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
In Zeile 4 ergeben sich Tilgung und Zinsen aus den beiden Restschulden, dann der Zinssatz:

$$\begin{aligned}
T_4 &= 9\,346{,}49-7\,061{,}79=2\,284{,}70 \\
Z_4 &= 2\,424{,}90-2\,284{,}70=140{,}20 \\
p &= \frac{140{,}20}{9\,346{,}49}\cdot 100\approx 1{,}5\,\%
\end{aligned}$$

Zeile 5 vorwärts:

$$\begin{aligned}
Z_5 &= 7\,061{,}79\cdot 0{,}015\approx 105{,}93 \\
T_5 &= 2\,424{,}90-105{,}93=2\,318{,}97 \\
RK_5 &= 7\,061{,}79-2\,318{,}97=4\,742{,}82
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 4 | 9 346,49 | 140,20 | 2 284,70 | 2 424,90 | 7 061,79 |
| 5 | 7 061,79 | 105,93 | 2 318,97 | 2 424,90 | 4 742,82 |

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="11" data-raum="8" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
Zeile 4 ist am vollständigsten: $RK_3=6\,480{,}82$ und $A=2\,402{,}15$, also

$$\begin{aligned}
Z_4 &= 6\,480{,}82\cdot 0{,}055\approx 356{,}45 \\
T_4 &= 2\,402{,}15-356{,}45=2\,045{,}70 \\
RK_4 &= 6\,480{,}82-2\,045{,}70=4\,435{,}12
\end{aligned}$$

In Zeile 3 fehlen Zinsen und Tilgung; die Restschuld am Jahresende ist $RK_3=6\,480{,}82$:

$$\begin{aligned}
RK_2 &= \frac{6\,480{,}82+2\,402{,}15}{1{,}055}=\frac{8\,882{,}97}{1{,}055}\approx 8\,419{,}88 \\
Z_3 &= 8\,419{,}88\cdot 0{,}055\approx 463{,}09 \\
T_3 &= 2\,402{,}15-463{,}09=1\,939{,}06
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 3 | 8 419,88 | 463,09 | 1 939,06 | 2 402,15 | 6 480,82 |
| 4 | 6 480,82 | 356,45 | 2 045,70 | 2 402,15 | 4 435,12 |

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="9" data-titel="Aufgabe 6" data-zusatz="Mit welcher einfachen Probe an der fertigen Zeile hätte man bemerkt, dass sie nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von einem Annuitätendarlehen ist weder die Annuität noch der Zinssatz bekannt. Aus dem Tilgungsplan kennt man nur: Die Tilgung beträgt im 3. Jahr 5 000 € und im 4. Jahr 5 200 €, die Zinsen im 4. Jahr betragen 1 800 €. Bestimme die Annuität, den Zinssatz und die Restschuld zu Beginn des 3. Jahres.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Annuität aus Zeile 4: $A=Z_4+T_4=1\,800+5\,200=7\,000$ €. Damit sind die Zinsen im 3. Jahr $Z_3=7\,000-5\,000=2\,000$ €.

Die Zinsen sinken von 2 000 € auf 1 800 €, weil die Restschuld im 3. Jahr um $T_3=5\,000$ € gesunken ist. Die Zinsen auf diese 5 000 € betragen also 200 €:

$$
p=\frac{200}{5\,000}\cdot 100=4\,\%
$$

Restschuld zu Beginn des 3. Jahres: $RK_2=Z_3\cdot\frac{100}{4}=2\,000\cdot 25=50\,000$ €.

Probe: $RK_3=50\,000-5\,000=45\,000$ € und $Z_4=45\,000\cdot 0{,}04=1\,800$ €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,4,8,9" data-titel="Abschlusscheck"></div>
</section>
