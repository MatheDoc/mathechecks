---
layout: module
title: "Differentialrechnung erklärt – Ableitung, Extrempunkte, Wendepunkte"
description: "Differentialrechnung ganzrationaler Funktionen: Änderungsrate, Tangente, Ableitungsgraph, Extrem- und Wendepunkte, Monotonie und Steckbriefaufgaben – anschaulich erklärt."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: differentialrechnung-ganzrationaler-funktionen
gebiet: analysis
permalink: /lernbereiche/analysis/differentialrechnung-ganzrationaler-funktionen/skript.html
---

# Differentialrechnung ganzrationaler Funktionen: Ableitung, Extrem- und Wendepunkte

## Einführung

Der Graph unten gehört zur ganzrationalen Funktion

$$f(x)=x^3-6x^2+9x.$$

Wer ihn beschreiben soll, achtet auf einige wenige Punkte. An ihnen lässt sich der ganze Verlauf festmachen.

{% include graph.html
   funktionen='[{"name":"f", "term":"x^3-6*x^2+9*x", "color":"#4363d8"}]'
   punkte='[
     {"x":0,"y":0,"text":"Nullstelle"},
     {"x":1,"y":4,"text":"Hochpunkt H(1|4)"},
     {"x":2,"y":2,"text":"Wendepunkt W(2|2)"},
     {"x":3,"y":0,"text":"Tiefpunkt T(3|0)"}
   ]'
   xmin=-1 xmax=5 ymin=-3 ymax=8
%}

- **Nullstellen** sind die Stellen, an denen der Graph die $x$-Achse trifft, also $f(x)=0$ gilt. Hier sind das $x=0$ und $x=3$.
- Ein **Hochpunkt** liegt höher als alle Punkte in seiner Umgebung, ein **Tiefpunkt** tiefer. Hier sind das $H(1\mid 4)$ und $T(3\mid 0)$. Beide heißen **Extrempunkte**, ihre $x$-Werte **Extremstellen**. Sie sind „lokal“ gemeint: Für $x>4$ steigt der Graph über $4$ hinaus, $H$ ist also nicht der höchste Punkt überhaupt.
- Zwischen den Extrempunkten **steigt** oder **fällt** der Graph durchgehend: Er steigt bis $x=1$, fällt zwischen $x=1$ und $x=3$ und steigt ab $x=3$ wieder. Dieses Verhalten heißt **Monotonie**.
- Der Graph ist gekrümmt. Bis $x=2$ beschreibt er (in $x$-Richtung durchlaufen) eine Rechtskurve, danach eine Linkskurve. Man sagt **rechtsgekrümmt** bzw. **linksgekrümmt**. Der Punkt, an dem die Krümmung wechselt, heißt **Wendepunkt**, hier $W(2\mid 2)$. Dort fällt der Graph am steilsten.
- Ein Sonderfall ist der **Sattelpunkt**: ein Wendepunkt mit waagrechter Tangente. Der Graph von $x^3$ hat im Ursprung einen solchen Punkt. Er wird dort kurz flach, steigt aber danach weiter.

Alle diese Punkte hängen an der **Steigung** des Graphen. In Hoch- und Tiefpunkt verläuft er waagrecht, die Steigung ist dort $0$. Im Wendepunkt ist sie am kleinsten. Am Graphen lassen sich die Punkte nur ungefähr ablesen. Die Differentialrechnung beschreibt die Steigung an jeder Stelle durch eine eigene Funktion, die **Ableitung**, und macht die besonderen Punkte damit exakt berechenbar.

## Von der Änderungsrate zur Ableitung

Der erste Schritt misst, wie stark sich eine Funktion ändert: zuerst im Durchschnitt über ein Intervall, dann genau an einer Stelle.

### Mittlere Änderungsrate

Die mittlere Änderungsrate beschreibt, wie stark sich eine Funktion in einem ganzen Intervall im Durchschnitt verändert. Für eine Funktion $f$ auf dem Intervall $[a;b]$ gilt:

$$m_{[a;b]} = \frac{f(b)-f(a)}{b-a}$$

Der Zähler misst die Änderung des Funktionswerts, der Nenner die Änderung der Stelle. Deshalb ist die mittlere Änderungsrate immer eine Art „Änderung pro Einheit“. Graphisch ist sie die Steigung der **Sekante**, also der Geraden durch die Punkte $(a\mid f(a))$ und $(b\mid f(b))$.

Für $f(x)=x^3-6x^2+9x$ gilt auf $[0;1]$

$$m_{[0;1]}=\frac{f(1)-f(0)}{1-0}=\frac{4-0}{1}=4.$$

Im Durchschnitt nimmt der Funktionswert also um $4$ pro $x$-Einheit zu. Auf $[1;3]$ ergibt sich $m_{[1;3]}=\frac{0-4}{2}=-2$: Der Funktionswert nimmt im Durchschnitt ab.

