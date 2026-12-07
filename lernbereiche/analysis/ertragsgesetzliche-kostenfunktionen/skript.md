---
layout: module
title: "Ertragsgesetzliche Kostenfunktionen erklärt – Nachweis und Kennzahlen"
description: "Ertragsgesetzliche Kostenfunktionen erklärt: rechnerischer Nachweis, Kostenkennzahlen graphisch und rechnerisch, Steckbriefaufgaben und Kostenfunktionen mit Parameter."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: ertragsgesetzliche-kostenfunktionen
gebiet: analysis
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/skript.html
---

# Ertragsgesetzliche Kostenfunktionen: Nachweis, Kennzahlen und Berechnungen

## Einführung

Die Velotec GmbH stellt Fahrradanhänger her. Gerechnet wird in Mengeneinheiten (ME) und Geldeinheiten (GE), dabei ist 1 ME = 100 Anhänger und 1 GE = 1 000 €. Das Controlling beschreibt die Gesamtkosten durch

$$
K(x)=0{,}5x^3-6x^2+30x+48 \qquad (x \text{ in ME},\ K(x) \text{ in GE}).
$$

Kann diese Funktion Velotecs Kosten überhaupt sinnvoll beschreiben? Ein Blick auf einige Werte hilft:

| Menge $x$ in ME | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Kosten $K(x)$ in GE | 48 | 88 | 104 | 120 | 160 | 248 |

Ohne Produktion fallen 48 GE an: Miete, Maschinen und Gehälter sind die **Fixkosten**. Danach steigen die Kosten immer, aber unterschiedlich schnell. Von 0 auf 2 ME kommen 40 GE hinzu, von 2 auf 4 ME nur noch 16 GE. Die Kosten steigen also zunächst immer langsamer, weil sich die Maschinen besser auslasten lassen (**degressiver** Kostenanstieg). Ab 4 ME steigen sie immer schneller, von 8 auf 10 ME schon um 88 GE, etwa durch Überstunden und Verschleiß (**progressiver** Kostenanstieg).

Diesen typischen Verlauf nennt man **ertragsgesetzlich**. Er lässt sich durch eine ganzrationale Funktion dritten Grades beschreiben, deren Graph s-förmig ansteigt. Der Übergang vom degressiven zum progressiven Kostenanstieg liegt an der Wendestelle von $K$, bei Velotec bei $x_w=4$ ME.

## Ertragsgesetzlichkeit nachweisen

Nicht jede Funktion dritten Grades beschreibt einen ertragsgesetzlichen Kostenverlauf. Die Kriterien dafür lassen sich am Graphen erkennen und rechnerisch nachweisen, auch wenn die Funktion einen Parameter enthält.

### Ertragsgesetzlichen Verlauf prüfen

Velotecs Kostenfunktion $K(x)=0{,}5x^3-6x^2+30x+48$ steigt erst degressiv, dann progressiv. Eine Funktion beschreibt einen solchen **ertragsgesetzlichen** Kostenverlauf, wenn sie vier Kriterien erfüllt:

- **Funktionsart:** $K$ ist ganzrational dritten Grades, $K(x)=ax^3+bx^2+cx+d$.
- **Fixkosten:** Der $y$-Achsenabschnitt ist positiv, $K(0)>0$. Ohne Produktion fallen Kosten an.
- **Monotonie:** $K$ ist monoton wachsend, $K'(x)\geq 0$. Mehr Produktion kostet nie weniger.
- **Wendestelle:** Die Wendestelle ist positiv, $x_w>0$. Erst dann gibt es eine degressive und eine progressive Phase.

Die Grafik zeigt neben $K$ drei weitere Funktionen dritten Grades. Woran scheitern sie?

