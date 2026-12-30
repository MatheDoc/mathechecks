---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Regression mit dem GTR und Bestimmtheitsmaß"
check_id: analysis__regression__04
gebiet: analysis
lernbereich: regression
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/regression/arbeitsblatt/04-regression.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Wetterballon steigt auf und misst dabei den Luftdruck in Hektopascal (hPa). Aus den Messwerten soll eine Funktion entstehen, mit der sich der Luftdruck auch für andere Höhen berechnen lässt.

| Höhe $x$ in km | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
|---|---|---|---|---|---|---|
| Luftdruck $y$ in hPa | $1\,013$ | $795$ | $616$ | $472$ | $357$ | $265$ |

{% include graph.html
   funktionen='[]'
   punkte='[{"x":0,"y":1013},{"x":2,"y":795},{"x":4,"y":616},{"x":6,"y":472},{"x":8,"y":357},{"x":10,"y":265}]'
   xachse="Höhe x in km"
   yachse="Luftdruck y in hPa"
   xmin=0 xmax=11 ymin=0 ymax=1100
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Auf je 2 km Höhe sinkt der Luftdruck jedes Mal um etwa denselben Betrag.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>In 5 km Höhe beträgt der Luftdruck ungefähr 540 hPa.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>In 10 km Höhe ist der Luftdruck nur noch etwa ein Viertel so groß wie am Boden.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Falsch: Von 0 km auf 2 km sinkt der Luftdruck um 218 hPa, von 8 km auf 10 km nur um 92 hPa.
2. Richtig: Der Wert liegt zwischen 616 hPa (4 km) und 472 hPa (6 km), etwa in der Mitte.
3. Richtig: $\frac{265}{1\,013}\approx 0{,}26$
</div>
</section>

<div class="ab-info" markdown="1">
Bei einer **Regression** wird zu Datenpunkten eine Funktion bestimmt, die ihren Verlauf möglichst gut beschreibt. Der graphikfähige Taschenrechner (kurz GTR) berechnet die Koeffizienten auf Knopfdruck.

Wie gut die Funktion zu den Daten passt, gibt das **Bestimmtheitsmaß** $R^2$ an. Es liegt zwischen 0 und 1. Ab etwa 0,9 gilt die Anpassung als gut, von 0,7 bis 0,9 als akzeptabel, darunter als schwach.

Welche Funktionsart passt, musst du selbst entscheiden. Den Hinweis gibt der Verlauf der Punkte:

| Regression | Funktionsgleichung | typischer Verlauf der Punkte |
|---|---|---|
| linear | $f(x)=ax+b$ | gleichmäßig steigend oder fallend |
| quadratisch | $f(x)=ax^2+bx+c$ | ein Hoch- oder Tiefpunkt |
| kubisch | $f(x)=ax^3+bx^2+cx+d$ | Wechsel der Krümmung |
| exponentiell | $f(x)=a\cdot e^{bx}$ | Änderung in gleichen Abständen immer um etwa denselben Faktor |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:2mm; margin:1mm 0 3mm; break-inside:avoid" markdown="0">
<div style="text-align:center"><p style="margin:0">Punktwolke 1</p><svg viewBox="0 0 50 42" style="display:block; width:42mm; height:auto; margin:0 auto" font-family="Times New Roman, serif" font-size="4" font-style="italic" text-anchor="middle" role="img" aria-label="Punktwolke 1"><path d="M5 40V2M2 37H48M4.1 4L5 2L5.9 4M46 36.1L48 37L46 37.9" fill="none" stroke="#222" stroke-width="0.35"/><text x="1.8" y="4.5">y</text><text x="47" y="41.5">x</text><g fill="#222"><circle cx="7.1" cy="35.7" r="0.8"/><circle cx="10.5" cy="26.5" r="0.8"/><circle cx="13.4" cy="21.0" r="0.8"/><circle cx="16.8" cy="14.6" r="0.8"/><circle cx="19.7" cy="9.9" r="0.8"/><circle cx="23.1" cy="6.9" r="0.8"/><circle cx="26.0" cy="7.5" r="0.8"/><circle cx="29.4" cy="7.3" r="0.8"/><circle cx="32.3" cy="8.9" r="0.8"/><circle cx="35.7" cy="11.0" r="0.8"/><circle cx="38.6" cy="15.8" r="0.8"/><circle cx="42.0" cy="20.7" r="0.8"/><circle cx="44.9" cy="26.6" r="0.8"/></g></svg></div>
<div style="text-align:center"><p style="margin:0">Punktwolke 2</p><svg viewBox="0 0 50 42" style="display:block; width:42mm; height:auto; margin:0 auto" font-family="Times New Roman, serif" font-size="4" font-style="italic" text-anchor="middle" role="img" aria-label="Punktwolke 2"><path d="M5 40V2M2 37H48M4.1 4L5 2L5.9 4M46 36.1L48 37L46 37.9" fill="none" stroke="#222" stroke-width="0.35"/><text x="1.8" y="4.5">y</text><text x="47" y="41.5">x</text><g fill="#222"><circle cx="7.1" cy="6.8" r="0.8"/><circle cx="10.5" cy="16.9" r="0.8"/><circle cx="13.4" cy="9.0" r="0.8"/><circle cx="16.8" cy="16.9" r="0.8"/><circle cx="19.7" cy="11.6" r="0.8"/><circle cx="23.1" cy="23.9" r="0.8"/><circle cx="26.0" cy="22.3" r="0.8"/><circle cx="29.4" cy="17.0" r="0.8"/><circle cx="32.3" cy="28.4" r="0.8"/><circle cx="35.7" cy="21.8" r="0.8"/><circle cx="38.6" cy="31.0" r="0.8"/><circle cx="42.0" cy="25.7" r="0.8"/><circle cx="44.9" cy="32.6" r="0.8"/></g></svg></div>
<div style="text-align:center"><p style="margin:0">Punktwolke 3</p><svg viewBox="0 0 50 42" style="display:block; width:42mm; height:auto; margin:0 auto" font-family="Times New Roman, serif" font-size="4" font-style="italic" text-anchor="middle" role="img" aria-label="Punktwolke 3"><path d="M5 40V2M2 37H48M4.1 4L5 2L5.9 4M46 36.1L48 37L46 37.9" fill="none" stroke="#222" stroke-width="0.35"/><text x="1.8" y="4.5">y</text><text x="47" y="41.5">x</text><g fill="#222"><circle cx="7.1" cy="33.7" r="0.8"/><circle cx="10.5" cy="27.8" r="0.8"/><circle cx="13.4" cy="24.9" r="0.8"/><circle cx="16.8" cy="21.7" r="0.8"/><circle cx="19.7" cy="21.3" r="0.8"/><circle cx="23.1" cy="20.6" r="0.8"/><circle cx="26.0" cy="20.6" r="0.8"/><circle cx="29.4" cy="19.2" r="0.8"/><circle cx="32.3" cy="18.8" r="0.8"/><circle cx="35.7" cy="18.1" r="0.8"/><circle cx="38.6" cy="16.2" r="0.8"/><circle cx="42.0" cy="11.3" r="0.8"/><circle cx="44.9" cy="6.0" r="0.8"/></g></svg></div>
<div style="text-align:center"><p style="margin:0">Punktwolke 4</p><svg viewBox="0 0 50 42" style="display:block; width:42mm; height:auto; margin:0 auto" font-family="Times New Roman, serif" font-size="4" font-style="italic" text-anchor="middle" role="img" aria-label="Punktwolke 4"><path d="M5 40V2M2 37H48M4.1 4L5 2L5.9 4M46 36.1L48 37L46 37.9" fill="none" stroke="#222" stroke-width="0.35"/><text x="1.8" y="4.5">y</text><text x="47" y="41.5">x</text><g fill="#222"><circle cx="7.1" cy="35.2" r="0.8"/><circle cx="10.5" cy="34.7" r="0.8"/><circle cx="13.4" cy="34.2" r="0.8"/><circle cx="16.8" cy="33.4" r="0.8"/><circle cx="19.7" cy="32.3" r="0.8"/><circle cx="23.1" cy="31.0" r="0.8"/><circle cx="26.0" cy="30.1" r="0.8"/><circle cx="29.4" cy="28.0" r="0.8"/><circle cx="32.3" cy="26.0" r="0.8"/><circle cx="35.7" cy="22.4" r="0.8"/><circle cx="38.6" cy="19.6" r="0.8"/><circle cx="42.0" cy="13.7" r="0.8"/><circle cx="44.9" cy="7.5" r="0.8"/></g></svg></div>
</div>

a) Welche Regressionsart passt am besten? Verwende jede Art einmal.

