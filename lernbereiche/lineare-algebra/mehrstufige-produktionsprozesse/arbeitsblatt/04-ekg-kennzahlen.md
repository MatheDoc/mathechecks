---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Kosten, Erlös, Deckungsbeitrag und Gewinn"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__04
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/04-ekg-kennzahlen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut die Smartphone-Modelle Alpha (E1) und Beta (E2) in einem zweistufigen Produktionsprozess: In der 1. Stufe werden aus den Rohstoffen Silizium, Lithium und Glas (R1, R2, R3) die Zwischenprodukte Chip, Akku und Display (Z1, Z2, Z3) gefertigt, in der 2. Stufe werden daraus die Endprodukte montiert. Die Produktionsmatrizen geben an, wie viele Mengeneinheiten (ME) eines Inputs für 1 ME eines Outputs benötigt werden:

$$
RE = \begin{pmatrix} 13 & 21 \\ 4 & 8 \\ 8 & 15 \end{pmatrix}, \qquad
ZE = \begin{pmatrix} 2 & 3 \\ 1 & 2 \\ 1 & 2 \end{pmatrix}
$$

Kosten und Preise in Geldeinheiten (GE) je ME:

- Rohstoffkosten: Silizium 2 GE, Lithium 8 GE, Glas 3 GE,
- Fertigungskosten der 1. Stufe: Chip 10 GE, Akku 15 GE, Display 5 GE,
- Fertigungskosten der 2. Stufe: Alpha 20 GE, Beta 25 GE,
- Verkaufspreise: Alpha 500 GE, Beta 800 GE.

Unabhängig von der Stückzahl fallen im Monat Fixkosten von 10 000 GE an, etwa für Miete und Maschinen. Geplant ist, im nächsten Monat 100 ME Alpha und 200 ME Beta herzustellen und zu verkaufen.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Für 1 ME Alpha werden 13 ME Silizium benötigt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Rohstoffkosten für 1 ME Alpha betragen 2 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Fertigung der Chips für 1 ME Alpha kostet 20 GE.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Fixkosten von 10 000 GE fallen auch in einem Monat an, in dem kein Smartphone hergestellt wird.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Mit jeder verkauften ME Beta macht der Hersteller 800 GE Gewinn.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Der Eintrag in Zeile R1, Spalte E1 von $RE$ ist 13.
2. Falsch: 2 GE kostet 1 ME Silizium. Für 1 ME Alpha werden aber 13 ME Silizium und dazu Lithium und Glas benötigt.
3. Richtig: 1 ME Alpha braucht 2 ME Chips (Eintrag in $ZE$), jede kostet in der Fertigung 10 GE: $2\cdot 10=20$.
4. Richtig: Fixkosten hängen nicht von der Stückzahl ab.
5. Falsch: 800 GE ist der Preis. Davon gehen die variablen Kosten eines Beta ab, außerdem müssen die Fixkosten gedeckt werden.
</div>
</section>

<div class="ab-info" markdown="1">
Kosten und Preise je ME stehen in **Zeilenvektoren**: $\vec{k}_R$ für die Rohstoffkosten, $\vec{k}_Z$ und $\vec{k}_E$ für die Fertigungskosten der 1. und 2. Stufe, $\vec{p}$ für die Verkaufspreise; die Mengen der Endprodukte bilden den Produktionsvektor $\vec{m}$ (Spaltenvektor). Verkauft werden Endprodukte, $\vec{k}_R$ gilt aber je ME Rohstoff und $\vec{k}_Z$ je ME Zwischenprodukt. Erst die Produktionsmatrizen rechnen diese Kosten auf 1 ME Endprodukt um, zu den **variablen Stückkosten** $\vec{k}_v$.

