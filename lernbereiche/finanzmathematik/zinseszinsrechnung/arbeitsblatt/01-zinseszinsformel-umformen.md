---
layout: arbeitsblatt
title: "Die Zinseszinsformel anwenden und umstellen"
check_id: finanzmathematik__zinseszinsrechnung__01
gebiet: finanzmathematik
lernbereich: zinseszinsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/arbeitsblatt/01-zinseszinsformel-umformen.html
---

<div class="ab-szenario" markdown="1">
Wer Geld auf einem Konto anlegt, bekommt dafür Zinsen. Wie viel, legt der **Zinssatz** fest: Lena legt 3 000 € zu 3 % pro Jahr an, am Ende des ersten Jahres schreibt die Bank ihr 3 % von 3 000 €, also 90 € gut. Ihr Guthaben beträgt dann 3 090 €. Die Zinsen bleiben auf dem Konto, und die Anlage läuft über mehrere Jahre. Dabei spielen vier Größen zusammen: das **Anfangskapital** $K_0$, der Zinssatz $p$ in Prozent pro Jahr, die **Laufzeit** $n$ in Jahren und das **Kapital** $K_n$ nach $n$ Jahren.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Lena legt 3 000 € zu 3 % pro Jahr an, die Zinsen bleiben auf dem Konto. Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Im zweiten Jahr bekommt Lena wieder 90 € Zinsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Einen Betrag um 3 % zu erhöhen ist dasselbe, wie ihn mit $1{,}03$ zu multiplizieren.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Hätte Lena 6 000 € angelegt, bekäme sie jedes Jahr doppelt so viele Zinsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Nach 10 Jahren ist Lenas Guthaben um genau 30 % gewachsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Im zweiten Jahr wird das ganze Guthaben von 3 090 € verzinst, die Zinsen betragen $3\,090\cdot 0{,}03=92{,}70$ €.
2. Richtig: $3\,000+3\,000\cdot 0{,}03=3\,000\cdot 1{,}03=3\,090$.
3. Richtig: Die Zinsen sind jedes Jahr 3 % des Guthabens, und das Guthaben ist dann in jedem Jahr doppelt so groß.
4. Falsch: Die Zinsen bringen selbst Zinsen, deshalb kommt jedes Jahr etwas mehr hinzu als im Jahr davor. Das Guthaben ist um mehr als 30 % gewachsen, um etwa 34,4 %, denn $1{,}03^{10}\approx 1{,}3439$.
</div>
</section>

<div class="ab-info" markdown="1">
Ab dem zweiten Jahr verzinst die Bank nicht mehr nur das Anfangskapital, sondern das ganze Guthaben: Auch die bisherigen Zinsen bringen Zinsen. Man spricht von **Zinseszins**. Weil das Guthaben wächst, wachsen auch die Zinsen von Jahr zu Jahr.

Ein Jahr Verzinsung lässt sich als eine einzige Multiplikation schreiben: Zum Kapital $K$ kommen die Zinsen $K\cdot\frac{p}{100}$ hinzu, also $K+K\cdot\frac{p}{100}=K\cdot\left(1+\frac{p}{100}\right)$. Der Faktor $q=1+\frac{p}{100}$ heißt **Zinsfaktor**. Bei 2,5 % ist zum Beispiel $q=1{,}025$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Der Zeitstrahl zeigt Lenas Anlage: unter jedem Jahr das Kapital, darunter die Zinsen und den Zinsfaktor, mit dem von Jahr zu Jahr multipliziert wird. Ergänze ihn für das zweite und dritte Jahr, auch den Exponenten am großen Bogen unten.