Eine positive mittlere Änderungsrate bedeutet, dass der Funktionswert im Durchschnitt zunimmt, eine negative, dass er im Durchschnitt abnimmt.

**Typische Fehler:**

- „Auf $[0;3]$ ist die mittlere Änderungsrate $0$, also ist $f$ dort konstant.“ Stimmt das? Nein. Es gilt zwar $f(0)=f(3)=0$, aber dazwischen steigt der Graph bis $4$ und fällt wieder. Die mittlere Änderungsrate vergleicht nur Anfang und Ende.
- Zähler und Nenner müssen in derselben Reihenfolge stehen: $f(b)-f(a)$ gehört zu $b-a$. Wer nur eine Reihenfolge vertauscht, erhält das falsche Vorzeichen.

{% include check-anker.html nummer="1" %}

### Momentane Änderungsrate und Ableitungsregeln

Die mittlere Änderungsrate betrachtet immer ein ganzes Intervall. Oft interessiert aber die Änderung **genau an einer Stelle**, zum Beispiel, wie steil der Graph im Wendepunkt fällt.

Die Idee ist: Man betrachtet immer kleinere Intervalle um eine Stelle $x_0$. Die mittlere Änderungsrate nähert sich dann einem festen Wert an. Dieser Grenzwert ist die **momentane Änderungsrate** oder **Ableitung** an der Stelle $x_0$.

Die sogenannte **h-Methode** beschreibt genau diesen Übergang. Man startet mit dem Punkt $P(x_0 \mid f(x_0))$ und nimmt einen zweiten Punkt $Q(x_0+h \mid f(x_0+h))$ in kleinem Abstand $h$ dazu. Die Sekante durch $P$ und $Q$ hat die Steigung

$$m_h = \frac{f(x_0+h)-f(x_0)}{h}.$$

Wenn $h$ immer kleiner wird, rückt $Q$ auf $P$ zu. Im Grenzfall wird aus der Sekante die **Tangente**, die den Graphen in $P$ berührt. Die Ableitung an der Stelle $x_0$ ist deshalb definiert als

$$f'(x_0)=\lim_{h \to 0} \frac{f(x_0+h)-f(x_0)}{h}.$$

Graphisch ist $f'(x_0)$ die Steigung der Tangente an den Graphen von $f$ im Punkt $P(x_0 \mid f(x_0))$.

Im Widget ist die Funktion $f(x)=x^2$ fest eingestellt. Stelle $x_0=1$ ein und verkleinere $h$ schrittweise. Beobachte zwei Dinge: Der Punkt $Q$ rückt an $P$ heran, und die Sekantensteigung $m_h$ nähert sich einem festen Wert. Welcher Wert ist das? Wiederhole das für $x_0=2$.

{% include widgets/widget-h-methode-ableitung.html %}

Für $x_0=1$ nähert sich $m_h$ dem Wert $2$, für $x_0=2$ dem Wert $4$. Die Steigung scheint immer das Doppelte von $x_0$ zu sein. Die Rechnung bestätigt das:

$$\begin{aligned}
f'(x_0) &= \lim_{h \to 0} \frac{(x_0+h)^2-x_0^2}{h} \\
&= \lim_{h \to 0} \frac{2x_0h+h^2}{h} \\
&= \lim_{h \to 0} (2x_0+h) = 2x_0
\end{aligned}$$

Das gilt an jeder Stelle. Schreibt man wieder $x$ statt $x_0$, erhält man die **Ableitungsfunktion** $f'(x)=2x$. Sie ordnet jeder Stelle die Steigung des Graphen zu.

Für jede neue Funktion diesen Grenzwert zu berechnen wäre mühsam. Für ganzrationale Funktionen genügen drei Regeln:

- **Potenzregel:** Aus $x^n$ wird $n \cdot x^{n-1}$. Der Exponent wandert als Faktor nach vorn und sinkt um $1$.
- **Faktorregel:** Ein konstanter Faktor bleibt erhalten: $(a\cdot x^n)'=a\cdot n\cdot x^{n-1}$.
- **Summenregel:** Eine Summe wird Summand für Summand abgeleitet. Eine Konstante ergibt die Ableitung $0$.

Die Ableitung einer ganzrationalen Funktion ist wieder ganzrational, ihr Grad ist um $1$ kleiner. Für die Funktion aus der Einführung gilt

$$f(x)=x^3-6x^2+9x, \qquad f'(x)=3x^2-12x+9.$$

Leitet man $f'$ erneut ab, erhält man die **zweite Ableitung** $f^{\prime\prime}(x)=6x-12$ und daraus die dritte, $f^{\prime\prime\prime}(x)=6$. Sie werden für Extrem- und Wendepunkte gebraucht.