Stückgrößen wie $\vec{k}_v$ und die **Stückdeckungsbeiträge** $\vec{db}$ sind Vektoren; Gesamtgrößen für das ganze Produktionsprogramm wie die variablen Kosten $K_v$, der Erlös, der **Deckungsbeitrag** $DB$ und der Gewinn $G$ sind Zahlen. Die Fixkosten $K_f$ hängen nicht von der Menge ab und gehören deshalb nicht in $\vec{k}_v$.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Variable Stückkosten:** $\vec{k}_v=\vec{k}_R\cdot RE+\vec{k}_Z\cdot ZE+\vec{k}_E$.
2. **Gesamtgrößen** durch Multiplikation mit $\vec{m}$: variable Kosten $K_v=\vec{k}_v\cdot\vec{m}$, Erlös $E=\vec{p}\cdot\vec{m}$.
3. **Deckungsbeitrag:** $\vec{db}=\vec{p}-\vec{k}_v$ und $DB=\vec{db}\cdot\vec{m}=E-K_v$.
4. **Gewinn:** $G=DB-K_f=E-K$ mit den Gesamtkosten $K=K_v+K_f$.
5. **Preis gesucht:** Kennzahl mit dem unbekannten Preis aufstellen, gleich dem Zielwert setzen und nach dem Preis auflösen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Beim Smartphone-Hersteller sind $RE$ und $ZE$ die Produktionsmatrizen, $\vec{k}_R$, $\vec{k}_Z$, $\vec{k}_E$ die Kostenvektoren der drei Kostenarten in GE/ME, $\vec{k}_v$ die variablen Stückkosten, $\vec{p}$ der Preisvektor und $\vec{m}$ der Produktionsvektor. Verbinde jede Beschreibung mit dem passenden Ausdruck. Ein Ausdruck bleibt übrig.

<table class="ab-zuordnung">
<tr><td>benötigte Rohstoffmengen für das Produktionsprogramm&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\vec{p}\cdot\vec{m}$</td></tr>
<tr><td>Rohstoffkosten für das ganze Produktionsprogramm&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\vec{k}_Z\cdot ZE\cdot\vec{m}$</td></tr>
<tr><td>Fertigungskosten der 1. Stufe für das ganze Produktionsprogramm&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\vec{p}-\vec{k}_v$</td></tr>
<tr><td>Einnahmen aus dem Verkauf aller Smartphones&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$RE\cdot\vec{m}$</td></tr>
<tr><td>Überschuss je verkaufter ME über die variablen Kosten&nbsp;&nbsp;●</td><td></td><td>●&nbsp;&nbsp;$\vec{k}_R\cdot\vec{m}$</td></tr>
<tr><td></td><td></td><td>●&nbsp;&nbsp;$\vec{k}_R\cdot RE\cdot\vec{m}$</td></tr>
</table>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">

| Beschreibung | Ausdruck |
|---|---|
| benötigte Rohstoffmengen | $RE\cdot\vec{m}$ (Spaltenvektor) |
| Rohstoffkosten insgesamt | $\vec{k}_R\cdot RE\cdot\vec{m}$ (Zahl) |
| Fertigungskosten der 1. Stufe insgesamt | $\vec{k}_Z\cdot ZE\cdot\vec{m}$ (Zahl) |
| Einnahmen aus dem Verkauf | $\vec{p}\cdot\vec{m}=E$ (Zahl) |
| Überschuss je ME | $\vec{p}-\vec{k}_v=\vec{db}$ (Zeilenvektor) |

Übrig bleibt $\vec{k}_R\cdot\vec{m}$: Das Produkt ist nicht einmal definiert, denn $\vec{k}_R$ hat drei Einträge (je Rohstoff), $\vec{m}$ nur zwei (je Endprodukt).

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Hersteller von Gartenleuchten fertigt aus den Rohstoffen R1 und R2 die Bauteile Z1 und Z2 und montiert daraus die Leuchten E1 und E2. Gegeben sind

$$
RE = \begin{pmatrix} 4 & 5 \\ 7 & 5 \end{pmatrix}, \quad
ZE = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}, \quad
\vec{m} = \begin{pmatrix} 40 \\ 60 \end{pmatrix}
$$

