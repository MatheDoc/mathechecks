---
layout: arbeitsblatt
title: "Komplexe Baumdiagramme aufstellen und auswerten"
check_id: stochastik__mehrstufige-zufallsexperimente__05
gebiet: stochastik
lernbereich: mehrstufige-zufallsexperimente
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/arbeitsblatt/05-baumdiagramm-komplex.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule wurden 1 200 Schülerinnen und Schüler gefragt, ob und wie sie Lern-Apps nutzen. Sie nutzen eine kostenlose Version (G), eine Bezahlversion (B) oder keine Lern-App (K). Wer eine App nutzt, wurde zusätzlich gefragt, ob er sie vor allem zur Unterhaltung (U) oder zur Prüfungsvorbereitung (V) nutzt. Die Auswertung liefert:

- 240 der 1 200 Befragten nutzen keine Lern-App.
- 70 % der Nutzer der kostenlosen Version nutzen sie vor allem zur Prüfungsvorbereitung.
- 12 % aller Befragten nutzen die Bezahlversion vor allem zur Unterhaltung.
- Insgesamt nutzen 27 % aller Befragten eine Lern-App vor allem zur Unterhaltung.

Wählen wir eine befragte Person zufällig aus, sind die Anteile zugleich Wahrscheinlichkeiten. Ein Baumdiagramm ist nicht vorgegeben: Wir stellen es aus dem Text selbst auf.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die 70 % beziehen sich auf alle 1 200 Befragten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die 12 % beziehen sich auf alle 1 200 Befragten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>80 % der Befragten nutzen eine Lern-App.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer keine Lern-App nutzt, wurde auch nach dem Zweck gefragt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zu den 27 % gehören Nutzer der kostenlosen Version und Nutzer der Bezahlversion.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Berechne, wie viele der Befragten die Bezahlversion vor allem zur Unterhaltung nutzen.

<div class="ab-raum" style="--zeilen:1"></div>

c) Was vermutest du: Wie viele Pfade hat das Baumdiagramm zu dieser Umfrage? Kreuze an.

<div class="ab-optionen ab-optionen--sc" markdown="0"><span class="ab-kreuz">3</span><span class="ab-kreuz">5</span><span class="ab-kreuz">6</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Falsch: Die 70 % beziehen sich nur auf die Nutzer der kostenlosen Version.
2. Richtig: „12 % aller Befragten“.
3. Richtig: $1\,200-240=960$ Befragte nutzen eine Lern-App, $\frac{960}{1\,200}=0{,}8$.
4. Falsch: Nur wer eine App nutzt, wurde zusätzlich nach dem Zweck gefragt.
5. Richtig: „Insgesamt“ fasst beide Gruppen zusammen.

b) $0{,}12\cdot 1\,200=144$ Befragte.

c) 5 Pfade: je zwei nach G und nach B, dazu der Pfad K, der schon nach der ersten Stufe endet (siehe die Erklärung nach dieser Aufgabe).
</div>
</section>

<div class="ab-info" markdown="1">
An einem **Ast** steht der Anteil innerhalb der Gruppe, aus der er herausführt, am **Pfadende** das Produkt der Äste entlang des Pfads. Beschreibt ein Text einen Sachverhalt, klären wir zuerst, wonach unterschieden wird: Bei den Lern-Apps steht auf der ersten Stufe die Art der Nutzung (G, B, K), auf der zweiten der Zweck (U, V). Wer keine Lern-App nutzt, wurde nicht nach dem Zweck gefragt, deshalb endet der Pfad K schon nach der ersten Stufe.

{% include baumdiagramm-allgemein.html baum="G(U V) B(U V) K" %}

Nach verschiedenen Ästen kann es auch mit unterschiedlichen Ausgängen weitergehen. Bei Abläufen gibt die Zeit die Reihenfolge der Stufen vor, und ein Pfad endet, sobald der Vorgang abgeschlossen ist: Bei einer Fahrprüfung mit höchstens drei Versuchen geht es nur nach dem Nichtbestehen (N) weiter. Bei Umfragen steht vorn das Merkmal, innerhalb dessen Gruppen die Anteile angegeben sind (hier: „70 % der Nutzer der kostenlosen Version …“).

{% include baumdiagramm-allgemein.html baum="B N(B N(B N))" %}
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Baumdiagramm aufstellen:** Stufen und Ausgänge aus dem Text bestimmen. Ein Pfad endet, wo nichts mehr passiert oder erfasst wird.
2. **Angaben eintragen:**
   - Anteil einer Gruppe: am Ast, der aus dieser Gruppe herausführt.
   - Anteil aller mit zwei Merkmalen: am Pfadende.
   - Gesamtanteil über mehrere Gruppen: Summe von Pfadenden, an keiner einzelnen Stelle.
   - Absolute Häufigkeit: durch die Gesamtzahl teilen.
