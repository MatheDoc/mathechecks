---
layout: module
title: "Quadratische Funktionen erklärt – Parabel, Scheitelpunkt, Nullstellen, Anwendungen"
description: "Quadratische Funktionen erklärt: quadratische Zusammenhänge erkennen, Darstellungsformen, Nullstellen mit und ohne pq-Formel, Schnittpunkte, Gleichungen aufstellen und Optimierung – Schritt für Schritt mit Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: quadratische-funktionen
gebiet: analysis
permalink: /lernbereiche/analysis/quadratische-funktionen/skript.html
---

# Quadratische Funktionen: Parabeln, Nullstellen und Anwendungen

## Einführung

In der Fahrschule lernt man eine Faustformel für den Bremsweg eines Autos: Geschwindigkeit in km/h durch 10 teilen und das Ergebnis mit sich selbst malnehmen. Bei 50 km/h ergibt das $5\cdot 5=25$, also 25 m Bremsweg. Wie lang ist der Bremsweg bei 100 km/h? Doppelt so lang?

Die Faustformel als Funktion des Tempos $v$:

$$s(v)=\left(\frac{v}{10}\right)^2=0{,}01v^2$$

| Geschwindigkeit $v$ in km/h | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| Bremsweg $s(v)$ in m | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ |

Bei 100 km/h sind es $10\cdot 10=100$ m, also nicht doppelt, sondern **viermal** so viel wie bei 50 km/h. Doppelte Geschwindigkeit bedeutet vierfachen Bremsweg, dreifache Geschwindigkeit neunfachen. Der Grund: Die Geschwindigkeit wird quadriert. Ein solcher Zusammenhang heißt **quadratisch**.

Jede quadratische Funktion lässt sich in die **Normalform** bringen:

$$f(x)=ax^2+bx+c \qquad \text{mit } a\neq 0$$

- $a$ ist der **Öffnungsfaktor**, der Faktor vor $x^2$. Bei der Faustformel ist $a=0{,}01$.
- $b$ ist der Faktor vor $x$, $c$ der Summand ohne $x$. Bei der Faustformel sind beide $0$.

Wichtig ist nur $a\neq 0$, sonst fällt $x^2$ weg und die Funktion ist linear. Ein Beispiel mit allen drei Gliedern liefert der **Anhalteweg**: Bevor man bremst, fährt man während der Reaktionszeit noch ungebremst weiter, nach Faustformel $\frac{v}{10}\cdot 3$ Meter. Der Anhalteweg ist Reaktionsweg plus Bremsweg:

$$A(v)=0{,}01v^2+0{,}3v$$

Bei 50 km/h sind das 40 m, bei 100 km/h 130 m.

Der Graph einer quadratischen Funktion heißt **Parabel**. Die einfachste ist die **Normalparabel** mit $f(x)=x^2$. Ihr tiefster Punkt liegt im Ursprung, und sie ist symmetrisch zur $y$-Achse. Jede Parabel hat einen solchen tiefsten oder höchsten Punkt, den **Scheitelpunkt**, und ist symmetrisch zur senkrechten Geraden durch ihn.

{% include graph.html
   funktionen='[{"name":"s(v) Bremsweg", "term":"0.01*x^2"},{"name":"A(v) Anhalteweg", "term":"0.01*x^2+0.3*x"}]'
   punkte='[{"x":50,"y":25,"text":"(50 | 25)"},{"x":100,"y":100,"text":"(100 | 100)"}]'
   xachse="v in km/h" yachse="Weg in m"
   xmin=0 xmax=110 ymin=0 ymax=150
%}

Im Sachzusammenhang zählen nur Geschwindigkeiten ab 0, deshalb ist nur der rechte Ast der Parabel zu sehen. In diesem Lernbereich klärst du zuerst, woran man quadratische Zusammenhänge erkennt. Danach lernst du drei Darstellungsformen der Gleichung kennen, berechnest Nullstellen mit und ohne pq-Formel und rechnest mit Funktionswerten, Schnittpunkten und dem Scheitelpunkt. Zum Schluss stellst du Gleichungen auf und beschreibst Bögen, Flugbahnen und Optimierungsfragen mit quadratischen Funktionen.

## Quadratische Zusammenhänge

Nicht jede Kurve ist eine Parabel. Bevor du mit quadratischen Funktionen arbeitest, lohnt sich ein genauer Blick auf ihr Kennzeichen.

### Quadratische Zusammenhänge erkennen

Bei einer linearen Funktion ändert sich der Funktionswert in gleichen Schritten immer um denselben Betrag. Bei der Bremsweg-Faustformel $s(v)=0{,}01v^2$ ist das nicht so. Rechne in der Wertetabelle von Spalte zu Spalte die Änderungen aus:

| $v$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
|---|---|---|---|---|---|---|
| $s(v)$ | $0$ | $1$ | $4$ | $9$ | $16$ | $25$ |
| erste Differenzen | | $1$ | $3$ | $5$ | $7$ | $9$ |
| zweite Differenzen | | | $2$ | $2$ | $2$ | $2$ |

Die Änderungen (erste Differenzen) wachsen, aber sie wachsen gleichmäßig: Die Differenzen der Differenzen (zweite Differenzen) sind konstant. Das ist das Kennzeichen quadratischer Funktionen.

**An der Wertetabelle** prüfst du deshalb bei gleichen Schritten in $x$:

- Erste Differenzen konstant: linear.
- Erste Differenzen nicht konstant, zweite Differenzen konstant: quadratisch.
- Auch die zweiten Differenzen schwanken: weder linear noch quadratisch, etwa beim Verdoppeln ($1;\,2;\,4;\,8;\,16$) oder bei $x^3$.