$$
\vec{k}_R = \begin{pmatrix} 3 & 2 \end{pmatrix}, \quad
\vec{k}_Z = \begin{pmatrix} 5 & 4 \end{pmatrix}, \quad
\vec{k}_E = \begin{pmatrix} 6 & 10 \end{pmatrix}, \quad
\vec{p} = \begin{pmatrix} 80 & 95 \end{pmatrix}, \quad
K_f = 1\,500
$$

(Kosten und Preise in GE/ME, Fixkosten in GE).

a) Vervollständige die Rechnung.

$$
\begin{align*}
\vec{k}_v &= \begin{pmatrix} 3 & 2 \end{pmatrix}\cdot RE + \begin{pmatrix} 5 & 4 \end{pmatrix}\cdot ZE + \begin{pmatrix} 6 & 10 \end{pmatrix} \\
&= \begin{pmatrix} 26 & \luecke[15mm] \end{pmatrix} + \begin{pmatrix} \luecke[15mm] & 14 \end{pmatrix} + \begin{pmatrix} 6 & 10 \end{pmatrix}
= \begin{pmatrix} \luecke[15mm] & \luecke[15mm] \end{pmatrix} \\[1ex]
K_v &= \vec{k}_v\cdot\vec{m} = \luecke[25mm] \\
E &= \vec{p}\cdot\vec{m} = \luecke[25mm] \\
\vec{db} &= \vec{p}-\vec{k}_v = \begin{pmatrix} \luecke[15mm] & \luecke[15mm] \end{pmatrix} \\
DB &= \vec{db}\cdot\vec{m} = \luecke[25mm] \\
G &= DB-K_f = \luecke[25mm]
\end{align*}
$$

Die Rohstoffkosten für das ganze Produktionsprogramm betragen $\vec{k}_R\cdot RE\cdot\vec{m}=$ $\luecke[25mm]$ GE.

b) Der Preis von E1 bleibt bei 80 GE/ME. Bestimme den Preis von E2, bei dem der Deckungsbeitrag 4 700 GE beträgt.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) Rechnung:

$$
\begin{align*}
\vec{k}_v &= \begin{pmatrix} 26 & 25 \end{pmatrix} + \begin{pmatrix} 13 & 14 \end{pmatrix} + \begin{pmatrix} 6 & 10 \end{pmatrix} = \begin{pmatrix} 45 & 49 \end{pmatrix} \\
K_v &= 45\cdot 40+49\cdot 60 = 4\,740 \\
E &= 80\cdot 40+95\cdot 60 = 8\,900 \\
\vec{db} &= \begin{pmatrix} 80 & 95 \end{pmatrix} - \begin{pmatrix} 45 & 49 \end{pmatrix} = \begin{pmatrix} 35 & 46 \end{pmatrix} \\
DB &= 35\cdot 40+46\cdot 60 = 4\,160 \\
G &= 4\,160-1\,500 = 2\,660
\end{align*}
$$

Rohstoffkosten: $26\cdot 40+25\cdot 60=2\,540$ GE.

b) Mit dem gesuchten Preis $p_2$ von E2 gilt

$$
\begin{align*}
DB &= (80-45)\cdot 40 + (p_2-49)\cdot 60 \\
4\,700 &= 1\,400 + 60\,p_2 - 2\,940 \\
4\,700 &= 60\,p_2 - 1\,540 \\
p_2 &= 104
\end{align*}
$$

E2 muss für 104 GE/ME verkauft werden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="3" data-raum="4,1,2,2,1,2,1,1,1,3" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
Gebraucht werden $AL$ und $SL$; $AS$ ist schon in $AL$ enthalten. Kostenvektoren aus der Tabelle, Produktions- und Preisvektor:

$$
\vec{k}_A=\begin{pmatrix} 9 & 9 & 7 & 1 \end{pmatrix}, \quad \vec{k}_S=\begin{pmatrix} 1 & 3 & 1 \end{pmatrix}, \quad \vec{k}_L=\begin{pmatrix} 5 & 2 \end{pmatrix}, \quad \vec{m}=\begin{pmatrix} 14 \\ 3 \end{pmatrix}, \quad \vec{p}=\begin{pmatrix} 1\,060 & 885 \end{pmatrix}
$$