Steht ein Funktionsterm als Produkt da, etwa $f(x)=x(x-3)^2$, gibt es für ganzrationale Funktionen einen einfachen Weg: **zuerst ausmultiplizieren, dann ableiten**.

**Typische Fehler:**

- „Die Ableitung von $9x$ ist $0$.“ Stimmt das? Nein: $9x=9x^1$ wird zu $9\cdot 1\cdot x^0=9$. Nur eine Konstante ohne $x$ fällt weg.
- „Ein Produkt leitet man faktorweise ab.“ Stimmt das? Nein. Für $(x^2-1)(x-2)$ ergäbe das $2x\cdot 1=2x$. Richtig ist nach dem Ausmultiplizieren $(x^3-2x^2-x+2)'=3x^2-4x-1$.

{% include check-anker.html nummer="2" %}

### Funktionswerte, Stellen und Tangentensteigungen

Sobald $f$ und $f'$ bekannt sind, kann man sehr gezielt mit ihnen arbeiten. Für $f(x)=x^3-6x^2+9x$ mit $f'(x)=3x^2-12x+9$ gibt es vier typische Fragen:

| Gesucht | Ansatz | Beispiel |
|---|---|---|
| Funktionswert an der Stelle $x_0$ | $x_0$ in $f(x)$ einsetzen | $f(4)=4$ |
| Stellen mit dem Funktionswert $y_0$ | $f(x)=y_0$ lösen | $f(x)=0$ für $x=0$ und $x=3$ |
| Tangentensteigung an der Stelle $x_0$ | $x_0$ in $f'(x)$ einsetzen | $f'(0)=9$ |
| Stellen mit der Steigung $m$ | $f'(x)=m$ lösen | $f'(x)=0$ für $x=1$ und $x=3$ |

Man muss also immer sauber unterscheiden: Geht es um den Wert der Funktion selbst oder um den Wert ihrer Ableitung? Ein Wert, der als „Stelle“ gegeben ist, wird eingesetzt. Ein Wert, der als Funktionswert oder Steigung gegeben ist, führt auf eine Gleichung.

Manchmal ist nach dem **Punkt** gefragt, an dem eine bestimmte Steigung vorliegt. Dann reicht $f'(x)=m$ allein nicht: Zu jeder gefundenen Stelle gehört noch der $y$-Wert $f(x)$. Die Steigung $0$ liegt zum Beispiel in den Punkten $(1\mid 4)$ und $(3\mid 0)$ vor, also im Hoch- und im Tiefpunkt.

**Typischer Fehler:** „Die Tangentensteigung an der Stelle $4$ ist $f(4)=4$.“ Stimmt das? Nein. Das ist der Funktionswert. Die Steigung ist $f'(4)=3\cdot 16-48+9=9$.

{% include check-anker.html nummer="3" %}

### Tangente und Normale

Die **Tangente** an den Graphen von $f$ an der Stelle $x_0$ ist die Gerade, die den Graphen im Punkt $P(x_0\mid f(x_0))$ berührt. Sie hat zwei Eigenschaften:

- Sie verläuft durch $P$, also $t(x_0)=f(x_0)$.
- Sie hat dort dieselbe Steigung wie der Graph, also $m=f'(x_0)$.

Damit ergibt sich ein fester Ablauf für die Gleichung $t(x)=mx+b$: Berührpunkt $f(x_0)$ berechnen, Steigung $f'(x_0)$ berechnen, beides in $y=mx+b$ einsetzen und nach $b$ auflösen.

Für $f(x)=x^3-6x^2+9x$ an der Stelle $x_0=2$ ist $f(2)=2$ und $f'(2)=-3$. Aus $2=-3\cdot 2+b$ folgt $b=8$, also $t(x)=-3x+8$. Das ist die **Wendetangente**: Sie verläuft durch den Wendepunkt $W(2\mid 2)$.

Die **Normale** steht im Berührpunkt senkrecht auf der Tangente. Für senkrechte Geraden gilt $m_t\cdot m_n=-1$. Die Normale hat also die Steigung