Das gilt auch, wenn die $x$-Werte in Zweier- oder Zehnerschritten wachsen. Die Schritte müssen nur gleich groß sein.

„In der Tabelle $1;\,4;\,9;\,16;\,26$ wachsen die Werte immer stärker, also ist sie quadratisch.“ Stimmt das? Nein. Die ersten Differenzen sind $3;\,5;\,7;\,10$, die zweiten $2;\,2;\,3$. Ein einziger abweichender Wert genügt, und die Tabelle gehört zu keiner quadratischen Funktion. Bei $25$ statt $26$ wäre sie quadratisch.

**An der Sachsituation** erkennst du quadratische Zusammenhänge an zwei typischen Mustern:

- Eine Größe wird quadriert: Flächeninhalt eines Quadrats oder Kreises, Bremsweg, Fallstrecke eines Steins.
- Zwei Größen, die beide linear von $x$ abhängen, werden multipliziert. Ein Rechteck mit 20 cm Umfang und der Seitenlänge $x$ hat die zweite Seite $10-x$ und den Flächeninhalt $x(10-x)$. Ein Kino, das bei steigendem Preis weniger Karten verkauft, hat die Einnahmen Preis mal Kartenzahl.

Der Umfang eines Quadrats ist dagegen linear, das Volumen eines Würfels ($x^3$) und alles, was sich prozentual oder durch Verdoppeln ändert, weder linear noch quadratisch.

**Am Funktionsterm** zählt die höchste Potenz von $x$, nachdem alle Klammern ausmultipliziert sind. Ist es $x^2$, ist die Funktion quadratisch. Manche Terme verstecken das:

- $f(x)=(2x-1)(x+3)$ ist quadratisch, denn $2x\cdot x$ ergibt $2x^2$.
- $f(x)=(x+3)^2-x^2$ ist linear. Ausmultipliziert ist $(x+3)^2=x^2+6x+9$, und $x^2$ hebt sich weg: $f(x)=6x+9$.
- $f(x)=\frac{4}{x^2}$ ist nicht quadratisch, denn $x$ steht im Nenner. Auch $2^x$ (Variable im Exponenten) und $x^3$ sind nicht quadratisch.

„$f(x)=3x(x-2)-3x^2$ enthält $x^2$, also ist $f$ quadratisch.“ Stimmt das? Nein. Ausmultipliziert ergibt sich $3x^2-6x-3x^2=-6x$. Die Funktion ist linear.

{% include check-anker.html nummer="1" %}

## Darstellungsformen

Eine quadratische Funktion lässt sich auf drei Arten aufschreiben. Jede Form zeigt eine andere Eigenschaft der Parabel auf einen Blick.

### Graphen und Gleichungen zuordnen

Die Normalparabel $y=x^2$ ist der Ausgangspunkt. Alle anderen Parabeln entstehen aus ihr durch Strecken, Spiegeln und Verschieben.

**Der Öffnungsfaktor $a$** steht in jeder Darstellungsform vorn und bestimmt die Form:

- $a>0$: Die Parabel ist nach oben geöffnet, der Scheitelpunkt ist ihr tiefster Punkt.
- $a<0$: Die Parabel ist nach unten geöffnet, der Scheitelpunkt ist ihr höchster Punkt.
- $\lvert a\rvert> 1$: Die Parabel ist schmaler als die Normalparabel, $\lvert a\rvert< 1$: breiter.

Die drei Darstellungsformen unterscheiden sich darin, was du neben $a$ direkt ablesen kannst:

| Form | Gleichung | direkt ablesbar |
|---|---|---|
| Normalform | $f(x)=ax^2+bx+c$ | $y$-Achsenabschnitt $c$, denn $f(0)=c$ |
| Scheitelpunktform | $f(x)=a(x-d)^2+e$ | Scheitelpunkt $S(d \mid e)$ |
| faktorisierte Form | $f(x)=a(x-x_1)(x-x_2)$ | Nullstellen $x_1$ und $x_2$ |

Probiere die Normalform im Widget aus. Stelle $b=0$ und $c=0$ ein und verändere $a$: Wann wird die Parabel schmaler als die gestrichelte Normalparabel, wann breiter, wann kippt sie nach unten? Verändere dann $c$, danach $b$. Was geschieht jeweils mit dem Scheitelpunkt?

{% include widgets/widget-quadratische-funktionen.html id="qf-normalform" form="nf" a=1 b=0 c=0 normalparabel="true" %}

Eine Änderung von $c$ verschiebt die Parabel nach oben oder unten, ihre Form bleibt gleich. Eine Änderung von $b$ verschiebt den Scheitelpunkt schräg, er wandert auf einer Kurve. Deshalb lässt sich $b$ am Graphen kaum ablesen. Das ist der Grund für die beiden anderen Formen.

**In der Scheitelpunktform** $f(x)=a(x-d)^2+e$ geben $d$ und $e$ die Verschiebung der Parabel an: $d$ nach rechts, $e$ nach oben. Achte auf das Minuszeichen in der Klammer. $f(x)=(x-2)^2+1$ hat den Scheitelpunkt $S(2 \mid 1)$, $g(x)=(x+2)^2+1$ dagegen $S(-2 \mid 1)$, denn $x+2=x-(-2)$.

**In der faktorisierten Form** $f(x)=a(x-x_1)(x-x_2)$ stehen die Nullstellen in den Klammern, ebenfalls mit umgekehrtem Vorzeichen: $f(x)=0{,}5(x+1)(x-3)$ hat die Nullstellen $-1$ und $3$. Diese Form gibt es nur für Parabeln, die die $x$-Achse schneiden oder berühren.

