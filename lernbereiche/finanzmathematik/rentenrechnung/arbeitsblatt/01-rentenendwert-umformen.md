---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Die Rentenendwertformel anwenden und umformen"
check_id: finanzmathematik__rentenrechnung__01
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/01-rentenendwert-umformen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas spart für sein erstes Auto: Fünf Jahre lang zahlt er jeweils am Ende eines Jahres 1 200 € auf ein Konto ein, das mit 2,5 % pro Jahr verzinst wird. Eine solche Folge gleich hoher Zahlungen in gleichen Zeitabständen heißt **Rente**, die einzelne Zahlung **Rate** $r$. Wird jeweils am Jahresende gezahlt, heißt die Rente **nachschüssig**, wird am Jahresanfang gezahlt, **vorschüssig**.

Die Zinsen bleiben auf dem Konto. Wie beim Zinseszins wächst jeder eingezahlte Betrag in einem Jahr um den **Zinsfaktor** $q=1+\frac{p}{100}$, hier $q=1{,}025$, in $k$ Jahren also auf das $q^k$-Fache. Der **Rentenendwert** ist das Guthaben am Ende des letzten Jahres der Laufzeit von $n$ Jahren. Er heißt $R_n$, bei einer vorschüssigen Rente mit Querstrich $\overline{R}_n$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Jonas zahlt fünf Jahre lang jeweils am Jahresende 1 200 € ein. Wie viele Jahre wird jede Rate bis zum Ende des 5. Jahres verzinst? Trage ein.

| Rate gezahlt am Ende von Jahr | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Jahre verzinst | | | | | |
{: .ab-ausfuelltabelle}

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Nach fünf Jahren hat Jonas mehr als 6 000 € auf dem Konto.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die erste Rate bringt Jonas mehr Zinsen als die letzte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zahlt Jonas jeweils am Jahresanfang statt am Jahresende, hat er nach fünf Jahren weniger Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zahlt Jonas jedes Jahr 2 400 € statt 1 200 €, hat er nach fünf Jahren doppelt so viel Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Spart Jonas zehn statt fünf Jahre lang, hat er am Ende doppelt so viel Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Die Raten werden 4, 3, 2, 1 und 0 Jahre verzinst. Die letzte Rate wird am Ende des 5. Jahres eingezahlt und bringt keine Zinsen mehr.

b)

1. Richtig: Eingezahlt werden $5\cdot 1\,200=6\,000$ €, dazu kommen Zinsen. Das Guthaben beträgt etwa 6 307,59 €.
2. Richtig: Die erste Rate wird vier Jahre verzinst, die letzte gar nicht.
3. Falsch: Bei Zahlung am Jahresanfang wird jede Rate ein Jahr länger verzinst, Jonas hat also mehr Geld.
4. Richtig: Jede Rate und damit jeder aufgezinste Betrag verdoppelt sich, also auch die Summe.
5. Falsch: Er hat mehr als doppelt so viel. Die ersten fünf Raten werden fünf Jahre länger verzinst, außerdem kommen fünf weitere Raten mit Zinsen hinzu. Das Guthaben beträgt dann etwa 13 444,06 €.
</div>
</section>

<div class="ab-info" markdown="1">
Der Rentenendwert ist die Summe aller Raten, jede bis zum Ende der Laufzeit aufgezinst. Bei einer nachschüssigen Rente wird die erste Rate $n-1$ Jahre verzinst, die letzte gar nicht:

$$
R_n=r\cdot q^{n-1}+r\cdot q^{n-2}+\dots+r\cdot q+r
$$

Diese Summe lässt sich zur **nachschüssigen Rentenendwertformel** zusammenfassen. Bei einer vorschüssigen Rente wird jede Rate ein Jahr länger verzinst, der Endwert ist deshalb um den Faktor $q$ größer:

$$
R_n=\frac{r\cdot(q^n-1)}{q-1}\qquad\qquad\overline{R}_n=\frac{r\cdot q\cdot(q^n-1)}{q-1}
$$

In jeder Formel hängen vier Größen zusammen: der Endwert, die Rate $r$, die Laufzeit $n$ und der Zinsfaktor $q$. Sind drei davon bekannt, lässt sich die vierte bestimmen; nach $q$ wird hier nicht aufgelöst.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Formel wählen:** nachschüssig $R_n$, vorschüssig $\overline{R}_n$. Den Zinsfaktor $q$ aus $p$ bilden.
2. **Einsetzen:** die drei bekannten Werte.
3. **Nach der gesuchten Größe auflösen:**
   - Endwert: ausrechnen.
   - $r$: den Bruch ohne $r$ ausrechnen, dann durch diesen Faktor teilen.
   - $n$: zuerst nach $q^n$ auflösen, dann $n=\log_q(\ldots)$.
