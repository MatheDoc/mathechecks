---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Ertragsgesetzlichen Kostenverlauf prüfen"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__01
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/01-nachweis.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Fahrradanhänger her und bringt einen neuen Kinderanhänger auf den Markt. Gerechnet wird in Mengeneinheiten (ME) und Geldeinheiten (GE). Das Controlling beschreibt die Gesamtkosten durch

$$K(x)=0{,}2x^3-3x^2+18x+50 \qquad (x \text{ in ME},\ K(x) \text{ in GE}).$$

Kosten, die auch ohne Produktion anfallen, z. B. Miete und Gehälter, heißen **Fixkosten**. Steigen die Kosten bei wachsender Menge immer langsamer, ist der Kostenanstieg **degressiv**; steigen sie immer schneller, ist er **progressiv**.

{% include graph.html
   funktionen='[{"name":"K(x)", "term":"0.2*x^3-3*x^2+18*x+50", "beschriftung_x":11.5, "beschriftung_seite":"links"}]'
   xachse="Menge x in ME" yachse="Kosten in GE"
   xmin=0 xmax=13 ymin=0 ymax=220 xdtick=1 ydtick=20
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Die Fixkosten betragen 50 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Zwischen 0 ME und 4 ME ist der Kostenanstieg progressiv.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>10 ME kosten doppelt so viel wie 5 ME.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Bei 5 ME sind die Gesamtkosten am geringsten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>An einer Wendestelle von $K$ gilt $K^{\prime\prime}(x)=0$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $K(0)=50$.
2. Falsch: Der Graph wird dort immer flacher, der Kostenanstieg ist degressiv.
3. Falsch: $K(5)=90$ und $K(10)=130$. Das Doppelte wären 180 GE.
4. Falsch: Am geringsten sind die Gesamtkosten ohne Produktion. Bei 5 ME ist der Kosten*anstieg* am geringsten.
5. Richtig: Dort wechselt der Graph die Krümmung.
</div>
</section>

<div class="ab-info" markdown="1">
Bei vielen Betrieben steigen die Kosten zunächst degressiv, weil sich die Maschinen besser auslasten lassen, und später progressiv, etwa durch Überstunden und Verschleiß. Diesen Verlauf nennt man **ertragsgesetzlich**. Eine Funktion $K$ beschreibt ihn, wenn sie vier Kriterien erfüllt:

- **Funktionsart:** $K$ ist ganzrational dritten Grades, $K(x)=ax^3+bx^2+cx+d$ mit $a>0$.
- **Fixkosten:** Der $y$-Achsenabschnitt ist positiv. Ohne Produktion fallen Kosten an.
- **Monotonie:** $K$ ist monoton wachsend. Mehr Produktion kostet nie weniger.
- **Wendestelle:** Die Wendestelle $x_w$ ist positiv. Dort geht der degressive in den progressiven Kostenanstieg über.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Diagramm zeigt die Graphen von drei Funktionen dritten Grades mit positivem Leitkoeffizienten ($x$ in ME, $y$ in GE). Keine beschreibt einen ertragsgesetzlichen Kostenverlauf. Gib jeweils das verletzte Kriterium an und beschreibe, woran du es am Graphen erkennst.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.2*x^3-3*x^2+18*x-40", "color":"#4363d8", "beschriftung_x":1.6, "beschriftung_seite":"unten"},{"name":"g(x)", "term":"0.5*x^3-6*x^2+18*x+60", "color":"#e6194b", "beschriftung_x":1.5, "beschriftung_seite":"oben"},{"name":"h(x)", "term":"0.1*x^3+0.6*x^2+4*x+20", "color":"#3cb44b", "beschriftung_x":8.5, "beschriftung_seite":"links"}]'
   xachse="Menge x in ME" yachse="Betrag y in GE"
   xmin=0 xmax=10 ymin=-60 ymax=220 xdtick=1 ydtick=20
%}

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:14%">Funktion</th><th style="width:28%">verletztes Kriterium</th><th style="width:58%">Woran erkennst du es am Graphen?</th></tr></thead>
<tbody>
<tr><td style="width:14%; height:16mm">$f$</td><td></td><td></td></tr>
<tr><td style="width:14%; height:16mm">$g$</td><td></td><td></td></tr>
<tr><td style="width:14%; height:16mm">$h$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Funktion | verletztes Kriterium | Beobachtung am Graphen |
|---|---|---|
| $f$ | Fixkosten | Der Graph schneidet die $y$-Achse bei $-40$, also unterhalb des Ursprungs. |
| $g$ | Monotonie | Der Graph fällt zwischen 2 ME und 6 ME. |
| $h$ | Wendestelle | Der Graph wird von Anfang an immer steiler, es gibt keinen degressiven Anstieg. |

