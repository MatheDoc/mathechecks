---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Größte und kleinste Werte bestimmen"
check_id: analysis__quadratische-funktionen__12
gebiet: analysis
lernbereich: quadratische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/quadratische-funktionen/arbeitsblatt/12-optimierung-quad.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Tierheim baut für seine Hunde einen rechteckigen Auslauf. Ein Zwischenzaun teilt ihn in zwei gleich große Bereiche, damit zwei Gruppen getrennt laufen können. Für den ganzen Auslauf stehen 48 m Zaun bereit, sie werden vollständig verbaut. Die drei Querstücke (zwei Außenseiten und der Zwischenzaun) sind jeweils $x$ Meter lang, die beiden Längsseiten jeweils $y$ Meter. Die Hunde sollen zusammen möglichst viel Fläche bekommen.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 44" style="display:block; width:95mm; height:38mm; margin:1mm auto 0" font-family="Times New Roman, serif" font-size="4.8" text-anchor="middle" role="img" aria-label="Rechteckiger Auslauf von oben, durch einen Zwischenzaun in zwei gleich große Bereiche geteilt. Drei Querstücke der Länge x, zwei Längsseiten der Länge y"><rect x="15" y="8" width="80" height="28" fill="#ffffff" stroke="#222" stroke-width="0.8"/><path d="M55 8V36" stroke="#222" stroke-width="0.8"/><g font-style="italic"><text x="10.5" y="23.6">x</text><text x="59.5" y="23.6">x</text><text x="99.5" y="23.6">x</text><text x="55" y="5">y</text><text x="55" y="42">y</text></g><g font-size="4.2" fill="#444"><text x="35" y="23.4">Gruppe 1</text><text x="78" y="23.4">Gruppe 2</text></g></svg>

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Für $x=2$ brauchen die Querstücke $3\cdot 2=6$ Meter Zaun. Für die beiden Längsseiten bleiben 42 m, also 21 m je Seite. Berechne ebenso die fehlenden Werte.

| Querstück $x$ in m | $2$ | $4$ | $6$ | $10$ | $12$ |
|---|---|---|---|---|---|
| Längsseite $y$ in m | $21$ | | | | |
| Flächeninhalt in m² | $42$ | | | | |
{: .ab-ausfuelltabelle}

b) Für welche Länge $x$ vermutest du die größte Fläche? $\quad x=\luecke[20mm]$

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a)

| Querstück $x$ in m | $2$ | $4$ | $6$ | $10$ | $12$ |
|---|---|---|---|---|---|
| Längsseite $y$ in m | $21$ | $18$ | $15$ | $9$ | $6$ |
| Flächeninhalt in m² | $42$ | $72$ | $90$ | $90$ | $72$ |

b) Die Werte sind symmetrisch: Bei 6 m und 10 m ist die Fläche gleich groß, bei 4 m und 12 m ebenfalls. Der größte Wert liegt deshalb vermutlich in der Mitte bei $x=8$. Die Rechnung in Aufgabe 2 bestätigt das.
</div>
</section>