Beim Zuordnen mehrerer Graphen hilft eine feste Reihenfolge: zuerst die Öffnung über das Vorzeichen von $a$, dann je nach Form Scheitelpunkt, Nullstellen oder $y$-Achsenabschnitt, zuletzt bei Bedarf die Breite.

„$f(x)=-(x-3)^2+2$ hat den Scheitelpunkt $S(-3 \mid 2)$.“ Stimmt das? Nein. In der Klammer steht $x-3$, also ist $d=3$ und $S(3 \mid 2)$. Das Minus vor der Klammer gehört zu $a=-1$: Die Parabel ist nach unten geöffnet.

{% include check-anker.html nummer="2" %}

### Gleichung aus dem Graphen bestimmen

Liegt der Graph vor, wählst du die Darstellungsform, deren Werte du ablesen kannst: den Scheitelpunkt für die Scheitelpunktform, die Nullstellen für die faktorisierte Form. Offen bleibt in beiden Fällen der Öffnungsfaktor $a$.

**Scheitelpunktform.** Du liest den Scheitelpunkt $S(d \mid e)$ ab und setzt an: $f(x)=a(x-d)^2+e$. Für $a$ gibt es eine schnelle Regel: Gehst du vom Scheitelpunkt eine Einheit nach rechts, steigt die Parabel um $a$ (bei negativem $a$ fällt sie). Denn an der Stelle $d+1$ ist $(x-d)^2=1$ und damit $f(d+1)=a+e$. Bei der Normalparabel ist es genau 1 Einheit.

Probiere es im Widget mit der Scheitelpunktform aus. Stelle $a=1$, $d=2$ und $e=-3$ ein. Verändere $d$ und $e$: Wohin wandert die Parabel? Wie sieht die Gleichung aus, wenn $d$ negativ wird? Verändere dann $a$ und beobachte, um wie viel die Parabel eine Einheit rechts vom Scheitelpunkt steigt oder fällt.

{% include widgets/widget-quadratische-funktionen.html id="qf-scheitelpunktform" form="spf" a=1 d=2 e=-3 %}

$d$ verschiebt die Parabel nach links oder rechts, $e$ nach oben oder unten; der Scheitelpunkt ist immer $S(d \mid e)$. Bei negativem $d$ entsteht in der Gleichung ein Plus in der Klammer.

Liegt eine Einheit neben dem Scheitelpunkt kein Gitterpunkt, nimmst du einen anderen gut ablesbaren Punkt $P(x_P \mid y_P)$, setzt ihn in den Ansatz ein und löst nach $a$ auf. Bei $S(1 \mid 4)$ und $P(3 \mid 2)$ etwa ergibt $a\cdot(3-1)^2+4=2$ die Gleichung $4a=-2$, also $a=-0{,}5$. Zwei Einheiten neben dem Scheitelpunkt ändert sich der Funktionswert um $4a$, drei Einheiten daneben um $9a$.

**Faktorisierte Form.** Du liest die Nullstellen $x_1$ und $x_2$ ab, setzt $f(x)=a(x-x_1)(x-x_2)$ an und bestimmst $a$ ebenfalls über einen weiteren Punkt, am einfachsten über den Scheitelpunkt oder den Schnittpunkt mit der $y$-Achse.

Typische Fehler:

- Vorzeichen in der Klammer: Scheitelpunkt bei $x=-3$ ergibt $(x+3)^2$, Nullstelle bei $x=-1$ ergibt den Faktor $(x+1)$.
- $a$ vergessen: Nicht jede Parabel ist so breit wie die Normalparabel. Ohne Kontrolle eines weiteren Punkts ist $a=1$ nur geraten.
- Ein schmaler Graph hat $\lvert a\rvert> 1$, ein breiter $\lvert a\rvert< 1$: Steigt die Parabel eine Einheit neben dem Scheitelpunkt nur um eine halbe Einheit, ist $a=0{,}5$.

{% include check-anker.html nummer="3" %}

### Wertetabelle und Gleichung

Zwischen Gleichung und Wertetabelle wechselst du in beide Richtungen.

**Von der Gleichung zur Tabelle.** Du setzt jeden $x$-Wert ein und rechnest Potenz vor Punkt vor Strich. Negative Zahlen setzt du in Klammern ein: Für $f(x)=-x^2+4$ ist $f(-3)=-(-3)^2+4=-9+4=-5$. Die Rechnung $(-3)^2=9$ betrifft nur die Zahl in der Klammer, das Minus davor bleibt stehen.

**Symmetrie.** Weil die Parabel symmetrisch zur senkrechten Geraden durch den Scheitelpunkt ist, wiederholen sich die Funktionswerte links und rechts davon. Ein Beispiel:

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | $1{,}5$ | $-1$ | $-2{,}5$ | $-3$ | $-2{,}5$ | $-1$ | $1{,}5$ |

Die Werte sind symmetrisch zur Spalte $x=2$. Dort liegt der Scheitelpunkt $S(2 \mid -3)$. Fehlt in einer solchen Tabelle ein Wert, findest du ihn ohne Gleichung auf der anderen Seite des Scheitelpunkts im gleichen Abstand.

Liegt der Scheitelpunkt nicht in der Tabelle, findest du ihn genau in der Mitte zwischen zwei gleichen Funktionswerten. Bei $f(1)=f(4)$ liegt er bei $x=2{,}5$.

**Von der Tabelle zur Gleichung.** Ohne Gleichungssystem geht das, wenn die Tabelle den Scheitelpunkt oder beide Nullstellen zeigt.

