---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kapitalauf- und -abbau im Sachkontext lösen"
check_id: finanzmathematik__rentenrechnung__05
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/05-kapitalaufbau-abbau-sachaufgaben.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas hat ein Konto, das mit 2,5 % pro Jahr verzinst wird. Er spart darauf für sein erstes Auto und will später aus dem Guthaben die laufenden Kosten des Autos bezahlen. Oft liegt dabei schon Geld auf dem Konto, während weitere Beträge dazukommen oder abgehoben werden.

Das kennst du schon: Ein einmaliger Betrag, das **Startkapital** $K_0$, wächst in $n$ Jahren mit dem Zinsfaktor $q$ auf $K_0\cdot q^n$ (Zinseszins). Gleich hohe jährliche Zahlungen, die **Raten** $r$, bilden eine **Rente**; ihr Wert am Ende der Laufzeit ist der **Rentenendwert** $R_n=\frac{r\cdot(q^n-1)}{q-1}$ bei Zahlung am Jahresende (nachschüssig) und $\overline{R}_n=\frac{r\cdot q\cdot(q^n-1)}{q-1}$ bei Zahlung am Jahresanfang (vorschüssig). Gibt es ein Startkapital *und* Raten, werden beide Anteile verrechnet. Für das **Endkapital** nach $n$ Jahren gilt

$$
E_n=K_0\cdot q^n\pm R_n\qquad\text{bzw.}\qquad\overline{E}_n=K_0\cdot q^n\pm\overline{R}_n
$$

mit $+$, wenn die Raten eingezahlt werden (**Kapitalaufbau**), und $-$, wenn sie entnommen werden (**Kapitalabbau**).
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Welche Rechnung passt zur Situation? Kreuze an.

<table>
<thead><tr><th>Situation</th><th style="width:19mm; text-align:center">nur Zinses&shy;zins</th><th style="width:19mm; text-align:center">nur Rente</th><th style="width:19mm; text-align:center">Kapital&shy;aufbau</th><th style="width:19mm; text-align:center">Kapital&shy;abbau</th></tr></thead>
<tbody>
<tr><td>Jonas legt 2 000 € Geburtstagsgeld für sechs Jahre fest an und rührt das Konto nicht an.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Auf Jonas’ Konto liegen 800 € aus Ferienjobs. Fünf Jahre lang zahlt er jeweils am Jahresende 1 200 € ein.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jonas’ Cousin eröffnet ein neues Konto und zahlt vier Jahre lang jeweils zu Jahresbeginn 900 € ein.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jonas hat sein Sparziel erreicht. Von dem Guthaben hebt er nun jedes Jahr 1 000 € für Versicherung und Wartung ab.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Jonas’ Tante hat 15 000 € geerbt. Sie legt das Geld an und zahlt ab jetzt jedes Jahr 600 € dazu.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Nur Zinseszins: ein einmaliger Betrag, keine weiteren Zahlungen.
2. Kapitalaufbau: Startkapital (800 €) und regelmäßige Einzahlungen.
3. Nur Rente: regelmäßige Einzahlungen, aber kein Startkapital.
4. Kapitalabbau: Startkapital (das Guthaben) und regelmäßige Entnahmen.
5. Kapitalaufbau: Startkapital (15 000 €) und regelmäßige Einzahlungen.
</div>
</section>

<div class="ab-info" markdown="1">
In Sachaufgaben steht nicht dabei, welche Größe fehlt. Das verrät die Frage. Typische Formulierungen:

| Formulierung | Bedeutung |
|---|---|
| „Welcher Betrag ist danach noch vorhanden?“ | Endkapital gesucht |
| „Am Ende sollen noch 8 000 € vorhanden sein.“ | Endkapital gegeben: $E_n=8\,000$ |
| „Wie lange reicht das Kapital?“ | $n$ gesucht, mit $E_n=0$ |
| „Welcher Betrag muss heute einmalig angelegt werden?“ | $K_0$ gesucht |
| „Welchen Betrag kann sie jährlich entnehmen?“ | $r$ gesucht |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Kombination erkennen:** Gibt es ein Startkapital und regelmäßige Zahlungen?
2. **Auf- oder Abbau:** Einzahlungen → $+$, Entnahmen → $-$.
3. **Zahlungsweise:** Jahresende → nachschüssig ($E_n$ mit $R_n$), Jahresanfang → vorschüssig ($\overline{E}_n$ mit $\overline{R}_n$). Sie betrifft nur die Raten; das Startkapital wird immer $n$ Jahre verzinst.
4. **Gegeben und gesucht:** Von Startkapital, Rate, Laufzeit und Endkapital fehlt eine Größe; der Zinssatz ist gegeben.
5. **Rechnen:** Werte einsetzen und nach der gesuchten Größe auflösen. Ist $n$ gesucht: Bruch ausrechnen, ausmultiplizieren, $q^n$ zusammenfassen, dann $n=\log_q(\ldots)$.
6. **Antwortsatz** mit Einheit, die Laufzeit in Jahren auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Auch in Jonas’ Familie wird gespart und entnommen:

