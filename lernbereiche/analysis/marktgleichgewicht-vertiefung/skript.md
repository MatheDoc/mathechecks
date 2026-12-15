---
layout: module
title: "Konsumentenrente und Produzentenrente erklärt – mit Beispielen"
description: "Marktgleichgewicht mit nichtlinearen Funktionen, Konsumentenrente und Produzentenrente graphisch und rechnerisch, Abschöpfung der Konsumentenrente durch einen Teilmarkt – mit Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: marktgleichgewicht-vertiefung
gebiet: analysis
permalink: /lernbereiche/analysis/marktgleichgewicht-vertiefung/skript.html
---

# Konsumentenrente und Produzentenrente am Marktgleichgewicht

## Einführung

Ein neuer Fahrradhelm kostet im Laden etwa 125 €. Viele Kunden hätten für ihren Helm aber deutlich mehr bezahlt, und manche Hersteller hätten ihn auch zu einem geringeren Preis angeboten. Wer profitiert also davon, dass sich ein einheitlicher Marktpreis bildet, und um wie viel? Um Fragen dieser Art geht es in diesem Lernbereich. Grundlage ist ein Modell des Marktes für Fahrradhelme mit der Nachfragefunktion $p_N$ und der Angebotsfunktion $p_A$:

$$
\begin{align*}
p_N(x)&=460e^{-0{,}0004x}-70\\
p_A(x)&=0{,}03x+60.
\end{align*}
$$

Ihre Graphen sehen im Diagramm wie folgt aus:

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"124.543", "von":0, "bis":2151.4332, "farbe":"rgba(120,120,120,0.25)", "name":"Umsatz im Marktgleichgewicht"}
   ]'
   punkte='[
    {"x":0,"y":390,"text":"Höchstpreis"},
    {"x":0,"y":60,"text":"Mindestangebotspreis"},
    {"x":2151.4332,"y":124.543,"text":"Marktgleichgewicht"},
    {"x":4706.8281,"y":0,"text":"Sättigungsmenge"}
   ]'
   titel="Markt für Fahrradhelme"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=5000
   ymin=0
   ymax=420
%}

Dabei ist $x$ die Anzahl der Helme und $p_N(x)$ bzw. $p_A(x)$ der Preis pro Helm in €. In allgemeiner Schreibweise ist hier also 1 ME = 1 Helm und 1 GE = 1 €.

$p_N(x)$ ist der Preis, zu dem die Konsumenten insgesamt $x$ Helme nachfragen. Je niedriger der Preis, desto mehr wird nachgefragt: $p_N$ ist monoton fallend. $p_A(x)$ ist der Preis, zu dem die Produzenten insgesamt $x$ Helme anbieten. Je höher der Preis, desto mehr wird angeboten: $p_A$ ist monoton steigend. Im Marktgleichgewicht werden etwa 2 150 Helme zu je rund 125 € verkauft.

Warum beschreiben wir den Markt nicht einfach mit Geraden wie im Lernbereich [Marktgleichgewicht – Grundlagen](../marktgleichgewicht-grundlagen/skript.html)? Bei hohen Preisen kaufen nur wenige, die unbedingt einen Helm wollen; eine kleine Preissenkung gewinnt kaum neue Käufer. Bei niedrigen Preisen dagegen reicht schon eine kleine Preissenkung, damit viele zusätzliche Kunden zugreifen, die Menge wächst stark. Es wäre auch denkbar, dass keine Sättigungsmenge existiert, weil die Nachfrage nach Fahrradhelmen selbst bei sehr großen Mengen nie ganz auf null fällt. Eine lineare Nachfragefunktion kann solche Verhaltensweisen nicht abbilden. Deshalb kommen hier auch quadratische und exponentielle Funktionen vor.

## Marktgleichgewicht

Die Kennzahlen aus den Grundlagen gelten für beliebige Angebots- und Nachfragefunktionen. Neu ist, dass die Graphen gekrümmt sein können und sich die Gleichungen oft nur mit dem CAS lösen lassen.

### Kennzahlen graphisch bestimmen

Die Kennzahlen des Helmmarkts sind besondere Punkte der beiden Graphen im Diagramm der Einführung:

- **Höchstpreis** ($y$-Achsenabschnitt von $p_N$): Zu diesem oder einem höheren Preis kauft niemand mehr einen Helm.
- **Sättigungsmenge** (Nullstelle von $p_N$): Mehr Helme würden selbst dann nicht nachgefragt, wenn sie verschenkt würden.
- **Mindestangebotspreis** ($y$-Achsenabschnitt von $p_A$): Erst über diesem Preis bieten die Produzenten überhaupt Helme an.
- **Marktgleichgewicht** (Schnittpunkt der Graphen): Hier stimmen angebotene und nachgefragte Menge überein. Seine Koordinaten sind die **Gleichgewichtsmenge** $x_G$ und der **Gleichgewichtspreis** $p_G$.
- **Umsatz im Marktgleichgewicht** $x_G\cdot p_G$: Das ist der Betrag, den die Konsumenten insgesamt bezahlen. Graphisch ist er die Fläche des grauen Rechtecks mit den Seitenlängen $x_G$ und $p_G$.