- Scheitelpunkt in der Tabelle: Ansatz $f(x)=a(x-d)^2+e$. Für $a$ gilt dieselbe Regel wie am Graphen, eine Spalte neben dem Scheitelpunkt: $a=f(d+1)-e$. In der Tabelle ist $a=-2{,}5-(-3)=0{,}5$, also $f(x)=0{,}5(x-2)^2-3$.
- Nullstellen in der Tabelle (zwei Spalten mit $f(x)=0$): Ansatz $f(x)=a(x-x_1)(x-x_2)$. $a$ bestimmst du durch Einsetzen eines weiteren Wertepaars.

Zur Kontrolle setzt du einen weiteren Wert der Tabelle in die gefundene Gleichung ein.

Typische Fehler:

- $-x^2$ falsch eingesetzt: $-(-2)^2=-4$, nicht $+4$.
- Erste Spalte für den $y$-Achsenabschnitt gehalten: $c$ ist der Wert bei $x=0$, nicht der erste Wert der Tabelle.
- $a$ als Abstand zwischen zwei beliebigen Nachbarwerten genommen: Die Regel $a=f(d+1)-e$ gilt nur direkt neben dem Scheitelpunkt.

{% include check-anker.html nummer="4" %}

## Nullstellen

Die Nullstellen einer Funktion sind die Stellen, an denen der Graph die $x$-Achse schneidet oder berührt. Gesucht sind die Lösungen der Gleichung $f(x)=0$. Für quadratische Funktionen gibt es eine Formel, die immer funktioniert, und schnellere Wege für besondere Formen.

### Nullstellen mit der pq-Formel

Liegt die Funktion in Normalform vor, etwa $f(x)=2x^2-4x-6$, führt der Ansatz $f(x)=0$ auf eine quadratische Gleichung. Die pq-Formel löst jede quadratische Gleichung, die in der **normierten Form** vorliegt, also mit dem Faktor 1 vor $x^2$:

$$x^2+px+q=0 \quad\Longrightarrow\quad x_{1,2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}$$

Deshalb ist der erste Schritt fast immer, **durch $a$ zu teilen**. Aus $2x^2-4x-6=0$ wird $x^2-2x-3=0$, also $p=-2$ und $q=-3$. Das Teilen ändert die Lösungen nicht, denn $0$ geteilt durch $2$ bleibt $0$. Bei negativem $a$ teilst du durch die negative Zahl, dabei kehren sich alle Vorzeichen um.

Was die Formel ausdrückt: $-\frac{p}{2}$ ist die Stelle des Scheitelpunkts, genau in der Mitte zwischen den Nullstellen. Die Wurzel gibt an, wie weit die Nullstellen links und rechts davon liegen.

**Die Diskriminante.** Der Ausdruck unter der Wurzel heißt Diskriminante:

$$D=\left(\frac{p}{2}\right)^2-q$$

Sie entscheidet, wie viele Nullstellen es gibt:

| Diskriminante | Nullstellen | Graph |
|---|---|---|
| $D>0$ | zwei | Parabel schneidet die $x$-Achse zweimal |
| $D=0$ | eine | Scheitelpunkt liegt auf der $x$-Achse, die Parabel berührt sie |
| $D<0$ | keine | Parabel liegt ganz oberhalb oder ganz unterhalb der $x$-Achse |

{% include graph.html
   funktionen='[{"name":"D > 0", "term":"0.5*x^2-2"},{"name":"D = 0", "term":"0.5*(x-3)^2"},{"name":"D < 0", "term":"-0.5*(x+3)^2-1"}]'
   xmin=-7 xmax=7 ymin=-6 ymax=6 xdtick=1 ydtick=1
%}

Ist $D$ keine Quadratzahl, geht die Wurzel nicht auf. Dann rundest du die Nullstellen auf zwei Nachkommastellen. Zwei glatte Nullstellen sind die Ausnahme, nicht die Regel.

Typische Fehler:

- Nicht durch $a$ geteilt: Die pq-Formel gilt nur für die normierte Form. Für $2x^2-4x-6=0$ mit $p=-4$ und $q=-6$ ergeben sich falsche Lösungen.
- Vorzeichen von $p$: Bei $x^2-2x-3=0$ ist $p=-2$, also $-\frac{p}{2}=+1$.
- Vorzeichen von $q$: Unter der Wurzel steht $-q$. Bei $q=-3$ wird daraus $+3$.
- Negativer Wert unter der Wurzel „mit dem Rechner gelöst“: Bei $D<0$ gibt es keine Nullstelle, die Rechnung endet hier.

{% include check-anker.html nummer="5" %}

### Exkurs: Herleitung der pq-Formel

Die pq-Formel entsteht durch quadratische Ergänzung: Man ergänzt $x^2+px$ so, dass eine binomische Formel entsteht.

$$\begin{aligned}
x^2 + px + q &= 0 \\
x^2 + px &= -q \\
x^2 + px + \left(\frac{p}{2}\right)^2 &= \left(\frac{p}{2}\right)^2 - q \\
\left(x + \frac{p}{2}\right)^2 &= \left(\frac{p}{2}\right)^2 - q \\
x + \frac{p}{2} &= \pm\sqrt{\left(\frac{p}{2}\right)^2 - q} \\
x_{1,2} &= -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q}
\end{aligned}$$

### Nullstellen ohne pq-Formel

Die pq-Formel funktioniert immer, ist aber oft ein Umweg. Bei drei Arten von Gleichungen kommst du schneller zum Ziel.