<div class="ab-info" markdown="1">
Die Größe, die möglichst groß oder möglichst klein werden soll, heißt **Zielgröße**. Beim Auslauf ist das der Flächeninhalt $x\cdot y$. Er hängt von zwei Längen ab, die man aber nicht beide frei wählen kann, denn zusammen verbrauchen sie genau 48 m Zaun. Eine solche Bedingung, die beide Größen verknüpft, heißt **Nebenbedingung**. Mit ihrer Hilfe entsteht die **Zielfunktion**: Sie beschreibt die Zielgröße mit nur einer Variablen. Ist sie quadratisch, $Z(x)=ax^2+bx+c$, dann zeigt ihr Scheitelpunkt $S(d \mid e)$ den größten oder den kleinsten Wert:

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 3 160 53" style="display:block; width:127mm; height:42mm; margin:1mm auto 0" font-family="Times New Roman, serif" font-size="4.6" text-anchor="middle" role="img" aria-label="Links eine nach unten geöffnete Parabel mit Hochpunkt S, rechts eine nach oben geöffnete Parabel mit Tiefpunkt S. Die Stelle d ist an der waagerechten Achse markiert, der Wert e an der senkrechten Achse"><g fill="none" stroke="#222" stroke-width="0.35"><path d="M12 44V5M12 44H72M92 44V5M92 44H152"/><path d="M11 7.5L12 4.5L13 7.5M69.5 43L72.5 44L69.5 45M91 7.5L92 4.5L93 7.5M149.5 43L152.5 44L149.5 45"/><path d="M12 14H40V44M92 30H120V44" stroke-dasharray="1.4 1.1" stroke="#555"/><path d="M18 40Q40 -12 62 40" stroke-width="0.8"/><path d="M98 8Q120 52 142 8" stroke-width="0.8"/></g><g fill="#222"><circle cx="40" cy="14" r="1"/><circle cx="120" cy="30" r="1"/></g><g font-style="italic"><text x="40" y="11">S</text><text x="120" y="27">S</text><text x="8.5" y="15.4">e</text><text x="88.5" y="31.4">e</text><text x="40" y="48.6">d</text><text x="120" y="48.6">d</text><text x="75" y="45.3">x</text><text x="155" y="45.3">x</text></g><text x="42" y="55"><tspan font-style="italic">a</tspan> &lt; 0: <tspan font-style="italic">e</tspan> ist der größte Wert</text><text x="122" y="55"><tspan font-style="italic">a</tspan> &gt; 0: <tspan font-style="italic">e</tspan> ist der kleinste Wert</text></svg>

</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zielgröße festlegen:** Was soll möglichst groß oder klein werden? Wofür steht die Variable, und in welcher Einheit wird sie gemessen?
2. **Zielfunktion aufstellen:** Einen Term für die Zielgröße notieren und alle weiteren Größen darin mit der Nebenbedingung durch die Variable ausdrücken. Ist die Zielfunktion schon gegeben, entfällt dieser Schritt.
3. **Scheitelpunkt berechnen:** Zielfunktion, wenn nötig, in die **Normalform** $ax^2+bx+c$ bringen. Am Vorzeichen von $a$ ablesen, ob der Scheitelpunkt ein Hochpunkt oder ein Tiefpunkt ist. Scheitelstelle $d=-\frac{b}{2a}$, danach $e$ als Funktionswert an der Stelle $d$.
4. **Antworten:** Nachlesen, wonach gefragt ist: nach der besten Wahl ($d$), nach dem besten Wert ($e$) oder nach einer Größe, die sich daraus ergibt. Einheiten angeben und prüfen, ob das Ergebnis zur Situation passt.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Das Tierheim baut den rechteckigen Auslauf mit genau 48 m Zaun. Die drei Querstücke (zwei Außenseiten und der Zwischenzaun) sind jeweils $x$ Meter lang, die beiden Längsseiten jeweils $y$ Meter. Der Flächeninhalt soll möglichst groß werden.

Vervollständige die Rechnung.

- Zielgröße und Nebenbedingung

    Zielgröße ist der Flächeninhalt $A=x\cdot y$. Für den Zaun gilt

    $$\luecke[15mm]\,x+\luecke[15mm]\,y=48 \quad\Rightarrow\quad y=\luecke[45mm]$$

- Zielfunktion

    $$A(x)=x\cdot(\luecke[45mm])=\luecke[50mm]$$

    Wegen $a=\luecke[20mm]$ ist der Scheitelpunkt ein <span class="ab-luecke" style="min-width:35mm"></span>.

- Scheitelpunkt

    $$d=-\frac{\luecke[15mm]}{2\cdot(\luecke[20mm])}=\luecke[15mm] \quad\; A(d)=\luecke[60mm]=\luecke[15mm]$$

