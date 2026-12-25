---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wendestelle oder nicht?"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__12
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/12-wendestellen-kruemmung-spezialfaelle.html
---

<style>
/* Nur dieses Blatt: Graphen flacher als der Standard */
.ab-szenario .graph-auto { height: 48mm; margin: -5mm 0 -1mm; }
.ab-info .graph-auto { height: 60mm; margin: -4mm 0; }
.ab-beispiel .graph-auto { height: 46mm; margin: -4mm 0; }
.ab-neben { display: flex; gap: 6mm; break-inside: avoid; }
.ab-neben > div { flex: 1; min-width: 0; }
.ab-neben .graph-auto { height: 50mm; margin: -5mm 0 -4mm; }
.ab-inhalt table.ab-ausfuelltabelle th, .ab-inhalt table.ab-ausfuelltabelle td { text-align: center; }
.ab-inhalt table.ab-ausfuelltabelle tr > :first-child { width: auto; }
.ab-inhalt .ab-ausfuelltabelle tbody td { height: 9mm; padding-top: 0; padding-bottom: 0; }
.ab-inhalt table.ab-ausfuelltabelle { margin-top: 1mm; margin-bottom: 1mm; }
[data-ab-training] .ab-training > p { margin-top: 0; margin-bottom: 1mm; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Motorrad fährt an einer Ampel los, beschleunigt und bremst am Ende wieder. In den ersten 9 Sekunden wird der zurückgelegte Weg beschrieben durch

$$s(t)=-0{,}01t^5+0{,}2t^4-1{,}2t^3+3{,}2t^2$$

Dabei ist $t$ die Zeit in Sekunden (s) nach dem Losfahren und $s(t)$ der Weg in Metern. Das Diagramm zeigt die **Ableitung** $s'(t)$, also die Geschwindigkeit in Metern pro Sekunde.

{% include graph.html
   funktionen='[{"name":"s\u2032(t)", "term":"-0.05*x^4+0.8*x^3-3.6*x^2+6.4*x", "color":"#e6194b", "beschriftung_x":4.9, "beschriftung_seite":"links"}]'
   xmin=0 xmax=9 ymin=0 ymax=30 xachse="t in s" yachse="s′(t) in m/s" xdtick=1
%}
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Wann ist das Motorrad am schnellsten? nach etwa <span class="ab-luecke"></span>

b) Beim Gangwechsel bleibt die Geschwindigkeit kurz gleich. Wann ist das? nach etwa <span class="ab-luecke"></span>

c) Wie verändert sich die Geschwindigkeit kurz vor und kurz nach dem Gangwechsel?

<span class="ab-optionen"><span class="ab-kreuz">erst nimmt sie zu, dann ab</span><span class="ab-kreuz">sie nimmt vorher und nachher zu</span></span>

d) Solange $s'$ zunimmt, ist der Graph von $s$ linksgekrümmt. Wo wechselt er die Krümmung?

<span class="ab-optionen"><span class="ab-kreuz">nur beim Gangwechsel</span><span class="ab-kreuz">nur bei der höchsten Geschwindigkeit</span><span class="ab-kreuz">an beiden Stellen</span></span>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) nach etwa 8 Sekunden

b) nach etwa 2 Sekunden

c) sie nimmt vorher und nachher zu

d) nur bei der höchsten Geschwindigkeit, denn dort geht Zunehmen in Abnehmen über
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1.5; min-width:0" markdown="1">
An einer Wendestelle $x_0$ gilt $f^{\prime\prime}(x_0)=0$. Ist außerdem $f^{\prime\prime\prime}(x_0)\neq 0$, liegt sicher eine Wendestelle vor. Ist aber auch $f^{\prime\prime\prime}(x_0)=0$, gibt dieser Test keine Antwort.

