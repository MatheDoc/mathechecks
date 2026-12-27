---
layout: module
title: "Regression erklärt – passende Funktionen zu Daten finden"
description: "Regression Schritt für Schritt erklärt: Regressionsgerade rechnerisch berechnen, quadratische und kubische Regression über lineare Gleichungssysteme, Prognosen im Sachkontext und Regression mit dem GTR."
page_context: Lernbereich
body_class: page-module
module_key: skript
published: true
lernbereich: regression
gebiet: analysis
permalink: /lernbereiche/analysis/regression/skript.html
---

# Regression: passende Funktionen zu Daten finden

## Einführung

Ein Online-Shop hat fünf Monate lang unterschiedlich viel Geld für Werbung ausgegeben und jeweils den Umsatz notiert:

| Werbeausgaben $x$ in 1 000 € | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Umsatz $y$ in 10 000 € | 2 | 3,5 | 3 | 5 | 5,5 |

Mit welchem Umsatz kann der Shop rechnen, wenn er im nächsten Monat 6 000 € für Werbung ausgibt? In der Tabelle steht dieser Wert nicht. Offenbar wächst der Umsatz mit den Werbeausgaben, aber nicht ganz gleichmäßig: Von 2 000 € auf 3 000 € ist er sogar gesunken. Gesucht ist deshalb eine Funktion, die den Zusammenhang möglichst gut beschreibt, auch wenn sie nicht jeden Datenpunkt genau trifft. Eine solche Funktion zu Daten zu bestimmen, heißt **Regression**.

Dabei treten zwei Fragen auf:

1. **Welche Funktionsart passt?** Ein Blick auf die Punktwolke hilft: Liegen die Punkte ungefähr auf einer Geraden, auf einer Parabel oder auf einer anderen Kurve? Danach heißt die Regression linear, quadratisch, kubisch oder exponentiell.
2. **Welche Koeffizienten passen am besten?** Bei einer Geraden sind das zum Beispiel die Steigung und der $y$-Achsenabschnitt.

Um die erste Frage geht es im Widget. Überlege bei jeder Punktwolke zuerst selbst, welche Funktionsart passt, bevor die Lösung eingeblendet wird.

{% include widgets/widget-punktwolke-regression.html %}

Die Daten des Online-Shops liegen ungefähr auf einer Geraden, hier passt also eine lineare Regression.

## Regressionsfunktionen berechnen

Steht die Funktionsart fest, werden die Koeffizienten berechnet. Für Geraden gibt es fertige Formeln, für andere Funktionsarten führt der Weg über ein lineares Gleichungssystem.

### Regressionsgerade mit Formeln berechnen

Durch die fünf Datenpunkte des Online-Shops lassen sich viele Geraden $f(x)=m\cdot x+b$ legen, die „ganz gut“ passen. Welche ist die beste?

**Abweichungen messen.** Für jeden Datenpunkt $(x_i\mid y_i)$ wird der gemessene Wert $y_i$ mit dem Funktionswert $f(x_i)$ verglichen. Die Differenz $y_i-f(x_i)$ heißt **Abweichung**. Sie ist positiv, wenn der Punkt oberhalb der Geraden liegt, und negativ, wenn er unterhalb liegt.

„Die beste Gerade ist die, bei der die Summe der Abweichungen null ist.“ Stimmt das? Nein. Positive und negative Abweichungen heben sich auf. Auch eine waagerechte Gerade in Höhe des mittleren Umsatzes hat die Summe null, obwohl sie den Anstieg gar nicht beschreibt. Deshalb werden die Abweichungen quadriert: Dann zählt jede positiv, und große Abweichungen fallen besonders ins Gewicht. Die beste Gerade ist die mit der kleinsten **Summe der quadrierten Abweichungen**. Dieses Vorgehen heißt **Methode der kleinsten Quadrate**.

Das Widget zeigt die Daten des Online-Shops. Jedes orange Quadrat gehört zu einer Abweichung, seine Fläche ist die quadrierte Abweichung.

- Stelle $m$ und $b$ so ein, dass die Summe möglichst klein wird. Wie weit kommst du?
- Blende dann die beste Gerade ein. Welchen $y$-Wert hat sie an der Stelle $x=3$?

{% include widgets/widget-regression-minimierung.html %}

