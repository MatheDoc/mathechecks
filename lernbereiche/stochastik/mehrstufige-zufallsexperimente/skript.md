---
layout: module
title: "Mehrstufige Zufallsexperimente erklärt – Baumdiagramme und Pfadregeln"
description: "Mehrstufige Zufallsexperimente erklärt: Baumdiagramme aufstellen, vervollständigen und interpretieren – mit Beispielen und Pfadregeln."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: mehrstufige-zufallsexperimente
gebiet: stochastik
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/skript.html
---

# Mehrstufige Zufallsexperimente: Baumdiagramme und Pfadregeln

## Einführung

Wer den Autoführerschein machen will, muss zwei Prüfungen bestehen: zuerst die Theorieprüfung, danach die praktische Prüfung. Eine Fahrschule wertet die Ergebnisse ihrer Fahrschülerinnen und Fahrschüler aus. 60 % bestehen die Theorieprüfung im ersten Versuch. Von ihnen bestehen 75 % auch die praktische Prüfung im ersten Versuch, von denen, die in der Theorie zunächst durchfallen, nur 55 %. Wie wahrscheinlich ist es, dass eine zufällig ausgewählte Person beide Prüfungen im ersten Versuch besteht?

Hier laufen zwei Zufallsexperimente nacheinander ab: erst die Theorieprüfung, dann die praktische Prüfung. Wenn mehrere Zufallsexperimente nacheinander durchgeführt werden, sprechen wir von einem **mehrstufigen Zufallsexperiment**. Für die beiden Stufen betrachten wir die Ereignisse

- $A$: Die Person besteht die Theorieprüfung im ersten Versuch.
- $B$: Die Person besteht die praktische Prüfung im ersten Versuch.

Die Gegenereignisse $\overline{A}$ und $\overline{B}$ lassen sich im Text auf zwei Arten ausdrücken: als Verneinung („besteht die Theorieprüfung nicht im ersten Versuch“) oder mit einer eigenen Beschreibung („fällt bei der ersten Theorieprüfung durch“). Beide meinen dasselbe.

Zur übersichtlichen Darstellung nutzen wir häufig **Baumdiagramme**. Für jede Stufe des Zufallsexperiments werden die Ergebnisse des einzelnen Zufallsexperiments als Knotenpunkte dargestellt. Die Stufen werden dann durch Äste miteinander verbunden. An den Ästen stehen die entsprechenden Wahrscheinlichkeiten:

{% include baumdiagramm.html
    pa="0.6"
    pba="0.75"
    pbna="0.55"
    titel="Führerscheinprüfungen"
%}

Ein Ergebnis des mehrstufigen Zufallsexperiments entspricht einem vollständigen **Pfad** im Baumdiagramm. Hier gibt es vier Pfade, die Ergebnismenge ist $\Omega=\lbrace AB, A\overline{B}, \overline{A}B, \overline{A}\,\overline{B}\rbrace$. Am Ende jedes Pfades steht die Wahrscheinlichkeit dieses Ergebnisses, die **Pfadendwahrscheinlichkeit** (kurz: Endwahrscheinlichkeit). Die Antwort auf die Eingangsfrage steht am Ende des Pfades $AB$: $0{,}6\cdot 0{,}75=0{,}45$. Beide Prüfungen im ersten Versuch bestehen 45 % der Personen.

Es gibt zwei wichtige Regeln:

- **Pfadmultiplikationsregel:** Die Wahrscheinlichkeit eines Ergebnisses ist das Produkt der Wahrscheinlichkeiten entlang des entsprechenden Pfades.
- **Pfadadditionsregel:** Die Wahrscheinlichkeit eines Ereignisses ist die Summe der Wahrscheinlichkeiten der Ergebnisse, die zu diesem Ereignis führen.

## Baumdiagramme vervollständigen

