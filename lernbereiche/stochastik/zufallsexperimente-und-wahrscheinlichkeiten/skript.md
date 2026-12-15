---
layout: module
title: "Zufallsexperimente und Wahrscheinlichkeiten erklärt – mit Beispielen"
description: "Zufallsexperimente und Wahrscheinlichkeiten erklärt: Ereignisse in Mengenschreibweise, Laplace-Regel, relative Häufigkeiten, Gesetz der großen Zahlen, Satz von Sylvester und Venn-Diagramme."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
gebiet: stochastik
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/skript.html
---

# Zufallsexperimente und Wahrscheinlichkeiten: Ereignisse, Häufigkeiten, Rechenregeln

## Einführung

Bei einem Brettspiel fehlen dir noch fünf Felder bis zum Ziel. Du kommst also an, wenn du eine Zahl größer als $4$ würfelst. Wie sicher kannst du dir sein? Der Wurf ist ein **Zufallsexperiment**: ein Vorgang unter festgelegten Bedingungen, dessen Ausgang man nicht vorhersagen kann. Die möglichen Ausgänge heißen **Ergebnisse**, zusammen bilden sie die **Ergebnismenge**

$$
\Omega=\lbrace 1,2,3,4,5,6\rbrace
$$

(lies: Omega). Von den sechs Ergebnissen bringen dich zwei ins Ziel, nämlich $5$ und $6$. Bei einem fairen Würfel ist jedes Ergebnis gleich wahrscheinlich, die Wahrscheinlichkeit beträgt also $\frac{2}{6}=\frac{1}{3}$.

Nicht jede Wahrscheinlichkeit lässt sich so abzählen. An einer Schule wurden alle $400$ Schülerinnen und Schüler befragt, ob sie mit dem Fahrrad zur Schule kommen und ob ihr Schulweg länger als $5\,\text{km}$ ist. Wie wahrscheinlich ist es, dass eine zufällig ausgewählte Person mit dem Fahrrad kommt? Hier stammt die Wahrscheinlichkeit aus beobachteten Häufigkeiten.

In beiden Situationen braucht man eine genaue Sprache: Welche Ergebnisse gehören zu einer Aussage, was bedeuten „und“, „oder“ und „nicht“, und wie rechnet man damit? Diese Sprache ist die Grundlage aller weiteren Themen der Stochastik.

## Ereignisse beschreiben

Aussagen über den Ausgang eines Zufallsexperiments werden als Mengen von Ergebnissen geschrieben. So lassen sie sich eindeutig vergleichen und verknüpfen.

### Ereignisse in Text, Symbol und Mengenschreibweise

Beim Brettspiel interessiert nicht das einzelne Ergebnis, sondern eine Aussage wie „Die Augenzahl ist größer als $4$“. Eine solche Aussage heißt **Ereignis**. Mathematisch ist ein Ereignis eine Teilmenge der Ergebnismenge: Es besteht aus allen Ergebnissen, für die die Aussage zutrifft. Das Ereignis **tritt ein**, wenn das Experiment eines dieser Ergebnisse liefert.

Ein Ereignis lässt sich auf drei Arten angeben:

- **textuell:** $A$: „Die Augenzahl ist größer als $4$.“
- **symbolisch:** mit einem Buchstaben, hier $A$, und mit Verknüpfungen wie $\overline{A}$ oder $A\cap B$,
- **in aufzählender Mengenschreibweise:** $A=\lbrace 5,6\rbrace$. Die Elemente stehen in geschweiften Klammern, jedes nur einmal, die Reihenfolge spielt keine Rolle.

Ein Ereignis kann aus mehreren Ergebnissen bestehen, aus einem einzigen (dann heißt es **Elementarereignis**, z. B. $\lbrace 6\rbrace$) oder aus gar keinem. Die leere Menge $\emptyset$ ist das **unmögliche Ereignis**, etwa „Die Augenzahl ist $7$“. Die ganze Ergebnismenge $\Omega$ ist das **sichere Ereignis**, etwa „Die Augenzahl liegt zwischen $1$ und $6$“.

