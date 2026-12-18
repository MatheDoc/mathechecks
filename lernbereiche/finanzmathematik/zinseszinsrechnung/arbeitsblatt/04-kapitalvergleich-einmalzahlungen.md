---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Angebote über Barwerte vergleichen"
check_id: finanzmathematik__zinseszinsrechnung__04
gebiet: finanzmathematik
lernbereich: zinseszinsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/arbeitsblatt/04-kapitalvergleich-einmalzahlungen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Lenas Tante möchte Lena Geld für die Zeit nach der Schule schenken und lässt sie zwischen drei Angeboten wählen:

- Angebot 1: 3 000 € sofort.
- Angebot 2: 1 500 € sofort und 1 900 € in 4 Jahren.
- Angebot 3: 3 600 € in 6 Jahren.

Geld, das Lena früher bekommt, kann sie bei ihrer Bank zu 3 % pro Jahr anlegen; die Zinsen werden mitverzinst. Gerechnet wird mit der Zinseszinsformel $K_n=K_0\cdot q^n$: Das **Anfangskapital** $K_0$ wächst in $n$ Jahren mit dem **Zinsfaktor** $q=1+\frac{p}{100}$ zum **Kapital** $K_n$, dabei ist $p$ der **Zinssatz** in Prozent pro Jahr.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage zu den Angeboten der Tante</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei Angebot 2 bekommt Lena zusammen 3 400 € ausgezahlt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Gäbe es keine Zinsen, wäre Angebot 3 für Lena das beste.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Legt Lena die 3 000 € aus Angebot 1 zu 3 % an, hat sie nach 6 Jahren mehr als 3 600 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>1 900 € in 4 Jahren sind für Lena genauso viel wert wie 1 900 € sofort.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Was vermutest du? Welches Angebot ist für Lena am meisten wert? Kreuze an.

<span class="ab-kreuz"></span> Angebot 1 &nbsp;&nbsp;&nbsp;&nbsp; <span class="ab-kreuz"></span> Angebot 2 &nbsp;&nbsp;&nbsp;&nbsp; <span class="ab-kreuz"></span> Angebot 3

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: $1\,500+1\,900=3\,400$ €.
2. Richtig: Ohne Zinsen zählt nur die Summe, und Angebot 3 bringt mit 3 600 € am meisten.
3. Falsch: $3\,000\cdot 1{,}03^6\approx 3\,582{,}16$ €, also etwas weniger als 3 600 €.
4. Falsch: 1 900 € sofort könnte Lena 4 Jahre lang verzinsen, nach 4 Jahren hätte sie mehr als 1 900 €.

b) Angebot 2 ist am meisten wert (Rechnung in Aufgabe 2), obwohl Angebot 3 die höchste Summe bringt.
</div>
</section>

<div class="ab-info" markdown="1">
Zahlungen zu verschiedenen Zeitpunkten lassen sich nur vergleichen, wenn sie auf **denselben Zeitpunkt** bezogen werden. Üblich ist der **Barwert**: der Wert einer Zahlung zum Zeitpunkt $0$, also heute. Eine Zahlung $K_n$, die in $n$ Jahren fällig ist, wird dazu **abgezinst**: Gesucht ist das Kapital $K_0$, das heute angelegt in $n$ Jahren auf $K_n$ anwächst. Das ist die Zinseszinsformel, nach $K_0$ aufgelöst:

$$
K_0=\frac{K_n}{q^n}
$$

Abzinsen ist die Umkehrung des Aufzinsens mit $K_n=K_0\cdot q^n$:

<div class="ab-zeitstrahl" markdown="0" style="margin: 3mm auto 2mm; width: 80%;">
<svg viewBox="0 0 178 46" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeitstrahl: Aufzinsen vom Zeitpunkt 0 zum Zeitpunkt n durch Multiplikation mit q hoch n, Abzinsen vom Zeitpunkt n zum Zeitpunkt 0 durch Division durch q hoch n" style="display:block; font-family: inherit;">
<defs>
<marker id="zz04-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1a1a2e"/></marker>
<marker id="zz04-pfeil-auf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2f6fdd"/></marker>
<marker id="zz04-pfeil-ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#c0392b"/></marker>
</defs>
<g font-size="4.6" font-weight="600" text-anchor="middle" fill="#1a1a2e" font-style="italic">
<text x="30" y="9">K<tspan font-size="3.2" dy="1.2" font-style="normal">0</tspan></text>
<text x="148" y="9">K<tspan font-size="3.2" dy="1.2">n</tspan></text>
</g>
<line x1="12" y1="14" x2="172" y2="14" stroke="#1a1a2e" stroke-width="0.3" marker-end="url(#zz04-pfeil)"/>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="30" y1="12" x2="30" y2="16"/><line x1="148" y1="12" x2="148" y2="16"/>
</g>
<g font-size="3.3" text-anchor="middle" fill="#555">
<text x="30" y="20">heute (Zeitpunkt 0)</text>
<text x="148" y="20">in <tspan font-style="italic">n</tspan> Jahren</text>
</g>
<path d="M 34 23 Q 89 31 144 23" fill="none" stroke="#2f6fdd" stroke-width="0.35" marker-end="url(#zz04-pfeil-auf)"/>
<text x="89" y="32" font-size="3.6" font-weight="600" text-anchor="middle" fill="#2f6fdd">aufzinsen (· q<tspan font-size="2.6" dy="-1.6">n</tspan><tspan dy="1.6">)</tspan></text>
<path d="M 144 35 Q 89 43 34 35" fill="none" stroke="#c0392b" stroke-width="0.35" marker-end="url(#zz04-pfeil-ab)"/>
<text x="89" y="44.5" font-size="3.6" font-weight="600" text-anchor="middle" fill="#c0392b">abzinsen (: q<tspan font-size="2.6" dy="-1.6">n</tspan><tspan dy="1.6">)</tspan></text>
</svg>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zahlungen ordnen:** zu jedem Angebot alle Zahlungen mit ihrem Zeitpunkt notieren.
2. **Abzinsen:** jede Zahlung einzeln mit ihrem eigenen $n$ abzinsen.
3. **Addieren:** die Barwerte aller Zahlungen eines Angebots addieren.
4. **Entscheiden:** Wer das Geld bekommt (Empfänger, z. B. Verkäufer), wählt den höchsten Barwert; wer zahlt (Zahler, z. B. Käufer), den niedrigsten.
5. **Antwortsatz** mit Begründung über die Barwerte; Geldbeträge auf Cent.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Lenas Tante bietet Lena drei Geldgeschenke zur Wahl an: Angebot 1 sind 3 000 € sofort, Angebot 2 sind 1 500 € sofort und 1 900 € in 4 Jahren, Angebot 3 sind 3 600 € in 6 Jahren. Gerechnet wird mit einem Zinssatz von 3 %. Vervollständige die Barwerte und die Entscheidung.

$$
\begin{align*}
B_1&=\luecke[25mm]\,\text{€}\\[1mm]
B_2&=1\,500+\frac{1\,900}{\luecke[25mm]}\approx 1\,500+\luecke[40mm]=\luecke[40mm]\,\text{€}\\[1mm]
B_3&=\frac{3\,600}{\luecke[25mm]}\approx\luecke[40mm]\,\text{€}
\end{align*}
$$

Lena bekommt das Geld, sie wählt also den <span class="ab-luecke"></span> Barwert. Sie sollte sich für Angebot <span class="ab-luecke"></span> entscheiden.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
$$
\begin{align*}
B_1&=3\,000\,\text{€}\\
B_2&=1\,500+\frac{1\,900}{1{,}03^4}\approx 1\,500+1\,688{,}13=3\,188{,}13\,\text{€}\\
B_3&=\frac{3\,600}{1{,}03^6}\approx 3\,014{,}94\,\text{€}
\end{align*}
$$

Lena bekommt das Geld, sie wählt also den höchsten Barwert. Sie sollte sich für Angebot 2 entscheiden, obwohl Angebot 3 die höchste Summe bringt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Familie Roth kauft eine Einbauküche. Das Küchenstudio bietet drei Zahlungsvarianten an:

- Angebot A: 12 000 € sofort.
- Angebot B: 4 000 € sofort, 4 000 € in einem Jahr und 4 500 € in 2 Jahren.
- Angebot C: 13 000 € in 2 Jahren.

Für den Vergleich wird ein Zinssatz von 4,5 % zugrunde gelegt.

a) Verbinde jedes Angebot mit dem Term für seinen Barwert. Zwei Terme bleiben übrig.

