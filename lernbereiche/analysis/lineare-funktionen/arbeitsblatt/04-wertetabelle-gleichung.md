---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wertetabelle und Gleichung einer linearen Funktion"
check_id: analysis__lineare-funktionen__04
gebiet: analysis
lernbereich: lineare-funktionen
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/analysis/lineare-funktionen/arbeitsblatt/04-wertetabelle-gleichung.html
---

<div class="ab-szenario" markdown="1">
Jede lineare Funktion hat die Form $f(x)=mx+b$ mit der **Steigung** $m$ (Änderung des Funktionswerts, wenn $x$ um 1 wächst) und dem **$y$-Achsenabschnitt** $b$ (Funktionswert an der Stelle $x=0$). Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € für jede Stunde. Die Kosten für $t$ Stunden beschreibt die Funktion $K(t)=3t+4$, $K(t)$ in €. Eine **Wertetabelle** listet zu einigen Werten von $t$ die Kosten auf:

| Dauer $t$ in Stunden | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Kosten $K(t)$ in € | $4$ | $7$ | $10$ | $13$ | $16$ |

</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Von Spalte zu Spalte steigen die Kosten jedes Mal um 3 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ein Ausflug von 6 Stunden kostet 22 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Schreibt man die Tabelle für $t=0;\ 2;\ 4;\ 6$, steigen die Kosten von Spalte zu Spalte um 3 €.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Beginnt die Tabelle erst bei $t=1$, steht die Grundgebühr in ihrer ersten Spalte.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>2 Stunden kosten doppelt so viel wie 1 Stunde.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: $t$ wächst von Spalte zu Spalte um 1, die Kosten wachsen um den Preis je Stunde, die Steigung $m=3$.
2. Richtig: $K(6)=3\cdot 6+4=22$, oder von $K(4)=16$ zwei Stunden weiter: $16+3+3=22$.
3. Falsch: Zwischen zwei Spalten liegen jetzt 2 Stunden, die Kosten steigen jeweils um $2\cdot 3=6$ €.
4. Falsch: In der Spalte $t=1$ steht $K(1)=7$, die Grundgebühr und eine Stunde. Die Grundgebühr gehört zu $t=0$.
5. Falsch: $K(2)=10$, aber $2\cdot K(1)=14$. Die Grundgebühr fällt nur einmal an.
</div>
</section>

<div class="ab-info" markdown="1">
Gleichung und Wertetabelle beschreiben dieselbe Funktion. Zwischen beiden vermittelt das **Muster der linearen Tabelle**: Wächst $x$ von Spalte zu Spalte um denselben Betrag, ändert sich der Funktionswert jedes Mal um denselben Betrag. Bei Schrittweite 1 ist diese Änderung die Steigung $m$, bei Schrittweite 2 das Doppelte von $m$. Den $y$-Achsenabschnitt $b$ zeigt die Spalte $x=0$, auch wenn sie nicht die erste der Tabelle ist.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

**Von der Gleichung zur Tabelle:** jeden $x$-Wert einsetzen, negative $x$-Werte in Klammern. Zur Kontrolle prüfen, ob sich die Werte von Spalte zu Spalte gleichmäßig ändern.

**Von der Tabelle zur Gleichung:**

1. **Steigung:** $m$ = Änderung von $f(x)$ geteilt durch die Schrittweite in $x$.
2. **Fehlende Werte:** von einem bekannten Wert aus die Änderung je Spalte addieren bzw. abziehen.
3. **$y$-Achsenabschnitt:** Fehlt die Spalte $x=0$, von einem Wertepaar schrittweise bis $x=0$ rechnen oder das Wertepaar in $y=mx+b$ einsetzen.
4. **Funktionsgleichung** $f(x)=mx+b$ angeben, zur Kontrolle ein Wertepaar einsetzen.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

a) Gegeben ist $f(x)=0{,}5x-3$. Vervollständige die Rechnung und die Wertetabelle.

$$
\begin{align*}
f(-4)&=0{,}5\cdot(\luecke[15mm])-3=\luecke[15mm]\\
f(0)&=\luecke[35mm]=\luecke[15mm]
\end{align*}
$$

Die $x$-Werte wachsen von Spalte zu Spalte um $\luecke[15mm]$, die Funktionswerte ändern sich deshalb jedes Mal um $\luecke[15mm]\cdot 0{,}5=\luecke[15mm]$.

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $f(x)$ | | | | | |
{: .ab-ausfuelltabelle}

b) Gegeben ist $h(x)=-3x+1$. Erstelle die Wertetabelle.

| $x$ | $-3$ | $-1$ | $1$ | $3$ |
|---|---|---|---|---|
| $h(x)$ | | | | |
{: .ab-ausfuelltabelle}

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $f(-4)=0{,}5\cdot(-4)-3=-5$ und $f(0)=0{,}5\cdot 0-3=-3$.

