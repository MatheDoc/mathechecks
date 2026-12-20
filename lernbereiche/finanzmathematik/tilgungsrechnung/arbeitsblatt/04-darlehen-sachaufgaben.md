---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Sachaufgaben zu Annuitätendarlehen"
check_id: finanzmathematik__tilgungsrechnung__04
gebiet: finanzmathematik
lernbereich: tilgungsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/arbeitsblatt/04-darlehen-sachaufgaben.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Mara hat für ihr Café ein **Annuitätendarlehen** über die Darlehenssumme $K_0=60\,000$ € zu $p=5$ % aufgenommen, der Zinsfaktor ist also $q=1{,}05$. Sie zahlt $n=10$ Jahre lang am Ende jedes Jahres denselben Betrag, die **Annuität** $A=7\,770{,}27$ €. Darin stecken die Zinsen auf die noch offene Schuld und die **Tilgung**, um die die Schuld sinkt; im ersten Jahr sind das $Z_1=3\,000$ € Zinsen und $T_1=4\,770{,}27$ € Tilgung. Die Schuld, die nach $k$ Jahren noch offen ist, heißt **Restschuld** $RK_k$.

Beim Gespräch mit ihrer Bankberaterin kommen viele Fragen auf: Was wäre, wenn sie schneller tilgt? Wie viel könnte sie sich für einen Umbau leihen? Wie viel schuldet sie in ein paar Jahren noch? Jede dieser Fragen zielt auf eine andere Größe.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Die Aussagen beziehen sich auf Maras Darlehen über 60 000 €. Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Würde Mara jährlich mehr als 7 770,27 € zahlen, wäre sie früher als nach zehn Jahren schuldenfrei.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Hätte Mara bei gleichem Zinssatz und gleicher Laufzeit nur 40 000 € geliehen, wäre ihre Annuität kleiner.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Insgesamt überweist Mara der Bank rund 77 700 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Über die ganze Laufzeit zahlt Mara $10\cdot 3\,000=30\,000$ € Zinsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Mit einer höheren Annuität bleibt nach Abzug der Zinsen mehr für die Tilgung, die Schuld sinkt schneller.
2. Richtig: Bei gleichem $p$ und $n$ ist die Annuität proportional zur Darlehenssumme, sie wäre nur zwei Drittel so groß.
3. Richtig: Zehn Annuitäten ergeben $10\cdot 7\,770{,}27=77\,702{,}70$ € (bis auf die Rundungsdifferenz im letzten Jahr).
4. Falsch: 3 000 € Zinsen fallen nur im ersten Jahr an. Danach sinkt die Restschuld und damit auch die Zinsen. Insgesamt sind es $77\,702{,}70-60\,000=17\,702{,}70$ €.
</div>
</section>

<div class="ab-info" markdown="1">
In einer Sachaufgabe steckt die Frage in Worten. Vor dem Rechnen klärst du deshalb, welche der Größen $K_0$, $p$, $n$, $A$ gegeben sind und welche gesucht ist; manchmal ist auch die Restschuld $RK_k$ nach $k$ Jahren gefragt. Oft ist auch gefragt, was das Darlehen kostet, also nach den **Zinsen über die gesamte Laufzeit**. Sie Jahr für Jahr zu addieren wäre mühsam. Einfacher: Alle $n$ Annuitäten zusammen enthalten die Darlehenssumme und sämtliche Zinsen. Zu jeder gesuchten Größe gehört eine Formel:

