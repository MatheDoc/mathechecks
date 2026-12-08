---
layout: module
title: "Bedingte Wahrscheinlichkeiten erklärt – Baumdiagramme und Vier-Felder-Tafeln"
description: "Bedingte Wahrscheinlichkeiten erklärt: Berechnung mit Baumdiagrammen und Vier-Felder-Tafeln, und stochastische Unabhängigkeit."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: bedingte-wahrscheinlichkeiten
gebiet: stochastik
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/skript.html
---

# Bedingte Wahrscheinlichkeiten: Baumdiagramme, Vier-Felder-Tafeln und Unabhängigkeit

## Einführung

Ein Hersteller von Fahrradrahmen prüft jeden Rahmen mit einem Ultraschallgerät auf Haarrisse. Aus Erfahrung weiß er: 4&nbsp;% der Rahmen haben einen Haarriss. Bei einem Rahmen mit Haarriss schlägt das Gerät mit einer Wahrscheinlichkeit von 95&nbsp;% Alarm, bei einem intakten Rahmen mit 5&nbsp;% (Fehlalarm).

Das Gerät schlägt bei einem Rahmen Alarm. Wie wahrscheinlich ist es, dass dieser Rahmen wirklich einen Haarriss hat? Naheliegend ist die Antwort „95&nbsp;%“. Sie ist falsch, und der Grund dafür ist der Kern dieses Lernbereichs.

Wir stellen uns 1000 geprüfte Rahmen vor:

- 40 Rahmen haben einen Haarriss. Bei 95&nbsp;% davon, also bei 38 Rahmen, schlägt das Gerät Alarm.
- 960 Rahmen sind intakt. Bei 5&nbsp;% davon, also bei 48 Rahmen, schlägt das Gerät trotzdem Alarm.

Insgesamt gibt es $38+48=86$ Alarme, und nur 38 davon sind berechtigt. Bei einem Alarm hat der Rahmen also nur mit einer Wahrscheinlichkeit von $\frac{38}{86}\approx 44\,\%$ einen Haarriss.

Die 95&nbsp;% und die 44&nbsp;% beschreiben verschiedene Anteile: Die 95&nbsp;% beziehen sich auf die Rahmen **mit Haarriss**, die 44&nbsp;% auf die Rahmen **mit Alarm**. Beide Male fragen wir nach einer Wahrscheinlichkeit unter einer Bedingung. Solche Wahrscheinlichkeiten heißen **bedingte Wahrscheinlichkeiten**. Weil es viel mehr intakte als defekte Rahmen gibt, fallen die wenigen Fehlalarme bei den vielen intakten Rahmen stark ins Gewicht.

## Bedingte Wahrscheinlichkeiten

Zuerst legen wir Bezeichnungen fest und klären, was bedingte Wahrscheinlichkeiten im Sachzusammenhang bedeuten.

### Bedingte Wahrscheinlichkeiten beschreiben

Wir beschreiben die Prüfung als zweistufiges Zufallsexperiment mit den Ereignissen

- $D$: Ein Rahmen hat einen Haarriss (ist defekt).
- $A$: Das Gerät schlägt Alarm.

Das Baumdiagramm der Prüfung hat die Gestalt

{% include baumdiagramm.html
    pa="0.04"
    pba="0.95"
    pbna="0.05"
    titel="Haarriss (D) und Alarm (A)"
    label_a="D"
    label_abar="D̅"
    label_b="A"
    label_bbar="A̅"
%}

Ob das Gerät Alarm schlägt, hängt davon ab, ob der Rahmen einen Haarriss hat: Mit Haarriss sind es 95&nbsp;%, ohne Haarriss nur 5&nbsp;%. Mit anderen Worten: Die Wahrscheinlichkeit für $A$ (und auch für $\overline{A}$) hängt davon ab, ob $D$ eingetreten ist (oder nicht). Diese Wahrscheinlichkeiten der zweiten Stufe des Baumdiagramms heißen **bedingte Wahrscheinlichkeiten**, da für sie eine Bedingung $-$ hier $D$ oder $\overline{D}$ $-$ vorliegt.

Allgemein verwenden wir für zwei Ereignisse $A$ und $B$ die folgenden Bezeichnungen:

{% include baumdiagramm.html
    pa="0.7"
    pba="0.9"
    pbna="0.2"
    titel="Bezeichnungen"
    mode="symbol"
%}

Für $P_A(B)$ ist auch die Bezeichnung $P(B\|A)$ üblich. Wir nennen $P_A(B)$ die **Wahrscheinlichkeit von $B$ unter der Bedingung $A$**. Im Index steht immer die Bedingung, in der Klammer das Ereignis, nach dessen Wahrscheinlichkeit gefragt ist.

Bei der Prüfung der Rahmen ergeben sich die folgenden Interpretationen:

- $P_D(A)=0{,}95$ ist die Wahrscheinlichkeit, dass das Gerät bei einem Rahmen mit Haarriss Alarm schlägt.
- $P_D(\overline{A})=0{,}05$ ist die Wahrscheinlichkeit, dass das Gerät bei einem Rahmen mit Haarriss keinen Alarm schlägt.
- $P_{\overline{D}}(A)=0{,}05$ ist die Wahrscheinlichkeit, dass das Gerät bei einem intakten Rahmen Alarm schlägt.
- $P_{\overline{D}}(\overline{A})=0{,}95$ ist die Wahrscheinlichkeit, dass das Gerät bei einem intakten Rahmen keinen Alarm schlägt.

Ähnliches gilt für die Wahrscheinlichkeiten $P_A(D)$, $P_A(\overline{D})$, $P_{\overline{A}}(D)$ und $P_{\overline{A}}(\overline{D})$. Die Frage aus der Einführung fragt nach $P_A(D)$, der Wahrscheinlichkeit, dass ein Rahmen, bei dem das Gerät Alarm schlägt, einen Haarriss hat.

Wichtig ist die Unterscheidung zwischen $P(D\cap A)$, $P_D(A)$ und $P_A(D)$:

- $P(D\cap A)$ bezeichnet die Wahrscheinlichkeit, dass ein Rahmen einen Haarriss hat **und** das Gerät Alarm schlägt.
- $P_D(A)$ bezeichnet die Wahrscheinlichkeit, dass das Gerät Alarm schlägt, **wenn** der Rahmen einen Haarriss hat.
- $P_A(D)$ bezeichnet die Wahrscheinlichkeit, dass der Rahmen einen Haarriss hat, **wenn** das Gerät Alarm schlägt.

„Die Wahrscheinlichkeit, dass ein Rahmen mit Alarm einen Haarriss hat, beträgt 95&nbsp;%.“ Stimmt das? Nein. Die 95&nbsp;% sind $P_D(A)$, gefragt ist aber $P_A(D)$. Wer Bedingung und Ereignis vertauscht, macht den häufigsten Fehler bei bedingten Wahrscheinlichkeiten. Bei Texten hilft die Frage: Auf welche Gruppe bezieht sich der Anteil? „Von den Rahmen mit Haarriss …“ und „bei einem Rahmen mit Haarriss …“ legen die Bedingung $D$ fest.

{% include check-anker.html nummer=1 %}

## Baumdiagramme

Im Baumdiagramm stehen bedingte Wahrscheinlichkeiten auf der zweiten Stufe. Daraus ergeben sich der Begriff der stochastischen Unabhängigkeit und eine Formel für bedingte Wahrscheinlichkeiten.

### Stochastische Unabhängigkeit im Baumdiagramm

Bei der Prüfung der Rahmen ($D$: Haarriss, $A$: Alarm) hängt die Wahrscheinlichkeit von $A$ davon ab, ob $D$ eingetreten ist: $P_D(A)=0{,}95$, aber $P_{\overline{D}}(A)=0{,}05$. Wir sagen dazu auch, dass $D$ und $A$ **stochastisch abhängig** sind. Das ist bei einem Prüfgerät erwünscht, denn der Alarm soll etwas über den Rahmen aussagen.

Der Hersteller betrachtet noch zwei andere Fehler. Ein Rahmen wird zuerst geschweißt und danach in einer anderen Halle lackiert. Wir betrachten die Ereignisse

- $S$: Die Schweißnaht eines Rahmens ist fehlerhaft.
- $L$: Die Lackierung eines Rahmens ist fehlerhaft.

