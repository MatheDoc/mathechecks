---
layout: module
title: "Lineare Funktionen erklärt – Geradengleichung, Steigung, Anwendungen"
description: "Lineare Funktionen erklärt: Darstellungsformen, Rechnen mit Geradengleichungen und Anwendungen – Schritt für Schritt mit Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: lineare-funktionen
gebiet: analysis
permalink: /lernbereiche/analysis/lineare-funktionen/skript.html
---

# Lineare Funktionen: Darstellungsformen, Rechnen und Anwendungen

## Einführung

Der Fahrradverleih Radwerk verlangt 4 € Grundgebühr und 3 € für jede Stunde. Was kostet ein Ausflug von 5 Stunden?

Du kannst die Kosten Stunde für Stunde aufschreiben:

| Dauer $t$ in Stunden | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| Kosten $K(t)$ in € | $4$ | $7$ | $10$ | $13$ | $16$ |

Mit jeder weiteren Stunde kommen genau 3 € dazu. Für 5 Stunden sind es also 19 €. Schneller geht es mit einer Rechenvorschrift: Die Kosten bestehen aus 3 € je Stunde und den einmaligen 4 €, also

$$K(t)=3t+4$$

Ein Zusammenhang, bei dem die Änderung pro Schritt immer gleich groß ist, heißt **linear**. Jede lineare Funktion hat die Form

$$f(x)=mx+b$$

- $m$ ist die **Steigung**: Um so viel ändert sich der Funktionswert, wenn $x$ um 1 wächst. Beim Radwerk ist $m=3$, der Preis je Stunde.
- $b$ ist der **$y$-Achsenabschnitt**: der Funktionswert an der Stelle $x=0$. Beim Radwerk ist $b=4$, die Grundgebühr.

Trägst du die Wertepaare der Tabelle in ein Koordinatensystem ein, liegen sie auf einer **Geraden**. Sie ist der Graph der Funktion.

{% include graph.html
   funktionen='[{"name":"K(t)", "term":"3*x+4"}]'
   punkte='[{"x":0,"y":4,"text":"(0 | 4)"},{"x":1,"y":7,"text":""},{"x":2,"y":10,"text":""},{"x":3,"y":13,"text":""},{"x":4,"y":16,"text":"(4 | 16)"}]'
   xachse="t in Stunden" yachse="K(t) in €"
   xmin=0 xmax=6 ymin=0 ymax=22
%}

Gleichung, Wertetabelle und Graph beschreiben dieselbe Funktion auf drei Arten. In diesem Lernbereich klärst du zuerst, woran man lineare Zusammenhänge erkennt. Danach wechselst du zwischen den drei Darstellungen und rechnest mit linearen Funktionen: Funktionswerte, Nullstellen und Schnittpunkte. Zum Schluss beschreibst du Sachsituationen wie den Fahrradverleih mit linearen Funktionen und vergleichst zwei Angebote.

## Lineare Zusammenhänge

Nicht alles, was gleichmäßig aussieht, ist linear. Bevor du mit linearen Funktionen arbeitest, lohnt sich ein genauer Blick auf das Kennzeichen.

### Lineare Zusammenhänge erkennen

Das Kennzeichen steckt schon in der Tabelle des Radwerks: Jede weitere Stunde kostet 3 € mehr, egal ob es die erste oder die zehnte ist. Ein Zusammenhang ist linear, wenn **gleiche Schritte in $x$ immer dieselbe Änderung von $y$ bewirken**.

Zum Vergleich ein Angebot, bei dem sich der Preis mit jeder Stunde verdoppelt: 1 €, 2 €, 4 €, 8 €, 16 €. Auch hier steckt eine Regel dahinter, aber die Änderung wird von Schritt zu Schritt größer. Der Graph ist keine Gerade, sondern eine Kurve, die immer steiler wird.

{% include graph.html
   funktionen='[{"name":"3 € je Stunde", "term":"3*x+4"},{"name":"Verdoppeln", "term":"2^x"}]'
   xachse="t in Stunden" yachse="Kosten in €"
   xmin=0 xmax=5 ymin=0 ymax=34
%}

