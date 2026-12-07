---
layout: arbeitsblatt
title: "Entscheidungsregel herleiten"
description: "Prototyp Lernformat Arbeitsblatt: Check-Einheit Entscheidungsregel herleiten."
check_id: stochastik__hypothesentests__02
gebiet: stochastik
lernbereich: hypothesentests
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/hypothesentests/einheiten/02-ablehnungsbereich.html
---

<div class="ab-szenario" markdown="1">
Laut langjähriger Erfahrung kommen 10 % der Schüler zu spät zum Unterricht. Eine Lehrerin vermutet, dass dieser Anteil gestiegen ist. Sie will dazu 50 Schüler beobachten. $X$ ist die Anzahl der verspäteten Schüler unter den 50. Beträgt der Anteil weiterhin 10 %, ist $X$ binomialverteilt mit $n=50$ und $p=0{,}1$.

Lehrerin und Schüler haben vorab vereinbart: Kommen mindestens 8 von 50 zu spät, wird angenommen, dass der Anteil über 10 % liegt.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1 <span class="ab-sozialform">Einzelarbeit</span></h3>

Die Lehrerin will den Anstieg nachweisen. Welche Gegenhypothese $H_1$ stellt sie auf? Kreuze an.

<span class="ab-optionen"><span class="ab-kreuz">$H_1: p>0{,}1$</span><span class="ab-kreuz">$H_1: p\leq 0{,}1$</span><span class="ab-kreuz">$H_1: p<0{,}1$</span></span>

Begründe deine Wahl in einem Satz.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
$H_1: p>0{,}1$ (und damit $H_0: p\leq 0{,}1$). Was nachgewiesen werden soll, kommt in die Gegenhypothese: Kontrolliert wird nur der Fehler 1. Art, für $H_1$ entscheidet man sich also nur bei einem deutlichen Ergebnis.
</div>
</section>

## Annahme- und Ablehnungsbereich festlegen

<div class="ab-info" markdown="1">
Kontrolliert wird bei einem Hypothesentest die Wahrscheinlichkeit für den Fehler 1. Art, also dafür, $H_0$ fälschlich zu verwerfen. Daraus folgt die Grundregel: **Was nachgewiesen werden soll, kommt in die Gegenhypothese $H_1$**, die Nullhypothese ist das Gegenteil.

Das **Signifikanzniveau** $\alpha$ (häufig $5\,\%$) ist die Schranke für die Wahrscheinlichkeit eines Fehlers 1. Art. Der Ablehnungsbereich wird so gewählt, dass diese Wahrscheinlichkeit höchstens $\alpha$ beträgt, und unter dieser Bedingung möglichst groß, damit die Wahrscheinlichkeit für einen Fehler 2. Art möglichst gering wird. Gerechnet wird mit dem Wert $p_0$ der Nullhypothese.

| Test | Hypothesen | Ablehnungsbereich | gesucht |
|---|---|---|---|
| linksseitig | $H_0: p\geq p_0$, $H_1: p<p_0$ | $\overline{A}=\\{0,1,\ldots,k\\}$ | größtes $k$ mit $P(X\leq k)\leq\alpha$ |
| rechtsseitig | $H_0: p\leq p_0$, $H_1: p>p_0$ | $\overline{A}=\\{k,k+1,\ldots,n\\}$ | kleinstes $k$ mit $P(X\geq k)\leq\alpha$ |

</div>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2 <span class="ab-sozialform">Einzelarbeit</span></h3>

Im linksseitigen Test des Musterbeispiels gilt auch $P(X\leq 67)\approx 0{,}0346\leq 0{,}05$. Warum wird trotzdem $k=68$ gewählt? Und warum wird mit $p=0{,}4$ gerechnet, obwohl vermutet wird, dass der Anteil gesunken ist?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
Mit $k=68$ ist der Ablehnungsbereich größer als mit $k=67$ und hält $\alpha$ trotzdem ein. Ein größerer Ablehnungsbereich macht den Fehler 2. Art (fälschliches Beibehalten von $H_0$) seltener.

