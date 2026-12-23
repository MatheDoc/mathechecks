---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Bögen und Flugbahnen beschreiben"
check_id: analysis__quadratische-funktionen__11
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/11-boegen-flugbahnen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Sportverein überdacht seinen Platz im Winter mit einer Traglufthalle. Von vorn gesehen hat die Halle die Form einer **Parabel**. Sie ist am Boden 30 m breit und in der Mitte 9 m hoch. Der Lautsprecher $L$ hängt 10 m vom linken Rand entfernt in 6 m Höhe. Um mit der Halle zu rechnen, legt man ein Koordinatensystem fest: Eine Einheit entspricht einem Meter, die $x$-Achse zeigt waagerecht nach rechts, die $y$-Achse senkrecht nach oben. Für den Ursprung kommen drei Stellen infrage: ①, ② oder ③.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 66" style="display:block; width:150mm; height:66mm; margin:2mm auto 0" font-family="Times New Roman, serif" font-size="4.6" text-anchor="middle" role="img" aria-label="Parabelförmiger Querschnitt der Halle, 30 m breit und 9 m hoch, mit drei möglichen Ursprüngen: 1 am Boden in der Mitte, 2 am linken Rand am Boden, 3 im höchsten Punkt"><path d="M15 51 Q75 -21 135 51 Z" fill="#ffffff" stroke="#222" stroke-width="0.7"/><path d="M5 51H145" stroke="#222" stroke-width="0.4"/><path d="M75 17.6V48.4" stroke="#555" stroke-width="0.35" stroke-dasharray="1.6 1.2"/><text x="81" y="35">9 m</text><g stroke="#555" stroke-width="0.35" fill="none"><path d="M15 53V63M135 53V63M15 61H135"/><path d="M17.5 59.8L15 61L17.5 62.2M132.5 59.8L135 61L132.5 62.2"/></g><rect x="68" y="58" width="14" height="6" fill="#f3f3f3"/><text x="75" y="62.6">30 m</text><circle cx="55" cy="27" r="1" fill="#222"/><text x="59" y="28.6" font-style="italic">L</text><g fill="#222"><circle cx="75" cy="51" r="1"/><circle cx="15" cy="51" r="1"/><circle cx="75" cy="15" r="1"/><circle cx="135" cy="51" r="1"/></g><g fill="#fff" stroke="#222" stroke-width="0.35"><circle cx="70" cy="46.6" r="2.7"/><circle cx="10" cy="46.6" r="2.7"/><circle cx="75" cy="9.6" r="2.7"/></g><g font-size="4.2"><text x="70" y="48.1">1</text><text x="10" y="48.1">2</text><text x="75" y="11.1">3</text></g><g font-style="italic"><text x="12" y="57">A</text><text x="138" y="57">B</text><text x="81" y="13.4">C</text></g></svg>

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Gib die Koordinaten der Punkte in jedem der drei Koordinatensysteme an. $B$ ist schon eingetragen.

| Ursprung | Punkt $A$ | Punkt $C$ | Punkt $L$ | Punkt $B$ |
|---|---|---|---|---|
| ① | | | | $(15 \mid 0)$ |
| ② | | | | $(30 \mid 0)$ |
| ③ | | | | $(15 \mid -9)$ |
{: .ab-ausfuelltabelle}

b) Was ist in allen drei Koordinatensystemen gleich? Kreuze alles Passende an.

<div style="display:grid; grid-template-columns:78mm auto; row-gap:2mm">
<div><span class="ab-kreuz"></span> die Breite der Halle am Boden</div>
<div><span class="ab-kreuz"></span> die $x$-Koordinate des Lautsprechers</div>
<div><span class="ab-kreuz"></span> die $y$-Koordinate des höchsten Punkts</div>
<div><span class="ab-kreuz"></span> die Höhe des Lautsprechers über dem Boden</div>
</div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Ursprung | $A$ | $C$ | $L$ | $B$ |
|---|---|---|---|---|
| ① | $(-15 \mid 0)$ | $(0 \mid 9)$ | $(-5 \mid 6)$ | $(15 \mid 0)$ |
| ② | $(0 \mid 0)$ | $(15 \mid 9)$ | $(10 \mid 6)$ | $(30 \mid 0)$ |
| ③ | $(-15 \mid -9)$ | $(0 \mid 0)$ | $(-5 \mid -3)$ | $(15 \mid -9)$ |

b) Gleich sind die Breite der Halle (30 m) und die Höhe des Lautsprechers über dem Boden (6 m). Koordinaten hängen dagegen vom Ursprung ab.
</div>
</section>

<div class="ab-info" markdown="1">
Zu jedem Ursprung gehört eine andere Funktionsgleichung, obwohl der Bogen derselbe ist. Nur der **Öffnungsfaktor** $a$, der Faktor vor $x^2$, bleibt gleich, denn die Form ändert sich nicht. Bei Bögen ist $a$ negativ, der **Scheitelpunkt** ist der höchste Punkt. Bei durchhängenden Seilen, Ketten und Rinnen ist $a$ positiv, der Scheitelpunkt ist der tiefste Punkt.

