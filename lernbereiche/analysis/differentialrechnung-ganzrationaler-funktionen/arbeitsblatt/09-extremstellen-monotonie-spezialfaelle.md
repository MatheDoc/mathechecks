---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Extrempunkt oder Sattelpunkt?"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__09
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/09-extremstellen-monotonie-spezialfaelle.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 56mm; margin: -5mm 0 0; }
.ab-info .graph-auto { height: 60mm; margin: -4mm 0; }
.ab-beispiel .graph-auto { height: 46mm; margin: -4mm 0; }
.ab-inhalt table.ab-ausfuelltabelle th, .ab-inhalt table.ab-ausfuelltabelle td { text-align: center; }
.ab-inhalt table.ab-ausfuelltabelle tr > :first-child { width: auto; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
.ab-inhalt table.ab-ausfuelltabelle { margin-top: 1mm; margin-bottom: 1mm; }
.ab-inhalt .ab-hoch tbody td { height: 12mm; }
.ab-inhalt .ab-hoch th { font-size: 0.85em; padding-left: 0.5mm; padding-right: 0.5mm; }
/* Trainingsaufgabe: Antwortfeld neben statt unter der Teilfrage */
[data-ab-training] .ab-teilaufgaben > li > .ab-antwortzeile { display: inline-block; margin: 0 0 0 1mm; }
[data-ab-training] .ab-antwortzeile .ab-luecke { min-width: 34mm !important; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
[data-ab-training] .ab-teilaufgaben > li { margin-top: 0.5mm; margin-bottom: 0.5mm; }
.ab-zusatz > p { margin-top: 1mm; margin-bottom: 1mm; }
.ab-zusatz .ab-raum { margin-top: 1mm; margin-bottom: 1.5mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Drohne filmt eine Baustelle. In den ersten 6 Minuten nach dem Start wird ihre Flughöhe beschrieben durch

$$h(t)=-t^4+12t^3-48t^2+80t$$

Dabei ist $t$ die Zeit in Minuten (min) nach dem Start und $h(t)$ die Höhe über dem Boden in Metern.

{% include graph.html
   funktionen='[{"name":"h(t)", "term":"-x^4+12*x^3-48*x^2+80*x", "beschriftung_x":3.7, "beschriftung_seite":"links"}]'
   xmin=0 xmax=6 ymin=0 ymax=80 xachse="t in min" yachse="h(t) in m"
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Nach wie vielen Minuten ist die Drohne am höchsten? <span class="ab-luecke"></span>

b) Wie bewegt sie sich kurz vor und kurz nach $t=2$? <span class="ab-optionen"><span class="ab-kreuz">erst steigt, dann sinkt sie</span><span class="ab-kreuz">sie steigt vorher und nachher</span></span>

c) Welche Steigung hat der Graph bei $t=2$? <span class="ab-optionen"><span class="ab-kreuz">negativ</span><span class="ab-kreuz">null</span><span class="ab-kreuz">positiv</span></span>

d) „Wo die Steigung null ist, liegt immer ein Hoch- oder Tiefpunkt.“ Stimmt das? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) nach etwa 5 Minuten

b) sie steigt vorher und nachher

c) null, denn die Tangente ist dort waagrecht

d) nein, denn bei $t=2$ ist die Steigung null, aber die Drohne steigt danach weiter
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.6; min-width:0" markdown="1">
Gilt $f'(x_0)=0$, hat der Graph bei $x_0$ eine waagrechte Tangente. Dort liegt ein Extrempunkt oder ein **Sattelpunkt**; $x_0$ heißt dann Hoch-, Tief- oder Sattelstelle. Am Sattelpunkt wird der Graph nur kurz flach und steigt oder fällt danach weiter.

Oft entscheidet das Vorzeichen von $f^{\prime\prime}(x_0)$. Ist aber auch $f^{\prime\prime}(x_0)=0$, gibt dieser Test keine Antwort: $x^3$ und $x^4$ haben beide bei $0$ die erste und die zweite Ableitung $0$, der eine Graph hat dort einen Sattelpunkt, der andere einen Tiefpunkt.