| gesucht | Formel |
|---|---|
| Annuität $A$ | $A=\frac{K_0\cdot q^n\cdot(q-1)}{q^n-1}$ |
| Darlehenssumme $K_0$ | dieselbe Formel: $A$ durch den Bruch ohne $K_0$ teilen |
| Laufzeit $n$ | $T_1=A-K_0\cdot\frac{p}{100}$, dann $A=T_1\cdot q^n$ nach $n$ auflösen |
| Restschuld $RK_k$ | $RK_k=K_0\cdot q^k-\frac{A\cdot(q^k-1)}{q-1}$ |
| Zinsen insgesamt | $n\cdot A-K_0$ (bis auf die Rundungsdifferenz im letzten Jahr) |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Angaben zuordnen:** Jede Zahl im Text bekommt ihr Symbol. Ein Betrag, der jedes Jahr gezahlt wird, ist eine Annuität; der Betrag, den die Bank einmal auszahlt, ist die Darlehenssumme.
2. **Gesuchte Größe** am Fragesatz erkennen.
3. **Formel wählen**, einsetzen und nach der gesuchten Größe auflösen. Faktoren wie $q^n$ nicht grob runden.
4. **Antwortsatz** mit Einheit, Beträge auf Cent, die Laufzeit in Jahren auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Mara stellt ihrer Bankberaterin die folgenden Fragen; der Zinssatz beträgt immer 5 %. Trage jeweils die gegebenen Größen mit Wert und die gesuchte Größe ein. Rechnen musst du nicht.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:44%">Frage</th><th style="width:36%">gegeben</th><th style="width:20%">gesucht</th></tr></thead>
<tbody>
<tr><td>a) Ich möchte mein Darlehen über 60 000 € schon in acht Jahren zurückzahlen. Wie viel müsste ich dann jedes Jahr überweisen?</td><td></td><td></td></tr>
<tr><td>b) Für einen Umbau kann ich zehn Jahre lang jährlich höchstens 8 400 € für Zins und Tilgung aufbringen. Wie viel darf ich mir dafür leihen?</td><td></td><td></td></tr>
<tr><td>c) Mit welchem Betrag stehe ich nach sechs Jahren noch bei der Bank in der Kreide, wenn ich mein Darlehen über 60 000 € mit 7 770,27 € im Jahr abzahle?</td><td></td><td></td></tr>
<tr><td>d) Angenommen, ich zahle für das Darlehen über 60 000 € jedes Jahr 8 500 €. Wann bin ich dann schuldenfrei?</td><td></td><td></td></tr>
<tr><td>e) Was kostet mich mein Darlehen über 60 000 €, wenn ich es mit zehn Annuitäten von je 7 770,27 € abzahle?</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | gegeben | gesucht |
|---|---|---|
| a) | $K_0=60\,000$ €, $n=8$ | Annuität $A$ |
| b) | $A=8\,400$ €, $n=10$ | Darlehenssumme $K_0$ |
| c) | $K_0=60\,000$ €, $A=7\,770{,}27$ €, $k=6$ | Restschuld $RK_6$ |
| d) | $K_0=60\,000$ €, $A=8\,500$ € | Laufzeit $n$ |
| e) | $K_0=60\,000$ €, $n=10$, $A=7\,770{,}27$ € | Zinsen insgesamt |

In b) sind die 8 400 € keine Darlehenssumme, sondern die Annuität: Mara zahlt sie jedes Jahr.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Mara rechnet zwei weitere Fragen durch (Zinssatz 5 %, $q=1{,}05$).

a) Mara kann acht Jahre lang jährlich höchstens 9 600 € für Zins und Tilgung aufbringen. Welche Darlehenssumme ist möglich? Vervollständige die Rechnung.

Gegeben: $A=9\,600$ €, $n=8$. Gesucht: $K_0$.

$$
\begin{aligned}
9\,600&=K_0\cdot\frac{1{,}05^{8}\cdot 0{,}05}{1{,}05^{8}-1}=K_0\cdot\luecke[50mm]\\
K_0&=9\,600:\luecke[50mm]\approx\luecke[40mm]\,\text{€}
\end{aligned}
$$

Mara kann sich höchstens etwa <span class="ab-luecke"></span> € leihen.

b) Mara zahlt ihr Darlehen über 60 000 € mit der Annuität 7 770,27 € ab. Wie viel schuldet sie nach drei Jahren noch? Notiere zuerst Gegeben und Gesucht.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Der Bruch ohne $K_0$ ist $\frac{1{,}05^{8}\cdot 0{,}05}{1{,}05^{8}-1}\approx 0{,}154721814$, also $K_0=9\,600:0{,}154721814\approx 62\,046{,}84$ €. Mara kann sich höchstens etwa 62 046,84 € leihen.

b) Gegeben: $K_0=60\,000$ €, $A=7\,770{,}27$ €, $k=3$. Gesucht: $RK_3$. Mit $1{,}05^3=1{,}157625$:

$$
\begin{aligned}
RK_3&=60\,000\cdot 1{,}05^3-\frac{7\,770{,}27\cdot(1{,}05^3-1)}{0{,}05}\\
&\approx 69\,457{,}50-24\,495{,}78=44\,961{,}72\,\text{€}
\end{aligned}
$$

Nach drei Jahren schuldet Mara noch etwa 44 961,72 €.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="5,5,4,3,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
a) Gesucht: Laufzeit $n$ bei der höheren Rate $A=3\,650$ €. $T_1=3\,650-11\,000\cdot 0{,}0375=3\,650-412{,}50=3\,237{,}50$ €, also