**Die beste Gerade läuft durch den Schwerpunkt.** Im Mittel hat der Shop $\bar{x}=3$ für Werbung ausgegeben und $\bar{y}=3{,}8$ Umsatz gemacht. Der Punkt $(\bar{x}\mid\bar{y})=(3\mid 3{,}8)$ heißt **Schwerpunkt** der Daten, und genau durch ihn läuft die beste Gerade. Das ist plausibel: Liefe sie darüber oder darunter vorbei, lägen die Punkte im Mittel auf einer Seite der Geraden, und Verschieben würde die Abweichungen verkleinern. Mit dem Schwerpunkt ist nur noch die Steigung $m$ offen.

**Die beste Steigung.** Dreht man eine Gerade um den Schwerpunkt, hängt die Summe der quadrierten Abweichungen nur noch von $m$ ab. Für den Online-Shop ergibt sich

$$
S(m)=10m^2-17m+8{,}3.
$$

Das ist eine nach oben geöffnete Parabel. Ihr kleinster Wert liegt am Scheitelpunkt, hier bei $m=\frac{17}{2\cdot 10}=0{,}85$. Dieselbe Überlegung führt für beliebige Datenpunkte auf die **Regressionsformeln**:

$$
m=\frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2}, \qquad b=\bar{y}-m\cdot\bar{x}
$$

Das Zeichen $\sum$ bedeutet, dass über alle Datenpunkte summiert wird. Beim Online-Shop steht im Zähler $8{,}5$ und im Nenner $10$, die Regressionsgerade ist $f(x)=0{,}85x+1{,}25$.

**Was die Formeln sagen:**

- **Zähler von $m$:** Er vergleicht, ob $x$- und $y$-Werte gemeinsam von ihren Mittelwerten abweichen. Gehören zu überdurchschnittlichen $x$-Werten meist auch überdurchschnittliche $y$-Werte, sind die Produkte überwiegend positiv und die Gerade steigt. Ist es umgekehrt, fällt sie.
- **Nenner von $m$:** Er misst, wie weit die $x$-Werte streuen, und ist nie negativ. Das Vorzeichen der Steigung kommt also immer aus dem Zähler.
- **Formel für $b$:** Sie ist die umgestellte Gleichung $\bar{y}=m\cdot\bar{x}+b$, also die Bedingung, dass der Schwerpunkt auf der Geraden liegt.

**Vorgehen.** Zuerst werden die Mittelwerte $\bar{x}$ und $\bar{y}$ berechnet, dann in einer Tabelle die Abweichungen von den Mittelwerten, ihre Produkte und die Quadrate der $x$-Abweichungen. Mit den beiden Summen folgt $m$ und danach $b$. Zur **Kontrolle** wird $\bar{x}$ in die fertige Gleichung eingesetzt: Es muss $\bar{y}$ herauskommen.

**Typische Fehler:**

- Vorzeichen verlieren: Das Produkt zweier negativer Abweichungen ist positiv.
- im Nenner die $y$-Abweichungen quadrieren statt der $x$-Abweichungen
- erst alle Abweichungen addieren und dann multiplizieren: Die Summe der Abweichungen vom Mittelwert ist immer null. Es werden erst die Produkte gebildet und dann addiert.

{% include check-anker.html nummer="1" %}

### Regressionsfunktionen über ein LGS bestimmen

Nicht jede Punktwolke passt zu einer Geraden. Für Parabeln oder Funktionen dritten Grades gibt es keine so handlichen Formeln. Das Prinzip bleibt aber gleich: Gesucht sind die Koeffizienten, für die die Summe der quadrierten Abweichungen am kleinsten ist. Ein Minimum lässt sich mit Ableitungen finden.

**Das Verfahren am Beispiel der Geraden.** Für die Daten des Online-Shops $(1\mid 2)$, $(2\mid 3{,}5)$, $(3\mid 3)$, $(4\mid 5)$, $(5\mid 5{,}5)$ und den Ansatz $f(x)=m\cdot x+b$ lautet die Summe

$$
\begin{align*}
S(m,b)=\;&\big(2-(m\cdot 1+b)\big)^2+\big(3{,}5-(m\cdot 2+b)\big)^2+\big(3-(m\cdot 3+b)\big)^2\\
+\;&\big(5-(m\cdot 4+b)\big)^2+\big(5{,}5-(m\cdot 5+b)\big)^2.
\end{align*}
$$

Die Daten sind feste Zahlen, die Variablen sind jetzt die Koeffizienten $m$ und $b$. Weil es zwei sind, wird zweimal abgeleitet: einmal nach $m$, dabei wird $b$ wie eine feste Zahl behandelt, und einmal nach $b$, dabei ist $m$ fest. Solche Ableitungen heißen **partielle Ableitungen**. Man schreibt $S'_b(m)$ für die Ableitung nach $m$ bei festem $b$ und $S'_m(b)$ für die Ableitung nach $b$ bei festem $m$. Am Minimum sind beide null:

$$
\begin{align*}
S'_b(m)&=110m+30b-131=0\\
S'_m(b)&=30m+10b-38=0
\end{align*}
$$

Das ist ein lineares Gleichungssystem mit zwei Gleichungen für zwei Unbekannte. Seine Lösung ist $m=0{,}85$ und $b=1{,}25$, also dieselbe Gerade, die auch die Regressionsformeln liefern. Dass wirklich ein Minimum vorliegt, muss nicht extra geprüft werden: Eine Summe von Quadraten ist nach unten beschränkt, und das Gleichungssystem hat hier nur eine Lösung.

**Andere Funktionsarten.** Der Weg ist immer derselbe, nur die Anzahl der Koeffizienten ändert sich. Für jeden Koeffizienten gibt es eine partielle Ableitung und damit eine Gleichung:

| Regression | Ansatz | Unbekannte = Gleichungen |
|---|---|---|
| linear | $f(x)=mx+b$ | 2 |
| quadratisch | $f(x)=ax^2+bx+c$ | 3 |
| kubisch | $f(x)=ax^3+bx^2+cx+d$ | 4 |

Beim quadratischen Ansatz lauten die Bedingungen zum Beispiel

$$
S'_{b,c}(a)=0, \qquad S'_{a,c}(b)=0, \qquad S'_{a,b}(c)=0.
$$

„Bei einer quadratischen Regression entsteht ein quadratisches Gleichungssystem.“ Stimmt das? Nein. Quadriert werden die Datenwerte $x_i$, und das sind feste Zahlen. Die gesuchten Koeffizienten stehen im Ansatz nur in der ersten Potenz. Nach dem Ableiten von $S$ entsteht deshalb **immer ein lineares Gleichungssystem**.

**Rechnereinsatz.** Von Hand wären diese Rechnungen lang. Entscheidend ist, den Ansatz zu wählen, die Summe der quadrierten Abweichungen richtig aufzustellen und die Bedingungen zu nennen. Das Ableiten übernimmt ein Taschenrechner, der mit Termen rechnen kann, das Lösen des Gleichungssystems jeder Rechner mit LGS-Funktion.

**Sonderfall: wenige Punkte.** Gibt es genauso viele Datenpunkte (mit verschiedenen $x$-Werten) wie Koeffizienten, geht der Graph genau durch alle Punkte: eine Gerade durch zwei Punkte, eine Parabel durch drei. Dann ist die Summe der quadrierten Abweichungen null, kleiner geht es nicht. In diesem Fall genügt es, die Punkte in den Ansatz einzusetzen.

**Typische Fehler:**

- nach $x$ ableiten: Abgeleitet wird nach den Koeffizienten, $x$ kommt in $S$ gar nicht mehr vor.
- die Klammer um den Funktionsterm vergessen: Abgezogen wird der ganze Funktionswert.
- einen Datenpunkt auslassen: Jeder Punkt liefert genau einen Summanden.

{% include check-anker.html nummer="2" %}

### Exkurs: Herleitung der Regressionsformeln

Dieser Abschnitt zeigt, wie die beiden Regressionsformeln entstehen, wenn man mit beliebigen Datenpunkten statt mit konkreten Zahlen rechnet. Er kann beim ersten Lesen übersprungen werden.

Leitet man $S(m,b)=\sum\big(y_i-(m\cdot x_i+b)\big)^2$ nach $b$ ab (bei festem $m$) und setzt die Ableitung gleich null, ergibt sich nach Division durch $-2$ und Ausmultiplizieren die erste Gleichung. Analog liefert das Ableiten nach $m$ (bei festem $b$) die zweite Gleichung:

$$\begin{aligned}
\sum y_i &= m\cdot\sum x_i + n\cdot b \\
\sum x_i y_i &= m\cdot\sum x_i^2 + b\cdot\sum x_i
\end{aligned}$$

Das ist ein lineares Gleichungssystem mit den Unbekannten $m$ und $b$ – die sogenannten **Normalengleichungen**. Teilt man die erste Gleichung durch die Anzahl $n$ der Datenpunkte, entstehen auf beiden Seiten Mittelwerte:

$$\bar{y}=m\cdot\bar{x}+b \qquad\Longrightarrow\qquad b=\bar{y}-m\cdot\bar{x}$$

Das ist bereits die $b$-Formel – und gleichzeitig die Schwerpunkt-Gleichung: Der Punkt $(\bar{x} \mid \bar{y})$ erfüllt die Geradengleichung. Setzt man diesen Ausdruck für $b$ in die zweite Gleichung ein und nutzt $\sum x_i=n\cdot\bar{x}$ sowie $\sum y_i=n\cdot\bar{y}$, kann man nach $m$ auflösen:

$$\begin{aligned}
\sum x_i y_i &= m\cdot\sum x_i^2 + (\bar{y}-m\cdot\bar{x})\cdot\sum x_i \\
\sum x_i y_i - n\cdot\bar{x}\bar{y} &= m\cdot\Big(\sum x_i^2 - n\cdot\bar{x}^2\Big) \\
m &= \frac{\sum x_i y_i - n\cdot\bar{x}\bar{y}}{\sum x_i^2 - n\cdot\bar{x}^2}
\end{aligned}$$

Zähler und Nenner stimmen mit der Summenform der Leitformel überein, denn durch Ausmultiplizieren zeigt man:

$$\begin{aligned}
\sum (x_i-\bar{x})(y_i-\bar{y}) &= \sum x_i y_i - \bar{y}\cdot\sum x_i - \bar{x}\cdot\sum y_i + n\cdot\bar{x}\bar{y} = \sum x_i y_i - n\cdot\bar{x}\bar{y} \\
\sum (x_i-\bar{x})^2 &= \sum x_i^2 - 2\bar{x}\cdot\sum x_i + n\cdot\bar{x}^2 = \sum x_i^2 - n\cdot\bar{x}^2
\end{aligned}$$

Damit sind beide Regressionsformeln hergeleitet.

## Regressionsfunktionen anwenden

Eine Regressionsfunktion ist kein Selbstzweck: Mit ihr werden Fragen beantwortet, für die es keine Messwerte gibt. Dabei ist immer mitzudenken, wie gut die Funktion zu den Daten passt.

### Regression im Sachzusammenhang

Für den Online-Shop beschreibt $f(x)=0{,}85x+1{,}25$ den Umsatz (in 10 000 €) in Abhängigkeit von den Werbeausgaben $x$ (in 1 000 €). Mit dieser Funktion lassen sich Fragen beantworten, die die Tabelle offenlässt.

**Koeffizienten deuten.** Die Steigung $0{,}85$ bedeutet: Je 1 000 € zusätzlicher Werbung steigt der Umsatz nach dem Modell um $0{,}85\cdot 10\,000$ €, also um 8 500 €. Der $y$-Achsenabschnitt $1{,}25$ ist der Umsatz ohne Werbung, nach dem Modell 12 500 €.

**Prognose.** Die Stelle ist gegeben, der Funktionswert gesucht: Der $x$-Wert wird eingesetzt. Bei Werbeausgaben von 6 000 € ist $f(6)=6{,}35$, der Shop kann also mit etwa 63 500 € Umsatz rechnen.

**Umkehrfrage.** Der Funktionswert ist gegeben, die Stelle gesucht: Eine Gleichung wird gelöst. Soll der Umsatz 80 000 € erreichen, führt $f(x)=8$ auf $x\approx 7{,}94$. Nötig sind also rund 7 940 € Werbeausgaben.

Bei einer quadratischen Regressionsfunktion hat die Gleichung oft zwei Lösungen. Welche passt, entscheidet der Sachzusammenhang: Liegt sie im sinnvollen Bereich? Ist nach einem Anstieg oder nach einem Rückgang gefragt? Bei Formulierungen wie „erstmals“ oder „fällt unter“ hilft eine Skizze des Graphen.

**Grenzen des Modells.** „Mit 100 000 € Werbung macht der Shop nach dem Modell 862 500 € Umsatz.“ Stimmt das? Gerechnet ist es richtig, denn $f(100)=86{,}25$. Glaubwürdig ist es nicht. Die Daten reichen nur von 1 000 € bis 5 000 €. Je weiter eine Prognose diesen Bereich verlässt (**Extrapolation**), desto unsicherer wird sie. Das Modell weiß nichts von Sättigung, neuen Konkurrenten oder plötzlichen Trendwechseln. Auch unmögliche Werte wie negative Konzentrationen oder Stückzahlen zeigen, dass der sinnvolle Bereich verlassen ist.

**Typische Fehler:**

- Einheiten übersehen: $f(6)=6{,}35$ sind nicht 6,35 €, sondern 63 500 €.
- Zeitangaben falsch einsetzen: Zählt $t$ die Jahre seit 2020, gehört zum Jahr 2026 der Wert $t=6$.
- bei der Umkehrfrage den gegebenen $y$-Wert für $x$ einsetzen

{% include check-anker.html nummer="3" %}

### Regression mit dem GTR und Bestimmtheitsmaß