</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ablesen:** Grad 3? Vorzeichen von $a$ und von $K(0)=d$?
2. **Monotonie:** $K'(x)=0$ mit der $pq$-Formel lösen. Der Term unter der Wurzel entscheidet: Ist er negativ oder null, wächst $K$ monoton. Ist er positiv, hat $K$ zwei Extremstellen, und das Kriterium ist verletzt.
3. **Wendestelle:** $K^{\prime\prime}(x)=0$ lösen und das Vorzeichen der Lösung prüfen. Bei Grad 3 ist sie immer eine Wendestelle, denn $K^{\prime\prime\prime}(x)=6a\neq 0$.
4. **Urteil:** Ein verletztes Kriterium genügt für „nicht ertragsgesetzlich“. Für „ertragsgesetzlich“ müssen alle vier nachgewiesen sein.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Bei fünf ganzrationalen Funktionen dritten Grades mit positivem Leitkoeffizienten wurde jeweils ein Kriterium untersucht.

a) Verbinde jedes Ergebnis mit seiner Bedeutung für die Kosten.

<table class="ab-zuordnung">
<tr><td style="white-space:nowrap">(1) $K(0)=-20$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$K$ wächst monoton mit einem Sattelpunkt.</td></tr>
<tr><td style="white-space:nowrap">(2) $K^{\prime\prime}(x)=0$ ergibt $x=-2$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Kosten fallen in einem Bereich.</td></tr>
<tr><td style="white-space:nowrap">(3) $K'(x)=0$ ergibt $x_{1,2}=7\pm\sqrt{9}$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Die Fixkosten sind negativ.</td></tr>
<tr><td style="white-space:nowrap">(4) $K'(x)=0$ ergibt $x_{1,2}=3\pm\sqrt{-2}$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;Der degressive Kostenanstieg fehlt.</td></tr>
<tr><td style="white-space:nowrap">(5) $K'(x)=0$ ergibt $x_{1,2}=6\pm\sqrt{0}$&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$K$ wächst monoton ohne Extremstellen.</td></tr>
</table>

b) Welche der Ergebnisse (1) bis (5) schließen einen ertragsgesetzlichen Verlauf aus? <span class="ab-luecke" style="min-width:45mm"></span>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a)

- (1) Die Fixkosten sind negativ.
- (2) Der degressive Kostenanstieg fehlt: Die Wendestelle ist negativ, für $x\geq 0$ gibt es keine degressive Phase.
- (3) Die Kosten fallen in einem Bereich, nämlich zwischen den Extremstellen $x_1=4$ und $x_2=10$.
- (4) $K$ hat keine Extremstellen und wächst monoton.
- (5) $K$ hat einen Sattelpunkt bei $x=6$ und wächst monoton.

b) (1), (2) und (3). Bei (4) und (5) ist das Kriterium Monotonie erfüllt, die übrigen Kriterien müssen noch geprüft werden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Die Velotec GmbH beschreibt die Gesamtkosten des neuen Kinderanhängers durch $K(x)=0{,}2x^3-3x^2+18x+50$ ($x$ in ME, $K(x)$ in GE). Prüfe rechnerisch, ob der Kostenverlauf ertragsgesetzlich ist.

a) Ergänze die Rechnung und kreuze an.

**Funktionsart und Fixkosten:** Der Grad ist $\luecke[15mm]$, $a=\luecke[15mm]$ und $K(0)=\luecke[15mm]$.

**Monotonie:** Die Ableitung ist $K'(x)=\luecke[50mm]$.

$$
\begin{align*}
\luecke[50mm]&=0\quad |:\luecke[15mm]\\
x^2-\luecke[15mm]\,x+\luecke[15mm]&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\luecke[15mm]\pm\sqrt{\luecke[25mm]}
\end{align*}
$$

Der Term unter der Wurzel ist &nbsp;<span class="ab-kreuz"></span> positiv &nbsp;&nbsp;<span class="ab-kreuz"></span> null &nbsp;&nbsp;<span class="ab-kreuz"></span> negativ. $K$ wächst monoton: &nbsp;<span class="ab-kreuz"></span> ja &nbsp;&nbsp;<span class="ab-kreuz"></span> nein.