**An der Wertetabelle** prüfst du die Änderungen. Wachsen die $x$-Werte in gleichen Schritten, müssen sich die Funktionswerte immer um denselben Betrag ändern. Sind die Schritte in $x$ verschieden groß, reicht dieser Blick nicht: Teile dann jede Änderung von $y$ durch den zugehörigen Schritt in $x$. Nur wenn stets derselbe Wert herauskommt, ist die Tabelle linear.

„Zu $x=0;\,1;\,2;\,4$ gehören die Werte $3;\,5;\,7;\,9$. Die Werte wachsen immer um 2, also ist das linear.“ Stimmt das? Nein. Der letzte Schritt in $x$ ist doppelt so groß wie die anderen, die Änderung aber nicht. Bei einer linearen Funktion müsste zu $x=4$ der Wert $11$ gehören.

**An der Sachsituation** achtest du auf die Art der Änderung:

- Linear: Je Einheit kommt ein fester Betrag dazu oder geht ab, etwa 3 € je Stunde, 12 Liter am Tag, 80 km in jeder Stunde.
- Nicht linear: Die Änderung hängt vom aktuellen Wert ab (3 % Zinsen auf das jeweilige Kapital, Verdoppeln, Halbieren), es wird quadriert (Flächeninhalt eines Quadrats) oder aufgeteilt (Anteil je Person bei wachsender Personenzahl).

Ein Startwert ändert daran nichts. Die Kosten beim Radwerk sind linear, obwohl schon bei 0 Stunden 4 € anfallen. Auch eine gleichmäßige Abnahme ist linear.

**An der Gleichung** erkennst du eine lineare Funktion daran, dass sie sich in die Form $f(x)=mx+b$ bringen lässt. Die Variable kommt nur in erster Potenz vor, nicht als $x^2$, nicht im Nenner, nicht im Exponenten und nicht unter einer Wurzel. Manchmal ist die Form versteckt: $f(x)=4-2x$ ist $-2x+4$, und $f(x)=2(x+3)$ ist $2x+6$. Auch $f(x)=5$ ist linear, nämlich mit $m=0$.

„Die Werte werden immer größer, also ist der Zusammenhang linear.“ Stimmt das? Nein. Auch beim Verdoppeln werden die Werte immer größer. Entscheidend ist nicht, dass sich etwas ändert, sondern dass die Änderung je Schritt gleich bleibt.

{% include check-anker.html nummer="1" %}

## Darstellungsformen

Jede der drei Darstellungen zeigt $m$ und $b$ auf ihre Weise. Wer sie in einer Darstellung erkennt, kann in jede andere wechseln.

### Graphen und Gleichungen zuordnen

An der Gleichung $f(x)=mx+b$ lässt sich der Verlauf der Geraden ablesen, ohne einen einzigen Wert zu berechnen.

**Der $y$-Achsenabschnitt $b$** legt fest, wo die Gerade die $y$-Achse schneidet: im Punkt $(0 \mid b)$. Bei $b=0$ verläuft sie durch den Ursprung; solche Funktionen $f(x)=mx$ heißen proportional.

**Die Steigung $m$** legt die Richtung und die Steilheit fest:

- $m>0$: Die Gerade steigt von links nach rechts.
- $m<0$: Die Gerade fällt von links nach rechts.
- $m=0$: Die Gerade verläuft waagerecht, die Funktion $f(x)=b$ ist konstant.
- Je größer der Betrag von $m$, desto steiler die Gerade. $f(x)=-4x$ ist steiler als $g(x)=3x$.

Sichtbar wird die Steigung im **Steigungsdreieck**: Gehst du von einem Punkt der Geraden 1 Einheit nach rechts, musst du $m$ Einheiten nach oben gehen (bei negativem $m$ nach unten), um wieder auf der Geraden zu landen. So lässt sich eine Gerade auch zeichnen: den Punkt $(0 \mid b)$ markieren, ein Steigungsdreieck anlegen, die beiden Punkte verbinden.

Probiere es aus. Stelle im Widget $m=2$ und $b=1$ ein. Verändere dann nur $b$: Was geschieht mit der Geraden? Stelle $b$ zurück und verändere nur $m$: Wann fällt die Gerade, und was passiert bei $m=0$? Beobachte auch, um wie viel die Werte in der Tabelle von Zeile zu Zeile wachsen.

{% include widgets/widget-lineare-funktionen.html %}