**Verknüpfungen:** Mit dem zweiten Ereignis $B$: „Die Augenzahl ist gerade“, also $B=\lbrace 2,4,6\rbrace$, entstehen neue Ereignisse:

| Text | Symbol | Name | Menge |
| --- | --- | --- | --- |
| Die Augenzahl ist nicht größer als $4$. | $\overline{A}$ | Gegenereignis von $A$ | $\lbrace 1,2,3,4\rbrace$ |
| Die Augenzahl ist größer als $4$ **und** gerade. | $A\cap B$ | Schnitt von $A$ und $B$ | $\lbrace 6\rbrace$ |
| Die Augenzahl ist größer als $4$ **oder** gerade. | $A\cup B$ | Vereinigung von $A$ und $B$ | $\lbrace 2,4,5,6\rbrace$ |
| Die Augenzahl ist **weder** größer als $4$ **noch** gerade. | $\overline{A}\cap\overline{B}$ | | $\lbrace 1,3\rbrace$ |
| Die Augenzahl ist **entweder** größer als $4$ **oder** gerade. | $(A\cap\overline{B})\cup(\overline{A}\cap B)$ | | $\lbrace 2,4,5\rbrace$ |

Das Gegenereignis $\overline{A}$ enthält alle Ergebnisse aus $\Omega$, die nicht in $A$ liegen. Das „oder“ der Mathematik ist einschließend: $A\cup B$ tritt auch ein, wenn beide Aussagen zutreffen, die $6$ gehört also dazu. Soll genau eine der beiden Aussagen zutreffen, sagt man „entweder … oder“.

**Übersetzen in alle Richtungen:** Aus dem Text erhält man die Menge, indem man jedes Ergebnis einzeln prüft. Umgekehrt beschreibt man eine Menge in Worten, indem man nach der gemeinsamen Eigenschaft ihrer Elemente sucht: $\lbrace 1,3\rbrace$ enthält genau die ungeraden Zahlen, die nicht größer als $4$ sind. Für die symbolische Form zerlegt man den Text in Teilaussagen und übersetzt „nicht“ mit dem Querstrich, „und“ mit $\cap$ und „oder“ mit $\cup$.

**Verneinung von „und“ und „oder“:** „Die Augenzahl ist nicht größer als $4$ und gerade“ ist mehrdeutig. Gemeint sein kann $\overline{A}\cap B=\lbrace 2,4\rbrace$ oder $\overline{A\cap B}$, also „nicht beides zugleich“. Für die Verneinung einer Verknüpfung gelten die **Regeln von de Morgan**:

$$
\overline{A\cap B}=\overline{A}\cup\overline{B}, \qquad \overline{A\cup B}=\overline{A}\cap\overline{B}.
$$

„Nicht beides“ heißt „mindestens eines nicht“, und „nicht eines von beiden“ heißt „weder … noch“. Im Beispiel ist $\overline{A\cup B}=\lbrace 1,3\rbrace$, dieselbe Menge wie in der Zeile „weder … noch“ der Tabelle.

Typische Fehler:

- „$\overline{A}$ ist das Gegenteil von $A$, also ‚Die Augenzahl ist kleiner als $4$‘.“ Stimmt das? Nein. Das Gegenereignis von „größer als $4$“ ist „nicht größer als $4$“, also „höchstens $4$“. Die $4$ gehört dazu.
- „Bei $A\cup B$ steht die $6$ zweimal in der Menge.“ Stimmt das? Nein. Jedes Ergebnis wird nur einmal aufgeführt: $A\cup B=\lbrace 2,4,5,6\rbrace$.

{% include check-anker.html nummer="1" %}

## Wahrscheinlichkeiten

