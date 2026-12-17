---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Die Rentenbarwertformel anwenden und umformen"
check_id: finanzmathematik__rentenrechnung__02
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/02-rentenbarwert-umformen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas beginnt nach dem Abitur ein Studium. Seine Großeltern wollen ihn unterstützen: Fünf Jahre lang soll er jeweils am Ende eines Jahres 3 000 € bekommen. Dafür legen sie heute einmalig einen Betrag auf ein Konto, das mit 2,5 % pro Jahr verzinst wird. Aus diesem Konto werden die Zahlungen an Jonas geleistet; nach der letzten Zahlung ist es leer.

Eine solche Folge gleich hoher Zahlungen in gleichen Zeitabständen heißt **Rente**, die einzelne Zahlung **Rate** $r$. Wird jeweils am Jahresende gezahlt, heißt die Rente **nachschüssig**, wird am Jahresanfang gezahlt, **vorschüssig**. Zum Zinssatz $p$ (in Prozent) gehört der **Zinsfaktor** $q=1+\frac{p}{100}$, hier $q=1{,}025$. Der Betrag, der heute angelegt werden muss, damit daraus alle Raten gezahlt werden können, heißt **Rentenbarwert**: $R_0$, bei einer vorschüssigen Rente mit Querstrich $\overline{R}_0$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Angenommen, Jonas soll nur eine einzige Zahlung von 3 000 € bekommen, und zwar in einem Jahr. Welchen Betrag müssten die Großeltern heute dafür anlegen?

<div class="ab-raum" style="--zeilen:2"></div>

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für die fünf Zahlungen an Jonas müssen die Großeltern heute weniger als 15 000 € anlegen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wäre der Zinssatz höher, müssten die Großeltern heute weniger anlegen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bekommt Jonas das Geld jeweils am Jahresanfang statt am Jahresende, müssen die Großeltern heute weniger anlegen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bekommt Jonas jedes Jahr 6 000 € statt 3 000 €, müssen die Großeltern heute doppelt so viel anlegen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bekommt Jonas zehn statt fünf Jahre lang 3 000 €, müssen die Großeltern heute doppelt so viel anlegen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Die 3 000 € werden um ein Jahr abgezinst: $\frac{3\,000}{1{,}025}\approx 2\,926{,}83$ €. Dieser Betrag wächst in einem Jahr mit Zinsen auf 3 000 €.

b)

1. Richtig: Das angelegte Geld bringt bis zur Auszahlung Zinsen. Nötig sind etwa 13 937,49 €.
2. Richtig: Bei höherem Zinssatz bringt das Geld mehr Zinsen, es muss weniger angelegt werden.
3. Falsch: Jede Zahlung ist ein Jahr früher fällig, das Geld liegt kürzer auf dem Konto und bringt weniger Zinsen. Nötig sind etwa 14 285,92 €, also mehr.
4. Richtig: Jede Rate verdoppelt sich, damit auch jeder abgezinste Betrag und ihre Summe.
5. Falsch: Es ist weniger als doppelt so viel. Die zusätzlichen Raten werden erst später gezahlt und deshalb stärker abgezinst. Nötig sind etwa 26 256,19 €.
</div>
</section>

<div class="ab-info" markdown="1">
Aus dem Rentenendwert $R_n=\frac{r\cdot(q^n-1)}{q-1}$, dem Wert aller Raten am Ende der Laufzeit von $n$ Jahren, erhält man den Rentenbarwert durch Abzinsen auf den Zeitpunkt $0$, genau wie bei einer Einmalzahlung mit der Zinseszinsformel. Bei einer vorschüssigen Rente wird ebenso der vorschüssige Endwert $\overline{R}_n=\frac{r\cdot q\cdot(q^n-1)}{q-1}$ abgezinst:

$$
R_0=\frac{R_n}{q^n}=\frac{r\cdot(q^n-1)}{q^n\cdot(q-1)}\qquad\qquad\overline{R}_0=\frac{\overline{R}_n}{q^n}=\frac{r\cdot q\cdot(q^n-1)}{q^n\cdot(q-1)}
$$