Eine Änderung von $b$ verschiebt die Gerade nach oben oder unten, ihre Richtung bleibt gleich. Eine Änderung von $m$ dreht die Gerade um den Punkt $(0 \mid b)$. In der Tabelle wachsen die Werte von Zeile zu Zeile um $m$.

Beim Zuordnen mehrerer Graphen hilft eine feste Reihenfolge: zuerst über $b$ die Kandidaten eingrenzen, dann über das Vorzeichen von $m$, zuletzt über die Steilheit.

„Zu $f(x)=3x-2$ gehört die Gerade, die die $y$-Achse bei $3$ schneidet.“ Stimmt das? Nein, hier sind $m$ und $b$ vertauscht. Die Zahl vor dem $x$ ist die Steigung, die Zahl ohne $x$ der $y$-Achsenabschnitt. Die Gerade schneidet die $y$-Achse bei $-2$.

{% include check-anker.html nummer="2" %}

### Gleichung aus dem Graphen bestimmen

Ist die Gerade gegeben, liest du $b$ und $m$ ab und setzt sie in $f(x)=mx+b$ ein.

**Der $y$-Achsenabschnitt** ist die Stelle, an der die Gerade die $y$-Achse schneidet.

**Die Steigung** liest du an einem Steigungsdreieck ab. Es muss nicht 1 Einheit breit sein. Wähle zwei Punkte der Geraden, die genau auf Gitterpunkten liegen, und bestimme, wie weit du nach rechts gehst ($\Delta x$) und wie weit nach oben oder unten ($\Delta y$). Dann ist

$$m=\frac{\Delta y}{\Delta x}$$

Geht es nach unten, ist $\Delta y$ negativ und damit auch $m$.

Ein breiteres Dreieck ist nötig, wenn die Gerade nach 1 Einheit keinen Gitterpunkt trifft. Die folgende Gerade schneidet die $y$-Achse bei $1$. Erst 4 Einheiten weiter rechts trifft sie wieder einen Gitterpunkt, und zwar 3 Einheiten höher. Die Steigung ist $m=\frac{3}{4}=0{,}75$, die Gleichung $f(x)=0{,}75x+1$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.75*x+1"}]'
   punkte='[{"x":0,"y":1,"text":"(0 | 1)"},{"x":4,"y":4,"text":"(4 | 4)"}]'
   xmin=-2 xmax=6 ymin=-1 ymax=6 xdtick=1 ydtick=1
%}

Die Größe des Dreiecks spielt keine Rolle: Von $(0 \mid 1)$ bis $(8 \mid 7)$ ergibt sich $\frac{6}{8}$, also dieselbe Steigung. Ein größeres Dreieck liest sich oft genauer ab.

Typische Fehler:

- $\Delta x$ und $\Delta y$ vertauscht: 4 nach rechts und 3 nach oben ergibt $\frac{3}{4}$, nicht $\frac{4}{3}$. Die Änderung in $y$-Richtung steht im Zähler.
- Vorzeichen vergessen: Eine fallende Gerade hat eine negative Steigung.
- $b$ an der $x$-Achse abgelesen: Der Schnittpunkt mit der $x$-Achse ist die Nullstelle, nicht der $y$-Achsenabschnitt.

Zur Kontrolle setzt du einen weiteren abgelesenen Punkt in die Gleichung ein. Für $(4 \mid 4)$ ergibt $0{,}75\cdot 4+1$ tatsächlich $4$.

{% include check-anker.html nummer="3" %}

### Wertetabelle und Gleichung

Eine Wertetabelle listet zu ausgewählten $x$-Werten die Funktionswerte auf. Zwischen Tabelle und Gleichung kannst du in beide Richtungen wechseln.

**Von der Gleichung zur Tabelle.** Du setzt jeden $x$-Wert in die Gleichung ein. Schneller geht es mit dem Muster der linearen Tabelle: Wächst $x$ von Spalte zu Spalte um 1, ändert sich der Funktionswert jedes Mal um die Steigung $m$. Nach dem ersten Wert gewinnst du die übrigen also durch fortgesetztes Addieren von $m$. Wächst $x$ in größeren Schritten, ändert sich der Funktionswert um das entsprechende Vielfache: Beim Radwerk mit $K(t)=3t+4$ sind es bei Schrittweite 2 jeweils 6 €.

**Von der Tabelle zur Gleichung.** Jetzt liest du $m$ und $b$ aus der Tabelle:

- Die Steigung ist die Änderung des Funktionswerts geteilt durch die Schrittweite in $x$. Wachsen die Werte bei Schrittweite 2 jeweils um 6, ist $m=3$.
- Der $y$-Achsenabschnitt steht in der Spalte $x=0$. Fehlt diese Spalte, rechnest du von einem bekannten Wertepaar schrittweise zurück oder setzt es in $y=mx+b$ ein.

Dasselbe Muster füllt auch Lücken: Kennst du zwei Werte der Tabelle, kennst du die Änderung je Schritt und damit alle übrigen Werte.

Typische Fehler:

- Vorzeichen beim Einsetzen negativer $x$-Werte: Für $f(x)=-2x+3$ ist $f(-2)=-2\cdot(-2)+3=7$ und nicht $-1$, denn Minus mal Minus ergibt Plus. Der Fehler fällt auf, wenn du das Muster prüfst: Die Werte müssen sich von Spalte zu Spalte um $-2$ ändern.
- Schrittweite übersehen: Wachsen die Werte bei Schrittweite 2 um 6, ist die Steigung 3 und nicht 6.
- Ersten Tabellenwert als $b$ genommen: Der $y$-Achsenabschnitt gehört zu $x=0$, nicht zur ersten Spalte.

{% include check-anker.html nummer="4" %}

### Gleichung aus zwei Punkten

Durch zwei verschiedene Punkte verläuft genau eine Gerade. Zwei Punkte $P_1(x_1 \mid y_1)$ und $P_2(x_2 \mid y_2)$ legen deshalb die Gleichung fest, auch ohne Zeichnung.

**Schritt 1: Steigung.** Die beiden Punkte sind die Ecken eines Steigungsdreiecks. Seine Breite ist $x_2-x_1$, seine Höhe $y_2-y_1$:

$$m=\frac{y_2-y_1}{x_2-x_1}$$

**Schritt 2: $y$-Achsenabschnitt.** Jeder Punkt der Geraden erfüllt die Gleichung $y=mx+b$. Setzt du $m$ und die Koordinaten eines der beiden Punkte ein, bleibt $b$ als einzige Unbekannte. Welchen Punkt du nimmst, ist gleich.

**Schritt 3: Gleichung.** $m$ und $b$ in $f(x)=mx+b$ einsetzen. Zur Kontrolle dient der Punkt, den du in Schritt 2 nicht benutzt hast: Er muss die Gleichung ebenfalls erfüllen.

Sind statt zweier Punkte ein Punkt und die Steigung gegeben, entfällt Schritt 1.

Typische Fehler:

- Verschiedene Reihenfolge in Zähler und Nenner: $\frac{y_2-y_1}{x_1-x_2}$ liefert die Steigung mit falschem Vorzeichen. Oben und unten muss derselbe Punkt vorn stehen.
- Vorzeichen bei negativen Koordinaten: $4-(-2)$ ist $6$, nicht $2$.
- $x$ und $y$ vertauscht: Im Zähler stehen die $y$-Werte.

**Sonderfälle:** Haben beide Punkte denselben $y$-Wert, ist $m=0$ und die Funktion konstant. Haben beide Punkte denselben $x$-Wert, etwa $(2 \mid 3)$ und $(2 \mid 7)$, müsste man durch $0$ teilen. Die Punkte liegen senkrecht übereinander, und eine senkrechte Gerade ist kein Graph einer Funktion.

{% include check-anker.html nummer="5" %}

## Rechnen mit linearen Funktionen

Ist die Gleichung bekannt, lassen sich alle Fragen an die Funktion durch Einsetzen oder durch das Lösen einer linearen Gleichung beantworten.

### Funktionswerte, Stellen und Punktprobe

Drei Fragen kommen immer wieder vor. Am Radwerk mit $K(t)=3t+4$ lauten sie so:

**Was kostet eine Ausleihe von 6 Stunden?** Gegeben ist die Stelle, gesucht der Funktionswert. Du setzt ein: $K(6)=22$.

**Wie lange kann man für 25 € fahren?** Gegeben ist der Funktionswert, gesucht die Stelle. Jetzt wird nicht eingesetzt, sondern eine Gleichung gelöst: $3t+4=25$ führt auf $t=7$. Allgemein setzt du $mx+b$ gleich dem gegebenen Wert und löst nach $x$ auf, erst die Zahl ohne $x$ auf die andere Seite bringen, dann durch $m$ teilen.

