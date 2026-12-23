---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Bedingte Wahrscheinlichkeiten aus Sachtexten"
check_id: stochastik__bedingte-wahrscheinlichkeiten__06
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/06-sachtext-zwei-merkmale.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. Das Gerät erkennt die meisten Haarrisse, schlägt aber manchmal auch bei einem intakten Rahmen Alarm. Wir betrachten die Ereignisse

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $G$: Das Gerät schlägt Alarm.

Im Qualitätsbericht des Herstellers stehen die folgenden Sätze:

1. 4 % aller Rahmen haben einen Haarriss.
2. Von den Rahmen mit Haarriss erkennt das Gerät 95 %.
3. 4,8 % aller Rahmen sind intakt und lösen trotzdem Alarm aus.
4. Von allen Alarmen sind etwa 44 % berechtigt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Auf welche Rahmen beziehen sich die Prozentangaben im Qualitätsbericht? Kreuze an.

<table style="width:100%">
<thead><tr><th>Satz</th><th style="width:30mm; text-align:center">alle Rahmen</th><th style="width:50mm; text-align:center">nur Rahmen mit Haarriss</th><th style="width:46mm; text-align:center">nur Rahmen mit Alarm</th></tr></thead>
<tbody>
<tr><td style="height:8mm">Satz 1 (4 %)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td style="height:8mm">Satz 2 (95 %)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td style="height:8mm">Satz 3 (4,8 %)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td style="height:8mm">Satz 4 (44 %)</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
- Satz 1 und Satz 3: alle Rahmen
- Satz 2: nur Rahmen mit Haarriss
- Satz 4: nur Rahmen mit Alarm

</div>
</section>

<div class="ab-info" markdown="1">
Ein Anteil in einem Sachtext bezieht sich auf alle oder nur auf eine Gruppe. Davon hängt ab, welche Wahrscheinlichkeit gemeint ist. $P_A(B)$ bezeichnet die **bedingte Wahrscheinlichkeit** von $B$ unter der Bedingung $A$: Im Index steht die Gruppe, auf die sich der Anteil bezieht.

<table style="width:100%">
<thead><tr><th>Formulierung</th><th style="width:22mm">Symbol</th><th style="width:47mm">Baum ($A$ auf 1. Stufe)</th><th style="width:34mm">Vier-Felder-Tafel</th></tr></thead>
<tbody>
<tr><td>„… % <strong>aller</strong> haben $A$.“</td><td>$P(A)$</td><td>Ast der 1. Stufe</td><td>Rand</td></tr>
<tr><td>„… % <strong>aller</strong> haben $A$ und $B$.“</td><td>$P(A\cap B)$</td><td>Pfadende</td><td>inneres Feld</td></tr>
<tr><td>„<strong>Von den</strong> … mit $A$ haben … % auch $B$.“</td><td>$P_A(B)$</td><td>Ast der 2. Stufe</td><td>steht nicht darin</td></tr>
</tbody>
</table>