Häufig stehen wir vor der Aufgabe, ein unvollständiges Baumdiagramm zu vervollständigen. Dazu verwenden wir, dass die Summe der Wahrscheinlichkeiten der Äste, die von einem Knotenpunkt starten, gleich 1 ist. Außerdem wenden wir die Pfadregeln geschickt an.

### Pfadmultiplikationsregel

In der Fahrschule bestehen 60 % die Theorieprüfung im ersten Versuch ($A$). Von ihnen bestehen 75 % auch die praktische Prüfung im ersten Versuch ($B$), von den übrigen 55 %. Damit ist der Baum noch nicht vollständig: Es fehlen die Gegenäste und die Pfadendwahrscheinlichkeiten.

**Summe an jedem Knoten:** Jede Person, die an einem Knoten ankommt, geht genau einen der Äste weiter: Sie besteht oder sie fällt durch. Da die Summe aller Wahrscheinlichkeiten eines Zufallsexperiments immer gleich 1 ist, ist auch die Summe der Wahrscheinlichkeiten aller Äste, die von einem Knotenpunkt starten, gleich 1. So erhalten wir $P(\overline{A})=1-0{,}6=0{,}4$, und auf der zweiten Stufe stehen an den Ästen zu $\overline{B}$ die Werte $0{,}25$ und $0{,}45$.

**Warum multipliziert wird:** Stell dir 1000 Personen vor. 600 von ihnen bestehen die Theorieprüfung im ersten Versuch, und 75 % dieser 600, also 450, bestehen auch die praktische Prüfung im ersten Versuch. Das sind 450 von 1000, also $0{,}45=0{,}6\cdot 0{,}75$. Am Pfadende steht ein Anteil vom Anteil. Jedes Pfadende gehört zu einem „und“-Ereignis: $P(A\cap B)=0{,}45$ ist die Wahrscheinlichkeit, beide Prüfungen im ersten Versuch zu bestehen. Die übrigen Pfadendwahrscheinlichkeiten sind $0{,}15$, $0{,}22$ und $0{,}18$.

**Kontrolle:** Jede Person endet auf genau einem Pfad. Deshalb ist auch die Summe der Pfadendwahrscheinlichkeiten gleich 1: $0{,}45+0{,}15+0{,}22+0{,}18=1$.

**Mehr als zwei Stufen:** Hat ein Pfad drei oder mehr Äste, werden alle Wahrscheinlichkeiten entlang des Pfades multipliziert.

**Ast oder Pfadende?** Die $0{,}75$ am Ast von $A$ nach $B$ bezieht sich nur auf die Personen, die die Theorieprüfung im ersten Versuch bestanden haben. Die $0{,}45$ am Pfadende bezieht sich auf alle Personen.

Typische Fehler:

- „Entlang eines Pfades werden die Wahrscheinlichkeiten addiert: $0{,}6+0{,}75$.“ Stimmt das? Nein. Das ergibt $1{,}35$ und ist schon deshalb keine Wahrscheinlichkeit. Ein Anteil vom Anteil ist nie größer als einer der beiden Anteile.
- „Nach $\overline{A}$ steht am Ast zu $B$ derselbe Wert wie nach $A$.“ Stimmt das? Nein. Die Äste der zweiten Stufe hängen davon ab, auf welchem Ast der ersten Stufe man sich befindet: $0{,}75$ nach $A$, aber $0{,}55$ nach $\overline{A}$.

{% include check-anker.html nummer="1" %}

### Pfadmultiplikationsregel rückwärts

Im Folgejahr gibt die Fahrschule ihre Zahlen anders an: 65 % bestehen die Theorieprüfung im ersten Versuch, und 52 % aller Personen bestehen beide Prüfungen im ersten Versuch. Wie viele von denen, die die Theorieprüfung im ersten Versuch bestanden haben, schaffen auch die praktische Prüfung im ersten Versuch?

