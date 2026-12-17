---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Rentenaufgaben im Sachkontext lösen"
check_id: finanzmathematik__rentenrechnung__03
gebiet: finanzmathematik
lernbereich: rentenrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/rentenrechnung/arbeitsblatt/03-rente-sachaufgaben.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Jonas hat nach dem Abitur gleich mehrere Geldfragen: Er spart für ein Auto, seine Großeltern wollen sein Studium unterstützen, und eine kleine Erbschaft soll sinnvoll angelegt werden. Hinter jeder dieser Fragen steckt eine **Rente**, also eine Folge gleich hoher Zahlungen in gleichen Zeitabständen; die einzelne Zahlung heißt **Rate** $r$. Gerechnet wird mit jährlichen Zahlungen und jährlicher Verzinsung zum Zinsfaktor $q$.

Wird jeweils am Jahresende gezahlt, heißt die Rente **nachschüssig**, wird am Jahresanfang gezahlt, **vorschüssig**. Der **Rentenendwert** ist der Wert aller Raten am Ende der Laufzeit von $n$ Jahren, der **Rentenbarwert** ihr Wert heute, also der Betrag, der heute angelegt werden muss, damit daraus alle Raten gezahlt werden können.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

In Texten wird die Zahlungsweise selten mit den Fachwörtern genannt. Ordne jede Formulierung zu.

<table>
<thead><tr><th>Die Raten werden gezahlt …</th><th style="width:26mm; text-align:center">vorschüssig</th><th style="width:26mm; text-align:center">nachschüssig</th></tr></thead>
<tbody>
<tr><td>… jeweils zu Beginn eines Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>… jeweils am 31. Dezember, erstmals am Ende des ersten Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>… ab heute jedes Jahr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>… jährlich, erstmals in einem Jahr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>… jährlich im Voraus.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>… jeweils nach Ablauf eines Jahres.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Vorschüssig: Gezahlt wird am Jahresanfang.
2. Nachschüssig: Der 31. Dezember ist das Jahresende.
3. Vorschüssig: Die erste Rate wird sofort gezahlt, also zu Beginn des ersten Jahres.
4. Nachschüssig: Die erste Rate fällt am Ende des ersten Jahres an.
5. Vorschüssig: „Im Voraus“ heißt zu Beginn des Jahres.
6. Nachschüssig: Gezahlt wird, wenn das Jahr abgelaufen ist.
</div>
</section>

<div class="ab-info" markdown="1">
Für Renten mit jährlichen Zahlungen gibt es vier Formeln, je nach Zahlungsweise und Bewertungszeitpunkt:

| | Endwert (Ende der Laufzeit) | Barwert (heute) |
|---|---|---|
| **nachschüssig** (Jahresende) | $R_n=\dfrac{r\cdot(q^n-1)}{q-1}$ | $R_0=\dfrac{r\cdot(q^n-1)}{q^n\cdot(q-1)}$ |
| **vorschüssig** (Jahresanfang) | $\overline{R}_n=\dfrac{r\cdot q\cdot(q^n-1)}{q-1}$ | $\overline{R}_0=\dfrac{r\cdot q\cdot(q^n-1)}{q^n\cdot(q-1)}$ |

Der Querstrich steht für vorschüssig: Jede Rate wird ein Jahr länger verzinst, deshalb der zusätzliche Faktor $q$ im Zähler. Der Barwert entsteht aus dem Endwert durch Abzinsen, deshalb steht beim Barwert zusätzlich $q^n$ im Nenner.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Wann wird gezahlt?** Jahresanfang → vorschüssig, Jahresende → nachschüssig.
2. **Wann wird bewertet?** Guthaben am Ende der Laufzeit → Endwert; heute angelegter oder nötiger Betrag, Einmalzahlung statt Rente → Barwert.
3. **Was ist gesucht?** End- oder Barwert, Rate $r$ oder Laufzeit $n$; die übrigen Größen sind gegeben.
4. **Rechnen:** passende Formel wählen, Werte einsetzen, nach der gesuchten Größe auflösen. Ist $n$ gesucht: nach $q^n$ auflösen (beim Barwert zuerst mit dem Nenner multiplizieren), dann $n=\log_q(\ldots)$.
5. **Antwortsatz** mit Einheit, die Laufzeit in Jahren auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jonas' Geldfragen:

1. Jonas zahlt sechs Jahre lang jeweils zu Jahresbeginn 1 500 € auf ein Sparkonto ein, das mit 2 % verzinst wird. Wie viel Geld hat er am Ende des sechsten Jahres?
2. Jonas' Großeltern wollen ihm fünf Jahre lang jeweils am Jahresende 3 000 € zahlen. Welchen Betrag müssen sie dafür heute zu 2,5 % anlegen?
3. Jonas möchte in vier Jahren 8 000 € für ein Auto haben. Dafür zahlt er jeweils am Jahresende einen festen Betrag auf ein Konto mit 3 % Zinsen ein. Wie hoch muss dieser Betrag sein?
4. Jonas legt eine Erbschaft von 20 000 € zu 3 % an und hebt jeweils zu Beginn eines Jahres 2 500 € ab. Wie lange reicht das Geld?
5. Jonas zahlt ab heute jedes Jahr 1 000 € auf ein Konto mit 2 % Zinsen ein. Nach wie vielen Jahren hat er 10 000 €?

a) Ordne jede Frage ein.

| Frage | Zahlungsweise | End- oder Barwert | gesucht |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
{: .ab-ausfuelltabelle}

b) Stelle zu jeder Frage die Gleichung mit den eingesetzten Werten auf. Lösen musst du sie nicht.

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Frage | Zahlungsweise | End- oder Barwert | gesucht |
|---|---|---|---|
| 1 | vorschüssig | Endwert | $\overline{R}_6$ |
| 2 | nachschüssig | Barwert | $R_0$ |
| 3 | nachschüssig | Endwert | $r$ |
| 4 | vorschüssig | Barwert | $n$ |
| 5 | vorschüssig | Endwert | $n$ |

b) Zur Kontrolle steht jeweils das Ergebnis dabei.

1. $\overline{R}_6=\dfrac{1\,500\cdot 1{,}02\cdot(1{,}02^6-1)}{0{,}02}\approx 9\,651{,}43$ €
2. $R_0=\dfrac{3\,000\cdot(1{,}025^5-1)}{1{,}025^5\cdot 0{,}025}\approx 13\,937{,}49$ €
3. $8\,000=\dfrac{r\cdot(1{,}03^4-1)}{0{,}03}$, also $r\approx 1\,912{,}22$ €
4. $20\,000=\dfrac{2\,500\cdot 1{,}03\cdot(1{,}03^n-1)}{1{,}03^n\cdot 0{,}03}$, also $n\approx 8{,}97$ Jahre
5. $10\,000=\dfrac{1\,000\cdot 1{,}02\cdot(1{,}02^n-1)}{0{,}02}$, also $n\approx 9{,}04$ Jahre

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="3,5,4,3" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) Nachschüssig, Endwert, gesucht $R_{18}$:

$$
R_{18}=\frac{7\,500\cdot(1{,}04^{18}-1)}{0{,}04}=\frac{7\,500\cdot 1{,}02581652}{0{,}04}\approx 192\,340{,}60\,\text{€}
$$

b) Nachschüssig, Endwert, gesucht $n$:

$$
\begin{aligned}
238\,600&=\frac{5\,000\cdot(1{,}05^n-1)}{0{,}05}\\
11\,930&=5\,000\cdot(1{,}05^n-1)\\
1{,}05^n&=\frac{11\,930}{5\,000}+1=3{,}386\\
n&=\log_{1{,}05}(3{,}386)\approx 25{,}00
\end{aligned}
$$

Nach etwa 25,00 Jahren ist das Guthaben erreicht.

c) Vorschüssig, Endwert, gesucht $r$:

