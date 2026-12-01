---
layout: module
title: "Hypothesentests erklärt – Entscheidungsregel und Fehlerwahrscheinlichkeiten"
description: "Hypothesentests erklärt: Grundbegriffe, Entscheidungsregel herleiten, Testparameter aus Fehlerwahrscheinlichkeiten rekonstruieren – Schritt für Schritt."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: hypothesentests
gebiet: stochastik
permalink: /lernbereiche/stochastik/hypothesentests/skript.html
---

# Hypothesentests: Grundbegriffe, Entscheidungsregel und Fehlerwahrscheinlichkeiten

## Einführung

Laut langjähriger Erfahrung und nach Meinung der Schüler beträgt der Anteil der Schüler, die verspätet zum Unterricht erscheinen, 10 %. Eine Lehrerin vermutet nun, dass sich dieser Anteil erhöht hat.

Sie beobachtet eine Stichprobe von 50 Schülern und stellt fest, dass 6 davon verspätet erscheinen. Das sind mehr als 10 %, was die Vermutung der Lehrerin zu bestätigen scheint. Allerdings könnte diese Abweichung auch rein zufällig sein: Beträgt der Anteil weiterhin 10 %, kommen unter 50 Schülern im Mittel $50\cdot 0{,}1=5$ zu spät, mal ein paar mehr, mal ein paar weniger.

Was nun? Die Lehrerin könnte die Zahlen in ihrem Sinne interpretieren und behaupten, dass mehr als 10 % der Schüler zu spät kommen. Die Schüler wiederum könnten argumentieren, dass eine solche geringe Abweichung keine Beweiskraft habe.

Vor solchen Fragen steht man häufig: Eine Vermutung (Hypothese) über eine Grundgesamtheit soll überprüft werden, etwa ob ein neues pädagogisches Konzept dazu führt, dass mehr Lernende das Klassenziel erreichen, oder ob ein neuer Algorithmus Hassrede zuverlässiger erkennt als das bisherige Verfahren. In der Praxis ist es häufig aus zeitlichen, organisatorischen oder finanziellen Gründen nicht möglich, alle Elemente einer Grundgesamtheit vollständig zu untersuchen (Vollerhebung). Stattdessen wird eine Stichprobe herangezogen, um auf die Grundgesamtheit zu schließen. Dieses Vorgehen bezeichnet man als **Hypothesentest**.

Damit die Ergebnisse eines Hypothesentests verlässlich und aussagekräftig sind, müssen bestimmte Voraussetzungen erfüllt sein:

- Die Stichprobe muss repräsentativ sein – also zufällig gezogen, unverzerrt und typisch für die Gesamtgruppe.
- Der Stichprobenumfang muss groß genug sein, damit zufällige Schwankungen möglichst gering bleiben.
- Die Fragestellung muss eindeutig entscheidbar sein, in der Regel im Sinne einer Ja/Nein-Aussage, z. B. „Stimmt die Behauptung?“ oder „Hat sich etwas verändert?“

Das grundlegende Ziel eines Hypothesentests besteht darin, zu prüfen, ob die beobachteten Daten mit einer vorher aufgestellten Behauptung über die Grundgesamtheit vereinbar sind. Im Beispiel ist die Testgröße die Anzahl $X$ der verspäteten Schüler unter $n=50$. Beträgt der Anteil 10 %, ist $X$ binomialverteilt mit $n=50$ und $p=0{,}1$.

**Erst das Verfahren, dann die Daten:** Ein Hypothesentest soll standardisiert, objektiv und reproduzierbar sein. Vor der Datenerhebung muss genau definiert werden, bei welchem Beobachtungsergebnis welche Entscheidung getroffen wird. Im Beispiel könnten sich Lehrerin und Schüler **vorab** auf folgende Regel einigen:

„Wenn mehr als 7 von 50 Schülern zu spät kommen, wird angenommen, dass der Anteil verspäteter Schüler über 10 % liegt. Andernfalls wird weiterhin davon ausgegangen, dass der Anteil 10 % beträgt.“