5&nbsp;% der Schweißnähte sind fehlerhaft. Die Lackierung gelingt unabhängig von der Schweißnaht, bei 8&nbsp;% der Rahmen ist sie fehlerhaft. Das Baumdiagramm hat dann die Gestalt

{% include baumdiagramm.html
    pa="0.05"
    pba="0.08"
    pbna="0.08"
    titel="Schweißnaht (S) und Lackierung (L)"
    label_a="S"
    label_abar="S̅"
    label_b="L"
    label_bbar="L̅"
%}

Die Wahrscheinlichkeit von $L$ hängt nicht davon ab, ob $S$ eingetreten ist. Wir sagen dann, dass $S$ und $L$ **stochastisch unabhängig** sind. Allgemein: Zwei Ereignisse $A$ und $B$ sind stochastisch unabhängig, falls $P_A(B)=P_{\overline{A}}(B)$. Im Baumdiagramm sind dann die beiden Wahrscheinlichkeitspaare auf der zweiten Stufe gleich.

Sind zwei Ereignisse stochastisch unabhängig, so können wir diese Information beim Vervollständigen von Baumdiagrammen gezielt nutzen: Kennen wir die Äste nach $A$, so kennen wir auch die Äste nach $\overline{A}$. Oft reichen deshalb weniger Angaben als sonst.

„Stochastisch unabhängig heißt, dass $S$ und $L$ nicht zusammen auftreten können.“ Stimmt das? Nein. Ein Rahmen kann beide Fehler haben, mit der Wahrscheinlichkeit $P(S\cap L)=0{,}05\cdot 0{,}08=0{,}004$. Unabhängig heißt nur, dass das eine Ereignis die Wahrscheinlichkeit des anderen nicht verändert.

{% include check-anker.html nummer=2 %}

### Baumdiagramme interpretieren

**Ablesen.** Aus dem Baumdiagramm der Prüfung ($D$: Haarriss, $A$: Alarm, $P(D)=0{,}04$, $P_D(A)=0{,}95$, $P_{\overline{D}}(A)=0{,}05$) lesen wir wie gewohnt ab: $P(D)=0{,}04$ steht auf der ersten Stufe, $P(D\cap A)=0{,}04\cdot 0{,}95=0{,}038$ am Pfadende und $P(A)=0{,}038+0{,}048=0{,}086$ als Summe zweier Pfadenden. Die bedingten Wahrscheinlichkeiten mit Bedingung $D$ oder $\overline{D}$ stehen auf der zweiten Stufe.

**Die Formel für die bedingte Wahrscheinlichkeit.** Die Pfadmultiplikationsregel besagt, dass $P(A)\cdot P_A(B) = P(A\cap B)$. Damit folgt unmittelbar

$$
P_A(B)=\frac{P(A\cap B)}{P(A)}.
$$

Entsprechend gilt die Formel für andere Konstellationen, z. B. $P_B(A)=\frac{P(A\cap B)}{P(B)}$ oder $P_{\overline{A}}(B)=\frac{P(\overline{A}\cap B)}{P(\overline{A})}$.

Die Formel lässt sich auch mit Anteilen lesen:

$$
\text{Wahrscheinlichkeit} = \text{Anteil} =\frac{\text{Teil}}{\text{Ganzes}}.
$$

Bei $P(D\cap A)$ ist das Ganze die Menge **aller Rahmen**, bei $P_A(D)$ nur die Menge **der Rahmen mit Alarm**. In der Einführung waren das 38 von 1000 bzw. 38 von 86 Rahmen.

**Das inverse Baumdiagramm.** Die Wahrscheinlichkeiten $P_A(D)$, $P_A(\overline{D})$, $P_{\overline{A}}(D)$ und $P_{\overline{A}}(\overline{D})$ können wir im Baumdiagramm der Prüfung **nicht** ablesen. Um diese bedingten Wahrscheinlichkeiten ablesen zu können, benötigen wir $A$ und $\overline{A}$ auf der ersten und $D$ und $\overline{D}$ auf der zweiten Stufe. Mit anderen Worten: Wir müssen ein neues Baumdiagramm aufstellen, das sogenannte **inverse Baumdiagramm**, in dem die Stufen vertauscht sind.