Eine Wahrscheinlichkeit misst, wie stark man mit dem Eintreten eines Ereignisses rechnen kann. Sie lässt sich aus gleich wahrscheinlichen Ergebnissen oder aus beobachteten Häufigkeiten gewinnen.

### Wahrscheinlichkeiten in Symbolsprache

Eine Wahrscheinlichkeitsverteilung $P$ ordnet jedem Ereignis eine Zahl zwischen $0$ und $1$ zu. $P(A)$ ist die Wahrscheinlichkeit des Ereignisses $A$. Je näher sie an $1$ liegt, desto eher rechnet man mit $A$. Das sichere Ereignis hat die Wahrscheinlichkeit $1$, das unmögliche die Wahrscheinlichkeit $0$.

In Sachaufgaben sind die Ereignisse meist Aussagen über eine zufällig ausgewählte Person oder einen zufällig ausgewählten Fall. Bei der Schulbefragung aus der Einführung wird eine Person zufällig ausgewählt, und es sei

- $A$: Die Person kommt mit dem Fahrrad zur Schule.
- $B$: Der Schulweg der Person ist länger als $5\,\text{km}$.

Die Symbole $A$, $\overline{A}$, $A\cap B$ und $A\cup B$ beschreiben Ereignisse, also Aussagen. Erst $P(\ldots)$ macht daraus eine Zahl. Beim Übersetzen in Worte bleibt die Struktur erhalten: Der Querstrich wird zu „nicht“, $\cap$ zu „und“, $\cup$ zu „oder“.

| Symbol | Bedeutung im Sachzusammenhang: die Wahrscheinlichkeit, dass die Person … |
| --- | --- |
| $P(\overline{A})$ | nicht mit dem Fahrrad kommt |
| $P(A\cap\overline{B})$ | mit dem Fahrrad kommt und einen Schulweg von höchstens $5\,\text{km}$ hat |
| $P(A\cup B)$ | mit dem Fahrrad kommt oder einen Schulweg von mehr als $5\,\text{km}$ hat |
| $P(\overline{A}\cap\overline{B})$ | weder mit dem Fahrrad kommt noch einen Schulweg von mehr als $5\,\text{km}$ hat |
| $P(\overline{A}\cup\overline{B})$ | nicht mit dem Fahrrad kommt oder einen Schulweg von höchstens $5\,\text{km}$ hat |
| $P(A\cap\overline{B})+P(\overline{A}\cap B)$ | entweder mit dem Fahrrad kommt oder einen Schulweg von mehr als $5\,\text{km}$ hat, aber nicht beides |

Die letzte Zeile zeigt, dass auch Summen von Wahrscheinlichkeiten eine Bedeutung haben: Die beiden Ereignisse schließen sich aus, ihre Wahrscheinlichkeiten werden addiert. Dieselbe Wahrscheinlichkeit lässt sich auch als $P(A\cup B)-P(A\cap B)$ schreiben: alle, auf die mindestens eine Aussage zutrifft, ohne die, auf die beide zutreffen.

**Sonderfall Gegenereignis:** Das Gegenteil von „Der Schulweg ist länger als $5\,\text{km}$“ ist „Der Schulweg ist höchstens $5\,\text{km}$ lang“, nicht „kürzer als $5\,\text{km}$“. Bei zwei Kategorien wie Fahrrad/kein Fahrrad darf man das Gegenteil direkt benennen, etwa „kommt ohne Fahrrad“.

Typische Fehler:

- „$P(\overline{A}\cup\overline{B})$ ist die Wahrscheinlichkeit, dass die Person weder mit dem Fahrrad kommt noch einen langen Schulweg hat.“ Stimmt das? Nein. „Weder … noch“ ist $\overline{A}\cap\overline{B}$. $\overline{A}\cup\overline{B}$ bedeutet „nicht beides“: Es fehlt mindestens eine der beiden Eigenschaften.
- „$P(A\cup B)$ ist die Wahrscheinlichkeit, dass genau eine der beiden Aussagen zutrifft.“ Stimmt das? Nein. Das mathematische „oder“ schließt den Fall ein, dass beide zutreffen.

