---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Bedingte Wahrscheinlichkeiten in komplexen Sachverhalten"
check_id: stochastik__bedingte-wahrscheinlichkeiten__07
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/07-komplexe-sachverhalte.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. 4 % der Rahmen haben einen Haarriss ($D$). Bei einem Rahmen mit Haarriss schlägt das Gerät mit einer Wahrscheinlichkeit von 95 % Alarm ($G$), bei einem intakten Rahmen mit 5 %.

Weil viele Alarme Fehlalarme sind, wird jeder Rahmen mit Alarm ein zweites Mal geprüft. Das Ergebnis der ersten Prüfung beeinflusst die zweite nicht, das Gerät arbeitet mit denselben Wahrscheinlichkeiten. Erst wenn das Gerät zweimal Alarm schlägt, wird der Rahmen aussortiert.

{% include baumdiagramm-allgemein.html baum="D[0,04](G[0,95](G[0,95] G̅[0,05]) G̅[0,05]) D̅[0,96](G[0,05](G[0,05] G̅[0,95]) G̅[0,95])" %}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Das Baumdiagramm hat sechs Pfade.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ein Rahmen, bei dem das Gerät in der ersten Prüfung keinen Alarm schlägt, wird noch einmal geprüft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nur Rahmen mit Haarriss können aussortiert werden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Der Pfad $\overline{D}\to G\to\overline{G}$ beschreibt intakte Rahmen, die nach der zweiten Prüfung nicht aussortiert werden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die $0{,}95$ am Ast von $D$ nach $G$ bezieht sich auf alle Rahmen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: drei Pfade nach $D$ und drei nach $\overline{D}$.
2. Falsch: Nur Rahmen mit Alarm werden ein zweites Mal geprüft, die Pfade ohne ersten Alarm enden.
3. Falsch: Auch bei einem intakten Rahmen kann das Gerät zweimal Alarm schlagen, Pfad $\overline{D}\to G\to G$.
4. Richtig: Der erste Alarm war ein Fehlalarm, der sich in der zweiten Prüfung nicht wiederholt.
5. Falsch: Sie bezieht sich nur auf die Rahmen mit Haarriss.
</div>
</section>

<div class="ab-info" markdown="1">
Viele Sachverhalte passen nicht in das Schema mit zwei Ereignissen und ihren Gegenereignissen: Es gibt drei Gruppen, mehr als zwei Ausgänge oder eine weitere Stufe, die nur manche Pfade betrifft. Auch dort ist eine **bedingte Wahrscheinlichkeit** ein Anteil:

$$
\text{Anteil}=\frac{\text{Teil}}{\text{Ganzes}}
$$

Das **Ganze** legt die Bedingung fest, zu ihm gehören oft mehrere Pfade. Der **Teil** besteht aus denjenigen dieser Pfade, die auch zum gefragten Ereignis gehören.

Vorsicht bei mehr als zwei Ausgängen: Kann ein Flug pünktlich, verspätet oder ausgefallen sein, dann ist „nicht pünktlich“ nicht dasselbe wie „verspätet“, denn auch die ausgefallenen Flüge sind nicht pünktlich.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Baumdiagramm aufstellen:** Stufen und Ausgänge aus dem Text bestimmen. Ein Pfad endet, wo nichts mehr geschieht.
2. **Angaben eintragen und ergänzen:** Ein Anteil innerhalb einer Gruppe steht am Ast. Ein Anteil aller, der mehrere Merkmale nennt, steht am Pfadende. Ein Gesamtanteil ist eine Summe von Pfadenden.
3. **Fehlt ein Wert, der sich nicht direkt berechnen lässt:** Variable $x$ eintragen, die übrigen Äste am Knoten durch $x$ ausdrücken und mit einem bekannten Gesamtanteil eine Gleichung aufstellen.
4. **Bedingte Wahrscheinlichkeit bestimmen:** Pfadenden des Teils addieren, Pfadenden des Ganzen addieren, dividieren.
5. **Unabhängigkeit prüfen:** Anteil in der Gruppe mit dem Gesamtanteil vergleichen, $P_A(B)=P(B)$. Ist die Unabhängigkeit vorausgesetzt, gilt $P(A\cap B)=P(A)\cdot P(B)$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" style="break-inside: auto" markdown="1">
<h3>Aufgabe 2</h3>

