---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Graphen von Funktion und Ableitung zuordnen"
check_id: analysis__differentialrechnung-ganzrationaler-funktionen__06
gebiet: analysis
lernbereich: differentialrechnung-ganzrationaler-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/arbeitsblatt/06-graphische-deutung-ableitungen.html
---

<style>
/* Nur dieses Blatt: viele Graphen, deshalb flacher als der Standard */
.ab-inhalt .graph-auto { height: 66mm; }
.ab-inhalt .ab-stapel .graph-auto { height: 56mm; margin: -7mm 0 -6mm; }
.ab-inhalt .ab-zeichnen .graph-auto { height: 74mm; margin: 0; }
.ab-training-visual .intro, .ab-training-visual .js-plotly-plot { height: 74mm !important; }
.ab-inhalt .ab-training-visual { height: 63mm; margin: -5mm 0 0; }
.ab-beispiel .graph-auto { margin: -6mm 0 -5mm; }
.ab-graph { margin: -6mm auto -5mm; }
.ab-szenario .ab-graph, .ab-neben .ab-graph { margin-bottom: 1mm; }
.ab-zusatz .ab-graph .graph-auto { height: 58mm; }
/* Trainingsaufgabe: Kästchen neben statt unter der Teilfrage */
[data-ab-training] .ab-teilaufgaben > li > * { display: inline-block; vertical-align: middle; margin: 0.5mm 0 !important; }
[data-ab-training] .ab-teilaufgaben .ab-antwortzeile { margin-left: 6mm !important; }
.ab-neben .ab-graph { margin-top: -8mm; }
.ab-reihe { display: flex; gap: 2mm; break-inside: avoid; margin: 2mm 0; }
.ab-reihe > div { flex: 1; min-width: 0; text-align: center; }
.ab-reihe svg { display: block; margin: 1mm auto 0; }
.ab-neben { display: flex; gap: 6mm; align-items: center; break-inside: avoid; }
.ab-neben > div { flex: 1; min-width: 0; }
</style>

<div class="ab-szenario" markdown="1">
**Szenario.** Eine Radtour führt über einen Berg und durch ein Tal. Der Graph zeigt das Höhenprofil: $h(x)$ ist die Höhe über dem Startpunkt in Metern nach $x$ gefahrenen Kilometern.

<div class="ab-graph" style="width:125mm">
{% include graph.html
   funktionen='[{"name":"h(x)", "term":"4*x^3-42*x^2+120*x", "color":"#4363d8", "beschriftung_x":3.4, "beschriftung_seite":"rechts"}]'
   xmin=0 xmax=6 ymin=0 ymax=120 xachse="x in km" yachse="h(x) in m"
%}
</div>

Die Ableitung $h'(x)$ gibt an, wie steil die Strecke an einer Stelle ist (in Metern Höhenunterschied pro Kilometer).
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Ergänze.

Bergauf geht es von $x=0$ bis $x=\luecke[15mm]$ und von $x=\luecke[15mm]$ bis $x=6$. Am steilsten bergab geht es etwa bei $x=\luecke[15mm]$.

b) Einer der drei Graphen zeigt die Ableitung $h'$. Welcher könnte es sein? <span class="ab-optionen"><span class="ab-kreuz">Graph I</span><span class="ab-kreuz">Graph II</span><span class="ab-kreuz">Graph III</span></span>

