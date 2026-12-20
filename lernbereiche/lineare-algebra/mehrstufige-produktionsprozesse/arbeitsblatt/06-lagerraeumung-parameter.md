---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Lagerräumung: Produktionsvektor zu einer Vorgabe"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__06
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/06-lagerraeumung-parameter.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut die Smartphone-Modelle E1, E2, E3 und E4. Bevor die Produktion auf neue Rohstoffe umgestellt wird, soll das Rohstofflager vollständig geräumt werden. Das Gleichungssystem $RE\cdot\vec{m}=\vec{r}$ hat dafür unendlich viele Lösungen. Sie bilden den **mehrdeutigen Produktionsvektor** (Mengen von E1 bis E4 in Mengeneinheiten, ME)

$$
\vec{m}(t) = \begin{pmatrix} 36 - 3t \\ 20 + 2t \\ 48 - 2t \\ t \end{pmatrix}.
$$

Jeder Wert von $t$ liefert ein Produktionsprogramm, das das Lager räumt. Zur Kontrolle: Der ökonomisch sinnvolle (zulässige) Bereich, in dem keine Menge negativ ist, lautet $t\in[0;\,12]$. Die variablen Kosten und der Erlös in Geldeinheiten (GE) betragen

$$
K_v(t) = 4\,220 - 20t, \qquad E(t) = 6\,760 + 90t.
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für $t=5$ werden von E2 genau 30 ME hergestellt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit $t=13$ wird das Lager geräumt, ohne dass eine Menge negativ wird.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Werden von E4 genau 9 ME hergestellt, ist $t=9$.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für $t=10$ werden von E2 doppelt so viele ME hergestellt wie von E3.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Für $t=12$ wird E1 nicht hergestellt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $20+2\cdot 5=30$.
2. Falsch: Von E1 würden $36-3\cdot 13=-3$ ME hergestellt. $t=13$ liegt nicht im zulässigen Bereich $[0;\,12]$.
3. Richtig: Die Menge von E4 ist $m_4=t$.
4. Falsch: Für $t=10$ werden von E2 40 ME und von E3 28 ME hergestellt; doppelt so viele wären 56 ME.
5. Richtig: $36-3\cdot 12=0$.
</div>
</section>

<div class="ab-info" markdown="1">
Welches Produktionsprogramm umgesetzt wird, kann das Unternehmen über eine **Vorgabe** festlegen. Jede Vorgabe führt auf eine Gleichung in $t$:

- **Menge:** Die Komponente des Produkts wird gleich dem Wert gesetzt, etwa $m_3=40$.
- **Mengenverhältnis:** „Von E1 dreimal so viele ME wie von E4“ heißt $m_1=3\cdot m_4$. Das Vielfache gehört zu der Menge, mit der verglichen wird.
- **Gesamtmenge:** Die Summe aller Komponenten wird gleich dem Wert gesetzt.
- **Geldbetrag:** Variable Kosten, Erlös oder Deckungsbeitrag werden als $a+bt$ aufgestellt und gleich dem Wert gesetzt.

Nur Werte von $t$ im zulässigen Bereich räumen das Lager mit nicht negativen Mengen. Liegt die Lösung außerhalb, ist die Vorgabe mit vollständiger Lagerräumung nicht erfüllbar.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Gleichung aufstellen:** Vorgabe in eine Gleichung in $t$ übersetzen; bei einem Geldbetrag zuerst die Kennzahl als $a+bt$ bestimmen.
2. **Lösen:** nach $t$ auflösen.
3. **Prüfen:** Liegt $t$ im zulässigen Bereich? Sonst ist die Vorgabe nicht erfüllbar.
4. **Einsetzen:** $t$ in $\vec{m}(t)$ einsetzen und die Vorgabe am Produktionsvektor kontrollieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der Smartphone-Hersteller räumt sein Lager mit dem Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 36 - 3t \\ 20 + 2t \\ 48 - 2t \\ t \end{pmatrix}, \qquad t\in[0;\,12]
$$

(Mengen von E1 bis E4 in ME). Die variablen Kosten betragen $K_v(t)=4\,220-20t$, der Erlös $E(t)=6\,760+90t$, jeweils in GE.

a) Verbinde jede Vorgabe mit der passenden Gleichung. Eine Gleichung bleibt übrig.