Die Barwertformeln unterscheiden sich von den Endwertformeln nur durch den zusätzlichen Faktor $q^n$ im Nenner. In jeder Formel hängen vier Größen zusammen: der Barwert, die Rate $r$, die Laufzeit $n$ und der Zinsfaktor $q$. Sind drei davon bekannt, lässt sich die vierte bestimmen; nach $q$ wird hier nicht aufgelöst.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Formel wählen:** nachschüssig $R_0$, vorschüssig $\overline{R}_0$. Den Zinsfaktor $q$ aus $p$ bilden.
2. **Einsetzen:** die drei bekannten Werte.
3. **Nach der gesuchten Größe auflösen:**
   - Barwert: ausrechnen.
   - $r$: den Bruch ohne $r$ ausrechnen, dann durch diesen Faktor teilen.
   - $n$: $q^n$ steht im Zähler und im Nenner. Die Gleichung mit dem Nenner multiplizieren, alle Glieder mit $q^n$ auf eine Seite bringen und zusammenfassen, nach $q^n$ auflösen, dann $n=\log_q(\ldots)$.
4. **Ergebnis** mit Einheit angeben, auch die Laufzeit $n$ in Jahren auf zwei Nachkommastellen gerundet.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jonas' Großeltern legen heute einen Betrag auf ein Konto, das mit 2,5 % pro Jahr verzinst wird. Aus diesem Konto bekommt Jonas jedes Jahr eine feste Rate, bis es leer ist. Vervollständige die Rechnungen.

a) Die Großeltern legen 13 000 € an. Jonas bekommt das Geld fünf Jahre lang jeweils am Jahresanfang. Wie hoch ist die Rate?

$$
\begin{aligned}
13\,000&=\frac{r\cdot 1{,}025\cdot(1{,}025^5-1)}{1{,}025^5\cdot 0{,}025}\\
13\,000&=r\cdot\luecke[35mm]\\
r&=13\,000:\luecke[35mm]\approx\luecke[40mm]\,\text{€}
\end{aligned}
$$

b) Die Großeltern legen 20 000 € an. Jonas bekommt jeweils am Jahresende 3 000 €. Wie lange reicht das Geld?

$$
\begin{aligned}
20\,000&=\frac{3\,000\cdot(1{,}025^n-1)}{1{,}025^n\cdot 0{,}025}\\
20\,000\cdot 0{,}025\cdot 1{,}025^n&=3\,000\cdot 1{,}025^n-3\,000\\
\luecke[25mm]\cdot 1{,}025^n-3\,000\cdot 1{,}025^n&=-3\,000\\
\luecke[30mm]\cdot 1{,}025^n&=-3\,000\\
1{,}025^n&=\luecke[25mm]\\
n&=\log_{1{,}025}(\luecke[25mm])\approx\luecke[20mm]
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $\frac{1{,}025\cdot(1{,}025^5-1)}{1{,}025^5\cdot 0{,}025}\approx 4{,}76197$, also $13\,000=r\cdot 4{,}76197$ und $r=\frac{13\,000}{4{,}76197}\approx 2\,729{,}96$ €.

b) $20\,000\cdot 0{,}025=500$, also $500\cdot 1{,}025^n-3\,000\cdot 1{,}025^n=-3\,000$ und $-2\,500\cdot 1{,}025^n=-3\,000$. Daraus folgt $1{,}025^n=1{,}2$ und $n=\log_{1{,}025}(1{,}2)\approx 7{,}38$. Das Geld reicht etwa 7,38 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="9" data-raum="4,7,3" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) $5\,780=r\cdot\frac{1{,}02^{15}-1}{1{,}02^{15}\cdot 0{,}02}=r\cdot 12{,}849264$, also $r=\frac{5\,780}{12{,}849264}\approx 449{,}83$ €

b)