Beim Helmmarkt liest man ab: Höchstpreis $390$ €, Mindestangebotspreis $60$ €, Sättigungsmenge etwa $4\,700$ Helme und das Marktgleichgewicht bei etwa $(2\,150\mid 125)$. Der Umsatz ist dann ungefähr $2\,150\cdot 125=268\,750$ €. Abgelesene Werte sind Näherungen; die genauen Werte liefert die Rechnung.

**Diagramm vervollständigen.** Manchmal sind zwei Graphen ohne Beschriftung gegeben. Welcher gehört zu welcher Funktion? Das verrät die Monotonie: Der fallende Graph ist der von $p_N$, der steigende der von $p_A$. Die waagerechte Achse ist die Mengenachse, beschriftet mit „$x$ in ME“ (beim Helmmarkt: Helme), die senkrechte die Preisachse mit „$p$ in GE/ME“ (beim Helmmarkt: € pro Helm). Zur Skalierung trägt man an beiden Achsen gleichmäßige Schritte ein, die zu den Kennzahlen passen, etwa $0$ bis $420$ € in Schritten von $50$ € beim Helmmarkt. Das Marktgleichgewicht wird als Schnittpunkt markiert und mit seinen Koordinaten $(x_G\mid p_G)$ beschriftet.

Typische Fehler: beim Schnittpunkt Menge und Preis vertauschen, die Sättigungsmenge am Graphen von $p_A$ suchen oder beim Umsatz nur einen der beiden Werte angeben.

{% include check-anker.html nummer="1" %}

### Kennzahlen berechnen

Rechnerisch wird jeder markierte Punkt zu einem Funktionswert oder einer Gleichung: Achsenabschnitte sind Funktionswerte an der Stelle $0$, die Sättigungsmenge ist eine Nullstelle, das Marktgleichgewicht ein Schnittpunkt. Neu gegenüber linearen Funktionen ist zweierlei:

- Gleichungen wie $460e^{-0{,}0004x}-70=0{,}03x+60$ lassen sich nicht von Hand nach $x$ auflösen. Wir lösen sie mit dem CAS.
- Das CAS liefert eventuell mehrere Lösungen. Ökonomisch sinnvoll sind nur Mengen $x\geq 0$, zu denen auch die Preise nicht negativ sind. Andere Lösungen werden mit dem Hinweis „nicht im ökonomischen Definitionsbereich“ verworfen.

Mit Zwischenergebnissen wie $x_G$ und $p_G$ rechnen wir ungerundet weiter, sonst weicht zum Beispiel der Umsatz $x_G\cdot p_G$ merklich ab.

**Staatlich festgelegter Preis.** Legt der Staat einen Preis fest, der vom Gleichgewichtspreis abweicht, passen Angebot und Nachfrage nicht mehr zusammen. Im Diagramm schneidet die waagerechte Gerade zum festgelegten Preis die beiden Graphen an verschiedenen Stellen: Bei $x_A$ den Graphen von $p_A$ (angebotene Menge), bei $x_N$ den Graphen von $p_N$ (nachgefragte Menge).

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"},
    {"name":"p = 100", "term":"100", "beschreibung":"festgelegter Preis", "color":"#6b7280", "dash":"dash"}
   ]'
   hilfslinien='[
    {"x":1333.3333,"y":100,"xLabel":"x<sub>A</sub>"},
    {"x":2488.5701,"y":100,"xLabel":"x<sub>N</sub>"}
   ]'
   titel="Festgelegter Preis unter dem Gleichgewichtspreis"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=5000
   ymin=0
   ymax=420
%}

Beim Helmmarkt liegt der festgelegte Preis von $100$ € unter dem Gleichgewichtspreis. Zu diesem günstigen Preis wollen mehr Konsumenten kaufen, als Produzenten anbieten: $x_N>x_A$, es besteht ein **Nachfrageüberschuss** der Höhe $x_N-x_A$. Mit dem CAS erhält man $x_N\approx 2\,489$ und $x_A\approx 1\,333$ Helme, also einen Nachfrageüberschuss von rund $1\,155$ Helmen. Liegt der festgelegte Preis über $p_G$, ist es umgekehrt, es entsteht ein **Angebotsüberschuss** $x_A-x_N$.

Typische Fehler: die beiden Mengen in der falschen Funktion bestimmen, die Art des Überschusses vertauschen oder bei $p_A(x)=P$ eine negative Lösung übernehmen.

Aus dem Alltag kennt man beide Fälle: Ein staatlich gedeckelter Preis unter dem Gleichgewichtspreis (z. B. bei Mieten) führt zu Wartelisten, also einem Nachfrageüberschuss. Ein garantierter Mindestpreis über dem Gleichgewichtspreis (z. B. für Agrarprodukte) führt zu Überproduktion, also einem Angebotsüberschuss.

