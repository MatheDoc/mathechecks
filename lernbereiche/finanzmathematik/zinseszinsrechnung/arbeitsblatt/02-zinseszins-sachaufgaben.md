---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Sachaufgaben zur Zinseszinsrechnung"
check_id: finanzmathematik__zinseszinsrechnung__02
gebiet: finanzmathematik
lernbereich: zinseszinsrechnung
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/arbeitsblatt/02-zinseszins-sachaufgaben.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Emil hat zum 18. Geburtstag von seinem Opa 5 000 € bekommen. Er möchte das Geld neu anlegen, bis er es im Studium braucht, und lässt sich bei seiner Bank beraten. Die Zinsen bleiben jeweils auf dem Konto. Gerechnet wird mit der Zinseszinsformel $K_n=K_0\cdot q^n$. Sie verbindet vier Größen: das **Anfangskapital** $K_0$, den **Zinssatz** $p$ in Prozent pro Jahr, der im **Zinsfaktor** $q=1+\frac{p}{100}$ steckt, die **Laufzeit** $n$ in Jahren und das **Kapital** $K_n$ nach $n$ Jahren.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Im Beratungsgespräch fallen die folgenden Sätze. Zu welcher Größe gehört die Zahl im Satz? Kreuze an.

<table>
<thead><tr><th>Satz der Beraterin</th><th style="width:13mm; text-align:center">$K_0$</th><th style="width:13mm; text-align:center">$K_n$</th><th style="width:13mm; text-align:center">$p$</th><th style="width:13mm; text-align:center">$n$</th></tr></thead>
<tbody>
<tr><td>„Sie möchten Ihre 5 000 € also neu anlegen.“</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>„Bei uns bekommen Sie dafür 2,4 % Zinsen pro Jahr.“</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>„Bis zum Ende Ihres Studiums sind es etwa sechs Jahre.“</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>„Dann hätten Sie rund 5 765 € auf dem Konto.“</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Mit welchem Zinsfaktor rechnet die Beraterin? $\quad q=\luecke[25mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) 5 000 € ist das Anfangskapital $K_0$, 2,4 % der Zinssatz $p$, sechs Jahre die Laufzeit $n$, 5 765 € das Kapital $K_n$ nach sechs Jahren (genauer $K_6=5\,000\cdot 1{,}024^6\approx 5\,764{,}61$ €).

b) $q=1+\frac{2{,}4}{100}=1{,}024$
</div>
</section>

<div class="ab-info" markdown="1">
In einer Textaufgabe stehen keine Symbole, sondern Sätze. Bevor gerechnet wird, ordnest du jede Zahl des Textes einer der vier Größen zu; die Frage zeigt, welche Größe gesucht ist. Entscheidend ist dabei der **Zeitpunkt**: $K_0$ ist der Betrag zu Beginn der Anlage, $K_n$ der Betrag nach $n$ Jahren, auch wenn er im Text zuerst steht. Auf das Wort „heute“ allein ist kein Verlass: Wer vor zwölf Jahren Geld angelegt hat, für den ist das heutige Guthaben $K_n$.