{% include graph.html
   funktionen='[
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion"},
    {"name":"f(x)", "term":"0.5*x^3-6*x^2+30*x-50", "beschreibung":"f(x)"},
    {"name":"g(x)", "term":"0.5*x^3-6*x^2+15*x+48", "beschreibung":"g(x)"},
    {"name":"h(x)", "term":"0.5*x^3+1.5*x^2+7.5*x+110.5", "beschreibung":"h(x)"}
   ]'
    punkte='[
     {"x":0,"y":-50,"text":"negativer y-Abschnitt"},
     {"x":4,"y":44,"text":"in einem Bereich streng monoton fallend"},
     {"x":-1,"y":104,"text":"negative Wendestelle"}
   ]'
   titel="Welche Funktion ist ertragsgesetzlich?"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=-4
   xmax=10
   ymin=-60
   ymax=200
%}

Nur $K$ erfüllt alle Kriterien. Die anderen Funktionen scheitern jeweils an einem:

- $f(x)=0{,}5x^3-6x^2+30x-50$ hat einen negativen $y$-Achsenabschnitt, also negative Fixkosten.
- $g(x)=0{,}5x^3-6x^2+15x+48$ fällt zwischen etwa 1,6 ME und 6,4 ME. Mehr Anhänger würden dort weniger kosten.
- $h(x)=0{,}5x^3+1{,}5x^2+7{,}5x+110{,}5$ hat die Wendestelle $x_w=-1$. Für $x\geq 0$ steigen die Kosten nur progressiv.

**Kriterien an der Ableitung.** Monotonie und Wendestelle lassen sich auch am Graphen der Grenzkostenfunktion $K'$ ablesen. $K$ wächst monoton, wenn der Graph von $K'$ nie unter der $x$-Achse liegt. Die Wendestelle von $K$ ist die Tiefpunktstelle von $K'$.

{% include graph.html
   funktionen='[
    {"name":"K′(x)", "term":"1.5*x^2-12*x+30", "beschreibung":"Ableitung von K"},
    {"name":"g′(x)", "term":"1.5*x^2-12*x+15", "beschreibung":"Ableitung von g"},
    {"name":"h′(x)", "term":"1.5*x^2+3*x+7.5", "beschreibung":"Ableitung von h"}
   ]'
    punkte='[
     {"x":4,"y":6,"text":"Tiefpunkt von K′ bei x = 4: Wendestelle von K"},
     {"x":4,"y":-9,"text":"g′ negativ: g fällt"},
     {"x":-1,"y":6,"text":"Tiefpunkt von h′ bei x = −1: negative Wendestelle von h"}
   ]'
   titel="Grenzkostenfunktionen"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=-3
   xmax=10
   ymin=-10
   ymax=50
%}

Den $y$-Achsenabschnitt zeigt $K'$ nicht: $f$ unterscheidet sich von $K$ nur in der Konstanten, beide haben dieselbe Ableitung.

**Rechnerischer Nachweis.** Fixkosten und Wendestelle sind schnell geprüft: $K(0)=48>0$, und $K^{\prime\prime}(x)=3x-12=0$ liefert $x_w=4>0$. Für die Monotonie werden die Nullstellen von $K'(x)=1{,}5x^2-12x+30$ gesucht. Nach Division durch $1{,}5$ liefert die $pq$-Formel

$$
x_{1,2}=4\pm\sqrt{16-20}=4\pm\sqrt{-4}.
$$

Der Term unter der Wurzel ist negativ, $K'$ hat keine Nullstelle und ist wegen des positiven Leitkoeffizienten überall positiv. Ist der Term unter der Wurzel gleich null, hat $K$ einen Sattelpunkt und wächst trotzdem monoton. Ist er positiv, hat $K$ einen Hoch- und einen Tiefpunkt und fällt dazwischen, so wie $g$.

„$K^{\prime\prime}(x)=0$ hat eine positive Lösung, also ist $K$ ertragsgesetzlich.“ Stimmt das? Nein. Auch $g$ hat die Wendestelle 4, fällt aber in einem Bereich. Jedes Kriterium muss einzeln geprüft werden, entscheidend ist meist die Monotonie.

{% include check-anker.html nummer="1" %}

### Ertragsgesetzlichkeit bei Funktionenscharen

Velotecs Anhänger bestehen zum großen Teil aus Aluminium, und der Aluminiumpreis schwankt. Im Koeffizienten vor $x$ steht deshalb statt der festen Zahl 30 ein Parameter $a$:

$$
K_a(x)=0{,}5x^3-6x^2+ax+48
$$

