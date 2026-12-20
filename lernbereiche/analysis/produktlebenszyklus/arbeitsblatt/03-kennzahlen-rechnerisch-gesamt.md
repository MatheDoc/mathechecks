---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kennzahlen des Produktlebenszyklus berechnen"
check_id: analysis__produktlebenszyklus__03
gebiet: analysis
lernbereich: produktlebenszyklus
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/produktlebenszyklus/arbeitsblatt/03-kennzahlen-rechnerisch-gesamt.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller bringt eine neue Spielkonsole auf den Markt. Die Marketingabteilung erwartet den monatlichen Absatz

$$
a(t)=(t^2+t-4)e^{-0{,}25t}+4
$$

Dabei ist $t$ die Zeit in Monaten seit der Markteinführung und $a(t)$ der Absatz in Mengeneinheiten pro Monat (ME/Monat); 1 ME entspricht 1 000 Konsolen. Mit Produkt- und Kettenregel erhält man die Ableitungen

$$
\begin{align*}
a'(t)&=(-0{,}25t^2+1{,}75t+2)e^{-0{,}25t}\\
a^{\prime\prime}(t)&=(0{,}0625t^2-0{,}9375t+1{,}25)e^{-0{,}25t}
\end{align*}
$$

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":24, "beschriftung_seite":"oben"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=30
   ymin=0
   ymax=14
   xdtick=3
   ydtick=2
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Aus der Kurvendiskussion kennst du die Ansätze für besondere Punkte eines Graphen. Verbinde jedes Merkmal des Graphen von $a$ mit seinem Ansatz.

<table class="ab-zuordnung">
<tr><td>Schnittpunkt mit der $y$-Achse&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$a^{\prime\prime}(t)=0$</td></tr>
<tr><td>Hochpunkt&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\lim\limits_{t\to\infty} a(t)$</td></tr>
<tr><td>Wendepunkte&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$a(t)=12$</td></tr>
<tr><td>Schnittpunkte mit der Geraden $y=12$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$a(0)$ berechnen</td></tr>
<tr><td>waagrechte Asymptote&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$a'(t)=0$</td></tr>
</table>

b) Berechne $a(0)$ und erkläre, was das Ergebnis für die Spielkonsole bedeutet.

<div class="ab-raum" style="--zeilen:2"></div>

c) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für große $t$ wird der Klammerterm $t^2+t-4$ immer größer. Also wächst auch der monatliche Absatz $a(t)$ immer weiter.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Merkmal des Graphen | Ansatz |
|---|---|
| Schnittpunkt mit der $y$-Achse | $a(0)$ berechnen |
| Hochpunkt | $a'(t)=0$ |
| Wendepunkte | $a^{\prime\prime}(t)=0$ |
| Schnittpunkte mit der Geraden $y=12$ | $a(t)=12$ |
| waagrechte Asymptote | $\lim\limits_{t\to\infty} a(t)$ |

b) $a(0)=(0+0-4)\cdot e^{0}+4=-4+4=0$. Bei der Markteinführung werden noch keine Konsolen verkauft.

c) Falsch: Der Graph zeigt, dass der Absatz nach dem Hochpunkt wieder sinkt. Der Faktor $e^{-0{,}25t}$ geht schneller gegen 0, als der Klammerterm wächst; langfristig nähert sich der Absatz dem Summanden 4 ME/Monat.
</div>
</section>

<div class="ab-info" markdown="1">
Am Graphen lassen sich die Kennzahlen nur ungefähr ablesen. Genau berechnet man sie mit $a$, $a'$ und $a^{\prime\prime}$; die Ableitungen sind in Aufgaben meist gegeben. Produktlebenszyklusfunktionen haben meist die Form

$$
a(t)=p(t)\cdot e^{-ct}+d \qquad (c>0,\ d\ge 0)
$$