**Faktorisierte Form: Satz vom Nullprodukt.** Ein Produkt ist genau dann $0$, wenn mindestens einer seiner Faktoren $0$ ist. Bei $f(x)=2(x-1)(x+3)$ ist das Produkt $0$, wenn $x-1=0$ oder $x+3=0$ ist. Die Nullstellen sind $1$ und $-3$, ohne jede Rechnung. Der Faktor $2$ wird nie $0$ und spielt keine Rolle. Steht vor $x$ in einer Klammer eine Zahl, löst du diese kleine Gleichung: $(2x-3)(x+1)=0$ führt auf $2x-3=0$, also $x=1{,}5$, und $x=-1$.

**Scheitelpunktform: nach dem Quadrat auflösen.** Bei $f(x)=-2(x-1)^2+8$ bringst du zuerst $e$ auf die andere Seite und teilst dann durch $a$:

$$-2(x-1)^2+8=0 \;\Longrightarrow\; (x-1)^2=4$$

Eine Zahl zum Quadrat ergibt $4$, wenn die Zahl $2$ oder $-2$ ist. Also $x-1=2$ oder $x-1=-2$, die Nullstellen sind $3$ und $-1$. Allgemein liegen sie bei $x=d\pm\sqrt{-\frac{e}{a}}$, symmetrisch um die Scheitelstelle $d$. Steht rechts eine negative Zahl, gibt es keine Nullstelle, steht dort $0$, genau eine, nämlich $d$.

**Kein Absolutglied ($c=0$): $x$ ausklammern.** Bei $f(x)=3x^2-12x$ steckt in beiden Summanden ein $x$:

$$3x^2-12x=3x(x-4)=0$$

Nach dem Satz vom Nullprodukt sind $0$ und $4$ die Nullstellen. Fehlt das Absolutglied, ist $0$ immer eine Nullstelle: Der Graph geht durch den Ursprung.

**Kein $x$-Glied ($b=0$): nach $x^2$ auflösen.** Bei $f(x)=2x^2-18$ wird aus $2x^2-18=0$ erst $x^2=9$, dann $x=3$ oder $x=-3$. Wie bei der Scheitelpunktform gibt es keine Lösung, wenn rechts eine negative Zahl steht.

**Den schnellsten Weg wählen:**

| Gleichung | schnellster Weg |
|---|---|
| $a(x-x_1)(x-x_2)$ | Nullstellen ablesen (Satz vom Nullprodukt) |
| $a(x-d)^2+e$ oder $ax^2+c$ | nach dem Quadrat auflösen und Wurzel ziehen |
| $ax^2+bx$ | $x$ ausklammern |
| $ax^2+bx+c$ mit $b\neq 0$ und $c\neq 0$ | pq-Formel |

„Aus $3x^2=12x$ folgt nach Teilen durch $x$ die Lösung $x=4$.“ Stimmt das? Nur halb. Wer durch $x$ teilt, verliert die Lösung $x=0$, denn durch $0$ darf man nicht teilen. Richtig ist: alles auf eine Seite bringen und $x$ ausklammern.

„$x^2=9$ hat die Lösung $x=3$.“ Stimmt das? Nein, auch $(-3)^2=9$. Beim Wurzelziehen in einer Gleichung entstehen zwei Lösungen, $\pm 3$.

{% include check-anker.html nummer="6" %}

## Rechnen mit quadratischen Funktionen

Mit der Gleichung lassen sich alle Fragen an eine quadratische Funktion beantworten: durch Einsetzen oder durch das Lösen einer quadratischen Gleichung.

### Funktionswerte, Stellen und Punktprobe

Die Fragen sind dieselben wie bei linearen Funktionen. Neu ist, dass die Rückwärtsfrage auf eine quadratische Gleichung führt. Ein Beispiel ist $f(x)=0{,}5x^2-2x-1$ mit dem Scheitelpunkt $S(2 \mid -3)$.

**Funktionswert.** Gegeben ist die Stelle, gesucht der Funktionswert. Du setzt ein, negative Zahlen in Klammern: $f(-2)=0{,}5\cdot(-2)^2-2\cdot(-2)-1=2+4-1=5$.

**Stellen zu einem Funktionswert.** Gegeben ist der Funktionswert, gesucht sind alle Stellen. Für $f(x)=5$ bringst du die $5$ auf die linke Seite und löst $0{,}5x^2-2x-6=0$ wie eine Nullstellenaufgabe. Es gibt zwei Lösungen, $x=-2$ und $x=6$. Die zweite übersieht man leicht, wenn man nur an $f(-2)=5$ denkt.

Wie viele Stellen es gibt, zeigt der Graph: Die waagerechte Gerade $y=5$ schneidet die Parabel zweimal. Für $y=-3$, die Höhe des Scheitelpunkts, gibt es genau eine Stelle, für $y=-4$ keine, denn die nach oben geöffnete Parabel kommt nie unter $-3$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2-2*x-1"},{"name":"y = 5", "term":"5+0*x", "dash":"dash"},{"name":"y = -4", "term":"-4+0*x", "dash":"dash"}]'
   punkte='[{"x":-2,"y":5,"text":"(-2 | 5)"},{"x":6,"y":5,"text":"(6 | 5)"},{"x":2,"y":-3,"text":"S(2 | -3)"},{"x":4,"y":0,"text":"P(4 | 0)"}]'
   xmin=-4 xmax=8 ymin=-6 ymax=8 xdtick=1 ydtick=1
%}

**Punktprobe.** Ob ein Punkt $P(x_0 \mid y_0)$ auf dem Graphen liegt, prüfst du, indem du $x_0$ einsetzt und $f(x_0)$ mit $y_0$ vergleichst:

- $y_0=f(x_0)$: $P$ liegt auf dem Graphen.
- $y_0>f(x_0)$: $P$ liegt oberhalb des Graphen.
- $y_0<f(x_0)$: $P$ liegt unterhalb des Graphen.

