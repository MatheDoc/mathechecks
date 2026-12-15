---
layout: module
title: "Marktgleichgewicht erklärt – Gleichgewichtspreis und -menge berechnen"
description: "Marktgleichgewicht erklärt: Angebots- und Nachfragefunktion, Gleichgewichtspreis und -menge graphisch und rechnerisch bestimmen, Nachfrage- und Angebotsüberschuss bei festgelegtem Preis – mit interaktivem Widget und Beispielen."
page_context: Lernbereich
nav: dashboard
body_class: page-module
module_key: skript
published: true
lernbereich: marktgleichgewicht-grundlagen
gebiet: analysis
permalink: /lernbereiche/analysis/marktgleichgewicht-grundlagen/skript.html
---

# Marktgleichgewicht: Angebot, Nachfrage und Gleichgewichtspreis

## Einführung

Zu welchem Preis werden Fahrradhelme verkauft? Kein einzelner Hersteller legt ihn fest. Auf dem Markt für Fahrradhelme gibt es viele Hersteller und sehr viele Käuferinnen und Käufer. Der Preis entsteht dort, wo die Wünsche beider Seiten zusammenpassen. Um das zu beschreiben, betrachten wir zwei Funktionen, beide in Abhängigkeit von der Menge $x$.

Die **Nachfragefunktion** $p_N$ gibt an, zu welchem Preis die Konsumenten insgesamt die Menge $x$ kaufen. Für den Helmmarkt gilt das Modell

$$
p_N(x)=-0{,}12x+360.
$$

Je niedriger der Preis, desto mehr Helme werden gekauft: $p_N$ ist monoton fallend. Die **Angebotsfunktion** $p_A$ gibt an, zu welchem Preis die Produzenten insgesamt die Menge $x$ anbieten:

$$
p_A(x)=0{,}04x+40.
$$

Je höher der Preis, desto mehr Helme lohnt es sich herzustellen: $p_A$ ist monoton steigend.

Dabei ist $x$ die Anzahl der Helme und $p_N(x)$ bzw. $p_A(x)$ der Preis pro Helm in €. So bedeutet $p_N(1\,000)=240$: Kostet ein Helm 240 €, werden insgesamt 1 000 Helme nachgefragt. In Aufgaben werden Mengen oft allgemein in Mengeneinheiten (ME) und Beträge in Geldeinheiten (GE) angegeben, Preise dann in GE/ME. Hier ist einfach 1 ME = 1 Helm und 1 GE = 1 €. Mengen und Preise sind nie negativ. Die Funktionen werden deshalb nur für $x\geq 0$ und nur dort betrachtet, wo ihre Werte nicht negativ sind.

## Marktgleichgewicht

Aus den beiden Funktionen lassen sich Kennzahlen ablesen und berechnen, die den Markt beschreiben. Die wichtigste ist das Marktgleichgewicht.

### Kennzahlen graphisch bestimmen

Im Diagramm des Helmmarkts sind die Graphen von $p_N$ und $p_A$ Geraden. Die Kennzahlen des Marktes sind besondere Punkte dieser Geraden:

| Kennzahl | Symbol | Bedeutung | im Graphen |
|---|---|---|---|
| Höchstpreis | $p_H$ | Zu diesem oder einem höheren Preis kauft niemand mehr. | $y$-Achsenabschnitt von $p_N$ |
| Sättigungsmenge | $x_S$ | Mehr wird nicht nachgefragt, selbst wenn das Produkt verschenkt würde. | Nullstelle von $p_N$ |
| Mindestangebotspreis | $p_M$ | Erst über diesem Preis bieten die Produzenten überhaupt an. | $y$-Achsenabschnitt von $p_A$ |
| Gleichgewichtsmenge | $x_G$ | Menge, bei der angebotene und nachgefragte Menge übereinstimmen | $x$-Koordinate des Schnittpunkts von $p_N$ und $p_A$ |
| Gleichgewichtspreis | $p_G$ | Preis, der sich im Marktgleichgewicht bildet | $y$-Koordinate des Schnittpunkts von $p_N$ und $p_A$ |
| Umsatz im Marktgleichgewicht | $U_G$ | Betrag, den die Konsumenten im Gleichgewicht insgesamt bezahlen | Rechteck mit den Seiten $x_G$ und $p_G$ |

Warum stellt sich gerade der Schnittpunkt ein? Liegt der Preis darüber, wollen die Produzenten mehr verkaufen, als gekauft wird. Sie bleiben auf Helmen sitzen und senken den Preis. Liegt er darunter, wollen mehr Konsumenten kaufen, als Helme da sind, und der Preis steigt. Nur im Schnittpunkt passen beide Seiten zusammen.

Das Widget zeigt den Helmmarkt. Mit den Reglern verschiebst du die Kennzahlen, aus denen die beiden Geraden entstehen.

