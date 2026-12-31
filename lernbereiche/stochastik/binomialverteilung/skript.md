---
layout: module
title: "Binomialverteilung erklärt – Bernoulli-Formel, Erwartungswert, Beispiele"
description: "Binomialverteilung verständlich erklärt: Bernoulli-Formel mit Herleitung, Intervallwahrscheinlichkeiten, Histogramme, Bestimmung von n, p und k sowie Erwartungswert und Standardabweichung – mit Beispielen."
page_context: Lernbereich
body_class: page-module
module_key: skript
published: true
lernbereich: binomialverteilung
gebiet: stochastik
permalink: /lernbereiche/stochastik/binomialverteilung/skript.html
---

# Binomialverteilung: Erklärung, Bernoulli-Formel und Beispiele

## Einführung

Mira spielt Basketball und trifft von der Freiwurflinie erfahrungsgemäß in 70 % der Fälle. Im Training wirft sie 10 Freiwürfe. Wie wahrscheinlich ist es, dass sie genau 8 Mal trifft? Und wie wahrscheinlich sind mindestens 8 Treffer?

Jeder einzelne Freiwurf ist ein Zufallsexperiment mit nur zwei möglichen Ergebnissen: **Treffer** oder **Niete**. Ein solches Experiment heißt **Bernoulli-Experiment**. Die Wahrscheinlichkeit für einen Treffer wird in der Regel mit $p$ bezeichnet, für eine Niete mit $q=1-p$. Bei Mira ist $p=0{,}7$ und $q=0{,}3$.

Wird ein Bernoulli-Experiment $n$-mal hintereinander bei gleichbleibender Trefferwahrscheinlichkeit durchgeführt, sprechen wir von einer **Bernoulli-Kette** der Länge $n$. Gleichbleibend heißt auch: Die Versuche beeinflussen sich nicht gegenseitig, ein Fehlwurf ändert nichts an der Wahrscheinlichkeit für den nächsten Wurf. Miras Training ist eine Bernoulli-Kette der Länge $n=10$.

Die Zufallsgröße $X$ gibt die Anzahl der Treffer an. Bei einer Bernoulli-Kette heißt sie **binomialverteilt** mit den Parametern $n$ und $p$. „Treffer“ ist dabei nur ein Name für das Ergebnis, das gezählt wird. Das kann auch ein defektes Bauteil oder ein verspätetes Paket sein.

## Binomialverteilung und Bernoulli-Formel

Zuerst muss klar sein, ob eine Zufallsgröße überhaupt binomialverteilt ist. Dann liefert eine einzige Formel die Wahrscheinlichkeit für jede Trefferanzahl.

### Binomialverteilte Zufallsgrößen erkennen

Ob eine Zufallsgröße binomialverteilt ist, entscheidet nicht ein einzelnes Schlagwort, sondern die Struktur des Experiments. Drei Bedingungen müssen erfüllt sein:

- **Feste Versuchsanzahl:** Die Anzahl $n$ der Versuche steht vorher fest.
- **Zwei Ausgänge:** Jeder Versuch hat genau zwei mögliche Ausgänge, Treffer oder Niete.
- **Gleiche Trefferwahrscheinlichkeit:** Die Trefferwahrscheinlichkeit $p$ ist in jedem Versuch gleich.

Die Anzahl der Treffer bei Miras 10 Freiwürfen erfüllt alle drei. Was ändert sich, wenn sie anders trainiert?

- **Mira wirft, bis sie zum ersten Mal trifft, und zählt die Würfe.** Jetzt steht nicht vorher fest, wie oft sie wirft. Die erste Bedingung ist verletzt.
- **Mira wirft 10 Mal von verschiedenen Stellen und addiert die Punkte (0, 1, 2 oder 3 je Wurf).** Pro Wurf gibt es mehr als zwei Ausgänge, die zweite Bedingung ist verletzt.
- **Mira wird mit jedem Wurf müder und trifft immer seltener.** Die Trefferwahrscheinlichkeit bleibt nicht gleich, die dritte Bedingung ist verletzt.

Ob zwei Ausgänge vorliegen, hängt davon ab, was gezählt wird. Ein Würfel hat sechs Augenzahlen. Wird nur gezählt, wie oft eine Sechs fällt, gibt es trotzdem genau zwei Ausgänge: „Sechs“ und „keine Sechs“. Werden dagegen die Augenzahlen addiert, reichen zwei Ausgänge nicht.

