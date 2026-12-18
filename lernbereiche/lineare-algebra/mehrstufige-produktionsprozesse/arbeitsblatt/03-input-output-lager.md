---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Input, Output und Lagerbestand"
check_id: lineare-algebra__mehrstufige-produktionsprozesse__03
gebiet: lineare-algebra
lernbereich: mehrstufige-produktionsprozesse
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/arbeitsblatt/03-input-output-lager.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Ein Hersteller baut die Smartphone-Modelle Alpha und Beta in einem **zweistufigen Produktionsprozess**: In der 1. Stufe werden aus **Rohstoffen** (Silizium, Lithium, Glas) die **Zwischenprodukte** Chip, Akku und Display gefertigt, in der 2. Stufe werden daraus die **Endprodukte** Alpha und Beta montiert. Die Tabelle zeigt, wie viele Mengeneinheiten (ME) eines Zwischenprodukts für 1 ME eines Endprodukts benötigt werden.

| | Alpha (E1) | Beta (E2) |
|---|:-:|:-:|
| Chip (Z1) | 2 | 3 |
| Akku (Z2) | 1 | 2 |
| Display (Z3) | 1 | 2 |

Ein Händler bestellt 10 ME Alpha und 20 ME Beta. Die Fertigung muss klären, welche Bauteile dafür gebraucht werden und ob das Lager ausreicht.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Für die Bestellung des Händlers werden $2\cdot 10+3\cdot 20=$ $\luecke[15mm]$ ME Chips benötigt, außerdem $\luecke[15mm]$ ME Akkus und $\luecke[15mm]$ ME Displays.

b) Im Lager liegen 90 ME Chips, 40 ME Akkus und 50 ME Displays. Kreuze an, welche Bauteile für die Bestellung nicht ausreichen.

<div class="ab-optionen" markdown="0"><span class="ab-kreuz">Chips</span><span class="ab-kreuz">Akkus</span><span class="ab-kreuz">Displays</span></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) Chips: $2\cdot 10+3\cdot 20=80$ ME. Akkus: $1\cdot 10+2\cdot 20=50$ ME. Displays: $1\cdot 10+2\cdot 20=50$ ME.

b) Nur die Akkus reichen nicht: Es fehlen $50-40=10$ ME. Von den Chips bleiben 10 ME übrig, die Displays reichen genau.
</div>
</section>

<div class="ab-info" markdown="1">
Die Mengen einer Güterart fasst man zu einem Spaltenvektor zusammen: $\vec{m}$ für die Endprodukte (**Produktionsvektor**), $\vec{z}$ für die Zwischenprodukte und $\vec{r}$ für die Rohstoffe. Die Tabelle des Szenarios ist, als Matrix geschrieben, die Zwischenprodukt-Endprodukt-Matrix $ZE$. „Rezept mal Stückzahl“ für alle Bauteile zugleich ist dann das Produkt $\vec{z}=ZE\cdot\vec{m}$. Entsprechend gehört zur 1. Stufe die Rohstoff-Zwischenprodukt-Matrix $RZ$ und zum direkten Weg von den Rohstoffen zu den Endprodukten die Rohstoff-Endprodukt-Matrix $RE=RZ\cdot ZE$.

