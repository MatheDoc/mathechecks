---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Regressionsgerade mit Formeln berechnen"
check_id: analysis__regression__01
gebiet: analysis
lernbereich: regression
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/regression/arbeitsblatt/01-lineare-regression-formeln.html
---

<style>
.ab-inhalt .ab-szenario .graph-auto { height: 62mm; margin-bottom: 0; }
.ab-inhalt .ab-neben { display: flex; gap: 4mm; align-items: center; break-inside: avoid; }
.ab-inhalt .ab-neben .graph-auto { height: 66mm; margin: 0; }
.ab-inhalt .ab-neben table { margin: 0; table-layout: fixed; }
.ab-inhalt .ab-neben tr > :is(th, td) { text-align: center; height: 8.5mm; padding: 0.5mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Online-Shop hat fünf Monate lang unterschiedlich viel Geld für Werbung ausgegeben und jeweils den Umsatz notiert:

| Werbeausgaben $x$ in 1 000 € | $1$ | $2$ | $3$ | $4$ | $5$ |
| Umsatz $y$ in 10 000 € | $2$ | $3{,}5$ | $3$ | $5$ | $5{,}5$ |

Trägt man die Wertepaare als **Datenpunkte** in ein Koordinatensystem ein, entsteht eine **Punktwolke**. Gesucht ist eine lineare Funktion $f(x)=m\cdot x+b$ mit der Steigung $m$ und dem $y$-Achsenabschnitt $b$, die den Zusammenhang möglichst gut beschreibt. Eine solche Funktion zu Daten zu bestimmen, heißt **lineare Regression**.

{% include graph.html
   funktionen='[]'
   punkte='[
    {"x":1,"y":2,"text":"(1 | 2)"},
    {"x":2,"y":3.5,"text":"(2 | 3,5)"},
    {"x":3,"y":3,"text":"(3 | 3)"},
    {"x":4,"y":5,"text":"(4 | 5)"},
    {"x":5,"y":5.5,"text":"(5 | 5,5)"}
   ]'
   xachse="Werbeausgaben x in 1 000 €"
   yachse="Umsatz y in 10 000 €"
   xmin=0 xmax=7 ymin=0 ymax=7
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Bei Werbeausgaben von 4 000 € betrug der Umsatz 50 000 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zu höheren Werbeausgaben gehört in der Tabelle immer ein höherer Umsatz.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Es gibt eine Gerade, die durch alle fünf Punkte verläuft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Gerade, die gut zu den Punkten passt, hat eine positive Steigung.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Zeichne nach Augenmaß eine Gerade ein, die gut zu den Punkten passt. Lies an ihr den Umsatz bei Werbeausgaben von 6 000 € ab: <span class="ab-luecke"></span> €

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Richtig: Zu $x=4$ gehört $y=5$, also $5\cdot 10\,000$ €.
2. Falsch: Von $x=2$ zu $x=3$ sinkt der Umsatz von 35 000 € auf 30 000 €.
3. Falsch: Von Punkt zu Punkt ändert sich $y$ unterschiedlich stark, die Punkte liegen nicht auf einer Geraden.
4. Richtig: Insgesamt wächst der Umsatz mit den Werbeausgaben.

b) Eine passende Gerade steigt und verläuft mitten durch die Punktwolke. An der Stelle $x=6$ liest man etwa $6$ bis $7$ ab, also einen Umsatz von etwa 60 000 € bis 70 000 €.
</div>
</section>

<div class="ab-info" markdown="1">
Für jeden Datenpunkt $(x_i \mid y_i)$ heißt die Differenz $y_i-f(x_i)$ aus gemessenem Wert und Funktionswert **Abweichung** des Punkts von der Geraden. Damit sich positive und negative Abweichungen nicht aufheben, werden sie quadriert. Die beste Gerade ist die mit der kleinsten **Summe der quadrierten Abweichungen**, sie heißt **Regressionsgerade**.

Ihre Koeffizienten liefern die **Regressionsformeln**:

$$
m=\frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2}, \qquad b=\bar{y}-m\cdot\bar{x}
$$

Dabei sind $\bar{x}$ und $\bar{y}$ die Mittelwerte der $x$- und der $y$-Werte, die Differenzen $x_i-\bar{x}$ und $y_i-\bar{y}$ sind die Abweichungen von diesen Mittelwerten. Das Zeichen $\sum$ bedeutet, dass über alle Datenpunkte summiert wird. Die Formel für $b$ ist die umgestellte Gleichung $\bar{y}=m\cdot\bar{x}+b$: Die Regressionsgerade verläuft durch den **Schwerpunkt** $(\bar{x} \mid \bar{y})$ der Daten. Das ist plausibel, denn liefe sie darüber oder darunter vorbei, lägen die Punkte im Mittel auf einer Seite der Geraden.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Jemand hat für den Online-Shop nach Augenmaß die Gerade zu $g(x)=x+1$ gewählt. Das Diagramm zeigt diese Gerade mit den fünf Datenpunkten (Werbeausgaben $x$ in 1 000 €, Umsatz $y$ in 10 000 €).

