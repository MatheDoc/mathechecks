---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Zinseszins mit Zinssatzwechsel"
check_id: finanzmathematik__zinseszinsrechnung__03
gebiet: finanzmathematik
lernbereich: zinseszinsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/arbeitsblatt/03-zinssatzwechsel.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Lena bekommt von ihrem Opa 3 000 € geschenkt und möchte das Geld für zehn Jahre fest anlegen. Ihre Bank bietet ihr einen Sparbrief mit steigendem Zinssatz an: In den ersten 4 Jahren gibt es 1,5 % Zinsen pro Jahr, danach 6 Jahre lang 3 %. Die Zinsen bleiben jeweils auf dem Konto und werden mitverzinst. Gerechnet wird mit der Zinseszinsformel $K_n=K_0\cdot q^n$: Das **Anfangskapital** $K_0$ wächst in $n$ Jahren mit dem **Zinsfaktor** $q=1+\frac{p}{100}$ zum **Kapital** $K_n$, dabei ist $p$ der **Zinssatz** in Prozent pro Jahr.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage zu Lenas Sparbrief</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Im 5. Jahr bekommt Lena 3 % Zinsen auf 3 000 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach 4 Jahren hat Lena weniger Geld, als sie mit 3 % ab dem ersten Jahr hätte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im 5. Jahr bekommt Lena mehr Zinsen als im 4. Jahr.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Kämen die 6 Jahre mit 3 % zuerst und danach die 4 Jahre mit 1,5 %, hätte Lena am Ende mehr Geld.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Mit welchem Zinsfaktor wird in den ersten 4 Jahren gerechnet, mit welchem danach?

$$
q_1=\luecke[25mm]\qquad\qquad q_2=\luecke[25mm]
$$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Falsch: Nach 4 Jahren ist das Guthaben schon größer als 3 000 €. Verzinst wird im 5. Jahr das ganze Guthaben, also auch die Zinsen der ersten 4 Jahre.
2. Richtig: Mit 1,5 % wächst das Geld langsamer als mit 3 %.
3. Richtig: Im 5. Jahr ist der Zinssatz höher (3 % statt 1,5 %), und das verzinste Guthaben ist größer als im 4. Jahr.
4. Falsch: Das Endkapital ist $3\,000\cdot 1{,}015^4\cdot 1{,}03^6$. Vertauscht man die Phasen, werden nur die Faktoren vertauscht, das Ergebnis bleibt gleich.

b) $q_1=1+\frac{1{,}5}{100}=1{,}015$ und $q_2=1+\frac{3}{100}=1{,}03$.
</div>
</section>

<div class="ab-info" markdown="1">
Ändert sich der Zinssatz während der Laufzeit, zerfällt sie in zwei **Zinsphasen**: Phase 1 dauert $n_1$ Jahre mit dem Zinssatz $p_1$ (Zinsfaktor $q_1$), Phase 2 dauert $n_2$ Jahre mit $p_2$ (Zinsfaktor $q_2$); die ganze Laufzeit ist $n=n_1+n_2$. Die Zinseszinsformel wird zweimal angewendet, einmal je Phase. Das Kapital $K_{n_1}$ am Ende der ersten Phase heißt **Zwischenwert**: Es ist zugleich das Anfangskapital der zweiten Phase und verbindet beide Phasen. Zusammengefasst gilt $K_n=K_0\cdot q_1^{n_1}\cdot q_2^{n_2}$.