Für $P(4 \mid 0)$ ist $f(4)=8-8-1=-1$. Wegen $0>-1$ liegt $P$ oberhalb des Graphen.

Typische Fehler:

- Bei $f(x)=5$ die $5$ für $x$ eingesetzt: $f(5)$ und $f(x)=5$ sind verschiedene Fragen.
- Die pq-Formel auf $0{,}5x^2-2x-1=5$ angewendet, ohne vorher die $5$ auf die linke Seite zu bringen: Die Formel braucht $0$ auf der rechten Seite.
- Nur eine Stelle angegeben, obwohl es zwei gibt.

{% include check-anker.html nummer="7" %}

### Schnittpunkte

In einem Schnittpunkt zweier Graphen haben beide Funktionen an derselben Stelle denselben Funktionswert. Der Ansatz ist deshalb wie bei Geraden das **Gleichsetzen**: $f(x)=g(x)$.

Bei einer Parabel und einer Geraden oder zwei Parabeln entsteht dabei eine quadratische Gleichung. Du bringst alles auf eine Seite, fasst zusammen und löst die Gleichung mit der pq-Formel oder einem schnelleren Weg. Die $y$-Koordinaten erhältst du, indem du die $x$-Werte in eine der beiden Funktionsgleichungen einsetzt. Die Gerade ist dafür meist bequemer.

Was schätzt du: Wie viele Schnittpunkte können eine Parabel und eine Gerade haben?

Zwei, einen oder keinen, je nach Diskriminante der zusammengefassten Gleichung. Die Parabel $f(x)=0{,}5x^2$ zeigt alle drei Fälle:

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"0.5*x^2"},{"name":"g(x) zwei Schnittpunkte", "term":"x+4"},{"name":"h(x) Berührpunkt", "term":"2*x-2"},{"name":"k(x) kein Schnittpunkt", "term":"x-3"}]'
   punkte='[{"x":-2,"y":2,"text":"(-2 | 2)"},{"x":4,"y":8,"text":"(4 | 8)"},{"x":2,"y":2,"text":"B(2 | 2)"}]'
   xmin=-5 xmax=6 ymin=-6 ymax=10 xdtick=1 ydtick=2
%}

- $g(x)=x+4$ schneidet die Parabel zweimal, in $(-2 \mid 2)$ und $(4 \mid 8)$.
- $h(x)=2x-2$ berührt die Parabel nur im Punkt $B(2 \mid 2)$. Die zusammengefasste Gleichung hat die Diskriminante $0$.
- $k(x)=x-3$ verläuft ganz unterhalb der Parabel. Die Diskriminante ist negativ.

Bei zwei Parabeln mit gleichem Öffnungsfaktor fällt $x^2$ beim Zusammenfassen weg. Es bleibt eine lineare Gleichung mit höchstens einer Lösung.

Typische Fehler:

- Vorzeichen beim Herüberbringen: Aus $0{,}5x^2=x+4$ wird $0{,}5x^2-x-4=0$. Beide Summanden der rechten Seite wechseln das Vorzeichen.
- Nicht durch $a$ geteilt, bevor die pq-Formel angewendet wird.
- Nur die $x$-Werte angegeben: Ein Schnittpunkt hat zwei Koordinaten.

{% include check-anker.html nummer="8" %}

### Scheitelpunkt und Darstellungsformen umwandeln

Der Scheitelpunkt ist bei Optimierungsfragen der wichtigste Punkt einer Parabel. In der Normalform ist er nicht zu sehen, in der Scheitelpunktform schon. Darum wandelst du um.

**Scheitelpunktform oder faktorisierte Form → Normalform.** Ausmultiplizieren und zusammenfassen, am besten mit der binomischen Formel:

$$2(x-3)^2-8=2(x^2-6x+9)-8=2x^2-12x+10$$

Den Faktor $a$ multiplizierst du erst ganz zum Schluss in die Klammer.

**Normalform → Scheitelpunktform: quadratische Ergänzung.** Das ist der umgekehrte Weg. Bei $f(x)=x^2+6x+5$ fragst du: Zu welcher binomischen Formel gehört $x^2+6x$? Zu $(x+3)^2=x^2+6x+9$. Es fehlt also die $9$. Du addierst sie und ziehst sie sofort wieder ab:

$$x^2+6x+5=x^2+6x+9-9+5=(x+3)^2-4$$

Der Scheitelpunkt ist $S(-3 \mid -4)$. Allgemein ergänzt du bei $x^2+px$ die Zahl $\left(\frac{p}{2}\right)^2$. Ist $a\neq 1$, klammerst du $a$ zuerst aus den beiden Gliedern mit $x$ aus: $2x^2-12x+10=2(x^2-6x)+10$, und ergänzt dann in der Klammer.

**Abkürzung für den Scheitelpunkt.** Aus der quadratischen Ergänzung folgt eine Formel für die Scheitelstelle:

$$d=-\frac{b}{2a}$$

Den Scheitelwert erhältst du durch Einsetzen: $e=f(d)$. Für $f(x)=2x^2-12x+10$ ist $d=-\frac{-12}{4}=3$ und $e=f(3)=18-36+10=-8$, also $S(3 \mid -8)$ und $f(x)=2(x-3)^2-8$.

**Normalform → faktorisierte Form.** Du berechnest die Nullstellen und setzt sie zusammen mit $a$ in $f(x)=a(x-x_1)(x-x_2)$ ein. Bei $2x^2-12x+10$ sind die Nullstellen $1$ und $5$, also $f(x)=2(x-1)(x-5)$. Gibt es keine Nullstellen, gibt es auch keine faktorisierte Form.