<div class="ab-reihe">
<div><strong>Graph I</strong>
<svg viewBox="0 0 120 96" style="height:36mm; max-width:100%; overflow:hidden" font-size="8" fill="#1a1a2e"><path d="M0 0V96M20 0V96M40 0V96M60 0V96M80 0V96M100 0V96M120 0V96M0 96H120M0 80H120M0 64H120M0 48H120M0 32H120M0 16H120M0 0H120" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 48H120M0 0V96" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 78.8C40 -17.2 80 88.4 120 50" stroke="#333" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="20" y="56.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="56.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="60" y="56.5" text-anchor="middle">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="80" y="56.5" text-anchor="middle">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="100" y="56.5" text-anchor="middle">5</text></svg>
</div>
<div><strong>Graph II</strong>
<svg viewBox="0 0 120 96" style="height:36mm; max-width:100%; overflow:hidden" font-size="8" fill="#1a1a2e"><path d="M0 0V96M20 0V96M40 0V96M60 0V96M80 0V96M100 0V96M120 0V96M0 96H120M0 80H120M0 64H120M0 48H120M0 32H120M0 16H120M0 0H120" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 48H120M0 0V96" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 96C40 28.8 80 19.2 120 67.2" stroke="#333" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="20" y="56.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="56.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="60" y="56.5" text-anchor="middle">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="80" y="56.5" text-anchor="middle">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="100" y="56.5" text-anchor="middle">5</text></svg>
</div>
<div><strong>Graph III</strong>
<svg viewBox="0 0 120 96" style="height:36mm; max-width:100%; overflow:hidden" font-size="8" fill="#1a1a2e"><path d="M0 0V96M20 0V96M40 0V96M60 0V96M80 0V96M100 0V96M120 0V96M0 96H120M0 80H120M0 64H120M0 48H120M0 32H120M0 16H120M0 0H120" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 48H120M0 0V96" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 0C40 67.2 80 76.8 120 28.8" stroke="#333" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="20" y="56.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="56.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="60" y="56.5" text-anchor="middle">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="80" y="56.5" text-anchor="middle">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="100" y="56.5" text-anchor="middle">5</text></svg>
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Bergauf von $x=0$ bis $x=2$ und von $x=5$ bis $x=6$. Am steilsten bergab etwa bei $x=3{,}5$.

b) Graph III. Er liegt dort über der $x$-Achse, wo es bergauf geht, und darunter, wo es bergab geht. Bei Graph II ist es umgekehrt. Graph I hat die Form des Höhenprofils und zeigt nicht die Steigung.
</div>
</section>

<div class="ab-info" style="break-inside:avoid" markdown="1">
<div style="display:flex; gap:6mm; align-items:center">
<div style="flex:1; min-width:0" markdown="1">
Die Höhe des Graphen von $f'$ ist an jeder Stelle die Steigung des Graphen von $f$. Untereinander gezeichnet passen beide Graphen so zusammen:

- Wo $f$ **steigt**, liegt $f'$ über der $x$-Achse. Wo $f$ **fällt**, liegt $f'$ darunter.
- Wo $f$ eine **waagrechte Tangente** hat, zum Beispiel in einem **Hoch- oder Tiefpunkt**, hat $f'$ eine Nullstelle.
- Wo $f$ einen **Wendepunkt** hat, ist die Steigung in der Umgebung am größten oder am kleinsten. $f'$ hat dort einen Hoch- oder Tiefpunkt.
- Je **steiler** $f$ verläuft, desto weiter liegt $f'$ von der <span style="white-space:nowrap">$x$-Achse</span> entfernt.

Außerdem sinkt der **Grad** beim Ableiten um 1. Aus einer Funktion dritten Grades (kubisch) wird eine Parabel, aus einer Parabel eine Gerade und aus einer Geraden eine waagrechte Gerade.
</div>
<div class="ab-stapel" style="flex:1; min-width:0">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.25*x^3+0.75*x^2+2.25*x-1", "color":"#4363d8", "beschriftung_x":-2.6, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":-1,"y":-2.25,"text":"T","label":"T","label_seite":"unten"},{"x":1,"y":1.75,"text":"W","label":"W","label_seite":"rechts_unten"},{"x":3,"y":5.75,"text":"H","label":"H","label_seite":"oben"}]'
   hilfslinien='[]'
   xmin=-3 xmax=5 ymin=-5 ymax=8 xdtick=1
%}
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"-0.75*x^2+1.5*x+2.25", "color":"#e6194b", "beschriftung_x":3.8, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":-1,"y":0,"text":"Nullstelle"},{"x":1,"y":3,"text":"Hochpunkt"},{"x":3,"y":0,"text":"Nullstelle"}]'
   xmin=-3 xmax=5 ymin=-6 ymax=5 xdtick=1
%}
</div>
</div>
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

So ordnest du mehrere Graphen zu:

1. **Zusatzangabe nutzen:** Eine Angabe wie $f(2)=3$ bedeutet, dass der gesuchte Graph durch den Punkt $(2 \mid 3)$ geht. Damit ist der erste Graph gefunden.
2. **Partner suchen:** Zuerst prüfen, welche Graphen vom Grad her passen. Dann besondere Stellen vergleichen.
3. **Vorzeichen prüfen:** Passen mehrere Graphen, entscheidet, wo $f$ steigt und wo $f$ fällt.
4. **Übriges Paar zuordnen:** Mit den restlichen Graphen genauso vorgehen. Ein Graph ohne Partner bleibt übrig.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die obere Reihe zeigt die Graphen von vier Funktionen, die untere Reihe die Graphen ihrer Ableitungen in anderer Reihenfolge. Ordne zu.