mit einem Polynom $p$. Weil $e^{-ct}>0$ für alle $t$ gilt, ist ein Produkt $p(t)\cdot e^{-ct}$ genau dann null, wenn $p(t)=0$ ist, und es hat stets dasselbe Vorzeichen wie $p(t)$. Bei $a'$ und $a^{\prime\prime}$ entscheidet also allein der Klammerterm über Nullstellen und Vorzeichenwechsel. Für große $t$ geht $e^{-ct}$ schneller gegen 0, als jedes Polynom wächst; deshalb gilt $p(t)\cdot e^{-ct}\to 0$, und vom Absatz bleibt langfristig nur der Summand $d$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Absatz bei der Markteinführung:** $a(0)$ berechnen, dabei $e^0=1$.
- **Höchster Absatz:** $a'(t)=0$ lösen, Kandidaten außerhalb des Zeitraums verwerfen, Vorzeichenwechsel von $+$ nach $-$ prüfen (oder $a^{\prime\prime}(t)<0$). Die Höhe ist der Wert von $a$ an dieser Stelle.
- **Stärkster Anstieg bzw. Rückgang:** $a^{\prime\prime}(t)=0$ lösen, Vorzeichenwechsel prüfen, die Randstelle $t=0$ immer mitprüfen. Die Stärke ist der Wert von $a'$.
- **Änderungsrate zum Zeitpunkt $t_0$:** $a'(t_0)$ in ME/Monat pro Monat.
- **Ende des Zyklus:** $\lim\limits_{t\to\infty} a(t)$ berechnen. Bei $d=0$ und einer positiven Nullstelle $T$ von $p$: Marktaustritt nach $T$ Monaten; das Modell gilt nur bis $t=T$, spätere Kandidaten entfallen.
- **Zeitraum mit einem Absatz über $s$:** $a(t)=s$ mit dem Rechner lösen; dazwischen liegt der Absatz über $s$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der monatliche Absatz der Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat) mit

$$
\begin{align*}
a'(t)&=(-0{,}25t^2+1{,}75t+2)e^{-0{,}25t}\\
a^{\prime\prime}(t)&=(0{,}0625t^2-0{,}9375t+1{,}25)e^{-0{,}25t}
\end{align*}
$$

Vervollständige die Rechnung. Runde auf zwei Nachkommastellen.

a) **Zeitpunkt und Höhe des höchsten Absatzes**

Notwendige Bedingung $a'(t)=0$. Da $e^{-0{,}25t}\neq 0$, genügt es, den Klammerterm null zu setzen:

$$
-0{,}25t^2+1{,}75t+2=0 \quad\Leftrightarrow\quad t_1=\luecke[15mm] \quad t_2=\luecke[15mm]
$$

Die Lösung $t_1$ entfällt, weil <span class="ab-luecke" style="width:80mm"></span>.

Hinreichende Bedingung: Der Klammerterm wechselt bei $t_2$ das Vorzeichen von $\luecke[15mm]$ nach $\luecke[15mm]$. Also liegt ein Maximum vor:

$$
a(\luecke[15mm])=\luecke[15mm]\cdot e^{-2}+4\approx\luecke[20mm] \text{ ME/Monat}
$$

b) **Stärkster Anstieg und stärkster Rückgang**

Notwendige Bedingung $a^{\prime\prime}(t)=0$:

$$
\luecke[50mm]=0 \quad\Leftrightarrow\quad t_1\approx\luecke[15mm] \quad t_2\approx\luecke[15mm]
$$

Der Klammerterm wechselt bei $t_1$ das Vorzeichen von $\luecke[15mm]$ nach $\luecke[15mm]$, also hat $a'$ dort ein <span class="ab-luecke"></span>. Bei $t_2$ wechselt er von $\luecke[15mm]$ nach $\luecke[15mm]$, also hat $a'$ dort ein <span class="ab-luecke"></span>.

Randstelle: $a'(0)=\luecke[15mm]$ ist kleiner als $a'(t_1)\approx 2{,}79$.

Ergänze die Antwortsätze.