Zu jedem Wert von $a$ gehört eine eigene Kostenfunktion, zusammen bilden sie eine **Funktionenschar**. Für welche Werte von $a$ ist $K_a$ ertragsgesetzlich? Die Grafik zeigt vier Funktionen der Schar.

{% include graph.html
   funktionen='[
    {"name":"K<sub>40</sub>(x)", "term":"0.5*x^3-6*x^2+40*x+48", "beschreibung":"K<sub>40</sub>(x)"},
    {"name":"K<sub>30</sub>(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"K<sub>30</sub>(x)"},
    {"name":"K<sub>24</sub>(x)", "term":"0.5*x^3-6*x^2+24*x+48", "beschreibung":"K<sub>24</sub>(x)"},
    {"name":"K<sub>15</sub>(x)", "term":"0.5*x^3-6*x^2+15*x+48", "beschreibung":"K<sub>15</sub>(x)"}
   ]'
   titel="Kostenfunktionen für verschiedene Werte von a"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=10
   ymin=0
   ymax=300
%}

$K_{40}$ und $K_{30}$ steigen überall. $K_{24}$ hat bei 4 ME eine waagerechte Tangente, steigt aber weiter. $K_{15}$ fällt in einem Bereich und ist nicht ertragsgesetzlich. Wo genau liegt die Grenze?

**Grundidee.** Die Kriterien werden in Abhängigkeit von $a$ geprüft. Fixkosten und Wendestelle hängen hier nicht von $a$ ab: $K_a(0)=48>0$ und $K_a^{\prime\prime}(x)=3x-12$ liefert immer $x_w=4$. Es entscheidet die Monotonie. Die Nullstellen von $K_a'(x)=1{,}5x^2-12x+a$ ergeben sich nach Division durch $1{,}5$ mit der $pq$-Formel:

$$
x_{1,2}=4\pm\sqrt{16-\tfrac{2}{3}a}
$$

$K_a$ wächst monoton, wenn der Term unter der Wurzel nicht positiv ist. Das führt auf eine lineare Ungleichung:

$$
16-\tfrac{2}{3}a\leq 0 \quad\Leftrightarrow\quad a\geq 24
$$

Für $a\geq 24$ ist $K_a$ ertragsgesetzlich. Das passt zur Grafik: $K_{24}$ liegt genau auf der Grenze, $K_{15}$ darunter.

**Parameter vor $x^2$.** Steht der Parameter vor $x^2$, etwa in $K_b(x)=0{,}5x^3-bx^2+30x+48$, wird die Ungleichung quadratisch. Der Term unter der Wurzel ist $\frac{4}{9}b^2-20$, die Bedingung $\frac{4}{9}b^2-20\leq 0$ führt auf $b^2\leq 45$, also $-\sqrt{45}\leq b\leq\sqrt{45}$. Eine quadratische Ungleichung hat zwei Grenzen, beide müssen beachtet werden. Hier hängt außerdem die Wendestelle $x_w=\frac{2}{3}b$ vom Parameter ab und ist nur für $b>0$ positiv. Zusammen ist $K_b$ für $0 < b\leq\sqrt{45}\approx 6{,}7$ ertragsgesetzlich.

„$a\geq 24$ und $a=24$ ist ausgeschlossen, weil $K_{24}$ eine waagerechte Tangente hat.“ Stimmt das? Nein. Monoton wachsend verlangt nur $K'(x)\geq 0$, ein Sattelpunkt ist erlaubt. Deshalb steht in der Bedingung $\leq 0$ und nicht $<0$.

{% include check-anker.html nummer="2" %}

### Exkurs: Allgemeine Bedingungen für die Koeffizienten

Für $K(x)=ax^3+bx^2+cx+d$ lassen sich die Kriterien allgemein in Bedingungen an die Koeffizienten übersetzen:

- Fixkosten: $K(0)=d>0$.
- Leitkoeffizient: $a>0$, sonst fiele $K$ für große $x$.
- Wendestelle: $K^{\prime\prime}(x)=6ax+2b=0$ liefert $x_w=-\frac{b}{3a}$. Wegen $a>0$ ist $x_w>0$ genau dann, wenn $b<0$.
- Monotonie: $K'(x)=3ax^2+2bx+c$ hat nach Division durch $3a$ die Nullstellen $x_{1,2}=-\frac{b}{3a}\pm\sqrt{\left(\frac{b}{3a}\right)^2-\frac{c}{3a}}$. Der Term unter der Wurzel ist nicht positiv, wenn $b^2\leq 3ac$.

$K$ ist also genau dann ertragsgesetzlich, wenn $a>0$, $b<0$, $b^2\leq 3ac$ und $d>0$. Für Velotec: $(-6)^2=36\leq 3\cdot 0{,}5\cdot 30=45$.

## Kostenkennzahlen

Aus der Kostenfunktion leitet Velotec Kennzahlen ab, die bei Preis- und Mengenentscheidungen helfen. Sie lassen sich am Graphen ablesen und rechnerisch bestimmen.

### Kostenkennzahlen graphisch bestimmen

Velotecs Gesamtkosten sind $K(x)=0{,}5x^3-6x^2+30x+48$. Für Entscheidungen über Preis und Menge zählen vor allem die Kosten pro Anhänger. Dazu werden aus $K$ drei weitere Funktionen gebildet:

| Funktion | Bedeutung | Velotec |
|---|---|---|
| Grenzkosten $K'(x)$ | Kostenzuwachs für eine zusätzliche ME (näherungsweise) | $K'(x)=1{,}5x^2-12x+30$ |
| Stückkosten $k(x)=\frac{K(x)}{x}$ | Gesamtkosten pro ME | $k(x)=0{,}5x^2-6x+30+\frac{48}{x}$ |
| variable Stückkosten $k_v(x)=\frac{K_v(x)}{x}$ | variable Kosten pro ME, ohne Fixkosten | $k_v(x)=0{,}5x^2-6x+30$ |

Die variablen Kosten $K_v(x)=0{,}5x^3-6x^2+30x$ sind die Gesamtkosten ohne die Fixkosten.

Mit diesen Funktionen werden die **Kostenkennzahlen** beschrieben:

| Kennzahl | Bedeutung | am Graphen |
|---|---|---|
| Übergang vom degressiven zum progressiven Kostenanstieg $x_w$ | Menge, ab der die Kosten immer schneller steigen | Wendestelle von $K$, Tiefpunktstelle von $K'$ |
| Betriebsminimum $x_{BM}$ | Menge mit den geringsten variablen Stückkosten | $x$-Wert des Tiefpunkts von $k_v$ |
| kurzfristige Preisuntergrenze $KPU$ | geringste variable Stückkosten | $y$-Wert des Tiefpunkts von $k_v$ |
| Betriebsoptimum $x_{BO}$ | Menge mit den geringsten Stückkosten | $x$-Wert des Tiefpunkts von $k$ |
| langfristige Preisuntergrenze $LPU$ | geringste Stückkosten | $y$-Wert des Tiefpunkts von $k$ |

Mengen werden in ME angegeben, Preisuntergrenzen in GE/ME.

**Bedeutung der Preisuntergrenzen.** Auf dem Markt sinkt der Preis für Fahrradanhänger auf 15 GE/ME. Soll Velotec weiter produzieren? Die Grafik zeigt die Stückkosten, die variablen Stückkosten und den Marktpreis.

{% include graph.html
   funktionen='[
    {"name":"k(x)", "term":"0.5*x^2-6*x+30+48/x", "beschreibung":"Stückkosten"},
    {"name":"k<sub>v</sub>(x)", "term":"0.5*x^2-6*x+30", "beschreibung":"variable Stückkosten"},
    {"name":"p = 15", "term":"15+0*x", "beschreibung":"Marktpreis", "dash":"dash", "color":"#888888"}
   ]'
   titel="Stückkosten und Marktpreis"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=12
   ymin=0
   ymax=50
   xdtick=1
   ydtick=5
%}

