---
layout: arbeitsblatt
title: "Die Zinseszinsformel anwenden und umstellen"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Zinseszinsformel."
check_id: finanzmathematik__zinseszinsrechnung__01
gebiet: finanzmathematik
lernbereich: zinseszinsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/einheiten/01-zinseszinsformel-umformen.html
---

<div class="ab-szenario" markdown="1">
Wer Geld auf einem Konto anlegt, bekommt dafür Zinsen. Der **Zinssatz** $p$ gibt an, wie viel Prozent des Kapitals es pro Jahr an Zinsen gibt: Bei 3 % sind das für 1 000 € im ersten Jahr 30 €. Bleiben die Zinsen auf dem Konto, wächst das Kapital von Jahr zu Jahr. Auf diesem Blatt lernst du, wie viel nach mehreren Jahren auf dem Konto ist und wie man umgekehrt aus dem Endbetrag den Zinssatz, die Laufzeit oder den Anfangsbetrag bestimmt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Ein Kapital wird 10 Jahre lang mit 3 % pro Jahr verzinst, die Zinsen bleiben auf dem Konto. Um wie viel Prozent ist es danach gewachsen? Kreuze an.

<span class="ab-optionen"><span class="ab-kreuz">um weniger als 30 %</span><span class="ab-kreuz">um genau 30 %</span><span class="ab-kreuz">um mehr als 30 %</span></span>

Begründe deine Wahl in einem Satz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Um mehr als 30 %: Die Zinsen werden mitverzinst und bringen selbst Zinsen. Genau ist $1{,}03^{10}\approx 1{,}3439$, das Kapital wächst um etwa 34,39 %.
</div>
</section>

## Zinseszins

<div class="ab-info" markdown="1">
Werden die Zinsen am Jahresende gutgeschrieben und mitverzinst, bringen sie im nächsten Jahr selbst Zinsen: **Zinseszins**. Mit dem **Zinsfaktor** $q=1+\frac{p}{100}$ ist ein Jahr Verzinsung eine einzige Multiplikation, bei 3 % mit $1{,}03$. Nach $n$ Jahren wurde $n$-mal mit $q$ multipliziert. Das ist die **Zinseszinsformel**

$$
K_n = K_0 \cdot q^n
$$

mit dem Anfangskapital $K_0$, dem Kapital $K_n$ nach $n$ Jahren, dem Zinssatz $p$ in Prozent pro Jahr und der Laufzeit $n$ in Jahren. Ist nicht $K_n$ gesucht, wird die Formel nach der gesuchten Größe umgestellt: Für $K_0$ wird durch $q^n$ geteilt, für $p$ durch $K_0$ geteilt und die $n$-te Wurzel gezogen (das liefert $q$ und damit $p$), für $n$ durch $K_0$ geteilt und logarithmiert.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

Lena legt $3\,000$ € zu 3 % pro Jahr an, die Zinsen bleiben auf dem Konto. Ergänze die Tabelle Jahr für Jahr (Beträge auf Cent gerundet).

| Jahr | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Kapital am Jahresende | $3\,000$ € | $3\,090$ € | | |
| Zinsen im Jahr | – | $90$ € | | |
| Rechnung | – | $3\,000\cdot 1{,}03$ | | |
{: .ab-ausfuelltabelle}

1. Begründe, warum die Zinsen jedes Jahr größer werden.
2. Schreibe $K_3$ als Produkt aus $3\,000$ und einer Potenz von $1{,}03$.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Jahr | 2 | 3 |
|---|---|---|
| Kapital am Jahresende | $3\,182{,}70$ € | $3\,278{,}18$ € |
| Zinsen im Jahr | $92{,}70$ € | $95{,}48$ € |
| Rechnung | $3\,090\cdot 1{,}03$ | $3\,182{,}70\cdot 1{,}03$ |

1. Verzinst wird jeweils das ganze Kapital am Jahresanfang, also auch die Zinsen der Vorjahre. Das Kapital wächst, damit wachsen auch 3 % davon.
2. $K_3=3\,000\cdot 1{,}03\cdot 1{,}03\cdot 1{,}03=3\,000\cdot 1{,}03^3$
</div>
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>


<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Vervollständige die Rechnungen.

**a)** Aus $2\,000$ € sollen in 5 Jahren $2\,500$ € werden. Gesucht ist der Zinssatz $p$.

$$
\begin{align*}
2\,000\cdot q^5&=2\,500 \quad |:2\,000\\
q^5&=\luecke[3cm]\\
q&=\sqrt[5]{\luecke[3cm]}\approx\luecke[3cm]\\
p&\approx\luecke[3cm]\,\%
\end{align*}
$$

**b)** Lena legt $3\,000$ € zu 3 % an. Gesucht ist die Laufzeit $n$, bis sie $4\,000$ € hat.

$$
\begin{align*}
3\,000\cdot 1{,}03^n&=4\,000 \quad |:3\,000\\
1{,}03^n&=\luecke[3cm]\\
n&=\frac{\ln\left(\luecke[2.5cm]\right)}{\ln\left(\luecke[2.5cm]\right)}\approx\luecke[3cm]
\end{align*}
$$

Nach wie vielen vollen Jahren hat Lena mindestens $4\,000$ €? Begründe.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $q^5=1{,}25$, $q=\sqrt[5]{1{,}25}\approx 1{,}0456$, $p\approx 4{,}56\,\%$.

b) $1{,}03^n=\frac{4}{3}\approx 1{,}3333$, $n=\frac{\ln(4/3)}{\ln(1{,}03)}\approx 9{,}73$. Die Zinsen werden erst am Jahresende gutgeschrieben: Nach 9 Jahren hat Lena etwa $3\,914{,}32$ €, nach 10 Jahren etwa $4\,031{,}75$ €. Sie hat also nach 10 Jahren mindestens $4\,000$ €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgaben mit vollständigem Rechenweg.

<div data-ab-training="auto" data-raum="2,3,4,4" data-titel="Aufgabe 4"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass der Zinssatz zu groß ist? Mache die Probe."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Zusatz</span></h3>

Zeige allgemein, dass die Zeit, in der sich ein Kapital verdoppelt, nicht vom Anfangskapital abhängt. Nach wie vielen vollen Jahren hat sich ein Kapital bei 3 % verdoppelt?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Verdopplung heißt $K_0\cdot q^n=2K_0$. Teilen durch $K_0$ liefert $q^n=2$: $K_0$ kommt nicht mehr vor.

Bei 3 %: $n=\frac{\ln 2}{\ln 1{,}03}\approx 23{,}45$. Nach 24 vollen Jahren hat sich das Kapital verdoppelt ($1{,}03^{23}\approx 1{,}97$, $1{,}03^{24}\approx 2{,}03$).
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

<div data-ab-merkkasten></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
