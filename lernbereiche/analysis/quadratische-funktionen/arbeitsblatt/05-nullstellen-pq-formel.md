---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Nullstellen mit der pq-Formel berechnen"
check_id: analysis__quadratische-funktionen__05
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/05-nullstellen-pq-formel.html
---

<div class="ab-szenario" markdown="1">
Der Graph einer quadratischen Funktion in **Normalform** $f(x)=ax^2+bx+c$ ist eine **Parabel**. Ihr tiefster oder höchster Punkt ist der **Scheitelpunkt**, und sie ist symmetrisch zur senkrechten Geraden durch ihn. Die **Nullstellen** sind die Stellen, an denen der Graph die $x$-Achse schneidet oder berührt. Dort ist der Funktionswert $0$. Das Diagramm zeigt drei Parabeln, die unterschiedlich zur $x$-Achse liegen.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2+x-1.5", "color":"#4363d8", "beschriftung_x":1.9, "beschriftung_seite":"links"},{"name":"g(x)", "term":"-x^2+8*x-16", "color":"#e6194b", "beschriftung_x":2.4, "beschriftung_seite":"links"},{"name":"h(x)", "term":"-0.5*x^2-4*x-9", "color":"#3cb44b", "beschriftung_x":-5.3, "beschriftung_seite":"links"}]'
   xmin=-6 xmax=5 ymin=-6 ymax=4
%}

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Lies am Diagramm ab. Setze einen Strich, wenn es keine Nullstelle gibt.

| Funktion | Nullstellen | Stelle des Scheitelpunkts |
|---|---|---|
| $f$ | | |
| $g$ | | |
| $h$ | | |
{: .ab-ausfuelltabelle}

b) Ergänze für die Funktion $f$: Beide Nullstellen sind gleich weit von der Stelle $x=\luecke[15mm]$ entfernt, nämlich jeweils $\luecke[15mm]$ Einheiten.

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Funktion | Nullstellen | Stelle des Scheitelpunkts |
|---|---|---|
| $f$ | $-3$ und $1$ | $-1$ |
| $g$ | $4$ | $4$ |
| $h$ | – | $-4$ |

b) Beide Nullstellen sind 2 Einheiten von der Stelle $x=-1$ entfernt.
</div>
</section>

<div class="ab-info" markdown="1">
Ablesen gelingt nur, wenn eine Zeichnung vorliegt und die Nullstellen günstig liegen. Rechnerisch sind die Lösungen der Gleichung $f(x)=0$ gesucht. Steht vor $x^2$ der Faktor $1$, heißt die Gleichung **normiert**, und die **pq-Formel** liefert ihre Lösungen:

$$x^2+px+q=0 \quad\Longrightarrow\quad x_{1,2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}$$

Dabei ist $-\frac{p}{2}$ die Stelle des Scheitelpunkts, und die Wurzel gibt an, wie weit die Nullstellen links und rechts davon liegen. Der Ausdruck unter der Wurzel heißt **Diskriminante** $D$. Ihr Vorzeichen entscheidet über die Anzahl der Nullstellen:

| Diskriminante | Nullstellen | Graph |
|---|---|---|
| $D>0$ | zwei | schneidet die $x$-Achse zweimal |
| $D=0$ | eine | berührt die $x$-Achse im Scheitelpunkt |
| $D<0$ | keine | liegt ganz oberhalb oder ganz unterhalb der $x$-Achse |

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Ansatz:** $f(x)=0$ setzen.
2. **Normieren:** Jeden Summanden durch $a$ teilen, auch den ohne $x$.
3. **$p$ und $q$ notieren:** Das Vorzeichen gehört dazu. Negative Werte beim Einsetzen in Klammern schreiben.
4. **Diskriminante:** $D=\left(\frac{p}{2}\right)^2-q$ berechnen. Bei $D<0$ endet die Rechnung hier.
5. **Nullstellen:** In $x_{1,2}=-\frac{p}{2}\pm\sqrt{D}$ einsetzen, einmal mit Minus und einmal mit Plus rechnen. Geht die Wurzel nicht auf, die Nullstellen auf zwei Nachkommastellen runden.
6. **Probe:** Eine Nullstelle in $f(x)$ einsetzen. Es muss $0$ herauskommen, bei gerundeten Werten ungefähr $0$.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Normiere jede Gleichung und lies $p$ und $q$ ab. Bestimme dann $-\frac{p}{2}$.

