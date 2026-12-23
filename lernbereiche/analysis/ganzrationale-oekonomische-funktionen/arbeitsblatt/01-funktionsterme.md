---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Funktionsgleichungen aufstellen"
check_id: analysis__ganzrationale-oekonomische-funktionen__01
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/arbeitsblatt/01-funktionsterme.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Fahrradanhänger her. Sie rechnet mit Mengeneinheiten (1 ME = 100 Anhänger) und Geldeinheiten (1 GE = 1 000 €). Ein Preis von 300 € pro Anhänger entspricht deshalb 30 GE/ME.

- **Standardanhänger** bieten viele Hersteller an. Der Preis hat sich am Markt gebildet, er beträgt 30 GE/ME. Velotec kann ihn nicht beeinflussen.
- Den faltbaren **Lastenanhänger** hat Velotec patentieren lassen und ist alleinige Anbieterin. Den Preis legt Velotec selbst fest. Die Marktforschung hat ergeben: Bei 80 GE/ME werden 3 ME verkauft, bei 60 GE/ME sind es 5 ME.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Der **Erlös** ist das Geld, das der Verkauf einbringt. Zieht man die Kosten ab, bleibt der **Gewinn**. Ergänze die Tabelle für den Standardanhänger.

| Menge in ME | $0$ | $2$ | $6$ |
|---|---|---|---|
| Erlös in GE | | | |
| Kosten in GE | $50$ | $90$ | $120$ |
| Gewinn in GE | | | |
{: .ab-ausfuelltabelle}

b) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Standardanhänger: Die doppelte Menge bringt den doppelten Erlös.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Lastenanhänger: 5 ME bringen einen Erlös von 300 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Lastenanhänger: Will Velotec mehr verkaufen, kann der Preis gleich bleiben.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Menge in ME | $0$ | $2$ | $6$ |
|---|---|---|---|
| Erlös in GE | $0$ | $60$ | $180$ |
| Kosten in GE | $50$ | $90$ | $120$ |
| Gewinn in GE | $-50$ | $-30$ | $60$ |

Ein negativer Gewinn ist ein Verlust.

b)

1. Richtig: Der Preis ist bei jeder Menge gleich, z. B. $30\cdot 2=60$ und $30\cdot 4=120$.
2. Richtig: 5 ME werden zum Preis von 60 GE/ME verkauft, $60\cdot 5=300$.
3. Falsch: Für 5 ME statt 3 ME muss der Preis von 80 GE/ME auf 60 GE/ME sinken.
</div>
</section>

<div class="ab-info" markdown="1">
Die **Preis-Absatz-Funktion** $p$ gibt den Preis in GE/ME an, zu dem die Menge $x$ (in ME) verkauft wird. **Erlösfunktion** $E$, **Kostenfunktion** $K$ und **Gewinnfunktion** $G$ geben Beträge in GE an. $K$ hat den Grad 3, ihr konstanter Summand sind die **Fixkosten**. Wie $p$ und $E$ aussehen, bestimmt die Marktform:

| | Angebotspolypol: viele Anbieter | Angebotsmonopol: ein Anbieter |
|---|---|---|
| Preis | konstant (**Marktpreis**) | sinkt mit steigender Menge |
| $p$, z. B. | $p(x)=20$ | $p(x)=-5x+60$ |
| $E$, z. B. | $E(x)=20x$ (Gerade) | $E(x)=-5x^2+60x$ (Parabel) |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Erlös und Preis:** $E(x)=p(x)\cdot x$, umgestellt $p(x)=\frac{E(x)}{x}$
- **Gewinn:** $G(x)=E(x)-K(x)$, umgestellt $E(x)=G(x)+K(x)$ und $K(x)=E(x)-G(x)$
- **Reihenfolge:** Fehlt für die gesuchte Funktion noch $E$, zuerst $E$ aufstellen.
- **Rechnen:** Eingesetzte Terme in Klammern setzen, Klammern auflösen, zusammenfassen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Notiere die Formeln, mit denen du die gesuchte Funktion bestimmst. Manchmal genügt ein Schritt.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:16%">bekannt</th><th style="width:14%">gesucht</th><th style="width:35%">1. Schritt</th><th style="width:35%">2. Schritt</th></tr></thead>
<tbody>
<tr><td style="width:16%">$E$ und $G$</td><td style="width:14%">$K$</td><td></td><td></td></tr>
<tr><td style="width:16%">$K$ und $G$</td><td style="width:14%">$p$</td><td></td><td></td></tr>
<tr><td style="width:16%">$p$ und $G$</td><td style="width:14%">$K$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| bekannt | gesucht | 1. Schritt | 2. Schritt |
|---|---|---|---|
| $E$ und $G$ | $K$ | $K(x)=E(x)-G(x)$ | nicht nötig |
| $K$ und $G$ | $p$ | $E(x)=G(x)+K(x)$ | $p(x)=\frac{E(x)}{x}$ |
| $p$ und $G$ | $K$ | $E(x)=p(x)\cdot x$ | $K(x)=E(x)-G(x)$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für den Lastenanhänger, den nur die Velotec GmbH anbietet, gilt $p(x)=-10x+110$ und $K(x)=0{,}5x^3-5x^2+25x+60$ ($x$ in ME, $p(x)$ in GE/ME, $K(x)$ in GE).