| Punktwolke | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Regressionsart | | | | |
{: .ab-ausfuelltabelle}

b) Mit der passenden Funktion ist $R^2$ bei drei Punktwolken größer als 0,95, bei einer nur etwa 0,74. Bei welcher? Woran erkennst du das?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Punktwolke | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Regressionsart | quadratisch | linear | kubisch | exponentiell |

b) Bei Punktwolke 2. Die Punkte streuen deutlich um die Gerade, bei den anderen liegen sie dicht an einer Kurve.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Daten eingeben:** $x$-Werte in die erste Liste, $y$-Werte in die zweite.
2. **Regressionsart wählen:** Punkte anzeigen lassen und ihren Verlauf beurteilen.
3. **Funktion notieren:** Koeffizienten mit der angezeigten Gleichung zuordnen, Vorzeichen übernehmen. Bei der Geraden nennen viele GTR die Steigung $a$ statt $m$.
4. **Anpassung beurteilen:** $R^2$ ablesen. Manche GTR zeigen es als $r^2$ an, verwechsle es nicht mit $r$. Danach prüfen, ob der Verlauf des Graphen zum Sachzusammenhang passt, denn $R^2$ berücksichtigt nur die vorhandenen Daten.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="14" data-raum="0,0,0" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
a) Der GTR zeigt $a\approx 0{,}57$, $b\approx -5{,}35$, $c\approx 13{,}55$ und $d\approx 50{,}55$, also $f(x)=0{,}57x^3-5{,}35x^2+13{,}55x+50{,}55$.