**Andere Einheiten.** Beim Helmmarkt ist 1 ME = 1 Helm und 1 GE = 1 €, Ergebnisse lassen sich direkt ablesen. Oft sind die Einheiten größer, etwa 1 ME = 1 000 Helme und 1 GE = 1 000 €. Dann bedeutet $x_G\approx 2{,}15$ ME eine Menge von rund 2 150 Helmen. Ein Preis in GE/ME ist dann $1\,000$ € pro $1\,000$ Helme, also gerade $1$ € pro Helm: $p_G\approx 124{,}54$ GE/ME heißt $124{,}54$ € pro Helm. Ein Umsatz von $268$ GE sind dagegen $268\,000$ €. Mengen und Beträge werden also umgerechnet, bevor man sie mit Angaben in Stück oder € vergleicht; beim Preis kommt es auf das Verhältnis der beiden Einheiten an.

{% include check-anker.html nummer="2" %}

## Konsumenten- und Produzentenrente

Vom Marktgleichgewicht profitieren beide Seiten: Viele Konsumenten zahlen weniger, als sie zu zahlen bereit wären, viele Produzenten erhalten mehr, als sie mindestens verlangen würden. Diese Vorteile messen die Konsumenten- und die Produzentenrente.

### Exkurs: Renten an einem kleinen Markt

Bevor wir mit Funktionen rechnen, betrachten wir einen kleinen Markt mit vier Konsumenten und vier Produzenten. Jeder Konsument möchte einen Helm kaufen, jeder Produzent einen Helm verkaufen. Der Marktpreis beträgt $30$ €. Überlege kurz, bevor du weiterliest: Wer profitiert in den Tabellen am meisten von diesem Preis, und wer gar nicht?

| Konsument | Zahlungsbereitschaft | individuelle Konsumentenrente |
| --------- | -------------------- | ----------------------------- |
| Anton     | $60$ €               | $60-30=30$ €                  |
| Berta     | $45$ €               | $45-30=15$ €                  |
| Cem       | $35$ €               | $35-30=5$ €                   |
| Daria     | $25$ €               | kauft nicht                   |

Anton wäre bereit gewesen, $60$ € zu zahlen, zahlt aber nur $30$ €. Er spart $30$ €. Die **Konsumentenrente** $KR$ ist die Summe dieser Ersparnisse:

$$
KR=30+15+5=50 \text{ €}.
$$

Gleichwertig ist: gesamte Zahlungsbereitschaft der Käufer minus ihre Ausgaben, also $(60+45+35)-3\cdot 30=140-90=50$ €.

| Produzent | Angebotsbereitschaft | individuelle Produzentenrente |
| --------- | -------------------- | ----------------------------- |
| Alpha     | $15$ €               | $30-15=15$ €                  |
| Beta      | $20$ €               | $30-20=10$ €                  |
| Gamma     | $28$ €               | $30-28=2$ €                   |
| Delta     | $40$ €               | verkauft nicht                |

Alpha hätte schon für $15$ € verkauft, erhält aber $30$ €. Die **Produzentenrente** $PR$ ist die Summe dieser Mehreinnahmen:

$$
PR=15+10+2=27 \text{ €}.
$$

Gleichwertig ist: Umsatz minus gesamte Angebotsbereitschaft der Verkäufer, also $3\cdot 30-(15+20+28)=90-63=27$ €.

Bei diesem Preis werden drei Helme gekauft und drei verkauft: Der Markt ist im Gleichgewicht. Am meisten profitieren Anton und Alpha, deren Bereitschaft am weitesten vom Marktpreis entfernt ist. Daria und Delta gehen leer aus: Daria hätte durchaus etwas bezahlt, nur nicht $30$ €, und Delta hätte durchaus verkauft, nur nicht so billig.

### Renten graphisch deuten und abschätzen

Die **Konsumentenrente** $KR$ ist der Betrag, den die Konsumenten insgesamt sparen: ihre gesamte Zahlungsbereitschaft minus das, was sie im Gleichgewicht tatsächlich bezahlen. Die **Produzentenrente** $PR$ ist der Betrag, den die Produzenten insgesamt zusätzlich einnehmen: der Umsatz minus ihre gesamte Angebotsbereitschaft.

Auf einem großen Markt gibt $p_N(x)$ an, welcher Preis für den „$x$-ten“ Helm gerade noch gezahlt würde. Summieren wir diese Zahlungsbereitschaften über alle Helme von $0$ bis $x_G$, erhalten wir ein Integral. Ebenso gibt $p_A(x)$ an, zu welchem Preis der $x$-te Helm gerade noch angeboten würde.

| Term | Bedeutung | Fläche im Diagramm |
| ---- | --------- | ------------------ |
| $\int_0^{x_G}p_N(x)\,dx$ | Zahlungsbereitschaft der Konsumenten | unter dem Graphen von $p_N$ über $[0;x_G]$ |
| $\int_0^{x_G}p_A(x)\,dx$ | Angebotsbereitschaft der Produzenten | unter dem Graphen von $p_A$ über $[0;x_G]$ |
| $x_G\cdot p_G$ | Umsatz im Marktgleichgewicht | Rechteck mit den Seiten $x_G$ und $p_G$ |

