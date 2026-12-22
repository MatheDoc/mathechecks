---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wahrscheinlichkeiten in Worten und Symbolen beschreiben"
check_id: stochastik__bedingte-wahrscheinlichkeiten__01
gebiet: stochastik
lernbereich: bedingte-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/arbeitsblatt/01-interpretationen-mit-bedingt.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller prüft jeden Fahrradrahmen mit einem Ultraschallgerät auf Haarrisse. Das Gerät erkennt die meisten Haarrisse, aber nicht alle. Manchmal schlägt es auch bei einem intakten Rahmen Alarm. Wir betrachten die Ereignisse:

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $G$: Das Gerät schlägt Alarm.

Bei 1 000 geprüften Rahmen erwartet der Hersteller die folgenden Anzahlen:

|                                  | $D$: Haarriss | $\overline{D}$: intakt | Summe |
| -------------------------------- | :-----------: | :--------------------: | :---: |
| $G$: Alarm                       | 38            | 48                     | 86    |
| $\overline{G}$: kein Alarm       | 2             | 912                    | 914   |
| Summe                            | 40            | 960                    | 1 000 |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze die fehlenden Anzahlen mithilfe der Tabelle.

<table>
<tbody>
<tr><td style="height:10mm">Von den <span class="ab-luecke"></span> Rahmen mit Haarriss lösen 38 einen Alarm aus.</td></tr>
<tr><td style="height:10mm">Von den <span class="ab-luecke"></span> Rahmen, die einen Alarm auslösen, haben 38 einen Haarriss.</td></tr>
<tr><td style="height:10mm">Von allen <span class="ab-luecke"></span> Rahmen haben 38 einen Haarriss und lösen einen Alarm aus.</td></tr>
</tbody>
</table>

b) Das Gerät schlägt bei einem Rahmen Alarm. Welcher Anteil gibt an, wie wahrscheinlich dieser Rahmen einen Haarriss hat? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">$\frac{38}{40}=95\,\%$</span><span class="ab-kreuz">$\frac{38}{86}\approx 44\,\%$</span><span class="ab-kreuz">$\frac{38}{1\,000}=3{,}8\,\%$</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Von den **40** Rahmen mit Haarriss, von den **86** Rahmen mit Alarm, von allen **1 000** Rahmen.

b) $\frac{38}{86}\approx 44\,\%$: Bekannt ist, dass das Gerät Alarm schlägt. Es kommen also nur noch die 86 Rahmen mit Alarm infrage, und 38 davon haben einen Haarriss. Die 95 % beziehen sich auf die Rahmen mit Haarriss, die 3,8 % auf alle Rahmen. In Symbolen: $P_G(D)\approx 44\,\%$, $P_D(G)=95\,\%$ und $P(D\cap G)=3{,}8\,\%$.
</div>
</section>

<div class="ab-info" markdown="1">
Ein Anteil kann sich auf alle Rahmen beziehen oder nur auf eine Gruppe, zum Beispiel auf die Rahmen mit Haarriss. Im zweiten Fall liegt eine Bedingung vor, und wir sprechen von einer **bedingten Wahrscheinlichkeit**. Für zwei Ereignisse $A$ und $B$ heißt $P_A(B)$ die **Wahrscheinlichkeit von $B$ unter der Bedingung $A$**; üblich ist auch die Schreibweise $P(B\mid A)$. Im Index steht immer die Bedingung, in der Klammer das Ereignis, nach dessen Wahrscheinlichkeit gefragt ist.

Im Baumdiagramm stehen bedingte Wahrscheinlichkeiten auf der zweiten Stufe, Wahrscheinlichkeiten wie $P(A\cap B)$ an den Pfadenden:

{% include baumdiagramm.html
    pa="0.7"
    pba="0.9"
    pbna="0.2"
    mode="symbol"
%}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- $P(\overline{A})$: $A$ tritt **nicht** ein.
- $P(A\cap B)$: $A$ **und** $B$ treten ein.
- $P(A\cup B)$: $A$ **oder** $B$ tritt ein, möglicherweise auch beides.
- $P(A\cup B)-P(A\cap B)$ oder $P(A\cap\overline{B})+P(\overline{A}\cap B)$: **entweder** $A$ **oder** $B$, nicht beides.
- $P_A(B)$: „von den …“, „bei einem …“, „wenn …“ oder ein Zusatz wie „eine Person **mit Brille**“, „eine Person, **die eine Brille trägt**“ nennt die Gruppe $A$.
- $P(\ldots)$ ohne Index: „aller“, „insgesamt“, oder es wird keine Gruppe herausgegriffen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Bei der Prüfung der Fahrradrahmen ist $D$ das Ereignis, dass ein Rahmen einen Haarriss hat, und $G$ das Ereignis, dass das Gerät Alarm schlägt. Verbinde jede Schreibweise mit der passenden Beschreibung. Eine Beschreibung bleibt übrig.