Der Tiefpunkt von $k_v$ liegt bei $(6\mid 12)$: Im Betriebsminimum von 6 ME kostet eine ME variabel 12 GE. Der Preis von 15 GE/ME liegt darüber, die variablen Kosten sind gedeckt und ein Teil der Fixkosten auch. Kurzfristig lohnt es sich also weiterzuproduzieren, denn die Fixkosten fallen ohnehin an. Der Tiefpunkt von $k$ liegt bei etwa $(7\mid 19{,}4)$. Der Preis liegt unter jedem Wert von $k$, die Gesamtkosten sind bei keiner Menge gedeckt. Langfristig macht Velotec bei diesem Preis Verlust. Daher die Namen: Unter der kurzfristigen Preisuntergrenze lohnt sich nicht einmal die laufende Produktion, unter der langfristigen lohnt sie sich auf Dauer nicht.

**Schnittpunkte mit den Grenzkosten.** Der Graph von $K'$ schneidet $k_v$ und $k$ jeweils in deren Tiefpunkt. Betriebsminimum und Betriebsoptimum lassen sich deshalb auch als Schnittstellen ablesen: $x_{BM}$ ist die Schnittstelle von $K'$ und $k_v$, $x_{BO}$ die Schnittstelle von $K'$ und $k$. Der Tiefpunkt von $K'$ selbst liegt bei $x_w=4$.

Typische Fehler:

- $x$- und $y$-Wert verwechseln: Das Betriebsminimum ist eine Menge (6 ME), die kurzfristige Preisuntergrenze ein Betrag (12 GE/ME).
- $k_v$ und $k$ verwechseln: Der Graph von $k$ liegt immer über dem von $k_v$, denn er enthält zusätzlich die Fixkosten pro ME. Für kleine $x$ steigt $k$ stark an.
- „Das Betriebsoptimum ist der Tiefpunkt von $K$.“ Stimmt das? Nein. $K$ wächst monoton und hat keinen Tiefpunkt. Gesucht ist der Tiefpunkt der Stückkosten $k$.

{% include check-anker.html nummer="3" %}

### Kostenkennzahlen berechnen

Velotecs Kostenfunktion ist $K(x)=0{,}5x^3-6x^2+30x+48$, mit den Stückkosten $k(x)=0{,}5x^2-6x+30+\frac{48}{x}$ und den variablen Stückkosten $k_v(x)=0{,}5x^2-6x+30$. Am Graphen sind die Kennzahlen nur ungefähr abzulesen. Exakt werden sie mit der Differentialrechnung bestimmt.

**Ansatz wählen.** Entscheidend ist, welche mathematische Größe gesucht ist: eine Extremstelle, eine Wendestelle oder ein Funktionswert. Daraus ergibt sich der Ansatz.

| Kennzahl | gesucht ist | Ansatz |
|---|---|---|
| Übergang vom degressiven zum progressiven Kostenanstieg $x_w$ | Wendestelle von $K$ | $K^{\prime\prime}(x)=0$ |
| Betriebsminimum $x_{BM}$ | Tiefpunktstelle von $k_v$ | $k_v'(x)=0$ |
| kurzfristige Preisuntergrenze $KPU$ | Funktionswert von $k_v$ | $k_v(x_{BM})$ |
| Betriebsoptimum $x_{BO}$ | Tiefpunktstelle von $k$ | $k'(x)=0$ |
| langfristige Preisuntergrenze $LPU$ | Funktionswert von $k$ | $k(x_{BO})$ |

Bei den Extremstellen zeigt die hinreichende Bedingung ($k_v^{\prime\prime}>0$ bzw. $k^{\prime\prime}>0$), dass ein Minimum vorliegt.

**Ableiten der Stückkosten.** Der Summand $\frac{48}{x}=48x^{-1}$ wird mit der Potenzregel abgeleitet: $\left(\frac{48}{x}\right)'=-\frac{48}{x^2}$. Für das Betriebsoptimum führt $k'(x)=x-6-\frac{48}{x^2}=0$ nach Multiplikation mit $x^2$ auf die Gleichung dritten Grades $x^3-6x^2-48=0$. Sie wird mit dem Taschenrechner gelöst, bei Velotec ist $x_{BO}\approx 6{,}98$ ME.