{% include check-anker.html nummer="2" %}

### Wahrscheinlichkeiten aus Häufigkeiten berechnen

Bei der Schulbefragung aus der Einführung ergaben sich folgende **absolute Häufigkeiten**:

| Gruppe | Anzahl |
| --- | --- |
| mit dem Fahrrad, Schulweg länger als $5\,\text{km}$ | $36$ |
| mit dem Fahrrad, Schulweg höchstens $5\,\text{km}$ | $124$ |
| ohne Fahrrad, Schulweg länger als $5\,\text{km}$ | $140$ |
| ohne Fahrrad, Schulweg höchstens $5\,\text{km}$ | $100$ |

Die vier Gruppen überschneiden sich nicht und umfassen zusammen alle $400$ Befragten. Wird eine Person zufällig ausgewählt, so hat jede der $400$ Personen dieselbe Chance. Ein solches Zufallsexperiment mit gleich wahrscheinlichen Ergebnissen heißt **Laplace-Experiment**. Für jedes Ereignis $E$ gilt dann die **Laplace-Regel**:

$$
P(E)=\frac{\text{Anzahl der Ergebnisse in } E}{\text{Anzahl aller Ergebnisse}}.
$$

Bei der Zufallsauswahl sind die Ergebnisse die Personen. Die Wahrscheinlichkeit ist deshalb genau die **relative Häufigkeit**, also der Anteil der Personen mit der gesuchten Eigenschaft:

$$
\text{relative Häufigkeit}=\frac{\text{absolute Häufigkeit}}{\text{Gesamtanzahl}}.
$$

Das Vorgehen hat zwei Schritte: Zuerst bestimmt man, welche Gruppen zum Ereignis gehören, und addiert ihre Anzahlen. Dann teilt man durch die Gesamtanzahl. Für „kommt mit dem Fahrrad“ gehören die ersten beiden Gruppen dazu, es sind $160$ von $400$ Personen.

**Signalwörter:** Bei „nicht“ zählen alle Gruppen, auf die die Eigenschaft nicht zutrifft. Bei „oder“ zählen alle Gruppen, auf die mindestens eine der Eigenschaften zutrifft, das sind hier drei der vier Gruppen. Bei „weder … noch“ bleibt nur die Gruppe übrig, auf die keine der beiden Eigenschaften zutrifft. Wer bei „oder“ die Personen mit Fahrrad ($160$) und die mit langem Schulweg ($176$) addiert, zählt die $36$ Personen, auf die beides zutrifft, doppelt.

**Sonderfall Gesamtanzahl:** Ist die Gesamtanzahl nicht angegeben, ergibt sie sich als Summe der Anzahlen aller Gruppen. Das gelingt nur, wenn sich die Gruppen nicht überschneiden und niemand fehlt.

**Gültigkeit:** Die Laplace-Regel setzt gleich wahrscheinliche Ergebnisse voraus. Bei einem fairen Würfel ist das sinnvoll, bei einem gezinkten nicht. Ebenso gilt die relative Häufigkeit aus der Befragung exakt nur für eine zufällige Auswahl aus genau diesen $400$ Personen. Für eine andere Schule ist sie nur ein Schätzwert.

Typische Fehler:

- „Gesucht ist die Wahrscheinlichkeit, dass eine Person mit dem Fahrrad kommt oder einen langen Schulweg hat. Dazu teilt man $36$ durch $400$.“ Stimmt das? Nein. $36$ Personen erfüllen beide Eigenschaften. Für „oder“ zählen alle drei Gruppen mit mindestens einer der Eigenschaften.
- „Die Wahrscheinlichkeit ist $160$.“ Stimmt das? Nein. $160$ ist die absolute Häufigkeit. Eine Wahrscheinlichkeit liegt immer zwischen $0$ und $1$; hier ist sie $\frac{160}{400}=0{,}4$.

