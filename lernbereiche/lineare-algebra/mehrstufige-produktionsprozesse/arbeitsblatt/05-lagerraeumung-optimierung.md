---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Lagerräumung: zulässiger Bereich und Optimierung"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__05
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/05-lagerraeumung-optimierung.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut die Smartphone-Modelle E1, E2, E3 und E4. Bevor die Produktion auf neue Rohstoffe umgestellt wird, soll das Rohstofflager vollständig geräumt werden. Das Gleichungssystem $RE\cdot\vec{m}=\vec{r}$ mit der Produktionsmatrix $RE$ (Rohstoffbedarf je ME Smartphone) und dem Lagerbestand $\vec{r}$ hat dafür unendlich viele Lösungen. Sie lassen sich mit einem Parameter $t$ als **mehrdeutiger Produktionsvektor** schreiben (Mengen von E1 bis E4 in Mengeneinheiten, ME):

$$
\vec{m}(t) = \begin{pmatrix} 36 - 3t \\ 20 + 2t \\ 48 - 2t \\ t \end{pmatrix}
$$

Welches Produktionsprogramm entsteht, hängt also von $t$ ab. Die variablen Stückkosten und die Verkaufspreise in Geldeinheiten (GE) je ME sind

$$
\vec{k}_v = \begin{pmatrix} 40 & 55 & 35 & 60 \end{pmatrix}, \qquad
\vec{p} = \begin{pmatrix} 60 & 110 & 50 & 150 \end{pmatrix}.
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für $t=4$ werden 24 ME von E1 hergestellt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Erhöht man $t$ um 1, werden von E3 zwei ME mehr hergestellt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit $t=-1$ ergibt sich ein Produktionsprogramm, das sich umsetzen lässt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für jeden Wert von $t$ werden insgesamt gleich viele Smartphones hergestellt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Ableitung der Funktion $f(t)=50-4t$ ist an keiner Stelle null.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $36-3\cdot 4=24$.
2. Falsch: Der Vorfaktor von $t$ in der dritten Komponente ist $-2$. Von E3 werden zwei ME weniger hergestellt.
3. Falsch: Von E4 würden $-1$ ME hergestellt. Negative Mengen gibt es nicht.
4. Falsch: Die Summe der Komponenten ist $104-2t$. Mit wachsendem $t$ werden insgesamt weniger Smartphones hergestellt.
5. Richtig: $f'(t)=-4$ für alle $t$.
</div>
</section>

<div class="ab-info" markdown="1">
Hat das Gleichungssystem beim Räumen des Lagers unendlich viele Lösungen, muss das Unternehmen unter vielen Produktionsprogrammen eines auswählen. In Frage kommen nur Werte von $t$, für die keine Menge negativ wird. Sie bilden den **ökonomisch sinnvollen (zulässigen) Bereich** $[t_{min};\,t_{max}]$.

Jede Menge und jede Kennzahl hängt dann von $t$ ab, etwa die variablen Kosten $K_v$, der Erlös $E$ und der Deckungsbeitrag $DB$. Weil alle Komponenten von $\vec{m}(t)$ linear in $t$ sind, entsteht immer ein Ausdruck der Form $a+bt$. Seine Ableitung ist die Konstante $b$; sie wird nie null, außer die Funktion ist konstant. Den größten und den kleinsten Wert findet man deshalb nicht mit $f'(t)=0$, sondern an den **Rändern** des zulässigen Bereichs. Ohne diesen Bereich gäbe es gar kein Optimum.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Zulässiger Bereich:** jede Komponente von $\vec{m}(t)$ größer oder gleich null setzen und nach $t$ auflösen. Die strengste untere und die strengste obere Grenze ergeben $[t_{min};\,t_{max}]$.
2. **Zielgröße als $a+bt$:** Eine Menge ist eine Komponente von $\vec{m}(t)$. Für Kennzahlen gilt $K_v=\vec{k}_v\cdot\vec{m}(t)$, $E=\vec{p}\cdot\vec{m}(t)$ und $DB=(\vec{p}-\vec{k}_v)\cdot\vec{m}(t)$; ausmultiplizieren und zusammenfassen.
3. **Rand wählen:** Ist $b>0$, liegt das Maximum bei $t_{max}$ und das Minimum bei $t_{min}$. Ist $b<0$, ist es umgekehrt. Ist $b=0$, ist der Wert für jedes zulässige $t$ gleich.
4. **Einsetzen:** den Randwert in $a+bt$ einsetzen und das Ergebnis mit Einheit angeben (ME bzw. GE).
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Smartphone-Hersteller räumt sein Rohstofflager mit dem Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 36 - 3t \\ 20 + 2t \\ 48 - 2t \\ t \end{pmatrix}
$$