Zur Kontrolle hilft die Symmetrie: Die Scheitelstelle liegt genau in der Mitte zwischen den Nullstellen. Bei $1$ und $5$ ist das $3$.

Typische Fehler:

- $a$ vergessen: $2x^2-12x+10$ ist nicht $(x-1)(x-5)$, sondern $2(x-1)(x-5)$.
- Ergänzte Zahl nicht wieder abgezogen: Dann hat sich der Funktionsterm verändert.
- Bei $a\neq 1$ die abgezogene Zahl nicht mit $a$ multipliziert: $2(x^2-6x+9-9)+10$ ergibt $2(x-3)^2-18+10$.
- Vorzeichen von $d$: Aus $(x+3)^2$ folgt $d=-3$.

{% include check-anker.html nummer="9" %}

### Gleichung aufstellen

Oft ist nicht die Funktion gegeben, sondern Informationen über ihren Graphen. Die Kunst liegt darin, die passende Darstellungsform zu wählen. Je mehr Information der Ansatz schon enthält, desto weniger musst du rechnen.

| gegeben | Ansatz | dann |
|---|---|---|
| Scheitelpunkt und ein weiterer Punkt | $f(x)=a(x-d)^2+e$ | Punkt einsetzen, $a$ bestimmen |
| zwei Nullstellen und ein weiterer Punkt | $f(x)=a(x-x_1)(x-x_2)$ | Punkt einsetzen, $a$ bestimmen |
| drei Punkte | $f(x)=ax^2+bx+c$ | drei Punkte einsetzen, Gleichungssystem lösen |

In den ersten beiden Fällen bleibt nur $a$ unbekannt, eine einzige Gleichung genügt. Ist das Ergebnis in Normalform verlangt, multiplizierst du zum Schluss aus.

**Drei Punkte.** Ohne Scheitelpunkt oder Nullstellen sind $a$, $b$ und $c$ unbekannt. Jeder Punkt liefert eine Gleichung, zusammen ein lineares Gleichungssystem mit drei Unbekannten. Ein Punkt auf der $y$-Achse vereinfacht die Rechnung: Aus $P(0 \mid 3)$ folgt sofort $c=3$, denn $f(0)=c$. Übrig bleiben zwei Gleichungen mit $a$ und $b$, die du mit dem Additions- oder Einsetzungsverfahren löst.

Liegt kein Punkt auf der $y$-Achse, ziehst du zwei Gleichungen voneinander ab. Dabei fällt $c$ weg, und mit einem zweiten Paar entstehen ebenfalls zwei Gleichungen mit $a$ und $b$.

**Probe.** Alle gegebenen Punkte müssen die gefundene Gleichung erfüllen. Bei Scheitelpunktangaben kannst du zusätzlich $d=-\frac{b}{2a}$ prüfen.

Typische Fehler:

- Beim Einsetzen negativer Zahlen das Quadrat falsch: Für $P(-2 \mid 5)$ lautet die Gleichung $4a-2b+c=5$.
- Mit drei Punkten gerechnet, obwohl ein Scheitelpunkt gegeben ist: Das ist möglich, aber aufwendiger. Der Scheitelpunkt allein liefert schon zwei der drei Werte.
- In der faktorisierten Form die Vorzeichen der Nullstellen nicht umgedreht.

{% include check-anker.html nummer="10" %}

## Anwendungen

Brückenbögen, Wasserstrahlen und viele Optimierungsfragen führen auf quadratische Funktionen. Die Rechenverfahren bleiben dieselben, neu ist die Übersetzung zwischen Sachsituation und Koordinatensystem.

### Bögen und Flugbahnen

Ein Brückenbogen überspannt einen 40 m breiten Fluss und ist in der Mitte 12 m hoch. Um ihn durch eine Funktion zu beschreiben, braucht es zuerst ein **Koordinatensystem**: Wo liegt der Ursprung, wohin zeigen die Achsen, welche Einheit gilt? Erst damit ist die Gleichung eindeutig. Derselbe Bogen sieht in drei Koordinatensystemen so aus:

| Ursprung | Ansatz | Gleichung |
|---|---|---|
| am Wasser genau unter dem höchsten Punkt | Scheitelpunkt $S(0 \mid 12)$ | $f(x)=-0{,}03x^2+12$ |
| im linken Fußpunkt | Nullstellen $0$ und $40$ | $f(x)=-0{,}03x(x-40)=-0{,}03x^2+1{,}2x$ |
| im höchsten Punkt | Scheitelpunkt $S(0 \mid 0)$ | $f(x)=-0{,}03x^2$ |

Der Öffnungsfaktor ist in allen drei Fällen derselbe, denn die Form des Bogens ändert sich nicht. Er folgt aus einem weiteren Punkt, etwa dem Fußpunkt: Im ersten Koordinatensystem liegt er bei $(20 \mid 0)$, also $a\cdot 20^2+12=0$ und $a=-0{,}03$.

{% include graph.html
   funktionen='[{"name":"f(x)", "term":"-0.03*x^2+12"}]'
   punkte='[{"x":0,"y":12,"text":"S(0 | 12)"},{"x":-20,"y":0,"text":"(-20 | 0)"},{"x":20,"y":0,"text":"(20 | 0)"},{"x":-12,"y":7.68,"text":"(-12 | 7,68)"}]'
   xachse="x in m" yachse="Höhe in m"
   xmin=-24 xmax=24 ymin=0 ymax=14
%}

Wähle den Ansatz danach, was der Text verrät: Ist der höchste oder tiefste Punkt bekannt, die Scheitelpunktform; sind beide Fußpunkte bekannt, die faktorisierte Form.