{% include check-anker.html nummer="3" %}

### Das Gesetz der großen Zahlen

Bei der Befragung stand die Gesamtheit fest. Oft lässt sich ein Zufallsexperiment aber beliebig oft wiederholen, ohne dass man die Wahrscheinlichkeit kennt. Wie wahrscheinlich landet eine Reißzwecke mit der Spitze nach oben? Abzählen hilft hier nicht, denn die beiden Lagen sind nicht gleich wahrscheinlich. Man wirft die Reißzwecke deshalb oft und bestimmt die relative Häufigkeit.

Wird ein Experiment $n$-mal durchgeführt und tritt das Ereignis $E$ dabei $H_n$-mal ein, so ist $h_n=\frac{H_n}{n}$ die relative Häufigkeit von $E$ nach $n$ Durchführungen. Nach wenigen Würfen schwankt $h_n$ stark: Wer einen fairen Würfel $20$-mal wirft, erhält vielleicht $6$ Sechsen, also $h_{20}=0{,}3$, obwohl die Wahrscheinlichkeit nur $\frac{1}{6}\approx 0{,}167$ beträgt. Bei vielen Würfen pendelt sich $h_n$ in der Nähe der Wahrscheinlichkeit ein.

**Empirisches Gesetz der großen Zahlen:** Wird ein Zufallsexperiment sehr oft unter gleichen Bedingungen wiederholt, so stabilisiert sich die relative Häufigkeit eines Ereignisses in der Nähe seiner Wahrscheinlichkeit.

Das Widget simuliert solche Versuchsreihen und zeichnet die relative Häufigkeit nach jedem Wurf auf. Wähle den Würfel und erzeuge mit „+10“ eine kurze Reihe: Wie weit liegt die relative Häufigkeit von $\frac{1}{6}$ entfernt? Ergänze dann bis über $1\,000$ Würfe und starte mehrere neue Reihen. Wo liegen die Kurven am Anfang, wo am Ende? Wähle anschließend die Reißzwecke, deren Wahrscheinlichkeit verdeckt ist, schätze sie aus einer langen Reihe und decke sie dann auf.

{% include widgets/widget-gesetz-grosse-zahlen.html id="ggz-skript" experiment="wuerfel" %}

Am Anfang laufen die Kurven weit auseinander, mit wachsender Wurfanzahl rücken sie zusammen und liegen schließlich alle nahe bei der Wahrscheinlichkeit. Daraus folgen zwei Anwendungen:

- **Schätzen:** Ist die Wahrscheinlichkeit unbekannt, verwendet man die relative Häufigkeit einer langen Versuchsreihe als Schätzwert. Landet eine Reißzwecke bei $1\,000$ Würfen $618$-mal mit der Spitze nach oben, so schätzt man $P(\text{Spitze oben})\approx 0{,}618$. Eine Reihe mit $1\,000$ Würfen liefert einen verlässlicheren Schätzwert als eine mit $50$.
- **Vorhersagen:** Bei $n$ Durchführungen erwartet man ungefähr $n\cdot P(E)$ Treffer. Bei $600$ Würfen mit einem fairen Würfel sind das etwa $600\cdot\frac{1}{6}=100$ Sechsen, nicht genau $100$.

**Absolute und relative Abweichung:** Fallen bei $600$ Würfen $104$ Sechsen, liegt die Trefferzahl um $4$ über den erwarteten $100$. Bei $6\,000$ Würfen mit $1\,023$ Sechsen sind es schon $23$ über den erwarteten $1\,000$. Die absolute Abweichung ist größer geworden, die relative Häufigkeit liegt mit $0{,}1705$ aber näher an $\frac{1}{6}$ als $\frac{104}{600}\approx 0{,}1733$. Das Gesetz der großen Zahlen macht eine Aussage über die relative Häufigkeit, nicht über die Anzahl der Treffer.

