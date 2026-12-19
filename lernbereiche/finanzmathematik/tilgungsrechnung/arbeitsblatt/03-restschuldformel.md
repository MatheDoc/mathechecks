---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Restschuld und letzte Annuität berechnen"
check_id: finanzmathematik__tilgungsrechnung__03
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/03-restschuldformel.html
---

<div class="ab-szenario" markdown="1">
Bei einem **Annuitätendarlehen** über die Darlehenssumme $K_0$ zum Zinssatz $p$ (Zinsfaktor $q=1+\frac{p}{100}$) zahlt man am Ende jedes Jahres denselben Betrag, die **Annuität** $A$. Sie besteht aus den **Zinsen** $Z_k$ auf die Schuld zu Beginn des Jahres $k$ und der **Tilgung** $T_k=A-Z_k$, um die die Schuld sinkt. Die **Restschuld** $RK_k$ ist die Schuld, die nach $k$ Jahren noch offen ist. Ein Beispiel: Ein Darlehen über $60\,000$ € zu 5 % ($q=1{,}05$) soll in $n=10$ Jahren zurückgezahlt werden, die Annuität beträgt $A=7\,770{,}27$ €. Der Tilgungsplan beginnt so (Beträge in €):

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 1 | 60 000,00 | 3 000,00 | 4 770,27 | 7 770,27 | 55 229,73 |
| 2 | 55 229,73 | 2 761,49 | 5 008,78 | 7 770,27 | 50 220,95 |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Die Aussagen beziehen sich auf das Darlehen über 60 000 €. Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Zu Beginn des 3. Jahres beträgt die Schuld noch 50 220,95 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Zinsen im 3. Jahr betragen 5 % von 55 229,73 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im 3. Jahr wird mehr als 5 008,78 € getilgt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach fünf Jahren beträgt die Restschuld $60\,000-5\cdot 4\,770{,}27=36\,148{,}65$ €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Die Restschuld am Ende des 2. Jahres ist die Schuld zu Beginn des 3. Jahres.
2. Falsch: 55 229,73 € ist die Restschuld nach dem 1. Jahr; daraus werden die Zinsen des 2. Jahres berechnet. Die Zinsen im 3. Jahr werden aus der Restschuld nach dem 2. Jahr berechnet: $50\,220{,}95\cdot 0{,}05\approx 2\,511{,}05$ €.
3. Richtig: $T_3=7\,770{,}27-2\,511{,}05=5\,259{,}22$ €. Weil die Zinsen sinken, wächst die Tilgung jedes Jahr.
4. Falsch: 4 770,27 € werden nur im 1. Jahr getilgt, danach wird die Tilgung jedes Jahr größer. In fünf Jahren wird also mehr getilgt, die Restschuld ist kleiner als 36 148,65 € (tatsächlich etwa 33 641,25 €).
</div>
</section>

<div class="ab-info" markdown="1">
Die Restschuld nach $k$ Jahren lässt sich auch ohne Tilgungsplan bestimmen. Dazu vergleicht man zwei Werte am Ende des Jahres $k$: Ohne jede Zahlung wäre die Schuld auf $K_0\cdot q^k$ angewachsen. Die $k$ gezahlten Annuitäten sind bis dahin samt Zinsen auf ihren Endwert $\frac{A\cdot(q^k-1)}{q-1}$ angewachsen, wie bei einer nachschüssigen Rente. Die Differenz ist die Restschuld, das ist die **Restschuldformel**. Die zweite Form zieht von $K_0$ die bisherigen Tilgungen ab, die jedes Jahr um den Faktor $q$ wachsen ($T_1$: Tilgung im ersten Jahr).

$$
RK_k=K_0\cdot q^k-\frac{A\cdot(q^k-1)}{q-1}\qquad\qquad RK_k=K_0-\frac{T_1\cdot(q^k-1)}{q-1}
$$

