---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Angebote mit Renten über Barwerte vergleichen"
check_id: finanzmathematik__rentenrechnung__06
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/06-kapitalvergleich-renten.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas’ Tante will ihm beim Kauf seines ersten Autos helfen und stellt drei Varianten zur Wahl:

- Angebot A: 5 600 € sofort.
- Angebot B: 2 500 € sofort und 3 500 € in drei Jahren.
- Angebot C: Fünf Jahre lang jeweils am Jahresende 1 200 €.

Jonas’ Konto wird mit 2,5 % pro Jahr verzinst.

Das kennst du schon: Ein Betrag $K_n$, der erst in $n$ Jahren fließt, entspricht heute dem Betrag $K_0=\frac{K_n}{q^n}$ (Zinseszins, abgezinst). Gleich hohe jährliche Zahlungen, die **Raten** $r$, bilden eine **Rente**. Ihr Wert zu Beginn der Laufzeit ist der **Rentenbarwert**: $R_0=\frac{r\cdot(q^n-1)}{q^n\cdot(q-1)}$ bei Zahlung am Jahresende (nachschüssig) und $\overline{R}_0=\frac{r\cdot q\cdot(q^n-1)}{q^n\cdot(q-1)}$ bei Zahlung am Jahresanfang (vorschüssig).
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Stimmt die Aussage zu den Angeboten der Tante? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:19mm; text-align:center">stimmt</th><th style="width:19mm; text-align:center">stimmt nicht</th></tr></thead>
<tbody>
<tr><td>Mit Angebot B und mit Angebot C erhält Jonas insgesamt gleich viel Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>3 500 €, die Jonas erst in drei Jahren bekommt, sind heute weniger wert als 3 500 € sofort.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Angebot A ist für Jonas am wenigsten wert, weil es insgesamt am wenigsten Geld bringt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Zahlungen von Angebot C bilden eine nachschüssige Rente.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zahlte die Tante die 1 200 € jeweils am Jahresanfang, wäre Angebot C für Jonas mehr wert.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Stimmt: $2\,500+3\,500=6\,000$ € und $5\cdot 1\,200=6\,000$ €.
2. Stimmt: Wer die 3 500 € sofort hat, kann sie drei Jahre verzinst anlegen.
3. Stimmt nicht: Die Summe der Zahlungen sagt nichts über ihren heutigen Wert aus, weil spätere Zahlungen weniger wert sind als frühere. Erst der Vergleich der Barwerte zeigt, welches Angebot am meisten wert ist; tatsächlich ist Angebot C weniger wert als Angebot A.
4. Stimmt: Gezahlt wird jeweils am Jahresende.
5. Stimmt: Jede Rate käme ein Jahr früher und wäre damit mehr wert.
</div>
</section>

<div class="ab-info" markdown="1">
Zahlungen zu verschiedenen Zeitpunkten dürfen nicht einfach addiert werden: Ein Betrag, der früher fließt, kann länger verzinst angelegt werden. Für einen Vergleich werden alle Zahlungen auf denselben Zeitpunkt bezogen, meist auf heute: Man bestimmt ihren **Barwert**.

| Zahlung | Barwert |
|---|---|
| Betrag sofort | der Betrag selbst |
| Einmalzahlung $K_n$ in $n$ Jahren | $\frac{K_n}{q^n}$ |
| Rente, erste Rate in einem Jahr (nachschüssig) | $R_0$ |
| Rente, erste Rate sofort (vorschüssig) | $\overline{R}_0$ |
| nachschüssige Rente, erste Rate erst am Ende des Jahres $k+1$ | $\frac{R_0}{q^k}$ |