4. **Ergebnis** mit Einheit angeben, auch die Laufzeit $n$ in Jahren auf zwei Nachkommastellen gerundet.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jonas zahlt jeweils am Ende eines Jahres eine feste Rate auf ein Konto ein, das mit 2,5 % pro Jahr verzinst wird. Vervollständige die Rechnungen.

a) Welche Rate muss Jonas zahlen, damit er nach 5 Jahren 7 000 € hat?

$$
\begin{aligned}
7\,000&=\frac{r\cdot(1{,}025^5-1)}{1{,}025-1}\\
7\,000&=r\cdot\luecke[35mm]\\
r&=7\,000:\luecke[35mm]\approx\luecke[40mm]\,\text{€}
\end{aligned}
$$

b) Jonas zahlt jedes Jahr 1 200 € ein. Wie lange dauert es, bis er 9 000 € hat?

$$
\begin{aligned}
9\,000&=\frac{1\,200\cdot(1{,}025^n-1)}{0{,}025}\\
9\,000\cdot 0{,}025&=1\,200\cdot(1{,}025^n-1)\\
1{,}025^n-1&=\luecke[30mm]\\
1{,}025^n&=\luecke[30mm]\\
n&=\log_{1{,}025}(\luecke[30mm])\approx\luecke[20mm]
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $\frac{1{,}025^5-1}{0{,}025}\approx 5{,}25633$, also $7\,000=r\cdot 5{,}25633$ und $r=\frac{7\,000}{5{,}25633}\approx 1\,331{,}73$ €.

b) $9\,000\cdot 0{,}025=225$, also $1{,}025^n-1=\frac{225}{1\,200}=0{,}1875$, $1{,}025^n=1{,}1875$ und $n=\log_{1{,}025}(1{,}1875)\approx 6{,}96$. Es dauert etwa 6,96 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="6,4,2" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) $37\,800\cdot 0{,}045=1\,701=3\,500\cdot(1{,}045^n-1)$, also $1{,}045^n=\frac{1\,701}{3\,500}+1=1{,}486$ und $n=\log_{1{,}045}(1{,}486)\approx 9{,}00$ Jahre.

b) $175\,900=r\cdot\frac{1{,}07^{15}-1}{0{,}07}=r\cdot 25{,}129022$, also $r=\frac{175\,900}{25{,}129022}\approx 6\,999{,}87$ €

c)

$$
R_{13}=\frac{7\,000\cdot(1{,}0225^{13}-1)}{0{,}0225}=\frac{7\,000\cdot 0{,}3354361}{0{,}0225}\approx 104\,357{,}90\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="6,2,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) $14\,040\cdot 0{,}06=842{,}40=2\,350\cdot 1{,}06\cdot(1{,}06^n-1)=2\,491\cdot(1{,}06^n-1)$, also $1{,}06^n=\frac{842{,}40}{2\,491}+1\approx 1{,}3382$ und $n=\log_{1{,}06}(1{,}3382)\approx 5{,}00$ Jahre.

b)

$$
R_{17}=\frac{1\,050\cdot(1{,}07^{17}-1)}{0{,}07}=\frac{1\,050\cdot 2{,}1588152}{0{,}07}\approx 32\,382{,}23\,\text{€}
$$

c) $52\,520=r\cdot\frac{1{,}0325\cdot(1{,}0325^{25}-1)}{0{,}0325}=r\cdot 38{,}904531$, also $r=\frac{52\,520}{38{,}904531}\approx 1\,349{,}97$ €

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="8" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Laufzeit der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Eine nachschüssige Rente mit der Rate $r$ und eine vorschüssige Rente mit der Rate $\overline{r}$ laufen beide $n$ Jahre lang zum selben Zinssatz.

a) Zeige: Beide Renten erreichen genau dann denselben Endwert, wenn $\overline{r}=\frac{r}{q}$ ist.

<div class="ab-raum" style="--zeilen:4"></div>

b) Eine nachschüssige Rente mit 3 000 € pro Jahr wird mit 3,5 % verzinst. Wie hoch muss die Rate einer vorschüssigen Rente sein, damit sie bei gleicher Laufzeit denselben Endwert erreicht?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Gleichsetzen der beiden Endwerte:

$$
\frac{\overline{r}\cdot q\cdot(q^n-1)}{q-1}=\frac{r\cdot(q^n-1)}{q-1}
$$

Beide Seiten durch den Faktor $\frac{q^n-1}{q-1}$ teilen (er ist für $q>1$ und $n\ge 1$ positiv): $\overline{r}\cdot q=r$, also $\overline{r}=\frac{r}{q}$. Die Laufzeit fällt dabei heraus.

b) $\overline{r}=\frac{3\,000}{1{,}035}\approx 2\,898{,}55$ €, unabhängig von der Laufzeit.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,5,6,7" data-titel="Abschlusscheck"></div>
</section>
