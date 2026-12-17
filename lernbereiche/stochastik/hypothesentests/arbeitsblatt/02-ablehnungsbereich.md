---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
nav: dashboard
title: "Entscheidungsregel herleiten"
check_id: stochastik__hypothesentests__02
gebiet: stochastik
lernbereich: hypothesentests
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/hypothesentests/arbeitsblatt/02-ablehnungsbereich.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** Laut langjähriger Erfahrung kommen 10 % der Schüler verspätet zum Unterricht. Eine Lehrerin vermutet, dass dieser Anteil gestiegen ist. Sie will das mit einem **Hypothesentest** an einer Stichprobe von 50 Schülern prüfen. Die Testgröße $X$ ist die Anzahl der verspäteten Schüler unter den 50. Beträgt der Anteil weiterhin 10 %, ist $X$ binomialverteilt mit $n=50$ und $p=0{,}1$.

Der Test entscheidet zwischen der **Nullhypothese** $H_0$ (Ausgangsvermutung) und der **Gegenhypothese** $H_1$ (vermutete Abweichung). Vor der Datenerhebung legt eine **Entscheidungsregel** fest, bei welchen Werten von $X$ die Nullhypothese beibehalten wird (**Annahmebereich** $A$) und bei welchen sie verworfen wird (**Ablehnungsbereich** $\overline{A}$). Wird $H_0$ verworfen, obwohl sie wahr ist, ist das ein **Fehler 1. Art**.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

Die Lehrerin überlegt, erst dann von einem gestiegenen Anteil auszugehen, wenn mindestens 25 der 50 Schüler zu spät kommen. Richtig oder falsch? Kreuze an.

<table>
<thead><tr><th>Aussage</th><th style="width:16mm; text-align:center">richtig</th><th style="width:16mm; text-align:center">falsch</th></tr></thead>
<tbody>
<tr><td>Mit dieser Regel geht sie nur sehr selten von einem gestiegenen Anteil aus, obwohl er weiterhin 10 % beträgt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Ist der Anteil tatsächlich auf 20 % gestiegen, erkennt sie das mit dieser Regel meistens.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Die Grenze darf sie erst festlegen, wenn sie das Ergebnis der Stichprobe kennt.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Eine gute Regel hält die Wahrscheinlichkeit für den Fehler 1. Art klein und erkennt einen Anstieg trotzdem möglichst oft.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
1. Richtig: Bei einem Anteil von 10 % kommen im Mittel 5 von 50 zu spät; 25 oder mehr sind praktisch ausgeschlossen.
2. Falsch: Auch bei 20 % kommen im Mittel nur 10 von 50 zu spät. Die Lehrerin bliebe fast immer bei 10 %, der Fehler 2. Art wäre fast sicher.
3. Falsch: Die Entscheidungsregel wird vor der Datenerhebung festgelegt.
4. Richtig: Deshalb wird der Ablehnungsbereich so groß wie möglich gewählt, solange die Wahrscheinlichkeit für den Fehler 1. Art klein genug bleibt.
</div>
</section>

<div class="ab-info" markdown="1">
Kontrolliert wird bei einem Hypothesentest die Wahrscheinlichkeit für den Fehler 1. Art, also dafür, $H_0$ fälschlich zu verwerfen. Daraus folgt die Grundregel: **Was nachgewiesen werden soll, kommt in die Gegenhypothese $H_1$**, die Nullhypothese ist das Gegenteil. Die Lehrerin will den Anstieg nachweisen, also $H_1: p>0{,}1$ und $H_0: p\leq 0{,}1$. Gerechnet wird mit dem Grenzwert $p_0=0{,}1$ der Nullhypothese.

Vorab legt man eine Schranke für die Wahrscheinlichkeit des Fehlers 1. Art fest, das **Signifikanzniveau** $\alpha$, häufig $\alpha=5\,\%$. Der Ablehnungsbereich wird so gewählt, dass seine Wahrscheinlichkeit, berechnet mit $p_0$, höchstens $\alpha$ beträgt. Zugleich soll er so groß wie möglich sein. Denn wird er kleiner, verwirft man $H_0$ seltener, auch wenn $H_1$ zutrifft: Die Wahrscheinlichkeit für den **Fehler 2. Art** ($H_0$ wird beibehalten, obwohl $H_1$ wahr ist) steigt.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