Damit werden die beiden Renten zu Integralen:

$$
\begin{align*}
KR&=\underbrace{\int_0^{x_G}p_N(x)\,dx}_{\text{Zahlungsbereitschaft}}-\underbrace{x_G\cdot p_G}_{\text{Umsatz}}=\int_0^{x_G}\left(p_N(x)-p_G\right)dx\\
PR&=\underbrace{x_G\cdot p_G}_{\text{Umsatz}}-\underbrace{\int_0^{x_G}p_A(x)\,dx}_{\text{Angebotsbereitschaft}}=\int_0^{x_G}\left(p_G-p_A(x)\right)dx
\end{align*}
$$

Die rechte Form entsteht, weil $x_G\cdot p_G=\int_0^{x_G}p_G\,dx$ gilt.

Ist ein Term mit konkreten Zahlen gegeben, lässt sich seine ökonomische Bedeutung mit der Tabelle erkennen: Ein Produkt aus Gleichgewichtsmenge und Gleichgewichtspreis ist der Umsatz, ein Integral über $p_N$ die Zahlungsbereitschaft, ein Integral über $p_A$ die Angebotsbereitschaft. Die Differenz entscheidet über Konsumenten- oder Produzentenrente.

Graphisch ist die Konsumentenrente die Fläche zwischen dem Graphen von $p_N$ und der waagerechten Geraden $p=p_G$ über $[0;x_G]$. Die Produzentenrente ist die Fläche zwischen der Geraden $p=p_G$ und dem Graphen von $p_A$ über $[0;x_G]$.

Schätze für den Helmmarkt zuerst nach Augenmaß: Ist die blaue Fläche mehr als doppelt so groß wie die rote? Sie ist es deutlich, die Helmkäufer profitieren also wesentlich stärker vom Marktgleichgewicht als die Hersteller.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"460*exp(-0.0004*x)-70", "von":0, "bis":2151.4332, "basis":124.543, "farbe":"rgba(31,119,180,0.3)", "name":"Konsumentenrente (KR)"},
    {"term":"0.03*x+60", "von":0, "bis":2151.4332, "basis":124.543, "farbe":"rgba(214,39,40,0.3)", "name":"Produzentenrente (PR)"}
   ]'
   hilfslinien='[
    {"x":2151.4332,"y":124.543}
   ]'
   titel="Konsumenten- und Produzentenrente"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=3000
   ymin=0
   ymax=420
   xdtick=500
   ydtick=50
%}

**Abschätzen mit einfachen Figuren.** Ohne Funktionsterme lassen sich die Renten nur abschätzen. Dazu ersetzt man die Fläche durch Figuren, deren Inhalt man kennt.

1. **Dreieck als Grundgerüst.** Ersetze den gekrümmten Rand durch eine Gerade. Die Konsumentenrente wird so zu einem Dreieck mit der Breite $x_G$ (Anzahl Helme) und der Höhe Höchstpreis minus $p_G$ (in € pro Helm), die Produzentenrente zu einem Dreieck mit der Breite $x_G$ und der Höhe $p_G$ minus Mindestangebotspreis. Die Einheiten passen zusammen: Helme $\cdot$ € pro Helm $=$ €, allgemein ME $\cdot$ GE/ME $=$ GE.
2. **Krümmung berücksichtigen.** Liegt der Graph über der schrägen Dreieckskante, ist die Rente größer als das Dreieck, liegt er darunter, kleiner. Ist der Graph eine Gerade, stimmt das Dreieck genau.
3. **Genauer mit der Mitte.** Lies die Höhe $h_0$ der Fläche an der $p$-Achse und die Höhe $h_m$ in der Mitte bei $\frac{x_G}{2}$ ab. Da die Fläche bei $x_G$ auf null zuläuft, ergibt sich aus zwei Trapezen

   $$
   \text{Rente}\approx\frac{x_G}{4}\left(h_0+2h_m\right).
   $$

Beim Helmmarkt ist das Dreieck der Konsumentenrente etwa $2\,151$ Helme breit und $390-124{,}54=265{,}46$ € hoch, also $\frac{1}{2}\cdot 2\,151\cdot 265{,}46\approx 285\,500$ € groß. In der Mitte liegt der Graph von $p_N$ aber nur etwa $105$ € statt $133$ € über $p_G$, die Fläche ist also kleiner:

$$
KR\approx\frac{2\,151}{4}\left(265{,}46+2\cdot 105\right)\approx 255\,700 \text{ €}
$$

Bei der Produzentenrente ist $p_A$ eine Gerade. Das Dreieck stimmt hier genau: $PR=\frac{1}{2}\cdot 2\,151{,}43\cdot(124{,}54-60)\approx 69\,430$ €.

