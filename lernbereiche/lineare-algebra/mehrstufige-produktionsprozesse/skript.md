---
layout: module
title: "Mehrstufige Produktionsprozesse erklärt – Produktionsmatrizen und Mengen"
description: "Mehrstufige Produktionsprozesse erklärt: Verflechtungsdiagramm und Produktionsmatrizen, Input- und Output-Mengen, Lagerprüfung, Kosten, Erlöse und Gewinn, Lagerräumung mit Parameter – mit Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: mehrstufige-produktionsprozesse
gebiet: lineare-algebra
permalink: /lernbereiche/lineare-algebra/mehrstufige-produktionsprozesse/skript.html
---

# Mehrstufige Produktionsprozesse: Produktionsmatrizen und Mengenberechnungen

## Einführung

Ein Hersteller baut die Smartphone-Modelle Alpha und Beta. Der Einkauf fragt: Wie viel Silizium steckt in einem Alpha? In der Stückliste von Alpha taucht Silizium gar nicht auf. Dort stehen nur Bauteile: Chips, Akkus und Displays. Erst diese Bauteile werden aus Silizium, Lithium und Glas gefertigt. Die Antwort führt also über eine Zwischenstufe.

Solche Prozesse heißen **mehrstufige Produktionsprozesse**. Bei einem zweistufigen Prozess gibt es drei Arten von Gütern:

- **Rohstoffe** R1, R2, R3: hier Silizium, Lithium und Glas,
- **Zwischenprodukte** Z1, Z2, Z3: hier Chip, Akku und Display, in der 1. Stufe aus Rohstoffen gefertigt,
- **Endprodukte** E1, E2: hier Alpha und Beta, in der 2. Stufe aus Zwischenprodukten montiert.

Mengen werden in Mengeneinheiten (ME) angegeben. Grundlage aller Rechnungen ist der Bedarf je **1 ME** eines Outputs: Wie viele ME eines Inputs braucht man für 1 ME des Outputs? Daraus ergibt sich der Bedarf für beliebige Mengen und über beide Stufen hinweg.


## Darstellung mehrstufiger Produktionsprozesse

Bevor gerechnet wird, muss der Prozess übersichtlich festgehalten werden: als Diagramm oder als Matrizen.

### Verflechtungsdiagramm und Produktionsmatrizen

Im **Verflechtungsdiagramm** (auch Gozintograph, von engl. „the part that *goes into*“) ist jedes Gut ein Knoten. Ein Pfeil zeigt immer vom Input zum Output. Die Zahl am Pfeil gibt an, wie viele ME des Inputs für 1 ME des Outputs benötigt werden. Für den Smartphone-Hersteller sieht das so aus:

<div class="verflechtungsdiagramm-auto"
  data-rohstoffe='["R1","R2","R3"]'
  data-zwischenprodukte='["Z1","Z2","Z3"]'
  data-endprodukte='["E1","E2"]'
  data-stufe1='[[0,0,"5"],[0,1,"2"],[0,2,"1"],[1,1,"4"],[2,0,"1"],[2,2,"6"]]'
  data-stufe2='[[0,0,"2"],[0,1,"3"],[1,0,"1"],[1,1,"2"],[2,0,"1"],[2,1,"2"]]'>
</div>

Der Pfeil von R2 (Lithium) nach Z2 (Akku) trägt die 4: Für einen Akku werden 4 ME Lithium benötigt.

Dieselbe Information steht kompakter in den **Produktionsmatrizen**. Für jede Stufe gibt es eine Matrix, und es gilt immer: **Zeile = Input, Spalte = Output.**

$$
RZ = \begin{pmatrix} 5 & 2 & 1 \\ 0 & 4 & 0 \\ 1 & 0 & 6 \end{pmatrix}, \qquad
ZE = \begin{pmatrix} 2 & 3 \\ 1 & 2 \\ 1 & 2 \end{pmatrix}
$$

Die **Rohstoff-Zwischenprodukt-Matrix** $RZ$ hat eine Zeile je Rohstoff und eine Spalte je Zwischenprodukt. Die **Zwischenprodukt-Endprodukt-Matrix** $ZE$ hat eine Zeile je Zwischenprodukt und eine Spalte je Endprodukt. Das Format verrät also die Anzahl der Güter: $ZE$ ist eine $3\times 2$-Matrix, weil es drei Zwischenprodukte und zwei Endprodukte gibt.