Die dritte Bedingung entscheidet häufig beim **Ziehen**: Mit Zurücklegen bleibt $p$ gleich. Ohne Zurücklegen ändert sich der Anteil der Treffer mit jedem Zug, die Anzahl der Treffer ist dann nicht binomialverteilt.

**Typischer Fehler.** „Die Trefferwahrscheinlichkeit muss 50 % betragen, weil es zwei Ausgänge gibt.“ Stimmt das? Nein. Treffer und Niete dürfen verschieden wahrscheinlich sein, bei Mira 70 % und 30 %. Gleich bleiben muss $p$ nur von Versuch zu Versuch.

{% include check-anker.html nummer="1" %}

### Die Bernoulli-Formel verstehen und deuten

Taschenrechner liefern Wahrscheinlichkeiten der Binomialverteilung auf Knopfdruck. Wer die Formel dahinter versteht, erkennt an einer Rechnung, welche Frage sie beantwortet.

**Herleitung.** Wir betrachten eine Bernoulli-Kette der Länge $n$ mit Trefferwahrscheinlichkeit $p$ und fragen nach der Wahrscheinlichkeit für genau $k$ Treffer. Das Widget zeigt das Baumdiagramm für Miras Freiwürfe mit $n=4$ und $p=0{,}7$.

- Stelle $k=3$ ein. Wie viele Pfade haben genau 3 Treffer?
- Warum haben alle diese Pfade dieselbe Wahrscheinlichkeit?
- Verändere $p$. Welcher der beiden Bausteine bleibt gleich, die Pfadanzahl oder die Pfadwahrscheinlichkeit?

{% include widgets/widget-baumdiagramm-binomial.html %}

Bei 4 Würfen gibt es 4 Pfade mit genau 3 Treffern, denn der eine Fehlwurf kann an jeder der 4 Stellen stehen. Jeder dieser Pfade enthält dreimal den Faktor $0{,}7$ und einmal den Faktor $0{,}3$, nur in anderer Reihenfolge. Die Wahrscheinlichkeit für genau 3 Treffer ist deshalb $4\cdot 0{,}7^3\cdot 0{,}3=0{,}4116$. Die Pfadanzahl hängt nur von $n$ und $k$ ab, nicht von $p$.

Allgemein besteht die Rechnung aus zwei Bausteinen:

- **Pfadanzahl:** Der sogenannte Binomialkoeffizient (lies: „$n$ über $k$“)

  $$
    \begin{align}
    \binom{n}{k} & =\frac{n!}{k!\cdot (n-k)!}\\
    & =\frac{1\cdot 2 \cdot \ldots \cdot n}{(1\cdot 2 \cdot \ldots \cdot k)\cdot (1\cdot 2 \cdot \ldots \cdot (n-k))}
    \end{align}
  $$

  gibt diese Anzahl an Pfaden an. Er kann mit den meisten Taschenrechnern direkt bestimmt werden.

- **Pfadendwahrscheinlichkeit:** Jeder dieser Pfade hat nach der Pfadmultiplikationsregel dieselbe Pfadwahrscheinlichkeit
  $$
  p^k \cdot (1−p)^{n−k},
  $$
  denn auf jedem dieser Pfade treten genau $k$ Treffer und $n−k$ Nieten auf.

Damit ergibt sich mit der Pfadadditionsregel die **Bernoulli-Formel** für genau $k$ Treffer:

$$
P(X=k)=\binom{n}{k}\cdot p^k\cdot (1-p)^{n-k}
$$

Diese Formel bildet die Grundlage für viele Wahrscheinlichkeitsberechnungen. Sie ist in einigen Taschenrechnern als Funktion integriert und in Tafelwerken dokumentiert.

**Eine Rechnung deuten.** Mira trifft einen Freiwurf mit einer Wahrscheinlichkeit von 70 % und wirft 10 Mal. In der Rechnung

$$
\binom{10}{8}\cdot 0{,}7^8\cdot 0{,}3^2\approx 0{,}2335
$$

stehen Anzahlen und Wahrscheinlichkeiten nebeneinander. $10$ ist die Anzahl aller Würfe, $8$ die Anzahl der Treffer und $2$ die Anzahl der Fehlwürfe. $0{,}7$ und $0{,}3$ sind die Wahrscheinlichkeiten für einen Treffer und einen Fehlwurf bei **einem** Wurf. Jede dieser Wahrscheinlichkeiten steht mit der Anzahl im Exponenten, zu der sie gehört. Das Ergebnis ist die Wahrscheinlichkeit, dass sie **genau** 8 Mal trifft.

**Zusammengesetzte Rechnungen.** Oft steht die Bernoulli-Formel nicht allein. Dann verrät der Aufbau der Rechnung, um welches Ereignis es geht:

