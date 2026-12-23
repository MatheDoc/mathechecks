---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Ertragsgesetzlichkeit bei Funktionenscharen prüfen"
check_id: analysis__ertragsgesetzliche-kostenfunktionen__02
gebiet: analysis
lernbereich: ertragsgesetzliche-kostenfunktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/arbeitsblatt/02-nachweis-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Die Velotec GmbH stellt Kinderanhänger für Fahrräder her. Die Anhänger bestehen zum großen Teil aus Aluminium, und der Aluminiumpreis schwankt. In der Funktion für die Gesamtkosten steht deshalb vor $x$ keine feste Zahl, sondern ein Parameter $a$:

$$K_a(x)=0{,}2x^3-3x^2+ax+50 \qquad (x \text{ in ME},\ K_a(x) \text{ in GE}).$$

Je teurer das Aluminium, desto größer ist $a$. Gerechnet wird in Mengeneinheiten (ME) und Geldeinheiten (GE). Das Diagramm zeigt die Graphen für $a=24$, $a=18$ und $a=9$.

{% include graph.html
   funktionen='[{"name":"K<sub>24</sub>(x)", "term":"0.2*x^3-3*x^2+24*x+50", "beschriftung_x":8.5, "beschriftung_seite":"links"},{"name":"K<sub>18</sub>(x)", "term":"0.2*x^3-3*x^2+18*x+50", "beschriftung_x":9, "beschriftung_seite":"links"},{"name":"K<sub>9</sub>(x)", "term":"0.2*x^3-3*x^2+9*x+50", "beschriftung_x":7, "beschriftung_seite":"oben"}]'
   xachse="Menge x in ME" yachse="Kosten in GE"
   xmin=0 xmax=10 ymin=0 ymax=200 xdtick=1 ydtick=20
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Der Aluminiumpreis beeinflusst die Fixkosten.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Je größer $a$ ist, desto mehr kosten 10 ME.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Funktion $K_9$ wächst monoton.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine Funktion mit einem Sattelpunkt kann monoton wachsen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Ab einem bestimmten Wert von $a$ wächst $K_a$ monoton. Zwischen welchen beiden Werten aus dem Diagramm liegt er? Zwischen $a=\luecke[15mm]$ und $a=\luecke[15mm]$.

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

1. Falsch: Alle drei Graphen beginnen bei 50 GE, denn $K_a(0)=50$ enthält kein $a$.
2. Richtig: Bei 10 ME liegt der Graph umso höher, je größer $a$ ist.
3. Falsch: Der Graph von $K_9$ fällt zwischen etwa 2 ME und 8 ME.
4. Richtig: Im Sattelpunkt ist die Steigung null, davor und danach kann der Graph steigen.

b) Zwischen $a=9$ und $a=18$: $K_9$ fällt in einem Bereich, $K_{18}$ steigt überall.
</div>
</section>

<div class="ab-info" markdown="1">
Zu jedem Wert des Parameters gehört eine eigene Kostenfunktion, zusammen bilden sie eine **Funktionenschar**. Gesucht sind alle Werte des Parameters, für die der Kostenverlauf **ertragsgesetzlich** ist, die Kosten also erst degressiv (immer langsamer) und dann progressiv (immer schneller) steigen. Dafür müssen vier Kriterien zugleich erfüllt sein:

- **Funktionsart:** ganzrational dritten Grades mit positivem Leitkoeffizienten
- **Fixkosten:** positiver $y$-Achsenabschnitt
- **Wendestelle:** positive Wendestelle $x_w$
- **Monotonie:** auf ganz $\mathbb{R}$ monoton wachsend, die Ableitung ist also nirgends negativ

Hängt ein Kriterium vom Parameter ab, ergibt es eine Bedingung an den Parameter.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ablesen:** Grad, Leitkoeffizient und $K_a(0)$. Kommt der Parameter darin vor?
2. **Wendestelle:** $K_a^{\prime\prime}(x)=0$ nach $x$ auflösen. Für welche Werte von $a$ ist $x_w>0$?
3. **Monotonie:** $K_a'(x)=0$ mit der $pq$-Formel lösen. Bedingung: Term unter der Wurzel $\leq 0$.
4. **Ungleichung lösen:** Sie ist linear oder quadratisch. Eine quadratische hat meist zwei Grenzen, z. B.
   $a^2\leq 49 \Leftrightarrow -7\leq a\leq 7$ und $a^2\geq 49 \Leftrightarrow a\leq -7$ oder $a\geq 7$.