Nach <span class="ab-luecke"></span> Monaten steigt der Absatz am stärksten, um ca. 2,79 ME/Monat pro Monat. Nach <span class="ab-luecke"></span> Monaten geht er am stärksten zurück, um ca. <span class="ab-luecke"></span> ME/Monat pro Monat.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $-0{,}25t^2+1{,}75t+2=0 \Leftrightarrow t_1=-1,\ t_2=8$. Die Lösung $t_1=-1$ entfällt, weil sie vor der Markteinführung liegt. Der Klammerterm wechselt bei $t=8$ von $+$ nach $-$, also liegt ein Maximum vor:

$$
a(8)=68\cdot e^{-2}+4\approx 13{,}20 \text{ ME/Monat}
$$

Nach 8 Monaten wird mit ca. 13,20 ME/Monat der höchste Absatz erreicht.

b) $0{,}0625t^2-0{,}9375t+1{,}25=0 \Leftrightarrow t_1\approx 1{,}48,\ t_2\approx 13{,}52$. Bei $t_1$ wechselt der Klammerterm von $+$ nach $-$, $a'$ hat dort ein Maximum; bei $t_2$ von $-$ nach $+$, $a'$ hat dort ein Minimum. $a'(0)=2$ ist kleiner als $a'(1{,}48)\approx 2{,}79$, der Rand liefert also keinen stärkeren Anstieg.

Nach ca. 1,48 Monaten steigt der Absatz am stärksten, um ca. 2,79 ME/Monat pro Monat. Nach ca. 13,52 Monaten geht er am stärksten zurück, um ca. 0,68 ME/Monat pro Monat ($a'(13{,}52)\approx -0{,}68$).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="13" data-raum="1,4,2,2,2,1,4,2" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
a) $a(0)=6{,}5$ ME/Monat

b) $a'(t)=0 \Leftrightarrow t(-0{,}48t+3{,}2)=0 \Leftrightarrow t=0$ oder $t\approx 6{,}67$. Bei $t\approx 6{,}67$ wechselt der Klammerterm von $+$ nach $-$ (Maximum). $a(6{,}67)\approx 16{,}12$ ME/Monat

c) $a(t)=10 \Rightarrow t_1\approx 1{,}99,\ t_2\approx 15{,}78$: Der Absatz liegt für $1{,}99<t<15{,}78$ über 10 ME/Monat.

d) $1{,}6t^2e^{-0{,}3t}\to 0$, also $\lim\limits_{t\to\infty} a(t)=6{,}5$: Der Absatz nähert sich langfristig 6,5 ME/Monat, kein Marktaustritt.

e) $a'(6{,}3)\approx 0{,}17$ ME/Monat pro Monat

f) nach ca. 6,67 Monaten (siehe b)

g) $a^{\prime\prime}(t)=0 \Leftrightarrow 0{,}144t^2-1{,}92t+3{,}2=0 \Leftrightarrow t_1\approx 1{,}95,\ t_2\approx 11{,}38$. Bei $t_2$ wechselt der Klammerterm von $-$ nach $+$, $a'$ hat dort ein Minimum: $a'(11{,}38)\approx -0{,}85$. Stärkster Rückgang nach ca. 11,38 Monaten.

h) Bei $t_1\approx 1{,}95$ wechselt der Klammerterm von $+$ nach $-$, $a'$ hat dort ein Maximum: $a'(1{,}95)\approx 2{,}46$, größer als $a'(0)=0$. Stärkster Anstieg nach ca. 1,95 Monaten.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="18" data-raum="4,1,3,2,2,4,1,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
a) $a^{\prime\prime}(t)=0 \Leftrightarrow -0{,}475t^2+9{,}975t-28{,}5=0 \Leftrightarrow t_1\approx 3{,}41,\ t_2\approx 17{,}59$; $t_2$ liegt nach dem Marktaustritt (siehe c) und entfällt. Bei $t_1$ wechselt der Klammerterm von $-$ nach $+$, $a'$ hat dort ein Minimum: $a'(3{,}41)\approx -3{,}51$, kleiner als $a'(13)\approx -0{,}04$ am Rand. Stärkster Rückgang nach ca. 3,41 Monaten.

