---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Tilgungsplan aufstellen"
check_id: finanzmathematik__tilgungsrechnung__01
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/01-tilgungsplan-aufstellen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Mara eröffnet ein kleines Café und nimmt dafür bei ihrer Bank ein **Darlehen** über 60 000 € zu einem Zinssatz von 5 % auf. Die Bank schlägt eine **Annuitätentilgung** über zehn Jahre vor: Mara zahlt am Ende jedes Jahres denselben Betrag, die **Annuität** von 7 770,27 €. Darin stecken zwei Teile: die **Zinsen** auf die noch offene Schuld, die **Restschuld**, und die **Tilgung**, die die Schuld verringert. Wie sich das Jahr für Jahr entwickelt, zeigt der **Tilgungsplan** (Beträge in €):

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 1 | 60 000,00 | 3 000,00 | 4 770,27 | 7 770,27 | 55 229,73 |
| 2 | 55 229,73 | 2 761,49 | 5 008,78 | 7 770,27 | 50 220,95 |
| … | … | … | … | … | … |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Zinsen im 1. Jahr sind 5 % der Darlehenssumme.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mara tilgt jedes Jahr denselben Betrag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Restschuld am Ende des 2. Jahres ist die Restschuld zu Beginn des 3. Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im 3. Jahr zahlt Mara weniger Zinsen als im 2. Jahr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $60\,000\cdot 0{,}05=3\,000$, im ersten Jahr ist die ganze Darlehenssumme noch offen.
2. Falsch: Die Tilgung steigt von 4 770,27 € auf 5 008,78 €. Die Annuität bleibt gleich, die Zinsen sinken, also bleibt mehr für die Tilgung.
3. Richtig: Was am Ende eines Jahres noch offen ist, ist zu Beginn des nächsten Jahres offen; dazwischen wird nichts gezahlt.
4. Richtig: Die Restschuld zu Beginn des 3. Jahres (50 220,95 €) ist kleiner als zu Beginn des 2. Jahres, also sind auch die Zinsen kleiner.
</div>
</section>

<div class="ab-info" markdown="1">
Die Annuität ist so bemessen, dass die Schuld nach $n$ Jahren genau getilgt ist: Die aufgezinsten Annuitäten gleichen am Ende die aufgezinste Darlehenssumme aus. Daraus ergibt sich die **Annuitätenformel** mit der Darlehenssumme $K_0$, dem Zinsfaktor $q=1+\frac{p}{100}$ und der Laufzeit $n$ in Jahren:

$$
A=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}
$$

Im Tilgungsplan bezeichnen $Z_k$ und $T_k$ die Zinsen und die Tilgung im Jahr $k$ und $RK_k$ die Restschuld nach $k$ Jahren, also am Ende des $k$-ten Jahres.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Annuität** mit der Annuitätenformel berechnen, falls sie nicht gegeben ist.
2. **Restschuld (Jahresanfang)** übernehmen: in der ersten Zeile die Darlehenssumme $RK_0=K_0$, sonst die Restschuld (Jahresende) der Zeile darüber.
3. **Zinsen** aus der Restschuld zu Jahresbeginn: $Z_k=RK_{k-1}\cdot\frac{p}{100}$.
4. **Tilgung** als Rest der Annuität: $T_k=A-Z_k$.
5. **Restschuld (Jahresende)**: $RK_k=RK_{k-1}-T_k$.

Jede Zelle wird auf Cent gerundet, mit den gerundeten Werten wird weitergerechnet.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Mara nimmt für ihr Café ein Darlehen über 60 000 € zu 5 % auf und zahlt es durch Annuitätentilgung in 10 Jahren zurück.

a) Zeige mit der Annuitätenformel, dass die Annuität 7 770,27 € beträgt.

<div class="ab-raum" style="--zeilen:3"></div>

b) Nach zwei Jahren beträgt Maras Restschuld 50 220,95 €. Vervollständige die Rechnung für das 3. und das 4. Jahr.

**3. Jahr**

$$\begin{aligned}
Z_3 &= 50\,220{,}95\cdot 0{,}05\approx\luecke[35mm] \\
T_3 &= 7\,770{,}27-\luecke[35mm]=\luecke[35mm] \\
RK_3 &= 50\,220{,}95-\luecke[35mm]=\luecke[40mm]
\end{aligned}$$

**4. Jahr**

$$\begin{aligned}
Z_4 &= \luecke[40mm]\cdot 0{,}05\approx\luecke[35mm] \\
T_4 &= \luecke[35mm]-\luecke[35mm]=\luecke[35mm] \\
RK_4 &= \luecke[40mm]-\luecke[35mm]=\luecke[40mm]
\end{aligned}$$