- Ergebnis

    Querstücke: $\luecke[15mm]$ m, Längsseiten: $\luecke[15mm]$ m, größter Flächeninhalt: $\luecke[15mm]$ m²

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Nebenbedingung: $3x+2y=48$, also $2y=48-3x$ und $y=24-1{,}5x$.

Zielfunktion: $A(x)=x\cdot(24-1{,}5x)=-1{,}5x^2+24x$. Wegen $a=-1{,}5<0$ ist der Scheitelpunkt ein Hochpunkt.

$$\begin{aligned}
d &= -\frac{24}{2\cdot(-1{,}5)}=8 \\
A(8) &= -1{,}5\cdot 64+24\cdot 8=-96+192=96
\end{aligned}$$

Die Querstücke müssen 8 m lang sein, die Längsseiten $24-1{,}5\cdot 8=12$, also 12 m. Der größte Flächeninhalt beträgt 96 m².
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Onlineshop verkauft pro Woche 80 T-Shirts zu je 20 €. Je Euro Preissenkung werden es 10 T-Shirts mehr. Der Preis wird um $x$ Euro gesenkt, der Shop will möglichst viel einnehmen.

a) Ergänze. Ausmultiplizieren ist hier nicht nötig.

- Zielgröße: <span class="ab-luecke" style="min-width:75mm"></span>
- neuer Preis in Euro: $\luecke[30mm]\quad$ neue Stückzahl: $\luecke[35mm]$
- Zielfunktion: $E(x)=\luecke[75mm]$

b) Der Graph von $E$ hat den Scheitelpunkt $S(6 \mid 1\,960)$. Bei welchem Preis sind die Einnahmen am größten, und wie hoch sind sie dann?

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Zielgröße sind die Einnahmen pro Woche (in Euro), also Preis mal Stückzahl. Neuer Preis: $20-x$, neue Stückzahl: $80+10x$. Zielfunktion: $E(x)=(20-x)(80+10x)$

b) $d=6$ ist die Preissenkung, nicht der Preis: Der Shop senkt den Preis um 6 € auf 14 €. Er nimmt dann pro Woche 1 960 € ein, das ist der Wert $e$ des Scheitelpunkts. Kontrolle: Er verkauft $80+10\cdot 6=140$ T-Shirts, und es ist $14\cdot 140=1\,960$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

Zwei Zahlen unterscheiden sich um 6, die kleinere ist $x$. Die Summe ihrer Quadrate soll möglichst klein werden.

a) Stelle die Zielfunktion $Q$ auf und gib sie in Normalform an.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme die beiden Zahlen und die kleinste Summe ihrer Quadrate.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
a) Die größere Zahl ist $x+6$.

$$\begin{aligned}
Q(x) &= x^2+(x+6)^2 \\
&= x^2+x^2+12x+36 \\
&= 2x^2+12x+36
\end{aligned}$$

b) Wegen $a=2>0$ ist der Scheitelpunkt ein Tiefpunkt.

$$\begin{aligned}
d &= -\frac{12}{2\cdot 2}=-3 \\
Q(-3) &= 18-36+36=18
\end{aligned}$$

Die Zahlen sind $-3$ und $-3+6=3$. Die kleinste Summe ihrer Quadrate ist $18$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="5" data-raum="0,2,2" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="5" markdown="1">
a) Wegen $a=0{,}1>0$ ist der Scheitelpunkt ein Tiefpunkt: $W$ nimmt dort den **kleinsten** Wert an.

b) $d=-\frac{-1{,}5}{2\cdot 0{,}1}=7{,}5$. Der Wasserstand ist 7,5 Monate nach Jahresbeginn am niedrigsten, also Mitte August.

c) $W(7{,}5)=0{,}1\cdot 56{,}25-1{,}5\cdot 7{,}5+25{,}625=5{,}625-11{,}25+25{,}625=20$. Der Wasserstand beträgt dann 20 m.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-training="18" data-raum="3,2,2,0" data-titel="Aufgabe 6">
<div class="ab-training-loesung" data-aufgabe="18" markdown="1">
a) Beim Preis $p$ ist die Karte $p-15$ Euro teurer als jetzt. Anzahl der Besucherinnen und Besucher: $300-30(p-15)=750-30p$