$$
155\,700=r\cdot\frac{1{,}03\cdot(1{,}03^{16}-1)}{0{,}03}=r\cdot 20{,}761588,\qquad r=\frac{155\,700}{20{,}761588}\approx 7\,499{,}43\,\text{€}
$$

d) Nachschüssig, Barwert, gesucht $R_0$:

$$
R_0=\frac{8\,500\cdot(1{,}07^{24}-1)}{1{,}07^{24}\cdot 0{,}07}=\frac{8\,500\cdot 4{,}0723670}{5{,}0723670\cdot 0{,}07}\approx 97\,489{,}34\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="6,3,3,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Vorschüssig, Barwert, gesucht $n$. Mit $30\,000\cdot 1{,}015=30\,450$:

$$
\begin{aligned}
255\,000\cdot 0{,}015\cdot 1{,}015^n&=30\,450\cdot 1{,}015^n-30\,450\\
3\,825\cdot 1{,}015^n-30\,450\cdot 1{,}015^n&=-30\,450\\
-26\,625\cdot 1{,}015^n&=-30\,450\\
1{,}015^n&=\frac{30\,450}{26\,625}\approx 1{,}1437\\
n&=\log_{1{,}015}(1{,}1437)\approx 9{,}02
\end{aligned}
$$

Sie kann den Betrag etwa 9,02 Jahre lang entnehmen.

b) Nachschüssig, Barwert, gesucht $R_0$:

$$
R_0=\frac{25\,000\cdot(1{,}015^5-1)}{1{,}015^5\cdot 0{,}015}=\frac{25\,000\cdot 0{,}0772840}{1{,}0772840\cdot 0{,}015}\approx 119\,566{,}12\,\text{€}
$$

c) Nachschüssig, Endwert, gesucht $R_3$:

$$
R_3=\frac{15\,000\cdot(1{,}035^3-1)}{0{,}035}=\frac{15\,000\cdot 0{,}108717875}{0{,}035}\approx 46\,593{,}38\,\text{€}
$$

d) Nachschüssig, Barwert, gesucht $r$:

$$
187\,000=r\cdot\frac{1{,}065^5-1}{1{,}065^5\cdot 0{,}065}=r\cdot 4{,}155679,\qquad r=\frac{187\,000}{4{,}155679}\approx 44\,998{,}66\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Mias Eltern zahlen ab Mias Geburt 18 Jahre lang jeweils zu Beginn eines Jahres einen festen Betrag auf ein Konto ein, das mit 2 % verzinst wird. Ab ihrem 18. Geburtstag soll Mia von diesem Konto fünf Jahre lang jeweils am Ende eines Jahres 6 000 € für ihr Studium erhalten; danach ist das Konto leer. Der Zinssatz bleibt bei 2 %.

a) Berechne, welcher Betrag an Mias 18. Geburtstag auf dem Konto sein muss.

<div class="ab-raum" style="--zeilen:3"></div>

b) Berechne, wie hoch die jährliche Einzahlung der Eltern sein muss.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Die fünf Zahlungen an Mia bilden eine nachschüssige Rente, bewertet an ihrem 18. Geburtstag, also zu Beginn dieser Rente (Barwert):

$$
R_0=\frac{6\,000\cdot(1{,}02^5-1)}{1{,}02^5\cdot 0{,}02}\approx 28\,280{,}76\,\text{€}
$$

b) Die Einzahlungen der Eltern bilden eine vorschüssige Rente über 18 Jahre. Ihr Endwert am 18. Geburtstag muss der Betrag aus a) sein:

$$
\begin{aligned}
28\,280{,}76&=\frac{r\cdot 1{,}02\cdot(1{,}02^{18}-1)}{0{,}02}=r\cdot 21{,}840559\\
r&=\frac{28\,280{,}76}{21{,}840559}\approx 1\,294{,}87\,\text{€}
\end{aligned}
$$

Die Eltern müssen jährlich etwa 1 294,87 € einzahlen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,4,7" data-titel="Abschlusscheck"></div>
</section>