Der Rentenbarwert $R_0$ gibt den Wert einer nachschüssigen Rente ein Jahr vor ihrer ersten Rate an. Beginnt sie später, wird $R_0$ von dort aus noch $k$ Jahre bis heute abgezinst.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zahlungen einordnen:** Wann fließt welche Zahlung? Einmalzahlung oder Rente, nach- oder vorschüssig, sofort oder später beginnend?
2. **Barwerte bestimmen:** jede Zahlung auf heute beziehen.
3. **Addieren:** Barwerte innerhalb eines Angebots zusammenzählen.
4. **Entscheiden:** Wer das Geld erhält, wählt den höchsten Barwert; wer zahlt, den niedrigsten.
5. **Antwortsatz** mit den Barwerten in Euro.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Wie wird der Barwert der Zahlung bestimmt? Trage die passende Formel ein ($\frac{K_n}{q^n}$, $R_0$, $\overline{R}_0$ oder „keine“) und, falls zusätzlich abgezinst werden muss, den Faktor $q^k$.

| Zahlung | Formel | zusätzlich abzinsen mit |
|---|---|---|
| 7 000 € in 4 Jahren | | |
| 6 Raten zu je 1 500 €, die erste sofort | | |
| 5 000 € sofort | | |
| 6 Raten zu je 1 500 €, die erste am Ende des 4. Jahres | | |
| 6 Raten zu je 1 500 €, die erste in einem Jahr | | |
| 6 Raten zu je 1 500 €, die erste in zwei Jahren | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Zahlung | Formel | zusätzlich abzinsen mit |
|---|---|---|
| 7 000 € in 4 Jahren | $\frac{K_n}{q^n}$ mit $n=4$ | – |
| 6 Raten, die erste sofort | $\overline{R}_0$ | – |
| 5 000 € sofort | keine | – |
| 6 Raten, die erste am Ende des 4. Jahres | $R_0$ | $q^3$ |
| 6 Raten, die erste in einem Jahr | $R_0$ | – |
| 6 Raten, die erste in zwei Jahren | $R_0$ | $q^1$ |

Bei der vierten Zahlung liegt $R_0$ am Ende des 3. Jahres, bei der letzten am Ende des 1. Jahres. Ebenfalls richtig: die Raten als vorschüssige Rente auffassen, die zu Beginn des 4. bzw. 2. Jahres startet; dann $\overline{R}_0$, zusätzlich abgezinst mit $q^4$ bzw. $q^2$, denn $\overline{R}_0=R_0\cdot q$.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Jonas’ Tante bietet ihm A: 5 600 € sofort, B: 2 500 € sofort und 3 500 € in drei Jahren, C: fünf Jahre lang jeweils am Jahresende 1 200 €. Jonas’ Konto wird mit 2,5 % pro Jahr verzinst.

a) Vervollständige die Rechnung und entscheide für Jonas.

$$
\begin{aligned}
B_A&=5\,600\,\text{€}\\[1mm]
B_B&=2\,500+\frac{3\,500}{\luecke[30mm]}\approx 2\,500+\luecke[40mm]=\luecke[40mm]\,\text{€}\\[1mm]
B_C&=R_0=\frac{\luecke[25mm]\cdot\left(\luecke[30mm]-1\right)}{\luecke[30mm]\cdot 0{,}025}\approx\luecke[40mm]\,\text{€}
\end{aligned}
$$

Jonas sollte Angebot <span class="ab-luecke"></span> wählen.

b) Die Tante zahlt. Welches Angebot wäre für sie am günstigsten?

<div class="ab-raum" style="--zeilen:1"></div>

c) Die Tante möchte die fünf Raten von Angebot C erst ab dem Ende des 4. Jahres zahlen. Bestimme den Barwert von Angebot C in diesem Fall.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{aligned}
B_A&=5\,600\,\text{€}\\
B_B&=2\,500+\frac{3\,500}{1{,}025^3}\approx 2\,500+3\,250{,}10=5\,750{,}10\,\text{€}\\
B_C&=R_0=\frac{1\,200\cdot(1{,}025^5-1)}{1{,}025^5\cdot 0{,}025}\approx 5\,574{,}99\,\text{€}
\end{aligned}
$$