b) $a(0)=0$ ME/Monat

c) $d=0$ und $t(-1{,}9t+24{,}7)=0 \Leftrightarrow t=0$ oder $t=13$: Das Produkt wird nach 13 Monaten vom Markt genommen.

d) $a'(9{,}9)\approx -0{,}30$ ME/Monat pro Monat

e) $a(t)=6 \Rightarrow t_1\approx 0{,}29,\ t_2\approx 5{,}09$: Der Absatz liegt für $0{,}29<t<5{,}09$ über 6 ME/Monat.

f) $a'(t)=0 \Leftrightarrow 0{,}95t^2-16{,}15t+24{,}7=0 \Leftrightarrow t_1\approx 1{,}70,\ t_2\approx 15{,}30$; $t_2$ liegt nach dem Marktaustritt und entfällt. Bei $t_1$ wechselt der Klammerterm von $+$ nach $-$ (Maximum): nach ca. 1,70 Monaten.

g) $a(1{,}70)\approx 15{,}60$ ME/Monat

h) Für $0\le t<3{,}41$ ist $a^{\prime\prime}(t)<0$, $a'$ fällt von Anfang an. Der stärkste Anstieg liegt am Rand, bei der Markteinführung: $a'(0)=24{,}7$ ME/Monat pro Monat.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,3" data-titel="Aufgabe 5" data-zusatz="Begründe ohne Rechnung: Wenn der Absatz bei der Markteinführung steigt, gibt es immer einen Zeitpunkt des stärksten Anstiegs."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Eine Werbeagentur modelliert den monatlichen Absatz eines neuen Produkts mit

$$
a(t)=(mt+6)e^{-0{,}2t}+2 \qquad a'(t)=(m-1{,}2-0{,}2mt)e^{-0{,}2t}
$$

($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat). Der Parameter $m>0$ hängt vom Werbebudget ab.

a) Zeige: Für $m>1{,}2$ ist der Absatz nach $t=5-\frac{6}{m}$ Monaten am höchsten.

<div class="ab-raum" style="--zeilen:4"></div>

b) Die Agentur verspricht: „Mit genügend Werbung erreicht der Absatz erst nach einem halben Jahr seinen höchsten Wert.“ Nimm Stellung.

<div class="ab-raum" style="--zeilen:3"></div>

c) Untersuche, wann der Absatz für $m\le 1{,}2$ am höchsten ist, und gib den höchsten Absatz an.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Da $e^{-0{,}2t}\neq 0$: $m-1{,}2-0{,}2mt=0 \Leftrightarrow t=\frac{m-1{,}2}{0{,}2m}=5-\frac{6}{m}$. Für $m>1{,}2$ ist diese Stelle positiv. Der Klammerterm $m-1{,}2-0{,}2mt$ fällt (Steigung $-0{,}2m<0$) und wechselt dort das Vorzeichen von $+$ nach $-$: Maximum.

b) Das Versprechen ist falsch. Wegen $\frac{6}{m}>0$ ist $5-\frac{6}{m}<5$: Der höchste Absatz liegt immer vor Ablauf von fünf Monaten, also vor einem halben Jahr, auch bei sehr großem $m$.

c) Für $m\le 1{,}2$ ist der Klammerterm $m-1{,}2-0{,}2mt$ für alle $t>0$ negativ, der Absatz sinkt also von Anfang an. Der höchste Absatz liegt am Rand, bei der Markteinführung: $a(0)=6+2=8$ ME/Monat.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an. $u(t)$ ist der jährliche Umsatz, $a(t)$ der monatliche Absatz eines Produkts nach $t$ Jahren bzw. Monaten.

<div data-ab-test="1,2,3,7,9" data-titel="Abschlusscheck"></div>
</section>