- **Summe:** $\binom{10}{0}\cdot 0{,}7^0\cdot 0{,}3^{10}+\binom{10}{1}\cdot 0{,}7^1\cdot 0{,}3^9$ fasst die Fälle „kein Treffer“ und „genau 1 Treffer“ zusammen. Das ist die Wahrscheinlichkeit für **höchstens** 1 Treffer. Läuft die Summe dagegen bis zur Anzahl aller Würfe, etwa über 9 und 10 Treffer, geht es um **mindestens** 9 Treffer.
- **Gegenereignis:** $1-\binom{10}{0}\cdot 0{,}7^0\cdot 0{,}3^{10}$ schließt nur den Fall „kein Treffer“ aus. Das ist die Wahrscheinlichkeit für **mindestens** 1 Treffer. Wegen $\binom{10}{0}=1$ und $0{,}7^0=1$ steht dafür oft kürzer $1-0{,}3^{10}$.
- **Ohne Binomialkoeffizient:** $0{,}7^9\cdot 0{,}3$ ist die Wahrscheinlichkeit für einen einzigen Pfad, die Reihenfolge ist also festgelegt. Zum Beispiel treffen die ersten 9 Würfe und der letzte nicht. $0{,}7^{10}$ ist die Wahrscheinlichkeit, dass alle 10 Würfe treffen.

**Typischer Fehler.** „$0{,}7^8\cdot 0{,}3^2$ ist die Wahrscheinlichkeit für genau 8 Treffer.“ Stimmt das? Nein, hier fehlt der Faktor $\binom{10}{8}=45$. Ohne ihn wird nur eine der 45 möglichen Reihenfolgen berücksichtigt.

{% include check-anker.html nummer="2" %}

## Intervallwahrscheinlichkeiten

Oft interessiert nicht die Wahrscheinlichkeit für **genau** $k$ Treffer, sondern dafür, dass die Trefferanzahl in einem Bereich liegt. Solche Wahrscheinlichkeiten lassen sich berechnen oder aus einem Histogramm ablesen.

### Intervallwahrscheinlichkeiten berechnen

Von der Dreierlinie trifft Mira nur mit einer Wahrscheinlichkeit von 10 %. Sie wirft 20 Mal, die Anzahl $X$ der Treffer ist also binomialverteilt mit $n=20$ und $p=0{,}1$. Wie wahrscheinlich sind höchstens 2 Treffer? Höchstens 2 Treffer bedeutet 0, 1 oder 2 Treffer, also

$$
P(X \leq 2) = P(X = 0) + P(X = 1) + P(X = 2).
$$

Eine Intervallwahrscheinlichkeit ist eine Summe von Einzelwahrscheinlichkeiten, die Bernoulli-Formel wird mehrmals angewendet.

**Vom Text zum Symbol.** Entscheidend ist, welche Trefferanzahlen zum beschriebenen Bereich gehören. Dazu wird die Beschreibung in eine Schreibweise mit $<$, $\leq$, $>$ oder $\geq$ übersetzt, hier für $n=20$:

| Textuelle Beschreibung | Symbolische Formulierung |
| ---------------------- | ----------------------- |
| Wahrscheinlichkeit für genau 3 Treffer | $P(X=3)$ |
| Wahrscheinlichkeit für höchstens 4 Treffer | $P(X\leq 4)=P(X=0)+P(X=1)+\ldots+P(X=4)$ |
| Wahrscheinlichkeit für mindestens 12 Treffer | $P(X\geq 12)=P(X=12)+P(X=13)+\ldots+P(X=20)$ |
| Wahrscheinlichkeit für weniger als 10 Treffer | $P(X< 10)=P(X=0)+P(X=1)+\ldots+P(X=9)$ |
| Wahrscheinlichkeit für mehr als 7 Treffer | $P(X> 7)=P(X=8)+P(X=9)+\ldots+P(X= 20)$ |
| Wahrscheinlichkeit für mehr als 11 und höchstens 18 Treffer | $P(11< X\leq 18)=P(X=12)+P(X=13)+\ldots+P(X= 18)$ |
| Wahrscheinlichkeit für zwischen einschließlich 2 und ausschließlich 9 Treffer | $P(2\leq X<9)=P(X=2)+P(X=3)+\ldots+P(X= 8)$ |

**Berechnen.** Bei vielen Summanden ist die Rechnung von Hand aufwendig und fehleranfällig. Intervallwahrscheinlichkeiten werden daher mit dem Taschenrechner oder einem Tafelwerk bestimmt:

- **Taschenrechner:** Eine Funktion wie $\operatorname{Bcd}(a;b;n;p)$ liefert direkt $P(a\leq X\leq b)$. Dafür muss der Bereich nur als kleinste Trefferanzahl $a$ und größte Trefferanzahl $b$ geschrieben werden.
- **Tafelwerk:** Hier stehen in der Regel nur die **kumulierten Wahrscheinlichkeiten** $P(X\leq k)$. Der Bereich muss daher in Ausdrücke umgeformt werden, die nur kumulierte Wahrscheinlichkeiten enthalten.

| Bereich | mit kumulierten Wahrscheinlichkeiten | mit dem Taschenrechner |
| ------- | ------------------------------------ | ---------------------- |
| genau $k$ Treffer | $P(X=k)=P(X\leq k)-P(X\leq k-1)$ | $\operatorname{Bcd}(k;k;n;p)$ |
| höchstens $k$ Treffer | $P(X\leq k)$ | $\operatorname{Bcd}(0;k;n;p)$ |
| mindestens $k$ Treffer | $P(X\geq k)=1-P(X\leq k-1)$ | $\operatorname{Bcd}(k;n;n;p)$ |
| zwischen $a$ und $b$ Treffer | $P(a\leq X\leq b)=P(X\leq b)-P(X\leq a-1)$ | $\operatorname{Bcd}(a;b;n;p)$ |

Beide Wege führen zum selben Ergebnis. Für Miras Dreierwürfe mit $n=20$ und $p=0{,}1$ gilt etwa

$$
P(X\geq 6)=1-P(X\leq 5)=\operatorname{Bcd}(6;20;20;0{,}1)\approx 0{,}0113.
$$

**Vor dem Rechnen** hilft es, diese Fragen zu klären:

- Ist die Zufallsgröße überhaupt binomialverteilt? Sind bestimmte Würfe vorgegeben, etwa „nur im ersten und letzten Wurf ein Treffer“, geht es um einzelne Pfade und nicht um eine Trefferanzahl.
- Was ist im Sachzusammenhang ein Treffer? Werden Fehlwürfe gezählt, ist $p$ die Wahrscheinlichkeit für einen Fehlwurf.
- Wie lauten $n$ und $p$?
- Müssen die Grenzen des Bereichs erst berechnet werden, zum Beispiel aus einer Prozentangabe?

**Grenzen runden.** Berechnete Grenzen sind oft nicht ganzzahlig. Gerundet wird auf ganze Anzahlen **innerhalb** des Bereichs, nicht nach der üblichen Rundungsregel. Ist $X\leq 3{,}8$, darf $X$ nicht größer als $3{,}8$ sein, also gilt $P(X\leq 3{,}8)=P(X\leq 3)$. Ist $X> 5{,}1$, muss $X$ größer als $5{,}1$ sein, also gilt $P(X> 5{,}1)=P(X\geq 6)$.

**Typischer Fehler.** „$P(X\geq 6)=1-P(X\leq 6)$.“ Stimmt das? Nein. Das Gegenereignis zu „mindestens 6“ ist „höchstens 5“. Sonst fehlt die Wahrscheinlichkeit für genau 6 Treffer.

{% include check-anker.html nummer="3" %}

### Histogramm der Einzelwahrscheinlichkeiten

Bei 10 Freiwürfen mit $p=0{,}7$ hat jede Trefferanzahl von 0 bis 10 ihre eigene Wahrscheinlichkeit. Ein **Histogramm** zeigt sie alle auf einen Blick. Auf der $x$-Achse steht die Anzahl $k$ der Treffer, die Höhe des Balkens über $k$ ist die Einzelwahrscheinlichkeit $P(X=k)$.

{% include histogramm-binomial-einzel.html n="10" p="0.7" a="8" b="10" %}

Welche Trefferanzahl ist am wahrscheinlichsten, und welche Frage beantworten die markierten Balken?

Der höchste Balken steht über 7, das passt zur Trefferwahrscheinlichkeit von 70 %. Die markierten Balken gehören zu 8, 9 und 10 Treffern. Ihre Höhen sind etwa $0{,}23$, $0{,}12$ und $0{,}03$. Zusammen ergeben sie die Wahrscheinlichkeit für **mindestens** 8 Treffer: $P(X\geq 8)\approx 0{,}38$.