Sicher entscheidet dagegen der **Vorzeichenwechsel von $f'$**, also der Vergleich der Vorzeichen links und rechts von $x_0$. Dabei ergeben sich die Monotonieintervalle gleich mit.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"x³", "term":"x^3", "color":"#4363d8", "beschriftung_x":-1.1, "beschriftung_seite":"rechts"}, {"name":"x⁴", "term":"x^4", "color":"#e6194b", "beschriftung_x":-1.15, "beschriftung_seite":"links"}]'
   xmin=-2 xmax=2 ymin=-2.5 ymax=3
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Kandidaten:** $f'(x)=0$ lösen. Ist $f'$ als Produkt gegeben, jeden Faktor einzeln gleich $0$ setzen. Sonst $x$ oder $x^2$ ausklammern, wenn es in jedem Summanden steht. Quadratische Gleichungen mit der $pq$-Formel lösen.
2. **Vorzeichen prüfen:** Die Kandidaten zerlegen die Zahlengerade in Intervalle. In jedem Intervall eine Teststelle in $f'$ einsetzen.
3. **Art bestimmen:** von $+$ nach $-$: Hochpunkt, von $-$ nach $+$: Tiefpunkt, kein Wechsel: Sattelpunkt.
4. **Monotonie angeben:** Benachbarte Intervalle mit gleichem Vorzeichen gehören zusammen. Ein Sattelpunkt teilt das Intervall nicht.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Von vier Funktionen sind alle Nullstellen von $f'$ und die Vorzeichen von $f'$ in den Intervallen dazwischen bekannt (von links nach rechts). Ergänze die Stellen und die größtmöglichen Intervalle. Trage einen Strich ein, wenn es keine gibt.

<table class="ab-ausfuelltabelle ab-hoch">
<thead><tr><th style="width:25mm">Nullstellen von $f'$</th><th style="width:27mm">Vorzeichen von $f'$</th><th style="width:21mm">Hochpunkt bei</th><th style="width:21mm">Tiefpunkt bei</th><th style="width:22mm">Sattelpunkt bei</th><th>wachsend auf</th><th>fallend auf</th></tr></thead>
<tbody>
<tr><td>$3$</td><td>$-\;\mid\;-$</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>$-4$</td><td>$+\;\mid\;-$</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>$-1$ und $6$</td><td>$+\;\mid\;+\;\mid\;-$</td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td>$2$ und $5$</td><td>$-\;\mid\;+\;\mid\;+$</td><td></td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- Nullstelle $3$: Sattelpunkt bei $3$, fallend auf $(-\infty;\infty)$
- Nullstelle $-4$: Hochpunkt bei $-4$, wachsend auf $(-\infty;-4]$, fallend auf $[-4;\infty)$
- Nullstellen $-1$ und $6$: Sattelpunkt bei $-1$, Hochpunkt bei $6$, wachsend auf $(-\infty;6]$, fallend auf $[6;\infty)$
- Nullstellen $2$ und $5$: Tiefpunkt bei $2$, Sattelpunkt bei $5$, wachsend auf $[2;\infty)$, fallend auf $(-\infty;2]$
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}75x^4+4x^3+6x^2+1$. Vervollständige die Untersuchung.

Kandidaten bestimmen:

$$
\begin{aligned}
f'(x)&=\luecke[60mm]\\[2mm]
x\cdot(\luecke[60mm])&=0
\end{aligned}
$$

Also gilt $\;x=\luecke[15mm]\;$ oder $\;\luecke[50mm]=0 \quad \mid :3$

$$x^2+\luecke[15mm]\,x+\luecke[15mm]=0$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]$

Vorzeichen von $f'$ prüfen:

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:34mm">Bereich</th><td>$x<\luecke[15mm]$</td><td>$\luecke[15mm]<x<\luecke[15mm]$</td><td>$x>\luecke[15mm]$</td></tr>
<tr><th>Teststelle</th><td></td><td></td><td></td></tr>
<tr><th>Wert von $f'(x)$</th><td></td><td></td><td></td></tr>
<tr><th>Vorzeichen</th><td></td><td></td><td></td></tr>
</tbody>
</table>

Folgerung: Bei $\;x=\luecke[15mm]\;$ liegt ein $\;\luecke[31mm]$, bei $\;x=\luecke[15mm]\;$ ein $\;\luecke[31mm]$.

$y$-Werte: $\;f(\luecke[15mm])=\luecke[15mm]\;$ und $\;f(\luecke[15mm])=\luecke[15mm]$

Punkte: $\;\luecke[35mm]\;$ und $\;\luecke[35mm]$

Monotonie: $f$ ist streng monoton fallend auf $\;\luecke[35mm]\;$ und streng monoton wachsend auf $\;\luecke[35mm]$.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f'(x)&=3x^3+12x^2+12x\\
x\cdot(3x^2+12x+12)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $3x^2+12x+12=0$, vereinfacht $x^2+4x+4=0$.

Mit der $pq$-Formel: $x_{1,2}=-2\pm\sqrt{2^2-4}=-2$

| Bereich | $x<-2$ | $-2<x<0$ | $x>0$ |
|---|---|---|---|
| Teststelle (z. B.) | $x=-3$ | $x=-1$ | $x=1$ |
| Wert von $f'(x)$ | $-9$ | $-3$ | $27$ |
| Vorzeichen | $-$ | $-$ | $+$ |

Folgerung: Bei $x=-2$ liegt ein Sattelpunkt (kein Vorzeichenwechsel), bei $x=0$ ein Tiefpunkt (von $-$ nach $+$).

$y$-Werte: $f(-2)=12-32+24+1=5$ und $f(0)=1$