**Ein Kunde hat für 6 Stunden 20 € bezahlt. Passt das zum Tarif?** Das ist eine **Punktprobe**: Liegt der Punkt $P(6 \mid 20)$ auf dem Graphen? Du berechnest den Funktionswert an der Stelle $6$ und vergleichst ihn mit der $y$-Koordinate des Punktes. Wegen $K(6)=22$ und $20<22$ liegt $P$ unterhalb des Graphen: Der Kunde hat weniger bezahlt, als der Tarif vorsieht.

Für einen Punkt $P(x_0 \mid y_0)$ gilt allgemein:

- $y_0=f(x_0)$: $P$ liegt auf dem Graphen.
- $y_0>f(x_0)$: $P$ liegt oberhalb des Graphen.
- $y_0<f(x_0)$: $P$ liegt unterhalb des Graphen.

Der häufigste Fehler ist die Verwechslung der beiden ersten Fragen. Lies deshalb genau, was gegeben ist: $f(4)$ verlangt, $4$ für $x$ einzusetzen. „$f(x)=4$“ verlangt dagegen, die Stelle zu finden, an der der Funktionswert $4$ beträgt.

Bei der Punktprobe wird immer die $x$-Koordinate eingesetzt und das Ergebnis mit der $y$-Koordinate verglichen, nicht umgekehrt.

{% include check-anker.html nummer="6" %}

### Nullstellen, Achsenschnittpunkte und Vorzeichen

Wer beim Radwerk öfter fährt, kann eine Guthabenkarte mit 24 € aufladen. Für jede Stunde werden 3 € abgebucht. Das Guthaben nach $t$ Stunden ist $G(t)=-3t+24$. Wann ist die Karte leer?

Gesucht ist die Stelle, an der der Funktionswert $0$ ist. Sie heißt **Nullstelle**. Du erhältst sie mit dem Ansatz $f(x)=0$, hier $-3t+24=0$, also $t=8$. Die Nullstelle ist ein Sonderfall der Frage nach der Stelle zu einem gegebenen Funktionswert.

Am Graphen ist die Nullstelle die Stelle, an der die Gerade die $x$-Achse schneidet. Zusammen mit dem $y$-Achsenabschnitt ergeben sich die beiden **Achsenschnittpunkte**:

- Schnittpunkt mit der $x$-Achse: $N(x_0 \mid 0)$ mit der Nullstelle $x_0$. Bei der Guthabenkarte $N(8 \mid 0)$.
- Schnittpunkt mit der $y$-Achse: $S_y(0 \mid b)$. Bei der Guthabenkarte $S_y(0 \mid 24)$, das Startguthaben.

Mit diesen beiden Punkten lässt sich die Gerade schnell zeichnen.

{% include graph.html
   funktionen='[{"name":"G(t)", "term":"-3*x+24"}]'
   punkte='[{"x":0,"y":24,"text":"S_y(0 | 24)"},{"x":8,"y":0,"text":"N(8 | 0)"}]'
   xachse="t in Stunden" yachse="G(t) in €"
   xmin=-1 xmax=11 ymin=-8 ymax=28
%}

**Vorzeichenbereiche.** Eine Gerade mit $m\neq 0$ wechselt an der Nullstelle die Seite der $x$-Achse, und nur dort. Links und rechts der Nullstelle haben die Funktionswerte deshalb jeweils ein einheitliches Vorzeichen:

| Steigung | für $x<x_0$ | für $x>x_0$ |
|---|---|---|
| $m>0$ (steigend) | $f(x)<0$ | $f(x)>0$ |
| $m<0$ (fallend) | $f(x)>0$ | $f(x)<0$ |

Auswendig lernen musst du die Tabelle nicht. Eine steigende Gerade kommt von unten und geht nach oben, eine fallende umgekehrt. Im Zweifel setzt du einen Wert links der Nullstelle ein. Bei der Guthabenkarte ist das Guthaben vor $t=8$ positiv. Danach wäre es rechnerisch negativ, was im Sachzusammenhang keinen Sinn ergibt: Das Modell gilt nur für $0\le t\le 8$.