1. **Hypothesen** aufstellen und Testrichtung bestimmen: $H_1: p<p_0$ linksseitig, $H_1: p>p_0$ rechtsseitig.
2. **Bereiche** ansetzen: linksseitig $\overline{A}=\\{0,\ldots,k\\}$ und $A=\\{k+1,\ldots,n\\}$, rechtsseitig $A=\\{0,\ldots,k-1\\}$ und $\overline{A}=\\{k,\ldots,n\\}$. Die Grenze $k$ gehört zum Ablehnungsbereich.
3. **$k$ bestimmen** durch Probieren, gerechnet mit $p_0$, links (linksseitig) bzw. rechts (rechtsseitig) vom Erwartungswert $n\cdot p_0$: linksseitig das größte $k$ mit $P(X\leq k)\leq\alpha$, rechtsseitig das kleinste $k$ mit $P(X\geq k)\leq\alpha$. Der Rechner liefert $P(a\leq X\leq b)=\operatorname{Bcd}(a;b;n;p_0)$; den Nachbarwert, bei dem die Bedingung kippt, mit angeben.
4. **Entscheidungsregel** im Sachzusammenhang formulieren.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Stelle die Hypothesen auf und gib an, wo der Ablehnungsbereich liegt ($\\{0,\ldots,k\\}$ oder $\\{k,\ldots,n\\}$).

a) Ein Hersteller will belegen, dass der Anteil defekter Bauteile unter die bisherigen 4 % gesunken ist.<br>
b) Eine Verbraucherzentrale will nachweisen, dass mehr als die vom Hersteller angegebenen 4 % der Bauteile defekt sind.<br>
c) Eine Ärztin will zeigen, dass ein neues Medikament seltener Nebenwirkungen hat als das bisherige mit 15 %.

| | $H_0$ | $H_1$ | $\overline{A}$ |
|---|---|---|---|
| a) | | | |
| b) | | | |
| c) | | | |
{: .ab-ausfuelltabelle}

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
| Situation | $H_0$ | $H_1$ | $\overline{A}$ |
|---|---|---|---|
| a) Hersteller | $p\geq 0{,}04$ | $p<0{,}04$ | $\\{0,\ldots,k\\}$ |
| b) Verbraucherzentrale | $p\leq 0{,}04$ | $p>0{,}04$ | $\\{k,\ldots,n\\}$ |
| c) Ärztin | $p\geq 0{,}15$ | $p<0{,}15$ | $\\{0,\ldots,k\\}$ |

Hersteller und Verbraucherzentrale prüfen denselben Anteil, aber mit vertauschten Hypothesen: Jeder stellt in $H_1$, was er nachweisen will.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

$X$ zählt die verspäteten unter den 50 Schülern der Stichprobe; bisher kamen 10 % zu spät. Die Lehrerin legt das Signifikanzniveau $\alpha=5\,\%$ fest. Vervollständige ihre Herleitung der Entscheidungsregel. Trage in der Tabelle die Bereiche mit der Grenze $k$ ein.

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\leq 0{,}1$ | $H_1: p>0{,}1$ |
| $A=\\{0,1,\ldots,\luecke[15mm]\\}$ | $\overline{A}=\\{\luecke[15mm],\ldots,50\\}$ |

Gesucht ist das <span class="ab-luecke"></span> $k$, sodass $P(X\geq k)\leq 0{,}05$.

$$
\begin{align*}
P(X\geq 9)&=\operatorname{Bcd}(9;50;50;0{,}1)\\
            &=0{,}0579\ \luecke[15mm]\ 0{,}05\\[2mm]
P(X\geq 10)&=\operatorname{Bcd}(\luecke[15mm];\luecke[15mm];\luecke[15mm];\luecke[15mm])\\
            &=\luecke[30mm]\ \luecke[15mm]\ 0{,}05
\end{align*}
$$

Damit folgt $k=\luecke[15mm]$, also $A=\\{0,1,\ldots,\luecke[15mm]\\}$ und $\overline{A}=\\{\luecke[15mm],\ldots,50\\}$.

Formuliere die Entscheidungsregel im Sachzusammenhang.

<div class="ab-raum" style="--zeilen:2"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
$A=\\{0,1,\ldots,k-1\\}$, $\overline{A}=\\{k,k+1,\ldots,50\\}$. Gesucht ist das kleinste $k$.

$P(X\geq 9)=0{,}0579>0{,}05$, $P(X\geq 10)=\operatorname{Bcd}(10;50;50;0{,}1)=0{,}0245\leq 0{,}05$.

Damit folgt $k=10$, also $A=\\{0,1,\ldots,9\\}$ und $\overline{A}=\\{10,\ldots,50\\}$.