Der GTR erledigt eine Regression auf Knopfdruck: Daten als Listen eingeben, Regressionsart wählen, Koeffizienten ablesen. Für die Daten des Online-Shops liefert er bei linearer Regression wieder $f(x)=0{,}85x+1{,}25$. Die Entscheidung für die Funktionsart nimmt er niemandem ab.

**Regressionsart wählen.** Zuerst werden die Datenpunkte graphisch dargestellt. Ihr Verlauf gibt den Hinweis:

| Regression | Funktionsgleichung | typischer Verlauf der Punkte |
|---|---|---|
| linear | $f(x)=ax+b$ | gleichmäßig steigend oder fallend |
| quadratisch | $f(x)=ax^2+bx+c$ | ein Hoch- oder Tiefpunkt |
| kubisch | $f(x)=ax^3+bx^2+cx+d$ | Wechsel der Krümmung |
| exponentiell | $f(x)=a\cdot e^{bx}$ | Änderung immer um etwa denselben Faktor in gleichen Abständen |

Bei der exponentiellen Regression steht der Koeffizient $b$ im Exponenten. Das Ableiten der Abweichungssumme führt hier nicht auf ein lineares Gleichungssystem. Der GTR hat dafür ein eigenes Verfahren, die Bedienung bleibt gleich.

**Bestimmtheitsmaß.** Wie gut passt die gefundene Funktion? Darüber gibt das **Bestimmtheitsmaß** $R^2$ Auskunft, das der GTR mit den Koeffizienten anzeigt. Es liegt zwischen 0 und 1. Je näher es an 1 liegt, desto besser passt die Funktion zu den Daten. Als grobe Orientierung gilt:

- $R^2\geq 0{,}9$: gute bis sehr gute Anpassung
- $0{,}7\leq R^2<0{,}9$: akzeptable Anpassung
- $R^2<0{,}7$: schwache Anpassung

Beim Online-Shop ist $R^2\approx 0{,}870$. Die Gerade beschreibt den Zusammenhang also akzeptabel, der Umsatz hängt aber nicht allein von der Werbung ab.

„Je größer $R^2$, desto besser die Prognose.“ Stimmt das? Nein. Eine ganzrationale Funktion vierten Grades geht genau durch alle fünf Datenpunkte des Shops und hat $R^2=1$. Für 6 000 € Werbeausgaben sagt sie aber einen Umsatz von $-80\,000$ € voraus:

{% include graph.html
	funktionen='[
	 {"name":"f(x)", "term":"0.85*x+1.25", "beschreibung":"lineare Regression"},
	 {"name":"g(x)", "term":"-17/48*x^4+103/24*x^3-859/48*x^2+731/24*x-14.5", "beschreibung":"Funktion vierten Grades"}
	]'
	punkte='[
	 {"x":1,"y":2,"text":"(1 | 2)"},
	 {"x":2,"y":3.5,"text":"(2 | 3,5)"},
	 {"x":3,"y":3,"text":"(3 | 3)"},
	 {"x":4,"y":5,"text":"(4 | 5)"},
	 {"x":5,"y":5.5,"text":"(5 | 5,5)"}
	]'
	titel="Lineare Regression und Funktion vierten Grades"
	xachse="Werbeausgaben x in 1 000 €"
	yachse="Umsatz y in 10 000 €"
	xmin=0
	xmax=6.5
	ymin=-9
	ymax=9
%}

$R^2$ misst nur, wie gut die Funktion zu den **vorhandenen** Daten passt. Zusätzlich muss ihr Verlauf zum Sachzusammenhang passen. Ist $R^2$ bei zwei Funktionsarten fast gleich, ist die einfachere meist die bessere Wahl.

**Typische Fehler:**

- $x$- und $y$-Liste vertauschen
- Koeffizienten falsch zuordnen: Der GTR nennt sie $a$, $b$, $c$, …, die angezeigte Funktionsgleichung sagt, welcher wohin gehört.
- $R^2$ mit $r$ verwechseln: Zeigt der GTR beide Werte an, ist $R^2$ das Bestimmtheitsmaß.

Im folgenden Beispiel verwenden wir den [Casio fx-CG 20](https://www.casio-schulrechner.de/materialdatenbanken/data/Kurzanleitung_FX-CG20V2.pdf "Anleitung"). Andere Taschenrechner funktionieren ähnlich, z. B. der [Casio fx-CP400](https://www.casio-schulrechner.de/materialdatenbanken/data/Hilfekatalog%20Classpad%20400%20Sekundarstufe%20I.pdf "Anleitung").

{% include check-anker.html nummer="4" %}