3. **Baumdiagramm vervollständigen:** An jedem Knoten summieren sich die Äste zu 1. Pfadende = Produkt der Äste, rückwärts: fehlender Ast = Pfadende : Produkt der übrigen Äste des Pfads. Fehlendes Pfadende = Summe − übrige Pfadenden. Kontrolle: Alle Pfadenden ergeben 1.
4. **Baumdiagramm auswerten:** Anteil innerhalb einer Gruppe am Ast, Anteil aller mit zwei Merkmalen am Pfadende, Gesamtanteil als Summe von Pfadenden.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Zeichne zu jedem Sachverhalt das Baumdiagramm ohne Wahrscheinlichkeiten und gib an, wie viele Pfade es hat.

a) In einem Café bestellen die Gäste Kaffee (K), Tee (T) oder nichts zu trinken (N). Kaffee gibt es mit Milch (M) oder schwarz (S), Tee mit Zucker (Z), mit Honig (H) oder ungesüßt (U).

<div class="ab-raum" style="--zeilen:5"></div>

b) Ein Unternehmen wählt Auszubildende in zwei Schritten aus. Wer den Online-Test besteht (T), wird zum Vorstellungsgespräch eingeladen, wer ihn nicht besteht (N), erhält eine Absage. Nach dem Gespräch gibt es eine Zusage (Z) oder eine Absage (A).

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) 6 Pfade: zwei nach K, drei nach T, der Pfad N endet nach der ersten Stufe.

{% include baumdiagramm-allgemein.html baum="K(M S) T(Z H U) N" %}

b) 3 Pfade: Nach N ist das Verfahren beendet.

{% include baumdiagramm-allgemein.html baum="T(Z A) N" %}
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

An einer Schule wurden 1 200 Schülerinnen und Schüler gefragt, ob und wie sie Lern-Apps nutzen. Sie nutzen eine kostenlose Version (G), eine Bezahlversion (B) oder keine Lern-App (K). Wer eine App nutzt, wurde zusätzlich gefragt, ob er sie vor allem zur Unterhaltung (U) oder zur Prüfungsvorbereitung (V) nutzt. Das Baumdiagramm zeigt die Struktur, die Kreise ①–⑫ stehen für die gesuchten Werte.

{% include baumdiagramm-allgemein.html baum="G[①](U[②|③] V[④|⑤]) B[⑥](U[⑦|⑧] V[⑨|⑩]) K[⑪|⑫]" %}

a) Gib zu jeder Angabe an, an welcher Stelle sie im Baumdiagramm steht, und trage den Wert ein. Die erste Zeile ist ausgefüllt.

| Angabe | Stelle im Baum | Wert |
|---|---|---|
| 240 der 1 200 Befragten nutzen keine Lern-App. | ⑪ und ⑫ | $0{,}2$ |
| 70 % der Nutzer von G nutzen die App vor allem zur Prüfungsvorbereitung. | | |
| 12 % aller Befragten nutzen B vor allem zur Unterhaltung. | | |
| Insgesamt nutzen 27 % aller Befragten eine App vor allem zur Unterhaltung. | | |
{: .ab-ausfuelltabelle}

b) Vervollständige die Rechnung:

$$
\begin{align*}
② &= 1-\luecke[15mm]=\luecke[15mm]\\
③ &= 0{,}27-\luecke[15mm]=\luecke[15mm]\\
① \cdot ② &= ③ \Rightarrow ① = \luecke[15mm] : \luecke[15mm]=\luecke[15mm]\\
⑥ &= 1-\luecke[15mm]-\luecke[15mm]=\luecke[15mm]\\
⑥ \cdot ⑦ &= ⑧ \Rightarrow ⑦ = \luecke[15mm] : \luecke[15mm]=\luecke[15mm]\\
⑨ &= \luecke[15mm]\\
⑤ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]\\
⑩ &= \luecke[15mm]\cdot\luecke[15mm]=\luecke[15mm]
\end{align*}
$$

Kontrolle: $③+⑤+⑧+⑩+⑫=\luecke[15mm]$

c) Bestimme den Anteil aller Befragten, die eine Lern-App vor allem zur Prüfungsvorbereitung nutzen.

<div class="ab-raum" style="--zeilen:2"></div>

d) Nutzen die Nutzer der kostenlosen Version oder die der Bezahlversion ihre App häufiger vor allem zur Prüfungsvorbereitung? Begründe mit dem Baumdiagramm.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

| Angabe | Stelle im Baum | Wert |
|---|---|---|
| 70 % der Nutzer der kostenlosen Version … | ④ (Ast von G nach V) | $0{,}7$ |
| 12 % aller Befragten … | ⑧ (Pfadende von B → U) | $0{,}12$ |
| Insgesamt 27 % … | keine einzelne Stelle: $③+⑧$ | $0{,}27$ |

b)

$$
\begin{align*}
② &= 1-0{,}7=0{,}3\\
③ &= 0{,}27-0{,}12=0{,}15\\
① &= 0{,}15 : 0{,}3=0{,}5\\
⑥ &= 1-0{,}5-0{,}2=0{,}3\\
⑦ &= 0{,}12 : 0{,}3=0{,}4\\
⑨ &= 0{,}6\\
⑤ &= 0{,}5\cdot 0{,}7=0{,}35\\
⑩ &= 0{,}3\cdot 0{,}6=0{,}18
\end{align*}
$$

Kontrolle: $0{,}15+0{,}35+0{,}12+0{,}18+0{,}2=1$