<table>
<thead><tr><th style="width:48mm">Gleichung</th><th style="width:58mm">normierte Form</th><th style="width:22mm">$p$</th><th style="width:22mm">$q$</th><th style="width:22mm">$-\frac{p}{2}$</th></tr></thead>
<tbody>
<tr style="height:11mm"><td>$2x^2-12x+14=0$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:11mm"><td>$-x^2+3x+4=0$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:11mm"><td>$0{,}5x^2+5x-3=0$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:11mm"><td>$-4x^2-4x+12=0$</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">

| Gleichung | geteilt durch | normierte Form | $p$ | $q$ | $-\frac{p}{2}$ |
|---|---|---|---|---|---|
| $2x^2-12x+14=0$ | $2$ | $x^2-6x+7=0$ | $-6$ | $7$ | $3$ |
| $-x^2+3x+4=0$ | $-1$ | $x^2-3x-4=0$ | $-3$ | $-4$ | $1{,}5$ |
| $0{,}5x^2+5x-3=0$ | $0{,}5$ | $x^2+10x-6=0$ | $10$ | $-6$ | $-5$ |
| $-4x^2-4x+12=0$ | $-4$ | $x^2+x-3=0$ | $1$ | $-3$ | $-0{,}5$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Vervollständige die Rechnung zu den Nullstellen von $k(x)=0{,}5x^2+4x+6$.

- Ansatz: $0{,}5x^2+4x+6=0$
- Normierte Form: durch $\luecke[15mm]$ teilen

$$x^2+\luecke[15mm]x+\luecke[15mm]=0 \qquad p=\luecke[15mm],\quad q=\luecke[15mm]$$

- Diskriminante:

    $$D=\left(\frac{\luecke[15mm]}{2}\right)^2-\luecke[15mm]=\luecke[15mm]-\luecke[15mm]=\luecke[15mm]$$

    Es gibt <span class="ab-luecke"></span> Nullstellen.

- pq-Formel:

$$x_{1,2}=-\frac{\luecke[15mm]}{2}\pm\sqrt{\luecke[15mm]}=\luecke[15mm]\pm\luecke[15mm]$$

- Ergebnis: $x_1=\luecke[15mm]$ und $x_2=\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Durch $0{,}5$ teilen: $x^2+8x+12=0$ mit $p=8$ und $q=12$

$$D=\left(\frac{8}{2}\right)^2-12=16-12=4$$

Wegen $D>0$ gibt es zwei Nullstellen.

$$x_{1,2}=-\frac{8}{2}\pm\sqrt{4}=-4\pm 2$$

Ergebnis: $x_1=-6$ und $x_2=-2$ (Probe: $k(-2)=2-8+6=0$)
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="12" data-raum="6" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="12" markdown="1">
Durch $-1{,}5$ teilen: $x^2+2x-4=0$ mit $p=2$ und $q=-4$

$$D=\left(\frac{2}{2}\right)^2-(-4)=1+4=5>0$$

$$x_{1,2}=-\frac{2}{2}\pm\sqrt{5}=-1\pm\sqrt{5}$$

$x_1\approx -3{,}24$ und $x_2\approx 1{,}24$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Gegeben sind drei quadratische Funktionen und ihre Graphen I, II und III.

$$u(x)=0{,}5x^2-4x+9{,}5 \qquad v(x)=0{,}5x^2+3x+4{,}5 \qquad w(x)=-x^2+2x+2$$

{% include graph.html
   funktionen='[{"name":"I", "term":"0.5*x^2+3*x+4.5", "color":"#e6194b", "beschriftung_x":-5.3, "beschriftung_seite":"rechts"},{"name":"II", "term":"-x^2+2*x+2", "color":"#4363d8", "beschriftung_x":2.2, "beschriftung_seite":"rechts"},{"name":"III", "term":"0.5*x^2-4*x+9.5", "color":"#3cb44b", "beschriftung_x":5.4, "beschriftung_seite":"links"}]'
   xmin=-6 xmax=6 ymin=-4 ymax=5
%}