- Lies das Marktgleichgewicht ab. Wie viele Helme werden verkauft, und was kostet ein Helm?
- Viele Menschen wollen plötzlich einen Helm, der Höchstpreis steigt. Wohin wandert das Marktgleichgewicht?
- Die Herstellung wird teurer, der Mindestangebotspreis steigt. Was passiert jetzt mit Gleichgewichtsmenge und Gleichgewichtspreis?
- Stelle einen Mindestangebotspreis ein, der über dem Höchstpreis liegt. Warum gibt es dann kein Marktgleichgewicht?

{% include widgets/widget-marktgleichgewicht.html id="mg-graphisch" ph=360 xs=3000 pm=40 m=0.04 xmax=5000 ymax=500 einheit_x="Helme" einheit_p="€" einheit_u="€" xachse="Menge x in Helmen" yachse="Preis p in €" %}

Im Ausgangszustand schneiden sich die Geraden bei $x_G=2\,000$ und $p_G=120$: Es werden 2 000 Helme zu je 120 € verkauft. Steigt der Höchstpreis, verschiebt sich die Nachfragegerade nach oben, und Gleichgewichtsmenge und Gleichgewichtspreis steigen beide. Steigt der Mindestangebotspreis, verschiebt sich die Angebotsgerade nach oben: Der Preis steigt, die Menge sinkt. Liegt der Mindestangebotspreis über dem Höchstpreis, verlangen die Produzenten mehr, als irgendein Konsument zahlen will, und es kommt kein Handel zustande.

Der **Umsatz im Marktgleichgewicht** ist Menge mal Preis, $U_G=x_G\cdot p_G$. Im Graphen ist er die Fläche des Rechtecks zwischen den Achsen und dem Gleichgewichtspunkt. Beim Helmmarkt sind das $2\,000\cdot 120=240\,000$ €. Das ist zugleich der Erlös aller Produzenten zusammen.

Typische Fehler beim Ablesen:

- Beim Gleichgewichtspunkt die Koordinaten vertauschen: Die Menge steht auf der $x$-Achse, der Preis auf der $y$-Achse.
- Höchstpreis und Mindestangebotspreis verwechseln: Der Höchstpreis gehört zur fallenden Nachfragegeraden, der Mindestangebotspreis zur steigenden Angebotsgeraden.
- Die Sättigungsmenge als Schnittpunkt mit der Angebotsgeraden ablesen statt als Nullstelle von $p_N$.

{% include check-anker.html nummer="1" %}

### Kennzahlen berechnen

Aus dem Graphen lassen sich die Kennzahlen nur ungefähr ablesen. Mit den Funktionstermen werden sie genau berechnet. Jede Kennzahl gehört zu einem mathematischen Ansatz:

| Kennzahl | Ansatz | beim Helmmarkt |
|---|---|---|
| Höchstpreis $p_H$ | $p_N(0)$ berechnen | $360$ € |
| Sättigungsmenge $x_S$ | $p_N(x)=0$ nach $x$ lösen | $3\,000$ Helme |
| Mindestangebotspreis $p_M$ | $p_A(0)$ berechnen | $40$ € |
| Gleichgewichtsmenge $x_G$ | $p_N(x)=p_A(x)$ nach $x$ lösen | $2\,000$ Helme |
| Gleichgewichtspreis $p_G$ | $x_G$ in $p_N$ oder $p_A$ einsetzen | $120$ € |
| Umsatz $U_G$ | $x_G\cdot p_G$ berechnen | $240\,000$ € |

Bei linearen Funktionen genügen dafür lineare Gleichungen. Beim Gleichgewicht werden die beiden Terme gleichgesetzt, weil im Schnittpunkt beide Funktionen denselben Preis liefern. Den Gleichgewichtspreis darf man in $p_N$ oder in $p_A$ berechnen, beide ergeben denselben Wert. Das ist zugleich eine Probe: Beim Helmmarkt gilt $p_N(2\,000)=p_A(2\,000)=120$.

Ein Ergebnis wird immer mit Einheit und im Sachzusammenhang angegeben. „$x_S=3\,000$“ allein reicht nicht. Gemeint ist: Selbst wenn Helme verschenkt würden, würden höchstens 3 000 Helme nachgefragt.

„Der Höchstpreis ist der höchste Preis, den die Produzenten verlangen.“ Stimmt das? Nein. Der Höchstpreis gehört zur Nachfrage: Es ist der Preis, ab dem kein Konsument mehr kauft. Die Produzenten würden zu diesem Preis gern verkaufen, finden aber keine Käufer.

Typische Fehler beim Rechnen:

- Bei der Sättigungsmenge $p_N(0)$ statt $p_N(x)=0$ berechnen.
- Beim Gleichgewichtspreis die Gleichgewichtsmenge angeben, obwohl nach dem Preis gefragt ist.
- Beim Umformen mit negativer Steigung das Vorzeichen verlieren.

