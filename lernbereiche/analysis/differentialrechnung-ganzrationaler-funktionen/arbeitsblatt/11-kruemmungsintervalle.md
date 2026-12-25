---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Krümmungsintervalle bestimmen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__11
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/11-kruemmungsintervalle.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 62mm; margin: -5mm 0 0; }
.ab-info .graph-auto { height: 60mm; margin: -4mm 0; }
.ab-inhalt table.ab-ausfuelltabelle th, .ab-inhalt table.ab-ausfuelltabelle td { text-align: center; }
.ab-inhalt table.ab-ausfuelltabelle tr > :first-child { width: auto; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
.ab-inhalt table.ab-ausfuelltabelle { margin-top: 1mm; margin-bottom: 1mm; }
.ab-kurve { width: 22mm; height: 18mm; display: block; margin: 1mm auto; }
.ab-kurve path { fill: none; stroke: #1f5fbf; stroke-width: 2.5; stroke-linecap: round; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Landstraße führt kurvig von Westen nach Osten. Auf der Landkarte wird ihr Verlauf für $0\le x\le 8$ beschrieben durch

$$s(x)=0{,}05x^4-0{,}8x^3+3{,}6x^2-2x+2$$

Dabei ist $x$ die Entfernung vom Startpunkt nach Osten in km und $s(x)$ die Entfernung nach Norden in 100 m. Ein Auto fährt die Straße von links nach rechts ab.

{% include graph.html
   funktionen='[{"name":"s(x)", "term":"0.05*x^4-0.8*x^3+3.6*x^2-2*x+2", "beschriftung_x":2.6, "beschriftung_seite":"links"}]'
   xmin=0 xmax=8 ymin=0 ymax=16 xachse="x in km" yachse="s(x) in 100 m" xdtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) In welche Richtung ist das Lenkrad bei $x=1$ eingeschlagen? <span class="ab-optionen"><span class="ab-kreuz">nach links</span><span class="ab-kreuz">nach rechts</span></span>

b) Und bei $x=4$? <span class="ab-optionen"><span class="ab-kreuz">nach links</span><span class="ab-kreuz">nach rechts</span></span>

c) Und bei $x=7$? <span class="ab-optionen"><span class="ab-kreuz">nach links</span><span class="ab-kreuz">nach rechts</span></span>

d) „Wo der Graph steigt, lenkt man nach links.“ Stimmt das? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) nach links

b) nach rechts

c) nach links

d) nein, denn zum Beispiel bei $x=3$ steigt der Graph, beschreibt aber eine Rechtskurve
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.4; min-width:0" markdown="1">
Von links nach rechts durchlaufen beschreibt ein **linksgekrümmter** (**konvexer**) Graph eine Linkskurve, seine Steigung nimmt dabei zu. Ein **rechtsgekrümmter** (**konkaver**) Graph beschreibt eine Rechtskurve, seine Steigung nimmt ab.

Ob die Steigung $f'$ zu- oder abnimmt, zeigt das Vorzeichen ihrer Ableitung, also der **zweiten Ableitung** $f^{\prime\prime}$. Dieses Vorzeichen kann nur an den Nullstellen von $f^{\prime\prime}$ wechseln. Deshalb genügt in jedem Intervall dazwischen eine einzige Teststelle.

Die Grenzen gehören wie bei der Monotonie dazu und bekommen eine eckige Klammer. Bei $-\infty$ und $\infty$ steht immer eine runde Klammer.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"x^3-6*x^2+9*x", "color":"#4363d8", "beschriftung_x":4.1, "beschriftung_seite":"links"}]'
   punkte='[
     {"x":2,"y":2,"text":"x = 2","label":"x = 2","label_seite":"rechts"}
   ]'
   xmin=-1 xmax=5 ymin=-3 ymax=7