1. Jonas’ Schwester Lea hat 4 000 € zu 2 % angelegt und zahlt zusätzlich jeweils am Jahresende 600 € ein. Nach wie vielen Jahren hat sie 12 000 €?
2. Jonas’ Großvater hat 40 000 € zu 3 % angelegt. Er will zwölf Jahre lang jeweils zu Jahresbeginn denselben Betrag abheben; danach sollen noch 10 000 € vorhanden sein. Welchen Betrag kann er jährlich abheben?
3. Jonas’ Eltern möchten in acht Jahren 30 000 € für eine neue Küche haben. Dafür zahlen sie jeweils am Jahresanfang 2 500 € auf ein Konto mit 2,5 % Zinsen ein. Welchen Betrag müssen sie zusätzlich heute einmalig anlegen?

a) Übersetze jeden Text: Trage die gegebenen Werte ein und setze bei der gesuchten Größe ein Fragezeichen. Für die Zahlungsweise genügt „vor“ oder „nach“.

| Text | Auf- oder Abbau | Zahlungs&shy;weise | $K_0$ | $r$ | $n$ | Endkapital |
|---|---|---|---|---|---|---|
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
{: .ab-ausfuelltabelle}

b) Stelle zu jedem Text die Gleichung mit den eingesetzten Werten auf. Lösen musst du sie nicht.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Text | Auf- oder Abbau | Zahlungs&shy;weise | $K_0$ | $r$ | $n$ | Endkapital |
|---|---|---|---|---|---|---|
| 1 | Aufbau | nachschüssig | 4 000 € | 600 € | ? | 12 000 € |
| 2 | Abbau | vorschüssig | 40 000 € | ? | 12 | 10 000 € |
| 3 | Aufbau | vorschüssig | ? | 2 500 € | 8 | 30 000 € |

b) Zur Kontrolle steht jeweils das Ergebnis dabei.

1. $12\,000=4\,000\cdot 1{,}02^n+\dfrac{600\cdot(1{,}02^n-1)}{0{,}02}$, also $n\approx 10{,}67$ Jahre
2. $10\,000=40\,000\cdot 1{,}03^{12}-\dfrac{r\cdot 1{,}03\cdot(1{,}03^{12}-1)}{0{,}03}$, also $r\approx 3\,217{,}34$ €
3. $30\,000=K_0\cdot 1{,}025^8+\dfrac{2\,500\cdot 1{,}025\cdot(1{,}025^8-1)}{0{,}025}$, also $K_0\approx 6\,248{,}92$ €

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Nach fünf Jahren Sparen hat Jonas 7 212,72 € auf seinem Konto, das mit 2,5 % pro Jahr verzinst wird. Ab jetzt hebt er jeweils am Jahresende 1 000 € für Versicherung und Wartung seines Autos ab. Wie lange reicht das Geld? Vervollständige die Rechnung.

$$
\begin{aligned}
\luecke[15mm]&=7\,212{,}72\cdot 1{,}025^n-\frac{1\,000\cdot(1{,}025^n-1)}{0{,}025}\\[1mm]
0&=7\,212{,}72\cdot 1{,}025^n-\luecke[30mm]\cdot(1{,}025^n-1)\\[1mm]
0&=\luecke[45mm]\cdot 1{,}025^n+\luecke[30mm]\\[1mm]
1{,}025^n&\approx\luecke[30mm]\\[1mm]
n&=\log_{1{,}025}\left(\luecke[30mm]\right)\approx\luecke[20mm]
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
„Wie lange reicht das Geld?“ bedeutet $E_n=0$:

$$
\begin{aligned}
0&=7\,212{,}72\cdot 1{,}025^n-\frac{1\,000\cdot(1{,}025^n-1)}{0{,}025}\\
0&=7\,212{,}72\cdot 1{,}025^n-40\,000\cdot(1{,}025^n-1)\\
0&=-32\,787{,}28\cdot 1{,}025^n+40\,000\\
1{,}025^n&=\frac{40\,000}{32\,787{,}28}\approx 1{,}2200\\
n&=\log_{1{,}025}(1{,}2200)\approx 8{,}05
\end{aligned}
$$

Das Geld reicht etwa 8,05 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="4,6,4,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) Kapitalabbau, vorschüssig, gesucht $r$:

$$
\begin{aligned}
42\,700&=125\,700\cdot 1{,}06^5-\frac{r\cdot 1{,}06\cdot(1{,}06^5-1)}{0{,}06}\\
42\,700&=168\,214{,}96-r\cdot 5{,}975319\\
r&=\frac{125\,514{,}96}{5{,}975319}\approx 21\,005{,}57\,\text{€}
\end{aligned}
$$

b) Kapitalaufbau, vorschüssig, gesucht $n$. Bruch ausrechnen: $\frac{1\,000\cdot 1{,}015}{0{,}015}\approx 67\,666{,}67$.