Die Pfadenden bleiben dabei dieselben, denn $P(A\cap D)=P(D\cap A)=0{,}038$. Mit der Formel erhalten wir $P_A(D)=\frac{0{,}038}{0{,}086}\approx 0{,}4419$, analog die übrigen Äste. Das inverse Baumdiagramm lautet (gerundet)

{% include baumdiagramm.html
    pa="0.086"
    pba="0.4419"
    pbna="0.0022"
    titel="1. Stufe A, 2. Stufe D"
    label_a="A"
    label_abar="A̅"
    label_b="D"
    label_bbar="D̅"
%}

Hier lesen wir die Antwort auf die Frage aus der Einführung ab: Bei einem Alarm hat der Rahmen mit einer Wahrscheinlichkeit von etwa 44,19&nbsp;% einen Haarriss. Umgekehrt ist ein Rahmen ohne Alarm nur mit etwa 0,22&nbsp;% defekt. Ohne Alarm kann sich der Hersteller also ziemlich sicher sein.

**Der Satz von Bayes.** Setzen wir in die Formel für $P_A(D)$ den Zähler $P(D\cap A)=P(D)\cdot P_D(A)$ ein, erhalten wir

$$
P_A(D)=\frac{P(D)\cdot P_D(A)}{P(A)}=\frac{0{,}04\cdot 0{,}95}{0{,}086}\approx 0{,}4419.
$$

Mit dieser Formel lassen sich bedingte Wahrscheinlichkeiten direkt umrechnen, ohne das inverse Baumdiagramm zu zeichnen. Allgemein lautet der **Satz von Bayes**

$$
P_B(A)=\frac{P(A)\cdot P_A(B)}{P(B)}.
$$

Im Zähler steht ein Pfadende des Baumdiagramms, im Nenner $P(B)$, die Summe zweier Pfadenden.

**Unabhängigkeit prüfen.** Es gibt mehrere ähnliche Aussagen, die alle die stochastische Unabhängigkeit beschreiben. Die folgenden Aussagen sind äquivalent:

1. $P_A(B)=P_{\overline{A}}(B)$
2. $P(B)=P_A(B)$
3. $P(A\cap B)=P(A)\cdot P(B)$

Außerdem können hier beliebig $A$ durch $\overline{A}$ und $B$ durch $\overline{B}$ ersetzt werden. Das heißt: $A$ und $B$ sind genau dann stochastisch unabhängig, falls $A$ und $\overline{B}$ (oder $\overline{A}$ und $B$ oder $\overline{A}$ und $\overline{B}$) stochastisch unabhängig sind.

Um festzustellen, ob zwei Ereignisse stochastisch abhängig oder unabhängig sind, genügt es, eine der drei Formulierungen zu prüfen. Liegt das Baumdiagramm vor, vergleichen wir die Äste der zweiten Stufe (1. Formulierung). Bei der Prüfung der Rahmen ist $P_D(A)=0{,}95\neq 0{,}05=P_{\overline{D}}(A)$, also sind $D$ und $A$ stochastisch abhängig. Sind keine bedingten Wahrscheinlichkeiten bekannt, verwenden wir häufig die 3. Formulierung.

{% include check-anker.html nummer=3 %}

### Exkurs: Beweise

- 1 ist äquivalent zu 2:

  Die Pfadadditionsregel besagt, dass

  $$
  P(B)=P(A\cap B)+P(\overline{A}\cap B).
  $$

  Die Pfadmultiplikationsregel besagt, dass

  $$
  P(A\cap B)=P(A)\cdot P_A(B)
  $$

  und

  $$
  P(\overline{A}\cap B)=P(\overline{A})\cdot P_{\overline{A}}(B).
  $$

  Damit folgt

  $$
  P(B) = P(A)\cdot P_A(B) + P(\overline{A})\cdot P_{\overline{A}}(B).
  $$

  Es gilt $P_A(B)=P_{\overline{A}}(B)$ genau dann, wenn

  $$
  P(B) = P(A)\cdot P_A(B) + P(\overline{A})\cdot P_A(B).
  $$

  Es folgt

  $$
  P(B)=(P(A)+P(\overline{A}))\cdot P_A(B).
  $$

  Da $P(A)+P(\overline{A})=1$ ist nun $P(B)=P_A(B)$.