Typische Fehler:

- „Nach fünfmal Zahl beim Münzwurf ist Kopf jetzt wahrscheinlicher, damit es sich ausgleicht.“ Stimmt das? Nein. Die Münze hat kein Gedächtnis, die Wahrscheinlichkeit für Kopf bleibt bei jedem Wurf $0{,}5$. Die relative Häufigkeit nähert sich nicht durch Ausgleich, sondern weil die vielen weiteren Würfe die ersten fünf immer weniger ins Gewicht fallen lassen.
- „Bei $600$ Würfen fallen genau $100$ Sechsen.“ Stimmt das? Nein. $100$ ist nur der zu erwartende Wert, die tatsächliche Anzahl schwankt um ihn.
- „Nach $10$ Würfen mit $7$ Sechsen ist der Würfel gezinkt.“ Stimmt das? Nicht unbedingt. Bei so wenigen Würfen sind große Abweichungen auch bei einem fairen Würfel möglich. Erst eine lange Versuchsreihe erlaubt eine verlässliche Einschätzung.

{% include check-anker.html nummer="4" %}

### Exkurs: Buchstabenhäufigkeiten und Verschlüsselung

Relative Häufigkeiten helfen, verschlüsselte Texte zu knacken. In deutschen Texten treten Buchstaben verschieden häufig auf: $E$ ist sehr häufig, $Q$, $X$ und $Y$ sind selten. Bei einer **monoalphabetischen Substitution** wird jeder Buchstabe immer durch denselben anderen Buchstaben ersetzt. Die Häufigkeiten bleiben dabei erhalten, sie wandern nur zu anderen Buchstaben. Der häufigste Buchstabe im Geheimtext steht deshalb vermutlich für $E$. Die Caesar-Verschlüsselung, bei der alle Buchstaben um dieselbe Anzahl Stellen verschoben werden, ist ein besonders einfacher Fall.

Nach dem Gesetz der großen Zahlen funktioniert die Häufigkeitsanalyse umso besser, je länger der Geheimtext ist. Versuche, den Text im Widget zu entschlüsseln: Beginne mit den häufigsten Geheimtextbuchstaben und prüfe dann kurze Wörter.

{% include widgets/widget-monoalphabetische-substitution.html %}

## Rechenregeln

Aus bekannten Wahrscheinlichkeiten lassen sich weitere berechnen, ohne auf Anzahlen zurückzugreifen. Venn-Diagramme machen diese Regeln anschaulich.

### Gegenwahrscheinlichkeit und Satz von Sylvester

Bei der Schulbefragung aus der Einführung seien nur noch Wahrscheinlichkeiten bekannt: Für eine zufällig ausgewählte Person gilt $P(A)=0{,}4$ für $A$: „kommt mit dem Fahrrad“, $P(B)=0{,}44$ für $B$: „Schulweg länger als $5\,\text{km}$“ und $P(A\cup B)=0{,}75$.

**Satz von der Gegenwahrscheinlichkeit:** Ein Ereignis und sein Gegenereignis schließen sich aus und ergeben zusammen die ganze Ergebnismenge. Ihre Wahrscheinlichkeiten addieren sich daher zu $1$:

$$
P(\overline{A})=1-P(A).
$$

Die Wahrscheinlichkeit, dass die Person nicht mit dem Fahrrad kommt, beträgt also $1-0{,}4=0{,}6$. Die Regel lohnt sich besonders, wenn das Gegenereignis einfacher zu beschreiben ist. Das Gegenereignis von $A\cup B$ ist nach de Morgan $\overline{A}\cap\overline{B}$, „weder … noch“. Mit $P(A\cup B)=0{,}75$ trifft auf ein Viertel der Personen keine der beiden Eigenschaften zu.