(Mengen von E1 bis E4 in ME). Die variablen Stückkosten betragen $\vec{k}_v = \begin{pmatrix} 40 & 55 & 35 & 60 \end{pmatrix}$, die Preise $\vec{p} = \begin{pmatrix} 60 & 110 & 50 & 150 \end{pmatrix}$, jeweils in GE/ME.

a) Vervollständige die Bestimmung des ökonomisch sinnvollen Bereichs.

$$
\begin{align*}
36 - 3t &\geq 0 \quad\Leftrightarrow\quad t \leq \luecke[15mm] \\
20 + 2t &\geq 0 \quad\Leftrightarrow\quad t \geq \luecke[15mm] \\
48 - 2t &\geq 0 \quad\Leftrightarrow\quad \luecke[25mm] \\
t &\geq 0
\end{align*}
$$

Der ökonomisch sinnvolle Bereich ist $t \in [\luecke[15mm];\,\luecke[15mm]]$.

b) Vervollständige die Berechnung des maximalen Erlöses.

$$
\begin{align*}
E &= \vec{p}\cdot\vec{m} = 60(36 - 3t) + 110(20 + 2t) + 50(48 - 2t) + 150t \\
&= 2\,160 - 180t + \luecke[30mm] + \luecke[30mm] + 150t \\
&= \luecke[35mm]
\end{align*}
$$

$E$ ist <span class="ab-optionen"><span class="ab-kreuz">steigend</span><span class="ab-kreuz">fallend</span></span> und wird maximal für $t=$ <span class="ab-luecke"></span>: $E=$ <span class="ab-luecke"></span> GE.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

$$
\begin{align*}
36 - 3t &\geq 0 \quad\Leftrightarrow\quad t \leq 12 \\
20 + 2t &\geq 0 \quad\Leftrightarrow\quad t \geq -10 \\
48 - 2t &\geq 0 \quad\Leftrightarrow\quad t \leq 24 \\
t &\geq 0
\end{align*}
$$

Der ökonomisch sinnvolle Bereich ist $t \in [0;\,12]$. Die strengste obere Grenze liefert E1.

b)

$$
\begin{align*}
E &= 2\,160 - 180t + 2\,200 + 220t + 2\,400 - 100t + 150t \\
&= 6\,760 + 90t
\end{align*}
$$

$E$ ist steigend, wird also maximal für $t=12$: $E = 6\,760 + 90\cdot 12 = 7\,840$. Der maximale Erlös beträgt 7 840 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ergänze für die Kennzahlen (in GE) jeweils Verlauf, Stelle und Wert des gesuchten Optimums.

<table class="ab-ausfuelltabelle">
<thead><tr><th style="width:40%">Zielgröße</th><th style="width:15%">gesucht</th><th style="width:15%">Verlauf</th><th style="width:15%">bei $t=$</th><th style="width:15%">Wert</th></tr></thead>
<tbody>
<tr><td style="width:40%">$K_v(t)=2\,400-45t$, $\;0\le t\le 20$</td><td style="width:15%">Minimum</td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">$E(t)=5\,600+15t$, $\;0\le t\le 12$</td><td style="width:15%">Minimum</td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">$DB(t)=3\,000-25t$, $\;4\le t\le 16$</td><td style="width:15%">Maximum</td><td></td><td></td><td></td></tr>
<tr><td style="width:40%">$DB(t)=1\,800$, $\;0\le t\le 10$</td><td style="width:15%">Maximum</td><td></td><td></td><td></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
| Zielgröße | gesucht | Verlauf | bei $t=$ | Wert |
|---|---|---|---|---|
| $K_v(t)=2\,400-45t$ | Minimum | fallend | 20 | 1 500 GE |
| $E(t)=5\,600+15t$ | Minimum | steigend | 0 | 5 600 GE |
| $DB(t)=3\,000-25t$ | Maximum | fallend | 4 | 2 900 GE |
| $DB(t)=1\,800$ | Maximum | konstant | jedes $t$ | 1 800 GE |

Der Bereich muss nicht bei 0 beginnen: In der dritten Zeile liegt der linke Rand bei $t=4$. Die Zeilen 1 und 3 fallen beide, trotzdem liegen die Optima an verschiedenen Rändern: Das Minimum einer fallenden Funktion liegt rechts, das Maximum links.

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-raum="5,2,5" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) Alle Komponenten müssen größer oder gleich null sein:

$$
\begin{align*}
28 - 2t &\geq 0 \quad\Leftrightarrow\quad t \leq 14 \\
54 + 4t &\geq 0 \quad\Leftrightarrow\quad t \geq -13{,}5 \\
28 + 5t &\geq 0 \quad\Leftrightarrow\quad t \geq -5{,}6 \\
t &\geq 0
\end{align*}
$$

Der ökonomisch sinnvolle Bereich ist $t \in [0;\,14]$, also $t_{min}=0$ und $t_{max}=14$.