$$
\begin{aligned}
35\,600&=20\,000\cdot 1{,}015^n+\frac{1\,000\cdot 1{,}015\cdot(1{,}015^n-1)}{0{,}015}\\
35\,600&=20\,000\cdot 1{,}015^n+67\,666{,}67\cdot 1{,}015^n-67\,666{,}67\\
103\,266{,}67&=87\,666{,}67\cdot 1{,}015^n\\
1{,}015^n&=\frac{103\,266{,}67}{87\,666{,}67}\approx 1{,}1779\\
n&=\log_{1{,}015}(1{,}1779)\approx 11{,}00
\end{aligned}
$$

Nach etwa 11,00 Jahren ist das Guthaben erreicht.

c) Kapitalaufbau, nachschüssig, gesucht $K_0$:

$$
\begin{aligned}
59\,500&=K_0\cdot 1{,}06^9+\frac{1\,500\cdot(1{,}06^9-1)}{0{,}06}\\
59\,500&=K_0\cdot 1{,}06^9+17\,236{,}97\\
K_0&=\frac{42\,263{,}03}{1{,}689479}\approx 25\,015{,}42\,\text{€}
\end{aligned}
$$

d) Kapitalaufbau, nachschüssig, gesucht $E_6$:

$$
\begin{aligned}
E_6&=25\,000\cdot 1{,}055^6+\frac{8\,000\cdot(1{,}055^6-1)}{0{,}055}\\
&\approx 34\,471{,}07+55\,104{,}41=89\,575{,}48\,\text{€}
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="16" data-raum="4,6,3,4" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="16" markdown="1">
a) Kapitalabbau, nachschüssig, gesucht $r$:

$$
\begin{aligned}
9\,100&=28\,100\cdot 1{,}035^4-\frac{r\cdot(1{,}035^4-1)}{0{,}035}\\
9\,100&=32\,245{,}40-r\cdot 4{,}214943\\
r&=\frac{23\,145{,}40}{4{,}214943}\approx 5\,491{,}27\,\text{€}
\end{aligned}
$$

b) Kapitalabbau, vorschüssig, gesucht $n$ mit $\overline{E}_n=0$. Bruch ausrechnen: $\frac{3\,000\cdot 1{,}0225}{0{,}0225}\approx 136\,333{,}33$.

$$
\begin{aligned}
0&=11\,600\cdot 1{,}0225^n-\frac{3\,000\cdot 1{,}0225\cdot(1{,}0225^n-1)}{0{,}0225}\\
0&=11\,600\cdot 1{,}0225^n-136\,333{,}33\cdot 1{,}0225^n+136\,333{,}33\\
-136\,333{,}33&=-124\,733{,}33\cdot 1{,}0225^n\\
1{,}0225^n&=\frac{136\,333{,}33}{124\,733{,}33}\approx 1{,}0930\\
n&=\log_{1{,}0225}(1{,}0930)\approx 4{,}00
\end{aligned}
$$

Nach etwa 4,00 Jahren ist das Kapital aufgebraucht.

c) Kapitalaufbau, vorschüssig, gesucht $\overline{E}_6$:

$$
\begin{aligned}
\overline{E}_6&=5\,000\cdot 1{,}025^6+\frac{2\,000\cdot 1{,}025\cdot(1{,}025^6-1)}{0{,}025}\\
&\approx 5\,798{,}47+13\,094{,}86=18\,893{,}33\,\text{€}
\end{aligned}
$$

d) Kapitalabbau, nachschüssig, gesucht $K_0$:

$$
\begin{aligned}
19\,800&=K_0\cdot 1{,}015^6-\frac{5\,500\cdot(1{,}015^6-1)}{0{,}015}\\
19\,800&=K_0\cdot 1{,}015^6-34\,262{,}53\\
K_0&=\frac{54\,062{,}53}{1{,}0934433}\approx 49\,442{,}46\,\text{€}
\end{aligned}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass das Ergebnis der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Herr Albers hat 45 000 € zu 3 % pro Jahr angelegt. Er plant, zehn Jahre lang jeweils am Jahresanfang 5 500 € zu entnehmen. Prüfe durch eine Rechnung, ob das Kapital dafür reicht.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Kapitalabbau, vorschüssig. Das Endkapital nach zehn Jahren wäre

$$
\begin{aligned}
\overline{E}_{10}&=45\,000\cdot 1{,}03^{10}-\frac{5\,500\cdot 1{,}03\cdot(1{,}03^{10}-1)}{0{,}03}\\
&\approx 60\,476{,}24-64\,942{,}88=-4\,466{,}64\,\text{€}
\end{aligned}
$$

Das Endkapital ist negativ: Das Kapital reicht nicht für alle zehn Entnahmen, es ist schon vorher aufgebraucht.

Anderer Weg: Mit $\overline{E}_n=0$ ergibt sich $1{,}03^n=\frac{188\,833{,}33}{143\,833{,}33}\approx 1{,}312862$ und $n\approx 9{,}21$. Das Kapital reicht nur etwa 9,21 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,6,7" data-titel="Abschlusscheck"></div>
</section>