<table class="ab-zuordnung">
<tr><td>$P(D\cap G)$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Ein Rahmen, der Alarm auslöst, hat einen Haarriss.</td></tr>
<tr><td>$P_D(G)$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Ein Rahmen hat einen Haarriss und löst keinen Alarm aus.</td></tr>
<tr><td>$P_G(D)$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Ein intakter Rahmen löst Alarm aus.</td></tr>
<tr><td>$P_D(\overline{G})$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Ein Rahmen hat einen Haarriss und löst Alarm aus.</td></tr>
<tr><td>$P_{\overline{D}}(G)$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Ein Rahmen mit Haarriss löst Alarm aus.</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;Ein Rahmen mit Haarriss löst keinen Alarm aus.</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $P(D\cap G)$: Ein Rahmen hat einen Haarriss und löst Alarm aus.
- $P_D(G)$: Ein Rahmen mit Haarriss löst Alarm aus.
- $P_G(D)$: Ein Rahmen, der Alarm auslöst, hat einen Haarriss.
- $P_D(\overline{G})$: Ein Rahmen mit Haarriss löst keinen Alarm aus.
- $P_{\overline{D}}(G)$: Ein intakter Rahmen löst Alarm aus.

Übrig bleibt „Ein Rahmen hat einen Haarriss und löst keinen Alarm aus“, das ist $P(D\cap\overline{G})$. Hier wird keine Gruppe herausgegriffen, der Anteil bezieht sich auf alle Rahmen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Bei der Prüfung der Fahrradrahmen ist $D$ das Ereignis, dass ein Rahmen einen Haarriss hat, und $G$ das Ereignis, dass das Gerät Alarm schlägt. Ergänze die Tabelle. Die erste Zeile ist vorgegeben.

<table style="width:100%">
<thead><tr><th style="width:72mm">Schreibweise</th><th>Wahrscheinlichkeit, dass …</th></tr></thead>
<tbody>
<tr><td style="height:12mm">$P(\overline{G})$</td><td>das Gerät keinen Alarm schlägt.</td></tr>
<tr><td style="height:12mm"></td><td>ein Rahmen einen Haarriss hat oder das Gerät Alarm schlägt.</td></tr>
<tr><td style="height:16mm">$P(\overline{D}\cap\overline{G})$</td><td></td></tr>
<tr><td style="height:12mm"></td><td>das Gerät bei einem intakten Rahmen keinen Alarm schlägt.</td></tr>
<tr><td style="height:16mm">$P_{\overline{G}}(D)$</td><td></td></tr>
<tr><td style="height:18mm"></td><td>entweder ein Rahmen einen Haarriss hat oder das Gerät Alarm schlägt, aber nicht beides.</td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
<table>
<thead><tr><th>Schreibweise</th><th>Wahrscheinlichkeit, dass …</th></tr></thead>
<tbody>
<tr><td>$P(\overline{G})$</td><td>das Gerät keinen Alarm schlägt.</td></tr>
<tr><td>$P(D\cup G)$</td><td>ein Rahmen einen Haarriss hat oder das Gerät Alarm schlägt.</td></tr>
<tr><td>$P(\overline{D}\cap\overline{G})$</td><td>ein Rahmen intakt ist und das Gerät keinen Alarm schlägt.</td></tr>
<tr><td>$P_{\overline{D}}(\overline{G})$</td><td>das Gerät bei einem intakten Rahmen keinen Alarm schlägt.</td></tr>
<tr><td>$P_{\overline{G}}(D)$</td><td>ein Rahmen, bei dem das Gerät keinen Alarm schlägt, einen Haarriss hat.</td></tr>
<tr><td>$P(D\cup G)-P(D\cap G)$ oder $P(D\cap\overline{G})+P(\overline{D}\cap G)$</td><td>entweder ein Rahmen einen Haarriss hat oder das Gerät Alarm schlägt, aber nicht beides.</td></tr>
</tbody>
</table>

In der letzten Zeile irrt sich das Gerät: Es übersieht einen Haarriss oder schlägt bei einem intakten Rahmen Alarm.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
Gesucht ist jeweils die Wahrscheinlichkeit, dass …