Eine Intervallwahrscheinlichkeit ist im Histogramm der Einzelwahrscheinlichkeiten also immer die **Summe der Balkenhöhen im Intervall**. Alle Balken zusammen ergeben 1. Umfasst das Intervall fast alle Balken, ist deshalb der Weg über das Gegenereignis kürzer: Von 1 werden die wenigen Balken abgezogen, die nicht dazugehören. Balken, die im Diagramm nicht zu erkennen sind, haben eine Wahrscheinlichkeit nahe 0.

**Typische Fehler:**

- nur den Balken an der Grenze ablesen: Der Balken über 8 allein gehört zu **genau** 8 Treffern, nicht zu mindestens 8.
- die Grenze falsch zuordnen: Bei „mehr als 8“ gehört der Balken über 8 nicht dazu, bei „mindestens 8“ schon.

{% include check-anker.html nummer="4" %}

### Histogramm der kumulierten Wahrscheinlichkeiten

Ein Histogramm kann statt der Einzelwahrscheinlichkeiten auch die **kumulierten Wahrscheinlichkeiten** zeigen. Dann ist die Höhe des Balkens über $k$ die Wahrscheinlichkeit $P(X\leq k)$ für **höchstens** $k$ Treffer. In jedem Balken stecken also schon alle Einzelwahrscheinlichkeiten von 0 bis $k$. Deshalb werden die Balken nach rechts nie niedriger, und der letzte hat die Höhe 1.

Das Widget zeigt beide Histogramme zur selben Zufallsgröße und markiert das Intervall von $a$ bis $b$.

- Stelle Miras Freiwürfe ein: $n=10$ und $p=0{,}7$. Wähle $a=6$ und $b=8$. Welche Balken werden bei den Einzelwahrscheinlichkeiten addiert, welche beiden Balken werden im kumulierten Histogramm verglichen?
- Setze $a$ und $b$ auf denselben Wert. Was bedeutet der Höhenunterschied im kumulierten Histogramm jetzt?
- Setze $a=0$. Warum genügt im kumulierten Histogramm nun ein einziger Balken?

{% include widgets/widget-histogramm-binomial.html %}

Für 6 bis 8 Treffer werden im Histogramm der Einzelwahrscheinlichkeiten drei Balken addiert. Im kumulierten Histogramm genügt eine Differenz: Der Balken über 8 enthält alle Fälle bis 8 Treffer, davon werden die Fälle bis 5 Treffer abgezogen.

$$
P(6\leq X\leq 8)=P(X\leq 8)-P(X\leq 5)
$$

Allgemein gilt:

- **höchstens $k$ Treffer:** Der Balken über $k$ gibt $P(X\leq k)$ direkt an.
- **zwischen $a$ und $b$ Treffer:** Balken über $b$ minus Balken über $a-1$.
- **genau $k$ Treffer:** Balken über $k$ minus Balken über $k-1$. Das ist die Höhe der Stufe von einem Balken zum nächsten.
- **mindestens $k$ Treffer:** 1 minus Balken über $k-1$.

**Typischer Fehler.** „$P(6\leq X\leq 8)$ ist Balken über 8 minus Balken über 6.“ Stimmt das? Nein. Im Balken über 6 stecken die Fälle mit genau 6 Treffern, sie würden mit abgezogen. Richtig ist der Balken über 5.

{% include check-anker.html nummer="5" %}

## Umgekehrte Fragestellung

Sind $n$, $p$ und der Bereich bekannt, lässt sich die Wahrscheinlichkeit berechnen. Manchmal ist umgekehrt die Wahrscheinlichkeit vorgegeben und eine der anderen Größen gesucht.

### n, p oder k bestimmen

Mira trifft Freiwürfe mit $p=0{,}7$. Sie möchte mit einer Wahrscheinlichkeit von mindestens 90 % mindestens 8 Treffer erzielen. Wie oft muss sie dafür mindestens werfen? Als Ungleichung geschrieben:

$$
P(X\geq 8)\geq 0{,}9 \qquad \text{mit } p=0{,}7 \text{ und gesuchtem } n
$$

In der Aussage kommen zwei Bedingungen vor. „Mindestens 8 Treffer“ steht **in** der Klammer, „mindestens 90 %“ steht **hinter** ihr.

**Systematisch probieren.** Die Ungleichung lässt sich nicht elementar nach $n$ auflösen, weil $n$ in der Bernoulli-Formel im Exponenten und im Binomialkoeffizienten steht. Stattdessen wird $n$ schrittweise verändert und die Wahrscheinlichkeit jeweils mit dem Taschenrechner bestimmt:

| $n$ | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|
| $P(X\geq 8)$ | 0,5696 | 0,7237 | 0,8346 | 0,9067 | 0,9500 |