$RK_k$ ist die Restschuld am Ende des $k$-ten Jahres und damit zu Beginn des Jahres $k+1$. Im letzten Jahr wird genau die Restschuld getilgt, die dann noch offen ist. Weil die Annuität $A$ auf Cent gerundet ist, geht das nicht ganz genau auf: Die letzte Annuität weicht meist um einige Cent von $A$ ab, die **Rundungsdifferenz**.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Darlehen über 60 000 € zu 5 % mit der Annuität 7 770,27 € beträgt die Restschuld nach 2 Jahren laut Tilgungsplan 50 220,95 €. Bestätige diesen Wert ohne Tilgungsplan. Vervollständige dazu die Rechnungen.

a) Ohne Zahlungen wäre die Schuld nach 2 Jahren auf $60\,000\cdot 1{,}05^2=\luecke[35mm]$ € angewachsen.

b) Die 1. Annuität wurde am Ende des 1. Jahres gezahlt und ist bis zum Ende des 2. Jahres auf $7\,770{,}27\cdot 1{,}05\approx\luecke[35mm]$ € angewachsen. Die 2. Annuität wird am Ende des 2. Jahres gezahlt und zählt mit 7 770,27 €.

c) Restschuld nach 2 Jahren:

$$
RK_2=\luecke[30mm]-\luecke[30mm]-7\,770{,}27=\luecke[35mm]\,\text{€}
$$

d) Berechne den Endwert der beiden Annuitäten mit dem Bruch aus der Restschuldformel und vergleiche mit b):

$$
\frac{7\,770{,}27\cdot(1{,}05^2-1)}{0{,}05}=\luecke[35mm]\,\text{€}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $60\,000\cdot 1{,}05^2=66\,150$ €.

b) $7\,770{,}27\cdot 1{,}05\approx 8\,158{,}78$ €.

c) $RK_2=66\,150-8\,158{,}78-7\,770{,}27=50\,220{,}95$ €, genau der Wert aus dem Tilgungsplan.

d) $\frac{7\,770{,}27\cdot 0{,}1025}{0{,}05}\approx 15\,929{,}05$ €. Das ist $8\,158{,}78+7\,770{,}27=15\,929{,}05$ €, also der Wert beider Annuitäten am Ende des 2. Jahres.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Restschuld** $RK_k$ mit der Restschuldformel berechnen. Den Faktor $q^k$ nicht grob runden (mindestens 8 Nachkommastellen).
2. **Folgejahr $k+1$:** Zinsen aus der Restschuld zu Jahresbeginn, $Z_{k+1}=RK_k\cdot\frac{p}{100}$, dann Tilgung $T_{k+1}=A-Z_{k+1}$.
3. **Letztes Jahr $n$:** $RK_{n-1}$ mit der Restschuldformel berechnen. Die letzte Annuität ist Tilgung plus Zinsen: $A_n=RK_{n-1}\cdot q$.
4. **Rundungsdifferenz:** $A_n$ mit der vereinbarten Annuität $A$ vergleichen und angeben, ob die letzte Annuität darüber oder darunter liegt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Annuitätendarlehen über 120 000 € zu 4 % hat eine Laufzeit von 15 Jahren, die Annuität beträgt 10 792,93 €. Vervollständige die Rechnungen.

a) Restschuld nach 6 Jahren:

$$
\begin{aligned}
RK_6&=120\,000\cdot 1{,}04^6-\frac{10\,792{,}93\cdot(1{,}04^6-1)}{0{,}04}\\
&\approx 151\,838{,}28-\luecke[35mm]\approx\luecke[35mm]\,\text{€}
\end{aligned}
$$

b) Zinsen und Tilgung im 7. Jahr:

$$
\begin{aligned}
Z_7&=RK_{\luecke[15mm]}\cdot 0{,}04\approx\luecke[30mm]\,\text{€}\\
T_7&=\luecke[30mm]-\luecke[30mm]=\luecke[30mm]\,\text{€}
\end{aligned}
$$

c) Letzte Annuität und Rundungsdifferenz:

$$
\begin{aligned}
RK_{14}&=120\,000\cdot 1{,}04^{14}-\frac{10\,792{,}93\cdot(1{,}04^{14}-1)}{0{,}04}\approx\luecke[35mm]\,\text{€}\\
A_{15}&=RK_{14}\cdot\luecke[15mm]\approx\luecke[35mm]\,\text{€}\\
A_{15}-A&\approx\luecke[25mm]\,\text{€}
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $RK_6\approx 151\,838{,}28-71\,589{,}24\approx 80\,249{,}04$ €.

