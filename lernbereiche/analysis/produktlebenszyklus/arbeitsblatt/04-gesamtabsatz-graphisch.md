---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Gesamtabsatz als Fläche unter dem Graphen"
check_id: analysis__produktlebenszyklus__04
gebiet: analysis
lernbereich: produktlebenszyklus
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/produktlebenszyklus/arbeitsblatt/04-gesamtabsatz-graphisch.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller bringt eine neue Spielkonsole auf den Markt. Ihr monatlicher Absatz wird beschrieben durch

$$
a(t)=(t^2+t-4)e^{-0{,}25t}+4
$$

Dabei ist $t$ die Zeit in Monaten seit der Markteinführung und $a(t)$ der Absatz in Mengeneinheiten pro Monat (ME/Monat); 1 ME entspricht 1 000 Konsolen. Zur Kontrolle: Nach 8 Monaten erreicht der monatliche Absatz mit ca. 13,20 ME/Monat seinen höchsten Wert, langfristig nähert er sich 4 ME/Monat.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>$a(8)\approx 13{,}20$ bedeutet: Acht Monate nach der Markteinführung werden ca. 13 200 Konsolen pro Monat verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>$a(8)\approx 13{,}20$ bedeutet: In den ersten acht Monaten werden insgesamt ca. 13 200 Konsolen verkauft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Würden drei Monate lang konstant 10 ME pro Monat verkauft, kämen in diesen drei Monaten insgesamt 30 ME zusammen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Im zweiten Quartal (Ende des 3. bis Ende des 6. Monats) werden insgesamt mehr Konsolen verkauft als im ersten Quartal.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $a(8)$ ist ein Funktionswert, also der Absatz *pro Monat* zum Zeitpunkt $t=8$.
2. Falsch: $a(8)$ sagt nichts darüber, wie viele Konsolen bis dahin insgesamt verkauft wurden. Das sind viel mehr, weil in jedem der acht Monate verkauft wird.
3. Richtig: $3\text{ Monate}\cdot 10\,\text{ME/Monat}=30\,\text{ME}$.
4. Richtig: Der Absatz steigt bis zu seinem höchsten Wert bei $t=8$. Im zweiten Quartal ist er deshalb zu jedem Zeitpunkt höher als im ersten.
</div>
</section>

<div class="ab-info" markdown="1">
Der Funktionswert $a(t)$ ist eine **Rate**: Er gibt an, wie viel zum Zeitpunkt $t$ *pro Monat* abgesetzt wird. Wäre der Absatz in einem Zeitraum konstant, ergäbe sich der Gesamtabsatz als Rechteck: Breite in Monaten mal Höhe in ME/Monat ergibt ME. Weil sich $a(t)$ ständig ändert, zerlegt man den Zeitraum gedanklich in schmale Streifen, von denen jeder näherungsweise ein Rechteck ist. Mit immer schmaleren Streifen bleibt genau die **Fläche zwischen dem Graphen von $a$ und der $t$-Achse** übrig. Sie ist der **Gesamtabsatz** im Zeitraum von $t_1$ bis $t_2$, geschrieben

$$
\int_{t_1}^{t_2} a(t)\,dt \quad\text{(in ME)}.
$$

Ohne Rechner lässt sich diese Fläche mit Rechtecken abschätzen.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der monatliche Absatz der Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat). Gesucht ist der Gesamtabsatz in den ersten acht Monaten. Die Tabelle zeigt gerundete Funktionswerte.

| $t$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $a(t)$ | 0 | 2,4 | 5,2 | 7,8 | 9,9 | 11,4 | 12,5 | 13,0 | 13,2 |

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":2.6, "beschriftung_seite":"links"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=9
   ymin=0
   ymax=14
   xdtick=1
   ydtick=2
%}

a) Zeichne über jedem der ersten acht Monate einen Balken ein: Breite 1 Monat, Höhe gleich dem Absatz am **Ende** des Monats (rechter Rand). Kreuze an.