Eine Produktionsmatrix rechnet immer den **Output in den Input** um. Ist umgekehrt der Input vorgegeben, etwa ein Lagerbestand, der vollständig verbraucht werden soll, bleibt die Gleichung dieselbe; sie wird dann nach dem Outputvektor aufgelöst. Ergibt sich dabei eine negative Menge, lässt sich das Lager nicht vollständig räumen. Ob ein Lagerbestand für einen Auftrag reicht, entscheidet sich Gut für Gut, denn ein Überschuss bei einem Gut gleicht den Mangel bei einem anderen nicht aus. Manchmal ist statt der Mengen nur ihr **Verhältnis** vorgegeben, z. B. Alpha zu Beta wie $1:2$: Auf jedes Alpha kommen zwei Beta.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Matrix wählen:** Welche Güter sind Input, welche Output? Die Buchstaben der Matrix nennen erst den Input, dann den Output; von den drei Matrizen passt immer genau eine.
- **Output gegeben, Input gesucht:** Matrix mal Outputvektor, z. B. $\vec{r}=RE\cdot\vec{m}$.
- **Input gegeben und vollständig verbraucht, Output gesucht:** Inverse mal Inputvektor, z. B. $\vec{m}=RE^{-1}\cdot\vec{r}$ (Inverse mit dem Rechner).
- **Nachbestellen:** Lagerbestand minus Bedarf, Zeile für Zeile. Negative Werte sind Fehlmengen, die nachbestellt werden; sonst ist die Nachbestellmenge 0.
- **Verhältnis** $a:b$: Ansatz $\vec{m}=\begin{pmatrix} ax \\\\ bx \end{pmatrix}$, Bedarf in Abhängigkeit von $x$ berechnen.
  - Höchstmenge aus dem Lager: je Zeile Bedarf $\leq$ Lagerbestand; die kleinste Grenze für $x$ gilt (Engpass).
  - Nur ein Bestand soll vollständig verbraucht werden: nur dessen Zeile, als Gleichung.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Ein Möbelhersteller fertigt aus Hölzern (H) zunächst Leisten (L) und daraus Tische (T). Gegeben sind die Produktionsmatrizen $HL$, $LT$ und $HT$; alle drei sind quadratisch und invertierbar. Die Mengenvektoren heißen wie die Güter: $\vec{h}$, $\vec{l}$ und $\vec{t}$. Lagerbestände sollen vollständig verarbeitet werden.

Trage die Gleichung in der Form „Input = Matrix · Output“ ein und löse sie nach dem gesuchten Vektor auf.

| gegeben | gesucht | Gleichung | gesuchter Vektor |
|---|---|---|---|
| Tische (Auftrag) | Leisten | $\vec{l}=LT\cdot\vec{t}$ | $\vec{l}=LT\cdot\vec{t}$ |
| Leisten (Lager) | Tische | | |
| Hölzer (Lager) | Leisten | | |
| Tische (Auftrag) | Hölzer | | |
| Hölzer (Lager) | Tische | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">

| gegeben | gesucht | Gleichung | gesuchter Vektor |
|---|---|---|---|
| Leisten (Lager) | Tische | $\vec{l}=LT\cdot\vec{t}$ | $\vec{t}=LT^{-1}\cdot\vec{l}$ |
| Hölzer (Lager) | Leisten | $\vec{h}=HL\cdot\vec{l}$ | $\vec{l}=HL^{-1}\cdot\vec{h}$ |
| Tische (Auftrag) | Hölzer | $\vec{h}=HT\cdot\vec{t}$ | $\vec{h}=HT\cdot\vec{t}$ |
| Hölzer (Lager) | Tische | $\vec{h}=HT\cdot\vec{t}$ | $\vec{t}=HT^{-1}\cdot\vec{h}$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Ein Betrieb stellt aus den Rohstoffen R1, R2 und R3 die Endprodukte E1 und E2 her. Die Rohstoff-Endprodukt-Matrix ist

$$
RE = \begin{pmatrix} 3 & 1 \\ 2 & 2 \\ 1 & 4 \end{pmatrix}.
$$

Im Lager liegen 150 ME R1, 120 ME R2 und 150 ME R3. E1 und E2 sollen im Verhältnis $2:1$ hergestellt werden. Bestimme die höchstens herstellbaren Mengen. Vervollständige dazu Ansatz, Bedarf und Rechnung.

$$
\vec{m} = \begin{pmatrix} \luecke[15mm] \\ \luecke[15mm] \end{pmatrix}, \qquad
RE\cdot\vec{m} = \begin{pmatrix} \luecke[15mm]\; x \\ \luecke[15mm]\; x \\ \luecke[15mm]\; x \end{pmatrix}
$$

Jeder Rohstoff begrenzt $x$ (runde auf eine Nachkommastelle):