Kommen mindestens 10 von 50 Schülern zu spät, geht die Lehrerin von einem gestiegenen Anteil aus, sonst weiterhin von 10 %.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="4" data-raum="7" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="4" markdown="1">
$X$ ist die Anzahl der Passagiere ohne gültigen Fahrschein unter 70, gerechnet wird mit $p_0=0{,}2$. Nachgewiesen werden soll ein gesunkener Anteil, also ein linksseitiger Test:

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\geq 0{,}2$ | $H_1: p<0{,}2$ |
| $A=\\{k+1,\ldots,70\\}$ | $\overline{A}=\\{0,1,\ldots,k\\}$ |

Gesucht ist das größte $k$, sodass $P(X\leq k)\leq 0{,}1$.

$$
\begin{align*}
P(X\leq 9)&=\operatorname{Bcd}(0;9;70;0{,}2)=0{,}0845\leq 0{,}1\\
P(X\leq 10)&=\operatorname{Bcd}(0;10;70;0{,}2)=0{,}1468>0{,}1
\end{align*}
$$

Damit folgt $k=9$, also $\overline{A}=\\{0,1,\ldots,9\\}$ und $A=\\{10,\ldots,70\\}$. Haben höchstens 9 der 70 Passagiere keinen gültigen Fahrschein, geht man von einem gesunkenen Anteil aus.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

<div data-ab-training="0" data-raum="7" data-titel="Aufgabe 5">
<div class="ab-training-loesung" data-aufgabe="0" markdown="1">
$X$ ist die Anzahl der im Erstkontakt gelösten Anfragen unter 72, gerechnet wird mit $p_0=0{,}42$. Nachgewiesen werden soll ein gestiegener Anteil, also ein rechtsseitiger Test:

| Nullhypothese | Gegenhypothese |
|---|---|
| $H_0: p\leq 0{,}42$ | $H_1: p>0{,}42$ |
| $A=\\{0,1,\ldots,k-1\\}$ | $\overline{A}=\\{k,\ldots,72\\}$ |

Gesucht ist das kleinste $k$, sodass $P(X\geq k)\leq 0{,}05$.

$$
\begin{align*}
P(X\geq 37)&=\operatorname{Bcd}(37;72;72;0{,}42)=0{,}0682>0{,}05\\
P(X\geq 38)&=\operatorname{Bcd}(38;72;72;0{,}42)=0{,}0423\leq 0{,}05
\end{align*}
$$

Damit folgt $k=38$, also $\overline{A}=\\{38,\ldots,72\\}$ und $A=\\{0,1,\ldots,37\\}$. Werden mindestens 38 der 72 Anfragen im Erstkontakt gelöst, geht man von einem gestiegenen Anteil aus.

</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

<div data-ab-fehler data-raum="7" data-titel="Aufgabe 6" data-zusatz="Auch $k=15$ hält das Signifikanzniveau ein, denn $P(X\leq 15)=0{,}0175$. Warum ist $k=15$ trotzdem nicht die gesuchte Grenze?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 7</h3>

In einem Café bestellen bisher 30 % der Gäste einen Nachtisch. Nach einer Preiserhöhung vermutet der Wirt, dass der Anteil gesunken ist. Er beobachtet 8 zufällig ausgewählte Gäste und testet mit dem Signifikanzniveau $\alpha=5\,\%$.

Zeige, dass es keinen Ablehnungsbereich gibt, und erkläre, was das für den Test bedeutet. Bestimme den Ablehnungsbereich, wenn der Wirt stattdessen 9 Gäste beobachtet.

<div class="ab-raum" style="--zeilen:8"></div>

<div class="ab-loesung" data-titel="Aufgabe 7" markdown="1">
Linksseitiger Test: $H_0: p\geq 0{,}3$, $H_1: p<0{,}3$, $\overline{A}=\\{0,\ldots,k\\}$. Schon der kleinste mögliche Ablehnungsbereich $\\{0\\}$ ist zu wahrscheinlich: $P(X\leq 0)=0{,}7^8\approx 0{,}0576>0{,}05$.

Der Ablehnungsbereich ist also leer: $H_0$ wird bei jedem Ergebnis beibehalten, selbst wenn keiner der 8 Gäste Nachtisch bestellt. Der Test kann einen gesunkenen Anteil nie nachweisen, die Stichprobe ist zu klein.

Bei 9 Gästen: $P(X\leq 0)=0{,}7^9\approx 0{,}0404\leq 0{,}05$, $P(X\leq 1)\approx 0{,}1960>0{,}05$. Also $k=0$ und $\overline{A}=\\{0\\}$: Bestellt keiner der 9 Gäste Nachtisch, geht der Wirt von einem gesunkenen Anteil aus.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="1,2,4,6,9" data-titel="Abschlusscheck"></div>
</section>