<div class="ab-reihe">
<div>$f_1$
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 -110C20 50 40 90 60 10" stroke="#4363d8" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div>$f_2$
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 170C20 10 40 -30 60 50" stroke="#4363d8" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div>$f_3$
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 87.5C20 -47.5 40 87.5 60 -47.5" stroke="#4363d8" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div>$f_4$
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 -10C20 10 40 30 60 50" stroke="#4363d8" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
</div>
<div class="ab-reihe">
<div><strong>A</strong>
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 -37.5C20 52.5 40 52.5 60 -37.5" stroke="#e6194b" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div><strong>B</strong>
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 40C20 40 40 40 60 40" stroke="#e6194b" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="27" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="27" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="27" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div><strong>C</strong>
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 110C20 70 40 30 60 -10" stroke="#e6194b" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
<div><strong>D</strong>
<svg viewBox="0 0 60 60" style="height:36mm; max-width:100%; overflow:hidden" font-size="5.5" fill="#1a1a2e"><path d="M0 0V60M10 0V60M20 0V60M30 0V60M40 0V60M50 0V60M60 0V60M0 60H60M0 50H60M0 40H60M0 30H60M0 20H60M0 10H60M0 0H60" stroke="#ccc" stroke-width=".5" fill="none"/><path d="M0 30H60M30 0V60" stroke="#555" stroke-width="1.2" fill="none"/><path d="M0 -50C20 -10 40 30 60 70" stroke="#e6194b" stroke-width="1.8" fill="none"/><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="10" y="38.5" text-anchor="middle">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="40" y="38.5" text-anchor="middle">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="50" y="38.5" text-anchor="middle">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="52.5" text-anchor="end">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="22.5" text-anchor="end">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.5" x="28" y="12.5" text-anchor="end">2</text></svg>
</div>
</div>

$f_1$: Graph $\luecke[15mm]$ $\qquad f_2$: Graph $\luecke[15mm]$ $\qquad f_3$: Graph $\luecke[15mm]$ $\qquad f_4$: Graph $\luecke[15mm]$

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
- $f_1$: Graph C. Die Parabel hat bei $x=1$ einen Tiefpunkt, die Ableitung wechselt dort von $-$ nach $+$.
- $f_2$: Graph D. Die Parabel hat bei $x=1$ einen Hochpunkt, die Ableitung wechselt dort von $+$ nach $-$.
- $f_3$: Graph A. Der Graph steigt überall außer bei $x=0$, dort ist die Tangente waagrecht. Die Ableitung berührt bei $x=0$ die $x$-Achse.
- $f_4$: Graph B. Die Gerade hat überall die Steigung $-1$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die fünf Graphen $a$ bis $e$ zeigen die Funktionen $f$, $f'$, $g$, $g'$ sowie einen weiteren Graphen. Zusätzlich ist bekannt: $f'(0)=-2$. Ergänze die Lücken.

<div class="ab-graph" style="width:135mm">
{% include graph.html
   funktionen='[{"name":"a", "term":"x-1", "color":"#e6194b", "beschriftung_x":3.6, "beschriftung_seite":"rechts_unten"},{"name":"b", "term":"x^2-x-2", "color":"#3cb44b", "beschriftung_x":3.1, "beschriftung_seite":"links"},{"name":"c", "term":"-0.5*x^2+x+3", "color":"#4363d8", "beschriftung_x":1.2, "beschriftung_seite":"oben"},{"name":"d", "term":"x^3/3-x^2/2-2*x+1", "color":"#f58231", "beschriftung_x":2, "beschriftung_seite":"unten"},{"name":"e", "term":"1-x", "color":"#911eb4", "beschriftung_x":-3.5, "beschriftung_seite":"rechts"}]'
   xmin=-4 xmax=4 ymin=-6 ymax=6 xdtick=1
%}
</div>

