---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Zinssatzwechsel im Annuitätendarlehen"
check_id: finanzmathematik__tilgungsrechnung__06
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/06-tilgung-zinssatzwechsel.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Mara hat für ihr Café ein **Annuitätendarlehen** über $K_0=60\,000$ € mit einer Laufzeit von zehn Jahren ($n=10$) aufgenommen. Sie zahlt am Ende jedes Jahres denselben Betrag, die **Annuität**. Darin stecken die Zinsen auf die noch offene Schuld und ein Tilgungsanteil, der die Schuld verringert.

Der Zinssatz von $p=5$ % (Zinsfaktor $q=1{,}05$) ist allerdings nur für die ersten fünf Jahre fest vereinbart. Bis dahin zahlt Mara die Annuität $A_1=7\,770{,}27$ €. Danach legt die Bank einen neuen Zinssatz fest, der von der Lage am Kapitalmarkt abhängt: Mara rechnet mit 4 % oder 6 %. Die Gesamtlaufzeit von zehn Jahren soll in jedem Fall bleiben, die Annuität für die Jahre danach wird neu berechnet.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Nach fünf der zehn Jahre hat Mara genau die Hälfte der 60 000 € getilgt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im 6. Jahr berechnet die Bank die Zinsen auf die Darlehenssumme von 60 000 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wie viel Mara nach fünf Jahren noch schuldet, hängt vom neuen Zinssatz ab.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du? Wie ändert sich die Annuität ab dem 6. Jahr? Kreuze an.

<table>
<thead><tr><th>Neuer Zinssatz</th><th style="width:18mm; text-align:center">sinkt</th><th style="width:18mm; text-align:center">bleibt gleich</th><th style="width:18mm; text-align:center">steigt</th></tr></thead>
<tbody>
<tr><td>4 %</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>5 % (wie bisher)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>6 %</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Falsch: In den ersten Jahren besteht die Annuität zu einem großen Teil aus Zinsen, der Tilgungsanteil wächst erst mit der Zeit. Nach fünf Jahren ist deshalb weniger als die Hälfte getilgt.
2. Falsch: Zinsen fallen nur auf die noch offene Schuld an, also auf die Restschuld nach fünf Jahren.
3. Falsch: Bis zum Ende des 5. Jahres galten 5 %. Die Restschuld nach fünf Jahren ergibt sich allein aus diesen fünf Jahren, der neue Zinssatz gilt erst ab dem 6. Jahr.

b)

1. 4 %: Sie sinkt, weil auf dieselbe Restschuld weniger Zinsen anfallen.
2. 5 %: Sie bleibt gleich (bis auf einen Cent Rundung). Restschuld, Restlaufzeit und Zinssatz sind genau die des ursprünglichen Plans.
3. 6 %: Sie steigt, weil auf dieselbe Restschuld mehr Zinsen anfallen.
</div>
</section>

<div class="ab-info" markdown="1">
Bei vielen Darlehen ist der Zinssatz nur für einige Jahre fest vereinbart (**Zinsbindung**). Wechselt danach der Zinssatz, zerfällt das Darlehen in zwei **Zinsphasen**: In der ersten gelten der alte Zinssatz und die Annuität $A_1$, in der zweiten der neue Zinssatz und eine neue Annuität $A_2$. Die **Restschuld zum Zeitpunkt des Wechsels** ist das Bindeglied: Sie wird noch mit dem alten Zinssatz berechnet und danach wie ein **neues Darlehen** behandelt, das in der **Restlaufzeit** zum neuen Zinssatz getilgt wird.

Gerechnet wird mit der Annuitätenformel und der Restschuldformel ($RK_k$: Restschuld nach $k$ Jahren):

$$
A=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}\qquad\qquad RK_k=K_0\cdot q^k-\frac{A\cdot(q^k-1)}{q-1}
$$

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ursprüngliche Annuität** $A_1$ mit der Annuitätenformel: Darlehenssumme $K_0$, gesamte Laufzeit $n$, alter Zinsfaktor.
2. **Restschuld** $RK_k$ nach den $k$ Jahren bis zum Wechsel mit der Restschuldformel: $A_1$ und alter Zinsfaktor.
3. **Neue Annuität** $A_2$ mit der Annuitätenformel: $RK_k$ als neues $K_0$, Restlaufzeit $n-k$ als neues $n$, neuer Zinsfaktor.
4. **Ergebnis deuten:** $A_2$ mit $A_1$ vergleichen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Mara hat für ihr Café ein Annuitätendarlehen über 60 000 € mit einer Laufzeit von 10 Jahren aufgenommen. In den ersten 5 Jahren beträgt der Zinssatz 5 % und die Annuität 7 770,27 €. Danach sinkt der Zinssatz auf 4 %; die Gesamtlaufzeit bleibt unverändert. Fülle die Lücken in a) und b) aus.