**Ansatz deuten.** Oft ist der Ansatz gegeben und muss gedeutet werden. Die Gleichung $k_v'(6)=0$ heißt: Das Betriebsminimum liegt bei 6 ME. $k_v(6)=12$ heißt: Die kurzfristige Preisuntergrenze beträgt 12 GE/ME. Und $K^{\prime\prime}(4)=0$ heißt: Bei 4 ME geht der degressive in den progressiven Kostenanstieg über. Auch die Schnittpunkteigenschaft liefert einen Ansatz: $K'(x)=k(x)$ führt auf dieselbe Gleichung wie $k'(x)=0$.

„Die langfristige Preisuntergrenze ist $k(x_{BM})$.“ Stimmt das? Nein. Zu jeder Preisuntergrenze gehört ihre eigene Menge: $KPU=k_v(x_{BM})$, aber $LPU=k(x_{BO})$. Ein zweiter typischer Fehler: Die Preisuntergrenze wird in $K$ statt in $k_v$ oder $k$ eingesetzt. $K(6)=120$ sind Gesamtkosten in GE, kein Preis pro ME.

{% include check-anker.html nummer="4" %}

### Exkurs: Warum die Grenzkosten die Stückkosten im Tiefpunkt schneiden

Für $K(x)=ax^3+bx^2+cx+d$ ist $K'(x)=3ax^2+2bx+c$, $k_v(x)=ax^2+bx+c$ und $k(x)=ax^2+bx+c+\frac{d}{x}$.

- Betriebsminimum: $k_v'(x)=2ax+b=0$. Die Schnittbedingung $K'(x)=k_v(x)$ ergibt $2ax^2+bx=0$, nach Division durch $x\neq 0$ also ebenfalls $2ax+b=0$.
- Betriebsoptimum: $k'(x)=2ax+b-\frac{d}{x^2}=0$ ergibt nach Multiplikation mit $x^2$ die Gleichung $2ax^3+bx^2-d=0$. Die Schnittbedingung $K'(x)=k(x)$ ergibt $2ax^2+bx-\frac{d}{x}=0$, nach Multiplikation mit $x$ dieselbe Gleichung.

Anschaulich: Liegen die Grenzkosten unter den Stückkosten, kostet die nächste ME weniger als der bisherige Durchschnitt, und der Durchschnitt sinkt. Liegen sie darüber, steigt er. Im Tiefpunkt sind beide gleich.

## Kostenfunktionen aufstellen

Oft ist die Kostenfunktion nicht bekannt, wohl aber einzelne Kosten und Kennzahlen. Daraus lässt sich die Funktionsgleichung rekonstruieren.

### Kostenfunktion aus Informationen aufstellen

Velotec plant eine Produktionslinie für Lastenanhänger. Die Kostenfunktion ist noch unbekannt, aber das Controlling hat Informationen gesammelt:

- Die Fixkosten betragen 60 GE.
- Der Übergang vom degressiven zum progressiven Kostenanstieg liegt bei 5 ME.
- Die Grenzkosten bei 2 ME betragen 21 GE/ME.
- Die Kosten für 10 ME betragen 260 GE.

Gesucht ist eine ertragsgesetzliche Kostenfunktion $K(x)=ax^3+bx^2+cx+d$. Sie hat vier unbekannte Koeffizienten, gebraucht werden also vier Gleichungen.

**Informationen übersetzen.** Jede Information wird in eine Gleichung für $K$, $K'$, $K^{\prime\prime}$, $k_v$ oder $k$ übersetzt. Dafür werden die allgemeinen Funktionen aufgestellt:

$$
\begin{align*}
K(x)&=ax^3+bx^2+cx+d & K'(x)&=3ax^2+2bx+c & K^{\prime\prime}(x)&=6ax+2b\\
k_v(x)&=ax^2+bx+c & k(x)&=ax^2+bx+c+\frac{d}{x}
\end{align*}
$$