Typische Fehler:

- Die Fläche bis zur $x$-Achse statt bis zur Geraden $p=p_G$ nehmen. Das ergibt die Zahlungsbereitschaft bzw. die Angebotsbereitschaft, nicht die Rente.
- Bis zur Sättigungsmenge statt bis $x_G$ gehen.
- Beim Dreieck die Höhe ab der $x$-Achse messen oder das Halbieren vergessen.

{% include check-anker.html nummer="3" %}

### Renten berechnen und deuten

Sind die Funktionsterme bekannt, werden die Renten als Integrale berechnet:

$$
\begin{align*}
KR&=\int_0^{x_G}p_N(x)\,dx-x_G\cdot p_G=\int_0^{x_G}\left(p_N(x)-p_G\right)dx\\
PR&=x_G\cdot p_G-\int_0^{x_G}p_A(x)\,dx=\int_0^{x_G}\left(p_G-p_A(x)\right)dx
\end{align*}
$$

Beide Formen liefern dasselbe, denn das Rechteck $x_G\cdot p_G$ ist das Integral der konstanten Funktion $p_G$ über $[0;x_G]$. Die linke Form trennt Zahlungsbereitschaft bzw. Angebotsbereitschaft und Umsatz, die rechte ist die Fläche zwischen Graph und der Geraden $p=p_G$ in einem einzigen Integral.

Zuerst wird das Marktgleichgewicht bestimmt, danach werden die Integrale mit dem CAS ausgewertet, und zwar mit den ungerundeten Werten von $x_G$ und $p_G$. Beim Helmmarkt ergeben sich $KR\approx 245\,096$ € und $PR\approx 69\,430$ €. Die Schätzung der Konsumentenrente mit Dreieck und Mitte, rund $255\,700$ €, liegt also schon nahe am exakten Wert; das Dreieck allein hätte sie um gut $40\,000$ € überschätzt.

**Ohne CAS.** Bei ganzrationalen Funktionen lässt sich das Integral auch von Hand berechnen: Stammfunktion bilden, Grenzen einsetzen, Umsatz abziehen. Für die Angebotsfunktion des Helmmarkts $p_A(x)=0{,}03x+60$ ist $P_A(x)=0{,}015x^2+60x$ eine Stammfunktion, also

$$
PR=x_G\cdot p_G-\left[0{,}015x^2+60x\right]_0^{x_G}.
$$

Aufgaben ohne Hilfsmittel sind so gestellt, dass $x_G$ und $p_G$ glatte Zahlen sind und sich die Rechnung im Kopf erledigen lässt.

**Renten vergleichen.** Aussagen wie „Die Konsumentenrente ist mehr als dreimal so groß wie die Produzentenrente“ prüft man, indem man das Vielfache der einen Rente mit der anderen vergleicht. Beim Helmmarkt ist $3\cdot 69\,430=208\,290<245\,096$, aber $4\cdot 69\,430=277\,720>245\,096$: Die Konsumentenrente ist mehr als dreimal, aber weniger als viermal so groß, genauer etwa $3{,}5$-mal.

**Deutung im Sachzusammenhang.** Ein Zahlenwert allein genügt nicht, gefragt ist meist auch seine Bedeutung:

- Die Konsumentenrente ist der Betrag, den die Konsumenten insgesamt sparen, weil sie nur den Gleichgewichtspreis zahlen, obwohl manche von ihnen mehr zu zahlen bereit wären. Beim Helmmarkt sind das rund 245 000 €.
- Die Produzentenrente ist der Betrag, den die Produzenten insgesamt zusätzlich einnehmen, weil sie den Gleichgewichtspreis erhalten, obwohl manche von ihnen auch billiger angeboten hätten.

„Die Konsumentenrente ist der Gewinn der Konsumenten.“ Stimmt das? Nur ungenau: Die Konsumenten nehmen kein Geld ein, sie geben weniger aus, als sie zu zahlen bereit wären. Ebenso ist die Produzentenrente nicht der Gewinn der Produzenten, denn Kosten wie Fixkosten werden nicht abgezogen.

Typische Fehler: den Umsatz nicht abziehen, bis zur Sättigungsmenge integrieren, mit stark gerundeten Gleichgewichtswerten rechnen oder beim Vergleich die beiden Renten vertauschen.

{% include check-anker.html nummer="4" %}

## Abschöpfung der Konsumentenrente

Anbieter versuchen, sich einen Teil der Konsumentenrente zu sichern.

### Konsumentenrente abschöpfen

Die Konsumentenrente ist Geld, das die Konsumenten zu zahlen bereit wären, aber nicht zahlen müssen. Ein Anbieter kann versuchen, einen Teil davon zu erhalten. Er bildet dazu einen **Teilmarkt** mit höherem Preis. Man spricht von **Preisdifferenzierung**. Beispiele sind gebundene Bücher, die vor der günstigeren Taschenbuchausgabe erscheinen, oder neue Smartphones, die zum Start teurer sind als einige Monate später.