Erst **nachdem** diese Regel festgelegt wurde, wird die Datenerhebung durchgeführt. Das Ergebnis wird anschließend nach der vorher definierten Regel interpretiert – unabhängig von persönlichen Meinungen oder Interessen.

## Entscheidungsregel und Fehler

Ein Hypothesentest übersetzt eine Vermutung in zwei Hypothesen, entscheidet nach einer vorab festgelegten Regel und nimmt dabei in Kauf, dass die Entscheidung falsch sein kann.

### Entscheidungsregel anwenden und Fehler bestimmen

Ein Hypothesentest basiert auf zwei sich ausschließenden Aussagen:

- **Nullhypothese** ($H_0$): Die Ausgangsvermutung, die überprüft werden soll. Sie beschreibt in der Regel den „Normalzustand“ oder eine Annahme, an der gezweifelt wird.
- **Gegenhypothese** ($H_1$): Die Alternative zur Nullhypothese. Sie beschreibt den vermuteten neuen Zustand oder eine Abweichung vom bisherigen Wert.

Bei der Lehrerin aus der Einführung, die einen gestiegenen Anteil verspäteter Schüler vermutet, lauten die Hypothesen $H_0: p\leq 0{,}1$ (der Anteil hat sich nicht erhöht) und $H_1: p>0{,}1$ (der Anteil ist gestiegen). Gerechnet wird mit dem Grenzwert $p_0=0{,}1$ der Nullhypothese. Manchmal schreibt man die Nullhypothese auch kurz als $H_0: p=0{,}1$.

Um auf Basis eines Stichprobenergebnisses eine Entscheidung zu treffen, wird eine **Entscheidungsregel** benötigt. Diese teilt die möglichen Werte der Testgröße $X$ in einen **Annahmebereich** $A$ und einen **Ablehnungsbereich** $\overline{A}$ ein. Die vereinbarte Regel „mehr als 7 von 50“ bedeutet:

- Annahmebereich $A=\\{0,1,\ldots,7\\}$: $H_0$ wird beibehalten.
- Ablehnungsbereich $\overline{A}=\\{8,9,\ldots,50\\}$: $H_0$ wird verworfen.

In der Stichprobe kamen 6 Schüler verspätet. Da $6$ im Annahmebereich liegt, wird die Nullhypothese beibehalten. Bewiesen ist sie damit nicht: Das Ergebnis reicht nur nicht aus, um sie zu verwerfen.

Liegt der Ablehnungsbereich wie hier am oberen Ende, sprechen wir von einem **rechtsseitigen** Test: Die Gegenhypothese vermutet einen größeren Anteil als die Nullhypothese (z. B. $H_1: p>0{,}1$). Liegt er am unteren Ende, handelt es sich um einen **linksseitigen** Test, die Gegenhypothese vermutet einen kleineren Anteil (z. B. $H_1: p<0{,}1$). Wird $H_0$ laut Entscheidungsregel bei „höchstens $k$ Treffern“ verworfen, ist der Test also linksseitig, bei „mindestens $k$ Treffern“ rechtsseitig.

**Zwei Arten von Fehlern:** Je nachdem, welches Ergebnis die Stichprobe liefert, behalten wir $H_0$ bei oder verwerfen sie zugunsten von $H_1$. Dabei kann es zu zwei Arten von Fehlern kommen:

| | $H_0$ ist wahr. | $H_1$ ist wahr. |
|---|---|---|
| $H_0$ wird beibehalten. | ✅ Richtige Entscheidung | ⚠️ Fehler 2. Art (auch $\beta$-Fehler) |
| $H_0$ wird verworfen. | ⚠️ Fehler 1. Art (auch $\alpha$-Fehler) | ✅ Richtige Entscheidung |

Im Sachzusammenhang:

- Fehler 1. Art: Man entscheidet sich dafür, dass mehr als 10 % der Schüler zu spät kommen, obwohl der Anteil in Wirklichkeit nicht gestiegen ist.
- Fehler 2. Art: Man bleibt dabei, dass 10 % der Schüler zu spät kommen, obwohl der Anteil in Wirklichkeit höher ist.

Oft werden die Fehler nicht beim Namen genannt, sondern beschrieben: „die Wahrscheinlichkeit, dass die Lehrerin von einem gestiegenen Anteil ausgeht, obwohl er unverändert 10 % beträgt“ meint den Fehler 1. Art.

**Wahrscheinlichkeiten der Fehler:** Ein Fehler 1. Art tritt ein, wenn die Nullhypothese wahr ist, das Ergebnis aber im Ablehnungsbereich liegt. Seine Wahrscheinlichkeit wird deshalb mit $p_0=0{,}1$ berechnet: $P(X\geq 8)\approx 0{,}1221$. Für kleinere Anteile als 10 % wäre sie noch kleiner, mit $p_0$ erhält man also den ungünstigsten Fall.

Ein Fehler 2. Art tritt ein, wenn die Gegenhypothese wahr ist, das Ergebnis aber im Annahmebereich liegt. Seine Wahrscheinlichkeit ist zu Beginn eines Hypothesentests typischerweise nicht bekannt, denn dazu müsste man wissen, welcher konkrete Wert des Parameters unter der Gegenhypothese tatsächlich vorliegt. Die Gegenhypothese legt meist nur eine Richtung fest (z. B. $p>0{,}1$), nicht einen bestimmten Wert. Ist dieser Wert jedoch aus anderen Gründen bekannt oder plausibel annehmbar, lässt sich der Fehler 2. Art berechnen. Angenommen, der tatsächliche Anteil verspäteter Schüler liegt bei $p_1=0{,}2$: Dann ist die Wahrscheinlichkeit, trotzdem im Annahmebereich zu landen, $P(X\leq 7)\approx 0{,}1904$, berechnet mit $p=0{,}2$.

Kurz: Fehler 1. Art = Ablehnungsbereich, berechnet mit $p_0$. Fehler 2. Art = Annahmebereich, berechnet mit $p_1$.

**Am Histogramm:** Das Widget zeigt oben die Verteilung von $X$, wenn $H_0$ stimmt, und unten, wenn tatsächlich $p_1$ gilt. Die Wahrscheinlichkeit für den Fehler 1. Art ist die Summe der roten Balken, die für den Fehler 2. Art die Summe der orangefarbenen. Verschiebe die Grenze $k$ des Ablehnungsbereichs nach rechts und nach links. Wie verändern sich die beiden Fehlerwahrscheinlichkeiten? Gibt es ein $k$, bei dem beide klein sind?

{% include widgets/widget-hypothesentest.html id="ht-fehler" n=50 p0=0.1 p1=0.2 k=8 seite="rechts" %}

Wird der Ablehnungsbereich kleiner (größeres $k$), sinkt die Wahrscheinlichkeit für den Fehler 1. Art, die für den Fehler 2. Art steigt – und umgekehrt. Solche Fehler lassen sich prinzipiell nicht vermeiden – es sei denn, wir entscheiden uns immer für $H_0$ oder immer für $H_1$. Das ist jedoch nicht zielführend. Der Grund dafür liegt in der Natur einer Stichprobe: Auch wenn $H_0$ stimmt, haben Ergebnisse im Ablehnungsbereich eine Wahrscheinlichkeit größer null, im Histogramm sichtbar als rote Balken. Wir können niemals mit absoluter Sicherheit sagen, was für die gesamte Grundgesamtheit gilt. Stattdessen versuchen wir, die Wahrscheinlichkeiten für Fehler möglichst klein zu halten, und müssen dabei mit diesem Zielkonflikt umgehen.

{% include check-anker.html nummer=1 %}

### Entscheidungsregel herleiten