{% include baumdiagramm-allgemein.html baum="G[0,5](U[0,3|0,15] V[0,7|0,35]) B[0,3](U[0,4|0,12] V[0,6|0,18]) K[0,2|0,2]" %}

c) Summe der Pfadenden von G → V und B → V: $0{,}35+0{,}18=0{,}53$, also 53 % aller Befragten.

d) Die Nutzer der kostenlosen Version: Am Ast von G nach V steht $0{,}7$, am Ast von B nach V nur $0{,}6$. Zu vergleichen sind die Äste (Anteile innerhalb der Gruppen), nicht die Pfadenden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="6,0,3,2,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Erste Stufe Verkehrsmittel (F, B), zweite Stufe Ergebnis; nur nach F gibt es den Ausgang A. Gegeben: Pfadende F → V: $\frac{15}{500}=0{,}03$, Pfadende F → A: $0{,}045$, Ast von B nach V: $0{,}6$. Die 225 verspäteten Reisen, also $\frac{225}{500}=0{,}45$, stehen an keiner einzelnen Stelle: Sie sind die Summe der Pfadenden F → V und B → V.

{% include baumdiagramm-allgemein.html baum="F(R V[|0,03] A[|0,045]) B(R V[0,6])" %}

b) Am Ende des Pfades F → A.

c) Pfadende B → V: $0{,}45-0{,}03=0{,}42$. Ast zu B: $0{,}42:0{,}6=0{,}7$, also Ast zu F: $1-0{,}7=0{,}3$.
Pfadende F → R: $0{,}3-0{,}03-0{,}045=0{,}225$. Ast von F nach R: $0{,}225:0{,}3=0{,}75$, also 75 % der Flugreisen.

d) Pfadende B → V: $0{,}45-0{,}03=0{,}42$, also 42 % aller Reisen.

e) Pfadende B → R: $0{,}7\cdot 0{,}4=0{,}28$. Pünktlich: $0{,}225+0{,}28=0{,}505$, also 50,5 % aller Reisen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="0" data-raum="6,0,3,3,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) Jede Prüfung ist eine Stufe (F oder M). Nur nach M geht es weiter, nach der zweiten Nachbesserung endet jeder Pfad. Gegeben: Ast zu M: $0{,}4$, Pfadende M → F: $\frac{1\,600}{5\,000}=0{,}32$, Ast von M → M nach F: $0{,}3$.

{% include baumdiagramm-allgemein.html baum="F M[0,4](F[|0,32] M(F[0,3] M))" %}

b) Am Ende des Pfades M → F.

c) Ast von M nach F: $0{,}32:0{,}4=0{,}8$, also 80 % der bei der ersten Prüfung mangelhaften Teile.

d) Ast von M nach M: $1-0{,}8=0{,}2$, Ast von M → M nach M: $1-0{,}3=0{,}7$.
Pfadende M → M → M: $0{,}4\cdot 0{,}2\cdot 0{,}7=0{,}056$, also 5,6 % aller Bauteile.

e) Pfade F und M → F: $0{,}6+0{,}32=0{,}92$, also 92 % aller Bauteile.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Pfadende von K → B im fehlerhaften Baum nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Tischtennisspiel zwischen Anna und Bea endet, sobald eine der beiden zwei Sätze gewonnen hat. Anna gewinnt jeden Satz mit einer Wahrscheinlichkeit von 60 %, unabhängig vom Ausgang der vorherigen Sätze. Wir bezeichnen einen Satzgewinn von Anna mit A und einen von Bea mit B.

a) Zeichne das Baumdiagramm mit allen Wahrscheinlichkeiten.

b) Bestimme die Wahrscheinlichkeit, dass das Spiel drei Sätze dauert.

c) Bestimme die Wahrscheinlichkeit, dass Anna das Spiel gewinnt, und vergleiche sie mit der Wahrscheinlichkeit, dass sie einen einzelnen Satz gewinnt.

<div class="ab-raum" style="--zeilen:10"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Nach zwei gleichen Sätzen (A → A oder B → B) ist das Spiel beendet, nur nach 1 : 1 folgt ein dritter Satz.

{% include baumdiagramm-allgemein.html baum="A[0,6](A[0,6|0,36] B[0,4](A[0,6|0,144] B[0,4|0,096])) B[0,4](A[0,6](A[0,6|0,144] B[0,4|0,096]) B[0,4|0,16])" %}

b) Ein dritter Satz wird gespielt, wenn die ersten beiden Sätze verschieden ausgehen. Das sind die vier Pfade mit drei Sätzen:

$$
0{,}144+0{,}096+0{,}144+0{,}096=0{,}48
$$

c) Anna gewinnt auf den Pfaden A → A, A → B → A und B → A → A:

$$
0{,}36+0{,}144+0{,}144=0{,}648
$$

Mit $0{,}648>0{,}6$ gewinnt Anna das Spiel mit größerer Wahrscheinlichkeit als einen einzelnen Satz: Wer jeden Satz eher gewinnt, profitiert davon, dass mehrere Sätze gespielt werden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Abschlusscheck"></div>
</section>