Auch „unter den …“, „bei den …“ oder „wenn …“ zeigen eine Bedingung an. Entscheidend ist immer die genannte Gruppe: „Von allen Kunden mit $A$ …“ ist eine Bedingung, obwohl das Wort „allen“ vorkommt. Beide Darstellungen führen zum Ziel: Ein **Baumdiagramm** liegt nahe, wenn der Text Anteile von Gruppen nennt, die zur Reihenfolge der Stufen passen. Eine **Vier-Felder-Tafel** ist bequem, wenn vor allem Anteile aller gegeben sind oder Bedingungen in beiden Richtungen vorkommen.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Angaben übersetzen:** Ereignisse festlegen und jede Angabe in Symbolen aufschreiben. Anzahlen durch die Gesamtzahl teilen.
2. **Umrechnen:** Pfadmultiplikationsregel $P(A\cap B)=P(A)\cdot P_A(B)$, bei umgekehrter Bedingung $P(A\cap B)=P(B)\cdot P_B(A)$.
3. **Vervollständigen:** Im Baum ergeben die Äste an jedem Knoten zusammen 1. In der Tafel helfen die Zeilen- und Spaltensummen.
4. **Frage übersetzen und rechnen:** Eine gesuchte bedingte Wahrscheinlichkeit ist $P_B(A)=\frac{P(A\cap B)}{P(B)}$.
5. **Behauptung beurteilen:** Behauptung in Symbole übersetzen, den tatsächlichen Wert bestimmen, vergleichen.
6. **Unabhängigkeit prüfen** („kein Einfluss“): $P(A)\cdot P(B)=P(A\cap B)$. Gleichwertig sind $P_A(B)=P(B)$ und $P_A(B)=P_{\overline{A}}(B)$. Sonst sind $A$ und $B$ stochastisch abhängig.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ein Onlineshop wertet seine Bestellungen aus. Wir betrachten die Ereignisse $K$: Eine Bestellung enthält Kleidung, und $Z$: Eine Bestellung wird zurückgeschickt. Schreibe jede Aussage in Symbolen und gib an, an welcher Stelle ①–⑩ des Baumdiagramms der Wert steht. Steht er an keiner Stelle, trage einen Strich ein. Die erste Zeile ist ausgefüllt.

{% include baumdiagramm.html
    pa="0.4"
    pba="0.35"
    pbna="0.1"
    label_a="K"
    label_b="Z"
    mode="slots"
%}

<table style="width:100%">
<thead><tr><th>Aussage</th><th style="width:44mm">In Symbolen</th><th style="width:20mm">Stelle</th></tr></thead>
<tbody>
<tr><td style="height:11mm">60 % der Bestellungen enthalten keine Kleidung.</td><td>$P(\overline{K})=0{,}6$</td><td style="text-align:center">②</td></tr>
<tr><td style="height:11mm">Von den Bestellungen mit Kleidung werden 35 % zurückgeschickt.</td><td></td><td style="text-align:center"></td></tr>
<tr><td style="height:11mm">14 % aller Bestellungen enthalten Kleidung und werden zurückgeschickt.</td><td></td><td style="text-align:center"></td></tr>
<tr><td style="height:11mm">Unter den zurückgeschickten Bestellungen enthalten 70 % Kleidung.</td><td></td><td style="text-align:center"></td></tr>
<tr><td style="height:11mm">Wenn eine Bestellung keine Kleidung enthält, wird sie in 90 % der Fälle behalten.</td><td></td><td style="text-align:center"></td></tr>
<tr><td style="height:11mm">Jede fünfte Bestellung wird zurückgeschickt.</td><td></td><td style="text-align:center"></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Zeile 2: $P_K(Z)=0{,}35$, Stelle ③
- Zeile 3: $P(K\cap Z)=0{,}14$, Stelle ⑦
- Zeile 4: $P_Z(K)=0{,}7$, an keiner Stelle (Bedingung gegen die Baumrichtung)
- Zeile 5: $P_{\overline{K}}(\overline{Z})=0{,}9$, Stelle ⑥
- Zeile 6: $P(Z)=0{,}2$, an keiner Stelle ($P(Z)$ ist die Summe der Pfadenden ⑦ und ⑨)
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Im zweiten Werk prüft der Hersteller die Fahrradrahmen mit einem älteren Ultraschallgerät ($D$: Ein Rahmen hat einen Haarriss, $G$: Das Gerät schlägt Alarm). Dort haben 5 % aller Rahmen einen Haarriss. Bei 10 % aller Rahmen schlägt das Gerät Alarm. Von den Rahmen mit Alarm haben 36 % tatsächlich einen Haarriss.

a) Schreibe die drei Angaben in Symbolen.

$\luecke[20mm]=0{,}05\qquad\luecke[20mm]=0{,}1\qquad\luecke[20mm]=0{,}36$

b) Bestimme $P(D\cap G)$ und vervollständige die Vier-Felder-Tafel.