Das zeigen die Funktionen $x^4$ und $x^5$. Bei beiden sind an der Stelle $0$ die zweite und die dritte Ableitung null. Das Bild zeigt ihre zweiten Ableitungen $12x^2$ und $20x^3$: Die eine berührt die $x$-Achse nur, die andere schneidet sie. Deshalb hat $x^5$ bei $0$ eine Wendestelle, $x^4$ nicht.

Entscheidend ist also der **Vorzeichenwechsel von $f^{\prime\prime}$**, denn nur dann wechselt die Krümmung.
</div>
<div style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"12x²", "term":"12*x^2", "color":"#4363d8", "beschriftung_x":1.15, "beschriftung_seite":"rechts"}, {"name":"20x³", "term":"20*x^3", "color":"#e6194b", "beschriftung_x":-0.9, "beschriftung_seite":"links"}]'
   xmin=-2 xmax=2 ymin=-20 ymax=25
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Kandidaten:** $f^{\prime\prime}(x)=0$ lösen. Ist $f^{\prime\prime}$ als Produkt gegeben, jeden Faktor einzeln gleich $0$ setzen. Sonst $x$ oder $x^2$ ausklammern, wenn es in jedem Summanden steht. Quadratische Gleichungen mit der $pq$-Formel lösen.
2. **Vorzeichen prüfen:** Die Kandidaten zerlegen die Zahlengerade in Intervalle. In jedem Intervall eine Teststelle in $f^{\prime\prime}$ einsetzen. Dieser Test genügt immer, $f^{\prime\prime\prime}$ ist nicht nötig.
3. **Entscheiden:** Wechselt das Vorzeichen, liegt eine Wendestelle vor, sonst nicht.
4. **Krümmung angeben:** $+$ bedeutet linksgekrümmt, $-$ rechtsgekrümmt. Benachbarte Intervalle mit gleichem Vorzeichen gehören zusammen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die Diagramme zeigen die **zweiten Ableitungen** $f^{\prime\prime}$ und $g^{\prime\prime}$ zweier Funktionen $f$ und $g$. Ergänze die Tabelle mit den größtmöglichen Intervallen. Trage einen Strich ein, wenn es keine Stelle bzw. kein Intervall gibt.

<div class="ab-neben">
<div>
{% include graph.html
   funktionen='[{"name":"f\u2033(x)", "term":"0.25*(x+2)^2*(x-3)", "color":"#e6194b", "beschriftung_x":3.8, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=5 ymin=-6 ymax=6 xdtick=1
%}
</div>
<div>
{% include graph.html
   funktionen='[{"name":"g\u2033(x)", "term":"-0.5*(x-1)^2", "color":"#e6194b", "beschriftung_x":-1.6, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=5 ymin=-6 ymax=6 xdtick=1
%}
</div>
</div>

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:24mm">Funktion</th><th style="width:34mm">Wendestelle</th><th>linksgekrümmt auf</th><th>rechtsgekrümmt auf</th></tr></thead>
<tbody>
<tr><td>$f$</td><td></td><td></td><td></td></tr>
<tr><td>$g$</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $f$: Wendestelle $x=3$, linksgekrümmt auf $[3;\infty)$, rechtsgekrümmt auf $(-\infty;3]$. Bei $x=-2$ berührt der Graph von $f^{\prime\prime}$ die $x$-Achse nur, das Vorzeichen bleibt negativ.
- $g$: keine Wendestelle, nirgends linksgekrümmt, rechtsgekrümmt auf $(-\infty;\infty)$. Bei $x=1$ wechselt $g^{\prime\prime}$ das Vorzeichen nicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Gegeben ist die Funktion $f(x)=0{,}1x^5+x^4+3x^3+4$. Vervollständige die Untersuchung.

Kandidaten bestimmen:

$$
\begin{aligned}
f'(x)&=\luecke[60mm]\\[2mm]
f^{\prime\prime}(x)&=\luecke[60mm]\\[2mm]
x\cdot(\luecke[60mm])&=0
\end{aligned}
$$