a) Vervollständige die Rechnung.

$$
\begin{align*}
E(x)&=p(x)\cdot x=(\luecke[40mm])\cdot x=\luecke[50mm]\\[1mm]
G(x)&=E(x)-K(x)\\[1mm]
&=\luecke[50mm]-(\luecke[75mm])\\[1mm]
&=\luecke[50mm]\;\luecke[75mm]\\[1mm]
&=\luecke[75mm]
\end{align*}
$$

b) Mit einer Probe findest du Rechenfehler: Berechne $G(4)$ mit deiner Gleichung. Der Wert muss mit $E(4)-K(4)$ übereinstimmen.

$E(4)=\luecke[17mm]\quad K(4)=\luecke[17mm]\quad E(4)-K(4)=\luecke[17mm]\quad G(4)=\luecke[17mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

$$
\begin{align*}
E(x)&=(-10x+110)\cdot x=-10x^2+110x\\
G(x)&=-10x^2+110x-(0{,}5x^3-5x^2+25x+60)\\
&=-10x^2+110x-0{,}5x^3+5x^2-25x-60\\
&=-0{,}5x^3-5x^2+85x-60
\end{align*}
$$

b) $E(4)=-160+440=280$, $K(4)=32-80+100+60=112$, also $E(4)-K(4)=168$.

$G(4)=-32-80+340-60=168$. Die Werte stimmen überein.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="6" data-raum="4,1" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="6" markdown="1">
a)

$$
\begin{align*}
G(x)&=E(x)-K(x)\\
&=43x-(0{,}023x^3-0{,}74x^2+32x+57)\\
&=43x-0{,}023x^3+0{,}74x^2-32x-57\\
&=-0{,}023x^3+0{,}74x^2+11x-57
\end{align*}
$$

b) $p(x)=\frac{E(x)}{x}=\frac{43x}{x}=43$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="5" data-raum="5,1" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Zuerst der Erlös: $E(x)=(-4x+61)\cdot x=-4x^2+61x$. Dann

$$
\begin{align*}
K(x)&=E(x)-G(x)\\
&=-4x^2+61x-(-0{,}087x^3-3{,}1x^2+51{,}9x-78)\\
&=-4x^2+61x+0{,}087x^3+3{,}1x^2-51{,}9x+78\\
&=0{,}087x^3-0{,}9x^2+9{,}1x+78
\end{align*}
$$

b) $E(x)=-4x^2+61x$, siehe a).

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 6" data-zusatz="Woran hätte man an der Gleichung von $G$ ohne weitere Rechnung erkennen können, dass sie nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Von zwei Unternehmen sind nur Kosten- und Gewinnfunktion bekannt ($x$ in ME, Beträge in GE).

<table>
<thead><tr><th>Unternehmen 1</th><th>Unternehmen 2</th></tr></thead>
<tbody>
<tr><td>$K_1(x)=0{,}2x^3-3x^2+20x+40$</td><td>$K_2(x)=0{,}1x^3-2x^2+18x+50$</td></tr>
<tr><td>$G_1(x)=-0{,}2x^3+3x^2+15x-40$</td><td>$G_2(x)=-0{,}1x^3-x^2+42x-50$</td></tr>
</tbody>
</table>

Bestimme jeweils die Preis-Absatz-Funktion und entscheide, ob ein Angebotspolypol oder ein Angebotsmonopol vorliegt.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Unternehmen 1: $E_1(x)=G_1(x)+K_1(x)=35x$, also $p_1(x)=\frac{35x}{x}=35$. Der Preis ist konstant: Angebotspolypol.

Unternehmen 2: $E_2(x)=G_2(x)+K_2(x)=-3x^2+60x$, also $p_2(x)=\frac{-3x^2+60x}{x}=-3x+60$. Der Preis sinkt mit steigender Menge: Angebotsmonopol.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,5,6,8,9" data-titel="Abschlusscheck"></div>
</section>