Bisher war die Entscheidungsregel der Lehrerin aus der Einführung vorgegeben: $H_0: p\leq 0{,}1$ wird verworfen, wenn unter 50 Schülern mindestens 8 zu spät kommen. Wie gelangen wir zu einer solchen Regel? Oder anders formuliert: Wie lassen sich Annahme- und Ablehnungsbereich der Nullhypothese festlegen?

**Hypothesen aufstellen:** Kontrolliert wird bei einem Hypothesentest die Wahrscheinlichkeit für den Fehler 1. Art, also dafür, $H_0$ fälschlich zu verwerfen und sich für $H_1$ zu entscheiden. Der Fehler 2. Art ist oft schwieriger zu behandeln, da die tatsächliche Wahrscheinlichkeit unter der Gegenhypothese meist nicht genau bekannt ist. Zudem kann das Verwerfen einer, oft begründeten, Nullhypothese schwerwiegendere Folgen haben als das Ablehnen einer möglicherweise spekulativen Gegenhypothese. Aus diesem Grund konzentriert man sich in der Praxis auf die Kontrolle des Fehlers 1. Art.

Daraus folgt die Grundregel: **Was nachgewiesen werden soll, kommt in die Gegenhypothese $H_1$**, die Nullhypothese ist das Gegenteil. Wer sich für $H_1$ entscheidet, tut das dann nur bei einem deutlichen Ergebnis, und die Wahrscheinlichkeit, sich dabei zu irren, ist begrenzt. Die Lehrerin will den Anstieg nachweisen, also $H_1: p>0{,}1$ und $H_0: p\leq 0{,}1$.

Welche Aussage in die Nullhypothese kommt, hängt damit von der Interessenlage ab: Welcher Irrtum soll möglichst selten passieren? Ein Hersteller, der eine bessere Qualität belegen will, stellt sie in $H_1$. Ein Kunde, der den Hersteller nicht zu Unrecht beschuldigen will, stellt dessen Angabe in $H_0$ und verwirft sie nur bei deutlichen Abweichungen.

**Signifikanzniveau:** Wir legen eine Schranke für die maximal tolerierte Wahrscheinlichkeit für einen Fehler 1. Art fest: das **Signifikanzniveau** $\alpha$. In der Praxis wählt man häufig einen Wert $\alpha=5\,\%$.

Der Ablehnungsbereich wird anschließend so gewählt, dass die Wahrscheinlichkeit für einen Fehler 1. Art höchstens $\alpha$ beträgt. Zugleich soll der Ablehnungsbereich im Rahmen des vorgegebenen Signifikanzniveaus möglichst groß sein, damit die Wahrscheinlichkeit für einen Fehler 2. Art (fälschliches Beibehalten von $H_0$, obwohl $H_1$ zutrifft) möglichst gering wird.

Wo der Ablehnungsbereich liegt, hängt von der Testrichtung ab:

- **Linksseitiger Test** ($H_1: p<p_0$): Der Ablehnungsbereich liegt am unteren Ende, $\overline{A}=\\{0,1,\ldots,k\\}$. Gesucht ist das größte $k$ mit $P(X\leq k)\leq\alpha$.
- **Rechtsseitiger Test** ($H_1: p>p_0$): Der Ablehnungsbereich liegt am oberen Ende, $\overline{A}=\\{k,k+1,\ldots,n\\}$. Gesucht ist das kleinste $k$ mit $P(X\geq k)\leq\alpha$.

Die Wahrscheinlichkeiten werden dabei jeweils mit dem Wert $p_0$ der Nullhypothese berechnet.

Für die Lehrerin mit $n=50$, $p_0=0{,}1$ und $\alpha=5\,\%$ ergibt sich $\overline{A}=\\{10,11,\ldots,50\\}$ mit $P(X\geq 10)\approx 0{,}0245$, denn bei $k=9$ wäre $P(X\geq 9)\approx 0{,}0579$ schon zu groß. Die vereinbarte Regel „ab 8“ hält das Signifikanzniveau von 5 % also nicht ein: Ihr Fehler 1. Art hat die Wahrscheinlichkeit $0{,}1221$.