Also gilt $\;x=\luecke[15mm]\;$ oder $\;\luecke[50mm]=0 \quad \mid :2$

$$x^2+\luecke[15mm]\,x+\luecke[15mm]=0$$

Mit der $pq$-Formel: $\;x_{1,2}=\luecke[15mm]\pm\sqrt{\luecke[30mm]}=\luecke[15mm]$

Vorzeichen von $f^{\prime\prime}$ prüfen:

<table class="ab-ausfuelltabelle">
<tbody>
<tr><th style="width:34mm">Bereich</th><td>$x<\luecke[15mm]$</td><td>$\luecke[15mm]<x<\luecke[15mm]$</td><td>$x>\luecke[15mm]$</td></tr>
<tr><th>Teststelle</th><td></td><td></td><td></td></tr>
<tr><th>Wert von $f^{\prime\prime}(x)$</th><td></td><td></td><td></td></tr>
<tr><th>Vorzeichen</th><td></td><td></td><td></td></tr>
</tbody>
</table>

Wendestelle beim kleineren Kandidaten? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span>

Wendestelle beim größeren Kandidaten? <span class="ab-optionen"><span class="ab-kreuz">ja</span><span class="ab-kreuz">nein</span></span>

Wendepunkt: $\;W(\luecke[15mm]\mid\luecke[15mm])$

Krümmung: $f$ ist linksgekrümmt auf $\;\luecke[35mm]\;$ und rechtsgekrümmt auf $\;\luecke[35mm]$.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$$
\begin{aligned}
f'(x)&=0{,}5x^4+4x^3+9x^2\\
f^{\prime\prime}(x)&=2x^3+12x^2+18x\\
x\cdot(2x^2+12x+18)&=0
\end{aligned}
$$

Also gilt $x=0$ oder $2x^2+12x+18=0$, vereinfacht $x^2+6x+9=0$.

Mit der $pq$-Formel: $x_{1,2}=-3\pm\sqrt{3^2-9}=-3$

| Bereich | $x<-3$ | $-3<x<0$ | $x>0$ |
|---|---|---|---|
| Teststelle (z. B.) | $x=-4$ | $x=-1$ | $x=1$ |
| Wert von $f^{\prime\prime}(x)$ | $-8$ | $-8$ | $32$ |
| Vorzeichen | $-$ | $-$ | $+$ |

Wendestelle bei $x=-3$: nein, kein Vorzeichenwechsel

Wendestelle bei $x=0$: ja, Wechsel von $-$ nach $+$

Wendepunkt: $f(0)=4$, also $W(0\mid 4)$

Krümmung: $f$ ist linksgekrümmt auf $[0;\infty)$ und rechtsgekrümmt auf $(-\infty;0]$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="10" data-raum="7,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="10" markdown="1">
$$
\begin{aligned}
f'(x)&=x^3-9x^2+27x-6\\
f^{\prime\prime}(x)&=3x^2-18x+27\\
3x^2-18x+27&=0 && \mid :3\\
x^2-6x+9&=0
\end{aligned}
$$

Mit der $pq$-Formel: $x_{1,2}=3\pm\sqrt{3^2-9}=3$

Teststellen: $f^{\prime\prime}(2)=12-36+27=3>0$ und $f^{\prime\prime}(4)=48-72+27=3>0$, also kein Vorzeichenwechsel

a) $x_1$ und $x_2$ existieren nicht

b) $I=(-\infty;\infty)$

c) existiert nicht
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="3" data-raum="6,0,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
$2(x+2)(x^2+4x+4)=0$, also $x=-2$ oder $x^2+4x+4=0$.

Mit der $pq$-Formel: $x_{1,2}=-2\pm\sqrt{2^2-4}=-2$. Es gibt nur den Kandidaten $-2$.

Teststellen:

$$
\begin{aligned}
f^{\prime\prime}(-3)&=2\cdot(-3+2)\cdot(9-12+4)=2\cdot(-1)\cdot 1=-2<0\\
f^{\prime\prime}(-1)&=2\cdot(-1+2)\cdot(1-4+4)=2\cdot 1\cdot 1=2>0
\end{aligned}
$$

Das Vorzeichen wechselt von $-$ nach $+$.

a) $x_1=-2$, $x_2$ existiert nicht

b) $I=[-2;\infty)$

c) $I=(-\infty;-2]$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Der Weg, den das Motorrad seit dem Losfahren zurückgelegt hat, wird für $0\le t\le 9$ beschrieben durch

$$s(t)=-0{,}01t^5+0{,}2t^4-1{,}2t^3+3{,}2t^2 \quad\text{mit}\quad s^{\prime\prime}(t)=-0{,}2(t-8)(t^2-4t+4)$$

Dabei ist $t$ die Zeit in Sekunden und $s(t)$ der Weg in Metern.

a) Berechne alle Stellen mit $s^{\prime\prime}(t)=0$ und entscheide jeweils, ob dort eine Wendestelle liegt.

<div class="ab-raum" style="--zeilen:8"></div>

b) Gib die Krümmungsintervalle für $0\le t\le 9$ an. Was bedeuten sie für die Geschwindigkeit $s'(t)$ des Motorrads?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) $s^{\prime\prime}(t)=0$ gilt für $t=8$ oder $t^2-4t+4=0$.

Mit der $pq$-Formel: $t_{1,2}=2\pm\sqrt{2^2-4}=2$. Die Kandidaten sind also $t=2$ und $t=8$.

Teststellen:

$$
\begin{aligned}
s^{\prime\prime}(0)&=-0{,}2\cdot(-8)\cdot 4=6{,}4>0\\
s^{\prime\prime}(4)&=-0{,}2\cdot(-4)\cdot 4=3{,}2>0\\
s^{\prime\prime}(9)&=-0{,}2\cdot 1\cdot 49=-9{,}8<0
\end{aligned}
$$

Bei $t=2$ wechselt das Vorzeichen nicht: keine Wendestelle. Bei $t=8$ wechselt es von $+$ nach $-$: Wendestelle.

b) $s$ ist linksgekrümmt auf $[0;8]$ und rechtsgekrümmt auf $[8;9]$.

In den ersten 8 Sekunden wird das Motorrad immer schneller, bei $t=2$ bleibt die Geschwindigkeit nur für einen Augenblick gleich. Danach wird es langsamer.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 7" data-zusatz="Woran hätte man am Term $3x^3-12x^2$ ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Gegeben ist die Funktion $f(x)=x^4+kx^2$. Dabei steht $k$ für eine beliebige Zahl.

a) Bestimme die Wendestellen von $f$ für $k=-24$.

<div class="ab-raum" style="--zeilen:5"></div>

b) Für welche Werte von $k$ hat $f$ überhaupt Wendestellen? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) $f'(x)=4x^3-48x$ und $f^{\prime\prime}(x)=12x^2-48$. Aus $12x^2-48=0$ folgt $x^2=4$, also $x=-2$ oder $x=2$.

Teststellen: $f^{\prime\prime}(-3)=60>0$, $f^{\prime\prime}(0)=-48<0$, $f^{\prime\prime}(3)=60>0$. Das Vorzeichen wechselt beide Male, $-2$ und $2$ sind Wendestellen.

b) Es ist $f^{\prime\prime}(x)=12x^2+2k$. Nur für $k<0$ wird $f^{\prime\prime}$ zwischen zwei Nullstellen negativ, dann gibt es zwei Wendestellen. Für $k\ge 0$ ist $f^{\prime\prime}$ nirgends negativ, also gibt es keine. Bei $k=0$ ist zwar $f^{\prime\prime}(0)=0$, aber $12x^2$ wechselt das Vorzeichen nicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,4,5,8,9" data-titel="Abschlusscheck"></div>
</section>