**Übertragen:** Ein Pfeil von Input $i$ zu Output $j$ mit dem Wert $v$ gehört zum Eintrag in der $i$-ten Zeile und $j$-ten Spalte der passenden Matrix. Der Pfeil von R2 nach Z2 ist also der Eintrag in Zeile 2, Spalte 2 von $RZ$. Umgekehrt wird jeder Eintrag ungleich 0 zu einem Pfeil.

Was schätzt du: Wie viel Lithium braucht ein Chip? Im Diagramm führt kein Pfeil von R2 nach Z1. **Kein Pfeil bedeutet Eintrag 0**: Für einen Chip wird kein Lithium benötigt. Umgekehrt zeichnet man für einen Eintrag 0 keinen Pfeil.

**Interpretieren:** Der Eintrag $a_{ij}$ einer Produktionsmatrix bedeutet: Für **1 ME** von Output $j$ werden $a_{ij}$ ME von Input $i$ benötigt. Ganze Zeilen und Spalten lassen sich ebenso lesen:

- Eine **Spalte** ist das „Rezept“ eines Outputs. Die 1. Spalte von $ZE$ sagt: Ein Alpha besteht aus 2 Chips, 1 Akku und 1 Display.
- Eine **Zeile** zeigt, wofür ein Input gebraucht wird. Die 3. Zeile von $RZ$ sagt: Glas steckt in Chips (1 ME) und Displays (6 ME), nicht in Akkus.

„Der Eintrag 4 in Zeile 2, Spalte 2 von $RZ$ bedeutet: Aus 1 ME Lithium entstehen 4 Akkus.“ Stimmt das? Nein. Der Eintrag ist ein Bedarf je ME des Outputs: Für **einen** Akku braucht man **4 ME** Lithium. Wer die Richtung umdreht oder Zeile und Spalte vertauscht, liest einen falschen Wert ab.

Da die Einträge benötigte Mengen sind, sind sie nie negativ.

{% include check-anker.html nummer="1" %}


## Berechnung von Produktionsmatrizen

Die Stufenmatrizen $RZ$ und $ZE$ beschreiben jeweils nur eine Stufe. Für den Einkauf zählt oft der direkte Weg von den Rohstoffen zu den Endprodukten.

### Die Bedarfsmatrix und die dritte Matrix

Zurück zur Frage aus der Einführung: Wie viel Silizium steckt in einem Alpha? Ein Alpha braucht 2 Chips, 1 Akku und 1 Display (1. Spalte von $ZE$). Ein Chip braucht 5 ME Silizium, ein Akku 2 ME, ein Display 1 ME (1. Zeile von $RZ$). Zusammen sind das

$$
5\cdot 2 + 2\cdot 1 + 1\cdot 1 = 13 \text{ ME Silizium}.
$$

Das ist genau „Zeile mal Spalte“, also ein Eintrag des Matrizenprodukts. Alle Einträge zusammen bilden die **Rohstoff-Endprodukt-Matrix** (Bedarfsmatrix):

$$
RE = RZ \cdot ZE
$$

Ein Eintrag von $RE$ gibt an, wie viele ME eines Rohstoffs insgesamt für 1 ME eines Endprodukts nötig sind, summiert über alle Zwischenprodukte. Im Verflechtungsdiagramm entspricht das allen Wegen von einem Rohstoff zu einem Endprodukt: Entlang eines Weges wird multipliziert, die Wege werden addiert.

**Reihenfolge:** „$RE = ZE \cdot RZ$ geht genauso.“ Stimmt das? Nein. Matrizenmultiplikation ist nicht vertauschbar. Die Formate helfen beim Merken: $RZ$ ($3\times 3$) mal $ZE$ ($3\times 2$) ergibt $RE$ ($3\times 2$). Die Buchstaben „schließen sich“ in der Mitte: R**Z**·**Z**E = RE.

**Die dritte Matrix bestimmen:** Kennt man $RE$ und eine der beiden Stufenmatrizen, lässt sich die fehlende Matrix aus der Gleichung $RZ \cdot ZE = RE$ bestimmen. Man multipliziert mit der Inversen der bekannten Matrix, und zwar von der Seite, auf der sie steht:

- $ZE$ gesucht: $RZ$ steht links, also von links mit $RZ^{-1}$ multiplizieren: $ZE = RZ^{-1} \cdot RE$.
- $RZ$ gesucht: $ZE$ steht rechts, also von rechts mit $ZE^{-1}$ multiplizieren: $RZ = RE \cdot ZE^{-1}$.