$$
\begin{align*}
\mathrm{R1{:}}\quad \luecke[15mm]\; x &\leq 150 \;\Rightarrow\; x \leq \luecke[15mm] \\
\mathrm{R2{:}}\quad \luecke[15mm]\; x &\leq 120 \;\Rightarrow\; x \leq \luecke[15mm] \\
\mathrm{R3{:}}\quad \luecke[15mm]\; x &\leq 150 \;\Rightarrow\; x \leq \luecke[15mm]
\end{align*}
$$

Der Engpass ist $\luecke[15mm]$, also $x=$ $\luecke[15mm]$. Es können höchstens $\luecke[15mm]$ ME E1 und $\luecke[15mm]$ ME E2 hergestellt werden.

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Ansatz und Bedarf:

$$
\vec{m} = \begin{pmatrix} 2x \\ x \end{pmatrix}, \qquad
RE\cdot\vec{m} = \begin{pmatrix} 3\cdot 2x+1\cdot x \\ 2\cdot 2x+2\cdot x \\ 1\cdot 2x+4\cdot x \end{pmatrix} = \begin{pmatrix} 7x \\ 6x \\ 6x \end{pmatrix}
$$

R1: $7x\leq 150 \Rightarrow x\leq 21{,}4$. R2: $6x\leq 120 \Rightarrow x\leq 20$. R3: $6x\leq 150 \Rightarrow x\leq 25$.

Der Engpass ist R2, also $x=20$. Es können höchstens 40 ME E1 und 20 ME E2 hergestellt werden.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="15" data-raum="6,3,4,4" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) Kakaosorten sind der Input, Tafeln der Output; die passende Matrix ist $KT$. Ansatz $\vec{t}=\begin{pmatrix} x \\\\ 2x \end{pmatrix}$, Bedarf

$$
KT\cdot\vec{t} = \begin{pmatrix} 11x+10x \\ 13x+12x \end{pmatrix} = \begin{pmatrix} 21x \\ 25x \end{pmatrix}.
$$

K1: $21x\leq 525 \Rightarrow x\leq 25$. K2: $25x\leq 667 \Rightarrow x\leq 26{,}68$. Der Engpass ist K1, also $x=25$: höchstens 25 ME T1 und 50 ME T2.

b) Vom Output zum Input wird multipliziert:

$$
\vec{k} = KT\cdot\vec{t} = \begin{pmatrix} 11 & 5 \\ 13 & 6 \end{pmatrix}\cdot\begin{pmatrix} 5 \\ 3 \end{pmatrix} = \begin{pmatrix} 11\cdot 5+5\cdot 3 \\ 13\cdot 5+6\cdot 3 \end{pmatrix} = \begin{pmatrix} 70 \\ 83 \end{pmatrix}
$$

Es werden 70 ME K1 und 83 ME K2 benötigt.

c) Vom Input zum Output mit der Inversen von $KT$:

$$
\vec{t} = KT^{-1}\cdot\vec{k} = \begin{pmatrix} 6 & -5 \\ -13 & 11 \end{pmatrix}\cdot\begin{pmatrix} 41 \\ 49 \end{pmatrix} = \begin{pmatrix} 1 \\ 6 \end{pmatrix}
$$

Es können 1 ME T1 und 6 ME T2 hergestellt werden.

d) Bedarf an Kakaosorten für die Schokoladenmassen und Vergleich mit dem Lager:

$$
\vec{k} = KS\cdot\vec{s} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}\cdot\begin{pmatrix} 20 \\ 30 \end{pmatrix} = \begin{pmatrix} 50 \\ 80 \end{pmatrix}, \qquad
\begin{pmatrix} 30 \\ 120 \end{pmatrix} - \begin{pmatrix} 50 \\ 80 \end{pmatrix} = \begin{pmatrix} -20 \\ 40 \end{pmatrix}
$$

Es müssen 20 ME K1 nachbestellt werden, K2 reicht (0 ME).

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="3" data-raum="4,4,4,3" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="3" markdown="1">
a) Ansatz $\vec{t}=\begin{pmatrix} 3x \\\\ 4x \end{pmatrix}$. Nur die W2-Zeile von $WT$ liefert eine Bedingung:

$$
1\cdot 3x+3\cdot 4x = 15x = 150 \quad\Rightarrow\quad x=10
$$

Es werden 30 ME T1 und 40 ME T2 hergestellt.

b) Bedarf an Webstoffen und Vergleich mit dem Lager:

$$
\vec{w} = WT\cdot\vec{t} = \begin{pmatrix} 1 & 2 \\ 1 & 3 \end{pmatrix}\cdot\begin{pmatrix} 30 \\ 5 \end{pmatrix} = \begin{pmatrix} 40 \\ 45 \end{pmatrix}, \qquad
\begin{pmatrix} 30 \\ 55 \end{pmatrix} - \begin{pmatrix} 40 \\ 45 \end{pmatrix} = \begin{pmatrix} -10 \\ 10 \end{pmatrix}
$$

Es müssen 10 ME W1 nachbestellt werden, W2 reicht (0 ME).

c) Garne sind der Input, Trikots der Output; die passende Matrix ist $GT$. Vom Input zum Output mit der Inversen:

$$
\vec{t} = GT^{-1}\cdot\vec{g} = \begin{pmatrix} -7 & 5 \\ 3 & -2 \end{pmatrix}\cdot\begin{pmatrix} 29 \\ 41 \end{pmatrix} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}
$$

Es können 2 ME T1 und 5 ME T2 hergestellt werden.

d) Vom Output zum Input wird multipliziert:

$$
\vec{w} = WT\cdot\vec{t} = \begin{pmatrix} 1 & 2 \\ 1 & 3 \end{pmatrix}\cdot\begin{pmatrix} 1 \\ 5 \end{pmatrix} = \begin{pmatrix} 1\cdot 1+2\cdot 5 \\ 1\cdot 1+3\cdot 5 \end{pmatrix} = \begin{pmatrix} 11 \\ 16 \end{pmatrix}
$$

Es werden 11 ME W1 und 16 ME W2 benötigt.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 6" data-zusatz="Woran hättest du auch ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

Ein Betrieb montiert aus den Zwischenprodukten Z1 und Z2 die Endprodukte E1 und E2. Die Zwischenprodukt-Endprodukt-Matrix ist

$$
ZE = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}.
$$

Im Lager liegen 50 ME Z1 und 60 ME Z2.

a) Zeige, dass sich dieses Lager nicht vollständig zu Endprodukten verarbeiten lässt.

<div class="ab-raum" style="--zeilen:3"></div>

b) Der Bestand von Z1 wird durch Zukauf erhöht, der Bestand von Z2 bleibt bei 60 ME. Bestimme, wie viele ME Z1 mindestens zugekauft werden müssen, damit das Lager vollständig geräumt werden kann, und gib den Produktionsvektor für diesen Fall an.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Vom Input zum Output:

$$
\vec{m} = ZE^{-1}\cdot\vec{z}
= \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\cdot\begin{pmatrix} 50 \\ 60 \end{pmatrix}
= \begin{pmatrix} -10 \\ 70 \end{pmatrix}
$$

Die Menge von E1 wäre negativ. Das Lager lässt sich also nicht vollständig räumen.

b) Mit dem Bestand $a$ von Z1 gilt

$$
\vec{m} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\cdot\begin{pmatrix} a \\ 60 \end{pmatrix}
= \begin{pmatrix} a-60 \\ 120-a \end{pmatrix}.
$$

Beide Mengen dürfen nicht negativ sein. Aus $a-60\geq 0$ folgt $a\geq 60$; die zweite Bedingung $120-a\geq 0$ ist dann für $a=60$ erfüllt. Es müssen also mindestens $60-50=10$ ME Z1 zugekauft werden. Für $a=60$ ist $\vec{m}=\begin{pmatrix} 0 \\\\ 60 \end{pmatrix}$: Es werden nur 60 ME E2 hergestellt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,5,7,8" data-titel="Abschlusscheck"></div>
</section>