a) ein Paket nicht am Tag nach der Abgabe zugestellt wird.

b) ein Paket als Standardsendung verschickt und am Tag nach der Abgabe zugestellt wird.

c) entweder ein Paket als Expresssendung verschickt oder am Tag nach der Abgabe zugestellt wird, aber nicht beides.

d) ein Paket als Expresssendung verschickt oder nicht am Tag nach der Abgabe zugestellt wird.

e) eine Expresssendung nicht am Tag nach der Abgabe zugestellt wird. (Gruppe: Expresssendungen)

f) ein Paket, das nicht am Tag nach der Abgabe zugestellt wird, eine Expresssendung ist. (Gruppe: nicht am Folgetag zugestellte Pakete)
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Ein Fitnessstudio wertet seine Mitgliederdaten aus. Ein Mitglied wird zufällig ausgewählt. Wir betrachten die Ereignisse:

- $A$: Das Mitglied ist jünger als 30 Jahre.
- $B$: Das Mitglied besucht Kurse.

Gib zu jeder Angabe die passende Wahrscheinlichkeit mit ihrem Wert in Symbolen an, zum Beispiel in der Form $P(\overline{B})=0{,}52$.

<table style="width:100%">
<thead><tr><th>Angabe</th><th style="width:58mm">In Symbolen</th></tr></thead>
<tbody>
<tr><td style="height:12mm">a) 40 % aller Mitglieder sind jünger als 30 Jahre.</td><td></td></tr>
<tr><td style="height:12mm">b) 12 % aller Mitglieder sind jünger als 30 Jahre und besuchen Kurse.</td><td></td></tr>
<tr><td style="height:12mm">c) Von den Mitgliedern unter 30 Jahren besuchen 30 % Kurse.</td><td></td></tr>
<tr><td style="height:12mm">d) Jedes vierte Mitglied, das Kurse besucht, ist jünger als 30 Jahre.</td><td></td></tr>
<tr><td style="height:12mm">e) Insgesamt sind 76 % jünger als 30 Jahre oder besuchen Kurse.</td><td></td></tr>
<tr><td style="height:12mm">f) Unter den Mitgliedern ab 30 Jahren besuchen 40 % keine Kurse.</td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) $P(A)=0{,}4$

b) $P(A\cap B)=0{,}12$

c) $P_A(B)=0{,}3$: Die Gruppe sind die Mitglieder unter 30 Jahren.

d) $P_B(A)=0{,}25$: Die Gruppe sind die Mitglieder, die Kurse besuchen; „jedes vierte“ bedeutet $\frac{1}{4}$.

e) $P(A\cup B)=0{,}76$

f) $P_{\overline{A}}(\overline{B})=0{,}4$: Die Gruppe sind die Mitglieder ab 30 Jahren.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 6" data-zusatz="Eine andere App sagt für jeden Tag Regen voraus. Gib für diese App $P_B(A)$ an und beurteile, ob ein hoher Wert von $P_B(A)$ allein schon für eine gute App spricht."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Bei einer Klassenfahrt in die Berge wird eine Person zufällig ausgewählt. Wir betrachten die Ereignisse $A$: Die Person fährt Ski, und $B$: Die Person fährt Snowboard.

a) Beschreibe $P(\overline{A}\cup\overline{B})$ im Sachzusammenhang und begründe damit, dass $P(\overline{A}\cup\overline{B})=1-P(A\cap B)$ gilt.

<div class="ab-raum" style="--zeilen:4"></div>

b) In der Gruppe gibt es Personen, die Ski fahren, und Personen, die Snowboard fahren. Es gilt $P_A(B)=0$. Erkläre, was das für die Gruppe bedeutet, und gib $P_B(A)$ an.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $P(\overline{A}\cup\overline{B})$ ist die Wahrscheinlichkeit, dass die Person nicht Ski fährt oder nicht Snowboard fährt. Mindestens eine der beiden Sportarten übt sie also nicht aus. Das trifft auf alle zu, außer auf die Personen, die beides fahren. Es ist das Gegenereignis zu $A\cap B$, deshalb gilt $P(\overline{A}\cup\overline{B})=1-P(A\cap B)$.

b) Von den Personen, die Ski fahren, fährt niemand Snowboard. Also fährt niemand in der Gruppe beides. Dann fährt auch von den Personen, die Snowboard fahren, niemand Ski: $P_B(A)=0$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,5,6,8" data-titel="Abschlusscheck"></div>
</section>