Typische Fehler:

- „Die Grenze $k$ gehört zum Annahmebereich.“ Stimmt nicht: $k$ ist beim rechtsseitigen Test der kleinste, beim linksseitigen der größte Wert des Ablehnungsbereichs.
- „Gesucht ist das $k$, bei dem die Wahrscheinlichkeit möglichst nah an $\alpha$ liegt.“ Stimmt nicht: Sie darf $\alpha$ nicht überschreiten. Unter dieser Bedingung wird der Ablehnungsbereich so groß wie möglich gewählt.
- Die Fehlerwahrscheinlichkeit wird mit $p_0$ berechnet, nicht mit einem vermuteten Wert aus der Gegenhypothese.

{% include check-anker.html nummer=2 %}

### Testparameter aus Fehlerwahrscheinlichkeiten bestimmen

Bisher waren Stichprobenumfang, Wahrscheinlichkeit und Entscheidungsregel bekannt, gesucht waren Fehlerwahrscheinlichkeiten. Man kann auch umgekehrt fragen: Welcher Parameter passt zu einer gegebenen Fehlerwahrscheinlichkeit? Sind die Entscheidungsregel und eine Fehlerwahrscheinlichkeit bekannt, lassen sich daraus unter Umständen die Testparameter rekonstruieren.

**Ansatz:** Die Gleichung wird genauso aufgestellt wie beim Berechnen der Fehlerwahrscheinlichkeit, nur ist jetzt ein Parameter unbekannt:

- Fehler 1. Art gegeben: Wahrscheinlichkeit des Ablehnungsbereichs mit $p_0$, z. B. rechtsseitig $P(X\geq k)=\alpha$.
- Fehler 2. Art gegeben: Wahrscheinlichkeit des Annahmebereichs mit $p_1$, z. B. rechtsseitig $P(X\leq k-1)=\beta$.

Unbekannt ist dann $p$ (also $p_0$ oder $p_1$) oder der Stichprobenumfang $n$. Nach diesen Parametern lässt sich die Gleichung nicht umformen. Wir bestimmen sie deshalb durch **Probieren** mit dem Rechner: $p$ in Schritten von $0{,}01$, $n$ in Einerschritten.

**Warum Probieren funktioniert:** Die Wahrscheinlichkeit ändert sich gleichmäßig in eine Richtung. Je größer $p$, desto weiter rechts liegt die Verteilung von $X$, und desto größer wird $P(X\geq k)$. Bei der Lehrerin aus der Einführung ($n=50$, Ablehnungsbereich $\\{8,\ldots,50\\}$) ergibt sich:

| $p$ | $0{,}09$ | $0{,}10$ | $0{,}11$ |
|---|---|---|---|
| $P(X\geq 8)$ | $0{,}0768$ | $0{,}1221$ | $0{,}1793$ |

Ist die Wahrscheinlichkeit für den Fehler 1. Art mit $0{,}1221$ gegeben, gehört dazu also $p_0=0{,}1$. Ebenso lässt sich fragen, ab welchem tatsächlichen Anteil ein Anstieg mit hoher Wahrscheinlichkeit erkannt wird: Die Wahrscheinlichkeit für den Fehler 2. Art $P(X\leq 7)$ liegt erst ab $p_1=0{,}23$ unter 10 %. Entsprechend hängt die Wahrscheinlichkeit bei fester Grenze $k$ vom Stichprobenumfang ab: Mit mehr Schülern in der Stichprobe werden mindestens $k$ Verspätete wahrscheinlicher.

**Fehler 2. Art verringern:** Bei festem Stichprobenumfang lässt sich der Fehler 2. Art nur verkleinern, indem man ein größeres Signifikanzniveau zulässt, also den Ablehnungsbereich vergrößert. Wer beide Fehler klein halten will, braucht eine größere Stichprobe. Bei der Lehrerin mit $\alpha=5\,\%$ und einem tatsächlichen Anteil von $p_1=0{,}2$:

| $n$ | Ablehnungsbereich | Fehler 1. Art | Fehler 2. Art |
|---|---|---|---|
| $50$ | $\\{10,\ldots,50\\}$ | $0{,}0245$ | $0{,}4437$ |
| $100$ | $\\{16,\ldots,100\\}$ | $0{,}0399$ | $0{,}1285$ |
| $200$ | $\\{28,\ldots,200\\}$ | $0{,}0434$ | $0{,}0110$ |

Stelle im Widget $n=200$ ein und suche das kleinste $k$, bei dem der Fehler 1. Art unter 5 % bleibt. Was ist mit dem Fehler 2. Art passiert?

{% include widgets/widget-hypothesentest.html id="ht-stichprobe" n=100 p0=0.1 p1=0.2 k=16 seite="rechts" %}

Mit größerem $n$ rücken die beiden Verteilungen weiter auseinander, während ihre Breite langsamer wächst: Bei $n=50$ liegen die Erwartungswerte bei $5$ und $10$, bei $n=200$ bei $20$ und $40$. Die Histogramme überlappen deshalb weniger, und beide Fehlerwahrscheinlichkeiten können zugleich klein werden.

{% include check-anker.html nummer=3 %}

## Weiterführendes

### Exkurs: Multiples Testen

„Ich glaube keiner Statistik, die ich nicht selbst gefälscht habe.“ Dieser Satz wird oft Winston Churchill zugeschrieben, stammt aber wohl nicht von ihm.

Es gibt viele Möglichkeiten, Statistiken zu manipulieren: Die Stichprobe wird nicht repräsentativ gewählt, unbequeme Daten werden weggelassen, die Hypothese wird so formuliert, dass ein bestimmtes Ergebnis begünstigt wird etc.

Eine besonders tückische Methode ist das multiple Testen. Dabei werden mehrere Hypothesentests durchgeführt, ohne die Ergebnisse der einzelnen Tests in Beziehung zueinander zu setzen. Jeder einzelne Test kann dabei durchaus strikten Vorgaben genügen. Da der Fehler 1. Art jedoch prinzipiell nicht ausgeschlossen werden kann, steigt die Wahrscheinlichkeit, dass mindestens ein Test ein signifikantes Ergebnis liefert, mit der Anzahl der durchgeführten Tests.

Angenommen, der Anteil verspäteter Schüler liegt an der ganzen Schule unverändert bei 10 %. Die Lehrerin aus der Einführung prüft ihre Vermutung nun in $n$ verschiedenen Klassen, jeweils mit einem eigenen Test, der die Nullhypothese mit einer Wahrscheinlichkeit von 5 % fälschlich verwirft. Da die Tests unabhängig voneinander sind und die Nullhypothese in jedem Test zutrifft, ist die Anzahl $Y$ der Tests, die fälschlich verwerfen, binomialverteilt mit $p=0{,}05$. Die Wahrscheinlichkeit, dass mindestens ein Test fälschlicherweise die Nullhypothese verwirft, beträgt:

$$P(Y \geq 1) = 1-0{,}95^{n}$$

Die Tabelle zeigt diese Wahrscheinlichkeiten für verschiedene Werte von $n$:

| Anzahl $n$ | $1$ | $5$ | $10$ | $20$ | $50$ | $100$ |
|---|---|---|---|---|---|---|
| $P(Y \geq 1)$ | $0{,}05$ | $0{,}2262$ | $0{,}4013$ | $0{,}6415$ | $0{,}9231$ | $0{,}9941$ |

Bereits nach 20 Tests liegt die Wahrscheinlichkeit, mindestens einmal fälschlicherweise die Nullhypothese zu verwerfen, bei über 64 %. Berichtet die Lehrerin nur über die Klasse mit dem auffälligen Ergebnis, scheint ihre Vermutung belegt, obwohl der Anteil unverändert bei 10 % liegt und kein echter Effekt nachgewiesen wurde.