<div class="ab-zeitstrahl" markdown="0" style="margin: 3mm auto 2mm; width: 88%;">
<svg viewBox="0 0 178 58" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zeitstrahl: Anfangskapital zu Beginn der Anlage, Kapital nach n Jahren, verbunden durch Multiplikation mit q hoch n" style="display:block; font-family: inherit;">
<defs>
<marker id="zz02-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1a1a2e"/></marker>
<marker id="zz02-pfeil-q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2f6fdd"/></marker>
</defs>
<g font-size="3.4" text-anchor="middle" fill="#555">
<text x="40" y="5">Beginn der Anlage</text>
<text x="138" y="5">nach <tspan font-style="italic">n</tspan> Jahren</text>
</g>
<g font-size="4.6" font-weight="600" text-anchor="middle" fill="#1a1a2e" font-style="italic">
<text x="40" y="13">K<tspan font-size="3.2" dy="1.2" font-style="normal">0</tspan></text>
<text x="138" y="13">K<tspan font-size="3.2" dy="1.2">n</tspan></text>
</g>
<line x1="20" y1="18" x2="172" y2="18" stroke="#1a1a2e" stroke-width="0.3" marker-end="url(#zz02-pfeil)"/>
<g stroke="#1a1a2e" stroke-width="0.3">
<line x1="40" y1="16" x2="40" y2="20"/><line x1="138" y1="16" x2="138" y2="20"/>
</g>
<path d="M 40 21 Q 89 33 136.5 21" fill="none" stroke="#2f6fdd" stroke-width="0.35" marker-end="url(#zz02-pfeil-q)"/>
<text x="89" y="25" font-size="3.8" font-weight="600" text-anchor="middle" fill="#2f6fdd">· q<tspan font-size="2.8" dy="-1.6">n</tspan></text>
<g font-size="3.2" text-anchor="middle" fill="#1a1a2e">
<text x="40" y="38">„zahlt 2 000 € ein“</text>
<text x="40" y="44">„heute zurücklegen“</text>
<text x="40" y="50">„hat vor 12 Jahren angelegt“</text>
<text x="138" y="38">„benötigt 9 000 €“</text>
<text x="138" y="44">„soll in 6 Jahren zahlen“</text>
<text x="138" y="50">„heute beträgt das Guthaben“</text>
</g>
</svg>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Gegebene Werte** den Größen $K_0$, $K_n$, $p$ und $n$ zuordnen, am besten in einer Tabelle. Steht ein Betrag nur indirekt im Text, zuerst ihn bestimmen, z. B. aus den Zinsen: $K_n=K_0+\text{Zinsen}$.
2. **Gesuchte Größe** aus der Frage bestimmen.
3. **Einsetzen** in $K_n=K_0\cdot q^n$ mit $q=1+\frac{p}{100}$ und nach der gesuchten Größe **auflösen**. Bei gesuchtem $p$ liefert die $n$-te Wurzel zuerst $q$, dann ist $p=(q-1)\cdot 100$.
4. **Antwortsatz** in den Worten der Frage, mit Einheit; $p$ und $n$ auf zwei Nachkommastellen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Rechnen musst du hier nicht. Trage zu jeder Frage die gegebenen Werte in die Tabelle ein und schreibe bei der gesuchten Größe „gesucht“.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:40%">Frage</th><th style="width:17%">$K_0$</th><th style="width:17%">$K_n$</th><th style="width:13%">$p$</th><th style="width:13%">$n$</th></tr></thead>
<tbody>
<tr><td style="width:40%">a) Frau Peters legt 8 000 € zu 1,8 % an. Wie hoch ist ihr Guthaben nach 9 Jahren?</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">b) Ein Sportverein muss in 4 Jahren 24 000 € für eine neue Flutlichtanlage bezahlen. Wie viel muss er dafür heute zu 2,2 % zurücklegen?</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">c) Herr Kaya hat vor 11 Jahren 6 500 € angelegt. Heute beträgt sein Guthaben 8 900 €. Mit welchem Zinssatz wurde das Geld verzinst?</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">d) Mia legt 2 000 € zu 3,6 % an. Wie lange dauert es, bis sie 2 500 € für ein E-Bike hat?</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">e) Ole legt 4 500 € zu 2,8 % an. Nach wie vielen Jahren hat sich sein Geld verdoppelt?</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | $K_0$ | $K_n$ | $p$ | $n$ |
|---|---|---|---|---|
| a) | 8 000 € | gesucht | 1,8 % | 9 |
| b) | gesucht | 24 000 € | 2,2 % | 4 |
| c) | 6 500 € | 8 900 € | gesucht | 11 |
| d) | 2 000 € | 2 500 € | 3,6 % | gesucht |
| e) | 4 500 € | 9 000 € | 2,8 % | gesucht |

In b) wird der Betrag in 4 Jahren gebraucht, er ist also $K_n$, obwohl er im Text zuerst steht. In c) ist das heutige Guthaben $K_n$, weil die Anlage vor 11 Jahren begonnen hat. In e) steht $K_n$ nur indirekt im Text: verdoppelt heißt $K_n=2\cdot 4\,500$ €.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Emils Schwester Lara möchte in 5 Jahren 3 500 € für ein gebrauchtes Auto haben. Ihre Bank zahlt 2,4 % Zinsen pro Jahr. Welchen Betrag muss Lara heute anlegen? Vervollständige.

| $K_0$ | $K_n$ | $p$ | $n$ |
|---|---|---|---|
| gesucht | $\luecke[25mm]$ € | $\luecke[15mm]$ % | $\luecke[15mm]$ |

$$
\begin{align*}
\luecke[25mm]&=K_0\cdot\luecke[25mm]\\
K_0&=\luecke[25mm]:\luecke[25mm]\approx\luecke[30mm]
\end{align*}
$$

Lara muss heute etwa <span class="ab-luecke"></span> € anlegen.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$K_n=3\,500$ €, $p=2{,}4$ %, $n=5$.

$$
\begin{align*}
3\,500&=K_0\cdot 1{,}024^5\\
K_0&=\frac{3\,500}{1{,}125900}\approx 3\,108{,}62
\end{align*}
$$