Gesucht sind zwei benachbarte Einträge, zwischen denen die Bedingung kippt: Bei 13 Würfen gilt sie noch nicht, bei 14 Würfen gilt sie. Mira muss also mindestens 14 Mal werfen. Zu einer vollständigen Begründung gehören **beide** Werte, denn erst der Wert für $n=13$ zeigt, dass 14 die kleinste passende Anzahl ist.

**Kleinster oder größter Wert?** Dasselbe Vorgehen funktioniert, wenn $p$ oder $k$ gesucht ist. Welcher der beiden Nachbarn die Antwort ist, hängt davon ab, ob der kleinste oder der größte passende Wert gesucht ist. Dabei hilft es zu wissen, in welche Richtung sich die Wahrscheinlichkeit verändert:

| | $n$ wird größer | $p$ wird größer | $k$ wird größer |
|---|---|---|---|
| $P(X\geq k)$ | wächst | wächst | fällt |
| $P(X\leq k)$ | fällt | fällt | wächst |

Mehr Würfe oder eine bessere Trefferquote machen „mindestens 8 Treffer“ wahrscheinlicher. Werden dagegen mehr Treffer verlangt, sinkt die Wahrscheinlichkeit.

**Startwert.** Im Mittel sind $n\cdot p$ Treffer zu erwarten. Gute Startwerte sind deshalb $n\approx\frac{k}{p}$, $p\approx\frac{k}{n}$ oder $k\approx n\cdot p$. Bei Mira ist $\frac{8}{0{,}7}\approx 11{,}4$, die Suche beginnt also bei 11.

**Typische Fehler:**

- $n$ und $k$ verwechseln: „Mindestens 8 Treffer“ gibt $k$ an, nicht die Anzahl der Würfe.
- bei $P(X\geq k)$ im Taschenrechner die kumulierte Wahrscheinlichkeit $P(X\leq k)$ ablesen, statt $1-P(X\leq k-1)$ zu rechnen
- beim gesuchten $p$ zu grob probieren: Soll $p$ auf 2 Nachkommastellen bestimmt werden, wird in Schritten von $0{,}01$ geprüft.

{% include check-anker.html nummer="6" %}

## Erwartungswert und Standardabweichung

Der Erwartungswert beschreibt den Wert, der auf lange Sicht im Mittel zu erwarten ist, die Standardabweichung ist ein Maß für die Schwankung. Bei der Binomialverteilung gibt es für beide einfache Formeln.

### Kenngrößen aus n, p und μ berechnen

Mira wirft 20 Freiwürfe mit $p=0{,}7$. Mit wie vielen Treffern kann sie rechnen? Naheliegend sind 70 % von 20, also 14 Treffer. Genau das ist der Erwartungswert. Bei der Binomialverteilung heißt er oft $\mu$, die Standardabweichung wie gewohnt $\sigma$. Es gilt:

$$
\mu=n\cdot p \qquad\qquad \sigma=\sqrt{n\cdot p\cdot (1-p)}
$$

Für Miras 20 Freiwürfe ist $\sigma\approx 2{,}05$. Sie trifft also nicht jedes Mal genau 14 Mal, die Trefferanzahl schwankt um diesen Wert. $\sigma$ ist am größten, wenn $p=0{,}5$ ist. Für $p$ nahe 0 oder 1 steht das Ergebnis fast fest, dann ist $\sigma$ klein.

**Größen aus $\mu$ bestimmen.** Die beiden Formeln verknüpfen die vier Größen $n$, $p$, $\mu$ und $\sigma$. Sind zwei von ihnen bekannt, lassen sich meist die anderen beiden berechnen. Am einfachsten ist es, wenn neben $n$ oder $p$ der Erwartungswert gegeben ist. Dann wird zuerst $\mu=n\cdot p$ nach der fehlenden Größe umgestellt:

$$
p=\frac{\mu}{n} \qquad\text{oder}\qquad n=\frac{\mu}{p}
$$

Anschließend wird $\sigma$ mit der Formel berechnet. Im Sachzusammenhang ist $\mu$ oft an Wörtern wie „im Mittel“, „durchschnittlich“ oder „zu erwarten“ zu erkennen.

**Typische Fehler.** „Der Erwartungswert muss eine ganze Zahl sein.“ Stimmt das? Nein. Bei 25 Freiwürfen ist $\mu=17{,}5$. So oft kann Mira in keiner Serie treffen, es ist der Mittelwert über viele Serien. Ein zweiter Fehler ist, bei $\sigma$ die Wurzel oder den Faktor $1-p$ zu vergessen.

