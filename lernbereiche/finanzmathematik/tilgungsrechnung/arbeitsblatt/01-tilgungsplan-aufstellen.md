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
**Szenario.** Mara eröffnet ein kleines Café und nimmt dafür bei ihrer Bank ein **Darlehen** über 60 000 € zu einem Zinssatz von 5 % auf. Die Bank schlägt eine **Annuitätentilgung** über zehn Jahre vor: Mara zahlt am Ende jedes Jahres denselben Betrag, die **Annuität**. In diesem Betrag stecken zwei Dinge: die **Zinsen** für die noch offene Schuld, die **Restschuld**, und die **Tilgung**, also der Teil, der die Schuld verringert.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Im ersten Jahr zahlt Mara 3 000 € Zinsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Annuität beträgt 60 000 € : 10 = 6 000 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>In den zehn Jahren zahlt Mara insgesamt mehr als 60 000 € an die Bank.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei einem höheren Zinssatz wäre die Annuität höher.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: 5 % von 60 000 € sind $60\,000\cdot 0{,}05=3\,000$ €.
2. Falsch: Mit 6 000 € im Jahr wäre nur die Schuld selbst getilgt. Mara muss aber zusätzlich Zinsen zahlen, die Annuität ist also größer (sie beträgt 7 770,27 €).
3. Richtig: Mara zahlt die 60 000 € zurück und dazu in jedem Jahr Zinsen.
4. Richtig: Bei einem höheren Zinssatz fallen mehr Zinsen an, in derselben Laufzeit muss aber dieselbe Schuld getilgt werden.
</div>
</section>

<div class="ab-info" markdown="1">
Die Annuität ist so bemessen, dass die Schuld nach $n$ Jahren genau getilgt ist: Die aufgezinsten Annuitäten gleichen am Ende die aufgezinste Darlehenssumme aus. Daraus ergibt sich die **Annuitätenformel** mit der Darlehenssumme $K_0$, dem Zinsfaktor $q=1+\frac{p}{100}$ und der Laufzeit $n$ in Jahren:

$$
A=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}
$$

Wie sich jede Annuität auf Zinsen und Tilgung aufteilt, zeigt der **Tilgungsplan**: eine Zeile je Jahr mit den Spalten Restschuld (Anfang), Zinsen, Tilgung, Annuität und Restschuld (Ende). Dabei bezeichnen $Z_k$ und $T_k$ die Zinsen und die Tilgung im Jahr $k$ und $RK_k$ die Restschuld nach $k$ Jahren, also am Ende des $k$-ten Jahres.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Annuität** mit der Annuitätenformel berechnen, falls sie nicht gegeben ist.
2. **Restschuld (Anfang)** übernehmen: in der ersten Zeile die Darlehenssumme $RK_0=K_0$, sonst die Restschuld (Ende) der Zeile darüber.
3. **Zinsen** aus der Restschuld zu Jahresbeginn: $Z_k=RK_{k-1}\cdot\frac{p}{100}$.
4. **Tilgung** als Rest der Annuität: $T_k=A-Z_k$.
5. **Restschuld (Ende)**: $RK_k=RK_{k-1}-T_k$.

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

b) Vervollständige die Rechnung für die ersten beiden Zeilen von Maras Tilgungsplan.

**Zeile 1**

$$\begin{aligned}
Z_1 &= 60\,000\cdot 0{,}05=3\,000{,}00 \\
T_1 &= 7\,770{,}27-3\,000{,}00=\luecke[35mm] \\
RK_1 &= 60\,000-\luecke[35mm]=\luecke[40mm]
\end{aligned}$$

**Zeile 2**

$$\begin{aligned}
Z_2 &= \luecke[40mm]\cdot 0{,}05\approx\luecke[35mm] \\
T_2 &= 7\,770{,}27-\luecke[35mm]=\luecke[35mm] \\
RK_2 &= \luecke[40mm]-\luecke[35mm]=\luecke[40mm]
\end{aligned}$$

c) Das Diagramm zeigt für die Jahre 3 bis 10, wie sich Maras Annuität auf Zinsen und Tilgung aufteilt. Zeichne die Balken für die Jahre 1 und 2 ein.