„Die Nullstelle von $f(x)=2x-6$ ist $-6$.“ Stimmt das? Nein, $-6$ ist der $y$-Achsenabschnitt. Für die Nullstelle muss $2x-6=0$ gelöst werden, das ergibt $x_0=3$.

**Sonderfall $m=0$:** Eine konstante Funktion $f(x)=b$ mit $b\neq 0$ hat keine Nullstelle. Ihr Graph verläuft parallel zur $x$-Achse.

{% include check-anker.html nummer="7" %}

### Schnittpunkte zweier Geraden

Im Schnittpunkt zweier Geraden haben beide Funktionen an derselben Stelle denselben Funktionswert. Daraus folgt der Ansatz: die Funktionsterme **gleichsetzen**.

$$f(x)=g(x)$$

Die Lösung dieser Gleichung ist die Schnittstelle $x_S$. Die $y$-Koordinate erhältst du, indem du $x_S$ in eine der beiden Gleichungen einsetzt. Setzt du zur Kontrolle auch in die andere ein, muss derselbe Wert herauskommen.

Was schätzt du: Wie viele Schnittpunkte können zwei Geraden haben?

Das hängt von den Steigungen ab:

- **Verschiedene Steigungen:** genau ein Schnittpunkt.
- **Gleiche Steigung, verschiedene $y$-Achsenabschnitte:** Die Geraden sind parallel und haben keinen Schnittpunkt. Beim Gleichsetzen fällt $x$ heraus und es bleibt eine falsche Aussage, etwa bei $f(x)=2x+1$ und $g(x)=2x-3$ die Aussage $1=-3$.
- **Gleiche Steigung, gleicher $y$-Achsenabschnitt:** Die Geraden sind identisch.

Ein Blick auf die Steigungen vor dem Rechnen zeigt also schon, ob es einen Schnittpunkt gibt.

**Vergleichsbereiche.** Am Schnittpunkt wechseln die Geraden ihre Reihenfolge: Die eine liegt links der Schnittstelle oben, die andere rechts. Welche wo oben liegt, findest du auf zwei Wegen heraus:

- Einen einfachen Wert links oder rechts der Schnittstelle in beide Terme einsetzen und vergleichen.
- Die Steigungen vergleichen: Die Gerade mit der größeren Steigung liegt rechts der Schnittstelle oben und links davon unten.

Bei parallelen Geraden gibt es keinen Wechsel. Die Gerade mit dem größeren $y$-Achsenabschnitt liegt überall oben.

Typische Fehler:

- Nur die Schnittstelle angegeben: Ein Schnittpunkt hat zwei Koordinaten, $S(x_S \mid y_S)$.
- Beim Sortieren der Gleichung das Vorzeichen vergessen: Aus $x+1=-2x+7$ wird nach Addition von $2x$ die Gleichung $3x+1=7$, nicht $-x+1=7$.

{% include check-anker.html nummer="8" %}

## Anwendungen

Viele Zusammenhänge im Alltag lassen sich durch lineare Funktionen beschreiben. Die Rechenverfahren bleiben dieselben, neu ist die Übersetzung zwischen Text und Gleichung.

### Sachsituationen modellieren

Ein Zusammenhang ist linear, wenn sich eine Größe gleichmäßig ändert: 3 € je Stunde, 15 Liter je Minute, 2 cm je Woche. In der Gleichung $f(x)=mx+b$ haben beide Parameter dann eine feste Bedeutung:

- $m$ ist die **Änderungsrate**, also die Änderung je Einheit von $x$. Nimmt die Größe ab, ist $m$ negativ.
- $b$ ist der **Startwert**, der Wert bei $x=0$.

| Situation | Steigung $m$ | $y$-Achsenabschnitt $b$ |
|---|---|---|
| Radwerk: 4 € Grundgebühr, 3 € je Stunde | $3$ (Preis je Stunde) | $4$ (Grundgebühr) |
| Guthabenkarte: 24 € Startguthaben, 3 € Abbuchung je Stunde | $-3$ (Abbuchung je Stunde) | $24$ (Startguthaben) |

Bevor du rechnest, kläre, wofür $x$ und der Funktionswert stehen und in welchen Einheiten sie gemessen werden. Danach gibt es zwei Wege zur Gleichung:

**Startwert und Änderungsrate stehen im Text.** Dann liest du $b$ und $m$ direkt ab, wie beim Radwerk.

