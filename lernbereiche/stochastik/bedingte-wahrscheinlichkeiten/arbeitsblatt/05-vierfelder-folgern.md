---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Vier-Felder-Tafeln interpretieren"
check_id: stochastik__bedingte-wahrscheinlichkeiten__05
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/05-vierfelder-folgern.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. Das Gerät erkennt die meisten Haarrisse, aber nicht alle. Manchmal schlägt es auch bei einem intakten Rahmen Alarm. Wir betrachten die Ereignisse

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $G$: Das Gerät schlägt Alarm.

Die Vier-Felder-Tafel enthält die Wahrscheinlichkeiten zu beiden Ereignissen. Das Summenzeichen $\Sigma$ kennzeichnet die Randwerte: Jeder ist die Summe der beiden inneren Werte in seiner Zeile oder Spalte.

|                | $D$ | $\overline{D}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $G$ | $0{,}038$ | $0{,}048$ | $0{,}086$ |
| $\overline{G}$ | $0{,}002$ | $0{,}912$ | $0{,}914$ |
| $\Sigma$ | $0{,}04$ | $0{,}96$ | $1$ |
{: .vft-table}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies die Wahrscheinlichkeit in der Tafel ab.

<table style="width:100%">
<thead><tr><th>Ereignis</th><th style="width:40mm">Wahrscheinlichkeit</th></tr></thead>
<tbody>
<tr><td style="height:9mm">Das Gerät schlägt bei einem Rahmen Alarm.</td><td></td></tr>
<tr><td style="height:9mm">Ein Rahmen ist intakt.</td><td></td></tr>
<tr><td style="height:9mm">Ein Rahmen ist intakt und das Gerät schlägt trotzdem Alarm.</td><td></td></tr>
<tr><td style="height:9mm">Ein Rahmen hat einen Haarriss und das Gerät schlägt keinen Alarm.</td><td></td></tr>
</tbody>
</table>

b) Das Gerät hat bei einem Rahmen Alarm geschlagen. Wie wahrscheinlich hat er einen Haarriss? Auf welchen Teil der Tafel kommt es für diese Frage an? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">nur auf die Spalte $D$</span><span class="ab-kreuz">nur auf die Zeile $G$</span><span class="ab-kreuz">auf die ganze Tafel</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

- Alarm: $P(G)=0{,}086$ (Rand der Zeile $G$)
- intakt: $P(\overline{D})=0{,}96$ (Rand der Spalte $\overline{D}$)
- intakt und Alarm: $P(\overline{D}\cap G)=0{,}048$ (inneres Feld)
- Haarriss und kein Alarm: $P(D\cap\overline{G})=0{,}002$ (inneres Feld)

b) Nur auf die Zeile $G$: Der Alarm ist bereits eingetreten, Rahmen ohne Alarm kommen nicht mehr infrage.
</div>
</section>

<div class="ab-info" markdown="1">
Alle Werte einer Vier-Felder-Tafel beziehen sich auf die Gesamtheit, im Szenario also auf **alle** Rahmen. **Bedingte Wahrscheinlichkeiten** beziehen sich dagegen nur auf eine Gruppe und stehen deshalb nicht in der Tafel. $P_A(B)$ ist die Wahrscheinlichkeit von $B$ unter der Bedingung $A$: Im Index steht die Bedingung, sie legt die Gruppe fest. Man berechnet den Anteil als Teil durch Ganzes. Der Teil steht innen, das Ganze am Rand der Bedingung:

<div style="display:flex; justify-content:space-evenly; gap:6mm" markdown="0">
<div><p style="text-align:center; margin:0 0 1.5mm">$P_A(B)$: Bedingung $A$</p>
<table class="vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td style="background:#e4e4e4; min-width:15mm"><strong>Teil</strong></td><td style="min-width:15mm"></td><td style="min-width:15mm"></td></tr>
<tr><td>$\overline{B}$</td><td style="background:#e4e4e4; min-width:15mm"></td><td style="min-width:15mm"></td><td style="min-width:15mm"></td></tr>
<tr><td>$\Sigma$</td><td style="background:#e4e4e4; min-width:15mm"><strong>Ganzes</strong></td><td style="min-width:15mm"></td><td style="min-width:15mm"></td></tr>
</tbody>
</table></div>
<div><p style="text-align:center; margin:0 0 1.5mm">$P_B(A)$: Bedingung $B$</p>
<table class="vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td style="background:#e4e4e4; min-width:15mm"><strong>Teil</strong></td><td style="background:#e4e4e4; min-width:15mm"></td><td style="background:#e4e4e4; min-width:15mm"><strong>Ganzes</strong></td></tr>
<tr><td>$\overline{B}$</td><td style="min-width:15mm"></td><td style="min-width:15mm"></td><td style="min-width:15mm"></td></tr>
<tr><td>$\Sigma$</td><td style="min-width:15mm"></td><td style="min-width:15mm"></td><td style="min-width:15mm"></td></tr>
</tbody>
</table></div>
</div>