{% include check-anker.html nummer="2" %}

## Staatlich festgelegter Preis

Greift der Staat in den Markt ein und legt einen Preis fest, bildet sich kein Marktgleichgewicht mehr. Angebot und Nachfrage passen dann nicht zusammen.

### Nachfrage- und Angebotsüberschuss bestimmen

Angenommen, die Politik will Fahrradhelme für alle erschwinglich machen und legt für den Helmmarkt einen Preis von $P=90$ € pro Helm fest. Das liegt unter dem Gleichgewichtspreis von $120$ €. Was schätzt du: Werden zu diesem Preis mehr Helme gekauft oder verkauft?

Zu einem festgelegten Preis $P$ gehören zwei verschiedene Mengen:

- Die **nachgefragte Menge** $x_N$ ist die Lösung von $p_N(x)=P$. So viel wollen die Konsumenten zu diesem Preis kaufen.
- Die **angebotene Menge** $x_A$ ist die Lösung von $p_A(x)=P$. So viel wollen die Produzenten zu diesem Preis verkaufen.

Im Diagramm schneidet die waagerechte Gerade $p=P$ die beiden Graphen an verschiedenen Stellen. Beim Helmmarkt werden zum Preis von $90$ € $x_N=2\,250$ Helme nachgefragt, aber nur $x_A=1\,250$ Helme angeboten. Der günstige Preis lockt mehr Käufer an, aber weniger Hersteller lohnt sich die Produktion. Es entsteht ein **Nachfrageüberschuss** von $x_N-x_A=1\,000$ Helmen. Verkauft werden können nur die angebotenen 1 250 Helme, 1 000 Kaufwünsche bleiben offen.

Liegt der festgelegte Preis über dem Gleichgewichtspreis, ist es umgekehrt. Bei $P=180$ € würden $3\,500$ Helme angeboten, aber nur $1\,500$ nachgefragt: ein **Angebotsüberschuss** von $x_A-x_N=2\,000$ Helmen. Solche Mindestpreise kommen zum Beispiel bei Agrarprodukten vor.

Probiere es im Widget aus. Der Regler $P$ stellt den festgelegten Preis ein, die orange Strecke auf der Preisgeraden ist der Überschuss.

- Schiebe $P$ von unten nach oben über den Gleichgewichtspreis. Wann wechselt die Art des Überschusses?
- Bei welchem Preis verschwindet der Überschuss?
- Stelle $P$ über den Höchstpreis. Wie groß ist jetzt die nachgefragte Menge?
- Das graue Rechteck ist der Umsatz, der beim Preis $P$ tatsächlich erzielt wird. Wie verändert er sich gegenüber dem blassen Rechteck des Gleichgewichtsumsatzes?

{% include widgets/widget-marktgleichgewicht.html id="mg-preis" preis="true" start_p=90 ph=360 xs=3000 pm=40 m=0.04 xmax=5000 ymax=500 einheit_x="Helme" einheit_p="€" einheit_u="€" xachse="Menge x in Helmen" yachse="Preis p in €" %}

Der Überschuss verschwindet genau beim Gleichgewichtspreis, denn dort sind angebotene und nachgefragte Menge gleich. Daraus ergibt sich eine einfache Regel: Ein Preis unter $p_G$ führt zu einem Nachfrageüberschuss, ein Preis über $p_G$ zu einem Angebotsüberschuss. Liegt $P$ über dem Höchstpreis, kauft niemand, die nachgefragte Menge ist dann $0$.

„Bei einem Nachfrageüberschuss wird mehr verkauft als im Gleichgewicht.“ Stimmt das? Nein. Verkauft wird höchstens, was angeboten wird. Beim Helmmarkt sind das bei $P=90$ nur 1 250 statt 2 000 Helme im Gleichgewicht.

Deshalb bestimmt immer die kleinere der beiden Mengen den **tatsächlichen Umsatz**: Gehandelt wird nur, was angeboten *und* nachgefragt wird. Bei $P=90$ sind das $1\,250\cdot 90=112\,500$ € statt $240\,000$ € im Gleichgewicht. Bei $P=180$ werden nur $1\,500$ Helme verkauft, der Umsatz beträgt $1\,500\cdot 180=270\,000$ €. Er ist hier sogar höher als im Gleichgewicht, aber 2 000 angebotene Helme bleiben liegen.

Typische Fehler:

- Die beiden Mengen in der falschen Funktion bestimmen: Die nachgefragte Menge kommt aus $p_N$, die angebotene aus $p_A$.
- Die Art des Überschusses vertauschen. Ein Nachfrageüberschuss heißt: Es wird mehr nachgefragt als angeboten.
- Den Überschuss als Preisdifferenz angeben. Er ist eine Menge, hier eine Anzahl von Helmen.

{% include check-anker.html nummer="3" %}