a) Variable Stückkosten:

$$
\begin{align*}
\vec{k}_v &= \vec{k}_A\cdot AL+\vec{k}_S\cdot SL+\vec{k}_L \\
&= \begin{pmatrix} 932 & 1\,079 \end{pmatrix}+\begin{pmatrix} 13 & 12 \end{pmatrix}+\begin{pmatrix} 5 & 2 \end{pmatrix} = \begin{pmatrix} 950 & 1\,093 \end{pmatrix}
\end{align*}
$$

Die variablen Stückkosten betragen 950 GE/ME für L1 und 1 093 GE/ME für L2.

b) $\vec{db}=\vec{p}-\vec{k}_v=\begin{pmatrix} 110 & -208 \end{pmatrix}$. Jede ME L2 bringt also 208 GE weniger ein, als sie an variablen Kosten verursacht.

c) $\vec{k}_A\cdot AL\cdot\vec{m}=932\cdot 14+1\,079\cdot 3=16\,285$. Es fallen 16 285 GE an.

d) $\vec{k}_S\cdot SL\cdot\vec{m}=13\cdot 14+12\cdot 3=218$. Es fallen 218 GE an.

e) $\vec{k}_L\cdot\vec{m}=5\cdot 14+2\cdot 3=76$. Es fallen 76 GE an.

f) $K=16\,285+218+76+500=17\,079$. Die Gesamtkosten betragen 17 079 GE.

g) $E=\vec{p}\cdot\vec{m}=1\,060\cdot 14+885\cdot 3=17\,495$. Der Erlös beträgt 17 495 GE.

h) $DB=\vec{db}\cdot\vec{m}=110\cdot 14+(-208)\cdot 3=916$. Der Deckungsbeitrag beträgt 916 GE.

i) $G=DB-K_f=916-500=416$. Der Gewinn beträgt 416 GE.

j) Mit dem gesuchten Preis $p_2$ von L2:

$$
\begin{align*}
706 &= 110\cdot 14+(p_2-1\,093)\cdot 3 \\
706 &= 3\,p_2-1\,739 \\
p_2 &= 815
\end{align*}
$$

L2 muss für 815 GE/ME verkauft werden, also 70 GE/ME günstiger als bisher.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-fehler data-raum="2,5,2" data-titel="Aufgabe 5" data-zusatz="Woran hättest du auch ohne Rechnung erkennen können, dass die variablen Stückkosten von E1 nicht stimmen können?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6</h3>

Ein Hersteller von Fahrradanhängern verarbeitet die Rohstoffe R1 (Aluminium) und R2 (Gewebe) zu den Anhängern E1 und E2 mit $RE = \begin{pmatrix} 2 & 3 \\\\ 4 & 1 \end{pmatrix}$. Mit dem Produktionsvektor $\vec{m}=\begin{pmatrix} 50 \\\\ 40 \end{pmatrix}$ erzielt er einen Gewinn von 2 640 GE. Bestimme, um wie viel GE je ME die Rohstoffkosten von R1 höchstens steigen dürfen, damit kein Verlust entsteht, wenn sich sonst nichts ändert.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
Steigen die Rohstoffkosten von R1 um $d$ GE/ME, steigen die Gesamtkosten um $d$ mal die verbrauchte Menge R1. Rohstoffbedarf:

$$
RE\cdot\vec{m} = \begin{pmatrix} 2\cdot 50+3\cdot 40 \\ 4\cdot 50+1\cdot 40 \end{pmatrix} = \begin{pmatrix} 220 \\ 240 \end{pmatrix}
$$

Kein Verlust, solange $2\,640-220\,d\geq 0$, also $d\leq 12$. Die Rohstoffkosten von R1 dürfen um höchstens 12 GE je ME steigen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="0,3,5,7,9" data-titel="Abschlusscheck"></div>
</section>
