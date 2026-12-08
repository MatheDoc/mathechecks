---
layout: arbeitsblatt
title: "Kennzahlen kubischer ökonomischer Funktionen berechnen"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Kennzahlen berechnen."
check_id: analysis__ganzrationale-oekonomische-funktionen__04
gebiet: analysis
lernbereich: ganzrationale-oekonomische-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/einheiten/04-kennzahlen-rechnerisch.html
---

<div class="ab-szenario" markdown="1">
Die Velotec GmbH stellt Fahrradanhänger her (1 ME = 100 Anhänger, 1 GE = 1 000 €). Auf dem Markt mit vielen Anbietern gilt der Marktpreis $p(x)=32$, die Kapazitätsgrenze liegt bei 13 ME. Für einen patentierten Lastenanhänger ist Velotec dagegen alleinige Anbieterin mit der Preis-Absatz-Funktion $p(x)=-8x+108$. In beiden Fällen gilt die Kostenfunktion

$$
K(x)=0{,}5x^3-6x^2+30x+48.
$$
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Velotec verkauft die Fahrradanhänger im Polypol zum festen Marktpreis und kann höchstens 13 ME herstellen. Bei welcher Menge ist der Erlös am größten? Kreuze an.

<span class="ab-optionen"><span class="ab-kreuz">bei einer kleinen Menge</span><span class="ab-kreuz">bei einer mittleren Menge</span><span class="ab-kreuz">bei 13 ME</span></span>

Begründe deine Wahl in einem Satz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
Bei 13 ME. Der Preis bleibt gleich, egal wie viel Velotec verkauft. Jeder weitere Anhänger bringt also zusätzlichen Erlös, deshalb ist der Erlös bei der größten herstellbaren Menge am größten.
</div>
</section>

## Kennzahlen berechnen

<div class="ab-info" markdown="1">
Ökonomische Kennzahlen sind besondere Stellen oder Werte der Preis-Absatz-, Erlös-, Kosten- und Gewinnfunktion:

| Symbol | Kennzahl | Symbol | Kennzahl |
|---|---|---|---|
| $p_H$ | Höchstpreis (Monopol): Preis, ab dem niemand mehr kauft | $x_{GS}$ | Gewinnschwelle: Menge, ab der Gewinn erzielt wird |
| $s_m$ | Sättigungsmenge (Monopol): Menge, die beim Preis null abgesetzt wird | $x_{GG}$ | Gewinngrenze: Menge, bis zu der Gewinn erzielt wird |
| $x_{Emax}$ | erlösmaximale Menge | $x_{Gmax}$ | gewinnmaximale Menge |
| $E_{max}$ | maximaler Erlös | $G_{max}$ | maximaler Gewinn |
| $K_f$ | Fixkosten: mengenunabhängige Kosten | $p_{max}$ | gewinnmaximaler Preis (Monopol): Preis, zu dem $x_{Gmax}$ abgesetzt wird |
| $x_w$ | Übergang vom degressiven zum progressiven Kostenwachstum: Menge, ab der die Kosten immer schneller steigen | | |

Aus dem Graphen lassen sich die Kennzahlen nur ungefähr ablesen, genau werden sie mit der Differentialrechnung bestimmt. Der erste Schritt ist immer, die gesuchte Kennzahl einem mathematischen Konzept zuzuordnen:

| mathematisches Konzept | Ansatz | Kennzahlen |
|---|---|---|
| $y$-Achsenabschnitt | $f(0)$ berechnen | $p_H$, $K_f$ |
| Nullstelle | $f(x)=0$ lösen | $s_m$, $x_{GS}$, $x_{GG}$ |
| Maximalstelle | $f'(x)=0$ lösen, $f^{\prime\prime}(x)<0$ prüfen | $x_{Emax}$ (Monopol), $x_{Gmax}$ |
| Wendestelle | $f^{\prime\prime}(x)=0$ lösen, $f^{\prime\prime\prime}(x)\neq 0$ prüfen | $x_w$ |
| Funktionswert | Stelle einsetzen | $E_{max}$, $G_{max}$, $p_{max}$ |

Dabei zählt nur der **ökonomische Definitionsbereich**: Mengen sind nicht negativ, im Polypol höchstens so groß wie die Kapazitätsgrenze, im Monopol höchstens so groß wie die Sättigungsmenge. Im Polypol ist $E'(x)=p$ konstant und nie null; der Erlös ist deshalb an der Kapazitätsgrenze am größten. Jede Antwort gehört mit Einheit in einen Antwortsatz.
</div>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