%}
<p style="text-align:center; margin:0">rechtsgekrümmt auf $(-\infty;2]$,<br>linksgekrümmt auf $[2;\infty)$</p>
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zweimal ableiten:** $f'(x)$ und $f^{\prime\prime}(x)$ bestimmen.
2. **Nullstellen von $f^{\prime\prime}$:** $f^{\prime\prime}(x)=0$ lösen. Die Lösungen zerlegen die Zahlengerade in Intervalle.
3. **Vorzeichen prüfen:** In jedem Intervall eine Teststelle wählen (keine Nullstelle von $f^{\prime\prime}$) und in $f^{\prime\prime}$ einsetzen.
4. **Folgern:** Bei $f^{\prime\prime}(x)>0$ ist $f$ dort linksgekrümmt, bei $f^{\prime\prime}(x)<0$ rechtsgekrümmt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Vier Stücke von Graphen: Trage in jede Zelle $+$ oder $-$ ein.

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:38mm">Graph</th><td><svg class="ab-kurve" viewBox="0 0 60 50"><path d="M5,45 Q8,8 55,5"/></svg></td><td><svg class="ab-kurve" viewBox="0 0 60 50"><path d="M5,5 Q8,42 55,45"/></svg></td><td><svg class="ab-kurve" viewBox="0 0 60 50"><path d="M5,45 Q52,42 55,5"/></svg></td><td><svg class="ab-kurve" viewBox="0 0 60 50"><path d="M5,5 Q52,8 55,45"/></svg></td></tr>
<tr><th>Vorzeichen von $f'$</th><td></td><td></td><td></td><td></td></tr>
<tr><th>Vorzeichen von $f^{\prime\prime}$</th><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Von links nach rechts:

- Graph 1 steigt und ist rechtsgekrümmt: $f'$ hat $+$, $f^{\prime\prime}$ hat $-$.
- Graph 2 fällt und ist linksgekrümmt: $f'$ hat $-$, $f^{\prime\prime}$ hat $+$.
- Graph 3 steigt und ist linksgekrümmt: $f'$ hat $+$, $f^{\prime\prime}$ hat $+$.
- Graph 4 fällt und ist rechtsgekrümmt: $f'$ hat $-$, $f^{\prime\prime}$ hat $-$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}1x^4+0{,}4x^3-1{,}8x^2+2x-5$. Vervollständige die Bestimmung der Krümmungsintervalle.

Nullstellen von $f^{\prime\prime}$ bestimmen:

$$
\begin{aligned}
f'(x)&=\luecke[70mm]\\[2mm]
f^{\prime\prime}(x)&=\luecke[60mm]\\[2mm]
\luecke[60mm]&=0 && \mid :\luecke[15mm]\\[2mm]
x^2+\luecke[15mm]\,x-\luecke[15mm]&=0
\end{aligned}
$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]\pm\luecke[15mm]$

Nullstellen: $\;x_1=\luecke[15mm]\;$ und $\;x_2=\luecke[15mm]$

Vorzeichen von $f^{\prime\prime}$ prüfen:

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:34mm">Intervall</th><td></td><td></td><td></td></tr>
<tr><th>Teststelle</th><td></td><td></td><td></td></tr>
<tr><th>Wert von $f^{\prime\prime}(x)$</th><td></td><td></td><td></td></tr>
<tr><th>Vorzeichen</th><td></td><td></td><td></td></tr>
<tr><th>Folgerung</th><td></td><td></td><td></td></tr>
</tbody>
</table>

Ergebnis:

$f$ ist linksgekrümmt auf $\;\luecke[75mm]$

$f$ ist rechtsgekrümmt auf $\;\luecke[75mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f'(x)&=0{,}4x^3+1{,}2x^2-3{,}6x+2\\
f^{\prime\prime}(x)&=1{,}2x^2+2{,}4x-3{,}6\\
1{,}2x^2+2{,}4x-3{,}6&=0 && \mid :1{,}2\\
x^2+2x-3&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=-1\pm\sqrt{1^2+3}=-1\pm 2$, also $x_1=-3$ und $x_2=1$.

| Intervall | $(-\infty;-3]$ | $[-3;1]$ | $[1;\infty)$ |
|---|---|---|---|
| Teststelle (z. B.) | $x=-4$ | $x=0$ | $x=2$ |
| Wert von $f^{\prime\prime}(x)$ | $6$ | $-3{,}6$ | $6$ |
| Vorzeichen | $+$ | $-$ | $+$ |
| Folgerung | linksgekrümmt | rechtsgekrümmt | linksgekrümmt |

Ergebnis: $f$ ist linksgekrümmt auf $(-\infty;-3]$ und $[1;\infty)$, rechtsgekrümmt auf $[-3;1]$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="14" data-raum="6,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="14" markdown="1">
$f'(x)=-9x^2+27x+9$ und $f^{\prime\prime}(x)=-18x+27$. Aus $-18x+27=0$ folgt $x=1{,}5$.

Teststellen: $f^{\prime\prime}(0)=27>0$ und $f^{\prime\prime}(2)=-36+27=-9<0$

a) $I_1=(-\infty;1{,}5]$, $I_2$ existiert nicht