Auch **Flugbahnen** von Bällen oder Wasserstrahlen sind annähernd Parabeln. Der Ursprung liegt hier meist auf dem Boden senkrecht unter dem Abwurfpunkt:

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.2*(x-3)^2+3.2", "beschriftung_x":5.4, "beschriftung_seite":"rechts"}]'
   punkte='[{"x":0,"y":1.4,"text":"Abwurfpunkt","label":"Abwurfhöhe f(0)","label_seite":"rechts_unten"},{"x":3,"y":3.2,"text":"Scheitelpunkt","label":"größte Höhe im Scheitelpunkt","label_seite":"oben"},{"x":7,"y":0,"text":"Aufprallpunkt","label":"Aufprallpunkt","label_seite":"rechts"}]'
   xachse="x in m" yachse="Höhe in m"
   xmin=0 xmax=9 ymin=0 ymax=4
%}

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Koordinaten:** Lage des Ursprungs aus dem Text übernehmen und alle bekannten Punkte mit Koordinaten notieren.
2. **Ansatz:** höchster oder tiefster Punkt $S(d \mid e)$ bekannt: $f(x)=a(x-d)^2+e$. Beide Nullstellen bekannt: $f(x)=a(x-x_1)(x-x_2)$. Mit einem weiteren Punkt $a$ berechnen.
3. **Höhe an einer Stelle:** zuerst die $x$-Koordinate der Stelle bestimmen, sie zählt vom Ursprung aus. Dann den Funktionswert berechnen. Liegt die $x$-Achse nicht auf dem Boden, den Höhenunterschied zum Boden berücksichtigen.
4. **Breite in einer Höhe:** $f(x)$ mit der $y$-Koordinate dieser Höhe gleichsetzen. Die Breite ist der Abstand der beiden Lösungen, wenn nötig auf zwei Nachkommastellen gerundet.
5. **Durchfahrt:** die Höhe des Bogens am Rand des Fahrzeugs mit der Höhe des Fahrzeugs vergleichen.
6. **Aufprallpunkt:** $f(x)=0$ lösen und prüfen, welche Lösung zur Situation passt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Die parabelförmige Traglufthalle ist am Boden 30 m breit und in der Mitte 9 m hoch. Eine Einheit entspricht einem Meter, der Ursprung liegt auf dem Boden genau unter dem höchsten Punkt.

a) Vervollständige die Rechnung zur Gleichung der Funktion $f$, die die Halle beschreibt.

- Scheitelpunkt $S\big(\luecke[15mm] \mid \luecke[15mm]\big)$, rechter Rand $B\big(\luecke[15mm] \mid \luecke[15mm]\big)$
- Ansatz: $f(x)=ax^2+\luecke[15mm]$
- $B$ einsetzen: $a\cdot(\luecke[15mm])^2+\luecke[15mm]=\luecke[15mm] \quad\Rightarrow\quad a=\luecke[20mm]$
- Gleichung: $f(x)=\luecke[50mm]$

b) Berechne die Höhe der Halle 3 m vom linken Rand entfernt.

<div class="ab-raum" style="--zeilen:3"></div>

c) In 8 m Höhe soll quer durch die Halle ein Seil für Lampen gespannt werden, von Hülle zu Hülle. Bestimme seine Länge.

<div class="ab-raum" style="--zeilen:5"></div>

d) Für Volleyballspiele muss über einer 15 m breiten Fläche genau in der Mitte der Halle überall mindestens 7 m Höhe frei sein. Prüfe, ob die Halle geeignet ist.

<div class="ab-raum" style="--zeilen:3"></div>

e) Im Bauplan liegt der Ursprung im höchsten Punkt, im Lichtplan am linken Rand auf dem Boden. Gib für beide Koordinatensysteme eine Gleichung an.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $S(0 \mid 9)$ und $B(15 \mid 0)$, Ansatz $f(x)=ax^2+9$. $B$ einsetzen:

$$\begin{aligned}
a\cdot 15^2+9 &= 0 \\
225a &= -9 \\
a &= -0{,}04
\end{aligned}$$

$f(x)=-0{,}04x^2+9$

b) Der linke Rand liegt bei $x=-15$, die gesuchte Stelle also bei $x=-15+3=-12$.

$f(-12)=-0{,}04\cdot 144+9=3{,}24$. Die Halle ist dort 3,24 m hoch.

c) $f(x)=8$ lösen:

$$\begin{aligned}
-0{,}04x^2+9 &= 8 \\
x^2 &= 25 \\
x_1=-5 &\text{ und } x_2=5
\end{aligned}$$

Das Seil ist $5-(-5)=10$, also 10 m lang.

d) Die Fläche reicht von $x=-7{,}5$ bis $x=7{,}5$. Am niedrigsten ist die Halle an den Rändern der Fläche: $f(7{,}5)=-0{,}04\cdot 56{,}25+9=6{,}75$. Wegen $6{,}75<7$ ist die Halle nicht geeignet, es fehlen 25 cm.