5. **Zusammenführen:** Nur Werte, die alle Bedingungen erfüllen, gehören zum Ergebnis.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Bei drei Funktionenscharen steht der Parameter an verschiedenen Stellen.

a) Welche Kriterien können vom Parameter abhängen? Kreuze an, auch mehrere Kreuze je Zeile sind möglich.

<table>
<thead><tr><th>Funktionenschar</th><th style="width:26mm; text-align:center">Fixkosten</th><th style="width:26mm; text-align:center">Wendestelle</th><th style="width:26mm; text-align:center">Monotonie</th></tr></thead>
<tbody>
<tr><td>$K_a(x)=x^3-12x^2+ax+70$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K_b(x)=x^3-bx^2+48x+70$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$K_c(x)=x^3-12x^2+48x+c$</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

b) Die Funktion $K_{10}(x)=x^3-12x^2+48x+10$ aus der dritten Schar ist ertragsgesetzlich. Gib ohne weitere Rechnung alle Werte von $c$ an, für die $K_c$ ertragsgesetzlich ist. Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Schar | abhängig vom Parameter | Grund |
|---|---|---|
| $K_a$ | Monotonie | $K_a'(x)=3x^2-24x+a$ enthält $a$, $K_a^{\prime\prime}(x)=6x-24$ nicht. |
| $K_b$ | Wendestelle und Monotonie | $K_b'(x)=3x^2-2bx+48$ und $K_b^{\prime\prime}(x)=6x-2b$ enthalten $b$. |
| $K_c$ | Fixkosten | $K_c(0)=c$. Beim Ableiten fällt $c$ weg. |

b) Für alle $c>0$. Der Parameter verschiebt den Graphen nur nach oben oder unten, Monotonie und Wendestelle bleiben wie bei $K_{10}$ erfüllt. Nur die Fixkosten $K_c(0)=c$ müssen noch positiv sein.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Bei vier Funktionenscharen mit positivem Leitkoeffizienten wurde $K'(x)=0$ mit der $pq$-Formel gelöst. Die Tabelle zeigt jeweils den Term unter der Wurzel. Für welche Werte des Parameters wächst die Kostenfunktion monoton?

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:24%">Term unter der Wurzel</th><th style="width:38%">Ungleichung und Umformung</th><th style="width:38%">Werte des Parameters</th></tr></thead>
<tbody>
<tr><td style="width:24%; height:18mm">$12-\frac{a}{4}$</td><td></td><td></td></tr>
<tr><td style="width:24%; height:18mm">$\frac{b^2}{16}-4$</td><td></td><td></td></tr>
<tr><td style="width:24%; height:18mm">$25-c^2$</td><td></td><td></td></tr>
<tr><td style="width:24%; height:18mm">$16+t^2$</td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
| Term | Ungleichung und Umformung | Werte des Parameters |
|---|---|---|
| $12-\frac{a}{4}$ | $12-\frac{a}{4}\leq 0 \Leftrightarrow 12\leq\frac{a}{4}$ | $a\geq 48$ |
| $\frac{b^2}{16}-4$ | $\frac{b^2}{16}-4\leq 0 \Leftrightarrow b^2\leq 64$ | $-8\leq b\leq 8$ |
| $25-c^2$ | $25-c^2\leq 0 \Leftrightarrow c^2\geq 25$ | $c\leq -5$ oder $c\geq 5$ |
| $16+t^2$ | $16+t^2\leq 0 \Leftrightarrow t^2\leq -16$ | für kein $t$, denn $t^2$ ist nie negativ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Die Gesamtkosten der Kinderanhänger von Velotec werden durch $K_a(x)=0{,}2x^3-3x^2+ax+50$ beschrieben ($x$ in ME, $K_a(x)$ in GE). Der Parameter $a$ hängt vom Aluminiumpreis ab.

a) Bestimme die Werte von $a$, für die $K_a$ ertragsgesetzlich ist. Ergänze dazu die Rechnung.