<span class="ab-optionen"><span class="ab-kreuz">Die Balken ragen über den Graphen hinaus.</span><span class="ab-kreuz">Die Balken liegen unter dem Graphen.</span></span>

b) Berechne die Gesamtfläche der Balken aus a). Was folgt daraus für den Gesamtabsatz der ersten acht Monate?

<div class="ab-raum" style="--zeilen:3"></div>

c) Nimm stattdessen als Höhe den Absatz am **Anfang** jedes Monats (linker Rand). Berechne die Gesamtfläche dieser Balken und gib an, zwischen welchen Werten der Gesamtabsatz der ersten acht Monate liegt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) Weil $a$ auf $[0;8]$ steigt, ist der Absatz am Monatsende der größte Wert im Monat: Die Balken ragen über den Graphen hinaus.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":2.6, "beschriftung_seite":"links"}
   ]'
   flaechen='[
    {"term":"2.4+0*x", "von":0, "bis":1, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"5.2+0*x", "von":1, "bis":2, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"7.8+0*x", "von":2, "bis":3, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"9.9+0*x", "von":3, "bis":4, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"11.4+0*x", "von":4, "bis":5, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"12.5+0*x", "von":5, "bis":6, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"13+0*x", "von":6, "bis":7, "farbe":"rgba(120,120,120,0.25)"},
    {"term":"13.2+0*x", "von":7, "bis":8, "farbe":"rgba(120,120,120,0.25)"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=9
   ymin=0
   ymax=14
   xdtick=1
   ydtick=2
%}

b) Jeder Balken ist 1 Monat breit:

$$
1\cdot(2{,}4+5{,}2+7{,}8+9{,}9+11{,}4+12{,}5+13{,}0+13{,}2)=75{,}4\text{ ME}
$$

Die Balken ragen über den Graphen hinaus, also werden in den ersten acht Monaten weniger als 75,4 ME abgesetzt.

c) Jetzt liegen die Balken unter dem Graphen:

$$
1\cdot(0+2{,}4+5{,}2+7{,}8+9{,}9+11{,}4+12{,}5+13{,}0)=62{,}2\text{ ME}
$$

Der Gesamtabsatz der ersten acht Monate liegt zwischen 62,2 ME und 75,4 ME, also zwischen ca. 62 200 und 75 400 Konsolen. (Mit dem Rechner: $\int_0^8 a(t)\,dt\approx 69{,}05$ ME.)
</div>
</section>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Wert eines Kästchens:** Kästchenbreite in Zeiteinheiten mal Kästchenhöhe in ME pro Zeiteinheit. Er zeigt, wie viel ME eine Fläche im Diagramm bedeutet.
- **Grenzen abschätzen:** Liegt der Graph auf $[t_1;t_2]$ zwischen $m$ und $M$, liegt der Gesamtabsatz zwischen $(t_2-t_1)\cdot m$ und $(t_2-t_1)\cdot M$. Genauer wird es mit schmaleren Rechtecken: Steigt $a$, liegen Rechtecke mit der Höhe am rechten Rand über dem Graphen und mit der Höhe am linken Rand darunter; fällt $a$, ist es umgekehrt.
- **Schätzwert:** z. B. der Mittelwert aus Unter- und Obergrenze.
- **Durchschnittlicher Absatz:** Höhe des Rechtecks mit gleicher Fläche über demselben Zeitraum, also Gesamtabsatz geteilt durch $t_2-t_1$, in ME/Monat.
- **Aussage prüfen:** eine passende Grenze suchen. Liegt eine Untergrenze schon über dem behaupteten Wert oder eine Obergrenze darunter, ist die Frage entschieden.
- Für den **jährlichen Umsatz** $u(t)$ in GE/Jahr gilt dasselbe: Die Fläche ist der Gesamtumsatz in GE.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Der monatliche Absatz der Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat, 1 ME entspricht 1 000 Konsolen). Im markierten Zeitraum fällt $a$. Es gilt $a(8)\approx 13{,}2$, $a(12)\approx 11{,}6$, $a(16)\approx 8{,}9$, $a(20)\approx 6{,}8$ und $a(24)\approx 5{,}5$. Vervollständige die Lücken.