b) $m_2 = 54 + 4t$ wächst mit $t$, wird also minimal für $t = 0$: Von S2 müssten mindestens 54 ME produziert werden.

c)

$$
\begin{align*}
K_v &= 6(28 - 2t) + 8(54 + 4t) + 3(28 + 5t) + 11t \\
&= 168 - 12t + 432 + 32t + 84 + 15t + 11t \\
&= 684 + 46t
\end{align*}
$$

$K_v$ ist steigend, wird also minimal für $t = 0$: Die minimalen variablen Kosten betragen 684 GE.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="4" data-raum="5,2,6" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
a) Alle Komponenten müssen größer oder gleich null sein:

$$
\begin{align*}
33 + t &\geq 0 \quad\Leftrightarrow\quad t \geq -33 \\
19 - t &\geq 0 \quad\Leftrightarrow\quad t \leq 19 \\
55 - 2t &\geq 0 \quad\Leftrightarrow\quad t \leq 27{,}5 \\
t &\geq 0
\end{align*}
$$

Der ökonomisch sinnvolle Bereich ist $t \in [0;\,19]$, also $t_{min}=0$ und $t_{max}=19$.

b) $m_3 = 55 - 2t$ fällt mit $t$, wird also minimal für $t = 19$: $55 - 2\cdot 19 = 17$. Von S3 müssten mindestens 17 ME produziert werden.

c) Stückdeckungsbeiträge: $\vec{p} - \vec{k}_v = \begin{pmatrix} 16 & 12 & 24 & 16 \end{pmatrix}$.

$$
\begin{align*}
DB &= 16(33 + t) + 12(19 - t) + 24(55 - 2t) + 16t \\
&= 528 + 16t + 228 - 12t + 1\,320 - 48t + 16t \\
&= 2\,076 - 28t
\end{align*}
$$

$DB$ ist fallend, wird also maximal für $t = 0$: Der maximale Deckungsbeitrag beträgt 2 076 GE.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="3,3,3" data-titel="Aufgabe 6" data-zusatz="Woran hättest du auch ohne den Term $DB(t)$ erkennen können, dass der Deckungsbeitrag mit wachsendem $t$ fällt?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Hersteller von Kaffeemaschinen räumt sein Lager mit dem Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 40 - 2t \\ 15 + t \\ 30 - 3t \\ t \end{pmatrix}
$$

(Mengen der Modelle E1 bis E4 in ME). Die variablen Stückkosten betragen $\vec{k}_v = \begin{pmatrix} 20 & 30 & 25 & 40 \end{pmatrix}$ GE/ME, die Preise von E1, E2 und E3 betragen 45, 60 und 50 GE/ME. Der Preis $p_4$ von E4 steht noch nicht fest.

a) Bestimme $p_4$ so, dass der Deckungsbeitrag für jedes zulässige $t$ gleich groß ist.

<div class="ab-raum" style="--zeilen:6"></div>

b) Gib an, für welche Preise $p_4$ der maximale Deckungsbeitrag nur am oberen Rand des zulässigen Bereichs erreicht wird, und bestimme diesen Rand.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Stückdeckungsbeiträge: $\begin{pmatrix} 25 & 30 & 25 & p_4 - 40 \end{pmatrix}$.

$$
\begin{align*}
DB &= 25(40 - 2t) + 30(15 + t) + 25(30 - 3t) + (p_4 - 40)\,t \\
&= 1\,000 - 50t + 450 + 30t + 750 - 75t + (p_4 - 40)\,t \\
&= 2\,200 + (p_4 - 135)\,t
\end{align*}
$$

a) Der Deckungsbeitrag ist für jedes $t$ gleich, wenn der Vorfaktor von $t$ null ist: $p_4 - 135 = 0$, also $p_4 = 135$ GE/ME. Der Deckungsbeitrag beträgt dann immer 2 200 GE.

b) Das Maximum liegt nur am oberen Rand, wenn $DB$ steigt, also für $p_4 - 135 > 0$, d. h. $p_4 > 135$ GE/ME. Zulässiger Bereich: $40 - 2t \geq 0 \Leftrightarrow t \leq 20$, $30 - 3t \geq 0 \Leftrightarrow t \leq 10$, $15 + t \geq 0$ und $t \geq 0$ ergeben $t \in [0;\,10]$. Der obere Rand ist $t = 10$. Bei $p_4 = 135$ GE/ME ist $DB$ konstant, das Maximum wird dann bei jedem zulässigen $t$ erreicht.

Deutung: Erhöht man $t$ um 1, kommt eine ME E4 hinzu, dafür fallen zwei ME E1 und drei ME E3 weg, eine ME E2 kommt hinzu. Erst bei einem Preis über 135 GE/ME gleicht E4 diesen Verlust aus.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="7,1,8,3,9" data-titel="Abschlusscheck"></div>
</section>