**Zwei Wertepaare sind bekannt.** Bei einem anderen Verleih kennt man nur zwei Rechnungen: 2 Stunden kosten 11 €, 6 Stunden kosten 19 €. Das sind die Punkte $(2 \mid 11)$ und $(6 \mid 19)$, und aus zwei Punkten ergibt sich die Gleichung über die Steigungsformel. Hier kosten 4 zusätzliche Stunden 8 € mehr, also 2 € je Stunde; die Grundgebühr beträgt dann 7 €.

Mit der Gleichung beantwortest du die Fragen zur Situation. Welche Rechnung nötig ist, hängt davon ab, was gesucht ist:

- Wert zu einem gegebenen $x$ („Was kosten 5 Stunden?“): einsetzen.
- $x$ zu einem gegebenen Wert („Wie lange reicht das Geld?“): Gleichung lösen.
- Zeitpunkt, an dem eine Größe aufgebraucht ist („Wann ist die Karte leer?“): Nullstelle.

Jedes Ergebnis gehört mit Einheit in einen Antwortsatz. Prüfe dabei, ob es zur Situation passt: Eine negative Ausleihdauer oder ein negatives Guthaben zeigt, dass das Modell dort nicht mehr gilt.

„Ein Tank enthält 200 Liter und verliert 15 Liter je Stunde, also $V(t)=15t+200$.“ Stimmt das? Nein. Der Inhalt nimmt ab, die Änderungsrate ist negativ: $V(t)=-15t+200$.

{% include check-anker.html nummer="9" %}

### Zwei Zusammenhänge vergleichen

Neben dem Radwerk gibt es die Velo-Station. Sie verlangt 10 € Grundgebühr, aber nur 1,50 € je Stunde. Welcher Verleih ist günstiger?

Was schätzt du, bevor du rechnest?

Eine pauschale Antwort gibt es nicht, es kommt auf die Dauer an. Für kurze Ausflüge zählt die niedrige Grundgebühr des Radwerks, für lange der niedrige Stundenpreis der Velo-Station. Irgendwo dazwischen kosten beide gleich viel.

Die beiden Angebote sind zwei lineare Funktionen:

$$K_R(t)=3t+4 \qquad K_V(t)=1{,}5t+10$$

Die Dauer, bei der beide gleich teuer sind, ist die Schnittstelle der beiden Graphen. Du findest sie durch Gleichsetzen der Terme. Hier ergibt sich $t=4$: Bei 4 Stunden kosten beide Verleihe 16 €.

{% include graph.html
   funktionen='[{"name":"Radwerk", "term":"3*x+4"},{"name":"Velo-Station", "term":"1.5*x+10"}]'
   punkte='[{"x":4,"y":16,"text":"(4 | 16)"}]'
   xachse="t in Stunden" yachse="Kosten in €"
   xmin=0 xmax=8 ymin=0 ymax=30
%}

Links und rechts dieser Stelle ist jeweils ein Angebot günstiger. Welches, zeigt ein Testwert: Für 2 Stunden verlangt das Radwerk 10 €, die Velo-Station 13 €. Bis zu 4 Stunden ist also das Radwerk günstiger, darüber die Velo-Station. Am Graphen ist das günstigere Angebot die Gerade, die unten liegt.

Das Vorgehen ist immer gleich:

1. Für jedes Angebot die Gleichung aufstellen.
2. Die Terme gleichsetzen und die Stelle gleicher Werte berechnen.
3. Mit einem Testwert oder über die Steigungen entscheiden, welches Angebot auf welcher Seite vorn liegt.
4. Das Ergebnis im Sachzusammenhang formulieren.

Achte auf die Fragestellung. „Günstiger“ meint den kleineren Funktionswert. Geht es dagegen um Füllmengen oder Einnahmen, ist meist der größere Wert der bessere.

„Die Velo-Station ist immer teurer, weil ihre Grundgebühr höher ist.“ Stimmt das? Nein. Die höhere Grundgebühr wird durch den niedrigeren Stundenpreis ausgeglichen, sobald die Ausleihe länger als 4 Stunden dauert.

Haben zwei Angebote denselben Preis je Einheit, sind die Geraden parallel. Dann ist das Angebot mit der niedrigeren Grundgebühr immer günstiger.

{% include check-anker.html nummer="10" %}