**Funktionsart und Fixkosten:** Der Grad ist 3, der Leitkoeffizient $0{,}2$ ist positiv und $K_a(0)=\luecke[15mm]>0$.

**Wendestelle:** Aus $K_a^{\prime\prime}(x)=\luecke[35mm]=0$ folgt $x_w=\luecke[15mm]>0$.

**Monotonie:** Die Ableitung ist $K_a'(x)=\luecke[50mm]$.

$$
\begin{align*}
\luecke[50mm]&=0\quad |:0{,}6\\
x^2-\luecke[15mm]\,x+\frac{a}{0{,}6}&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\luecke[15mm]\pm\sqrt{\luecke[15mm]-\frac{a}{0{,}6}}
\end{align*}
$$

Der Term unter der Wurzel darf nicht positiv sein:

$$
\begin{align*}
\luecke[15mm]-\frac{a}{0{,}6}&\leq 0\quad |+\frac{a}{0{,}6}\\
\luecke[15mm]&\leq \frac{a}{0{,}6}\quad |\cdot 0{,}6\\
\luecke[15mm]&\leq a
\end{align*}
$$

$K_a$ ist ertragsgesetzlich für <span class="ab-luecke" style="min-width:35mm"></span>.

b) Beschreibe, wie der Graph für den kleinsten dieser Werte an der Wendestelle verläuft. Begründe, dass dieser Wert zum Ergebnis gehört.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) $K_a(0)=50>0$. Aus $K_a^{\prime\prime}(x)=1{,}2x-6=0$ folgt $x_w=5>0$. Beides gilt für alle $a$.

$$
\begin{align*}
K_a'(x)=0{,}6x^2-6x+a&=0\quad |:0{,}6\\
x^2-10x+\frac{a}{0{,}6}&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=5\pm\sqrt{25-\frac{a}{0{,}6}}
\end{align*}
$$

$$
\begin{align*}
25-\frac{a}{0{,}6}&\leq 0\quad |+\frac{a}{0{,}6}\\
25&\leq \frac{a}{0{,}6}\quad |\cdot 0{,}6\\
15&\leq a
\end{align*}
$$

$K_a$ ist ertragsgesetzlich für $a\geq 15$. Das passt zum Diagramm: $K_{18}$ und $K_{24}$ steigen überall, $K_9$ fällt in einem Bereich. Für $a<15$ würden die Gesamtkosten bei wachsender Menge zeitweise sinken, das Modell wäre dann nicht sinnvoll.

b) Für $a=15$ hat der Graph bei $x=5$ eine waagerechte Tangente, also einen Sattelpunkt. Davor und danach steigt er. $K_{15}$ wächst deshalb monoton, und $a=15$ gehört dazu.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Gegeben ist die Funktionenschar $K_b(x)=0{,}5x^3-bx^2+6x+20$ mit $b\in\mathbb{R}$ ($x$ in ME, $K_b(x)$ in GE).

a) Bestimme die Werte von $b$, für die $K_b$ ertragsgesetzlich ist. Ergänze dazu die Rechnung.

**Funktionsart und Fixkosten:** Der Grad ist 3, der Leitkoeffizient $0{,}5$ ist positiv und $K_b(0)=20>0$.

**Wendestelle:** Aus $K_b^{\prime\prime}(x)=3x-\luecke[15mm]=0$ folgt $x_w=\frac{2}{3}b$. Bedingung an $b$: <span class="ab-luecke" style="min-width:30mm"></span>

**Monotonie:**

$$
\begin{align*}
K_b'(x)=\luecke[50mm]&=0\quad |:1{,}5\\
x^2-\frac{4}{3}b\,x+\luecke[15mm]&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\frac{2}{3}b\pm\sqrt{\frac{4}{9}b^2-\luecke[15mm]}
\end{align*}
$$

$$
\begin{align*}
\frac{4}{9}b^2-\luecke[15mm]&\leq 0\\
b^2&\leq \luecke[15mm]
\end{align*}
$$

Bedingung an $b$: <span class="ab-luecke" style="min-width:45mm"></span>

**Zusammen:** $K_b$ ist ertragsgesetzlich für <span class="ab-luecke" style="min-width:45mm"></span>.