Lara muss heute etwa 3 108,62 € anlegen.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="17" data-raum="3,4,5,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="17" markdown="1">
a) $K_8=16\,000\cdot 1{,}035^8\approx 16\,000\cdot 1{,}316809\approx 21\,068{,}94$. Nach 8 Jahren beträgt das Guthaben etwa 21 068,94 €.

b) $15\,890=13\,500\cdot 1{,}0275^n$, also $1{,}0275^n\approx 1{,}177037$ und $n=\log_{1{,}0275}(1{,}177037)\approx 6{,}01$. Nach etwa 6,01 Jahren ist das Kapital auf 15 890 € angewachsen.

c) Heute ist das Ende der Anlage: $K_0=14\,500$ €, $K_3=17\,030$ €. $17\,030=14\,500\cdot q^3$, also $q^3\approx 1{,}174483$ und $q=\sqrt[3]{1{,}174483}\approx 1{,}0551$. Das Kapital wurde mit etwa 5,51 % verzinst.

d) $20\,690=K_0\cdot 1{,}065^8$, also $K_0=\frac{20\,690}{1{,}654996}\approx 12\,501{,}54$. Frau Lindqvist muss heute etwa 12 501,54 € anlegen.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Emil legt seine 5 000 € an seinem 18. Geburtstag zu 2,4 % pro Jahr an. Die Zinsen bleiben auf dem Konto.

a) Wie viel Zinsen hat Emil bis zu seinem 21. Geburtstag insgesamt bekommen?

<div class="ab-raum" style="--zeilen:4"></div>

b) Nach wie vielen Jahren hat Emil insgesamt 1 000 € Zinsen bekommen?

<div class="ab-raum" style="--zeilen:5"></div>

c) Welchen Zinssatz bräuchte Emil, damit an seinem 30. Geburtstag 7 000 € auf dem Konto sind?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Vom 18. bis zum 21. Geburtstag sind es $n=3$ Jahre.

$$
K_3=5\,000\cdot 1{,}024^3\approx 5\,000\cdot 1{,}073742\approx 5\,368{,}71
$$

Die Zinsen betragen $5\,368{,}71-5\,000=368{,}71$ €.

b) 1 000 € Zinsen bedeuten $K_n=5\,000+1\,000=6\,000$ €.

$$
\begin{align*}
6\,000&=5\,000\cdot 1{,}024^n\\
1{,}024^n&=1{,}2\\
n&=\log_{1{,}024}(1{,}2)\approx 7{,}69
\end{align*}
$$

Nach etwa 7,69 Jahren hat Emil insgesamt 1 000 € Zinsen bekommen.

c) Vom 18. bis zum 30. Geburtstag sind es $n=12$ Jahre, $K_0=5\,000$ €, $K_n=7\,000$ €.

$$
\begin{align*}
7\,000&=5\,000\cdot q^{12}\\
q^{12}&=1{,}4\\
q&=\sqrt[12]{1{,}4}\approx 1{,}0284
\end{align*}
$$

Emil bräuchte einen Zinssatz von etwa 2,84 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Zu einer Textaufgabe gehört die Rechnung $K_0=\frac{8\,000}{1{,}035^6}\approx 6\,508{,}01$.

a) Formuliere eine passende Textaufgabe mit Sachkontext und einen Antwortsatz.

<div class="ab-raum" style="--zeilen:4"></div>

b) Ändere deine Aufgabe so ab, dass bei denselben Beträgen und demselben Zinssatz die Laufzeit gesucht ist. Welche Laufzeit kommt heraus? Begründe ohne Rechnung.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Zum Beispiel: „Ein Fitnessstudio braucht in 6 Jahren 8 000 € für neue Geräte. Welchen Betrag muss es dafür heute zu 3,5 % anlegen?“ Antwortsatz: Das Fitnessstudio muss heute etwa 6 508,01 € anlegen. Dabei sind $K_n=8\,000$ €, $p=3{,}5$ % und $n=6$ gegeben und $K_0$ gesucht.

b) Zum Beispiel: „Das Fitnessstudio legt 6 508,01 € zu 3,5 % an. Nach wie vielen Jahren hat es 8 000 €?“ Es kommt $n\approx 6{,}00$ heraus: Die Gleichung $8\,000=6\,508{,}01\cdot 1{,}035^n$ ist dieselbe wie in a), nur dass jetzt $K_0$ bekannt ist, und in a) gehörte zu diesen Werten $n=6$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,6,7,8,9" data-titel="Abschlusscheck"></div>
</section>