- 2 ist äquivalent zu 3:
  Die Pfadmultiplikationsregel besagt, dass $P(A\cap B)=P(A)\cdot P_A(B)$.
  Nun gilt $P(B)=P_A(B)$ genau dann, wenn $P(A\cap B)=P(A)\cdot P(B)$.

## Vier-Felder-Tafeln

Neben Baumdiagrammen können Zufallsexperimente mit zwei Ereignissen auch durch Vier-Felder-Tafeln dargestellt werden. Sie enthalten dieselben Wahrscheinlichkeiten, aber in anderer Anordnung.

### Vier-Felder-Tafeln vervollständigen

Die allgemeine Form einer Vier-Felder-Tafel lautet

|                | $A$                      | $\overline{A}$                      | $\Sigma$          |
| -------------- | ------------------------ | ----------------------------------- | ----------------- |
| $B$            | $P(A \cap B)$            | $P(\overline{A} \cap B)$            | $P(B)$            |
| $\overline{B}$ | $P(A \cap \overline{B})$ | $P(\overline{A} \cap \overline{B})$ | $P(\overline{B})$ |
| $\Sigma$       | $P(A)$                   | $P(\overline{A})$                   | $1$               |

Das Summenzeichen $\Sigma$ beschreibt, dass die äußeren Wahrscheinlichkeiten gleich der Summe der zugehörigen inneren Wahrscheinlichkeiten sind:

- $P(A) = P(A \cap B) + P(A \cap \overline{B})$
- $P(\overline{A}) = P(\overline{A} \cap B) + P(\overline{A} \cap \overline{B})$
- $P(B) = P(A \cap B) + P(\overline{A} \cap B)$
- $P(\overline{B}) = P(A \cap \overline{B}) + P(\overline{A} \cap \overline{B})$

Außerdem ergänzen sich $P(A)$ und $P(\overline{A})$ sowie $P(B)$ und $P(\overline{B})$ jeweils zu 1. Mit diesen Regeln lässt sich eine Tafel vervollständigen, sobald in jeder Zeile und Spalte genug Werte bekannt sind.

Für die Prüfung der Rahmen ($D$: Haarriss, $A$: Alarm) übernehmen wir die Pfadenden des Baumdiagramms ins Innere der Tafel:

|                | $D$       | $\overline{D}$ | $\Sigma$  |
| -------------- | --------- | -------------- | --------- |
| $A$            | $0{,}038$ | $0{,}048$      | $0{,}086$ |
| $\overline{A}$ | $0{,}002$ | $0{,}912$      | $0{,}914$ |
| $\Sigma$       | $0{,}04$  | $0{,}96$       | $1$       |

Baumdiagramme und Vier-Felder-Tafeln stellen also dieselben Wahrscheinlichkeiten auf unterschiedliche Weise dar. In Baumdiagrammen lassen sich die einzelnen Stufen eines Zufallsexperiments gut nachvollziehen, und die bedingten Wahrscheinlichkeiten der zweiten Stufe können direkt abgelesen werden. Vier-Felder-Tafeln behandeln die Ereignisse symmetrisch: Sowohl $P(D)$ als auch $P(A)$ stehen direkt am Rand, bedingte Wahrscheinlichkeiten dagegen gar nicht.

{% include widgets/widget-baumdiagramme-vierfeldertafel.html %}

Verändere $P(A)$, $P_A(B)$ und $P_{\overline{A}}(B)$ mit den Schiebereglern. Welche Werte des Baumdiagramms tauchen in der Vier-Felder-Tafel wieder auf? Stelle dann $P_A(B)$ und $P_{\overline{A}}(B)$ gleich ein. Was fällt am inversen Baumdiagramm auf, und wie hängen die inneren Werte der Tafel jetzt mit den Rändern zusammen?

Die Pfadenden des Baumdiagramms sind genau die inneren Felder der Tafel. Bei gleichen Ästen auf der zweiten Stufe sind auch die Äste des inversen Baumdiagramms gleich, und jedes innere Feld ist das Produkt der beiden zugehörigen Randwerte.