a) Berechne zu jeder Funktion die Diskriminante. Gib die Anzahl der Nullstellen an und ordne den passenden Graphen zu.

<table>
<thead><tr><th style="width:18mm">Funktion</th><th style="width:48mm">normierte Gleichung</th><th style="width:62mm">Diskriminante $D$</th><th style="width:24mm">Anzahl</th><th style="width:20mm">Graph</th></tr></thead>
<tbody>
<tr style="height:14mm"><td>$u$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:14mm"><td>$v$</td><td></td><td></td><td></td><td></td></tr>
<tr style="height:14mm"><td>$w$</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Berechne alle vorhandenen Nullstellen der drei Funktionen mit der pq-Formel. Runde, wenn nötig, auf zwei Nachkommastellen.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a)

| Funktion | normierte Gleichung | Diskriminante $D$ | Anzahl | Graph |
|---|---|---|---|---|
| $u$ | $x^2-8x+19=0$ | $\left(\frac{-8}{2}\right)^2-19=-3$ | keine | III |
| $v$ | $x^2+6x+9=0$ | $\left(\frac{6}{2}\right)^2-9=0$ | eine | I |
| $w$ | $x^2-2x-2=0$ | $\left(\frac{-2}{2}\right)^2-(-2)=3$ | zwei | II |

b) Nur $v$ und $w$ haben Nullstellen:

- $v$: $\ x=-\frac{6}{2}\pm\sqrt{0}=-3$. Das ist zugleich die Stelle des Scheitelpunkts.
- $w$: $\ x_{1,2}=-\frac{-2}{2}\pm\sqrt{3}=1\pm\sqrt{3}$, also $x_1\approx -0{,}73$ und $x_2\approx 2{,}73$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="10" data-raum="6" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
Durch $-0{,}2$ teilen: $x^2-4x+5=0$ mit $p=-4$ und $q=5$

$$D=\left(\frac{-4}{2}\right)^2-5=4-5=-1<0$$

Die Funktion $f$ hat keine Nullstellen, $x_1$ und $x_2$ existieren nicht.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-training="7" data-raum="6" data-titel="Aufgabe 7">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
Durch $2$ teilen: $x^2-2{,}5x-12{,}5=0$ mit $p=-2{,}5$ und $q=-12{,}5$

$$D=\left(\frac{-2{,}5}{2}\right)^2-(-12{,}5)=1{,}5625+12{,}5=14{,}0625>0$$

$$x_{1,2}=-\frac{-2{,}5}{2}\pm\sqrt{14{,}0625}=1{,}25\pm 3{,}75$$

$x_1=-2{,}5$ und $x_2=5$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 8" data-zusatz="Mit welcher kurzen Rechnung hätte man bemerken können, dass das Ergebnis nicht stimmt? Führe sie für $x_2$ aus."></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 9</h3>

In der Funktionsgleichung $f(x)=2x^2-12x+c$ steht $c$ für eine beliebige Zahl.

a) Für welche Werte von $c$ hat $f$ zwei Nullstellen, genau eine Nullstelle oder keine Nullstelle?

<div class="ab-raum" style="--zeilen:6"></div>

b) Erkläre das Ergebnis am Graphen: Was ändert sich an der Parabel, wenn $c$ größer wird?

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 9" markdown="1">
a) Durch $2$ teilen: $x^2-6x+\frac{c}{2}=0$ mit $p=-6$ und $q=\frac{c}{2}$

$$D=\left(\frac{-6}{2}\right)^2-\frac{c}{2}=9-\frac{c}{2}$$

$D=0$ gilt für $\frac{c}{2}=9$, also $c=18$. Damit:

- $c<18$: $D>0$, zwei Nullstellen
- $c=18$: $D=0$, genau eine Nullstelle
- $c>18$: $D<0$, keine Nullstelle

b) Wird $c$ größer, verschiebt sich die nach oben geöffnete Parabel nach oben. Zuerst schneidet sie die $x$-Achse zweimal, bei $c=18$ berührt sie die Achse nur noch im Scheitelpunkt, danach liegt sie ganz oberhalb.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,5,7,8" data-titel="Abschlusscheck"></div>
</section>