**Was wo steht:** $0{,}65$ steht am Ast zu $A$. „52 % aller Personen … beide“ bezieht sich auf alle und ist deshalb das Pfadende von $A$ nach $B$. Gesucht ist der Ast dazwischen.

**Umkehren:** Die Pfadmultiplikationsregel gilt auch hier, nur ist jetzt ein Faktor unbekannt: $0{,}65\cdot q=0{,}52$. Wir teilen die Pfadendwahrscheinlichkeit durch die bekannte Astwahrscheinlichkeit und erhalten $q=0{,}8$. Von den drei Werten eines zweistufigen Pfades, erster Ast, zweiter Ast und Pfadende, legen zwei den dritten fest. Fehlt der erste Ast, teilen wir entsprechend durch den zweiten.

**Plausibilität:** Weil am Pfadende ein Anteil vom Anteil steht, ist die Pfadendwahrscheinlichkeit nie größer als eine Astwahrscheinlichkeit auf diesem Pfad. Das Ergebnis der Division liegt deshalb zwischen der Pfadendwahrscheinlichkeit und 1. Ergibt sich ein Wert über 1, ist durch den falschen Wert geteilt worden.

Mit dem berechneten Ast geht es wie gewohnt weiter: Der Gegenast hat die Wahrscheinlichkeit $1-0{,}8=0{,}2$, das zugehörige Pfadende $0{,}65\cdot 0{,}2=0{,}13$.

Typische Fehler:

- „Die 52 % stehen am Ast von $A$ nach $B$.“ Stimmt das? Nein. Die Angabe bezieht sich auf alle Personen und auf zwei Merkmale zugleich. Das ist ein Pfadende.
- „Der fehlende Ast ist $0{,}65\cdot 0{,}52=0{,}338$.“ Stimmt das? Nein. Hier wurde ein zweites Mal multipliziert, statt die Gleichung $0{,}65\cdot q=0{,}52$ zu lösen. Die Probe zeigt es: $0{,}65\cdot 0{,}338$ ist nicht $0{,}52$.

{% include check-anker.html nummer="2" %}

### Pfadadditionsregel

Das Ereignis $B$, „die Person besteht die praktische Prüfung im ersten Versuch“, gehört nicht zu einem einzelnen Pfad. In der Fahrschule aus der Einführung ($P(A)=0{,}6$, an den Ästen zu $B$ die Werte $0{,}75$ und $0{,}55$, Pfadenden $0{,}45$, $0{,}15$, $0{,}22$ und $0{,}18$) tritt $B$ auf zwei Pfaden ein: $AB$ und $\overline{A}B$.

**Vorwärts:** Nach der Pfadadditionsregel ist

$$
P(B)=P(A\cap B)+P(\overline{A}\cap B)=0{,}45+0{,}22=0{,}67.
$$

Insgesamt bestehen also 67 % die praktische Prüfung im ersten Versuch. Wir dürfen addieren, weil sich die Pfade gegenseitig ausschließen: Jede Person liegt auf genau einem Pfad.

**Pfadenden unter einem Ast:** Ebenso ist $P(A)=P(A\cap B)+P(A\cap\overline{B})=0{,}45+0{,}15=0{,}6$. Die Pfadenden, die unter einem Ast der ersten Stufe liegen, ergeben zusammen die Wahrscheinlichkeit dieses Astes.

**Rückwärts:** Oft ist eine Summe bekannt und ein Summand gesucht. Angenommen, die Fahrschule kennt nur diese Angaben: Von denen, die die Theorieprüfung im ersten Versuch bestehen, bestehen 75 % auch die praktische Prüfung im ersten Versuch. 22 % aller Personen fallen bei der ersten Theorieprüfung durch und bestehen die praktische Prüfung im ersten Versuch, 18 % aller fallen bei beiden ersten Versuchen durch. Die beiden Pfadenden unter $\overline{A}$ ergeben $P(\overline{A})=0{,}22+0{,}18=0{,}4$. Damit ist der Weg frei für die Summe am Knoten und die Pfadmultiplikationsregel, vorwärts wie rückwärts. Ist umgekehrt $P(B)=0{,}67$ bekannt und das Pfadende von $A$ nach $B$ mit $0{,}45$, erhalten wir das andere Pfadende zu $B$ durch Subtraktion: $0{,}67-0{,}45=0{,}22$.