Ein typischer Fehler ist $ZE = RE \cdot RZ^{-1}$. Die Inverse steht dabei auf der falschen Seite, und meist passen dann schon die Formate nicht.

**Voraussetzung:** Die Inverse gibt es nur für quadratische, invertierbare Matrizen. Beim Smartphone-Hersteller ist $RZ$ quadratisch ($3\times 3$), $ZE$ dagegen nicht. Aus $RZ$ und $RE$ lässt sich $ZE$ also über die Inverse berechnen, aus $ZE$ und $RE$ die Matrix $RZ$ nicht. Die Inverse einer Produktionsmatrix darf negative Einträge haben. Sie ist selbst keine Produktionsmatrix, sondern nur ein Rechenwerkzeug.

{% include check-anker.html nummer="2" %}


## Mengenberechnungen

Mit den Produktionsmatrizen lassen sich Mengen in beide Richtungen umrechnen: vom geplanten Output zum nötigen Input und vom vorhandenen Input zum möglichen Output.

### Input, Output und Lagerbestand

Die Mengen einer Stufe werden zu Spaltenvektoren zusammengefasst: $\vec{m}$ für die Endprodukte (Produktionsvektor), $\vec{z}$ für die Zwischenprodukte und $\vec{r}$ für die Rohstoffe.

**Vom Output zum Input:** Für einen Auftrag über 100 Alpha und 200 Beta ist

$$
\vec{m} = \begin{pmatrix} 100 \\ 200 \end{pmatrix}.
$$

Den Bedarf liefert die passende Produktionsmatrix, links vor dem Outputvektor:

- Rohstoffe für Endprodukte: $\vec{r} = RE \cdot \vec{m}$
- Zwischenprodukte für Endprodukte: $\vec{z} = ZE \cdot \vec{m}$
- Rohstoffe für Zwischenprodukte: $\vec{r} = RZ \cdot \vec{z}$

Jede Zeile der Rechnung ist ein Rezept mal die Stückzahl. Beim Lithium etwa: 4 ME je Alpha und 8 ME je Beta.

**Vom Input zum Output:** Liegen Rohstoffe im Lager, die vollständig verbraucht werden sollen, ist der Input gegeben und der Output gesucht. Die Gleichung bleibt dieselbe, zum Beispiel $RZ \cdot \vec{z} = \vec{r}$. Jetzt muss sie nach dem Outputvektor aufgelöst werden. Ist die Matrix quadratisch und invertierbar, gilt $\vec{z} = RZ^{-1} \cdot \vec{r}$, ebenso $\vec{m} = ZE^{-1}\cdot\vec{z}$ oder $\vec{m} = RE^{-1}\cdot\vec{r}$.

„Vom Input zum Output multipliziert man einfach mit der Produktionsmatrix.“ Stimmt das? Nein. Die Matrix rechnet immer Output in Input um. Für die Gegenrichtung braucht man die Inverse bzw. ein Gleichungssystem. Kommt dabei eine negative Menge heraus, kann das Lager nicht vollständig geräumt werden. Hat das Gleichungssystem unendlich viele Lösungen, gibt es mehrere Produktionsprogramme, die das Lager räumen (Lagerräumung bei mehrdeutiger Lösung).

**Reicht das Lager?** Für einen Auftrag berechnet man zuerst den Bedarf und vergleicht ihn **komponentenweise** mit dem Lagerbestand: Lagerbestand minus Bedarf. Eine negative Komponente ist eine Fehlmenge und muss nachbestellt werden. Positive Komponenten bleiben als Rest im Lager. Die Summen zu vergleichen reicht nicht: Fehlt Lithium, hilft auch viel Glas nicht.

**Produktion im Verhältnis:** Oft ist nur das Verhältnis der Endprodukte vorgegeben, zum Beispiel Alpha zu Beta wie $1:2$. Dann setzt man

$$
\vec{m} = \begin{pmatrix} x \\ 2x \end{pmatrix}
$$

an. Gesucht ist nur noch die Zahl $x$.

- **Höchstmenge aus dem Lager:** Man berechnet den Bedarf in Abhängigkeit von $x$. Jeder Rohstoff liefert eine Ungleichung „Bedarf ≤ Lagerbestand“ und damit eine obere Grenze für $x$. Die kleinste dieser Grenzen gibt den **Engpass** an und damit das größte mögliche $x$. Die übrigen Rohstoffe werden dabei nicht ganz verbraucht.
- **Ein Bestand soll vollständig verbraucht werden:** Ist nur für ein Gut ein Bestand vorgegeben (die übrigen werden passend beschafft), liefert nur dessen Zeile eine Bedingung: eine Gleichung für $x$.