{% include graph.html
   funktionen='[
    {"name":"a(t)", "term":"(x^2+x-4)*exp(-0.25*x)+4", "beschreibung":"monatlicher Absatz der Spielkonsole", "color":"#1f77b4", "beschriftung_x":4, "beschriftung_seite":"links"}
   ]'
   flaechen='[
    {"term":"(x^2+x-4)*exp(-0.25*x)+4", "von":8, "bis":24, "farbe":"rgba(31,119,180,0.25)"}
   ]'
   xachse="Zeit t in Monaten"
   yachse="Absatz in ME/Monat"
   xmin=0
   xmax=24
   ymin=0
   ymax=14
   xdtick=2
   ydtick=2
%}

a) Ein Kästchen des Gitters steht für $\luecke[15mm]\text{ Monate}\cdot\luecke[15mm]\text{ ME/Monat}=\luecke[15mm]\text{ ME}$.

b) **Fläche deuten:** Die markierte Fläche entspricht dem Integral $\displaystyle\int_{\luecke[15mm]}^{\luecke[15mm]} a(t)\,dt$, also dem Gesamtabsatz vom Ende des <span class="ab-luecke"></span> bis zum Ende des <span class="ab-luecke"></span> Monats.

c) **Aussage prüfen:** „Im markierten Zeitraum werden mehr als 125 000 Konsolen verkauft.“

Zeichne vier Rechtecke der Breite 4 Monate ein, die unter dem Graphen liegen. Weil $a$ fällt, ist ihre Höhe der Funktionswert am <span class="ab-luecke"></span> Rand.

$$
\int_8^{24} a(t)\,dt>4\cdot\luecke[15mm]+4\cdot\luecke[15mm]+4\cdot\luecke[15mm]+4\cdot\luecke[15mm]=\luecke[20mm]\text{ ME}
$$

125 000 Konsolen sind <span class="ab-luecke"></span> ME. Die Aussage ist <span class="ab-luecke"></span>.

d) **Schätzwert:** Rechtecke der Breite 4 Monate mit der Höhe am linken Rand liegen über dem Graphen und ergeben zusammen 162,0 ME. Ein Schätzwert ist der Mittelwert aus Unter- und Obergrenze:

$$
\int_8^{24} a(t)\,dt\approx\frac{\luecke[20mm]+162{,}0}{2}=\luecke[20mm]\text{ ME}
$$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $2\text{ Monate}\cdot 2\,\text{ME/Monat}=4\,\text{ME}$

b) $\int_8^{24} a(t)\,dt$: Gesamtabsatz vom Ende des 8. bis zum Ende des 24. Monats.

c) Weil $a$ fällt, liegen Rechtecke mit der Höhe am rechten Rand unter dem Graphen:

$$
\int_8^{24} a(t)\,dt>4\cdot 11{,}6+4\cdot 8{,}9+4\cdot 6{,}8+4\cdot 5{,}5=131{,}2\text{ ME}
$$

125 000 Konsolen sind 125 ME. Wegen $131{,}2>125$ ist die Aussage wahr.

d) Obergrenze: $4\cdot 13{,}2+4\cdot 11{,}6+4\cdot 8{,}9+4\cdot 6{,}8=162{,}0$ ME. Schätzwert:

$$
\int_8^{24} a(t)\,dt\approx\frac{131{,}2+162{,}0}{2}=146{,}6\text{ ME}
$$

Mit dem Rechner: $\int_8^{24} a(t)\,dt\approx 146{,}78$ ME.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="7" data-raum="0,1,4,0,3,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="7" markdown="1">
a) Gesamtumsatz in den ersten 3 Jahren (in GE)

b) Ein Kästchen: $0{,}5\text{ Jahre}\cdot 2\,\text{GE/Jahr}=1\,\text{GE}$