b) $I_1=[1{,}5;\infty)$, $I_2$ existiert nicht
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="19" data-raum="8,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
$$
\begin{aligned}
f'(x)&=-0{,}4x^3-1{,}8x^2-7\\
f^{\prime\prime}(x)&=-1{,}2x^2-3{,}6x\\
x\cdot(-1{,}2x-3{,}6)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $-1{,}2x-3{,}6=0$, das ergibt $x=-3$.

Teststellen:

$$
\begin{aligned}
f^{\prime\prime}(-4)&=-1{,}2\cdot(-4)^2-3{,}6\cdot(-4)=-19{,}2+14{,}4=-4{,}8<0\\
f^{\prime\prime}(-1)&=-1{,}2\cdot(-1)^2-3{,}6\cdot(-1)=-1{,}2+3{,}6=2{,}4>0\\
f^{\prime\prime}(1)&=-1{,}2\cdot 1^2-3{,}6\cdot 1=-1{,}2-3{,}6=-4{,}8<0
\end{aligned}
$$

a) $I_1=[-3;0]$, $I_2$ existiert nicht

b) $I_1=(-\infty;-3]$, $I_2=[0;\infty)$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Die Landstraße wird auf der Karte für $0\le x\le 8$ beschrieben durch

$$s(x)=0{,}05x^4-0{,}8x^3+3{,}6x^2-2x+2$$

Dabei ist $x$ die Entfernung vom Startpunkt nach Osten in km und $s(x)$ die Entfernung nach Norden in 100 m. Ein Auto fährt von links nach rechts.

Berechne, in welchen Abschnitten die Straße eine Linkskurve und in welchen sie eine Rechtskurve macht. An welchen Stellen steht das Lenkrad für einen Augenblick gerade?

<div class="ab-raum" style="--zeilen:12"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
$$
\begin{aligned}
s'(x)&=0{,}2x^3-2{,}4x^2+7{,}2x-2\\
s^{\prime\prime}(x)&=0{,}6x^2-4{,}8x+7{,}2\\
0{,}6x^2-4{,}8x+7{,}2&=0 && \mid :0{,}6\\
x^2-8x+12&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=4\pm\sqrt{4^2-12}=4\pm 2$, also $x_1=2$ und $x_2=6$.

Teststellen:

$$
\begin{aligned}
s^{\prime\prime}(0)&=7{,}2>0\\
s^{\prime\prime}(4)&=9{,}6-19{,}2+7{,}2=-2{,}4<0\\
s^{\prime\prime}(8)&=38{,}4-38{,}4+7{,}2=7{,}2>0
\end{aligned}
$$

$s$ ist linksgekrümmt auf $[0;2]$ und $[6;8]$ und rechtsgekrümmt auf $[2;6]$. Weil die Karte nur von $x=0$ bis $x=8$ reicht, enden die äußeren Intervalle dort.

Die Straße macht zuerst eine Linkskurve, zwischen 2 km und 6 km östlich vom Start eine Rechtskurve und danach wieder eine Linkskurve. An den Stellen $x=2$ und $x=6$, also nach 2 km und 6 km in Richtung Osten, steht das Lenkrad gerade.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Funktionsterm von $f$ erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Von einer Funktion $f$ ist bekannt: Sie ist linksgekrümmt auf $(-\infty;4]$ und rechtsgekrümmt auf $[4;\infty)$.

a) Gib die Krümmungsintervalle von $g(x)=f(x)+5x-3$ und von $h(x)=-2\cdot f(x)$ an. Begründe.

<div class="ab-raum" style="--zeilen:5"></div>

b) Gib den Term einer Funktion dritten Grades an, die dieselben Krümmungsintervalle wie $f$ hat.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $g^{\prime\prime}(x)=f^{\prime\prime}(x)$, denn $5x-3$ fällt beim zweimaligen Ableiten weg. Die Intervalle bleiben gleich: $g$ ist linksgekrümmt auf $(-\infty;4]$ und rechtsgekrümmt auf $[4;\infty)$.

$h^{\prime\prime}(x)=-2\cdot f^{\prime\prime}(x)$. Der negative Faktor kehrt jedes Vorzeichen um: $h$ ist rechtsgekrümmt auf $(-\infty;4]$ und linksgekrümmt auf $[4;\infty)$.

b) $f^{\prime\prime}$ muss links von $4$ positiv und rechts von $4$ negativ sein, zum Beispiel $f^{\prime\prime}(x)=-6x+24$. Dazu passt $f(x)=-x^3+12x^2$, denn $f'(x)=-3x^2+24x$ und $f^{\prime\prime}(x)=-6x+24$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,2,4,5,7" data-titel="Abschlusscheck"></div>
</section>