$$m_n=-\frac{1}{f'(x_0)}.$$

Im Wendepunkt ist das $m_n=-\frac{1}{-3}=\frac{1}{3}$. Aus $2=\frac{1}{3}\cdot 2+b$ folgt $b=\frac{4}{3}$, also $n(x)=\frac{1}{3}x+\frac{4}{3}$.

**Sonderfall:** Ist $f'(x_0)=0$, verläuft die Tangente waagrecht: $t(x)=f(x_0)$. Im Hochpunkt $H(1\mid 4)$ ist das $t(x)=4$. Die Normale ist dann die senkrechte Gerade $x=x_0$ und keine Funktion.

Soll man **prüfen, ob eine gegebene Gerade Tangente ist**, prüft man beide Eigenschaften: Geht die Gerade durch den Punkt des Graphen, und hat sie dort die Steigung $f'(x_0)$? Fehlt eine der beiden, ist sie keine Tangente.

**Typische Fehler:**

- „Die Normale hat die Steigung $-m$.“ Stimmt das? Nein. Bei $m=-3$ hätte die Normale dann die Steigung $3$. Senkrecht steht sie aber nur mit $\frac{1}{3}$, denn $-3\cdot\frac{1}{3}=-1$.
- „Eine Gerade, die den Graphen in $P$ schneidet, ist dort Tangente.“ Stimmt das? Nein. Eine Tangente muss im Berührpunkt auch dieselbe Steigung haben.

{% include check-anker.html nummer="4" %}

## Graphen von Funktion und Ableitung

Der Graph von $f'$ zeigt die Steigung von $f$ an jeder Stelle. Deshalb lassen sich viele Eigenschaften von $f$ schon an ihm ablesen, ohne $f$ zu kennen.

### Vom Ableitungsgraphen zur Ausgangsfunktion

Zwischen dem Graphen von $f$ und dem Graphen von $f'$ gibt es einen engen Zusammenhang:

- Wo $f'(x)>0$ gilt, steigt $f$. Wo $f'(x)<0$ gilt, fällt $f$.
- Wo $f'(x)=0$ gilt, hat $f$ eine waagrechte Tangente.
- Je größer der Betrag $\lvert f'(x) \rvert$ ist, desto steiler verläuft der Graph von $f$.

Der Graph unten zeigt die Ableitung $f'(x)=3x^2-12x+9$ der Funktion aus der Einführung.

{% include graph.html
   funktionen='[{"name":"f′", "term":"3*x^2-12*x+9", "color":"#e6194b"}]'
   xmin=-1 xmax=5 ymin=-4 ymax=10
%}

Für **Extremstellen** von $f$ schaut man auf die Nullstellen von $f'$ und deren Vorzeichenwechsel:

- Vorzeichenwechsel von $+$ nach $-$: Der Graph von $f$ steigt erst und fällt dann, also **Hochpunkt**. Das passiert bei $x=1$.
- Vorzeichenwechsel von $-$ nach $+$: Der Graph von $f$ fällt erst und steigt dann, also **Tiefpunkt**. Das passiert bei $x=3$.

Für **Wendestellen** von $f$ schaut man auf die Extremstellen von $f'$. An einer Wendestelle ist die Steigung von $f$ lokal am größten oder am kleinsten, $f'$ hat dort also einen Hoch- oder Tiefpunkt. Der Graph von $f'$ hat bei $x=2$ einen Tiefpunkt: Die Steigung von $f$ ist dort minimal. Links davon nimmt sie ab (Rechtskurve), rechts davon zu (Linkskurve). Ein Tiefpunkt von $f'$ gehört also zum Wechsel von rechtsgekrümmt nach linksgekrümmt, ein Hochpunkt von $f'$ zum Wechsel von links- nach rechtsgekrümmt.

Aus dem Graphen von $f'$ lassen sich nur die **$x$-Werte** der besonderen Punkte von $f$ ablesen. Über die $y$-Werte sagt er nichts, denn $f$ und $f+5$ haben dieselbe Ableitung.

**Typischer Fehler:** „$f'$ hat bei $x=2$ einen Tiefpunkt, also hat $f$ dort einen Tiefpunkt.“ Stimmt das? Nein. Ein Tiefpunkt von $f'$ bedeutet minimale Steigung, also eine Wendestelle von $f$. Tiefpunkte von $f$ liegen dort, wo $f'$ von $-$ nach $+$ wechselt.

{% include check-anker.html nummer="5" %}

### Graphen von Funktion und Ableitung zuordnen

Sind mehrere Graphen gegeben und soll man entscheiden, welcher zu $f$ und welcher zu $f'$ gehört, helfen dieselben Zusammenhänge in umgekehrter Richtung. Zu jedem Paar gilt:

- Der Grad sinkt beim Ableiten um $1$. Zu einem kubischen Graphen gehört eine Parabel als Ableitungsgraph, zu einer Parabel eine Gerade.
- Wo der Graph von $f$ einen Hoch- oder Tiefpunkt hat, hat der Graph von $f'$ eine Nullstelle.
- Wo $f$ steigt, liegt der Graph von $f'$ oberhalb der $x$-Achse, wo $f$ fällt, unterhalb.
- Wo $f$ einen Wendepunkt hat, hat $f'$ einen Hoch- oder Tiefpunkt.

Ein bewährter Ablauf: Zuerst prüfen, ob eine Zusatzangabe wie $g(0)=1$ oder $f'(1)=2$ einen Graphen eindeutig festlegt. Damit ist ein Graph gefunden, und sein Partner folgt über die Zusammenhänge oben. Dann wird das übrige Paar geprüft. Oft ist ein zusätzlicher Graph dabei, der zu keinem Paar gehört. Er passt zu keiner Ableitungsbeziehung und bleibt übrig.

**Typischer Fehler:** „Die Nullstellen von $f$ und von $f'$ liegen an denselben Stellen.“ Stimmt das? Nein. Für die Funktion aus der Einführung hat $f$ die Nullstellen $0$ und $3$, $f'$ die Nullstellen $1$ und $3$. Die Nullstellen von $f'$ gehören zu den waagrechten Tangenten von $f$; dass $x=3$ zu beiden gehört, liegt nur daran, dass der Tiefpunkt hier auf der $x$-Achse liegt.

{% include check-anker.html nummer="6" %}

## Extrempunkte und Monotonie

Jetzt werden Extrempunkte und Monotonieverhalten aus dem Funktionsterm berechnet statt am Graphen abgelesen.

### Extrempunkte berechnen

In einem Hoch- oder Tiefpunkt ist die Tangente waagrecht. Rechnerisch beginnt man deshalb mit der **notwendigen Bedingung**:

$$f'(x_0)=0$$

Solche Stellen sind zunächst nur **Kandidaten**, denn auch ein Sattelpunkt hat eine waagrechte Tangente. Ob wirklich ein Hoch- oder Tiefpunkt vorliegt, entscheidet in einfachen Fällen die zweite Ableitung (**hinreichende Bedingung**):

- $f'(x_0)=0$ und $f^{\prime\prime}(x_0)<0$: Hochpunkt (der Graph ist rechtsgekrümmt)
- $f'(x_0)=0$ und $f^{\prime\prime}(x_0)>0$: Tiefpunkt (der Graph ist linksgekrümmt)

Zum vollständigen Extrempunkt gehört immer auch der $y$-Wert $f(x_0)$. Für die Funktion aus der Einführung liefert $f'(x)=0$ die Kandidaten $x=1$ und $x=3$. Mit $f^{\prime\prime}(1)=-6<0$ und $f^{\prime\prime}(3)=6>0$ ergeben sich $H(1\mid 4)$ und $T(3\mid 0)$, genau die Punkte aus dem Graphen.

Eine ganzrationale Funktion vom Grad $n$ hat höchstens $n-1$ Extremstellen, denn $f'$ hat höchstens $n-1$ Nullstellen. Eine quadratische Funktion hat genau einen Extrempunkt, ihren Scheitelpunkt. Eine kubische Funktion hat zwei oder keinen.

**Typischer Fehler:** „$f'(x_0)=0$, also liegt bei $x_0$ ein Extrempunkt vor.“ Stimmt das? Nicht immer. Die notwendige Bedingung allein reicht nicht, erst $f^{\prime\prime}(x_0)\neq 0$ entscheidet.

{% include check-anker.html nummer="7" %}

### Monotonieintervalle

Eine Funktion heißt auf einem Intervall **streng monoton wachsend**, wenn ihr Graph dort durchgehend steigt, und **streng monoton fallend**, wenn er durchgehend fällt. Das Vorzeichen von $f'$ liefert dafür den direkten Test:

- $f'(x)>0$ im Inneren eines Intervalls: $f$ ist dort streng monoton wachsend
- $f'(x)<0$ im Inneren eines Intervalls: $f$ ist dort streng monoton fallend

Praktisch geht man so vor:

1. Nullstellen von $f'$ bestimmen.
2. Diese Stellen zerlegen die Zahlengerade in Intervalle.
3. In jedem Intervall das Vorzeichen von $f'$ an einer Teststelle prüfen.
4. Aus dem Vorzeichen die Monotonie folgern.

Für $f'(x)=3x^2-12x+9$ mit den Nullstellen $1$ und $3$ ergibt sich:

| Intervall | $x<1$ | $1<x<3$ | $x>3$ |
|---|---|---|---|
| Teststelle | $f'(0)=9$ | $f'(2)=-3$ | $f'(4)=9$ |
| Vorzeichen von $f'$ | $+$ | $-$ | $+$ |
| Monotonie von $f$ | wachsend | fallend | wachsend |

Also ist $f$ auf $(-\infty;1]$ und auf $[3;\infty)$ streng monoton wachsend und auf $[1;3]$ streng monoton fallend. Die Grenzen dürfen zu den Intervallen gehören: Dass die Steigung an einer einzelnen Stelle $0$ ist, ändert nichts daran, dass der Graph auf dem ganzen Intervall steigt bzw. fällt.

Die Extrempunkte ergeben sich nebenbei: Wo die Monotonie von wachsend zu fallend wechselt, liegt ein Hochpunkt, im umgekehrten Fall ein Tiefpunkt.

{% include check-anker.html nummer="8" %}

### Sonderfall: Auch die zweite Ableitung ist null

Manchmal versagt der Test mit der zweiten Ableitung. An einer Kandidatenstelle gilt dann gleichzeitig

$$f'(x_0)=0 \quad\text{und}\quad f^{\prime\prime}(x_0)=0.$$

Dann lässt sich aus $f^{\prime\prime}$ keine Entscheidung ableiten. Man schaut stattdessen direkt auf den **Vorzeichenwechsel von $f'$** links und rechts von $x_0$:

- mit Vorzeichenwechsel: Extremstelle (von $+$ nach $-$ Hochpunkt, von $-$ nach $+$ Tiefpunkt)
- ohne Vorzeichenwechsel: keine Extremstelle, sondern ein **Sattelpunkt**

Zwei einfache Funktionen zeigen, dass beides vorkommt:

- $f(x)=x^3$: $f'(x)=3x^2$ ist links und rechts von $0$ positiv. Kein Vorzeichenwechsel, also Sattelpunkt im Ursprung.
- $f(x)=x^4$: $f'(x)=4x^3$ wechselt bei $0$ von $-$ nach $+$. Also Tiefpunkt im Ursprung, obwohl auch $f^{\prime\prime}(0)=0$ gilt.

Übersichtlich wird das mit einer Vorzeichentabelle wie bei der Monotonie. Weil $f'$ dort ohnehin vollständig untersucht wird, liefert sie Extrempunkte, Sattelpunkte und Monotonieintervalle in einem Durchgang. Steht $f'$ als Produkt da, zum Beispiel $f'(x)=4(x-1)^2(x+2)$, lässt sich das Vorzeichen auch faktorweise bestimmen: Ein quadrierter Faktor wechselt sein Vorzeichen nie, deshalb gibt es bei $x=1$ keinen Vorzeichenwechsel.

**Typischer Fehler:** „Aus $f^{\prime\prime}(x_0)=0$ folgt, dass bei $x_0$ kein Extrempunkt liegt.“ Stimmt das? Nein, wie $x^4$ zeigt. $f^{\prime\prime}(x_0)=0$ heißt nur, dass dieser Test keine Antwort gibt.

{% include check-anker.html nummer="9" %}

## Wendepunkte und Krümmung

Für die Krümmung übernimmt $f^{\prime\prime}$ die Rolle, die $f'$ für die Monotonie hat. Die Verfahren laufen deshalb parallel zu denen für Extrempunkte.

### Wendepunkte berechnen

An einer Wendestelle wechselt die Krümmung des Graphen. Gleichzeitig ist dort die Steigung lokal am größten oder am kleinsten, $f'$ hat also eine Extremstelle. Das liefert die **notwendige Bedingung**

$$f^{\prime\prime}(x_0)=0.$$

Auch hier entstehen zunächst nur Kandidaten. In einfachen Fällen genügt die dritte Ableitung als **hinreichende Bedingung**:

$$f^{\prime\prime}(x_0)=0 \quad\text{und}\quad f^{\prime\prime\prime}(x_0)\neq 0.$$

Das Vorzeichen von $f^{\prime\prime\prime}(x_0)$ sagt zusätzlich, welche Art von Wendestelle vorliegt:

- $f^{\prime\prime\prime}(x_0)>0$: Wechsel von rechtsgekrümmt nach linksgekrümmt, die Steigung ist dort **minimal**
- $f^{\prime\prime\prime}(x_0)<0$: Wechsel von linksgekrümmt nach rechtsgekrümmt, die Steigung ist dort **maximal**

Für $f(x)=x^3-6x^2+9x$ liefert $f^{\prime\prime}(x)=6x-12=0$ den Kandidaten $x=2$. Wegen $f^{\prime\prime\prime}(2)=6>0$ ist das eine Wendestelle mit minimaler Steigung, und mit $f(2)=2$ ergibt sich $W(2\mid 2)$. Die minimale Steigung ist $f'(2)=-3$: Hier fällt der Graph am steilsten.

Eine kubische Funktion hat immer genau einen Wendepunkt, denn $f^{\prime\prime}$ ist linear und $f^{\prime\prime\prime}$ eine Konstante ungleich $0$. Eine quadratische Funktion hat keinen, ihre Krümmung wechselt nie.

**Typischer Fehler:** „Am Wendepunkt ist die Steigung $0$.“ Stimmt das? Nur beim Sattelpunkt. Im Allgemeinen ist an einer Wendestelle $f^{\prime\prime}=0$, nicht $f'=0$. Im Beispiel ist die Steigung dort $-3$.

{% include check-anker.html nummer="10" %}

### Krümmungsintervalle

So wie $f'$ die Monotonie steuert, steuert $f^{\prime\prime}$ die Krümmung:

- $f^{\prime\prime}(x)>0$: linksgekrümmt (konvex), die Steigung nimmt zu
- $f^{\prime\prime}(x)<0$: rechtsgekrümmt (konkav), die Steigung nimmt ab

Auch das Vorgehen ist analog:

1. Nullstellen von $f^{\prime\prime}$ bestimmen.
2. Die Zahlengerade dadurch in Intervalle zerlegen.
3. In jedem Intervall das Vorzeichen von $f^{\prime\prime}$ an einer Teststelle prüfen.
4. Daraus die Krümmung folgern.

Für $f^{\prime\prime}(x)=6x-12$ ist $f^{\prime\prime}(0)=-12<0$ und $f^{\prime\prime}(3)=6>0$. Der Graph ist also auf $(-\infty;2]$ rechtsgekrümmt und auf $[2;\infty)$ linksgekrümmt, wie in der Einführung beobachtet.

Wer die Monotonieintervalle über $f'$ sicher bestimmt, kann die Krümmungsintervalle mit derselben Tabelle über $f^{\prime\prime}$ bestimmen. Nur die Deutung der Vorzeichen ist eine andere.

**Typischer Fehler:** „Wo der Graph steigt, ist er linksgekrümmt.“ Stimmt das? Nein. Monotonie und Krümmung sind unabhängig voneinander. Der Graph von $f$ steigt für $x<1$, ist dort aber rechtsgekrümmt.

{% include check-anker.html nummer="11" %}

### Sonderfall: Auch die dritte Ableitung ist null

Auch bei Wendestellen gibt es Fälle, in denen der einfache Test versagt. Gilt an einer Kandidatenstelle

$$f^{\prime\prime}(x_0)=0 \quad\text{und}\quad f^{\prime\prime\prime}(x_0)=0,$$

dann gibt die dritte Ableitung keine Antwort. Es gilt wieder dasselbe Prinzip wie bei den Extremstellen: Nicht die Ableitung an der Stelle selbst entscheidet, sondern der **Vorzeichenwechsel von $f^{\prime\prime}$** links und rechts von $x_0$.

- mit Vorzeichenwechsel: Wendestelle
- ohne Vorzeichenwechsel: keine Wendestelle

Wieder zeigen zwei einfache Funktionen, dass beides vorkommt:

- $f(x)=x^4$: $f^{\prime\prime}(x)=12x^2$ ist links und rechts von $0$ positiv. Kein Vorzeichenwechsel, also keine Wendestelle. Der Graph ist überall linksgekrümmt.
- $f(x)=x^5$: $f^{\prime\prime}(x)=20x^3$ wechselt bei $0$ von $-$ nach $+$. Also Wendestelle im Ursprung, obwohl auch $f^{\prime\prime\prime}(0)=0$ gilt.

Eine Vorzeichentabelle für $f^{\prime\prime}$ liefert dann Wendestellen und Krümmungsintervalle zugleich.

{% include check-anker.html nummer="12" %}

## Lokale und globale Aussagen

Hoch- und Tiefpunkte vergleichen einen Punkt nur mit seiner Umgebung. Oft ist aber nach dem größten oder kleinsten Wert auf einem ganzen Intervall gefragt.

### Globale Extremwerte auf Intervallen

Ein lokaler Hochpunkt ist noch kein globales Maximum. Die Funktion aus der Einführung hat den Hochpunkt $H(1\mid 4)$, auf dem Intervall $[0{,}5;5]$ ist aber $f(5)=20$ deutlich größer.

Für **globale** Extremwerte auf einem Intervall werden deshalb alle Kandidaten verglichen:

- lokale Extremstellen im Inneren des Intervalls,
- Randstellen des Intervalls,
- bei unbeschränkten Intervallen zusätzlich das Verhalten für $x \to \pm\infty$.

Erst der Vergleich der Funktionswerte entscheidet: Der größte Wert ist das **globale Maximum**, der kleinste das **globale Minimum**. Auf $[0{,}5;5]$ sind die Kandidaten $f(0{,}5)=3{,}125$, $f(1)=4$, $f(3)=0$ und $f(5)=20$. Das globale Maximum ist $20$ an der Stelle $x=5$, das globale Minimum $0$ an der Stelle $x=3$.

Auf einem unbeschränkten Intervall kann ein globales Extremum fehlen. Auf $[0;\infty)$ wachsen die Funktionswerte für $x\to\infty$ über alle Grenzen, ein globales Maximum gibt es dort nicht. Man notiert dann das Verhalten: $f(x)\to+\infty$ für $x\to+\infty$. Für das Verhalten im Unendlichen entscheidet der Summand mit der höchsten Potenz: Bei $x^3$ mit positivem Faktor gehen die Werte für $x\to+\infty$ gegen $+\infty$ und für $x\to-\infty$ gegen $-\infty$.

**Typischer Fehler:** „Der Hochpunkt ist das globale Maximum.“ Stimmt das? Nur, wenn kein Randwert größer ist. Die Randstellen gehören immer zu den Kandidaten.

{% include check-anker.html nummer="13" %}

### Größte und kleinste Steigung auf Intervallen

Jetzt wird nicht mehr $f(x)$ selbst verglichen, sondern die **Steigung** $f'(x)$. Die Frage lautet also: Wo hat die Funktion $f'$ auf dem betrachteten Intervall ihr globales Maximum oder Minimum?

Die Kandidatenlogik bleibt dieselbe, nur eine Ableitung höher:

- innere Kandidaten: Stellen mit $f^{\prime\prime}(x)=0$, also die Wendestellen von $f$,
- Randstellen des Intervalls,
- bei unbeschränkten Intervallen zusätzlich das Verhalten von $f'(x)$ für $x \to \pm\infty$.

Für $f(x)=x^3-6x^2+9x$ auf $[0;5]$ sind die Kandidaten $f'(0)=9$, $f'(2)=-3$ und $f'(5)=24$. Die Steigung ist an der Stelle $x=5$ mit $24$ am größten und an der Wendestelle $x=2$ mit $-3$ am kleinsten.

Das ist ein wichtiger Perspektivwechsel: Man untersucht weiter dieselbe Funktion $f$, aber verglichen werden nicht die Funktionswerte, sondern die Werte der Ableitung.

**Typischer Fehler:** „Die größte Steigung liegt im Hochpunkt.“ Stimmt das? Nein. Im Hochpunkt ist die Steigung $0$. Die Kandidaten für extreme Steigungen sind die Wendestellen und die Ränder.

{% include check-anker.html nummer="14" %}

## Funktionen aus Bedingungen bestimmen

Bisher war die Funktion gegeben und ihre besonderen Punkte gesucht. Bei Steckbriefaufgaben ist es umgekehrt.

### Steckbriefaufgaben

Bei Steckbriefaufgaben ist die Funktionsgleichung nicht gegeben, sondern soll aus Eigenschaften ihres Graphen erst aufgebaut werden. Man startet mit einem **Ansatz** für den gegebenen Grad, zum Beispiel für den dritten Grad

$$f(x)=ax^3+bx^2+cx+d.$$

**Symmetrie** spart Koeffizienten:

- Ist der Graph **achsensymmetrisch zur $y$-Achse**, kommen nur gerade Exponenten vor, etwa $f(x)=ax^4+bx^2+c$.
- Ist der Graph **punktsymmetrisch zum Ursprung**, kommen nur ungerade Exponenten vor, etwa $f(x)=ax^3+bx$ oder $f(x)=ax^5+bx^3+cx$.

Danach werden die Angaben in Gleichungen übersetzt:

| Angabe | Gleichung(en) |
|---|---|
| Der Graph verläuft durch $P(x_P\mid y_P)$. | $f(x_P)=y_P$ |
| $f$ hat bei $x_N$ eine Nullstelle. | $f(x_N)=0$ |
| Der Graph schneidet die $y$-Achse bei $y_0$. | $f(0)=y_0$ |
| An der Stelle $x_0$ hat der Graph die Steigung $m$. | $f'(x_0)=m$ |
| Im Punkt $E(x_E\mid y_E)$ liegt ein Extrempunkt. | $f(x_E)=y_E$ und $f'(x_E)=0$ |
| Im Punkt $W(x_W\mid y_W)$ liegt ein Wendepunkt. | $f(x_W)=y_W$ und $f^{\prime\prime}(x_W)=0$ |
| Im Punkt $S(x_S\mid y_S)$ liegt ein Sattelpunkt. | $f(x_S)=y_S$, $f'(x_S)=0$ und $f^{\prime\prime}(x_S)=0$ |
| Die Tangente in $x_0$ hat die Gleichung $t(x)=mx+b$. | $f(x_0)=t(x_0)$ und $f'(x_0)=m$ |

Man braucht genau so viele Gleichungen wie unbekannte Koeffizienten. Für die Funktion aus der Einführung reichen der Hochpunkt $H(1\mid 4)$ und der Tiefpunkt $T(3\mid 0)$: Sie liefern vier Gleichungen für die vier Koeffizienten, und das Gleichungssystem hat die Lösung $a=1$, $b=-6$, $c=9$, $d=0$.

Das lineare Gleichungssystem lässt sich mit dem Gauß-Algorithmus oder dem Taschenrechner lösen. Oft liefern einzelne Bedingungen sofort einen Koeffizienten, etwa $f(0)=y_0$ direkt das Absolutglied. Zum Schluss lohnt eine Kontrolle: Ist bei einem angegebenen Hochpunkt tatsächlich $f^{\prime\prime}(x_E)<0$?

**Typischer Fehler:** „Ein Extrempunkt liefert eine Gleichung.“ Stimmt das? Nein, zwei: Der Punkt liegt auf dem Graphen, und die Steigung ist dort $0$. Ebenso liefert ein Wendepunkt zwei Gleichungen.

{% include check-anker.html nummer="15" %}