Eine Arztpraxis wertet ihre Termine aus. Ein Termin wurde online ($O$) oder telefonisch ($T$) vereinbart. Er wurde wahrgenommen ($W$), vorher verschoben ($V$), oder die Person ist nicht erschienen ($N$).

{% include baumdiagramm-allgemein.html baum="O[0,6](W[0,7|0,42] V[①|0,12] N[0,1|0,06]) T[0,4](W[0,8|0,32] V[0,1|0,04] N[0,1|0,04])" %}

a) 12 % aller Termine wurden online vereinbart und dann verschoben. Bestimme den fehlenden Wert ①.

$①=\luecke[20mm]:\luecke[20mm]=\luecke[20mm]$

b) Bestimme die Anteile auf vier Nachkommastellen gerundet. Notiere dazu, welche Pfadenden zum Teil und welche zum Ganzen gehören. Die erste Zeile ist ausgefüllt.

<table style="width:100%">
<thead><tr><th>Gesuchter Anteil</th><th style="width:46mm">Teil</th><th style="width:52mm">Ganzes</th><th style="width:24mm">Anteil</th></tr></thead>
<tbody>
<tr><td>Unter den wahrgenommenen Terminen: online vereinbart</td><td>$0{,}42$</td><td>$0{,}42+0{,}32=0{,}74$</td><td>$\approx 0{,}5676$</td></tr>
<tr><td style="height:16mm">Unter den Terminen, zu denen die Person nicht erschienen ist: online vereinbart</td><td></td><td></td><td></td></tr>
<tr><td style="height:16mm">Unter den nicht wahrgenommenen Terminen: online vereinbart</td><td></td><td></td><td></td></tr>
<tr><td style="height:16mm">Unter den online vereinbarten und nicht wahrgenommenen Terminen: verschoben</td><td></td><td></td><td></td></tr>
</tbody>
</table>

c) Prüfe die Behauptung: „Ob die Person nicht erscheint, ist stochastisch unabhängig davon, ob der Termin online vereinbart wurde.“

<div class="ab-raum" style="--zeilen:2"></div>

d) Prüfe die Behauptung: „Ob ein Termin nicht wahrgenommen wird, ist stochastisch unabhängig davon, ob er online vereinbart wurde.“

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Die 12 % beziehen sich auf alle Termine, sie stehen am Pfadende: $①=0{,}12:0{,}6=0{,}2$

b)

| Zeile | Teil | Ganzes | Anteil |
|---|---|---|---|
| 2 | $0{,}06$ | $0{,}06+0{,}04=0{,}1$ | $0{,}6$ |
| 3 | $0{,}12+0{,}06=0{,}18$ | $0{,}18+0{,}04+0{,}04=0{,}26$ | $\approx 0{,}6923$ |
| 4 | $0{,}12$ | $0{,}12+0{,}06=0{,}18$ | $\approx 0{,}6667$ |

„Nicht wahrgenommen“ umfasst die Ausgänge $V$ und $N$.

c) Wir vergleichen den Anteil bei den online vereinbarten Terminen mit dem Gesamtanteil. Die Behauptung ist richtig: $P_O(N)=0{,}1$ und $P(N)=0{,}06+0{,}04=0{,}1$ sind gleich.

d) Die Behauptung ist falsch: $P_O(\overline{W})=0{,}2+0{,}1=0{,}3$, aber $P(\overline{W})=0{,}26$. Online vereinbarte Termine werden häufiger nicht wahrgenommen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der Hersteller prüft seine Fahrradrahmen mit dem Ultraschallgerät. Wir betrachten das Ereignis $D$: Ein Rahmen hat einen Haarriss. Das trifft auf 4 % der Rahmen zu. Bei einem Rahmen mit Haarriss schlägt das Gerät mit einer Wahrscheinlichkeit von 95 % Alarm, bei einem intakten Rahmen mit 5 %. Jeder Rahmen mit Alarm wird ein zweites Mal geprüft, und zwar mit denselben Wahrscheinlichkeiten. Schlägt das Gerät zweimal Alarm ($Z$), wird der Rahmen aussortiert.

a) Bestimme die Wahrscheinlichkeit, dass ein aussortierter Rahmen einen Haarriss hat. Runde auf vier Nachkommastellen.