$P(D\cap G)=\luecke[20mm]\cdot\luecke[20mm]=\luecke[20mm]$

<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$D$</th><th>$\overline{D}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$G$</td><td></td><td></td><td></td></tr>
<tr><td>$\overline{G}$</td><td></td><td></td><td></td></tr>
<tr><td>$\Sigma$</td><td></td><td></td><td>$1$</td></tr>
</tbody>
</table>

c) Beurteile die Behauptung: „Das Gerät erkennt mindestens vier von fünf Haarrissen.“

$$
\luecke[20mm]=\frac{P(D\cap G)}{\luecke[20mm]}=\frac{\luecke[20mm]}{\luecke[20mm]}=\luecke[20mm]
$$

Die Behauptung ist <span class="ab-luecke"></span>.

d) Beurteile die Behauptung: „Wenn das Gerät keinen Alarm schlägt, ist der Rahmen mit einer Wahrscheinlichkeit von mehr als 99 % intakt.“

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $P(D)=0{,}05$, $P(G)=0{,}1$, $P_G(D)=0{,}36$

b) $P(D\cap G)=P(G)\cdot P_G(D)=0{,}1\cdot 0{,}36=0{,}036$

|                | $D$ | $\overline{D}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $G$ | $0{,}036$ | $0{,}064$ | $0{,}1$ |
| $\overline{G}$ | $0{,}014$ | $0{,}886$ | $0{,}9$ |
| $\Sigma$ | $0{,}05$ | $0{,}95$ | $1$ |
{: .vft-table}


c) „Vier von fünf“ sind 80 %. Gemeint ist der Anteil der Alarme unter den Rahmen mit Haarriss: $P_D(G)=\frac{P(D\cap G)}{P(D)}=\frac{0{,}036}{0{,}05}=0{,}72$. Die Behauptung ist falsch, das Gerät erkennt nur 72 % der Haarrisse.

d) $P_{\overline{G}}(\overline{D})=\frac{P(\overline{D}\cap\overline{G})}{P(\overline{G})}=\frac{0{,}886}{0{,}9}\approx 0{,}9844$. Die Behauptung ist falsch, ein Rahmen ohne Alarm ist nur mit einer Wahrscheinlichkeit von etwa 98,44 % intakt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="0,8,1,1,2,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) $P_{\overline{B}}(\overline{A})$: Die Angabe bezieht sich nur auf die kalten Getränke.

b) Gegeben sind $P(A\cap B)=0{,}165$, $P(\overline{A}\cap B)=0{,}385$ und $P_{\overline{B}}(\overline{A})=0{,}7$.

- $P(B)=0{,}165+0{,}385=0{,}55$ und $P(\overline{B})=1-0{,}55=0{,}45$
- $P(\overline{A}\cap\overline{B})=P(\overline{B})\cdot P_{\overline{B}}(\overline{A})=0{,}45\cdot 0{,}7=0{,}315$

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}165$ | $0{,}385$ | $0{,}55$ |
| $\overline{B}$ | $0{,}135$ | $0{,}315$ | $0{,}45$ |
| $\Sigma$ | $0{,}3$ | $0{,}7$ | $1$ |
{: .vft-table}


$P_A(B)=\frac{P(A\cap B)}{P(A)}=\frac{0{,}165}{0{,}3}=0{,}55$

c) $P_{\overline{B}}(A)=1-0{,}7=0{,}3$

d) $P(\overline{B})=0{,}45$

e) Richtig: $P(A)\cdot P(B)=0{,}3\cdot 0{,}55=0{,}165=P(A\cap B)$, die Ereignisse sind stochastisch unabhängig.

f) Falsch: $P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}165}{0{,}55}=0{,}3$. Die 55 % sind $P_A(B)$, Bedingung und Ereignis sind vertauscht.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Unternehmen befragt seine 800 Beschäftigten zum Arbeitsweg. 320 von ihnen haben ein Jobticket. Von den Beschäftigten mit Jobticket kommen 75 % mit öffentlichen Verkehrsmitteln zur Arbeit, von den übrigen 15 %.