$$
\begin{aligned}
3\,650&=3\,237{,}50\cdot 1{,}0375^n\\
1{,}0375^n&=\frac{3\,650}{3\,237{,}50}\approx 1{,}1274\\
n&=\log_{1{,}0375}(1{,}1274)\approx 3{,}26
\end{aligned}
$$

Das Darlehen wäre nach etwa 3,26 Jahren getilgt.

b) Gesucht: Restschuld $RK_2$. Dafür wird zuerst die Annuität des Angebots gebraucht (siehe d): $A=2\,453{,}57$ €. Mit $1{,}0375^2=1{,}07640625$:

$$
\begin{aligned}
RK_2&=11\,000\cdot 1{,}0375^2-\frac{2\,453{,}57\cdot(1{,}0375^2-1)}{0{,}0375}\\
&\approx 11\,840{,}47-4\,999{,}15=6\,841{,}32\,\text{€}
\end{aligned}
$$

Nach zwei Jahren beträgt die Restschuld etwa 6 841,32 €.

c) Gesucht: Darlehenssumme $K_0$ bei $A=1\,500$ €. Mit $1{,}0375^5\approx 1{,}20209981$:

$$
\begin{aligned}
1\,500&=K_0\cdot\frac{1{,}20209981\cdot 0{,}0375}{0{,}20209981}=K_0\cdot 0{,}22305189\\
K_0&=\frac{1\,500}{0{,}22305189}\approx 6\,724{,}89\,\text{€}
\end{aligned}
$$

Möglich wäre eine Darlehenssumme von höchstens etwa 6 724,89 €.

d) Gesucht: Annuität $A$.

$$
A=\frac{11\,000\cdot 1{,}0375^5\cdot 0{,}0375}{1{,}0375^5-1}=\frac{11\,000\cdot 1{,}20209981\cdot 0{,}0375}{0{,}20209981}\approx 2\,453{,}57\,\text{€}
$$

Die jährliche Rate beträgt etwa 2 453,57 €.

e) Gesucht: Zinsen insgesamt. $5\cdot 2\,453{,}57-11\,000=12\,267{,}85-11\,000=1\,267{,}85$ €. Das Darlehen kostet insgesamt etwa 1 267,85 € Zinsen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass die Darlehenssumme der fehlerhaften Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Mara hat ihr Café mit einem Annuitätendarlehen über 60 000 € zu 5 % finanziert, Laufzeit 10 Jahre, Annuität 7 770,27 €. Insgesamt zahlt sie dafür 17 702,70 € Zinsen.

a) Wie viel Zinsen zahlt Mara in den ersten fünf Jahren? Welcher Anteil der gesamten Zinsen ist das?

<div class="ab-raum" style="--zeilen:7"></div>

b) Für ein zweites Café möchte Mara wieder ein Darlehen zu 5 % mit zehn Jahren Laufzeit aufnehmen, aber insgesamt höchstens 15 000 € Zinsen zahlen. Wie hoch darf die Darlehenssumme höchstens sein?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Mit $1{,}05^5\approx 1{,}27628156$ ist die Restschuld nach fünf Jahren

$$
RK_5=60\,000\cdot 1{,}05^5-\frac{7\,770{,}27\cdot(1{,}05^5-1)}{0{,}05}\approx 76\,576{,}894-42\,935{,}647\approx 33\,641{,}25\,\text{€}
$$

Getilgt sind also $60\,000-33\,641{,}25=26\,358{,}75$ €. Von den fünf Annuitäten $5\cdot 7\,770{,}27=38\,851{,}35$ € sind der Rest Zinsen: $38\,851{,}35-26\,358{,}75=12\,492{,}60$ €. Das sind $\frac{12\,492{,}60}{17\,702{,}70}\approx 70{,}6\,\%$ der gesamten Zinsen. In den ersten Jahren ist die Restschuld hoch, deshalb fällt dort der größte Teil der Zinsen an.

b) Mit dem Faktor $f=\frac{1{,}05^{10}\cdot 0{,}05}{1{,}05^{10}-1}\approx 0{,}129504575$ ist $A=K_0\cdot f$. Die Zinsen insgesamt sollen höchstens 15 000 € betragen:

$$
\begin{aligned}
10\cdot K_0\cdot 0{,}129504575-K_0&=15\,000\\
K_0\cdot 0{,}29504575&=15\,000\\
K_0&\approx 50\,839{,}57\,\text{€}
\end{aligned}
$$

Die Darlehenssumme darf höchstens etwa 50 839,57 € betragen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,6,9" data-titel="Abschlusscheck"></div>
</section>
