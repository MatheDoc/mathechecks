---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Annuität, Darlehenssumme und Laufzeit bestimmen"
check_id: finanzmathematik__tilgungsrechnung__02
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/02-annuitaetenformeln-umformen.html
---

<div class="ab-szenario" markdown="1">
Bei einem **Annuitätendarlehen** über die Darlehenssumme $K_0$ zum Zinssatz $p$ (Zinsfaktor $q=1+\frac{p}{100}$) zahlt man am Ende jedes Jahres denselben Betrag, die **Annuität** $A$. Sie besteht aus den **Zinsen** $Z_k$ auf die im Jahr $k$ noch offene Schuld und der **Tilgung** $T_k$, um die die Schuld sinkt: $A=Z_k+T_k$. Ein Beispiel: Ein Darlehen über $K_0=60\,000$ € zu 5 % ($q=1{,}05$) soll in $n=10$ Jahren zurückgezahlt werden. Die Annuität beträgt $A=7\,770{,}27$ €, im ersten Jahr fallen $Z_1=3\,000$ € Zinsen an.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Die Aussagen beziehen sich auf das Darlehen über 60 000 €. Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Im 2. Jahr fallen weniger Zinsen an als im 1. Jahr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Insgesamt werden mehr als 60 000 € zurückgezahlt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Tilgung ist in jedem Jahr gleich groß.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei einer Annuität von nur 3 000 € würde die Schuld nie kleiner.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Im 1. Jahr werden $7\,770{,}27-3\,000=4\,770{,}27$ € getilgt. Danach ist die Schuld kleiner, und die Zinsen werden auf diese kleinere Schuld berechnet.
2. Richtig: Zehn Annuitäten ergeben $10\cdot 7\,770{,}27=77\,702{,}70$ €. Die Differenz zu 60 000 € sind die Zinsen.
3. Falsch: Die Zinsen sinken von Jahr zu Jahr, bei gleicher Annuität bleibt immer mehr für die Tilgung.
4. Richtig: 3 000 € sind genau die Zinsen des ersten Jahres. Es bleibt nichts für die Tilgung, die Schuld bleibt bei 60 000 €.
</div>
</section>

<div class="ab-info" markdown="1">
Die **Annuitätenformel** verbindet vier Größen: die Darlehenssumme $K_0$, den Zinsfaktor $q$, die Laufzeit $n$ und die Annuität $A$.

$$
A=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}
$$

Sind $q$ und zwei der drei anderen Größen bekannt, lässt sich die dritte bestimmen. Nach $n$ lässt sich die Formel aber nur umständlich auflösen, weil $n$ zweimal im Exponenten steht. Einfacher geht es über die Tilgung: Sinkt die Restschuld um die Tilgung $T_k$, sinken die Zinsen im Folgejahr um $T_k\cdot\frac{p}{100}$. Bei gleicher Annuität kommt genau dieser Betrag zusätzlich der Tilgung zugute. Die Tilgung wächst also jedes Jahr um den Faktor $q$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Darlehen über 60 000 € zu 5 % mit der Annuität 7 770,27 € (10 Jahre) beträgt die Tilgung im 2. Jahr $T_2=5\,008{,}78$ €. Vervollständige die Rechnungen und vergleiche $T_1\cdot 1{,}05$ mit $T_2$ und $T_1\cdot 1{,}05^{10}$ mit $A$.

$$
\begin{aligned}
T_1&=7\,770{,}27-\luecke[30mm]=\luecke[35mm]\,\text{€}\\
T_1\cdot 1{,}05&=\luecke[35mm]\,\text{€}\\
T_1\cdot 1{,}05^{10}&=\luecke[35mm]\,\text{€}
\end{aligned}
$$

Die Tilgung wächst bis zum 10. Jahr auf $T_{10}=T_1\cdot 1{,}05^9$. Im letzten Jahr wird genau die Schuld getilgt, die dann noch offen ist; die letzte Annuität ist diese Tilgung plus die Zinsen darauf. Ergänze:

$$
A=T_{10}\cdot\luecke[20mm]=T_1\cdot\luecke[30mm]
$$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$T_1=7\,770{,}27-3\,000=4\,770{,}27$ €.

$T_1\cdot 1{,}05=4\,770{,}27\cdot 1{,}05\approx 5\,008{,}78$ €. Das ist genau $T_2$: Die Tilgung wächst um den Faktor $q$.

$T_1\cdot 1{,}05^{10}\approx 4\,770{,}27\cdot 1{,}628895\approx 7\,770{,}27$ €. Das ist genau die Annuität.

$A=T_{10}\cdot 1{,}05=T_1\cdot 1{,}05^{10}$, allgemein $A=T_1\cdot q^n$.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **$A$ gesucht:** $K_0$, $q$ und $n$ in die Annuitätenformel einsetzen.
- **$K_0$ gesucht:** den Bruch ohne $K_0$ ausrechnen und $A$ durch diesen Faktor teilen. Den Faktor nicht grob runden (mindestens 8 Nachkommastellen).
- **$n$ gesucht:** zuerst die Tilgung im ersten Jahr $T_1=A-K_0\cdot\frac{p}{100}$, dann $A=T_1\cdot q^n$ nach $q^n$ auflösen: $n=\log_q\left(\frac{A}{T_1}\right)$.
- **Ergebnis** mit Einheit angeben, die Laufzeit in Jahren auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Annuitätendarlehen wird mit 5 % verzinst, die Annuität beträgt 8 000 €. Vervollständige die Rechnungen.