**Wendestelle:** Aus $K^{\prime\prime}(x)=\luecke[30mm]=0$ folgt $x_w=\luecke[15mm]$.

b) Formuliere das Urteil und deute die Wendestelle im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Der Grad ist $3$, $a=0{,}2>0$ und $K(0)=50>0$.

$$
\begin{align*}
K'(x)=0{,}6x^2-6x+18&=0\quad |:(0{,}6)\\
x^2-10x+30&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=5\pm\sqrt{25-30}=5\pm\sqrt{-5}
\end{align*}
$$

Der Term unter der Wurzel ist negativ, also hat $K$ keine Extremstellen. Wegen $a>0$ wächst $K$ monoton: ja.

$K^{\prime\prime}(x)=1{,}2x-6=0$ ergibt $x_w=5>0$. Wegen $K^{\prime\prime\prime}(x)=1{,}2\neq 0$ ist $5$ eine Wendestelle.

b) Alle vier Kriterien sind erfüllt, der Kostenverlauf ist ertragsgesetzlich. Bis 5 ME steigen die Kosten degressiv, ab 5 ME progressiv.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="7" data-raum="6" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
Grad 3, $a=2>0$ und $K(0)=15>0$.

Monotonie:

$$
\begin{align*}
K'(x)=6x^2-18x+6&=0\quad |:6\\
x^2-3x+1&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=1{,}5\pm\sqrt{2{,}25-1}=1{,}5\pm\sqrt{1{,}25}
\end{align*}
$$

Der Term unter der Wurzel ist positiv, $K$ hat die Extremstellen $x_1\approx 0{,}38$ und $x_2\approx 2{,}62$ und fällt dazwischen.

**Nicht ertragsgesetzlich: Es liegen Extremstellen vor.** Die Wendestelle $x_w=1{,}5$ ist zwar positiv, das genügt aber nicht.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="9" data-raum="7" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="9" markdown="1">
Grad 3, $a=2>0$ und $K(0)=15>0$.

Monotonie:

$$
\begin{align*}
K'(x)=6x^2-10x+6&=0\quad |:6\\
x^2-\tfrac{5}{3}x+1&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\tfrac{5}{6}\pm\sqrt{\tfrac{25}{36}-1}=\tfrac{5}{6}\pm\sqrt{-\tfrac{11}{36}}
\end{align*}
$$

Der Term unter der Wurzel ist negativ, $K$ hat keine Extremstellen und wächst wegen $a>0$ monoton.

Wendestelle: $K^{\prime\prime}(x)=12x-10=0$ ergibt $x_w=\frac{5}{6}\approx 0{,}83>0$.

**Ertragsgesetzlich: Alle Kriterien sind erfüllt.**
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="2,2,3" data-titel="Aufgabe 7" data-zusatz="Berechne zwei Funktionswerte von $K$, die deine Korrektur bestätigen."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Von einer Gesamtkostenfunktion $K$ ($x$ in ME, $K(x)$ in GE) ist nur die Ableitung $K'(x)=0{,}75x^2-3x+3$ bekannt.

a) Prüfe mithilfe von $K'$ möglichst viele Kriterien eines ertragsgesetzlichen Kostenverlaufs. Welches Kriterium lässt sich so nicht prüfen? Begründe.

<div class="ab-raum" style="--zeilen:6"></div>

b) Gib zwei verschiedene ertragsgesetzliche Kostenfunktionen mit dieser Ableitung an.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Prüfbar sind drei Kriterien, und alle drei sind erfüllt:

- Funktionsart: $K'$ ist quadratisch mit positivem Leitkoeffizienten, also ist $K$ dritten Grades mit $a>0$.
- Monotonie: $K'(x)=0$ führt auf $x^2-4x+4=0$, also $x_{1,2}=2\pm\sqrt{4-4}=2\pm\sqrt{0}$. $K$ hat bei $x=2$ einen Sattelpunkt und wächst monoton.
- Wendestelle: $K^{\prime\prime}(x)=1{,}5x-3=0$ ergibt $x_w=2>0$.

Nicht prüfbar sind die Fixkosten $K(0)=d$: Die Konstante $d$ fällt beim Ableiten weg.

b) $K(x)=0{,}25x^3-1{,}5x^2+3x+d$ mit beliebigem $d>0$, z. B. $K(x)=0{,}25x^3-1{,}5x^2+3x+10$ und $K(x)=0{,}25x^3-1{,}5x^2+3x+20$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="4,5,2,0,7" data-titel="Abschlusscheck"></div>
</section>