a) Lege zwei passende Ereignisse fest und stelle den Sachverhalt in einem Baumdiagramm mit allen Pfadenden dar.

<div class="ab-raum" style="--zeilen:8"></div>

b) Eine Person kommt mit öffentlichen Verkehrsmitteln zur Arbeit. Bestimme die Wahrscheinlichkeit, dass sie ein Jobticket hat. Runde auf vier Nachkommastellen.

<div class="ab-raum" style="--zeilen:3"></div>

c) Prüfe die Behauptung: „Ob jemand ein Jobticket hat, hat keinen Einfluss darauf, ob er mit öffentlichen Verkehrsmitteln kommt.“

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Zum Beispiel $J$: Eine Person hat ein Jobticket, und $V$: Eine Person kommt mit öffentlichen Verkehrsmitteln zur Arbeit. Gegeben sind $P(J)=\frac{320}{800}=0{,}4$, $P_J(V)=0{,}75$ und $P_{\overline{J}}(V)=0{,}15$.

{% include baumdiagramm.html
    pa="0.4"
    pba="0.75"
    pbna="0.15"
    label_a="J"
    label_b="V"
%}

b) $P(V)=0{,}3+0{,}09=0{,}39$ und $P_V(J)=\frac{P(J\cap V)}{P(V)}=\frac{0{,}3}{0{,}39}\approx 0{,}7692$. Die Person hat mit einer Wahrscheinlichkeit von etwa 76,92 % ein Jobticket.

c) Die Behauptung ist falsch: $P_J(V)=0{,}75\neq 0{,}15=P_{\overline{J}}(V)$, die Ereignisse sind stochastisch abhängig.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,7,3" data-titel="Aufgabe 6" data-zusatz="Bestimme aus der fehlerhaften Tafel, welcher Anteil der Gäste mit Wohnmobil länger als eine Woche bleibt. Wie hätte man damit den Fehler bemerken können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von den Mitgliedern des Radsportvereins einer Stadt besitzen 90 % ein Rennrad. Von allen Personen in der Stadt, die ein Rennrad besitzen, sind aber nur 6 % Mitglied im Verein. 0,9 % aller Personen in der Stadt sind Mitglied im Verein und besitzen ein Rennrad. Wir betrachten die Ereignisse $M$: Eine Person ist Mitglied im Verein, und $R$: Eine Person besitzt ein Rennrad.

a) Bestimme $P(M)$ und $P(R)$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Erkläre, warum sich die 90 % und die 6 % so stark unterscheiden. Begründe dann allgemein, wann für zwei Ereignisse $A$ und $B$ mit $P(A\cap B)>0$ die Gleichung $P_A(B)=P_B(A)$ gilt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Gegeben sind $P_M(R)=0{,}9$, $P_R(M)=0{,}06$ und $P(M\cap R)=0{,}009$. Aus $P(M)\cdot P_M(R)=P(M\cap R)$ folgt $P(M)=\frac{0{,}009}{0{,}9}=0{,}01$, ebenso $P(R)=\frac{0{,}009}{0{,}06}=0{,}15$.

b) Der Teil ist beide Male derselbe, $P(M\cap R)=0{,}009$, das Ganze nicht: Personen mit Rennrad sind 15-mal so häufig wie Vereinsmitglieder ($\frac{0{,}15}{0{,}01}=15$). Deshalb ist auch $P_M(R)$ 15-mal so groß wie $P_R(M)$, denn $15\cdot 0{,}06=0{,}9$.

Allgemein ist $P_A(B)=\frac{P(A\cap B)}{P(A)}$ und $P_B(A)=\frac{P(A\cap B)}{P(B)}$. Die Zähler sind gleich und größer als 0, also stimmen die Brüche genau dann überein, wenn $P(A)=P(B)$ ist.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,5,6,8" data-titel="Abschlusscheck"></div>
</section>