**Unabhängigkeit nutzen.** Eine Formulierung der stochastischen Unabhängigkeit ist $P(A\cap B)=P(A)\cdot P(B)$. Diese Bedingung kann leicht anhand einer Vier-Felder-Tafel geprüft werden: Der innere Wert $P(A\cap B)$ ist das Produkt der entsprechenden äußeren Wahrscheinlichkeiten $P(A)$ und $P(B)$. Ist dies der Fall, so sagen wir, dass die Vier-Felder-Tafel **multiplikativ** ist. Sind zwei Ereignisse stochastisch unabhängig, so können wir diese Information beim Erstellen von Vier-Felder-Tafeln gezielt nutzen: Wir können „von außen nach innen multiplizieren“. Für die unabhängigen Fehler $S$ und $L$ genügen deshalb die beiden Randwerte $P(S)=0{,}05$ und $P(L)=0{,}08$:

|                | $S$       | $\overline{S}$ | $\Sigma$ |
| -------------- | --------- | -------------- | -------- |
| $L$            | $0{,}004$ | $0{,}076$      | $0{,}08$ |
| $\overline{L}$ | $0{,}046$ | $0{,}874$      | $0{,}92$ |
| $\Sigma$       | $0{,}05$  | $0{,}95$       | $1$      |

„Man kann die inneren Felder immer aus den Rändern multiplizieren.“ Stimmt das? Nein, nur bei stochastisch unabhängigen Ereignissen. In der Tafel der Prüfung ist $P(D)\cdot P(A)=0{,}04\cdot 0{,}086=0{,}00344$, das innere Feld $P(D\cap A)$ ist aber $0{,}038$.

{% include check-anker.html nummer=4 %}

### Vier-Felder-Tafeln interpretieren

Haben wir eine vollständig ausgefüllte Vier-Felder-Tafel vorliegen, so können wir wie gewohnt verschiedene Wahrscheinlichkeiten bestimmen. Wir nutzen die Tafel der Prüfung der Rahmen ($D$: Haarriss, $A$: Alarm):

|                | $D$       | $\overline{D}$ | $\Sigma$  |
| -------------- | --------- | -------------- | --------- |
| $A$            | $0{,}038$ | $0{,}048$      | $0{,}086$ |
| $\overline{A}$ | $0{,}002$ | $0{,}912$      | $0{,}914$ |
| $\Sigma$       | $0{,}04$  | $0{,}96$       | $1$       |

- **Einzelne Ereignisse** stehen am Rand: Das Gerät schlägt bei $P(A)=8{,}6\,\%$ der Rahmen Alarm.
- **„und“-Ereignisse** stehen innen: Ein Rahmen ist mit $P(\overline{D}\cap A)=4{,}8\,\%$ intakt und löst trotzdem Alarm aus.
- **„oder“-Ereignisse** umfassen drei innere Felder: $P(D\cup A)=0{,}038+0{,}002+0{,}048=0{,}088$.
- **Ereignisse aus zwei inneren Feldern**: Das Gerät irrt sich, wenn ein defekter Rahmen keinen Alarm auslöst oder ein intakter Rahmen Alarm auslöst. Das sind die Felder $D\cap\overline{A}$ und $\overline{D}\cap A$ mit zusammen $0{,}05$.

**Bedingte Wahrscheinlichkeiten** stehen nicht in der Tafel. Wir bestimmen sie mit der Formel $P_A(D)=\frac{P(D\cap A)}{P(A)}$: Der Teil steht innen, das Ganze am Rand der Bedingung. Für $P_A(D)$ teilen wir also ein inneres Feld durch den Rand seiner Zeile $A$, für $P_D(A)$ durch den Rand seiner Spalte $D$. Die Tafel zeigt damit direkt, warum $P_D(A)=\frac{0{,}038}{0{,}04}=0{,}95$ und $P_A(D)=\frac{0{,}038}{0{,}086}\approx 0{,}4419$ so verschieden sind: Der Teil ist derselbe, das Ganze nicht.

**Unabhängigkeit prüfen.** Um festzustellen, ob $A$ und $B$ stochastisch unabhängig sind, prüfen wir, ob die Vier-Felder-Tafel multiplikativ ist. Es genügt, ein inneres Feld mit dem Produkt seiner Randwerte zu vergleichen, denn mit einem Feld sind auch die anderen multiplikativ. In der Tafel der Prüfung ist $0{,}04\cdot 0{,}086\neq 0{,}038$, also sind $D$ und $A$ abhängig.