<div class="ab-zeitstrahl" markdown="0" style="margin: 3mm auto 2mm; width: 92%;">
<svg viewBox="0 0 178 46" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeitstrahl mit zwei Zinsphasen: Anfangskapital, Zwischenwert nach n1 Jahren, Endkapital nach n Jahren; Phase 1 Multiplikation mit q1 hoch n1, Phase 2 Multiplikation mit q2 hoch n2" style="display:block; font-family: inherit;">
<defs>
<marker id="zz03-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1a1a2e"/></marker>
<marker id="zz03-pfeil-q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2f6fdd"/></marker>
</defs>
<g font-size="3.4" text-anchor="middle" fill="#555">
<text x="22" y="5">Beginn</text>
<text x="82" y="5">nach <tspan font-style="italic">n</tspan><tspan font-size="2.4" dy="0.9" font-style="italic">1</tspan><tspan dy="-0.9"> Jahren</tspan></text>
<text x="160" y="5">nach <tspan font-style="italic">n</tspan> Jahren</text>
</g>
<g font-size="4.6" font-weight="600" text-anchor="middle" fill="#1a1a2e" font-style="italic">
<text x="22" y="13">K<tspan font-size="3.2" dy="1.2" font-style="normal">0</tspan></text>
<text x="82" y="13">K<tspan font-size="3.2" dy="1.2">n</tspan><tspan font-size="2.4" dy="0.8" font-style="normal">1</tspan></text>
<text x="160" y="13">K<tspan font-size="3.2" dy="1.2">n</tspan></text>
</g>
<line x1="8" y1="18" x2="174" y2="18" stroke="#1a1a2e" stroke-width="0.3" marker-end="url(#zz03-pfeil)"/>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="22" y1="16" x2="22" y2="20"/><line x1="82" y1="15.5" x2="82" y2="20.5"/><line x1="160" y1="16" x2="160" y2="20"/>
</g>
<path d="M 22 21 Q 52 31 80.5 21" fill="none" stroke="#2f6fdd" stroke-width="0.35" marker-end="url(#zz03-pfeil-q)"/>
<path d="M 82 21 Q 121 31 158.5 21" fill="none" stroke="#2f6fdd" stroke-width="0.35" marker-end="url(#zz03-pfeil-q)"/>
<g font-size="3.8" font-weight="600" text-anchor="middle" fill="#2f6fdd">
<text x="52" y="25">· q<tspan font-size="2.6" dy="0.9">1</tspan><tspan font-size="2.8" dy="-2.6">n</tspan><tspan font-size="2" dy="0.6">1</tspan></text>
<text x="121" y="25">· q<tspan font-size="2.6" dy="0.9">2</tspan><tspan font-size="2.8" dy="-2.6">n</tspan><tspan font-size="2" dy="0.6">2</tspan></text>
</g>
<g font-size="3.3" text-anchor="middle" fill="#1a1a2e">
<text x="52" y="36">Phase 1</text>
<text x="52" y="41.5"><tspan font-style="italic">n</tspan><tspan font-size="2.3" dy="0.8">1</tspan><tspan dy="-0.8"> Jahre, Zinssatz </tspan><tspan font-style="italic">p</tspan><tspan font-size="2.3" dy="0.8">1</tspan></text>
<text x="121" y="36">Phase 2</text>
<text x="121" y="41.5"><tspan font-style="italic">n</tspan><tspan font-size="2.3" dy="0.8">2</tspan><tspan dy="-0.8"> Jahre, Zinssatz </tspan><tspan font-style="italic">p</tspan><tspan font-size="2.3" dy="0.8">2</tspan></text>
</g>
</svg>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ordnen:** Dauer und Zinssatz beider Phasen sowie das Kapital am Anfang und am Ende jeder Phase in eine Tabelle oder an den Zeitstrahl schreiben; die gesuchte Größe markieren.
2. **Zwischenwert** $K_{n_1}$ aus der Phase berechnen, in der alles bekannt ist:
   - Unbekannte in Phase 2: **vorwärts**, $K_{n_1}=K_0\cdot q_1^{n_1}$.
   - Unbekannte in Phase 1: **rückwärts**, $K_{n_1}=\frac{K_n}{q_2^{n_2}}$.
3. **Andere Phase** mit $K_{n_1}$ als Anfangs- bzw. Endkapital: Zinseszinsformel nach der Unbekannten auflösen, bei gesuchtem Zinssatz mit der Wurzel, bei gesuchter Dauer mit dem Logarithmus.
4. **Antwortsatz** mit Einheit; Geldbeträge auf Cent, Zinssätze und Laufzeiten auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Rechnen musst du hier nicht. Wird der Zwischenwert $K_{n_1}$ vorwärts oder rückwärts berechnet? Kreuze an. Notiere, wie du danach die gesuchte Größe bestimmst: multiplizieren, teilen, Wurzel oder Logarithmus.