$$
\begin{align*}
P(D\cap Z) &= 0{,}04\cdot\luecke[18mm]\cdot\luecke[18mm]=\luecke[24mm]\\[1mm]
P(\overline{D}\cap Z) &= \luecke[18mm]\cdot\luecke[18mm]\cdot\luecke[18mm]=\luecke[24mm]\\[1mm]
P(Z) &= \luecke[24mm]+\luecke[24mm]=\luecke[24mm]\\[1mm]
P_Z(D) &= \frac{\luecke[24mm]}{\luecke[24mm]}\approx\luecke[24mm]
\end{align*}
$$

b) Bei nur einer Prüfung hätte ein Rahmen mit Alarm mit einer Wahrscheinlichkeit von etwa 44,19 % einen Haarriss. Bestimme die Wahrscheinlichkeit, dass ein Rahmen mit Haarriss trotz der Prüfungen nicht aussortiert wird. Beurteile dann, welchen Vorteil und welchen Nachteil die zweite Prüfung hat.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
P(D\cap Z) &= 0{,}04\cdot 0{,}95\cdot 0{,}95=0{,}0361\\
P(\overline{D}\cap Z) &= 0{,}96\cdot 0{,}05\cdot 0{,}05=0{,}0024\\
P(Z) &= 0{,}0361+0{,}0024=0{,}0385\\
P_Z(D) &= \frac{0{,}0361}{0{,}0385}\approx 0{,}9377
\end{align*}
$$

Ein aussortierter Rahmen hat mit einer Wahrscheinlichkeit von etwa 93,77 % einen Haarriss.

b) $P_D(\overline{Z})=1-0{,}95\cdot 0{,}95=1-0{,}9025=0{,}0975$, also 9,75 %.

- Vorteil: Ein aussortierter Rahmen ist mit 93,77 % statt nur 44,19 % wirklich defekt. Es werden viel weniger intakte Rahmen aussortiert.
- Nachteil: 9,75 % der Rahmen mit Haarriss bleiben unentdeckt, bei nur einer Prüfung wären es 5 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Nach einer Umstellung der Produktion ist nicht mehr bekannt, welcher Anteil der Fahrradrahmen einen Haarriss hat ($D$). Das Ultraschallgerät arbeitet wie bisher: Bei einem Rahmen mit Haarriss schlägt es in der ersten Prüfung mit einer Wahrscheinlichkeit von 95 % Alarm ($G$), bei einem intakten Rahmen mit 5 %. Insgesamt schlägt es nun in der ersten Prüfung bei 14 % der Rahmen Alarm. Die zweite Prüfung der Rahmen mit Alarm betrachten wir hier nicht.

a) Der unbekannte Anteil ist $x=P(D)$. Gib die Werte ① bis ⑥ des Baumdiagramms an, wo nötig mit $x$.

{% include baumdiagramm-allgemein.html baum="D[①](G[②] G̅[③]) D̅[④](G[⑤] G̅[⑥])" %}

$①=\luecke[15mm]\quad ②=\luecke[15mm]\quad ③=\luecke[15mm]\quad ④=\luecke[18mm]\quad ⑤=\luecke[15mm]\quad ⑥=\luecke[15mm]$

b) Stelle eine Gleichung für $x$ auf und bestimme den Anteil der Rahmen mit Haarriss.

<div class="ab-raum" style="--zeilen:5"></div>

c) Das Gerät schlägt in der ersten Prüfung Alarm. Bestimme die Wahrscheinlichkeit, dass der Rahmen einen Haarriss hat. Runde auf vier Nachkommastellen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $①=x$, $②=0{,}95$, $③=0{,}05$, $④=1-x$, $⑤=0{,}05$, $⑥=0{,}95$

b) Die beiden Pfadenden mit $G$ ergeben zusammen $0{,}14$:

$$
\begin{align*}
x\cdot 0{,}95+(1-x)\cdot 0{,}05 &= 0{,}14\\
0{,}95x+0{,}05-0{,}05x &= 0{,}14\\
0{,}9x &= 0{,}09\\
x &= 0{,}1
\end{align*}
$$

Nach der Umstellung haben 10 % der Rahmen einen Haarriss.