{% include check-anker.html nummer=5 %}

## Sachaufgaben

Bisher waren Baumdiagramm oder Vier-Felder-Tafel vorgegeben. Meist beschreibt aber ein Text den Sachverhalt, und wir müssen die Struktur selbst aufstellen.

### Bedingte Wahrscheinlichkeiten aus Sachtexten

Der Qualitätsbericht des Rahmenherstellers ($D$: Haarriss, $A$: Alarm des Prüfgeräts) enthält unter anderem die folgenden Sätze:

1. 4&nbsp;% aller Rahmen haben einen Haarriss.
2. Von den Rahmen mit Haarriss erkennt das Gerät 95&nbsp;%.
3. 4,8&nbsp;% aller Rahmen sind intakt und lösen trotzdem Alarm aus.
4. Von allen Alarmen sind etwa 44&nbsp;% berechtigt.

**Angaben zuordnen.** Entscheidend ist, auf welche Gruppe sich ein Anteil bezieht:

- **Anteil aller** mit einem Merkmal: Satz 1 ist $P(D)=0{,}04$, ein Rand der Tafel oder die erste Stufe des Baums.
- **Anteil einer Gruppe**: Satz 2 bezieht sich nur auf die Rahmen mit Haarriss. Er ist die bedingte Wahrscheinlichkeit $P_D(A)=0{,}95$, ein Ast der zweiten Stufe.
- **Anteil aller** mit zwei Merkmalen: Satz 3 ist $P(\overline{D}\cap A)=0{,}048$, ein Pfadende bzw. ein inneres Feld.
- **Bedingung gegen die Baumrichtung**: Satz 4 bezieht sich auf die Rahmen mit Alarm. Er ist $P_A(D)\approx 0{,}44$ und steht im Baumdiagramm mit $D$ auf der ersten Stufe an keiner Stelle.

Signalwörter wie „von den …“, „bei den …“ oder „unter den …“ zeigen eine Bedingung an, „aller“ oder „insgesamt“ das Ganze.

**Baum oder Tafel?** Beide Darstellungen führen zum Ziel. Ein Baumdiagramm liegt nahe, wenn der Text Anteile einer Gruppe in Baumrichtung nennt wie in Satz 2. Eine Vier-Felder-Tafel ist bequem, wenn vor allem Anteile aller gegeben sind wie in Satz 1 und 3, oder wenn Bedingungen in beiden Richtungen vorkommen. Eine bedingte Angabe tragen wir in die Tafel nicht direkt ein, sondern rechnen sie mit der Pfadmultiplikationsregel in ein inneres Feld um. Bei absoluten Häufigkeiten wie „48 von 1000 Rahmen“ können wir auch eine Tafel mit Anzahlen aufstellen und die Anteile am Ende durch Division bestimmen.

**Behauptungen beurteilen.** Viele Aufgaben formulieren eine Behauptung, etwa „Wenn das Gerät Alarm schlägt, ist der Rahmen mit 95&nbsp;% Wahrscheinlichkeit defekt“. Wir übersetzen sie zuerst in Symbole, hier $P_A(D)=0{,}95$, und bestimmen dann den tatsächlichen Wert. Mit $P_A(D)\approx 0{,}4419$ ist die Behauptung falsch, sie verwechselt $P_A(D)$ mit $P_D(A)$.

{% include check-anker.html nummer=6 %}

### Komplexe Sachverhalte

Manche Sachverhalte passen nicht in das Schema mit zwei Ereignissen und ihren Gegenereignissen. Die Formel $\frac{\text{Teil}}{\text{Ganzes}}$ gilt aber auch dort.

Wir bleiben bei der Prüfung der Rahmen ($D$: Haarriss, $A$: Alarm, $P(D)=0{,}04$, $P_D(A)=0{,}95$, $P_{\overline{D}}(A)=0{,}05$).