- **Zusatzangabe:** Der Graph von $f'$ geht durch den Punkt $(0 \mid -2)$. Das ist Graph $\luecke[15mm]$.
- **Partner:** $f'$ ist eine Parabel, also ist $f$ eine Funktion $\luecke[25mm]$ Grades. Die Nullstellen von $f'$ sind $x_1=\luecke[15mm]$ und $x_2=\luecke[15mm]$. Dort hat $f$ einen Hoch- und einen Tiefpunkt. Das passt zu Graph $\luecke[15mm]$.
- **Übriges Paar:** Von den übrigen Graphen ist nur Graph $\luecke[15mm]$ eine Parabel, er gehört also zu $g$. Seine Ableitung ist eine Gerade. Beide Geraden haben die Nullstelle $x=\luecke[15mm]$.
- **Vorzeichen:** Links von dieser Stelle verläuft $g$ <span class="ab-optionen"><span class="ab-kreuz">steigend</span><span class="ab-kreuz">fallend</span></span>. Der Graph von $g'$ liegt dort also <span class="ab-optionen"><span class="ab-kreuz">über der $x$-Achse</span><span class="ab-kreuz">unter der $x$-Achse</span></span>. Das ist Graph $\luecke[15mm]$.
- **Ergebnis:** $f=\luecke[15mm]$, $f'=\luecke[15mm]$, $g=\luecke[15mm]$, $g'=\luecke[15mm]$. Übrig bleibt Graph $\luecke[15mm]$.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
- Zusatzangabe: Graph $b$
- Partner: dritten Grades, $x_1=-1$ und $x_2=2$, Graph $d$
- Übriges Paar: Graph $c$, Nullstelle $x=1$
- Vorzeichen: $g$ steigt, $g'$ liegt über der $x$-Achse, Graph $e$
- Ergebnis: $f=d$, $f'=b$, $g=c$, $g'=e$. Übrig bleibt Graph $a$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-beschriftung='[{"name":"a","beschriftung_x":0.5,"beschriftung_seite":"oben"},{"name":"b","beschriftung_x":-3,"beschriftung_seite":"rechts"},{"name":"c","beschriftung_x":2.5,"beschriftung_seite":"rechts"},{"name":"d","beschriftung_x":-1.5,"beschriftung_seite":"oben"},{"name":"e","beschriftung_x":2.5,"beschriftung_seite":"oben"}]' data-raum="0,0,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) Graph $e$: Aus $f'(1)=3$ folgt, dass $f'$ Graph $a$ ist (siehe d). $f'$ hat die Nullstellen $x=-1{,}5$ (Wechsel von $-$ nach $+$) und $x=2{,}5$ (Wechsel von $+$ nach $-$). $f$ hat dort also einen Tief- und einen Hochpunkt. Bei Graph $d$ ist es umgekehrt.

b) Graph $d$: Er ist der zweite kubische Graph.

c) Graph $b$: Er ist die zweite Parabel und passt zu $d$. $g$ hat bei $x=-1{,}5$ einen Hochpunkt und bei $x=2{,}5$ einen Tiefpunkt, $g'$ wechselt dort von $+$ nach $-$ und von $-$ nach $+$.

d) Graph $a$: Nur er geht durch den Punkt $(1 \mid 3)$. Die Gerade $c$ bleibt übrig.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div class="ab-neben" markdown="1">
<div markdown="1">
Eine Drohne startet zum Zeitpunkt $t=0$ und fliegt 5 Sekunden lang. Dabei ist $h(t)$ ihre Höhe in Metern und $h'(t)$ ihre Steiggeschwindigkeit in Metern pro Sekunde, $t$ in Sekunden. Das Diagramm zeigt die Graphen von $h$ und $h'$.
</div>
<div class="ab-graph" style="flex:1.5">
{% include graph.html
   funktionen='[{"name":"A", "term":"6*x-1.5*x^2", "color":"#333333", "beschriftung_x":4.6, "beschriftung_seite":"links_unten"},{"name":"B", "term":"3*x^2-0.5*x^3", "color":"#333333", "beschriftung_x":3.2, "beschriftung_seite":"links"}]'
   xmin=0 xmax=5 ymin=-10 ymax=20 xachse="t in s"
%}
</div>
</div>

a) Welcher Graph gehört zu $h$, welcher zu $h'$? Begründe mit der Stelle $t=4$.

<div class="ab-raum" style="--zeilen:3"></div>