<div class="ab-zeitstrahl" markdown="0" style="margin: 2mm auto 3mm; width: 92%;">
<svg viewBox="0 0 178 65" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeitstrahl zu Lenas Anlage mit Lücken" style="display:block; font-family: inherit;">
<defs>
<marker id="zz01-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1a1a2e"/></marker>
<marker id="zz01-pfeil-q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2f6fdd"/></marker>
</defs>
<g font-size="3.2" fill="#555">
<text x="0" y="6">Jahr</text>
<text x="0" y="18">Kapital</text>
<text x="0" y="31.5">Zinsen</text>
<text x="0" y="48">Zinsfaktor</text>
</g>
<line x1="22" y1="9" x2="176" y2="9" stroke="#1a1a2e" stroke-width="0.3" marker-end="url(#zz01-pfeil)"/>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="34" y1="7" x2="34" y2="11"/><line x1="76" y1="7" x2="76" y2="11"/><line x1="118" y1="7" x2="118" y2="11"/><line x1="160" y1="7" x2="160" y2="11"/>
</g>
<g font-size="3.4" text-anchor="middle" fill="#1a1a2e">
<text x="34" y="5">0</text><text x="76" y="5">1</text><text x="118" y="5">2</text><text x="160" y="5">3</text>
</g>
<g font-size="3.6" font-weight="600" text-anchor="middle" fill="#1a1a2e">
<text x="34" y="18">3 000,00 €</text>
<text x="76" y="18">3 090,00 €</text>
</g>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="101" y1="19" x2="135" y2="19"/>
<line x1="143" y1="19" x2="177" y2="19"/>
</g>
<g fill="none" stroke="#1a1a2e" stroke-width="0.3" marker-end="url(#zz01-pfeil)">
<path d="M 34 21 Q 55 30 74.5 21"/>
<path d="M 76 21 Q 97 30 116.5 21"/>
<path d="M 118 21 Q 139 30 158.5 21"/>
</g>
<text x="55" y="31.5" font-size="3.6" font-weight="600" text-anchor="middle" fill="#1a1a2e">+ 90,00 €</text>
<text x="55" y="35.5" font-size="3" text-anchor="middle" fill="#555">3 000 · 0,03</text>
<g font-size="3.6" font-weight="600" fill="#1a1a2e">
<text x="80" y="31.5">+</text>
<text x="122" y="31.5">+</text>
</g>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="84" y1="32.5" x2="114" y2="32.5"/>
<line x1="126" y1="32.5" x2="156" y2="32.5"/>
</g>
<g fill="none" stroke="#2f6fdd" stroke-width="0.35" marker-end="url(#zz01-pfeil-q)">
<path d="M 34 38 Q 55 47 74.5 38"/>
<path d="M 76 38 Q 97 47 116.5 38"/>
<path d="M 118 38 Q 139 47 158.5 38"/>
</g>
<text x="55" y="48" font-size="3.6" font-weight="600" text-anchor="middle" fill="#2f6fdd">· 1,03</text>
<g font-size="3.6" font-weight="600" fill="#2f6fdd">
<text x="86" y="48">·</text>
<text x="128" y="48">·</text>
</g>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="89" y1="49" x2="109" y2="49"/>
<line x1="131" y1="49" x2="151" y2="49"/>
</g>
<path d="M 34 51 Q 97 69 158.5 51" fill="none" stroke="#1a1a2e" stroke-width="0.35" marker-end="url(#zz01-pfeil)"/>
<rect x="82" y="55" width="30" height="9.5" rx="2" fill="#ffffff" stroke="#2f6fdd" stroke-width="0.35"/>
<text x="101" y="61.5" font-size="3.8" font-weight="600" text-anchor="end" fill="#2f6fdd">· 1,03</text>
<rect x="102" y="55.8" width="4.5" height="5" fill="none" stroke="#1a1a2e" stroke-width="0.25"/>
</svg>
</div>

b) Ergänze die Formel für das Kapital nach $n$ Jahren: $\quad K_n=\luecke[30mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Zinsen im zweiten Jahr: $3\,090\cdot0{,}03=92{,}70$ €, Kapital nach 2 Jahren: $3\,182{,}70$ €.
Zinsen im dritten Jahr: $3\,182{,}70\cdot0{,}03\approx 95{,}48$ €, Kapital nach 3 Jahren: $3\,278{,}18$ €.
Der Zinsfaktor ist in jedem Jahr $1{,}03$; der große Bogen steht für $\cdot\,1{,}03^3$.

b) $K_n=K_0\cdot q^n$ (**Zinseszinsformel**): Nach $n$ Jahren wurde das Anfangskapital $n$-mal mit dem Zinsfaktor $q$ multipliziert.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Größen** notieren: Welche drei sind gegeben, welche ist gesucht? Gerechnet wird mit dem Zinsfaktor $q$ statt mit $p$.
2. **Einsetzen** in die Zinseszinsformel $K_n=K_0\cdot q^n$.
3. **Nach der gesuchten Größe auflösen:**
   - $K_n$: ausrechnen.
   - $K_0$: durch $q^n$ teilen.
   - $p$: durch $K_0$ teilen und die $n$-te Wurzel ziehen, das liefert $q$; dann $p=(q-1)\cdot 100$.
   - $n$: durch $K_0$ teilen und logarithmieren: $n=\log_q(K_n/K_0)$.