Typische Fehler:

- „$P(B)=0{,}75+0{,}55$.“ Stimmt das? Nein. Das ergibt $1{,}3$. Die Werte an den Ästen beziehen sich auf verschiedene Gruppen. Addiert werden die Pfadendwahrscheinlichkeiten, denn sie beziehen sich alle auf die Gesamtheit.
- „Für $P(B)$ werden die beiden Pfadenden multipliziert.“ Stimmt das? Nein. Multipliziert wird entlang eines Pfades, addiert wird über mehrere Pfade.

{% include check-anker.html nummer="3" %}

## Baumdiagramme interpretieren

Häufig liegt eine Situation vor, in der zwei Ereignisse $A$ und $B$ und deren Gegenereignisse auftreten. Bei der Interpretation eines Baumdiagramms müssen wir genau darauf achten, welche Wahrscheinlichkeiten gesucht sind.

### Wahrscheinlichkeiten aus dem Baumdiagramm ablesen

Das vollständige Baumdiagramm der Fahrschule enthält mit den Ereignissen $A$ („besteht die Theorieprüfung im ersten Versuch“) und $B$ („besteht die praktische Prüfung im ersten Versuch“) alle Informationen, um nach weiteren Wahrscheinlichkeiten zu fragen:

{% include baumdiagramm.html
    pa="0.6"
    pba="0.75"
    pbna="0.55"
    titel="Führerscheinprüfungen"
%}

**Ereignisse als Mengen von Pfaden:** Die Ergebnismenge ist $\Omega=\lbrace AB, A\overline{B}, \overline{A}B, \overline{A}\,\overline{B}\rbrace$. Jedes Ereignis besteht aus einem Teil dieser Pfade, zum Beispiel $A=\lbrace AB, A\overline{B}\rbrace$ und $B=\lbrace AB, \overline{A}B\rbrace$. Um eine Wahrscheinlichkeit zu bestimmen, suchen wir die passenden Pfade und addieren ihre Pfadendwahrscheinlichkeiten.

| Text: Die Person … | Symbol | Pfade | Wahrscheinlichkeit |
| --- | --- | --- | --- |
| besteht die Theorieprüfung im ersten Versuch. | $P(A)$ | $AB$, $A\overline{B}$ | $0{,}6$ (erster Ast) |
| besteht die praktische Prüfung im ersten Versuch. | $P(B)$ | $AB$, $\overline{A}B$ | $0{,}67$ |
| besteht beide Prüfungen im ersten Versuch. | $P(A\cap B)$ | $AB$ | $0{,}45$ |
| besteht mindestens eine der beiden Prüfungen im ersten Versuch. | $P(A\cup B)$ | $AB$, $A\overline{B}$, $\overline{A}B$ | $0{,}82$ |
| besteht genau eine der beiden Prüfungen im ersten Versuch. | $P(A\cap\overline{B})+P(\overline{A}\cap B)$ | $A\overline{B}$, $\overline{A}B$ | $0{,}37$ |
| fällt bei beiden ersten Versuchen durch. | $P(\overline{A}\cap\overline{B})$ | $\overline{A}\,\overline{B}$ | $0{,}18$ |

**Schnitt und Vereinigung:** Bei zwei Ereignissen $A$ und $B$ gehört zu jedem „$\cap$-Ereignis“ genau ein Pfad, zu jedem „$\cup$-Ereignis“ genau drei Pfade. Statt drei Pfade zu addieren, können wir auch den fehlenden Pfad abziehen: $P(A\cup B)=1-P(\overline{A}\cap\overline{B})=1-0{,}18=0{,}82$. „Genau eine“ ist „mindestens eine“ ohne „beide“: $P(A\cup B)-P(A\cap B)=0{,}82-0{,}45=0{,}37$.