e) Der Öffnungsfaktor bleibt gleich. Ursprung im höchsten Punkt: $g(x)=-0{,}04x^2$. Ursprung am linken Rand: Die Nullstellen sind $0$ und $30$, also $k(x)=-0{,}04x(x-30)$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Beim Medizinballwurf verlässt der Ball die Hände in 2 m Höhe. Seine größte Höhe von 3,6 m erreicht er in 4 m waagerechter Entfernung vom Abwurfpunkt. Eine Einheit entspricht einem Meter, der Ursprung liegt auf dem Boden senkrecht unter dem Abwurfpunkt.

a) Vervollständige die Rechnung zur Gleichung der Funktion $w$, die die Flugbahn beschreibt.

- Scheitelpunkt $S\big(\luecke[15mm] \mid \luecke[15mm]\big)$, Abwurfpunkt $P\big(\luecke[15mm] \mid \luecke[15mm]\big)$
- Ansatz: $w(x)=a\,(x-\luecke[15mm])^2+\luecke[15mm]$
- $P$ einsetzen: $\luecke[15mm]\cdot a+\luecke[15mm]=\luecke[15mm] \quad\Rightarrow\quad a=\luecke[20mm]$
- Ausmultiplizieren: $w(x)=\luecke[15mm]\,(x^2-\luecke[15mm]\,x+\luecke[15mm])+\luecke[15mm]$
- Normalform: $w(x)=\luecke[70mm]$

b) Berechne, wie weit vom Abwurfpunkt entfernt der Ball auf dem Boden auftrifft. Warum passt die andere Lösung der Gleichung nicht zur Situation?

<div class="ab-raum" style="--zeilen:7"></div>

c) In 7 m Entfernung vom Abwurfpunkt ist eine Schnur in 2,5 m Höhe gespannt. Prüfe, ob der Ball darüberfliegt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $S(4 \mid 3{,}6)$ und $P(0 \mid 2)$, Ansatz $w(x)=a(x-4)^2+3{,}6$. $P$ einsetzen:

$$\begin{aligned}
16a+3{,}6 &= 2 \\
16a &= -1{,}6 \\
a &= -0{,}1
\end{aligned}$$

$w(x)=-0{,}1(x^2-8x+16)+3{,}6=-0{,}1x^2+0{,}8x+2$

b) $w(x)=0$ durch $-0{,}1$ teilen: $x^2-8x-20=0$

$x_{1,2}=4\pm\sqrt{16+20}=4\pm 6$, also $x_1=-2$ und $x_2=10$

Der Ball trifft 10 m vom Abwurfpunkt entfernt auf. Die Lösung $-2$ läge hinter dem Abwurfpunkt, dort verläuft die Flugbahn nicht.

c) $w(7)=-0{,}1\cdot 49+0{,}8\cdot 7+2=-4{,}9+5{,}6+2=2{,}7$. Wegen $2{,}7>2{,}5$ fliegt der Ball über die Schnur.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="4" data-raum="5,2,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) Tiefster Punkt $S(5 \mid 3{,}5)$, Befestigung am linken Mast $(0 \mid 5{,}5)$, Ansatz $f(x)=a(x-5)^2+3{,}5$:

$$\begin{aligned}
25a+3{,}5 &= 5{,}5 \\
a &= 0{,}08
\end{aligned}$$

$f(x)=0{,}08(x^2-10x+25)+3{,}5=0{,}08x^2-0{,}8x+5{,}5$

b) $f(4)=0{,}08\cdot 16-0{,}8\cdot 4+5{,}5=1{,}28-3{,}2+5{,}5=3{,}58$. Die Lichterkette hängt dort 3,58 m über dem Boden.

c) Mit der Scheitelpunktform:

$$\begin{aligned}
0{,}08(x-5)^2+3{,}5 &= 4{,}5 \\
(x-5)^2 &= 12{,}5 \\
x-5 &\approx \pm 3{,}54
\end{aligned}$$

$x_1\approx 1{,}46$ und $x_2\approx 8{,}54$. Die Abstände vom linken Mast betragen etwa 1,46 m und 8,54 m.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,3" data-titel="Aufgabe 5" data-zusatz="Berechne wie in der fehlerhaften Lösung die Höhe direkt am linken Rand, also 0 m davon entfernt. Woran erkennst du, dass die Rechnung nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Straßentunnel mit parabelförmigem Querschnitt soll am Boden 20 m breit werden. Damit die Fahrbahn hineinpasst, muss er in 4,5 m Höhe noch genau 10 m breit sein.

Bestimme, wie hoch der Tunnel in der Mitte wird.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Ursprung auf dem Boden in der Mitte, Ansatz $f(x)=ax^2+H$ mit der gesuchten Höhe $H$. Der Tunnel verläuft durch $(10 \mid 0)$ und $(5 \mid 4{,}5)$:

$$\begin{aligned}
\mathrm{I}:&\quad 100a+H=0 \\
\mathrm{II}:&\quad 25a+H=4{,}5
\end{aligned}$$

$\mathrm{I}-\mathrm{II}$ ergibt $75a=-4{,}5$, also $a=-0{,}06$. Aus $\mathrm{I}$ folgt $H=6$. Der Tunnel wird in der Mitte 6 m hoch.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,4,5,8,7" data-titel="Abschlusscheck"></div>
</section>