Der Teil ist beide Male derselbe, das Ganze nicht. Deshalb sind $P_A(B)$ und $P_B(A)$ im Allgemeinen verschieden.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Ein Ereignis**, z. B. $P(A)$ oder $P(\overline{B})$: Randwert.
- **„und“**, z. B. $P(A\cap\overline{B})$: ein inneres Feld.
- **„oder“**, z. B. $P(A\cup B)$: Summe von drei inneren Feldern.
- **„entweder … oder“**, $P(A\cup B)-P(A\cap B)$ bzw. $P(A\cap\overline{B})+P(\overline{A}\cap B)$: Summe von zwei inneren Feldern.
- **Bedingte Wahrscheinlichkeit:** $P_A(B)=\frac{P(A\cap B)}{P(A)}$ und $P_B(A)=\frac{P(A\cap B)}{P(B)}$.
- **Unabhängigkeit prüfen:** Ist $P(A)\cdot P(B)=P(A\cap B)$, so sind $A$ und $B$ stochastisch unabhängig, sonst abhängig. Unabhängig heißt: Ob $A$ eintritt, ändert die Wahrscheinlichkeit von $B$ nicht. Ein inneres Feld genügt.
- $P(A\cup\overline{A})=1$ (tritt immer ein), $P(A\cap\overline{A})=0$ (tritt nie ein).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Kreisziffern stehen für die Werte einer vollständig ausgefüllten Vier-Felder-Tafel. Gib an, wie man die gesuchte Wahrscheinlichkeit aus den Feldern erhält. Die erste Zeile ist ausgefüllt.

<div style="display:flex; align-items:center; gap:8mm">
<div style="flex:1 1 38%">
<table class="vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td>①</td><td>③</td><td>⑦</td></tr>
<tr><td>$\overline{B}$</td><td>②</td><td>④</td><td>⑧</td></tr>
<tr><td>$\Sigma$</td><td>⑤</td><td>⑥</td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 62%">
<table style="width:100%">
<thead><tr><th style="width:42mm">Gesucht</th><th>Rechnung mit Feldern</th></tr></thead>
<tbody>
<tr><td style="height:11mm">$P(A\cup B)$</td><td>$①+②+③$</td></tr>
<tr><td style="height:11mm">$P(\overline{A}\cup B)$</td><td></td></tr>
<tr><td style="height:11mm">$P(A\cup B)-P(A\cap B)$</td><td></td></tr>
<tr><td style="height:14mm">$P_A(\overline{B})$</td><td></td></tr>
<tr><td style="height:14mm">$P_{\overline{B}}(A)$</td><td></td></tr>
<tr><td style="height:14mm">$P_B(\overline{A})$</td><td></td></tr>
</tbody>
</table>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $P(\overline{A}\cup B)=①+③+④$ (alle inneren Felder außer $A\cap\overline{B}$); auch richtig: $①+⑥$ oder $1-②$
- $P(A\cup B)-P(A\cap B)=②+③$
- $P_A(\overline{B})=\frac{②}{⑤}$ (Bedingung $A$: Rand der Spalte $A$)
- $P_{\overline{B}}(A)=\frac{②}{⑧}$ (Bedingung $\overline{B}$: Rand der Zeile $\overline{B}$)
- $P_B(\overline{A})=\frac{③}{⑦}$ (Bedingung $B$: Rand der Zeile $B$)
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für die Ultraschallprüfung der Fahrradrahmen ($D$: Ein Rahmen hat einen Haarriss, $G$: Das Gerät schlägt Alarm) gilt die Vier-Felder-Tafel

|                | $D$ | $\overline{D}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $G$ | $0{,}038$ | $0{,}048$ | $0{,}086$ |
| $\overline{G}$ | $0{,}002$ | $0{,}912$ | $0{,}914$ |
| $\Sigma$ | $0{,}04$ | $0{,}96$ | $1$ |
{: .vft-table}

Vervollständige die Lösung.

a) Bestimme die Wahrscheinlichkeit, dass sich das Gerät irrt.

$P(D\cap\overline{G})+P(\luecke[25mm])=\luecke[20mm]+\luecke[20mm]=\luecke[20mm]$