| Information | Bedingung |
|---|---|
| Fixkosten $F$ | $K(0)=F$, also $d=F$ |
| Kosten für $x_0$ ME | $K(x_0)=\ldots$ |
| Grenzkosten bei $x_0$ ME | $K'(x_0)=\ldots$ |
| Übergang vom degressiven zum progressiven Kostenanstieg bei $x_0$ | $K^{\prime\prime}(x_0)=0$ |
| Betriebsminimum bei $x_0$ | $k_v'(x_0)=0$ |
| kurzfristige Preisuntergrenze $P$ im Betriebsminimum $x_0$ | $k_v(x_0)=P$ |
| Betriebsoptimum bei $x_0$ | $k'(x_0)=0$ |
| langfristige Preisuntergrenze $P$ im Betriebsoptimum $x_0$ | $k(x_0)=P$ |

Die Information „Übergang bei 5 ME“ wird so zu $K^{\prime\prime}(5)=0$, also $30a+2b=0$. Für Velotec entstehen vier lineare Gleichungen in $a$, $b$, $c$ und $d$. Das Gleichungssystem wird mit dem Gauß-Algorithmus oder dem Taschenrechner gelöst. Es ergibt sich $K(x)=0{,}5x^3-7{,}5x^2+45x+60$. Zum Schluss lohnt sich eine Probe: Erfüllt die Funktion alle vier Informationen, und ist sie ertragsgesetzlich?

„Das Betriebsminimum liegt bei 6 ME, also $K'(6)=0$.“ Stimmt das? Nein. Das Betriebsminimum ist die Tiefpunktstelle der variablen Stückkosten, die Bedingung lautet $k_v'(6)=0$. $K'(6)=0$ hieße, dass die Gesamtkosten bei 6 ME eine waagerechte Tangente haben.

„Vier Informationen liefern immer genau eine Kostenfunktion.“ Stimmt das? Nicht immer. Wegen $x_w=-\frac{b}{3a}$ und $x_{BM}=-\frac{b}{2a}$ liegt das Betriebsminimum immer beim 1,5-Fachen der Wendestelle. „Übergang bei 5 ME“ und „Betriebsminimum bei 7,5 ME“ sagen dasselbe, die zweite Information liefert keine neue Gleichung.

{% include check-anker.html nummer="5" %}

## Kostenkennzahlen mit Parameter

Hängt ein Koeffizient der Kostenfunktion von einer veränderlichen Größe ab, steht an seiner Stelle ein Parameter. Dann hängen auch die Kostenkennzahlen vom Parameter ab.

### Kostenkennzahlen in Abhängigkeit von einem Parameter

Velotecs Kosten hängen von den Produktionsbedingungen ab, die sich ändern können. Das Controlling bildet das mit einem Parameter $a$ vor $x^2$ ab:

$$
K_a(x)=0{,}5x^3-ax^2+30x+48 \qquad \text{mit } 0 < a\leq\sqrt{45}\approx 6{,}7
$$

Für $a=6$ ergibt sich Velotecs heutige Kostenfunktion $K(x)=0{,}5x^3-6x^2+30x+48$. Im angegebenen Bereich ist $K_a$ ertragsgesetzlich.

**Rechnen mit Parameter.** Mit $a$ wird gerechnet wie mit einer Zahl, abgeleitet wird nach $x$. So wird aus $-ax^2$ beim Ableiten $-2ax$ und aus $-ax$ der Term $-a$. Die Stückkostenfunktionen enthalten $a$ ebenfalls:

$$
k_{v,a}(x)=0{,}5x^2-ax+30, \qquad k_a(x)=0{,}5x^2-ax+30+\frac{48}{x}
$$

**Kennzahl in Abhängigkeit vom Parameter.** Der Ansatz ist derselbe wie bei festen Zahlen, der Parameter bleibt im Ergebnis stehen. Aus $k_{v,a}'(x)=x-a=0$ folgt $x_{BM}=a$. Eingesetzt in $k_{v,a}$ ergibt sich die kurzfristige Preisuntergrenze

$$
KPU=k_{v,a}(a)=0{,}5a^2-a^2+30=30-\frac{a^2}{2}.
$$

Für $a=6$ liefert das wieder $x_{BM}=6$ ME und $KPU=12$ GE/ME.