4. **Ergebnis** mit Einheit angeben (€, %, Jahre).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Lena legt 3 000 € an, die Zinsen bleiben auf dem Konto. Vervollständige die Rechnungen.

a) Lena möchte, dass daraus in 7 Jahren 3 600 € werden. Welchen Zinssatz braucht sie?

$$
\begin{align*}
3\,600&=3\,000\cdot q^7\\
q^7&=\luecke[20mm]\\
q&=\sqrt[7]{\luecke[20mm]}\approx\luecke[25mm]
\end{align*}
$$

Der Zinssatz beträgt $p=(\luecke[25mm]-1)\cdot 100\approx\luecke[20mm]\,\%$.

b) Lena findet ein Angebot mit 2,5 % pro Jahr. Nach wie vielen Jahren hat sie 4 200 €?

$$
\begin{align*}
4\,200&=3\,000\cdot 1{,}025^n\\
1{,}025^n&=\luecke[20mm]\\
n&=\log_{\luecke[15mm]}(\luecke[20mm])\approx\luecke[25mm]
\end{align*}
$$

Die Zinsen werden am Jahresende gutgeschrieben. Lena hat also nach <span class="ab-luecke"></span> vollen Jahren zum ersten Mal mindestens 4 200 €.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $q^7=\frac{3\,600}{3\,000}=1{,}2$, $q=\sqrt[7]{1{,}2}\approx 1{,}0264$, $p=(1{,}0264-1)\cdot 100\approx 2{,}64\,\%$.

b) $1{,}025^n=\frac{4\,200}{3\,000}=1{,}4$, $n=\log_{1{,}025}(1{,}4)\approx 13{,}63$. Nach 13 Jahren hat Lena erst $3\,000\cdot 1{,}025^{13}\approx 4\,135{,}53$ €, nach 14 Jahren $3\,000\cdot 1{,}025^{14}\approx 4\,238{,}92$ €. Also nach 14 vollen Jahren.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Löse die Teilaufgaben mit vollständigem Rechenweg.

<div data-ab-training="6" data-raum="2,3,5,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a) $K_{17}=8\,000\cdot 1{,}02^{17}=8\,000\cdot 1{,}400241\approx 11\,201{,}93$ €

b) $27\,260=K_0\cdot 1{,}03^{15}=K_0\cdot 1{,}557967$, also $K_0=\frac{27\,260}{1{,}557967}\approx 17\,497{,}16$ €

c) $18\,100=12\,500\cdot q^{15}$, also $q^{15}=1{,}448$ und $q=\sqrt[15]{1{,}448}\approx 1{,}0250$. Der Zinssatz beträgt $p\approx 2{,}50\,\%$.

d) $5\,860=3\,500\cdot 1{,}0275^n$, also $1{,}0275^n\approx 1{,}6743$ und $n=\log_{1{,}0275}(1{,}6743)\approx 19{,}00$. Nach 19 Jahren ist das Kapital auf 5 860 € angewachsen.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass der Zinssatz der fehlerhaften Lösung zu hoch ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Kapital wird mit 3 % pro Jahr verzinst, die Zinsen bleiben auf dem Konto.

a) Zeige, dass die Zeit, bis sich das Kapital verdoppelt hat, nicht von der Höhe des Anfangskapitals abhängt. Nach wie vielen vollen Jahren hat es sich zum ersten Mal verdoppelt?

<div class="ab-raum" style="--zeilen:6"></div>

b) Welchen Zinssatz bräuchte man, damit sich das Kapital schon in 12 Jahren verdoppelt?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Verdoppelt heißt $K_n=2\cdot K_0$. Teilt man $K_0\cdot 1{,}03^n=2\cdot K_0$ durch $K_0$, bleibt die Gleichung $1{,}03^n=2$ übrig, in der $K_0$ nicht mehr vorkommt. Also $n=\log_{1{,}03}(2)\approx 23{,}45$. Wegen $1{,}03^{23}\approx 1{,}9736<2$ und $1{,}03^{24}\approx 2{,}0328>2$ hat sich das Kapital nach 24 vollen Jahren zum ersten Mal verdoppelt.

b) $q^{12}=2$, also $q=\sqrt[12]{2}\approx 1{,}0595$ und $p\approx 5{,}95\,\%$. Für eine etwa halb so lange Verdopplungszeit braucht man also knapp den doppelten Zinssatz.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,3,4,5" data-titel="Abschlusscheck"></div>
</section>