b) Bestimme die Wahrscheinlichkeit, dass das Gerät bei einem Rahmen mit Haarriss Alarm schlägt.

$$
P_D(G)=\frac{P(D\cap G)}{P(\luecke[15mm])}=\frac{\luecke[20mm]}{\luecke[20mm]}=\luecke[20mm]
$$

c) Bestimme die Wahrscheinlichkeit, dass ein Rahmen, bei dem das Gerät Alarm schlägt, einen Haarriss hat. Runde auf vier Nachkommastellen.

$$
\luecke[20mm]=\frac{P(D\cap G)}{P(\luecke[15mm])}=\frac{\luecke[20mm]}{\luecke[20mm]}\approx\luecke[20mm]
$$

d) Das Gerät schlägt bei einem Rahmen Alarm. Ein Mitarbeiter sagt: „Der Rahmen hat ziemlich sicher einen Haarriss, denn das Gerät erkennt fast alle Haarrisse.“ Nimm mit den Werten aus b) und c) Stellung.

<div class="ab-raum" style="--zeilen:3"></div>

e) Prüfe, ob $D$ und $G$ stochastisch unabhängig sind.

$P(D)\cdot P(G)=\luecke[20mm]\cdot\luecke[20mm]=\luecke[25mm]$ und $P(D\cap G)=\luecke[20mm]$, also sind $D$ und $G$ stochastisch <span class="ab-luecke"></span>.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Das Gerät irrt sich, wenn es einen Haarriss übersieht oder bei einem intakten Rahmen Alarm schlägt: $P(D\cap\overline{G})+P(\overline{D}\cap G)=0{,}002+0{,}048=0{,}05$.

b) $P_D(G)=\frac{P(D\cap G)}{P(D)}=\frac{0{,}038}{0{,}04}=0{,}95$

c) $P_G(D)=\frac{P(D\cap G)}{P(G)}=\frac{0{,}038}{0{,}086}\approx 0{,}4419$

d) Der Mitarbeiter hat nicht recht. Das Gerät erkennt zwar 95 % der Haarrisse, dieser Wert bezieht sich aber auf die Rahmen mit Haarriss. Von den Rahmen mit Alarm haben nur etwa 44,19 % einen Haarriss, mehr als die Hälfte der Alarme sind Fehlalarme.

e) $P(D)\cdot P(G)=0{,}04\cdot 0{,}086=0{,}00344$ und $P(D\cap G)=0{,}038$, also sind $D$ und $G$ stochastisch abhängig.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="18" data-raum="2,2,2,1,2,1,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
a) $P(A\cap B)+P(\overline{A}\cap\overline{B})=0{,}162+0{,}322=0{,}484$

b) $P_{\overline{B}}(\overline{A})=\frac{P(\overline{A}\cap\overline{B})}{P(\overline{B})}=\frac{0{,}322}{0{,}46}=0{,}7$

c) $P(A\cup B)=0{,}162+0{,}138+0{,}378=0{,}678$

d) $P(A\cap B)=0{,}162$ (inneres Feld)

e) $P_{\overline{A}}(\overline{B})=\frac{P(\overline{A}\cap\overline{B})}{P(\overline{A})}=\frac{0{,}322}{0{,}7}=0{,}46$

f) $P(B)=0{,}54$ (Randwert)

g) Falsch: $P(A)\cdot P(B)=0{,}3\cdot 0{,}54=0{,}162=P(A\cap B)$, die Ereignisse sind stochastisch unabhängig. Ob einem Follower Ambition gefällt, sagt also nichts darüber aus, ob ihm Bonny gefällt.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Bei einer Verkehrszählung werden Personen auf dem Fahrrad erfasst. Wir betrachten die Ereignisse $A$: Eine Person trägt einen Helm, und $B$: Eine Person fährt ein E‑Bike.

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}18$ | $0{,}12$ | $0{,}3$ |
| $\overline{B}$ | $0{,}27$ | $0{,}43$ | $0{,}7$ |
| $\Sigma$ | $0{,}45$ | $0{,}55$ | $1$ |
{: .vft-table}


a) Gib zu jeder Rechnung an, welche Wahrscheinlichkeit damit bestimmt wird, in Symbolen und in Worten.

<table style="width:100%">
<thead><tr><th style="width:44mm">Rechnung</th><th style="width:30mm">In Symbolen</th><th>Wahrscheinlichkeit, dass …</th></tr></thead>
<tbody>
<tr><td style="height:17mm">$\frac{0{,}18}{0{,}3}=0{,}6$</td><td></td><td></td></tr>
<tr><td style="height:17mm">$\frac{0{,}18}{0{,}45}=0{,}4$</td><td></td><td></td></tr>
<tr><td style="height:17mm">$0{,}18+0{,}12+0{,}43=0{,}73$</td><td></td><td></td></tr>
<tr><td style="height:17mm">$\frac{0{,}27}{0{,}7}\approx 0{,}3857$</td><td></td><td></td></tr>
</tbody>
</table>

