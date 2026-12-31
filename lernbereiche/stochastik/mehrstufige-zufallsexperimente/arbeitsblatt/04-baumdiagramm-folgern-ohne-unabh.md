---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Baumdiagramme interpretieren"
check_id: stochastik__mehrstufige-zufallsexperimente__04
gebiet: stochastik
lernbereich: mehrstufige-zufallsexperimente
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/arbeitsblatt/04-baumdiagramm-folgern-ohne-unabh.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Für den Autoführerschein muss man zuerst die Theorieprüfung und danach die praktische Prüfung bestehen. Eine Fahrschule wertet die Ergebnisse ihrer Fahrschülerinnen und Fahrschüler aus: 60 % bestehen die Theorieprüfung im ersten Versuch. Von ihnen bestehen 75 % auch die praktische Prüfung im ersten Versuch, von denen, die bei der ersten Theorieprüfung durchfallen, 55 %. Wählen wir eine Person zufällig aus, sind die Anteile zugleich Wahrscheinlichkeiten. Wir betrachten die Ereignisse

- $A$: Die Person besteht die Theorieprüfung im ersten Versuch.
- $B$: Die Person besteht die praktische Prüfung im ersten Versuch.

Das vollständige Baumdiagramm zeigt an den Ästen die Wahrscheinlichkeiten und am Ende jedes Pfades die Pfadendwahrscheinlichkeit.

{% include baumdiagramm.html
    pa="0.6"
    pba="0.75"
    pbna="0.55"
    titel="Führerscheinprüfungen"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an. Bei der letzten Aussage genügt eine Vermutung.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die $0{,}75$ am Ast von $A$ nach $B$ bezieht sich auf alle Personen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>22 % aller Personen fallen bei der ersten Theorieprüfung durch und bestehen die praktische Prüfung im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die vier Pfadendwahrscheinlichkeiten ergeben zusammen 1.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer beide Prüfungen im ersten Versuch besteht, besteht auch mindestens eine der beiden Prüfungen im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>75 % aller Personen bestehen die praktische Prüfung im ersten Versuch.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Die $0{,}75$ bezieht sich nur auf die Personen, die die Theorieprüfung im ersten Versuch bestanden haben.
2. Richtig: Das ist die Pfadendwahrscheinlichkeit des Pfades $\overline{A}B$, $0{,}4\cdot 0{,}55=0{,}22$.
3. Richtig: Jede Person endet auf genau einem Pfad, $0{,}45+0{,}15+0{,}22+0{,}18=1$.
4. Richtig: „Mindestens eine“ schließt den Fall ein, dass beide bestanden werden.
5. Falsch: Die praktische Prüfung im ersten Versuch bestehen die Personen auf den Pfaden $AB$ und $\overline{A}B$, zusammen $0{,}45+0{,}22=0{,}67$, also 67 %.
</div>
</section>

<div class="ab-info" markdown="1">
Jeder vollständige Pfad ist ein Ergebnis des zweistufigen Zufallsexperiments, und jedes Ereignis besteht aus einem Teil dieser Pfade: „Die Person besteht die praktische Prüfung im ersten Versuch“ etwa umfasst die Pfade $AB$ und $\overline{A}B$. Nach der Pfadadditionsregel ist seine Wahrscheinlichkeit die Summe der Pfadendwahrscheinlichkeiten dieser Pfade. Ein Wert an einem Ast der zweiten Stufe gilt dagegen nur für die Gruppe, aus der der Ast herausführt, die $0{,}75$ also nur für die Personen, die die Theorieprüfung im ersten Versuch bestanden haben. Und: Das mathematische „oder“ schließt den Fall ein, dass beide Ereignisse eintreten.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Übersetzen:** „und“ wird $\cap$, „oder“ und „mindestens eins“ werden $\cup$, „nicht“ wird der Überstrich.
2. **Pfade bestimmen:**
   - $P(A)$: erster Ast (oder die beiden Pfadenden unter $A$).
   - Ereignis der ersten Stufe „und“ Ereignis der zweiten Stufe, z. B. $P(\overline{A}\cap B)$: genau ein Pfad.
   - Ereignis der ersten Stufe „oder“ Ereignis der zweiten Stufe, z. B. $P(A\cup\overline{B})$: genau drei Pfade, also auch 1 minus den fehlenden Pfad.
   - Genau eines von $A$ und $B$: $P(A\cap\overline{B})+P(\overline{A}\cap B)=P(A\cup B)-P(A\cap B)$.
   - $P(A\cup\overline{A})=1$ (sicheres Ereignis), $P(A\cap\overline{A})=0$ (unmögliches Ereignis).
3. **Addieren:** Pfadendwahrscheinlichkeiten der gefundenen Pfade addieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Bei der Fahrschule bestehen 60 % die Theorieprüfung im ersten Versuch ($A$), von ihnen 75 % auch die praktische Prüfung im ersten Versuch ($B$), von den übrigen 55 %. Die Pfadendwahrscheinlichkeiten sind $P(A\cap B)=0{,}45$, $P(A\cap\overline{B})=0{,}15$, $P(\overline{A}\cap B)=0{,}22$ und $P(\overline{A}\cap\overline{B})=0{,}18$.

a) Vervollständige die Tabelle. Die erste Zeile ist ausgefüllt.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:36%">Die Person …</th><th style="width:18%">Symbol</th><th style="width:24%">Pfade</th><th style="width:22%">Wahrscheinlichkeit</th></tr></thead>
<tbody>
<tr><td>besteht beide Prüfungen im ersten Versuch.</td><td>$P(A\cap B)$</td><td>$AB$</td><td>$0{,}45$</td></tr>
<tr><td>besteht die praktische Prüfung im ersten Versuch, die Theorieprüfung aber nicht.</td><td></td><td></td><td></td></tr>
<tr><td>besteht mindestens eine der beiden Prüfungen im ersten Versuch.</td><td></td><td></td><td></td></tr>
<tr><td>fällt bei der ersten Theorieprüfung durch oder besteht die praktische Prüfung im ersten Versuch.</td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Jonas sagt: „45 % aller Personen bestehen die praktische Prüfung im ersten Versuch nicht, denn $0{,}45$ steht am Ast von $\overline{A}$ nach $\overline{B}$.“ Erkläre, was die $0{,}45$ an diesem Ast bedeutet, und bestimme den Anteil aller Personen, die die praktische Prüfung im ersten Versuch nicht bestehen.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Die Person … | Symbol | Pfade | Wahrscheinlichkeit |
|---|---|---|---|
| besteht beide Prüfungen im ersten Versuch. | $P(A\cap B)$ | $AB$ | $0{,}45$ |
| besteht die praktische Prüfung im ersten Versuch, die Theorieprüfung aber nicht. | $P(\overline{A}\cap B)$ | $\overline{A}B$ | $0{,}22$ |
| besteht mindestens eine der beiden Prüfungen im ersten Versuch. | $P(A\cup B)$ | $AB$, $A\overline{B}$, $\overline{A}B$ | $0{,}82$ |
| fällt bei der ersten Theorieprüfung durch oder besteht die praktische Prüfung im ersten Versuch. | $P(\overline{A}\cup B)$ | $AB$, $\overline{A}B$, $\overline{A}\,\overline{B}$ | $0{,}85$ |