Ein Unternehmen stellt Fragen zu seinen Zahlen. Ordne jeder Frage die Kennzahl und den Ansatz zu. Die erste Zeile ist vorgegeben.

| Frage | Kennzahl | Ansatz |
|---|---|---|
| Ab welcher Menge machen wir Gewinn? | $x_{GS}$ | $G(x)=0$ lösen, erste positive Lösung |
| Welchen Preis können wir als Monopolist höchstens verlangen? | | |
| Ab welcher Menge kostet jedes weitere Stück mehr als das vorherige? | | |
| Wie viel Gewinn ist höchstens möglich? | | |
| Bei welcher Menge ist unser Erlös im Monopol am größten? | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Frage | Kennzahl | Ansatz |
|---|---|---|
| Höchster Preis im Monopol | $p_H$ | $p(0)$ berechnen |
| Kosten steigen immer schneller | $x_w$ | $K^{\prime\prime}(x)=0$ lösen, $K^{\prime\prime\prime}(x)\neq 0$ prüfen |
| Höchstmöglicher Gewinn | $G_{max}$ | $G'(x)=0$ lösen, $G^{\prime\prime}(x)<0$ prüfen, dann $G(x_{Gmax})$ berechnen |
| Größter Erlös im Monopol | $x_{Emax}$ | $E'(x)=0$ lösen, $E^{\prime\prime}(x)<0$ prüfen |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Ein Monopolist hat die Gewinnfunktion $G(x)=-x^3+6x^2+15x-40$. Vervollständige die Rechnung.

$$
\begin{align*}
G'(x)&=\luecke[5cm]\\
G^{\prime\prime}(x)&=\luecke[5cm]\\[4pt]
\text{Notwendige Bedingung: }& G'(x)=0 \Rightarrow x_1=-1,\ x_2=\luecke[2.5cm]\\
\text{Hinreichende Bedingung: }& G^{\prime\prime}(\luecke[2cm])=\luecke[2.5cm]<0 \text{ (Maximum)}\\[4pt]
G_{max}&=G(\luecke[2cm])=\luecke[2.5cm]
\end{align*}
$$

Warum wird $x_1=-1$ nicht weiter untersucht? Formuliere einen Antwortsatz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$G'(x)=-3x^2+12x+15$, $G^{\prime\prime}(x)=-6x+12$, $x_2=5$, $G^{\prime\prime}(5)=-18<0$, $G(5)=-125+150+75-40=60$.

$x_1=-1$ liegt nicht im ökonomischen Definitionsbereich (negative Menge). Die gewinnmaximale Menge beträgt 5 ME, der maximale Gewinn 60 GE.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

Im Polypol ist der Erlös an der Kapazitätsgrenze am größten (Aufgabe 1). Im Monopol bestimmt das Musterbeispiel die erlösmaximale Menge dagegen mit $E'(x)=0$. Erkläre, warum der Erlös dort nicht bis zur Sättigungsmenge immer weiter steigt.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 4" markdown="1">
Im Monopol sinkt der Preis, wenn mehr abgesetzt wird. Bei kleinen Mengen überwiegt die größere Menge, der Erlös steigt; bei großen Mengen überwiegt der sinkende Preis, der Erlös fällt, an der Sättigungsmenge ist er null. $E$ ist eine nach unten geöffnete Parabel mit Hochpunkt, den $E'(x)=0$ liefert. Im Polypol ist $E$ eine steigende Gerade, $E'(x)=32$ ist nie null.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgaben mit vollständigem Rechenweg.

<div data-ab-training="auto" data-raum="3,3,5,2,1,2" data-titel="Aufgabe 5"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 6" data-zusatz="Woran hätte man ohne Rechnung erkennen können, dass das Ergebnis nicht stimmen kann?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7 <span class="ab-sozialform">Zusatz</span></h3>

Im Polypol des Musterbeispiels sinkt die Kapazitätsgrenze wegen eines Lieferengpasses auf 7 ME. Bestimme die gewinnmaximale Menge und den maximalen Gewinn. Begründe, warum $G'(x)=0$ hier nicht ausreicht.

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Die Hochstelle von $G$ liegt bei $8{,}16$ ME, also hinter der Kapazitätsgrenze, und kann nicht produziert werden. Zwischen $0$ und $8{,}16$ ist $G'(x)>0$, der Gewinn steigt dort. Er ist deshalb an der Kapazitätsgrenze am größten: $x_{Gmax}=7$ ME und $G(7)=-0{,}5\cdot 7^3+6\cdot 7^2+2\cdot 7-48=88{,}5$ GE.
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

<div data-ab-merkkasten></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