Der Fehler 1. Art bedeutet, $H_0$ zu verwerfen, obwohl $H_0$ gilt. Seine Wahrscheinlichkeit wird deshalb unter $H_0$ berechnet, also mit $p_0=0{,}4$. Der tatsächliche Anteil unter $H_1$ ist ohnehin nicht genau bekannt.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3 <span class="ab-sozialform">Einzelarbeit</span></h3>

Für die Lehrerin ($n=50$, $p_0=0{,}1$) gelten folgende Wahrscheinlichkeiten:

| $k$ | $7$ | $8$ | $9$ | $10$ | $11$ |
|---|---|---|---|---|---|
| $P(X\geq k)$ | $0{,}2298$ | $0{,}1221$ | $0{,}0579$ | $0{,}0245$ | $0{,}0094$ |

1. Bestimme den Ablehnungsbereich zum Signifikanzniveau $\alpha=5\,\%$.
2. Hält die vereinbarte Regel „ab 8“ das Signifikanzniveau ein? Begründe.
3. In der Stichprobe kommen 6 von 50 Schülern zu spät. Wie lautet die Entscheidung?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
1. Gesucht ist das kleinste $k$ mit $P(X\geq k)\leq 0{,}05$: $P(X\geq 9)\approx 0{,}0579>0{,}05$, $P(X\geq 10)\approx 0{,}0245\leq 0{,}05$. Also $k=10$ und $\overline{A}=\\{10,11,\ldots,50\\}$.
2. Nein. Bei der Regel „ab 8“ hat der Fehler 1. Art die Wahrscheinlichkeit $P(X\geq 8)\approx 0{,}1221>0{,}05$.
3. $6$ liegt nicht im Ablehnungsbereich. $H_0$ wird beibehalten: Ein Anstieg ist nicht nachgewiesen.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4 <span class="ab-sozialform">Einzelarbeit</span></h3>

Löse die Aufgabe mit vollständigem Rechenweg: Hypothesen, Ansatz, Wahrscheinlichkeiten, Ergebnis.

<div data-ab-training="auto" data-raum="7" data-titel="Aufgabe 4"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5 <span class="ab-sozialform">Partnerarbeit</span></h3>

<div data-ab-fehler data-raum="6" data-titel="Aufgabe 5" data-zusatz="Woran hätte man ohne neue Rechnung erkennen können, dass die Wahl $k=17$ nicht zulässig ist?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 6 <span class="ab-sozialform">Zusatz</span></h3>

Die Schulleitung verlegt den Unterrichtsbeginn und will nachweisen, dass der Anteil verspäteter Schüler unter 10 % gesunken ist. Sie beobachtet dafür nur 20 Schüler.

1. Zeige, dass der Ablehnungsbereich zum Signifikanzniveau $\alpha=5\,\%$ leer ist. Was bedeutet das für den Test?
2. Wie sieht der Ablehnungsbereich bei $\alpha=15\,\%$ aus?

<div class="ab-raum" style="--zeilen:5"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
1. Linksseitiger Test mit $H_0: p\geq 0{,}1$, $H_1: p<0{,}1$. Schon der kleinste mögliche Bereich $\\{0\\}$ ist zu groß: $P(X\leq 0)=0{,}9^{20}\approx 0{,}1216>0{,}05$. Der Ablehnungsbereich ist leer, $H_0$ kann nie verworfen werden, egal wie die Stichprobe ausfällt. Der Test kann einen Rückgang nicht nachweisen, die Stichprobe ist zu klein.
2. $P(X\leq 0)\approx 0{,}1216\leq 0{,}15$, aber $P(X\leq 1)\approx 0{,}3917>0{,}15$. Also $\overline{A}=\\{0\\}$: Nur wenn keiner der 20 Schüler zu spät kommt, wird $H_0$ verworfen.
</div>
</section>

<section class="ab-merk" markdown="1">
<h3>Merkkasten</h3>

Halte fest, wie du vorgehst.

<div data-ab-merkkasten data-titel="Merkkasten"></div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Selbstkontrolle</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="auto" data-titel="Selbstkontrolle"></div>
</section>