b) In einem Bericht steht: „Wer ein E‑Bike fährt, trägt häufiger einen Helm als Personen auf anderen Fahrrädern.“ Beurteile die Aussage mit zwei Werten aus a).

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a)

- $\frac{0{,}18}{0{,}3}=P_B(A)$: Wahrscheinlichkeit, dass eine Person mit E‑Bike einen Helm trägt.
- $\frac{0{,}18}{0{,}45}=P_A(B)$: Wahrscheinlichkeit, dass eine Person mit Helm ein E‑Bike fährt.
- $0{,}18+0{,}12+0{,}43=P(\overline{A}\cup B)$: Wahrscheinlichkeit, dass eine Person keinen Helm trägt oder ein E‑Bike fährt.
- $\frac{0{,}27}{0{,}7}=P_{\overline{B}}(A)$: Wahrscheinlichkeit, dass eine Person ohne E‑Bike einen Helm trägt.

b) Die Aussage stimmt: Mit E‑Bike tragen 60&nbsp;% einen Helm ($P_B(A)=0{,}6$), ohne E‑Bike nur etwa 38,57&nbsp;%, denn $P_{\overline{B}}(A)\approx 0{,}3857$. Der Wert $P_A(B)=0{,}4$ hilft hier nicht, er bezieht sich auf die Personen mit Helm.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,3" data-titel="Aufgabe 6" data-zusatz="Bestimme auf demselben falschen Weg auch \(P_A(\overline{B})\). Woran erkennt man, dass die beiden Werte nicht stimmen können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von zwei Ereignissen $A$ und $B$ sind nur die Randwerte $P(A)=0{,}6$ und $P(B)=0{,}25$ bekannt. Für das innere Feld gilt $P(A\cap B)=x$.

a) Trage die fehlenden Werte in Abhängigkeit von $x$ in die Vier-Felder-Tafel ein.

<div style="display:flex; align-items:center; gap:8mm">
<div style="flex:1 1 62%; min-width:0">
<table class="ab-ausfuelltabelle vft-table">
<thead><tr><th></th><th>$A$</th><th>$\overline{A}$</th><th>$\Sigma$</th></tr></thead>
<tbody>
<tr><td>$B$</td><td>$x$</td><td></td><td>$0{,}25$</td></tr>
<tr><td>$\overline{B}$</td><td></td><td></td><td></td></tr>
<tr><td>$\Sigma$</td><td>$0{,}6$</td><td></td><td>$1$</td></tr>
</tbody>
</table>
</div>
<div style="flex:1 1 38%; min-width:0" markdown="1">
b) Bestimme den Wert von $x$, für den $A$ und $B$ stochastisch unabhängig sind.

<div class="ab-raum" style="--zeilen:2"></div>
</div>
</div>

c) Bestimme den größten Wert, den $x$ annehmen kann. Berechne für diesen Wert von $x$ auch $P_A(B)$ und $P_B(A)$ und erkläre, was der Wert von $P_B(A)$ über die Ereignisse aussagt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a)

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $x$ | $0{,}25-x$ | $0{,}25$ |
| $\overline{B}$ | $0{,}6-x$ | $0{,}15+x$ | $0{,}75$ |
| $\Sigma$ | $0{,}6$ | $0{,}4$ | $1$ |
{: .vft-table}


Das letzte Feld folgt aus $P(\overline{A}\cap\overline{B})=0{,}4-(0{,}25-x)=0{,}15+x$.

b) $x=P(A)\cdot P(B)=0{,}6\cdot 0{,}25=0{,}15$

c) Kein Feld darf negativ sein. Aus $0{,}25-x\geq 0$ folgt $x\leq 0{,}25$; dann ist auch $0{,}6-x$ positiv. Der größte Wert ist also $x=0{,}25$. Damit gilt

$$
P_A(B)=\frac{0{,}25}{0{,}6}\approx 0{,}4167,\qquad P_B(A)=\frac{0{,}25}{0{,}25}=1.
$$

$P_B(A)=1$ bedeutet: Immer wenn $B$ eintritt, tritt auch $A$ ein. Umgekehrt gilt das nicht, denn $P_A(B)$ ist kleiner als 1.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,5,6,7" data-titel="Abschlusscheck"></div>
</section>