a) Zeichne die Abweichungen von der Geraden als senkrechte Strecken zwischen Datenpunkt und Gerade ein und vervollständige die Tabelle.

<div class="ab-neben">
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"g(x)", "term":"x+1", "color":"#4363d8", "beschriftung_x":6, "beschriftung_seite":"links"}]'
   punkte='[
    {"x":1,"y":2,"text":"(1 | 2)"},
    {"x":2,"y":3.5,"text":"(2 | 3,5)"},
    {"x":3,"y":3,"text":"(3 | 3)"},
    {"x":4,"y":5,"text":"(4 | 5)"},
    {"x":5,"y":5.5,"text":"(5 | 5,5)"}
   ]'
   xachse="Werbeausgaben x in 1 000 €"
   yachse="Umsatz y in 10 000 €"
   xmin=0 xmax=7 ymin=0 ymax=7
%}
</div>
<table>
<thead><tr><th style="width:11mm">$x_i$</th><th style="width:11mm">$y_i$</th><th style="width:16mm">$g(x_i)$</th><th style="width:22mm">$y_i-g(x_i)$</th><th style="width:26mm">$\big(y_i-g(x_i)\big)^2$</th></tr></thead>
<tbody>
<tr><td>$1$</td><td>$2$</td><td>$2$</td><td>$0$</td><td>$0$</td></tr>
<tr><td>$2$</td><td>$3{,}5$</td><td></td><td></td><td></td></tr>
<tr><td>$3$</td><td>$3$</td><td></td><td></td><td></td></tr>
<tr><td>$4$</td><td>$5$</td><td></td><td></td><td></td></tr>
<tr><td>$5$</td><td>$5{,}5$</td><td></td><td></td><td></td></tr>
</tbody>
</table>
</div>

Summe der quadrierten Abweichungen: <span class="ab-luecke"></span>

b) Bei der Regressionsgeraden beträgt diese Summe $1{,}075$. Die Gerade zu $g$ verläuft durch zwei Datenpunkte, die Regressionsgerade nur durch einen. Welche der beiden Geraden passt besser zu den Daten? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Senkrechte Strecken entstehen an den Stellen $2$, $3$ und $5$, denn die anderen beiden Punkte liegen auf der Geraden.

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $y_i$ | $2$ | $3{,}5$ | $3$ | $5$ | $5{,}5$ |
| $g(x_i)$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| $y_i-g(x_i)$ | $0$ | $0{,}5$ | $-1$ | $0$ | $-0{,}5$ |
| $\big(y_i-g(x_i)\big)^2$ | $0$ | $0{,}25$ | $1$ | $0$ | $0{,}25$ |

Summe der quadrierten Abweichungen: $0+0{,}25+1+0+0{,}25=1{,}5$

b) Die Regressionsgerade passt besser, denn ihre Summe der quadrierten Abweichungen ist kleiner: $1{,}075<1{,}5$. Es kommt nicht darauf an, möglichst viele Punkte genau zu treffen, sondern darauf, dass alle Abweichungen zusammen klein sind.
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Mittelwerte:** Werte addieren und durch ihre Anzahl teilen.
2. **Abweichungstabelle:** Für jeden Datenpunkt die Abweichungen von den Mittelwerten $x_i-\bar{x}$ und $y_i-\bar{y}$ berechnen (jede dieser Zeilen hat die Summe $0$), dann das Produkt der beiden und das Quadrat $(x_i-\bar{x})^2$. Auf Vorzeichen achten.
3. **Steigung $m$:** die letzten beiden Zeilen jeweils addieren und die Summen dividieren.
4. **$y$-Achsenabschnitt $b$:** $m$ und die Mittelwerte einsetzen.
5. **Gleichung** angeben und $\bar{x}$ zur Kontrolle einsetzen: Es muss $\bar{y}$ herauskommen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für den Online-Shop soll die Gleichung der Regressionsgeraden berechnet werden. Die Tabelle enthält die Werbeausgaben $x_i$ in 1 000 € und den Umsatz $y_i$ in 10 000 €. Vervollständige Tabelle und Rechnung.

- Mittelwerte

    $$\bar{x}=\frac{\luecke[50mm]}{\luecke[15mm]}=\luecke[15mm] \qquad \bar{y}=\frac{\luecke[50mm]}{\luecke[15mm]}=\luecke[15mm]$$

- Abweichungen von den Mittelwerten

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $y_i$ | $2$ | $3{,}5$ | $3$ | $5$ | $5{,}5$ |
| $x_i-\bar{x}$ | $-2$ | | | | |
| $y_i-\bar{y}$ | $-1{,}8$ | | | | |
| $(x_i-\bar{x})(y_i-\bar{y})$ | $3{,}6$ | | | | |
| $(x_i-\bar{x})^2$ | $4$ | | | | |
{: .ab-ausfuelltabelle}