<table>
<thead><tr><th>Aufgabe</th><th style="width:17mm; text-align:center">vorwärts</th><th style="width:17mm; text-align:center">rückwärts</th><th style="width:30mm">danach</th></tr></thead>
<tbody>
<tr><td>a) Frau Sommer legt 6 000 € an, 4 Jahre zu 2,5 %, danach 6 Jahre zu 4 %. Wie viel hat sie am Ende?</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td>b) Ein Sportverein möchte in 9 Jahren 15 000 € haben. Die Bank zahlt 7 Jahre lang 1,5 %, danach 2 Jahre lang 4,5 %. Wie viel muss der Verein heute anlegen?</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td>c) Herr Vogel legte 8 000 € zuerst zu 1,8 % an, danach 4 Jahre lang zu 3,2 %. Am Ende hatte er 10 470 €. Wie lange dauerte die erste Phase?</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
<tr><td>d) Ein Café legt 12 000 € für 6 Jahre zu 2,4 % an, danach 4 Jahre zu einem neuen Zinssatz. Am Ende hat es 16 000 €. Wie hoch war der neue Zinssatz?</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Aufgabe | gesucht | Zwischenwert | danach |
|---|---|---|---|
| a) | $K_n$ | vorwärts | multiplizieren: $K_n=K_{n_1}\cdot q_2^{n_2}$ |
| b) | $K_0$ | rückwärts | teilen: $K_0=\frac{K_{n_1}}{q_1^{n_1}}$ |
| c) | $n_1$ | rückwärts | Logarithmus |
| d) | $p_2$ | vorwärts | Wurzel |

In a) und d) ist Phase 1 vollständig bekannt, in b) und c) Phase 2. In b) ist auch $K_0$ unbekannt: Beide Schritte laufen rückwärts.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Lena legt 3 000 € in einem Sparbrief an: 4 Jahre lang zu 1,5 %, danach 6 Jahre lang zu 3 %. Die Zinsen werden mitverzinst.

a) Wie viel Geld hat Lena nach den zehn Jahren? Vervollständige.

$$
\begin{align*}
K_4&=3\,000\cdot\luecke[35mm]\approx\luecke[40mm]\\
K_{10}&=\luecke[40mm]\cdot 1{,}03^6\approx\luecke[40mm]
\end{align*}
$$

Lena hat nach zehn Jahren etwa <span class="ab-luecke"></span> €.

b) Lenas Bruder Tom möchte mit demselben Sparbrief nach zehn Jahren 4 000 € haben. Wie viel muss er heute anlegen? Vervollständige.

| | Phase 1 | Phase 2 |
|---|---|---|
| Dauer | $n_1=4$ | $n_2=\luecke[15mm]$ |
| Zinssatz | $p_1=1{,}5\,\%$ | $p_2=\luecke[15mm]\,\%$ |
| Kapital am Anfang | $K_0$ gesucht | $K_4=\,?$ |
| Kapital am Ende | $K_4=\,?$ | $K_{10}=\luecke[25mm]$ € |

$$
\begin{align*}
K_4&=\luecke[25mm]:\luecke[35mm]\approx\luecke[40mm]\\
K_0&=\luecke[40mm]:1{,}015^4\approx\luecke[40mm]
\end{align*}
$$

Tom muss heute etwa <span class="ab-luecke"></span> € anlegen.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Die Unbekannte liegt am Ende, beide Schritte laufen vorwärts.

$$
\begin{align*}
K_4&=3\,000\cdot 1{,}015^4\approx 3\,184{,}09\\
K_{10}&=3\,184{,}09\cdot 1{,}03^6\approx 3\,801{,}97
\end{align*}
$$

Lena hat nach zehn Jahren etwa 3 801,97 €.

b) $n_2=6$, $p_2=3$ %, $K_{10}=4\,000$ €. Phase 2 ist vollständig bekannt, also rückwärts:

$$
\begin{align*}
K_4&=\frac{4\,000}{1{,}03^6}\approx\frac{4\,000}{1{,}194052}\approx 3\,349{,}94\\[1mm]
K_0&=\frac{3\,349{,}94}{1{,}015^4}\approx\frac{3\,349{,}94}{1{,}061364}\approx 3\,156{,}26
\end{align*}
$$

Tom muss heute etwa 3 156,26 € anlegen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="5" data-raum="3,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Phase 1 ist vollständig bekannt, also vorwärts: $K_8=7\,000\cdot 1{,}06^8\approx 11\,156{,}94$. Am Ende der ersten Zinsphase beträgt das Guthaben etwa 11 156,94 €.

b) In Phase 2 ist $K_8$ das Anfangskapital:

$$
\begin{align*}
14\,620&=11\,156{,}94\cdot 1{,}07^{n_2}\\
1{,}07^{n_2}&=\frac{14\,620}{11\,156{,}94}\approx 1{,}310395\\
n_2&=\log_{1{,}07}(1{,}310395)\approx 4{,}00
\end{align*}
$$

Die zweite Zinsphase dauert etwa 4,00 Jahre.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="14" data-raum="3,5" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
a) Der Zinssatz der ersten Phase ist unbekannt, Phase 2 ist vollständig bekannt, also rückwärts:

$$
K_8=\frac{901\,000}{1{,}0375^6}\approx\frac{901\,000}{1{,}247179}\approx 722\,430{,}64
$$

Am Ende der ersten Zinsphase betrug das Guthaben etwa 722 430,64 €.

b) In Phase 1 ist $K_8$ das Endkapital:

$$
\begin{align*}
722\,430{,}64&=570\,000\cdot q_1^8\\
q_1^8&=\frac{722\,430{,}64}{570\,000}\approx 1{,}267422\\
q_1&=\sqrt[8]{1{,}267422}\approx 1{,}0301
\end{align*}
$$

In der ersten Zinsphase wurde das Kapital mit etwa 3,01 % verzinst.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,6,3" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Eine Bank wirbt mit einem Sparbrief: 2 Jahre lang 1 % Zinsen, danach 7 Jahre lang 4,5 %. Ein Kunde meint: „Das sind im Durchschnitt nur $\frac{1+4{,}5}{2}=2{,}75$ % pro Jahr.“

a) Bestimme den gleichbleibenden Zinssatz, mit dem ein Kapital in 9 Jahren genauso stark wächst wie mit dem Sparbrief. Rechne zum Beispiel mit einem Anfangskapital von 1 000 €.

<div class="ab-raum" style="--zeilen:5"></div>

b) Begründe, dass sich in a) derselbe Zinssatz ergibt, egal welches Anfangskapital man wählt.

<div class="ab-raum" style="--zeilen:3"></div>

c) Erkläre, warum der Durchschnitt des Kunden das Angebot zu schlecht darstellt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Mit dem Sparbrief: $K_9=1\,000\cdot 1{,}01^2\cdot 1{,}045^7\approx 1\,388{,}22$ €. Gleichbleibend:

$$
\begin{align*}
1\,388{,}22&=1\,000\cdot q^9\\
q^9&\approx 1{,}38822\\
q&=\sqrt[9]{1{,}38822}\approx 1{,}0371
\end{align*}
$$

Der gleichbleibende Zinssatz beträgt etwa 3,71 %.

b) Aus $K_0\cdot q^9=K_0\cdot 1{,}01^2\cdot 1{,}045^7$ fällt $K_0$ heraus: $q^9=1{,}01^2\cdot 1{,}045^7$. Der Zinssatz hängt also nur von den Zinssätzen und Dauern der Phasen ab, nicht vom Anfangskapital.

c) Der einfache Durchschnitt zählt beide Zinssätze gleich, als dauerten beide Phasen gleich lang. Die 4,5 % gelten aber 7 der 9 Jahre. Der gleichbleibende Zinssatz liegt deshalb viel näher an 4,5 % als an 1 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,4,7" data-titel="Abschlusscheck"></div>
</section>