<table class="ab-zuordnung">
<tr><td>Von E3 werden 40 ME hergestellt.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$t=3(36-3t)$</td></tr>
<tr><td>Von E1 werden dreimal so viele ME hergestellt wie von E4.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$6\,760+90t=7\,030$</td></tr>
<tr><td>Von E4 werden dreimal so viele ME hergestellt wie von E1.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$36+20+48=98$</td></tr>
<tr><td>Insgesamt werden 98 ME hergestellt.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$48-2t=40$</td></tr>
<tr><td>Der Erlös beträgt 7 030 GE.&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$104-2t=98$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$36-3t=3t$</td></tr>
</table>

b) Von E3 sollen doppelt so viele ME hergestellt werden wie von E1. Vervollständige die Rechnung.

$$
\begin{align*}
m_3 &= 2\cdot m_1 \\
48-2t &= 2(36-3t) = \luecke[25mm] \\
\luecke[15mm]\,t &= \luecke[15mm] \quad\Rightarrow\quad t = \luecke[15mm]
\end{align*}
$$

Probe: $t$ liegt <span class="ab-optionen"><span class="ab-kreuz">im</span><span class="ab-kreuz">nicht im</span></span> zulässigen Bereich.

$$
\vec{m} = \begin{pmatrix} \luecke[15mm] \\ \luecke[15mm] \\ \luecke[15mm] \\ \luecke[15mm] \end{pmatrix}
$$

c) Die variablen Kosten sollen 3 900 GE betragen. Vervollständige die Rechnung.

$$
\begin{align*}
4\,220-20t &= 3\,900 \\
20t &= \luecke[20mm] \quad\Rightarrow\quad t = \luecke[15mm]
\end{align*}
$$

Mit vollständiger Lagerräumung ist die Vorgabe <span class="ab-optionen"><span class="ab-kreuz">erfüllbar</span><span class="ab-kreuz">nicht erfüllbar</span></span>.

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a)

| Vorgabe | Gleichung |
|---|---|
| Von E3 werden 40 ME hergestellt. | $48-2t=40$ |
| E1 dreimal so viel wie E4 | $36-3t=3t$ |
| E4 dreimal so viel wie E1 | $t=3(36-3t)$ |
| Insgesamt 98 ME | $104-2t=98$, denn $(36-3t)+(20+2t)+(48-2t)+t=104-2t$ |
| Erlös 7 030 GE | $6\,760+90t=7\,030$ |

Übrig bleibt $36+20+48=98$: Hier fehlen die Anteile mit $t$.

b)

$$
\begin{align*}
m_3 &= 2\cdot m_1 \\
48-2t &= 2(36-3t) = 72-6t \\
4t &= 24 \\
t &= 6
\end{align*}
$$

Probe: $t=6$ liegt im zulässigen Bereich $[0;\,12]$.

$$
\vec{m} = \begin{pmatrix} 18 \\ 32 \\ 36 \\ 6 \end{pmatrix}
$$

Kontrolle: Von E3 werden 36 ME hergestellt, doppelt so viele wie von E1 (18 ME).

c)

$$
\begin{align*}
4\,220-20t &= 3\,900 \\
20t &= 320 \\
t &= 16
\end{align*}
$$

Nicht erfüllbar: $t=16$ liegt nicht im zulässigen Bereich $[0;\,12]$. Variable Kosten von 3 900 GE lassen sich mit vollständiger Lagerräumung nicht erreichen (von E1 würden $36-3\cdot 16=-12$ ME hergestellt).
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

<div data-ab-training="1" data-raum="6,4,4" data-titel="Aufgabe 3">
<div class="ab-training-loesung" data-aufgabe="1" markdown="1">
a)

$$
\begin{align*}
K_v &= 10(19-t)+8(20-t)+13(67-2t)+2t \\
&= 190-10t+160-8t+871-26t+2t \\
&= 1\,221-42t
\end{align*}
$$

$$
\begin{align*}
1\,221-42t &= 759 \\
42t &= 462 \\
t &= 11
\end{align*}
$$

Probe: $t=11$ liegt im zulässigen Bereich $[0;\,19]$. Produktionsvektor: $\vec{m}=\begin{pmatrix} 8 \\\\ 9 \\\\ 45 \\\\ 11 \end{pmatrix}$.

b) Bedingung $m_4=3\cdot m_2$:

$$
\begin{align*}
t &= 3(20-t) = 60-3t \\
4t &= 60 \\
t &= 15
\end{align*}
$$