b) Wann steigt die Drohne am schnellsten? Wie schnell steigt sie dann?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Graph B gehört zu $h$, Graph A zu $h'$. Bei $t=4$ hat Graph B einen Hochpunkt und Graph A eine Nullstelle mit Wechsel von $+$ nach $-$. Umgekehrt passt es nicht: Graph A hat bei $t=2$ einen Hochpunkt, Graph B dort aber keine Nullstelle.

b) Nach 2 Sekunden, dort hat $h'$ den Hochpunkt. Die Drohne steigt dann mit 6 Metern pro Sekunde.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 6" data-zusatz="Vergleiche $f$ und den gewählten Graphen zwischen $x=0$ und $x=1$. Woran erkennt man dort sofort, dass die Zuordnung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

Das linke Diagramm zeigt den Graphen einer Funktion $f$. Im Wendepunkt $W$ beträgt die Steigung $3$. Skizziere den Graphen der Ableitung $f'$ in das rechte Diagramm.

<div class="ab-neben" style="gap:2mm; margin:-6mm 0 -4mm">
<div class="ab-zeichnen">
{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.25*x^3+3*x", "color":"#4363d8", "beschriftung_x":3.3, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":0,"y":0,"text":"W","label":"W","label_seite":"rechts_unten"}]'
   xmin=-4 xmax=4 ymin=-6 ymax=5 xdtick=1 ydtick=1
%}
</div>
<div class="ab-zeichnen">
{% include graph.html
   funktionen='[]'
   xmin=-4 xmax=4 ymin=-6 ymax=5 xdtick=1 ydtick=1
%}
</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
$f$ hat bei $x=-2$ einen Tiefpunkt und bei $x=2$ einen Hochpunkt. Dort hat $f'$ Nullstellen. Zwischen ihnen steigt $f$, also liegt $f'$ dort über der $x$-Achse, außerhalb darunter. Im Wendepunkt bei $x=0$ ist die Steigung mit $3$ am größten, dort hat $f'$ den Hochpunkt $(0 \mid 3)$.

<div class="ab-graph" style="width:100mm">
{% include graph.html
   funktionen='[{"name":"f\u2032(x)", "term":"-0.75*x^2+3", "color":"#e6194b", "beschriftung_x":2.6, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":-2,"y":0,"text":"Nullstelle"},{"x":2,"y":0,"text":"Nullstelle"},{"x":0,"y":3,"text":"Hochpunkt"}]'
   xmin=-4 xmax=4 ymin=-6 ymax=5 xdtick=1 ydtick=1
%}
</div>
</div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Das Diagramm zeigt Ausschnitte der Graphen zweier Funktionen $u$ und $v$. Eine der beiden Funktionen ist die Ableitung der anderen.

<div class="ab-graph" style="width:135mm">
{% include graph.html
   funktionen='[{"name":"u(x)", "term":"2*cos(pi*x/3)", "color":"#4363d8", "beschriftung_x":0.4, "beschriftung_seite":"rechts"},{"name":"v(x)", "term":"-2*pi/3*sin(pi*x/3)", "color":"#e6194b", "dash":"dash", "beschriftung_x":-1.9, "beschriftung_seite":"links"}]'
   xmin=-4 xmax=4 ymin=-3 ymax=3 xdtick=1
%}
</div>

a) Warum lässt sich mit den Extremstellen und Nullstellen allein nicht entscheiden, welche Funktion die Ableitung ist?

<div class="ab-raum" style="--zeilen:3"></div>

b) Entscheide mit dem Vorzeichen, welche Funktion die Ableitung ist.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Die Stellen passen in beide Richtungen: Wo $u$ einen Hoch- oder Tiefpunkt hat ($x=-3$, $x=0$, $x=3$), hat $v$ eine Nullstelle. Wo $v$ einen Hoch- oder Tiefpunkt hat ($x=-1{,}5$, $x=1{,}5$), hat $u$ eine Nullstelle.

b) Zwischen $x=0$ und $x=3$ fällt $u$, und $v$ ist dort negativ. Zwischen $x=-3$ und $x=0$ steigt $u$, und $v$ ist dort positiv. Das passt zu $v=u'$. Umgekehrt passt es nicht: Zwischen $x=0$ und $x=1{,}5$ fällt $v$, aber $u$ ist dort positiv.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,7,8,9" data-titel="Abschlusscheck"></div>
</section>