Ein Helmhersteller bringt seine neue Kollektion in den ersten Wochen zum Preis $p_2=200$ € pro Helm heraus. Dort kaufen alle, deren Zahlungsbereitschaft mindestens $p_2$ beträgt. Das sind so viele Helme, wie die Nachfragefunktion zum Preis $p_2$ angibt: Die Teilmarktmenge $x_2$ ist die Lösung von $p_N(x_2)=p_2$. Die übrigen Konsumenten bis zur Gleichgewichtsmenge kaufen danach zum Gleichgewichtspreis $p_G$.

Die ersten $x_2$ Helme werden also jeweils um $p_2-p_G$ teurer verkauft. Der **abgeschöpfte Betrag** ist das grau schraffierte Rechteck mit der Breite $x_2$ und der Höhe $p_2-p_G$:

$$
\text{abgeschöpfter Betrag}=x_2\cdot(p_2-p_G).
$$

Beim Helmmarkt sind das $x_2\approx 1\,332$ Helme und ein abgeschöpfter Betrag von etwa $1\,332\cdot(200-124{,}54)\approx 100\,500$ €. Dieser Betrag geht von den Konsumenten an die Produzenten. Den Konsumenten bleibt nur noch die Konsumentenrente $KR_1+KR_2$: das Flächenstück über dem Rechteck und das Flächenstück rechts davon.

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A</sub>(x)", "term":"0.03*x+60", "beschreibung":"Angebotsfunktion", "color":"#d62728"}
   ]'
   flaechen='[
    {"term":"460*exp(-0.0004*x)-70", "von":0, "bis":1332.0113, "basis":200, "farbe":"rgba(59,130,246,0.25)", "name":"KR<sub>2</sub>"},
    {"term":"460*exp(-0.0004*x)-70", "von":1332.0113, "bis":2151.4332, "basis":124.543, "farbe":"rgba(16,185,129,0.25)", "name":"KR<sub>1</sub>"},
    {"term":"200", "von":0, "bis":1332.0113, "basis":124.543, "farbe":"rgba(120,120,120,0.6)", "schraffur":true, "name":"abgeschöpfter Betrag"}
   ]'
   hilfslinien='[
    {"x":1332.0113,"y":200,"xLabel":"x<sub>2</sub>"},
    {"x":2151.4332,"y":124.543,"xLabel":"x<sub>G</sub>","yLabel":"p<sub>G</sub>"}
   ]'
   titel="Preisdifferenzierung: Abschöpfung der Konsumentenrente"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=3000
   ymin=0
   ymax=420
%}

**Maximale Abschöpfung.** Bei welchem Teilmarktpreis wird möglichst viel abgeschöpft? Naheliegend wäre: beim höchsten Preis. Probiere es im Widget aus. Schiebe $x_2$ ganz nach links, dann ganz nach rechts, und beobachte das graue Rechteck und den Betrag $A$. An welcher Stelle ist $A$ am größten, und warum ist das Rechteck an beiden Rändern klein?

{% include widgets/widget-abschoepfung.html
   id="abschoepfung"
   term_n="460*exp(-0.0004*x)-70"
   term_a="0.03*x+60"
   xmax=4000
   ymax=420
   start_x2=1332.0113
   einheit_x="Helme"
   einheit_p="€"
   einheit_a="€"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
%}

Links ist der Teilmarktpreis zwar hoch, aber nur wenige zahlen ihn: Das Rechteck ist hoch und schmal. Rechts kaufen viele auf dem Teilmarkt, aber kaum teurer als zum Gleichgewichtspreis: Das Rechteck ist breit und flach. Das Maximum liegt dazwischen, also gerade nicht beim höchsten Preis.

Da $p_2=p_N(x_2)$ gilt, hängt der abgeschöpfte Betrag nur von $x_2$ ab. Wir erhalten die **Zielfunktion**

$$
A(x_2)=x_2\cdot\left(p_N(x_2)-p_G\right).
$$

$A(x_2)$ ist die Rechteckfläche: Breite $x_2$ mal Höhe $p_N(x_2)-p_G$. Für $x_2=0$ und für $x_2=x_G$ ist $A=0$, dazwischen liegt das Maximum. Gesucht ist also ein Hochpunkt von $A$, bestimmt mit notwendiger und hinreichender Bedingung, genau wie beim Maximieren einer Gewinnfunktion. Im Widget zeigt „Maximum zeigen“ den Hochpunkt für den Helmmarkt: Am meisten, etwa $114\,000$ €, schöpft der Hersteller ab, wenn er rund $950$ Helme zu je etwa $244$ € auf dem Teilmarkt verkauft.

**Deutung:** Die Maximalstelle $x_2$ gibt an, welche Menge auf dem Teilmarkt verkauft wird, $p_2=p_N(x_2)$ ist der zugehörige Teilmarktpreis und $A(x_2)$ der größtmögliche abgeschöpfte Betrag bei *einem* zusätzlichen Teilmarkt. Weitere Teilmärkte würden noch mehr abschöpfen. Graphisch ist $P(x_2\mid p_2)$ der Punkt auf dem Graphen von $p_N$, der die rechte obere Ecke des größtmöglichen Rechtecks bildet.