Die $x$-Werte wachsen um $2$, die Funktionswerte jedes Mal um $2\cdot 0{,}5=1$.

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $f(x)$ | $-5$ | $-4$ | $-3$ | $-2$ | $-1$ |

b) $h(-3)=-3\cdot(-3)+1=10$ und $h(-1)=-3\cdot(-1)+1=4$. Die $x$-Werte wachsen um $2$, die Funktionswerte ändern sich jedes Mal um $2\cdot(-3)=-6$.

| $x$ | $-3$ | $-1$ | $1$ | $3$ |
|---|---|---|---|---|
| $h(x)$ | $10$ | $4$ | $-2$ | $-8$ |

</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Die Wertetabelle gehört zu einer linearen Funktion $g$. Ergänze die fehlenden Werte und gib die Funktionsgleichung an.

| $x$ | $4$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|
| $g(x)$ | $7$ | $6$ | | $4$ | |
{: .ab-ausfuelltabelle}

Steigung: Von $x=4$ zu $x=6$ ändert sich der Funktionswert um $\luecke[15mm]$. Die Schrittweite ist $\luecke[15mm]$, also

$$m=\luecke[30mm]=\luecke[15mm]$$

Fehlende Werte: $\quad g(8)=\luecke[30mm] \qquad g(12)=\luecke[30mm]$

$y$-Achsenabschnitt: Die Spalte $x=0$ fehlt. Von $x=4$ zwei Schritte zurück:

$$b=g(0)=\luecke[40mm]=\luecke[15mm]$$

Funktionsgleichung: $\quad g(x)=\luecke[40mm]$

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
Steigung: Der Funktionswert ändert sich um $-1$ bei Schrittweite $2$, also $m=\frac{-1}{2}=-0{,}5$.

Fehlende Werte: $g(8)=6-1=5$ und $g(12)=4-1=3$.

$y$-Achsenabschnitt: $b=g(0)=7+1+1=9$.

Funktionsgleichung: $g(x)=-0{,}5x+9$. Kontrolle: $g(10)=-0{,}5\cdot 10+9=4$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="13" data-raum="4,0,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="13" markdown="1">
Von $x=-5$ zu $x=-4$ ändert sich der Funktionswert um $9-12=-3$, also $m=-3$.

Fehlende Werte: $f(-3)=9-3=6$ und $f(-1)=3-3=0$.

Die Spalte $x=0$ fehlt. Von $x=-1$ einen Schritt weiter: $b=f(0)=0-3=-3$.

$f(x)=-3x-3$
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="15" data-raum="4,0,0" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
Von $x=10$ zu $x=15$ ändert sich der Funktionswert um $-28-(-18)=-10$ bei Schrittweite $5$, also $m=\frac{-10}{5}=-2$.

Fehlende Werte: $f(5)=-18+10=-8$ und $f(0)=-8+10=2$.

$b=f(0)=2$, also $f(x)=-2x+2$.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="2,4,2" data-titel="Aufgabe 6" data-zusatz="Um wie viel müsste der Funktionswert bei der Steigung $6$ von $x=3$ bis $x=6$ wachsen? Was zeigt die Tabelle?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

a) Die Wertetabelle gehört zu einer linearen Funktion $h$. Die $x$-Werte wachsen hier nicht gleichmäßig. Bestimme die Funktionsgleichung und ergänze die fehlenden Werte.

| $x$ | $-3$ | $1$ | $2$ | $6$ |
|---|---|---|---|---|
| $h(x)$ | $-7$ | $1$ | | |
{: .ab-ausfuelltabelle}

<div class="ab-raum" style="--zeilen:4"></div>

b) Lea meint: „Die Werte wachsen von Spalte zu Spalte immer um 2, also gehört die Tabelle zu einer linearen Funktion.“ Hat sie recht? Begründe.

| $x$ | $0$ | $1$ | $2$ | $4$ |
|---|---|---|---|---|
| $y$ | $1$ | $3$ | $5$ | $7$ |

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
a) Von $x=-3$ zu $x=1$ wächst $x$ um $4$ und der Funktionswert um $1-(-7)=8$, also $m=\frac{8}{4}=2$. Mit $(1 \mid 1)$: $1=2\cdot 1+b$, also $b=-1$ und $h(x)=2x-1$. Fehlende Werte: $h(2)=2\cdot 2-1=3$ und $h(6)=2\cdot 6-1=11$.

b) Nein. Von $x=0$ bis $x=2$ wächst $x$ je Spalte um 1 und $y$ um 2, die Steigung wäre also $2$. Von $x=2$ zu $x=4$ wächst $x$ aber um 2; bei einer linearen Funktion müsste $y$ dann um $4$ wachsen, auf $9$. Es kommt auf die Änderung je Einheit in $x$ an, nicht je Spalte.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,3,5,7,9" data-titel="Abschlusscheck"></div>
</section>