c) Die Tilgungen aller zehn Jahre ergeben zusammen die Darlehenssumme. Begründe das und berechne damit, wie viel Zinsen Mara insgesamt zahlt.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
A=\frac{60\,000\cdot 1{,}05^{10}\cdot 0{,}05}{1{,}05^{10}-1}\approx\frac{60\,000\cdot 1{,}628895\cdot 0{,}05}{0{,}628895}\approx 7\,770{,}27\,\text{€}
$$

b)

$$\begin{aligned}
Z_3 &= 50\,220{,}95\cdot 0{,}05\approx 2\,511{,}05 \\
T_3 &= 7\,770{,}27-2\,511{,}05=5\,259{,}22 \\
RK_3 &= 50\,220{,}95-5\,259{,}22=44\,961{,}73 \\
Z_4 &= 44\,961{,}73\cdot 0{,}05\approx 2\,248{,}09 \\
T_4 &= 7\,770{,}27-2\,248{,}09=5\,522{,}18 \\
RK_4 &= 44\,961{,}73-5\,522{,}18=39\,439{,}55
\end{aligned}$$

c) Die Tilgungen verringern die Schuld von 60 000 € auf 0 €, zusammen ergeben sie also 60 000 €. Alles Übrige der zehn Annuitäten sind Zinsen:

$$
10\cdot 7\,770{,}27-60\,000=77\,702{,}70-60\,000=17\,702{,}70\,\text{€}
$$

Mara zahlt insgesamt etwa 17 702,70 € Zinsen (wegen der Rundung auf Cent weicht der genaue Wert um wenige Cent ab).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="1" data-raum="7" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="1" markdown="1">
$$\begin{aligned}
Z_1 &= 150\,000\cdot 0{,}025=3\,750{,}00 \\
T_1 &= 17\,138{,}81-3\,750{,}00=13\,388{,}81 \\
RK_1 &= 150\,000-13\,388{,}81=136\,611{,}19 \\
Z_2 &= 136\,611{,}19\cdot 0{,}025\approx 3\,415{,}28 \\
T_2 &= 17\,138{,}81-3\,415{,}28=13\,723{,}53 \\
RK_2 &= 136\,611{,}19-13\,723{,}53=122\,887{,}66
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 1 | 150 000,00 € | 3 750,00 € | 13 388,81 € | 17 138,81 € | 136 611,19 € |
| 2 | 136 611,19 € | 3 415,28 € | 13 723,53 € | 17 138,81 € | 122 887,66 € |

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Ein Blumenladen finanziert einen Lieferwagen mit einem Darlehen über 24 000 €. Der Zinssatz beträgt 3 %, die Rückzahlung erfolgt durch Annuitätentilgung in 5 Jahren.

a) Berechne die Annuität.

<div class="ab-raum" style="--zeilen:3"></div>

b) Stelle die ersten beiden Zeilen des Tilgungsplans auf.

<div class="ab-raum" style="--zeilen:7"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a)

$$
A=\frac{24\,000\cdot 1{,}03^5\cdot 0{,}03}{1{,}03^5-1}\approx\frac{24\,000\cdot 1{,}159274\cdot 0{,}03}{0{,}159274}\approx 5\,240{,}51\,\text{€}
$$

b)

$$\begin{aligned}
Z_1 &= 24\,000\cdot 0{,}03=720{,}00 \\
T_1 &= 5\,240{,}51-720{,}00=4\,520{,}51 \\
RK_1 &= 24\,000-4\,520{,}51=19\,479{,}49 \\
Z_2 &= 19\,479{,}49\cdot 0{,}03\approx 584{,}38 \\
T_2 &= 5\,240{,}51-584{,}38=4\,656{,}13 \\
RK_2 &= 19\,479{,}49-4\,656{,}13=14\,823{,}36
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 1 | 24 000,00 € | 720,00 € | 4 520,51 € | 5 240,51 € | 19 479,49 € |
| 2 | 19 479,49 € | 584,38 € | 4 656,13 € | 5 240,51 € | 14 823,36 € |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die zweite Zeile nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Annuitätendarlehen wird mit 4 % verzinst. Aus dem Tilgungsplan ist bekannt: Die Tilgung im 1. Jahr beträgt 4 000 €, die Zinsen im 2. Jahr betragen 1 440 €. Bestimme die Darlehenssumme und die Annuität.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Die Zinsen im 2. Jahr werden aus der Restschuld nach dem 1. Jahr berechnet:

$$
RK_1\cdot 0{,}04=1\,440\quad\Rightarrow\quad RK_1=\frac{1\,440}{0{,}04}=36\,000\,\text{€}
$$

Im 1. Jahr wurden 4 000 € getilgt, also $K_0=36\,000+4\,000=40\,000$ €. Damit sind $Z_1=40\,000\cdot 0{,}04=1\,600$ € und $A=Z_1+T_1=1\,600+4\,000=5\,600$ €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,7,8" data-titel="Abschlusscheck"></div>
</section>