Typische Fehler: $p_A$ statt $p_N$ einsetzen, $p_G$ nicht abziehen, oder $x_2$ als Ergebnis angeben, obwohl nach dem Preis $p_2$ gefragt ist.

{% include check-anker.html nummer="5" %}

## Marktgleichgewicht mit Parameter

Nicht jede Größe eines Marktmodells ist fest. Steht in einer Angebots- oder Nachfragefunktion ein Buchstabe statt einer Zahl, hängen auch Marktgleichgewicht und Renten von ihm ab.

### Parameter bestimmen und seinen Einfluss beurteilen

Die Herstellungskosten von Fahrradhelmen hängen vom Preis für Kunststoff ab. Steigt er, verlangen die Hersteller für jede Menge einen höheren Preis. Im Modell des Helmmarkts wird deshalb der Mindestangebotspreis zum **Parameter** $w$:

$$
p_{A,w}(x)=0{,}03x+w \qquad \text{mit } w>0.
$$

Die Nachfragefunktion $p_N(x)=460e^{-0{,}0004x}-70$ bleibt gleich. Zu jedem Wert von $w$ gehört eine eigene Angebotsfunktion, beim heutigen Kunststoffpreis $w=60$. Mit $w$ wird gerechnet wie mit einer Zahl; die Variable bleibt die Menge $x$.

**Einfluss des Parameters.** Was passiert mit dem Marktgleichgewicht, wenn Kunststoff teurer wird? Die Abbildung zeigt die Angebotsfunktion für vier Werte von $w$. Wie verändern sich Gleichgewichtsmenge und Gleichgewichtspreis, wenn $w$ größer wird?

{% include graph.html
   funktionen='[
    {"name":"p<sub>N</sub>(x)", "term":"460*exp(-0.0004*x)-70", "beschreibung":"Nachfragefunktion", "color":"#1f77b4"},
    {"name":"p<sub>A,20</sub>(x)", "term":"0.03*x+20", "beschreibung":"w = 20"},
    {"name":"p<sub>A,60</sub>(x)", "term":"0.03*x+60", "beschreibung":"w = 60"},
    {"name":"p<sub>A,100</sub>(x)", "term":"0.03*x+100", "beschreibung":"w = 100"},
    {"name":"p<sub>A,140</sub>(x)", "term":"0.03*x+140", "beschreibung":"w = 140"}
   ]'
   titel="Angebotsfunktionen für verschiedene Werte von w"
   xachse="Menge x in Helmen"
   yachse="Preis p in €"
   xmin=0
   xmax=5000
   ymin=0
   ymax=420
%}

Ein größeres $w$ verschiebt den Graphen von $p_{A,w}$ nach oben. Der Schnittpunkt mit dem fallenden Graphen von $p_N$ rückt dadurch nach links oben: Die Gleichgewichtsmenge sinkt, der Gleichgewichtspreis steigt. Steigt $w$ von $60$ auf $100$, sinkt $x_G$ von etwa $2\,151$ auf $1\,799$ Helme, und $p_G$ steigt von $124{,}54$ € auf $153{,}98$ €. Auch die Konsumentenrente wird kleiner, von etwa $245\,000$ € auf $187\,000$ €: Die Käufer zahlen mehr und kaufen weniger.

Die Richtung lässt sich ohne Rechnung begründen. Hängt der Parameter mit der Angebotsfunktion zusammen, gilt: Liegt der Graph von $p_A$ höher, sinkt die Gleichgewichtsmenge. Liegt dagegen der Graph von $p_N$ höher, etwa weil mehr Menschen einen Helm wollen, steigt sie. Der Gleichgewichtspreis steigt in beiden Fällen. Bei den Renten hilft dieselbe Überlegung: Liegt $p_A$ höher, sinkt die Konsumentenrente; liegt $p_N$ höher, steigt die Produzentenrente, denn die Anbieter verkaufen mehr zu einem höheren Preis. Unverändert bleibt dabei der Startwert der anderen Funktion, also der Höchstpreis, wenn der Parameter in $p_A$ steht, und der Mindestangebotspreis, wenn er in $p_N$ steht. Steht der Parameter als Faktor vor der Funktion, wie bei $p_A(x)=w\cdot e^{0{,}1x}$, wird der Graph in $y$-Richtung gestreckt; für $w>0$ liegt er dann ebenfalls umso höher, je größer $w$ ist.

**Parameter aus einer Bedingung bestimmen.** Oft ist eine Größe des Marktes vorgegeben und der passende Wert von $w$ gesucht. Die Bedingung wird wie gewohnt als Gleichung aufgeschrieben, nur ist jetzt $x$ bekannt und $w$ gesucht:

| Vorgabe | Gleichung für $w$ |
|---|---|
| beim Preis $P$ wird die Menge $x_0$ angeboten | $p_{A,w}(x_0)=P$ |
| das Marktgleichgewicht liegt bei der Menge $x_0$ | $p_N(x_0)=p_{A,w}(x_0)$ |
| der Gleichgewichtspreis beträgt $P$ | $p_N(x)=P$ nach $x$ lösen, dann $p_{A,w}(x)=P$ |
| der Mindestangebotspreis beträgt $P$ | $p_{A,w}(0)=P$ |

Bei welchem Kunststoffpreis liegt das Marktgleichgewicht bei 1 900 Helmen? Aus $p_N(1\,900)=p_{A,w}(1\,900)$ folgt $w\approx 88{,}13$. Weil die Menge kleiner ist als heute, muss $w$ größer sein als $60$, das passt zur Verschiebung nach oben. Soll der Gleichgewichtspreis $150$ € betragen, liefert $p_N(x)=150$ zuerst die Menge $x\approx 1\,844$ und dann $p_{A,w}(1\,844)=150$ den Wert $w\approx 94{,}68$.

Ist eine Rente vorgegeben, hängen $x_G$ und $p_G$ selbst von $w$ ab. Mit dem CAS bestimmt man dann zuerst $x_G$ in Abhängigkeit von $w$, definiert damit die Rente als Funktion von $w$ und löst die Gleichung, etwa $KR(w)=187\,000$; beim Helmmarkt ergibt sich $w\approx 100{,}06$.

**Gibt es überhaupt ein Marktgleichgewicht?** Die Graphen schneiden sich nur, wenn der Höchstpreis über dem Mindestangebotspreis liegt. Beim Helmmarkt ist der Höchstpreis $p_N(0)=390$ €, der Mindestangebotspreis $p_{A,w}(0)=w$. Ab $w=390$ liegt der Graph von $p_{A,w}$ nirgends unter dem von $p_N$: Schon den ersten Helm würde niemand zu dem Preis kaufen, den die Hersteller mindestens verlangen. Die Grenze liefert die Gleichung $p_N(0)=p_{A,w}(0)$. Steht der Parameter in der Nachfragefunktion, ist es umgekehrt: Unterhalb der Grenze gibt es kein Marktgleichgewicht.

**Kennzahlen in Abhängigkeit vom Parameter.** Bei einfachen Funktionen lassen sich Gleichgewicht und Renten auch allgemein angeben. Man löst $p_N(x)=p_A(x)$ nach $x$ und lässt den Parameter wie eine Zahl stehen; das CAS liefert den Term direkt. Bei zwei Geraden geht das immer, ebenso bei zwei Exponentialfunktionen wie $p_{A,w}(x)=w\cdot e^{0{,}1x}$ und $p_N(x)=40e^{-0{,}1x}$: Hier ist $x_G=5\ln\left(\frac{40}{w}\right)$ und $p_G=\sqrt{40w}$. Beim Helmmarkt dagegen gibt es keinen solchen Term, dort bleibt nur das Rechnen für einzelne Werte von $w$.

Steht der Parameter in beiden Funktionen, ergeben sich oft besonders einfache Terme. Für $p_N(x)=-ax+6a^2$ und $p_A(x)=x^2+ax+3a^2$ mit $a>0$ etwa liegt der Schnittpunkt bei $S(a\mid 5a^2)$. Dass er stimmt, prüft man durch Einsetzen: $p_N(a)=5a^2$ und $p_A(a)=5a^2$. Ist eine Stammfunktion vorgegeben, bestätigt man sie durch Ableiten: Ihre Ableitung muss wieder die Funktion ergeben. Die Konsumentenrente wird dann mit einer Stammfunktion berechnet, in der $a$ wie eine Zahl stehen bleibt: Grenzen $0$ und $x_G=a$ einsetzen und den Umsatz $x_G\cdot p_G=a\cdot 5a^2=5a^3$ abziehen. Das Ergebnis ist ein Term in $a$, hier $KR=\frac{1}{2}a^3$. Wird $a$ größer, wächst die Konsumentenrente also mit der dritten Potenz: Verdoppelt sich $a$, verachtfacht sie sich, während sich $x_G=a$ nur verdoppelt und $p_G=5a^2$ vervierfacht. Genauso ergibt sich $PR=\frac{7}{6}a^3$. Weil beide Renten Vielfache von $a^3$ sind, entscheidet der Faktor, welche größer ist, und das gilt dann für alle $a>0$: Hier ist die Produzentenrente immer größer.

Typische Fehler:

- die vorgegebene Menge für $w$ statt für $x$ einsetzen,
- „Der Graph wird nach oben verschoben, also steigt auch die Gleichgewichtsmenge.“ Das stimmt nur für die Nachfragefunktion. Liegt die Angebotsfunktion höher, sinkt die Gleichgewichtsmenge.
- beim Ableiten oder Integrieren den Parameter wie die Variable behandeln.

{% include check-anker.html nummer="6" %}