Jonas sollte Angebot B wählen: Es hat mit 5 750,10 € den höchsten Barwert, obwohl C insgesamt dieselben 6 000 € auszahlt.

b) Für die Tante ist Angebot C am günstigsten: Es hat mit 5 574,99 € den niedrigsten Barwert.

c) $R_0$ liegt jetzt ein Jahr vor der ersten Rate, also am Ende des 3. Jahres; zusätzlich um $k=3$ Jahre abzinsen:

$$
B_C=\frac{5\,574{,}99}{1{,}025^3}\approx 5\,176{,}93\,\text{€}
$$

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="9" data-raum="3,4,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
a) Die 79 000 € fließen in zwei Jahren:

$$
B_B=50\,200+\frac{79\,000}{1{,}025^2}\approx 50\,200+75\,193{,}34=125\,393{,}34\,\text{€}
$$

b) Die erste Zahlung erfolgt sofort: vorschüssige Rente mit $r=19\,500$ € und $n=7$.

$$
\begin{aligned}
B_C=\overline{R}_0&=\frac{19\,500\cdot 1{,}025\cdot(1{,}025^7-1)}{1{,}025^7\cdot 0{,}025}\\
&\approx 19\,500\cdot 6{,}508125\approx 126\,908{,}44\,\text{€}
\end{aligned}
$$

c) Herr Brandt zahlt, er wählt den niedrigsten Barwert: Angebot B mit 125 393,34 € (A: 130 000 €, C: 126 908,44 €).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="2" data-raum="3,5,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) Die 108 000 € fließen in vier Jahren:

$$
B_B=38\,800+\frac{108\,000}{1{,}045^4}\approx 38\,800+90\,564{,}63=129\,364{,}63\,\text{€}
$$

b) Nachschüssige Rente mit $r=22\,800$ € und $n=8$. Die erste Zahlung ist am Ende des 3. Jahres, $R_0$ liegt also am Ende des 2. Jahres; zusätzlich um $k=2$ Jahre abzinsen.

$$
\begin{aligned}
R_0&=\frac{22\,800\cdot(1{,}045^8-1)}{1{,}045^8\cdot 0{,}045}\approx 150\,386{,}20\,\text{€}\\
B_C&=\frac{150\,386{,}20}{1{,}045^2}\approx 137\,713{,}15\,\text{€}
\end{aligned}
$$

c) Familie Osterloh erhält das Geld, sie wählt den höchsten Barwert: Angebot C mit 137 713,15 € (A: 135 000 €, B: 129 364,63 €).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 6" data-zusatz="Angenommen, die erste Rate käme schon am Ende des 1. Jahres. Mit welcher Potenz von $q$ müsste $R_0$ dann zusätzlich abgezinst werden? Was folgt daraus für das Vorgehen in der fehlerhaften Lösung?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Verlag bietet einer Autorin für die Filmrechte an ihrem Roman 40 000 € sofort. Die Autorin würde lieber acht gleich hohe Jahreszahlungen erhalten, die erste sofort. Gerechnet wird mit einem Zinssatz von 3 %. Wie hoch muss eine Jahreszahlung mindestens sein, damit sich die Raten für die Autorin lohnen?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Die Raten lohnen sich, wenn ihr Barwert mindestens 40 000 € beträgt. Die erste Zahlung erfolgt sofort, also vorschüssig mit $n=8$:

$$
\begin{aligned}
40\,000&=\frac{r\cdot 1{,}03\cdot(1{,}03^8-1)}{1{,}03^8\cdot 0{,}03}\\
40\,000&\approx r\cdot 7{,}230283\\
r&\approx\frac{40\,000}{7{,}230283}\approx 5\,532{,}29\,\text{€}
\end{aligned}
$$

Eine Jahreszahlung muss mindestens etwa 5 532,29 € betragen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,7,9" data-titel="Abschlusscheck"></div>
</section>