Punkte: $S(-2\mid 5)$ und $T(0\mid 1)$

Monotonie: $f$ ist streng monoton fallend auf $(-\infty;0]$ und streng monoton wachsend auf $[0;\infty)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="0" data-raum="6,0,0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
$$
\begin{aligned}
f'(x)&=-1{,}5x^2+15x-37{,}5\\
-1{,}5x^2+15x-37{,}5&=0 && \mid :(-1{,}5)\\
x^2-10x+25&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=5\pm\sqrt{5^2-25}=5$

Teststellen: $f'(4)=-24+60-37{,}5=-1{,}5<0$ und $f'(6)=-54+90-37{,}5=-1{,}5<0$, also kein Vorzeichenwechsel

a) existiert nicht

b) existiert nicht

c) $x_S=5$

d) existiert nicht

e) $I=(-\infty;\infty)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="10" data-raum="5,0,0,0,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$-(x+3)(x^2+6x+9)=0$, also $x=-3$ oder $x^2+6x+9=0$.

Mit der $pq$-Formel: $x_{1,2}=-3\pm\sqrt{3^2-9}=-3$. Es gibt nur den Kandidaten $-3$.

Teststellen:

$$
\begin{aligned}
f'(-4)&=-(-4+3)\cdot(16-24+9)=-(-1)\cdot 1=1>0\\
f'(-2)&=-(-2+3)\cdot(4-12+9)=-1\cdot 1=-1<0
\end{aligned}
$$

Das Vorzeichen wechselt von $+$ nach $-$.

a) $x_H=-3$

b) existiert nicht

c) existiert nicht

d) $I=(-\infty;-3]$

e) $I=[-3;\infty)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Die Flughöhe der Drohne wird für $0\le t\le 6$ beschrieben durch

$$h(t)=-t^4+12t^3-48t^2+80t \quad\text{mit}\quad h'(t)=-4(t-2)(t^2-7t+10)$$

Dabei ist $t$ die Zeit in Minuten nach dem Start und $h(t)$ die Höhe in Metern.

a) Berechne alle Stellen mit $h'(t)=0$ und bestimme jeweils, ob dort ein Hochpunkt, ein Tiefpunkt oder ein Sattelpunkt liegt.

<div class="ab-raum" style="--zeilen:9"></div>

b) In welchen Zeiträumen steigt die Drohne, in welchen sinkt sie? Wie hoch fliegt sie höchstens?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $h'(t)=0$ gilt für $t=2$ oder $t^2-7t+10=0$.

Mit der $pq$-Formel: $t_{1,2}=3{,}5\pm\sqrt{3{,}5^2-10}=3{,}5\pm 1{,}5$, also $t_1=2$ und $t_2=5$.

Teststellen:

$$
\begin{aligned}
h'(1)&=-4\cdot(-1)\cdot 4=16>0\\
h'(3)&=-4\cdot 1\cdot(-2)=8>0\\
h'(6)&=-4\cdot 4\cdot 4=-64<0
\end{aligned}
$$

Bei $t=2$ wechselt das Vorzeichen nicht: Sattelpunkt. Bei $t=5$ wechselt es von $+$ nach $-$: Hochpunkt.

b) Die Drohne steigt in den ersten 5 Minuten durchgehend, bei $t=2$ ist ihre Steiggeschwindigkeit nur für einen Augenblick null. Von $t=5$ bis $t=6$ sinkt sie.

$h(5)=-625+1\,500-1\,200+400=75$. Sie fliegt höchstens 75 m hoch.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Funktionsterm erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=x^4+kx^3$. Dabei steht $k$ für eine beliebige Zahl.

a) Berechne die Nullstellen von $f'$. Eine davon hängt von $k$ ab.

<div class="ab-raum" style="--zeilen:3"></div>

b) Für welchen Wert von $k$ liegt der Tiefpunkt bei $x=6$?

<div class="ab-raum" style="--zeilen:2"></div>

c) Für welchen Wert von $k$ hat der Graph keinen Sattelpunkt? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $f'(x)=4x^3+3kx^2=x^2\cdot(4x+3k)$, also $x=0$ oder $4x+3k=0$, das ergibt $x=-0{,}75k$.

b) Aus $-0{,}75k=6$ folgt $k=-8$. Dann ist $f'(x)=x^2\cdot(4x-24)$. Bei $x=6$ wechselt das Vorzeichen von $-$ nach $+$, dort liegt also der Tiefpunkt.

c) Für $k=0$. Dann ist $f(x)=x^4$ und $f'(x)=4x^3$ wechselt bei $0$ von $-$ nach $+$: Tiefpunkt. Für jedes andere $k$ wechselt $f'$ bei $0$ das Vorzeichen nicht, weil der Faktor $x^2$ nie negativ ist. Dann liegt bei $0$ ein Sattelpunkt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,7,8,9" data-titel="Abschlusscheck"></div>
</section>