c) $P_G(D)=\frac{P(D\cap G)}{P(G)}=\frac{0{,}1\cdot 0{,}95}{0{,}14}=\frac{0{,}095}{0{,}14}\approx 0{,}6786$. Der Rahmen hat mit einer Wahrscheinlichkeit von etwa 67,86 % einen Haarriss.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="11" data-raum="7,5,4,3,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="11" markdown="1">
a) Nach $D\to N$ gibt es eine dritte Stufe. Bei $A\to N$ steht fest, dass das Paket zurückgeht, der Pfad kann dort enden (ein weiterer Ast zu $R$ mit der Wahrscheinlichkeit 1 ist auch richtig). Der Anteil der Auslandspakete ist unbekannt, wir nennen ihn $x$.

{% include baumdiagramm-allgemein.html baum="D[1−x](Z[0,8] N[0,2](F[0,7] R[0,3])) A[x](Z[0,7] N[0,3])" %}

b) Nicht beim ersten Versuch zugestellt werden 20 % der Inlandspakete und 30 % der Auslandspakete:

$$
\begin{align*}
(1-x)\cdot 0{,}2+x\cdot 0{,}3 &= 0{,}235\\
0{,}2+0{,}1x &= 0{,}235\\
x &= 0{,}35
\end{align*}
$$

35 % der Pakete gehen ins Ausland, 65 % bleiben in Deutschland.

c) Ihren Empfänger erreichen die Pakete auf den Pfaden $D\to Z$, $D\to N\to F$ und $A\to Z$.

- Ganzes: $0{,}65\cdot 0{,}8+0{,}65\cdot 0{,}2\cdot 0{,}7+0{,}35\cdot 0{,}7=0{,}52+0{,}091+0{,}245=0{,}856$
- Teil: $0{,}245$
- Anteil: $\frac{0{,}245}{0{,}856}\approx 0{,}2862$, also etwa 28,62 %

d) Ganzes: $0{,}235$, Teil: $0{,}65\cdot 0{,}2=0{,}13$. Anteil: $\frac{0{,}13}{0{,}235}\approx 0{,}5532$, also etwa 55,32 %

e) Falsch: Von den Inlandspaketen werden $0{,}8$ beim ersten Versuch zugestellt, von allen Paketen nur $1-0{,}235=0{,}765$.
</div>
</div>
</section>

<section class="ab-aufgabe" style="break-inside: auto" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,7,4" data-titel="Aufgabe 6" data-zusatz="Skizziere die erste Stufe des Baumdiagramms. Mit welcher einfachen Kontrolle hätte man den Fehler bemerken können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

In einem Werk werden Fahrradrahmen zuerst geschweißt und danach lackiert. Wir betrachten die Ereignisse $S$: Die Schweißnaht ist fehlerhaft, und $L$: Die Lackierung ist fehlerhaft. $S$ und $L$ sind stochastisch unabhängig. Bei 10 % der Rahmen ist die Lackierung fehlerhaft, 85,5 % der Rahmen haben keinen der beiden Fehler.

a) Bestimme den Anteil der Rahmen mit fehlerhafter Schweißnaht.

<div class="ab-raum" style="--zeilen:3"></div>

b) Ein Rahmen hat mindestens einen der beiden Fehler. Bestimme die Wahrscheinlichkeit, dass er beide Fehler hat. Runde auf vier Nachkommastellen.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Mit $S$ und $L$ sind auch $\overline{S}$ und $\overline{L}$ unabhängig, also $P(\overline{S})\cdot P(\overline{L})=P(\overline{S}\cap\overline{L})$:

$$
P(\overline{S})\cdot 0{,}9=0{,}855\quad\Rightarrow\quad P(\overline{S})=0{,}95
$$

Bei $1-0{,}95=0{,}05$, also 5 % der Rahmen ist die Schweißnaht fehlerhaft.

b) Das Ganze sind alle Rahmen mit mindestens einem Fehler: $1-0{,}855=0{,}145$. Der Teil sind die Rahmen mit beiden Fehlern: $P(S\cap L)=0{,}05\cdot 0{,}1=0{,}005$. Die Wahrscheinlichkeit beträgt $\frac{0{,}005}{0{,}145}\approx 0{,}0345$, also etwa 3,45 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,3,5,6,7" data-titel="Abschlusscheck"></div>
</section>