b) $R^2=0{,}743$

c) Der Wert liegt zwischen $0{,}7$ und $0{,}9$: Die Anpassung ist akzeptabel.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Der Wetterballon hat in der Höhe $x$ (in km) den Luftdruck $y$ (in hPa) gemessen:

| Höhe $x$ in km | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
|---|---|---|---|---|---|---|
| Luftdruck $y$ in hPa | $1\,013$ | $795$ | $616$ | $472$ | $357$ | $265$ |

a) Gib die Daten in den GTR ein und ergänze die Tabelle. Runde $R^2$ auf vier Nachkommastellen, den Koeffizienten im Exponenten auf drei und alle anderen auf zwei.

<table>
<thead><tr><th style="width:28mm">Regression</th><th>Funktionsgleichung</th><th style="width:32mm">$R^2$</th></tr></thead>
<tbody>
<tr><td>linear</td><td>$f(x)=-74{,}26x+957{,}62$</td><td>$0{,}9762$</td></tr>
<tr style="height:13mm"><td>quadratisch</td><td>$g(x)=\luecke[20mm]\,x^2\;\luecke[25mm]\,x\;\luecke[27mm]$</td><td></td></tr>
<tr style="height:13mm"><td>exponentiell</td><td>$h(x)=\luecke[27mm]\cdot e^{bx}\;$ mit $\;b=\luecke[22mm]$</td><td></td></tr>
</tbody>
</table>

b) Berechne mit $g$ und mit $h$ den Luftdruck in 20 km Höhe. Verwende die gerundeten Koeffizienten.