{% include check-anker.html nummer="7" %}

### Kenngrößen aus der Standardabweichung berechnen

Von einer anderen Spielerin ist nicht die Trefferwahrscheinlichkeit bekannt, sondern nur die Auswertung vieler gleich langer Wurfserien: im Mittel $\mu$ Treffer mit der Standardabweichung $\sigma$. Lassen sich daraus $n$ und $p$ zurückgewinnen? Ja, aber dazu muss die Formel für $\sigma$ umgestellt werden. Der erste Schritt ist immer das Quadrieren, damit die Wurzel verschwindet:

$$
\sigma^2=n\cdot p\cdot (1-p)
$$

Wie es weitergeht, hängt davon ab, welche zweite Größe bekannt ist:

- **$p$ und $\sigma$ gegeben:** Nur $n$ ist unbekannt. Die Gleichung wird durch $p\cdot (1-p)$ geteilt, danach folgt $\mu=n\cdot p$.
- **$\mu$ und $\sigma$ gegeben:** Zunächst sind $n$ und $p$ unbekannt. In der Gleichung steckt aber das Produkt $n\cdot p$, und das ist $\mu$. Damit wird $\sigma^2=\mu\cdot (1-p)$, und $p$ ist die einzige Unbekannte. Danach folgt $n=\frac{\mu}{p}$.

Beim zweiten Weg liefert die Division $\frac{\sigma^2}{\mu}$ zuerst $1-p$, also die Wahrscheinlichkeit für eine Niete. Erst $p=1-\frac{\sigma^2}{\mu}$ ist die Trefferwahrscheinlichkeit.

Eine Standardabweichung ist meist gerundet angegeben. Dann kommt für $n$ keine genau ganze Zahl heraus. Weil $n$ eine Anzahl ist, wird auf die nächste ganze Zahl gerundet.

**Typische Fehler:**

- das Quadrieren vergessen und $\mu\cdot (1-p)=\sigma$ statt $\mu\cdot (1-p)=\sigma^2$ rechnen
- $1-p$ als Ergebnis für $p$ angeben

{% include check-anker.html nummer="8" %}

### Exkurs: Beweis der Formel für den Erwartungswert

Für den Erwartungswert $\mu=E(X)$ gilt:

$$
\begin{align*}
E(X) &= \sum_{i=0}^n x_i \cdot P(X = x_i) && \text{Definition des Erwartungswerts} \\
     &= \sum_{k=0}^n k \cdot P(X = k) && \text{Index umbenannt: } x_i \to k \\
     &= \sum_{k=0}^n k \cdot \binom{n}{k} \cdot p^k \cdot (1 - p)^{n - k} && \text{Wahrscheinlichkeit bei Binomialverteilung} \\
     &= \sum_{k=0}^n k \cdot \frac{n!}{k! (n - k)!} \cdot p^k \cdot (1 - p)^{n - k} && \text{Binomialkoeffizient ausgeschrieben} \\
     &= \sum_{k=1}^n \frac{n \cdot (n - 1)!}{(k - 1)! (n - k)!} \cdot p^k \cdot (1 - p)^{n - k} && k \text{ gekürzt, Summand } k=0 \text{ entfällt und } n! \text{ durch } n(n-1)! \text{ ersetzt}  \\
     &= np \cdot \sum_{k=1}^n \binom{n - 1}{k - 1} \cdot p^{k - 1} \cdot (1 - p)^{n - k} && \text{Faktoren ausgelagert, Umformung in Binomialkoeffizient} \\
     &= np \cdot \left( p+(1-p)\right)^{n - 1} && \text{Binomischer Lehrsatz mit } n-1 \text{ und } k-1 \\
     &= np && \text{da } ( p+1-p)^{n - 1} = 1
\end{align*}
$$

Der Beweis für die Standardabweichung,

$$
\sqrt{n\cdot p\cdot (1-p)}= \sqrt{\sum_{i=0}^{n} (x_i - E(X))^2\cdot P(X=x_i)},
$$

ist noch aufwendiger und wird hier übersprungen.

### Umgebungen des Erwartungswerts

Mira wirft 20 Freiwürfe mit $p=0{,}7$, im Mittel trifft sie also $\mu=14$ Mal. Heute sind es nur 11 Treffer. Ist das ungewöhnlich wenig oder noch normal? Dafür braucht man einen Bereich um den Erwartungswert, in dem die Trefferanzahl mit hoher Wahrscheinlichkeit liegt. Solche Bereiche werden auch bei Laborwerten, in der Qualitätskontrolle oder bei Wahlumfragen benutzt.