b) Der Bereich aus a) hat eine untere und eine obere Grenze. Begründe für jede der beiden, ob sie zum Ergebnis gehört.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Aus $K_b^{\prime\prime}(x)=3x-2b=0$ folgt $x_w=\frac{2}{3}b$. Bedingung: $b>0$.

$$
\begin{align*}
K_b'(x)=1{,}5x^2-2bx+6&=0\quad |:1{,}5\\
x^2-\frac{4}{3}b\,x+4&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\frac{2}{3}b\pm\sqrt{\frac{4}{9}b^2-4}
\end{align*}
$$

Aus $\frac{4}{9}b^2-4\leq 0$ folgt $b^2\leq 9$. Bedingung: $-3\leq b\leq 3$.

Zusammen: $K_b$ ist ertragsgesetzlich für $0 < b\leq 3$.

b) Die obere Grenze $b=3$ gehört dazu: Der Term unter der Wurzel ist null, $K_3$ hat bei $x=2$ einen Sattelpunkt und wächst monoton. Die untere Grenze $b=0$ gehört nicht dazu: Dort ist $x_w=0$, die Wendestelle ist also nicht positiv. Die Kosten steigen von Anfang an progressiv.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="8" data-raum="7" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="8" markdown="1">
Grad 3, Leitkoeffizient $1>0$, $K_a(0)=120>0$, und $K_a^{\prime\prime}(x)=6x-36=0$ ergibt $x_w=6>0$. Das gilt für alle $a$.

Monotonie:

$$
\begin{align*}
K_a'(x)=3x^2-36x+3a^2&=0\quad |:3\\
x^2-12x+a^2&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=6\pm\sqrt{36-a^2}
\end{align*}
$$

$36-a^2\leq 0$ ergibt $a^2\geq 36$.

**Ertragsgesetzlich für $a\leq -6$ oder $a\geq 6$.**
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-training="7" data-raum="8" data-titel="Aufgabe 7">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
Grad 3, Leitkoeffizient $1>0$ und $K_t(0)=60>0$ gelten für alle $t$.

Wendestelle: $K_t^{\prime\prime}(x)=6x+2t=0$ ergibt $x_w=-\frac{t}{3}$. Positiv ist sie für $t<0$.

Monotonie:

$$
\begin{align*}
K_t'(x)=3x^2+2tx+75&=0\quad |:3\\
x^2+\frac{2}{3}t\,x+25&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=-\frac{t}{3}\pm\sqrt{\frac{t^2}{9}-25}
\end{align*}
$$

$\frac{t^2}{9}-25\leq 0$ ergibt $t^2\leq 225$, also $-15\leq t\leq 15$.

**Ertragsgesetzlich für $-15\leq t < 0$.**
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-fehler data-raum="3,2,3" data-titel="Aufgabe 8" data-zusatz="Setze einen Wert von $b$ aus dem falschen Ergebnis ein, an dem man den Fehler sofort erkennt. Erläutere."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 9</h3>

Die Funktionenschar $K_b(x)=x^3-bx^2+rx+80$ mit $b\in\mathbb{R}$ enthält neben dem Parameter $b$ eine feste, aber unbekannte Zahl $r$. Bekannt ist: $K_b$ ist genau für $0 < b\leq 9$ ertragsgesetzlich. Bestimme $r$ und erkläre, aus welchem Kriterium die untere und aus welchem die obere Grenze stammt.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 9" markdown="1">
$K_b^{\prime\prime}(x)=6x-2b=0$ ergibt $x_w=\frac{b}{3}$. Die untere Grenze $b>0$ stammt vom Kriterium Wendestelle.

$$
\begin{align*}
K_b'(x)=3x^2-2bx+r&=0\quad |:3\\
x^2-\frac{2}{3}b\,x+\frac{r}{3}&=0\quad |\text{ pq-Formel}\\
x_{1,2}&=\frac{b}{3}\pm\sqrt{\frac{b^2}{9}-\frac{r}{3}}
\end{align*}
$$

Aus $\frac{b^2}{9}-\frac{r}{3}\leq 0$ folgt $b^2\leq 3r$. Die obere Grenze $b=9$ stammt also vom Kriterium Monotonie. Dort gilt $81=3r$, also $r=27$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="8,3,5,2,4" data-titel="Abschlusscheck"></div>
</section>