- Steigung und $y$-Achsenabschnitt

    $$m=\frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2}=\frac{\luecke[20mm]}{\luecke[20mm]}=\luecke[20mm]$$

    $$b=\bar{y}-m\cdot\bar{x}=\luecke[45mm]=\luecke[20mm]$$

- Regressionsgerade: $\quad f(x)=\luecke[45mm]$

- Kontrolle mit dem Schwerpunkt: $\quad f(\luecke[15mm])=\luecke[45mm]=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Mittelwerte: $\bar{x}=\frac{1+2+3+4+5}{5}=\frac{15}{5}=3$ und $\bar{y}=\frac{2+3{,}5+3+5+5{,}5}{5}=\frac{19}{5}=3{,}8$

| $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|
| $y_i$ | $2$ | $3{,}5$ | $3$ | $5$ | $5{,}5$ |
| $x_i-\bar{x}$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| $y_i-\bar{y}$ | $-1{,}8$ | $-0{,}3$ | $-0{,}8$ | $1{,}2$ | $1{,}7$ |
| $(x_i-\bar{x})(y_i-\bar{y})$ | $3{,}6$ | $0{,}3$ | $0$ | $1{,}2$ | $3{,}4$ |
| $(x_i-\bar{x})^2$ | $4$ | $1$ | $0$ | $1$ | $4$ |

Steigung: $m=\frac{3{,}6+0{,}3+0+1{,}2+3{,}4}{4+1+0+1+4}=\frac{8{,}5}{10}=0{,}85$

$y$-Achsenabschnitt: $b=3{,}8-0{,}85\cdot 3=3{,}8-2{,}55=1{,}25$

Regressionsgerade: $f(x)=0{,}85x+1{,}25$

Kontrolle: $f(3)=0{,}85\cdot 3+1{,}25=3{,}8=\bar{y}$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="18" data-raum="2,2,8,2" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
a) $\bar{x}=\frac{1+2+4+6+7}{5}=\frac{20}{5}=4$

b) $\bar{y}=\frac{8+8{,}5+5+1+0}{5}=\frac{22{,}5}{5}=4{,}5$

c)

| $x_i-\bar{x}$ | $-3$ | $-2$ | $0$ | $2$ | $3$ |
| $y_i-\bar{y}$ | $3{,}5$ | $4$ | $0{,}5$ | $-3{,}5$ | $-4{,}5$ |
| $(x_i-\bar{x})(y_i-\bar{y})$ | $-10{,}5$ | $-8$ | $0$ | $-7$ | $-13{,}5$ |
| $(x_i-\bar{x})^2$ | $9$ | $4$ | $0$ | $4$ | $9$ |

$m=\frac{-10{,}5-8+0-7-13{,}5}{9+4+0+4+9}=\frac{-39}{26}=-1{,}5$

d) $b=4{,}5-(-1{,}5)\cdot 4=4{,}5+6=10{,}5$, also $f(x)=-1{,}5x+10{,}5$. Kontrolle: $f(4)=-1{,}5\cdot 4+10{,}5=4{,}5=\bar{y}$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,4,3" data-titel="Aufgabe 5" data-zusatz="Warum fällt der Fehler bei der Kontrolle mit dem Schwerpunkt nicht auf?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Zu den vier Wertepaaren gehört die Regressionsgerade mit der Gleichung $f(x)=2x+1$. Ein $y$-Wert ist unleserlich.

| $x$ | $0$ | $2$ | $4$ | $6$ |
|---|---|---|---|---|
| $y$ | $2$ | $4$ | ? | $14$ |

a) Bestimme den fehlenden $y$-Wert.

<div class="ab-raum" style="--zeilen:4"></div>

b) Alle vier $y$-Werte werden um $3$ erhöht. Wie lautet die Gleichung der neuen Regressionsgeraden? Begründe mit den Regressionsformeln, ohne die Tabelle neu zu berechnen.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Der Schwerpunkt liegt auf der Regressionsgeraden. Mit $\bar{x}=\frac{0+2+4+6}{4}=3$ ist $\bar{y}=f(3)=2\cdot 3+1=7$. Die Summe der vier $y$-Werte ist also $4\cdot 7=28$, und der fehlende Wert ist $28-2-4-14=8$.

b) Auch der Mittelwert $\bar{y}$ wächst um $3$. Die Differenzen $y_i-\bar{y}$ bleiben deshalb gleich und damit auch die Steigung $m=2$. Der $y$-Achsenabschnitt $b=\bar{y}-m\cdot\bar{x}$ wächst wie $\bar{y}$ um $3$. Die neue Gleichung ist $f(x)=2x+4$ statt $f(x)=2x+1$: Die Gerade ist um $3$ nach oben verschoben.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,6,7,9" data-titel="Abschlusscheck"></div>
</section>