Probe: $t=15$ liegt im zulässigen Bereich. Produktionsvektor: $\vec{m}=\begin{pmatrix} 4 \\\\ 5 \\\\ 37 \\\\ 15 \end{pmatrix}$; von S4 werden 15 ME produziert, dreimal so viele wie von S2.

c) Summe aller Komponenten:

$$
\begin{align*}
(19-t)+(20-t)+(67-2t)+t &= 106-3t = 94 \\
3t &= 12 \\
t &= 4
\end{align*}
$$

Probe: $t=4$ liegt im zulässigen Bereich. Produktionsvektor: $\vec{m}=\begin{pmatrix} 15 \\\\ 16 \\\\ 59 \\\\ 4 \end{pmatrix}$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="2" data-raum="4,4,7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="2" markdown="1">
a) Bedingung $m_2+m_3=62$:

$$
\begin{align*}
(25+5t)+(33-3t) &= 58+2t = 62 \\
2t &= 4 \\
t &= 2
\end{align*}
$$

Probe: $t=2$ liegt im zulässigen Bereich $[0;\,11]$. Produktionsvektor: $\vec{m}=\begin{pmatrix} 79 \\\\ 35 \\\\ 27 \\\\ 2 \end{pmatrix}$.

b) Bedingung $m_1=2\cdot m_2$:

$$
\begin{align*}
77+t &= 2(25+5t) = 50+10t \\
27 &= 9t \\
t &= 3
\end{align*}
$$

Probe: $t=3$ liegt im zulässigen Bereich. Produktionsvektor: $\vec{m}=\begin{pmatrix} 80 \\\\ 40 \\\\ 24 \\\\ 3 \end{pmatrix}$; von S1 werden 80 ME produziert, doppelt so viele wie von S2.

c) Stückdeckungsbeiträge: $\vec{p}-\vec{k}_v=\begin{pmatrix} 18 & 14 & 12 & 5 \end{pmatrix}$.

$$
\begin{align*}
DB &= 18(77+t)+14(25+5t)+12(33-3t)+5t \\
&= 1\,386+18t+350+70t+396-36t+5t \\
&= 2\,132+57t
\end{align*}
$$

$$
\begin{align*}
2\,132+57t &= 2\,531 \\
57t &= 399 \\
t &= 7
\end{align*}
$$

Probe: $t=7$ liegt im zulässigen Bereich. Produktionsvektor: $\vec{m}=\begin{pmatrix} 84 \\\\ 60 \\\\ 12 \\\\ 7 \end{pmatrix}$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="3,4,2" data-titel="Aufgabe 5" data-zusatz="Woran hättest du am berechneten Produktionsvektor erkennen können, dass die Vorgabe nicht erfüllt ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Der Smartphone-Hersteller räumt sein Lager mit dem Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 36 - 3t \\ 20 + 2t \\ 48 - 2t \\ t \end{pmatrix}, \qquad t\in[0;\,12]
$$

(Mengen von E1 bis E4 in ME).

a) Begründe, dass sich die Vorgabe „Von E2 werden doppelt so viele ME hergestellt wie von E4“ nicht erfüllen lässt.

<div class="ab-raum" style="--zeilen:3"></div>

b) Bestimme alle Faktoren $k$, für die sich die Vorgabe „Von E2 werden $k$-mal so viele ME hergestellt wie von E4“ mit vollständiger Lagerräumung erfüllen lässt.

<div class="ab-raum" style="--zeilen:6"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Die Bedingung $m_2=2\cdot m_4$ lautet $20+2t=2t$, also $20=0$. Das gilt für kein $t$: Von E2 werden immer genau 20 ME mehr hergestellt als das Doppelte von E4.

b) Die Bedingung lautet $20+2t=k\cdot t$, also $(k-2)\,t=20$. Für $t=0$ ist sie nicht erfüllbar (dann gilt $20=0$). Für $k>2$ folgt

$$
t=\frac{20}{k-2}.
$$

Zulässig ist das für $t\le 12$, also $\frac{20}{k-2}\le 12 \Leftrightarrow k-2\ge\frac{5}{3} \Leftrightarrow k\ge\frac{11}{3}\approx 3{,}67$. Für $k\le 2$ gibt es keine Lösung mit $t>0$.

Die Vorgabe ist also genau für $k\ge\frac{11}{3}$ erfüllbar. Kontrolle am Rand $t=12$: $m_2=44$, $m_4=12$ und $\frac{44}{12}=\frac{11}{3}$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,3,4,9" data-titel="Abschlusscheck"></div>
</section>