{% include check-anker.html nummer="3" %}


## Kosten, Erlöse und Gewinn

Aus Mengen werden Geldbeträge, wenn man sie mit Kosten und Preisen verknüpft. Diese stehen in Zeilenvektoren, damit sich die Produkte mit den Produktionsmatrizen bilden lassen.

### Kennzahlen mehrstufiger Produktionsprozesse

Beim Smartphone-Hersteller fallen drei Arten variabler Kosten an:

- **Rohstoffkosten** je ME Rohstoff im Vektor $\vec{k}_R$, hier $\begin{pmatrix} 2 & 8 & 3 \end{pmatrix}$,
- **Fertigungskosten der 1. Stufe** je ME Zwischenprodukt im Vektor $\vec{k}_Z$, hier $\begin{pmatrix} 10 & 15 & 5 \end{pmatrix}$,
- **Fertigungskosten der 2. Stufe** je ME Endprodukt im Vektor $\vec{k}_E$, hier $\begin{pmatrix} 20 & 25 \end{pmatrix}$.

Die Rohstoffkosten betreffen Rohstoffe, verkauft werden aber Endprodukte. Deshalb rechnet man jede Kostenart auf 1 ME Endprodukt um: $\vec{k}_R \cdot RE$ sind die Rohstoffkosten je Endprodukt, $\vec{k}_Z \cdot ZE$ die Fertigungskosten der 1. Stufe je Endprodukt. Zusammen ergibt das den Vektor der **variablen Stückkosten**:

$$
\vec{k}_v = \vec{k}_R \cdot RE + \vec{k}_Z \cdot ZE + \vec{k}_E
$$

„Die variablen Stückkosten sind $\vec{k}_R + \vec{k}_Z + \vec{k}_E$.“ Stimmt das? Nein. Die drei Vektoren gehören zu verschiedenen Stufen und haben nicht einmal dieselbe Länge. Erst die Matrizen rechnen sie auf die Endprodukte um.

Ein Alpha verursacht beim Hersteller variable Kosten von 142 GE und wird für 500 GE verkauft. Mit dem Produktionsvektor $\vec{m}$ und dem Preisvektor $\vec{p}$ ergeben sich die Kennzahlen:

| Kennzahl | Berechnung | Bedeutung |
|---|---|---|
| variable Kosten | $K_v = \vec{k}_v \cdot \vec{m}$ | alle mengenabhängigen Kosten |
| Gesamtkosten | $K = K_v + K_f$ | mit den Fixkosten $K_f$ |
| Erlös | $E = \vec{p} \cdot \vec{m}$ | Einnahmen aus dem Verkauf |
| Stückdeckungsbeiträge | $\vec{db} = \vec{p} - \vec{k}_v$ | Überschuss je verkaufter ME |
| Deckungsbeitrag | $DB = \vec{db} \cdot \vec{m} = E - K_v$ | Beitrag zur Deckung der Fixkosten |
| Gewinn | $G = E - K = DB - K_f$ | was nach allen Kosten übrig bleibt |

Wichtig ist die Unterscheidung zwischen Stück- und Gesamtgrößen: $\vec{k}_v$ und $\vec{db}$ gelten je ME und sind Vektoren. $K_v$, $DB$ und $G$ gelten für das ganze Produktionsprogramm und sind Zahlen. Die Fixkosten fallen unabhängig von der Menge an und gehören daher nicht in $\vec{k}_v$.

**Rückwärts rechnen:** Manchmal ist eine Kennzahl vorgegeben und ein Preis oder Kostensatz gesucht, zum Beispiel: Welcher Preis für Alpha führt zu einem Gewinn von 150 000 GE? Dann stellt man die Formel für die Kennzahl mit der Unbekannten auf und löst die Gleichung. Alle anderen Größen werden wie gewohnt berechnet. Ändert sich nur der Preis von Alpha, ändert sich der Gewinn um Preisänderung mal verkaufte Menge.

{% include check-anker.html nummer="4" %}


## Räumung des Lagers bei mehrdeutiger Lösung

Soll ein Lager vollständig geräumt werden und hat das Gleichungssystem unendlich viele Lösungen, enthält der Produktionsvektor einen Parameter $t$. Dann muss das Unternehmen unter vielen möglichen Produktionsprogrammen eines auswählen.