**Satz von Sylvester (Additionssatz):** Für zwei beliebige Ereignisse gilt

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

$P(A)+P(B)$ erfasst die Überschneidung $A\cap B$ zweimal, einmal in $A$ und einmal in $B$. Deshalb wird sie einmal abgezogen. In der Befragung ist $P(A)+P(B)=0{,}84$, also mehr als $P(A\cup B)=0{,}75$. Die Differenz $0{,}09$ ist genau der Anteil der Personen, die mit dem Fahrrad kommen und einen langen Schulweg haben.

Die Formel verbindet vier Wahrscheinlichkeiten. Sind drei davon bekannt, lässt sich die vierte berechnen: Man setzt ein und löst nach der gesuchten Wahrscheinlichkeit auf.

**Sonderfall unvereinbare Ereignisse:** Können $A$ und $B$ nicht gleichzeitig eintreten, ist $A\cap B=\emptyset$ und $P(A\cap B)=0$. Dann gilt einfach $P(A\cup B)=P(A)+P(B)$. Beim Würfel sind „Augenzahl $1$“ und „Augenzahl größer als $4$“ unvereinbar.

Typische Fehler:

- „$P(A\cup B)=P(A)+P(B)$ gilt immer.“ Stimmt das? Nein, nur für unvereinbare Ereignisse. Sonst wird die Überschneidung doppelt gezählt. Ein Hinweis darauf ist ein Ergebnis über $1$.
- „Die Gegenwahrscheinlichkeit von $P(A\cap B)$ ist $P(\overline{A}\cap\overline{B})$.“ Stimmt das? Nein. Das Gegenereignis von $A\cap B$ ist $\overline{A}\cup\overline{B}$, also $P(\overline{A}\cup\overline{B})=1-P(A\cap B)$.

{% include check-anker.html nummer="5" %}

### Venn-Diagramme

Ein Venn-Diagramm stellt die Ergebnismenge $\Omega$ als Rechteck und die Ereignisse $A$ und $B$ als Kreise darin dar. Die Wahrscheinlichkeit eines Ereignisses entspricht dem Inhalt seiner Fläche, das ganze Rechteck hat den Inhalt $1$. Bei der Schulbefragung stünde der Kreis $A$ für alle, die mit dem Fahrrad kommen, der Kreis $B$ für alle mit einem Schulweg über $5\,\text{km}$.

Zwei Ereignisse zerlegen das Rechteck in vier Teilflächen:

- $A\cap\overline{B}$: in $A$, aber nicht in $B$,
- $A\cap B$: die Überlappung der beiden Kreise,
- $\overline{A}\cap B$: in $B$, aber nicht in $A$,
- $\overline{A}\cap\overline{B}$: außerhalb beider Kreise.

Jedes Ereignis, das sich mit $A$, $B$, Schnitt, Vereinigung und Gegenereignis beschreiben lässt, setzt sich aus diesen vier Bausteinen zusammen. Seine Wahrscheinlichkeit ist die Summe der Wahrscheinlichkeiten seiner Bausteine.

Fahre im folgenden Diagramm über die vier Teilflächen und lies ab, welches Ereignis jede darstellt. Markiere dann durch Antippen $A\cap\overline{B}$ und $A\cap B$: Welches Ereignis entsteht? Setze das Diagramm zurück und markiere alle Teilflächen außer der Überlappung. Mit „Neuer Auftrag“ kannst du dich anschließend selbst testen.

{% include widgets/widget-venn.html %}

Aus $A\cap\overline{B}$ und $A\cap B$ entsteht der ganze Kreis $A$. Das ist die Zerlegung $P(A)=P(A\cap B)+P(A\cap\overline{B})$. Alle Teilflächen außer der Überlappung bilden das Gegenereignis von $A\cap B$. Nach de Morgan ist das $\overline{A}\cup\overline{B}$, also gilt $P(\overline{A}\cup\overline{B})=1-P(A\cap B)$. Viele Flächen haben so mehrere gleichwertige Schreibweisen. Das Widget zeigt sie nebeneinander an.