$E(p)=p\cdot(750-30p)=-30p^2+750p$, in der dritten Lücke steht also $0$.

b) $d=-\frac{750}{2\cdot(-30)}=12{,}5$. Wegen $a=-30<0$ sind die Einnahmen beim Preis 12,50 € am größten.

c) $E(12{,}5)=-30\cdot 156{,}25+750\cdot 12{,}5=-4\,687{,}5+9\,375=4\,687{,}5$. Die größten Einnahmen betragen 4 687,50 € je Vorstellung.

d) Wegen $12{,}5<15$ muss die Karte **billiger** werden, und zwar um 2,50 €.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-training="19" data-raum="6,2,1" data-titel="Aufgabe 7">
<div class="ab-training-loesung" data-aufgabe="19" markdown="1">
a) Zuerst in die Normalform umwandeln:

$$\begin{aligned}
A(x) &= \frac{x^2}{16}+\frac{6\,400-160x+x^2}{16} \\
&= \frac{2x^2-160x+6\,400}{16} \\
&= 0{,}125x^2-10x+400
\end{aligned}$$

$d=-\frac{-10}{2\cdot 0{,}125}=40$. Wegen $a=0{,}125>0$ ist der Flächeninhalt am kleinsten, wenn das erste Stück 40 cm lang ist.

b) $A(40)=\left(\frac{40}{4}\right)^2+\left(\frac{40}{4}\right)^2=100+100=200$. Der kleinste gesamte Flächeninhalt beträgt 200 cm².

c) $40:4=10$. Die Seitenlänge beträgt 10 cm. Der Draht wird halbiert, beide Quadrate sind gleich groß.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 8</h3>

<div data-ab-fehler data-raum="3,5,2" data-titel="Aufgabe 8" data-zusatz="Prüfe das Ergebnis der fehlerhaften Lösung an der Situation. Woran erkennst du, dass es nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 9</h3>

Mit genau $L$ Metern Zaun wird ein rechteckiger Auslauf mit einem Zwischenzaun gebaut. Dafür braucht man drei Zaunstücke von je $x$ Metern und zwei Längsseiten von je $y$ Metern.

a) Zeige: Beim größtmöglichen Flächeninhalt sind die drei Stücke zusammen immer halb so lang wie der ganze Zaun.

<div class="ab-raum" style="--zeilen:5"></div>

b) Wie verändert sich der größte Flächeninhalt, wenn doppelt so viel Zaun zur Verfügung steht? Begründe.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 9" markdown="1">
a) Aus $3x+2y=L$ folgt $y=\frac{L}{2}-1{,}5x$. Zielfunktion:

$$A(x)=x\cdot\left(\frac{L}{2}-1{,}5x\right)=-1{,}5x^2+\frac{L}{2}x$$

Wegen $a=-1{,}5<0$ ist der Scheitelpunkt ein Hochpunkt. Mit $b=\frac{L}{2}$ ist

$$d=-\frac{b}{2a}=\frac{L}{2}:3=\frac{L}{6}$$

Die drei Stücke sind zusammen $3\cdot\frac{L}{6}=\frac{L}{2}$ Meter lang, das ist die Hälfte des Zauns.

b) Für die beiden Längsseiten bleibt die andere Hälfte, also $y=\frac{L}{4}$. Der größte Flächeninhalt ist

$$\frac{L}{6}\cdot\frac{L}{4}=\frac{L^2}{24}$$

Mit $2L$ statt $L$ wird daraus $\frac{(2L)^2}{24}=4\cdot\frac{L^2}{24}$. Der größte Flächeninhalt vervierfacht sich.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,6,7,9" data-titel="Abschlusscheck"></div>
</section>