**Einfluss des Parameters.** Die Grafik zeigt die variablen Stückkosten für drei Werte von $a$. Wie bewegt sich der Tiefpunkt, wenn $a$ größer wird?

{% include graph.html
   funktionen='[
    {"name":"k<sub>v,4</sub>(x)", "term":"0.5*x^2-4*x+30", "beschreibung":"a = 4"},
    {"name":"k<sub>v,5</sub>(x)", "term":"0.5*x^2-5*x+30", "beschreibung":"a = 5"},
    {"name":"k<sub>v,6</sub>(x)", "term":"0.5*x^2-6*x+30", "beschreibung":"a = 6"}
   ]'
    punkte='[
     {"x":4,"y":22,"text":"BM 4 ME, KPU 22 GE/ME"},
     {"x":5,"y":17.5,"text":"BM 5 ME, KPU 17,5 GE/ME"},
     {"x":6,"y":12,"text":"BM 6 ME, KPU 12 GE/ME"}
   ]'
   titel="Variable Stückkosten für verschiedene Werte von a"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=12
   ymin=0
   ymax=40
   xdtick=1
   ydtick=5
%}

Der Tiefpunkt wandert nach rechts unten: Mit größerem $a$ liegt das Betriebsminimum bei einer größeren Menge, und die kurzfristige Preisuntergrenze sinkt. Das zeigen auch die Terme $x_{BM}=a$ und $KPU=30-\frac{a^2}{2}$. Ebenso steigt das Betriebsoptimum (von etwa 5,6 ME bei $a=4$ auf etwa 7,0 ME bei $a=6$), und die langfristige Preisuntergrenze sinkt (von etwa 31,9 GE/ME auf etwa 19,4 GE/ME).

Ob eine Kennzahl überhaupt vom Parameter abhängt, zeigt die Stelle, an der er steht. Steht er nur in den Fixkosten, etwa $K_a(x)=0{,}5x^3-6x^2+30x+a$, enthält $k_v$ ihn nicht: Betriebsminimum und kurzfristige Preisuntergrenze bleiben gleich, nur Betriebsoptimum und langfristige Preisuntergrenze ändern sich. Steht er vor $x$, ändert er $k_v'$ nicht: Das Betriebsminimum bleibt gleich, die Preisuntergrenzen ändern sich.

**Parameter aus einer Bedingung bestimmen.** Oft ist eine Kennzahl vorgegeben und der passende Wert von $a$ gesucht. Die Bedingung ist dieselbe wie bei festen Zahlen, nur ist jetzt $x$ bekannt und $a$ gesucht.

| Vorgabe | Gleichung für $a$ |
|---|---|
| Betriebsminimum bei $x_0$ | $k_{v,a}'(x_0)=0$ |
| Betriebsoptimum bei $x_0$ | $k_a'(x_0)=0$ |
| kurzfristige Preisuntergrenze $P$ | $KPU(a)=P$ |
| Übergang vom degressiven zum progressiven Kostenanstieg bei $x_0$ | $K_a^{\prime\prime}(x_0)=0$ |

Soll das Betriebsminimum zum Beispiel bei 5 ME liegen, folgt aus $x_{BM}=a$ sofort $a=5$.

**Parameterbereich.** Ein Konkurrent bietet Fahrradanhänger für 22 GE/ME an. Für welche Werte von $a$ liegt Velotecs kurzfristige Preisuntergrenze darunter? Zuerst wird die Grenze bestimmt: $30-\frac{a^2}{2}=22$ gilt für $a=4$. Dann wird die Richtung entschieden. Weil die kurzfristige Preisuntergrenze mit wachsendem $a$ sinkt, liegt sie für $a>4$ unter 22 GE/ME. Zusammen mit dem Definitionsbereich gilt das für $4 < a\leq\sqrt{45}$. Ein Testwert bestätigt die Richtung: Für $a=6$ ist $KPU=12<22$.

Typische Fehler:

- die vorgegebene Menge für $a$ statt für $x$ einsetzen
- nach $a$ ableiten oder $a$ beim Ableiten wegfallen lassen
- beim Parameterbereich nur die Grenze angeben oder die Richtung nicht prüfen

{% include check-anker.html nummer="6" %}