### Zulässiger Bereich und Optimierung

Der Hersteller hat sein Angebot inzwischen auf vier Modelle E1 bis E4 erweitert. Beim Räumen des Lagers ergibt das Gleichungssystem $RE \cdot \vec{m} = \vec{r}$ den Produktionsvektor

$$
\vec{m}(t) = \begin{pmatrix} 50 + 2t \\ 80 - 3t \\ 30 - 2t \\ t \end{pmatrix}.
$$

Jeder Wert von $t$ liefert ein Produktionsprogramm, das das Lager vollständig räumt. Erhöht man $t$ um 1, entstehen von E1 zwei ME mehr, von E2 drei ME weniger, von E3 zwei ME weniger und von E4 eine ME mehr.

**Zulässiger Bereich:** Produktionsmengen dürfen nicht negativ sein. Jede Komponente liefert deshalb eine Ungleichung, etwa $30 - 2t \geq 0$. Der **ökonomisch sinnvolle (zulässige) Bereich** ist das Intervall, in dem alle Ungleichungen zugleich gelten. Ist eine Komponente gleich $t$, beginnt der Bereich bei $0$. Die obere Grenze legen die Komponenten mit negativem Vorfaktor fest, und zwar die strengste. Sind nur ganze Stückzahlen erlaubt, kommen nur die ganzen Zahlen im Intervall in Frage.

**Optimieren:** Jede Kennzahl hängt über $\vec{m}(t)$ von $t$ ab. Weil alle Komponenten linear in $t$ sind, entsteht immer ein Ausdruck der Form $a + bt$, zum Beispiel $K_v(t) = \vec{k}_v \cdot \vec{m}(t)$. Eine lineare Funktion hat auf einem Intervall ihr Minimum und Maximum an den **Rändern**:

- Ist $b > 0$, wächst die Kennzahl mit $t$. Das Maximum liegt am rechten Rand, das Minimum am linken.
- Ist $b < 0$, ist es umgekehrt.
- Ist $b = 0$, ist die Kennzahl für jedes zulässige $t$ gleich.

Das gilt auch für einzelne Mengen: Die größte mögliche Menge von E1 ($50 + 2t$, steigend) wird am rechten Rand erreicht.

„Für das Maximum setzt man die Ableitung gleich null.“ Stimmt das? Hier nicht. Die Ableitung einer linearen Funktion ist die Konstante $b$ und wird nie null, außer die Funktion ist konstant. Entscheidend sind die Ränder des zulässigen Bereichs. Ohne diesen Bereich gäbe es gar kein Optimum.

{% include check-anker.html nummer="5" %}

### Konkrete Produktionsvektoren

Statt ein Optimum zu suchen, kann das Unternehmen auch eine Vorgabe machen. Für den Produktionsvektor $\vec{m}(t)$ mit den Komponenten $50 + 2t$, $80 - 3t$, $30 - 2t$ und $t$ für E1 bis E4 und dem zulässigen Bereich $[0;\,15]$ führt jede Vorgabe auf eine Gleichung in $t$:

- **Mengenvorgabe:** „Von E2 sollen genau 50 ME produziert werden.“ Die passende Komponente wird gleich dem Wert gesetzt: $m_2 = 50$.
- **Mengenverhältnis:** „Von E4 sollen doppelt so viele ME produziert werden wie von E3.“ Das Vielfache gehört zu der Menge, mit der verglichen wird: $m_4 = 2 \cdot m_3$.
- **Gesamtmenge:** Die Summe aller Komponenten wird gleich dem vorgegebenen Wert gesetzt.
- **Geldvorgabe:** Variable Kosten, Erlös oder Deckungsbeitrag sollen einen Wert annehmen. Man stellt die Kennzahl als $a + bt$ auf und setzt sie gleich dem Wert.

„Doppelt so viele von E4 wie von E3“ heißt $m_3 = 2 \cdot m_4$? Nein. Hier ist E4 die größere Menge, also $m_4 = 2 \cdot m_3$. Die Probe mit dem Ergebnis klärt das schnell.

Nach dem Lösen wird immer geprüft, ob $t$ im zulässigen Bereich liegt und ob, falls gefordert, ganzzahlige Mengen entstehen. Liegt $t$ außerhalb, ist die Vorgabe mit vollständiger Lagerräumung nicht erfüllbar. Mit dem gefundenen $t$ ergibt sich schließlich der konkrete Produktionsvektor durch Einsetzen.

{% include check-anker.html nummer="6" %}