b) $Z_7=RK_6\cdot 0{,}04\approx 80\,249{,}04\cdot 0{,}04\approx 3\,209{,}96$ € und $T_7=10\,792{,}93-3\,209{,}96=7\,582{,}97$ €.

c) $RK_{14}\approx 10\,377{,}86$ €, $A_{15}=RK_{14}\cdot 1{,}04\approx 10\,792{,}97$ € und $A_{15}-A\approx 10\,792{,}97-10\,792{,}93=0{,}04$ €. Die letzte Annuität liegt um 0,04 € über der vereinbarten Annuität.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="4,2,2,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Mit $1{,}0325^9\approx 1{,}33355381$:

$$
\begin{aligned}
RK_9&=80\,000\cdot 1{,}0325^9-\frac{6\,199{,}17\cdot(1{,}0325^9-1)}{0{,}0325}\\
&\approx 106\,684{,}30-63\,623{,}28\approx 43\,061{,}02\,\text{€}
\end{aligned}
$$

Die Restschuld nach 9 Jahren beträgt etwa 43 061,02 €.

b) $Z_{10}=43\,061{,}02\cdot 0{,}0325\approx 1\,399{,}48$ €

c) $T_{10}=6\,199{,}17-1\,399{,}48=4\,799{,}69$ €

d) Im 17. Jahr wird die Restschuld nach 16 Jahren getilgt:

$$
\begin{aligned}
RK_{16}&=80\,000\cdot 1{,}0325^{16}-\frac{6\,199{,}17\cdot(1{,}0325^{16}-1)}{0{,}0325}\approx 6\,004{,}11\,\text{€}\\
A_{17}&=RK_{16}\cdot 1{,}0325\approx 6\,199{,}24\,\text{€}
\end{aligned}
$$

Die letzte Annuität liegt um $6\,199{,}24-6\,199{,}17=0{,}07$ € über der vereinbarten Annuität.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Rundungsdifferenz der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Annuitätendarlehen über 150 000 € zu 3 % hat eine Laufzeit von 20 Jahren, die Annuität beträgt 10 082,36 €.

a) Ist nach der halben Laufzeit auch die Hälfte des Darlehens getilgt? Begründe mit einer Rechnung.

<div class="ab-raum" style="--zeilen:4"></div>

b) Bestimme, nach wie vielen Jahren die Restschuld auf die Hälfte des Darlehens gesunken ist.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Nein. Mit $1{,}03^{10}\approx 1{,}34391638$:

$$
\begin{aligned}
RK_{10}&=150\,000\cdot 1{,}03^{10}-\frac{10\,082{,}36\cdot(1{,}03^{10}-1)}{0{,}03}\\
&\approx 201\,587{,}46-115\,582{,}96\approx 86\,004{,}50\,\text{€}
\end{aligned}
$$

Nach 10 Jahren sind erst $150\,000-86\,004{,}50=63\,995{,}50$ € getilgt, weniger als die Hälfte. In den ersten Jahren ist die Tilgung klein, weil ein großer Teil der Annuität aus Zinsen besteht.

b) Mit der Restschuldformel mit $T_1$: $T_1=10\,082{,}36-150\,000\cdot 0{,}03=5\,582{,}36$ €. Gesucht ist $k$ mit $RK_k=75\,000$:

$$
\begin{aligned}
75\,000&=150\,000-\frac{5\,582{,}36\cdot(1{,}03^k-1)}{0{,}03}\\
1{,}03^k-1&=\frac{75\,000\cdot 0{,}03}{5\,582{,}36}\approx 0{,}40306\\
k&=\log_{1{,}03}(1{,}40306)\approx 11{,}46
\end{aligned}
$$

Die Restschuld ist nach etwa 11,46 Jahren auf die Hälfte gesunken, deutlich nach der halben Laufzeit von 10 Jahren. (Mit der Restschuldformel mit $A$ ergibt sich derselbe Wert.)
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,6,7" data-titel="Abschlusscheck"></div>
</section>