{% include histogramm-binomial-einzel.html n="20" p="0.7" a="12" b="16" %}

Die größten Wahrscheinlichkeiten liegen in der Nähe von $\mu$. Wie weit der Bereich reichen soll, ist nicht allgemein festgelegt. Es gibt drei übliche Möglichkeiten, die Abweichung vom Erwartungswert anzugeben:

| Umgebung | Abweichung | bei Mira, $\mu=14$ und $\sigma\approx 2{,}05$ |
|---|---|---|
| **absolut** | fester Wert $d$ | höchstens 2 entfernt: von 12 bis 16 |
| **relativ** | Anteil $r\cdot\mu$ | höchstens 10 % entfernt, das sind $1{,}4$: von $12{,}6$ bis $15{,}4$ |
| **Sigma-Umgebung** | Vielfaches $c\cdot\sigma$ | höchstens $2\sigma\approx 4{,}10$ entfernt: von $9{,}90$ bis $18{,}10$ |

Die absolute Abweichung ist am einfachsten, berücksichtigt aber nicht, wie groß $\mu$ ist. Die relative Abweichung wächst mit $\mu$. Die Sigma-Umgebung richtet sich nach der Schwankung: Schwanken die Werte stark, wird auch der Bereich breit. In Miras $2\sigma$-Umgebung liegen 10 bis 18 Treffer, und das mit einer Wahrscheinlichkeit von etwa 98 %. Die 11 Treffer von heute sind also nicht ungewöhnlich.

**Vorgehen.** Alle drei Varianten folgen demselben Ablauf. Zuerst wird die Abweichung vom Erwartungswert bestimmt, dann werden die Grenzen $\mu$ minus und plus Abweichung berechnet und auf ganze Anzahlen gerundet:

- **höchstens** so weit entfernt: $X$ liegt innerhalb der Grenzen, es wird nach innen gerundet,
- **mindestens** so weit entfernt: $X$ liegt außerhalb, die Grenzen gehören dazu. Links wird abgerundet, rechts aufgerundet, und die Wahrscheinlichkeiten beider Seiten werden addiert.

**Typischer Fehler.** „Mindestens 2 vom Erwartungswert entfernt“ ist das Gegenereignis zu „höchstens 2 entfernt“. Stimmt das? Nicht immer: Liegen die Grenzen auf ganzen Zahlen, gehören sie zu beiden Ereignissen. Das Gegenereignis zu „höchstens 2 entfernt“ ist „mehr als 2 entfernt“.

{% include check-anker.html nummer="9" %}

### Exkurs: Bedeutung der Standardabweichung

Zur Festlegung von Normbereichen eignen sich Sigma-Umgebungen besser als absolute oder relative Umgebungen.

Um dies zu veranschaulichen, betrachten wir die Umgebungswahrscheinlichkeiten

1. in Abhängigkeit von $n$ bei festem $p$,
2. in Abhängigkeit von $p$ bei festem $n$.

<div class="diagramm-row">
  <img src="wkt-n.png" class="diagramm">
  <img src="wkt-p.png" class="diagramm">
</div>

Man erkennt, dass die Umgebungswahrscheinlichkeiten bei absoluten und relativen Umgebungen stark von $n$ und $p$ abhängen. Im Gegensatz dazu bleiben die Wahrscheinlichkeiten bei Sigma-Umgebungen vergleichsweise konstant.

In diesem Zusammenhang gelten die sogenannten **Sigma-Regeln**: Die Wahrscheinlichkeiten für die Sigma-Umgebungen konvergieren für $n\to\infty$ gegen folgende Werte:

- $P(\mu-\sigma\leq X\leq\mu+\sigma)\approx 0{,}683$
- $P(\mu-2\sigma\leq X\leq\mu+2\sigma)\approx 0{,}954$
- $P(\mu-3\sigma\leq X\leq\mu+3\sigma)\approx 0{,}997$

Als Faustregel hat sich die sogenannte Laplace-Bedingung etabliert. Sie besagt, dass für $\sigma>3$ die Sigma-Regeln angewendet werden können.

Eine weitere tiefe theoretische Begründung für die Bedeutung der Standardabweichung: Die Binomialverteilung konvergiert für $n\to\infty$ gegen die Normalverteilung (die sogenannte 'Glockenkurve'). Die Normalverteilung hat ihr Maximum beim Erwartungswert $\mu$ und ihre Wendestellen gerade bei $\mu-\sigma$ und $\mu+\sigma$.