<div class="ab-diagramm-svg" markdown="0" style="margin: 2mm auto 3mm; width: 100%;">
<svg viewBox="0 0 178 82" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gestapeltes Balkendiagramm: Zins- und Tilgungsanteil der Annuität in den Jahren 3 bis 10, Jahre 1 und 2 leer" style="display:block; font-family: inherit;">
<line x1="24" y1="70.00" x2="176" y2="70.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="71.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">0</text>
<line x1="24" y1="66.00" x2="176" y2="66.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="62.00" x2="176" y2="62.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="63.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">1 000</text>
<line x1="24" y1="58.00" x2="176" y2="58.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="54.00" x2="176" y2="54.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="55.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">2 000</text>
<line x1="24" y1="50.00" x2="176" y2="50.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="46.00" x2="176" y2="46.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="47.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">3 000</text>
<line x1="24" y1="42.00" x2="176" y2="42.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="38.00" x2="176" y2="38.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="39.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">4 000</text>
<line x1="24" y1="34.00" x2="176" y2="34.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="30.00" x2="176" y2="30.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="31.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">5 000</text>
<line x1="24" y1="26.00" x2="176" y2="26.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="22.00" x2="176" y2="22.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="23.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">6 000</text>
<line x1="24" y1="18.00" x2="176" y2="18.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="14.00" x2="176" y2="14.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="15.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">7 000</text>
<line x1="24" y1="10.00" x2="176" y2="10.00" stroke="#d0d0d0" stroke-width="0.15"/>
<line x1="24" y1="6.00" x2="176" y2="6.00" stroke="#9a9a9a" stroke-width="0.25"/>
<text x="22.5" y="7.10" font-size="3.2" text-anchor="end" fill="#1a1a2e">8 000</text>
<text x="2" y="3.5" font-size="3.2" fill="#1a1a2e">Betrag in €</text>
<text x="31.60" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">1</text>
<text x="46.80" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">2</text>
<text x="62.00" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">3</text>
<rect x="57.80" y="49.91" width="8.4" height="20.09" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="57.80" y="7.84" width="8.4" height="42.07" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="77.20" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">4</text>
<rect x="73.00" y="52.02" width="8.4" height="17.98" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="73.00" y="7.84" width="8.4" height="44.18" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="92.40" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">5</text>
<rect x="88.20" y="54.22" width="8.4" height="15.78" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="88.20" y="7.84" width="8.4" height="46.39" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="107.60" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">6</text>
<rect x="103.40" y="56.54" width="8.4" height="13.46" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="103.40" y="7.84" width="8.4" height="48.71" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="122.80" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">7</text>
<rect x="118.60" y="58.98" width="8.4" height="11.02" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="118.60" y="7.84" width="8.4" height="51.14" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="138.00" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">8</text>
<rect x="133.80" y="61.54" width="8.4" height="8.46" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="133.80" y="7.84" width="8.4" height="53.70" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="153.20" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">9</text>
<rect x="149.00" y="64.22" width="8.4" height="5.78" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="149.00" y="7.84" width="8.4" height="56.38" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<text x="168.40" y="75" font-size="3.4" text-anchor="middle" fill="#1a1a2e">10</text>
<rect x="164.20" y="67.04" width="8.4" height="2.96" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/>
<rect x="164.20" y="7.84" width="8.4" height="59.20" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/>
<line x1="24" y1="70" x2="176" y2="70" stroke="#1a1a2e" stroke-width="0.3"/>
<text x="22.5" y="75" font-size="3.2" text-anchor="end" fill="#1a1a2e">Jahr</text>
<rect x="64" y="77.2" width="4" height="3" fill="#9a9a9a" stroke="#1a1a2e" stroke-width="0.25"/><text x="69.5" y="79.9" font-size="3.2" fill="#1a1a2e">Zinsen</text>
<rect x="116" y="77.2" width="4" height="3" fill="#ffffff" stroke="#1a1a2e" stroke-width="0.25"/><text x="121.5" y="79.9" font-size="3.2" fill="#1a1a2e">Tilgung</text>
</svg>
</div>

d) Die Tilgungen aller zehn Jahre ergeben zusammen die Darlehenssumme. Begründe das und berechne damit, wie viel Zinsen Mara insgesamt zahlt.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
A=\frac{60\,000\cdot 1{,}05^{10}\cdot 0{,}05}{1{,}05^{10}-1}\approx\frac{60\,000\cdot 1{,}628895\cdot 0{,}05}{0{,}628895}\approx 7\,770{,}27\,\text{€}
$$

b)

$$\begin{aligned}
T_1 &= 7\,770{,}27-3\,000{,}00=4\,770{,}27 \\
RK_1 &= 60\,000-4\,770{,}27=55\,229{,}73 \\
Z_2 &= 55\,229{,}73\cdot 0{,}05\approx 2\,761{,}49 \\
T_2 &= 7\,770{,}27-2\,761{,}49=5\,008{,}78 \\
RK_2 &= 55\,229{,}73-5\,008{,}78=50\,220{,}95
\end{aligned}$$

c) Alle Balken sind gleich hoch (7 770,27 €). Der graue Zinsanteil reicht in Jahr 1 bis 3 000 €, in Jahr 2 bis etwa 2 760 €; darüber liegt jeweils der weiße Tilgungsanteil.

d) Die Tilgungen verringern die Schuld von 60 000 € auf 0 €, zusammen ergeben sie also 60 000 €. Alles Übrige der zehn Annuitäten sind Zinsen:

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

| Jahr | Restschuld (Anfang) | Zinsen | Tilgung | Annuität | Restschuld (Ende) |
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

<div class="ab-raum" style="--zeilen:8"></div>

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

| Jahr | Restschuld (Anfang) | Zinsen | Tilgung | Annuität | Restschuld (Ende) |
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