a) Restschuld zum Zeitpunkt des Wechsels. Bis zum Wechsel gilt der Zinsfaktor $q=\luecke[20mm]$.

$$
RK_5=60\,000\cdot q^5-\frac{7\,770{,}27\cdot(q^5-1)}{q-1}\approx\luecke[40mm]\,\text{€}
$$

b) Neue Annuität für die verbleibenden Jahre. Einzusetzen sind neues $K_0=\luecke[40mm]$ €, neues $n=\luecke[15mm]$ und neuer Zinsfaktor $q=\luecke[20mm]$.

$$
A_2=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}\approx\luecke[40mm]\,\text{€}
$$

c) Um wie viel Euro ändert sich Maras jährliche Zahlung durch den Zinssatzwechsel?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Bis zum Wechsel gilt der alte Zinsfaktor $1{,}05$:

$$
RK_5=60\,000\cdot 1{,}05^{5}-\frac{7\,770{,}27\cdot\left(1{,}05^{5}-1\right)}{0{,}05}\approx 33\,641{,}25\,\text{€}
$$

b) Restlaufzeit $10-5=5$ Jahre:

$$
A_2=\frac{33\,641{,}25\cdot 1{,}04^{5}\cdot 0{,}04}{1{,}04^{5}-1}\approx 7\,556{,}74\,\text{€}
$$

c) $7\,770{,}27-7\,556{,}74=213{,}53$: Mara zahlt ab dem 6. Jahr jährlich 213,53 € weniger.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="4" data-raum="3,4,3" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a)

$$
A_1=\frac{12\,000\cdot 1{,}035^6\cdot 0{,}035}{1{,}035^6-1}\approx 2\,252{,}02\,\text{€}
$$

b)

$$
RK_3=12\,000\cdot 1{,}035^3-\frac{2\,252{,}02\cdot(1{,}035^3-1)}{0{,}035}\approx 13\,304{,}61-6\,995{,}28=6\,309{,}33\,\text{€}
$$

c) Restlaufzeit $6-3=3$ Jahre, neuer Zinsfaktor $1{,}03$:

$$
A_2=\frac{6\,309{,}33\cdot 1{,}03^3\cdot 0{,}03}{1{,}03^3-1}\approx 2\,230{,}54\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="3,4,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a)

$$
A_1=\frac{70\,000\cdot 1{,}025^{15}\cdot 0{,}025}{1{,}025^{15}-1}\approx 5\,653{,}65\,\text{€}
$$

b)

$$
RK_7=70\,000\cdot 1{,}025^7-\frac{5\,653{,}65\cdot(1{,}025^7-1)}{0{,}025}\approx 83\,208{,}00-42\,670{,}53=40\,537{,}47\,\text{€}
$$

c) Restlaufzeit $15-7=8$ Jahre, neuer Zinsfaktor $1{,}0325$:

$$
A_2=\frac{40\,537{,}47\cdot 1{,}0325^8\cdot 0{,}0325}{1{,}0325^8-1}\approx 5\,835{,}88\,\text{€}
$$

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="9" data-titel="Aufgabe 5" data-zusatz="Prüfe ohne Restschuldformel, ob die berechnete Restschuld nach 4 Jahren stimmen kann. Denke an die Tilgung im 1. Jahr."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Mara hat für ihr Café ein Annuitätendarlehen über 60 000 € mit einer Laufzeit von 10 Jahren aufgenommen. In den ersten 5 Jahren beträgt der Zinssatz 5 % und die Annuität 7 770,27 €; nach 5 Jahren beträgt die Restschuld 33 641,25 €. Danach steigt der Zinssatz auf 6 %, die Gesamtlaufzeit bleibt unverändert.

a) Berechne die neue Annuität.

b) Wie viel Zinsen zahlt Mara über die gesamten 10 Jahre? Wie viel mehr ist das, als wenn 10 Jahre lang 5 % gegolten hätten? Rundungsdifferenzen im letzten Jahr bleiben unberücksichtigt.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a)

$$
A_2=\frac{33\,641{,}25\cdot 1{,}06^{5}\cdot 0{,}06}{1{,}06^{5}-1}\approx 7\,986{,}31\,\text{€}
$$

b) Alle Annuitäten zusammen enthalten die Darlehenssumme und sämtliche Zinsen:

$$
Z=5\cdot 7\,770{,}27+5\cdot 7\,986{,}31-60\,000=18\,782{,}90\,\text{€}
$$

Bei 5 % über die ganze Laufzeit wären es $10\cdot 7\,770{,}27-60\,000=17\,702{,}70$ €. Durch den Zinsanstieg zahlt Mara $18\,782{,}90-17\,702{,}70=1\,080{,}20$ € mehr Zinsen, also fünfmal die Erhöhung der Annuität um $216{,}04\,\text{€}$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,5,8" data-titel="Abschlusscheck"></div>
</section>