Rechnungen: $0{,}45+0{,}15+0{,}22=0{,}82$ oder $1-0{,}18=0{,}82$; $0{,}45+0{,}22+0{,}18=0{,}85$ oder $1-0{,}15=0{,}85$.

b) Die $0{,}45$ bezieht sich nur auf die Personen, die bei der ersten Theorieprüfung durchfallen: 45 % von ihnen bestehen auch die praktische Prüfung im ersten Versuch nicht. Für alle Personen gehören die Pfade $A\overline{B}$ und $\overline{A}\,\overline{B}$ dazu: $P(\overline{B})=0{,}15+0{,}18=0{,}33$, also 33 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="10" data-raum="2,2,2,2" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
Pfadenden: $P(A\cap B)=0{,}159$, $P(A\cap\overline{B})=0{,}371$, $P(\overline{A}\cap B)=0{,}2162$, $P(\overline{A}\cap\overline{B})=0{,}2538$.

a) Pfad $AB$: $P(A\cap B)=0{,}159$

b) Pfade $AB$ und $\overline{A}B$: $P(B)=0{,}159+0{,}2162=0{,}3752$

c) Genau eines von $A$ und $B$, Pfade $A\overline{B}$ und $\overline{A}B$: $0{,}371+0{,}2162=0{,}5872$

d) Alle Pfade außer $\overline{A}B$: $P(A\cup\overline{B})=1-0{,}2162=0{,}7838$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="2,2,2,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
Pfadenden: $P(A\cap B)=0{,}0667$, $P(A\cap\overline{B})=0{,}1633$, $P(\overline{A}\cap B)=0{,}0924$, $P(\overline{A}\cap\overline{B})=0{,}6776$.

a) Pfade $AB$ und $\overline{A}\,\overline{B}$: $0{,}0667+0{,}6776=0{,}7443$

b) $P(A\cap\overline{B})=0{,}1633$

c) $P(\overline{A}\cup\overline{B})$, alle Pfade außer $AB$: $1-0{,}0667=0{,}9333$

d) $P(B)$, Pfade $AB$ und $\overline{A}B$: $0{,}0667+0{,}0924=0{,}1591$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis in Teil c) der Lösung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein zweistufiges Zufallsexperiment hat auf der ersten Stufe die Ereignisse $A$ und $\overline{A}$, auf der zweiten Stufe $B$ und $\overline{B}$. Das Baumdiagramm ist nicht bekannt, aber es gilt $P(A)=0{,}35$, $P(A\cap B)=0{,}14$ und $P(A\cup B)=0{,}76$. Bestimme

a) $P(\overline{A}\cap\overline{B})$,

<div class="ab-raum" style="--zeilen:2"></div>

b) $P(B)$,

<div class="ab-raum" style="--zeilen:3"></div>

c) die Wahrscheinlichkeit, dass $A$, aber nicht $B$ eintritt.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Zu $A\cup B$ gehören alle Pfade außer $\overline{A}\,\overline{B}$: $P(\overline{A}\cap\overline{B})=1-0{,}76=0{,}24$.

b) $A\cup B$ besteht aus den Pfaden $AB$, $A\overline{B}$ und $\overline{A}B$, die ersten beiden ergeben zusammen $P(A)$:

$$
P(\overline{A}\cap B)=P(A\cup B)-P(A)=0{,}76-0{,}35=0{,}41
$$

Damit ist $P(B)=P(A\cap B)+P(\overline{A}\cap B)=0{,}14+0{,}41=0{,}55$.

c) Die Pfadenden unter $A$ ergeben zusammen $P(A)$: $P(A\cap\overline{B})=P(A)-P(A\cap B)=0{,}35-0{,}14=0{,}21$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,7,9" data-titel="Abschlusscheck"></div>
</section>