**Mehr als zwei Gruppen.** Bezieht der Hersteller seine Rahmen aus drei Werken, hat das Baumdiagramm auf der ersten Stufe drei Äste, und $P(D)$ ist die Summe von drei Pfadenden. Die Wahrscheinlichkeit, dass ein defekter Rahmen aus einem bestimmten Werk stammt, ist dann das Pfadende dieses Werks geteilt durch die Summe aller Pfadenden mit Haarriss. Der Teil ist ein Pfad, das Ganze die Summe aller Pfade, die zur Bedingung passen.

**Unabhängigkeit im Sachkontext.** Eine Aussage wie „Ob ein Rahmen einen Haarriss hat, ist stochastisch unabhängig davon, ob er aus Werk 1 stammt“ prüfst du wie bei zwei Ereignissen: Du vergleichst den Anteil der Rahmen mit Haarriss in Werk 1, also $P_{W_1}(D)$, mit dem Gesamtanteil $P(D)=0{,}04$. Sind beide gleich, stimmt die Aussage. Liegt die Quote in Werk 1 dagegen bei 6&nbsp;%, hängt ein Haarriss vom Werk ab. Vorsicht bei mehr als zwei Ausgängen: Kann ein Flug pünktlich, verspätet oder ausgefallen sein, ist „nicht pünktlich“ nicht dasselbe wie „verspätet“. Das Ereignis setzt sich dann aus mehreren Pfaden zusammen, und aus der Unabhängigkeit des einen folgt nichts über das andere.

**Wiederholte Prüfung.** Nur 44&nbsp;% der Alarme sind berechtigt. Der Hersteller prüft deshalb jeden Rahmen mit Alarm ein zweites Mal, und zwar unabhängig von der ersten Prüfung mit denselben Wahrscheinlichkeiten. Das Baumdiagramm erhält eine dritte Stufe, aber nur auf den Pfaden mit erstem Alarm. Die Pfade ohne ersten Alarm enden nach der zweiten Stufe, denn dort wird nicht weiter geprüft.

Gesucht ist die Wahrscheinlichkeit, dass ein Rahmen mit zwei Alarmen einen Haarriss hat. Das Ganze sind die beiden Pfade mit zwei Alarmen:

$$
\frac{0{,}04\cdot 0{,}95\cdot 0{,}95}{0{,}04\cdot 0{,}95\cdot 0{,}95+0{,}96\cdot 0{,}05\cdot 0{,}05}=\frac{0{,}0361}{0{,}0385}\approx 0{,}9377.
$$

Nach zwei Alarmen ist der Rahmen also mit etwa 93,77&nbsp;% defekt. Die zweite Prüfung siebt die meisten Fehlalarme aus, weil ein intakter Rahmen nur selten zweimal hintereinander Alarm auslöst.

**Unbekannte Wahrscheinlichkeiten.** Manchmal fehlt eine Wahrscheinlichkeit, die sich nicht durch Eintragen und Rechnen an einer einzelnen Stelle bestimmen lässt. Angenommen, der Hersteller kennt nur die Zuverlässigkeit des Geräts ($P_D(A)=0{,}95$, $P_{\overline{D}}(A)=0{,}05$) und die Alarmquote $P(A)=0{,}086$. Wir tragen für den unbekannten Anteil defekter Rahmen eine Variable $x$ ein. Dann ist $1-x$ der Anteil intakter Rahmen, und die Pfadadditionsregel für $A$ liefert eine Gleichung:

$$
0{,}95x+0{,}05(1-x)=0{,}086.
$$

Ihre Lösung ist $x=0{,}04$. Ebenso führt eine Annahme der stochastischen Unabhängigkeit auf eine Gleichung: Sind zwei Fehler unabhängig und ist der Anteil fehlerfreier Rahmen vorgegeben, so gilt $P(\overline{S}\cap\overline{L})=P(\overline{S})\cdot P(\overline{L})$, und eine der beiden Wahrscheinlichkeiten lässt sich daraus bestimmen.

„Bei unbekannten Werten muss man raten und probieren.“ Stimmt das? Nein. Ein unbekannter Wert wird wie ein bekannter ins Baumdiagramm eingetragen. Eine bekannte Gesamtwahrscheinlichkeit oder eine Unabhängigkeitsannahme liefert dann die Gleichung.

{% include check-anker.html nummer=7 %}