<div class="ab-raum" style="--zeilen:3"></div>

c) In 20 km Höhe misst der Ballon tatsächlich etwa 55 hPa. Welche der beiden Funktionen eignet sich für Höhen über 10 km? Begründe mit dem Verlauf der Graphen und vergleiche mit $R^2$.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a)

| Regression | Funktionsgleichung | $R^2$ |
|---|---|---|
| quadratisch | $g(x)=3{,}96x^2-113{,}81x+1\,010{,}36$ | $0{,}9999$ |
| exponentiell | $h(x)=1\,035{,}12\cdot e^{-0{,}134x}$ | $0{,}9987$ |

Manche Geräte rechnen bei der exponentiellen Regression etwas anders und liefern $h(x)=1\,021{,}50\cdot e^{-0{,}130x}$ mit $R^2=0{,}9990$. In b) sind es dann rund 76 hPa.

b)

$$\begin{aligned}
g(20)&=3{,}96\cdot 20^2-113{,}81\cdot 20+1\,010{,}36=318{,}16\\
h(20)&=1\,035{,}12\cdot e^{-0{,}134\cdot 20}\approx 70{,}97
\end{aligned}$$

Nach $g$ sind es rund 318 hPa, nach $h$ rund 71 hPa.

c) Die exponentielle Funktion $h$. Ihr Wert von 71 hPa liegt nahe am Messwert 55 hPa, der Wert 318 hPa weit darüber. Der Graph von $h$ fällt immer weiter und nähert sich der $x$-Achse, wie es für den Luftdruck sinnvoll ist. Der Graph von $g$ ist eine nach oben geöffnete Parabel und steigt ab etwa 14 km wieder, der Luftdruck nimmt mit der Höhe aber nicht zu. Dass $g$ das größere $R^2$ hat, ändert daran nichts: $R^2$ bewertet nur die Messwerte von 0 km bis 10 km.

{% include graph.html
   funktionen='[{"name":"g(x)", "term":"3.96*x^2-113.81*x+1010.36", "color":"#4363d8", "beschriftung_x":19, "beschriftung_seite":"links"},{"name":"h(x)", "term":"1035.12*exp(-0.134*x)", "color":"#e6194b", "beschriftung_x":17, "beschriftung_seite":"unten"}]'
   punkte='[{"x":0,"y":1013},{"x":2,"y":795},{"x":4,"y":616},{"x":6,"y":472},{"x":8,"y":357},{"x":10,"y":265}]'
   xachse="Höhe x in km"
   yachse="Luftdruck y in hPa"
   xmin=0 xmax=21 ymin=0 ymax=1100
%}

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,3,2" data-titel="Aufgabe 5" data-zusatz="Welche Fläche liefert die lineare Funktion für den Beginn der Messung ($x=0$)? Was fällt dir auf?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Die quadratische Regression zu den Punkten $(1 \mid 2)$, $(2 \mid 4)$ und $(4 \mid 5)$ ergibt $R^2=1$.

a) Erkläre, warum das kein Beleg für einen quadratischen Zusammenhang ist.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bei $x=3$ kommt ein vierter Punkt hinzu. Welchen $y$-Wert muss er haben, damit $R^2=1$ bleibt?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Eine quadratische Funktion hat drei Koeffizienten. Durch drei Punkte mit verschiedenen $x$-Werten lässt sich deshalb immer eine passende Funktion $f(x)=ax^2+bx+c$ legen, die alle drei genau trifft. $R^2=1$ ergibt sich also unabhängig davon, welcher Zusammenhang wirklich besteht. Erst weitere Punkte können das Modell prüfen.

b) Der GTR liefert $f(x)=-0{,}5x^2+3{,}5x-1$. Der vierte Punkt muss auf diesem Graphen liegen: $f(3)=-0{,}5\cdot 3^2+3{,}5\cdot 3-1=5$. Gesucht ist also $y=5$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,6,7,8" data-titel="Abschlusscheck"></div>
</section>