$$
\begin{aligned}
26\,750\cdot 0{,}045\cdot 1{,}045^n&=2\,200\cdot 1{,}045^n-2\,200\\
1\,203{,}75\cdot 1{,}045^n-2\,200\cdot 1{,}045^n&=-2\,200\\
-996{,}25\cdot 1{,}045^n&=-2\,200\\
1{,}045^n&=\frac{2\,200}{996{,}25}\approx 2{,}2083\\
n&=\log_{1{,}045}(2{,}2083)\approx 18{,}00
\end{aligned}
$$

Die Laufzeit beträgt etwa 18,00 Jahre.

c)

$$
R_0=\frac{400\cdot(1{,}0425^{25}-1)}{1{,}0425^{25}\cdot 0{,}0425}=\frac{400\cdot 1{,}8307505}{2{,}8307505\cdot 0{,}0425}\approx 6\,086{,}93\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="4" data-raum="3,7,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a)

$$
R_0=\frac{9\,000\cdot(1{,}07^{17}-1)}{1{,}07^{17}\cdot 0{,}07}=\frac{9\,000\cdot 2{,}1588152}{3{,}1588152\cdot 0{,}07}\approx 87\,869{,}01\,\text{€}
$$

b) Mit $3\,500\cdot 1{,}06=3\,710$:

$$
\begin{aligned}
41\,400\cdot 0{,}06\cdot 1{,}06^n&=3\,710\cdot 1{,}06^n-3\,710\\
2\,484\cdot 1{,}06^n-3\,710\cdot 1{,}06^n&=-3\,710\\
-1\,226\cdot 1{,}06^n&=-3\,710\\
1{,}06^n&=\frac{3\,710}{1\,226}\approx 3{,}0261\\
n&=\log_{1{,}06}(3{,}0261)\approx 19{,}00
\end{aligned}
$$

Die Laufzeit beträgt etwa 19,00 Jahre.

c) $11\,700=r\cdot\frac{1{,}0175\cdot(1{,}0175^4-1)}{1{,}0175^4\cdot 0{,}0175}=r\cdot 3{,}897984$, also $r=\frac{11\,700}{3{,}897984}\approx 3\,001{,}55$ €

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,7,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Laufzeit der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Eine Stiftung soll jedes Jahr am Jahresende einen Preis von 4 500 € vergeben. Das Geld dafür wird einmalig angelegt und mit 3 % pro Jahr verzinst.

a) Zeige, dass sich der nachschüssige Rentenbarwert $R_0=\frac{r\cdot(q^n-1)}{q^n\cdot(q-1)}$ schreiben lässt als $R_0=\frac{r}{q-1}\cdot\left(1-\frac{1}{q^n}\right)$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Begründe mit a): Wie lange der Preis auch vergeben werden soll, der Barwert bleibt stets unter 150 000 €.

<div class="ab-raum" style="--zeilen:3"></div>

c) Die Stiftung legt genau 150 000 € an. Zeige, dass sie den Preis dann für immer vergeben kann.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Den Bruch zerlegen:

$$
R_0=\frac{r\cdot(q^n-1)}{q^n\cdot(q-1)}=\frac{r}{q-1}\cdot\frac{q^n-1}{q^n}=\frac{r}{q-1}\cdot\left(1-\frac{1}{q^n}\right)
$$

b) Hier ist $\frac{r}{q-1}=\frac{4\,500}{0{,}03}=150\,000$. Wegen $q>1$ ist $\frac{1}{q^n}>0$, die Klammer also stets kleiner als $1$ und damit $R_0<150\,000$ €. Mit wachsendem $n$ wird $\frac{1}{q^n}$ immer kleiner, $R_0$ nähert sich 150 000 € (z. B. $n=50$: $R_0\approx 115\,783{,}94$ €).

c) In jedem Jahr bringen 150 000 € genau $150\,000\cdot 0{,}03=4\,500$ € Zinsen. Am Jahresende wird nur der Zins ausgezahlt, das Kapital bleibt 150 000 €, und das wiederholt sich jedes Jahr.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,5,6,7" data-titel="Abschlusscheck"></div>
</section>