**Sicheres und unmögliches Ereignis:** $A\cup\overline{A}$ umfasst alle vier Pfade und tritt immer ein, $P(A\cup\overline{A})=1$. $A\cap\overline{A}$ umfasst keinen Pfad und tritt nie ein, $P(A\cap\overline{A})=0$.

**Gegenereignisse in Worten:** $P(\overline{A}\cap B)$ lässt sich als „besteht die Theorieprüfung nicht im ersten Versuch, aber die praktische Prüfung“ lesen oder als „fällt bei der ersten Theorieprüfung durch und besteht die praktische Prüfung im ersten Versuch“. Beide Beschreibungen gehören zum Pfad $\overline{A}B$.

Typische Fehler:

- „Die Wahrscheinlichkeit, die praktische Prüfung im ersten Versuch zu bestehen, beträgt 75 %, denn das steht am Ast zu $B$.“ Stimmt das? Nein. Die $0{,}75$ gilt nur für die Personen, die die Theorieprüfung im ersten Versuch bestanden haben. Die Wahrscheinlichkeiten auf der zweiten Stufe sind im Allgemeinen nicht $P(B)$ und $P(\overline{B})$. Für $P(B)$ werden zwei Pfadenden addiert: $0{,}67$.
- „Wer beide Prüfungen im ersten Versuch besteht, gehört nicht zu ‚Theorie oder Praxis im ersten Versuch bestanden‘.“ Stimmt das? Nein. Das mathematische „oder“ schließt den Fall ein, dass beides zutrifft. Deshalb gehört der Pfad $AB$ zu $A\cup B$.

{% include check-anker.html nummer="4" %}

## Komplexe Baumdiagramme

Bisher war das Baumdiagramm vorgegeben und hatte die Standardform mit zwei Ereignissen und ihren Gegenereignissen. Beschreibt ein Text einen Sachverhalt, müssen wir den Baum selbst aufstellen, und er kann anders aussehen.

### Baumdiagramme aus Sachtexten aufstellen und auswerten

An einer Schule wurden 1200 Schülerinnen und Schüler gefragt, ob und wie sie Lern-Apps nutzen. Sie nutzen eine kostenlose Version (G), eine Bezahlversion (B) oder keine Lern-App (K). Wer eine App nutzt, wurde zusätzlich gefragt, ob er sie vor allem zur Unterhaltung (U) oder zur Prüfungsvorbereitung (V) nutzt. Die Auswertung liefert:

- 240 der 1200 Befragten nutzen keine Lern-App.
- 70 % der Nutzer der kostenlosen Version nutzen sie vor allem zur Prüfungsvorbereitung.
- 12 % aller Befragten nutzen die Bezahlversion vor allem zur Unterhaltung.
- Insgesamt nutzen 27 % aller Befragten eine Lern-App vor allem zur Unterhaltung.

Ein Baumdiagramm ist hier nicht vorgegeben, wir müssen es aus dem Text selbst aufstellen. Es hat auch nicht die Standardform mit zwei Ereignissen $A$ und $B$ und ihren Gegenereignissen. Die Pfadregeln gelten aber genauso.

**Die Struktur des Baums:** Zuerst klären wir, wonach unterschieden wird. Auf der ersten Stufe steht die Art der Nutzung mit drei Ausgängen G, B und K. Auf der zweiten Stufe steht der Zweck mit U und V, allerdings nur nach G und B. Wer keine Lern-App nutzt, wurde nicht nach dem Zweck gefragt. Der Pfad K endet deshalb schon nach der ersten Stufe:

{% include baumdiagramm-allgemein.html baum="G(U V) B(U V) K" breite=420 %}

„Auch nach K müssen die Äste U und V folgen, damit der Baum vollständig ist.“ Stimmt das? Nein. Ein Baumdiagramm bildet nur ab, was im Sachverhalt tatsächlich passiert oder erfasst wird. Für K gibt es keine zweite Stufe.

Andere Sachverhalte führen zu anderen Formen. Nach verschiedenen Ästen kann es mit unterschiedlichen Ausgängen weitergehen, zum Beispiel bei Flugreisen mit „pünktlich“, „verspätet“ und „ausgefallen“, bei Bahnreisen nur mit „pünktlich“ und „verspätet“. Bei Abläufen endet ein Pfad, sobald der Vorgang abgeschlossen ist. Hat eine Fahrprüfung höchstens drei Versuche, tritt nach dem Bestehen (B) niemand mehr an, nur nach dem Nichtbestehen (N) geht es weiter:

{% include baumdiagramm-allgemein.html baum="B N(B N(B N))" breite=420 %}

Bei solchen Abläufen gibt die Zeit die Reihenfolge der Stufen vor. Bei Umfragen wie der zu den Lern-Apps wählen wir die Reihenfolge, in der der Text die Anteile angibt.

**Angaben einordnen:** Der häufigste Fehler beim Aufstellen ist, eine Angabe an die falsche Stelle zu schreiben. Entscheidend ist, worauf sich ein Anteil bezieht:

- **Anteil einer Gruppe** steht am Ast, der aus dieser Gruppe herausführt. „70 % der Nutzer der kostenlosen Version …“ bezieht sich nur auf G und gehört an den Ast von G nach V.
- **Anteil aller mit zwei Merkmalen** ist ein Pfadende. „12 % aller Befragten nutzen die Bezahlversion vor allem zur Unterhaltung“ ist das Pfadende von B → U.
- **Gesamtanteil über mehrere Gruppen** ist eine Summe von Pfadenden. „Insgesamt 27 % … zur Unterhaltung“ steht an keiner einzelnen Stelle, sondern ist die Summe der Pfadenden von G → U und B → U.
- **Absolute Häufigkeiten** teilen wir durch die Gesamtzahl: $\frac{240}{1200}=0{,}2$. Der Wert steht am Ast zu K und ist zugleich das Pfadende, weil der Pfad dort endet.

{% include baumdiagramm-allgemein.html baum="G(U V[0,7]) B(U[|0,12] V) K[0,2|0,2]" breite=480 %}

„‚12 % aller Befragten nutzen die Bezahlversion vor allem zur Unterhaltung‘ gehört an den Ast von B nach U.“ Stimmt das? Nein. Die 12 % beziehen sich auf alle Befragten, nicht nur auf die Nutzer der Bezahlversion. Am Ast von B nach U steht ein anderer Wert, nämlich der Anteil innerhalb der Gruppe B.

**Fehlende Werte bestimmen:** Sind alle Angaben eingetragen, vervollständigen wir den Baum mit den bekannten Regeln. Bei komplexen Bäumen müssen wir dabei fast immer auch rückwärts rechnen:

- Ist ein Pfadende bekannt und ein Ast auf diesem Pfad, erhalten wir den fehlenden Ast durch Division.
- Ist eine Summe von Pfadenden bekannt, erhalten wir ein fehlendes Pfadende durch Subtraktion.
- An jedem Knoten summieren sich die Äste zu 1.

Zur Kontrolle müssen sich am Ende alle Pfadenden zu 1 summieren.

**Auswerten:** Am vollständigen Baum lesen wir Anteile ab wie bei der Standardform: Ein Anteil innerhalb einer Gruppe steht an einem Ast, ein Anteil aller mit zwei Merkmalen an einem Pfadende, ein Gesamtanteil ist eine Summe von Pfadenden.

{% include check-anker.html nummer="5" %}