<table class="ab-zuordnung">
<tr><td>Angebot A&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$13\,000\cdot 1{,}045^2$</td></tr>
<tr><td>Angebot B&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$12\,000$</td></tr>
<tr><td>Angebot C&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\dfrac{13\,000}{2\cdot 1{,}045}$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$\dfrac{13\,000}{1{,}045^2}$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$4\,000+\dfrac{4\,000}{1{,}045}+\dfrac{4\,500}{1{,}045^2}$</td></tr>
</table>

b) Die Barwerte von Angebot B und C betragen gerundet $B_B\approx 11\,948{,}54$ € und $B_C\approx 11\,904{,}49$ €. Für welche Zahlungsvariante sollte sich Familie Roth entscheiden? Begründe in einem Satz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) A: $12\,000$; B: $4\,000+\frac{4\,000}{1{,}045}+\frac{4\,500}{1{,}045^2}$; C: $\frac{13\,000}{1{,}045^2}$. Übrig bleiben $13\,000\cdot 1{,}045^2$ (aufgezinst statt abgezinst) und $\frac{13\,000}{2\cdot 1{,}045}$ (durch $2\cdot q$ statt durch $q^2$ geteilt).

b) Familie Roth zahlt, sie wählt also den niedrigsten Barwert: Angebot C mit etwa 11 904,49 € liegt unter A (12 000 €) und B (11 948,54 €), obwohl A die kleinste Summe hat.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="0" data-raum="3,2,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
a) $B_A=1\,570+\dfrac{4\,050}{1{,}035^3}\approx 1\,570+3\,652{,}87=5\,222{,}87$ €

b) $B_B=\dfrac{7\,090}{1{,}035^7}\approx 5\,572{,}68$ €

c) Angebot B: Die Schülerfirma bekommt das Geld und wählt den höchsten Barwert. Angebot B liegt mit etwa 5 572,68 € über C (5 500 €) und A (5 222,87 €).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="17" data-raum="3,3,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $B_A=\dfrac{113\,000}{1{,}06^2}+\dfrac{85\,000}{1{,}06^4}\approx 100\,569{,}60+67\,327{,}96=167\,897{,}56$ €

b) $B_C=49\,000+\dfrac{135\,000}{1{,}06^3}\approx 49\,000+113\,348{,}60=162\,348{,}60$ €

c) Angebot B: Die Praxis zahlt und wählt den niedrigsten Barwert. Angebot B liegt mit 160 000 € unter C (162 348,60 €) und A (167 897,56 €).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass der Barwert von Angebot B nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Herr Lange verkauft seinen Oldtimer. Ein Käufer bietet 18 000 € sofort, ein anderer 20 000 € in 3 Jahren.

a) Für welches Angebot sollte sich Herr Lange bei einem Zinssatz von 3 % entscheiden?

<div class="ab-raum" style="--zeilen:3"></div>

b) Bei welchem Zinssatz sind beide Angebote gleich viel wert?

<div class="ab-raum" style="--zeilen:4"></div>

c) Begründe ohne Rechnung: Je höher der Zinssatz, desto eher lohnt sich für Herrn Lange das Angebot mit der sofortigen Zahlung.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) $B=\frac{20\,000}{1{,}03^3}\approx 18\,302{,}83$ € ist mehr als 18 000 €. Herr Lange bekommt das Geld und wählt den höheren Barwert, also das Angebot mit 20 000 € in 3 Jahren.

b) Gleich viel wert, wenn der Barwert der späteren Zahlung 18 000 € beträgt:

$$
\begin{align*}
18\,000&=\frac{20\,000}{q^3}\\
q^3&=\frac{20\,000}{18\,000}\approx 1{,}111111\\
q&=\sqrt[3]{1{,}111111}\approx 1{,}0357
\end{align*}
$$

Bei einem Zinssatz von etwa 3,57 % sind beide Angebote gleich viel wert.

c) Der Barwert der sofortigen Zahlung bleibt immer 18 000 €. Der Barwert der späteren Zahlung ist $\frac{20\,000}{q^3}$: Je höher der Zinssatz, desto größer $q^3$ und desto kleiner der Barwert. Über etwa 3,57 % ist deshalb die sofortige Zahlung mehr wert.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,4,5,6,8" data-titel="Abschlusscheck"></div>
</section>