c) Am Gitter abgelesen (auf halbe Einheiten): Rechtecke der Breite 1 Jahr mit dem kleinsten bzw. größten Wert in jedem Jahr ergeben die Unter- und die Obergrenze:

$$
\begin{aligned}
1\cdot(3{,}5+7{,}5+11{,}5+12)&=34{,}5\text{ GE}\\
1\cdot(7{,}5+11{,}5+13+13)&=45\text{ GE}
\end{aligned}
$$

Schätzwert $\frac{34{,}5+45}{2}\approx 39{,}8$ GE, also durchschnittlich ca. $39{,}8:4\approx 10$ GE/Jahr (genau $\approx 9{,}96$ GE/Jahr).

d) $\int_3^6 u(t)\,dt$

e) Wahr: Rechtecke der Breite 1 Jahr mit dem kleinsten Wert in jedem Jahr, auf halbe Einheiten abgerundet, liegen sicher unter dem Graphen:

$$
1\cdot(3{,}5+7+11{,}5+11{,}5+10+8+6{,}5)=58\text{ GE}>47\text{ GE}
$$

f) $u$ steigt auf $[0;2]$. Am Gitter liest man $u(0)\approx 3{,}5$, $u(0{,}5)\approx 5$, $u(1)\approx 7{,}5$, $u(1{,}5)\approx 10$ und $u(2)\approx 11{,}5$ ab. Streifen der Breite 0,5 Jahre mit der Höhe am linken bzw. rechten Rand:

$$
\begin{aligned}
0{,}5\cdot(3{,}5+5+7{,}5+10)&=13\text{ GE}\\
0{,}5\cdot(5+7{,}5+10+11{,}5)&=17\text{ GE}
\end{aligned}
$$

Schätzwert: $\frac{13+17}{2}=15$ GE (genau $\approx 14{,}76$ GE).
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,3,2" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne Rechtecke erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Der monatliche Absatz der Spielkonsole wird beschrieben durch $a(t)=(t^2+t-4)e^{-0{,}25t}+4$ ($t$ in Monaten seit der Markteinführung, $a(t)$ in ME/Monat). Auf $[0;8]$ steigt $a$ von $a(0)=0$ auf $a(8)\approx 13{,}20$. Der Zeitraum $[0;8]$ wird in $n$ gleich breite Streifen der Breite $h=\frac{8}{n}$ geteilt. Über jedem Streifen steht ein Rechteck mit der Höhe am rechten Rand (Obergrenze) und eines mit der Höhe am linken Rand (Untergrenze).

a) Begründe: Obergrenze und Untergrenze unterscheiden sich um genau $h\cdot\big(a(8)-a(0)\big)$. Eine Skizze kann helfen.

<div class="ab-raum" style="--zeilen:4"></div>

b) Bestimme, wie viele Streifen man mindestens braucht, damit Ober- und Untergrenze weniger als 1 ME auseinanderliegen.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Mit den Stellen $0=t_0<t_1<\ldots<t_n=8$ gilt

$$
\begin{aligned}
\text{Obergrenze}&=h\cdot\big(a(t_1)+a(t_2)+\ldots+a(t_n)\big)\\
\text{Untergrenze}&=h\cdot\big(a(t_0)+a(t_1)+\ldots+a(t_{n-1})\big)
\end{aligned}
$$

Bis auf $a(t_n)$ und $a(t_0)$ kommen in beiden Summen dieselben Werte vor. Die Differenz ist deshalb $h\cdot\big(a(t_n)-a(t_0)\big)=h\cdot\big(a(8)-a(0)\big)$. Anschaulich: Die Überstände der oberen Rechtecke lassen sich zu einer Säule der Breite $h$ und der Höhe $a(8)-a(0)$ übereinanderschieben.

b) Bedingung: $\frac{8}{n}\cdot 13{,}20<1 \Leftrightarrow n>8\cdot 13{,}20=105{,}6$. Man braucht mindestens 106 Streifen, jeder also schmaler als ein Zehntel Monat.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,4,6,7" data-titel="Abschlusscheck"></div>
</section>