a) Gegeben: $n=10$. Gesucht: $K_0$.

$$
\begin{aligned}
8\,000&=\frac{K_0\cdot 1{,}05^{10}\cdot 0{,}05}{1{,}05^{10}-1}\\
8\,000&=K_0\cdot\luecke[50mm]\\
K_0&=8\,000:\luecke[50mm]\approx\luecke[45mm]\,\text{€}
\end{aligned}
$$

b) Gegeben: $K_0=60\,000$ €. Gesucht: $n$.

$$
\begin{aligned}
T_1&=8\,000-60\,000\cdot 0{,}05=\luecke[35mm]\,\text{€}\\
8\,000&=\luecke[35mm]\cdot 1{,}05^n\\
1{,}05^n&=\luecke[25mm]\\
n&=\log_{1{,}05}(\luecke[25mm])\approx\luecke[25mm]\,\text{Jahre}
\end{aligned}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Der Bruch ohne $K_0$ ist $\frac{1{,}05^{10}\cdot 0{,}05}{1{,}05^{10}-1}\approx 0{,}12950457$, also $8\,000=K_0\cdot 0{,}12950457$ und $K_0=8\,000:0{,}12950457\approx 61\,773{,}88$ €. Die Darlehenssumme beträgt etwa 61 773,88 €. (Mit dem gerundeten Faktor $0{,}1295$ ergäbe sich $61\,776{,}06$ €, also gut 2 € zu viel.)

b) $T_1=8\,000-3\,000=5\,000$ €, also $8\,000=5\,000\cdot 1{,}05^n$, $1{,}05^n=1{,}6$ und $n=\log_{1{,}05}(1{,}6)\approx 9{,}63$. Die Laufzeit beträgt etwa 9,63 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="5,4,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) $T_1=22\,100-220\,000\cdot 0{,}03=22\,100-6\,600=15\,500$ €, also

$$
\begin{aligned}
22\,100&=15\,500\cdot 1{,}03^n\\
1{,}03^n&=\frac{22\,100}{15\,500}\approx 1{,}4258\\
n&=\log_{1{,}03}(1{,}4258)\approx 12{,}00
\end{aligned}
$$

Die Laufzeit beträgt etwa 12,00 Jahre.

b) Mit $1{,}0325^6\approx 1{,}21154727$:

$$
\begin{aligned}
18\,600&=K_0\cdot\frac{1{,}21154727\cdot 0{,}0325}{0{,}21154727}=K_0\cdot 0{,}18612997\\
K_0&=\frac{18\,600}{0{,}18612997}\approx 99\,930{,}17\,\text{€}
\end{aligned}
$$

Die Darlehenssumme beträgt etwa 99 930,17 €.

c) Einsetzen in die Annuitätenformel:

$$
\begin{aligned}
A&=\frac{170\,000\cdot 1{,}065^{11}\cdot 0{,}065}{1{,}065^{11}-1}\\
&=\frac{170\,000\cdot 1{,}9991514\cdot 0{,}065}{0{,}9991514}\approx 22\,109{,}38\,\text{€}
\end{aligned}
$$

Die Annuität beträgt etwa 22 109,38 €.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,5,3" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Laufzeit der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Banken beschreiben Annuitätendarlehen oft mit einer **anfänglichen Tilgung**: Die Tilgung im ersten Jahr wird als Prozentsatz der Darlehenssumme angegeben. Herr Brandt nimmt ein Annuitätendarlehen über 300 000 € zu 3 % mit einer anfänglichen Tilgung von 2 % auf.

a) Berechne die Annuität und die Laufzeit.

<div class="ab-raum" style="--zeilen:6"></div>

b) Zeige allgemein: Die Laufzeit hängt nur vom Zinssatz $p$ und der anfänglichen Tilgung $t$ (in Prozent) ab, nicht von der Darlehenssumme $K_0$.

<div class="ab-raum" style="--zeilen:4"></div>

c) Herr Brandt möchte nach höchstens 25 Jahren schuldenfrei sein. Reicht dafür eine anfängliche Tilgung von 3 %?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $T_1=300\,000\cdot 0{,}02=6\,000$ € und $Z_1=300\,000\cdot 0{,}03=9\,000$ €, also $A=9\,000+6\,000=15\,000$ €. Mit $A=T_1\cdot q^n$: $1{,}03^n=\frac{15\,000}{6\,000}=2{,}5$ und $n=\log_{1{,}03}(2{,}5)\approx 31{,}00$. Die Laufzeit beträgt etwa 31,00 Jahre.

b) $T_1=K_0\cdot\frac{t}{100}$ und $A=Z_1+T_1=K_0\cdot\frac{p+t}{100}$. Damit ist

$$
q^n=\frac{A}{T_1}=\frac{K_0\cdot\frac{p+t}{100}}{K_0\cdot\frac{t}{100}}=\frac{p+t}{t},
$$

$K_0$ kürzt sich heraus. Also ist $n=\log_q\left(\frac{p+t}{t}\right)$ unabhängig von $K_0$.

c) Ja: $1{,}03^n=\frac{3+3}{3}=2$, also $n=\log_{1{,}03}(2)\approx 23{,}45$ Jahre, das ist weniger als 25 Jahre.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,4,7" data-titel="Abschlusscheck"></div>
</section>