Typische Fehler:

- „Der Buchstabe $A$ steht für die Fläche links neben der Überlappung.“ Stimmt das? Nein. $A$ ist der ganze Kreis, einschließlich der Überlappung. Die Fläche links neben der Überlappung ist $A\cap\overline{B}$.
- „Für die markierte Fläche $A\cup B$ gilt $P(A\cup B)=P(A)+P(B)$.“ Stimmt das? Nur, wenn sich die Kreise nicht überlappen. Sonst wird die Überlappung $A\cap B$ doppelt gezählt. Deshalb zieht der Satz von Sylvester sie einmal ab.

{% include check-anker.html nummer="6" %}

### Exkurs: Axiome von Kolmogorow

Eine mathematisch tragfähige Grundlage der Wahrscheinlichkeitsrechnung schuf Andrei Nikolajewitsch Kolmogorow (1903–1987) in den 1930er Jahren. Er forderte von einer Wahrscheinlichkeitsverteilung $P$ auf einer Ergebnismenge $\Omega$ nur drei Grundsätze (Axiome), für alle Ereignisse $A$ und $B$:

1. $P(A)\geq 0$,
2. $P(\Omega)=1$,
3. $P(A\cup B)=P(A)+P(B)$, falls $A\cap B=\emptyset$.

Alle Rechenregeln folgen daraus:

- **Gegenwahrscheinlichkeit:** $A$ und $\overline{A}$ sind unvereinbar, und $A\cup\overline{A}=\Omega$. Nach dem 3. und 2. Axiom ist $P(A)+P(\overline{A})=1$, also $P(\overline{A})=1-P(A)$.
- **Wahrscheinlichkeiten liegen zwischen $0$ und $1$:** Wegen $P(\overline{A})\geq 0$ folgt aus $P(A)+P(\overline{A})=1$, dass $P(A)\leq 1$. Insbesondere ist $P(\emptyset)=1-P(\Omega)=0$.
- **Zerlegung:** $B=(A\cap B)\cup(\overline{A}\cap B)$ mit unvereinbaren Teilen, also $P(B)=P(A\cap B)+P(\overline{A}\cap B)$.
- **Satz von Sylvester:** $A\cup B=(A\cap\overline{B})\cup(A\cap B)\cup(\overline{A}\cap B)$ mit unvereinbaren Teilen. Mit der Zerlegung für $A$ und für $B$ folgt

$$
\begin{align*}
P(A\cup B)&=P(A\cap\overline{B})+P(A\cap B)+P(\overline{A}\cap B)\\
&=\bigl(P(A)-P(A\cap B)\bigr)+P(A\cap B)+\bigl(P(B)-P(A\cap B)\bigr)\\
&=P(A)+P(B)-P(A\cap B).
\end{align*}
$$

## Grenzen des Mengenbegriffs

Ereignisse wurden hier als Mengen beschrieben. Der Mengenbegriff selbst ist aber weniger harmlos, als er scheint.

### Exkurs: Das Russellsche Paradoxon

Eine Menge wurde als Zusammenfassung von Objekten beschrieben. Bertrand Russell zeigte 1901, dass diese naive Vorstellung zu Widersprüchen führt. Man betrachte die Menge $M$ aller Mengen, die sich nicht selbst als Element enthalten, und frage: Enthält $M$ sich selbst?

- Wenn ja, dann erfüllt $M$ nicht die Bedingung und dürfte sich nicht enthalten.
- Wenn nein, dann erfüllt $M$ die Bedingung und müsste sich enthalten.

Beides führt zu einem Widerspruch. Deshalb baut die Mathematik die Mengenlehre heute auf Axiomen auf, die solche Konstruktionen ausschließen. Für die endlichen Ergebnismengen der Stochastik spielt das keine Rolle.