Mit der Gleichung beantwortest du die typischen Fragen. Wichtig ist, jede Angabe aus dem Text erst in eine Koordinate zu übersetzen.

- **Höhe an einer Stelle:** Funktionswert. Ein Punkt 8 m vom linken Ufer entfernt hat im ersten Koordinatensystem die Koordinate $x=-12$, nicht $x=8$. Die Höhe dort ist $f(-12)=7{,}68$ m.
- **Breite in einer Höhe:** Löse $f(x)=h$. Die Breite ist der Abstand der beiden Lösungen. In 9 m Höhe ergibt $-0{,}03x^2+12=9$ die Stellen $\pm 10$, der Bogen ist dort 20 m breit.
- **Passt ein Fahrzeug durch?** Ein Schiff, das 10 m breit ist und genau in der Mitte fährt, reicht bis 5 m links und rechts der Mitte. Dort muss der Bogen höher sein als das Schiff: $f(5)=11{,}25$ m.

**Flugbahnen** von Bällen oder Wasserstrahlen beschreibst du meist mit dem Ursprung auf dem Boden unter dem Abwurfpunkt. Dann ist $f(0)$ die Abwurfhöhe, der Scheitelpunkt die größte Höhe und die positive Nullstelle der Aufprallpunkt. Die negative Nullstelle liegt hinter dem Werfer und hat im Sachzusammenhang keine Bedeutung.

Nach oben geöffnete Parabeln beschreiben hängende Seile und Ketten oder den Querschnitt einer Rinne. Dort ist der Scheitelpunkt der tiefste Punkt.

„Der Punkt 8 m vom linken Ufer hat die Höhe $f(8)$.“ Stimmt das? Nur, wenn der Ursprung im linken Fußpunkt liegt. Liegt er in der Mitte, muss die Entfernung erst in die Koordinate $x=-12$ umgerechnet werden.

{% include check-anker.html nummer="11" %}

### Optimierung

Ein Gemüsebeet soll an einer Hauswand angelegt werden. Für die drei übrigen Seiten stehen 40 m Zaun bereit. Wie lang müssen die Seiten sein, damit das Beet möglichst groß wird?

Was schätzt du: Ist ein quadratisches Beet am größten?

Die Antwort liefert eine **Zielfunktion**. Die Größe, die möglichst groß oder klein werden soll, ist der Flächeninhalt. Sie hängt von zwei Seiten ab, die nicht unabhängig sind: Sind die beiden Seiten senkrecht zur Wand je $x$ Meter lang, bleiben für die Seite parallel zur Wand $40-2x$ Meter. Diese Verbindung heißt **Nebenbedingung**. Damit ist

$$A(x)=x(40-2x)=-2x^2+40x$$

Die Zielfunktion ist quadratisch mit $a<0$. Ihr Scheitelpunkt ist der höchste Punkt, also das Maximum. Er liegt bei $x=10$ mit $A(10)=200$. Das beste Beet ist 10 m tief und 20 m breit, also kein Quadrat. Die Schätzung stimmt nicht, weil die Hauswand nichts kostet: Es lohnt sich, die freie Seite lang zu machen.

{% include graph.html
   funktionen='[{"name":"A(x)", "term":"-2*x^2+40*x"}]'
   punkte='[{"x":10,"y":200,"text":"S(10 | 200)"}]'
   xachse="x in m" yachse="A(x) in m²"
   xmin=0 xmax=20 ymin=0 ymax=220
%}

Das Vorgehen ist immer gleich:

1. Zielgröße festlegen: Was soll möglichst groß oder klein werden?
2. Zielfunktion aufstellen, bei Bedarf über eine Nebenbedingung, sodass sie nur von einer Variablen abhängt.
3. Scheitelpunkt bestimmen, mit $d=-\frac{b}{2a}$ und $e=f(d)$ oder durch quadratische Ergänzung.
4. Ergebnis im Sachzusammenhang angeben: beide Werte mit Einheit.

**Größter oder kleinster Wert?** Das entscheidet das Vorzeichen von $a$:

- $a<0$: Die Parabel ist nach unten geöffnet, der Scheitelpunkt ist ein Hochpunkt, die Zielgröße hat dort ihren **größten** Wert (Fläche, Einnahmen, Flughöhe).
- $a>0$: Die Parabel ist nach oben geöffnet, der Scheitelpunkt ist ein Tiefpunkt, die Zielgröße hat dort ihren **kleinsten** Wert (Verbrauch, Materialbedarf, Temperatur).

Oft ist die Zielfunktion schon gegeben, etwa der Kraftstoffverbrauch $V(v)=0{,}002v^2-0{,}24v+12$ in Litern je 100 km bei der Geschwindigkeit $v$ in km/h. Hier ist $a>0$, der Scheitelpunkt $S(60 \mid 4{,}8)$ gibt den geringsten Verbrauch an: 4,8 Liter je 100 km bei 60 km/h.

Typische Fehler:

- Stelle und Wert verwechselt: Die Scheitelstelle $d$ ist die beste Wahl der Variablen (10 m), der Scheitelwert $e$ der beste Wert der Zielgröße (200 m²). Gefragt sind oft beide.
- Nebenbedingung vergessen: $A=x\cdot y$ hängt von zwei Variablen ab und hat so keinen Scheitelpunkt. Erst mit $y=40-2x$ entsteht eine quadratische Funktion.
- Ergebnis nicht geprüft: Eine negative Seitenlänge oder ein Preis unter null zeigt einen Rechenfehler.

{% include check-anker.html nummer="12" %}
