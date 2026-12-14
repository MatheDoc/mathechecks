---
layout: null
permalink: /lernbereiche/stochastik/mehrstufige-zufallsexperimente/fehlerloesungen/05-baumdiagramm-komplex.html
fehlvorstellung: "Ein Anteil aller mit zwei Merkmalen wird an den Ast der zweiten Stufe geschrieben statt ans Pfadende."
---
## Aufgabe

Eine Musikschule hat ihre 400 Schülerinnen und Schüler befragt. Sie lernen Klavier (K), lernen Gitarre (G) oder singen nur im Chor (C). Wer ein Instrument lernt, wurde zusätzlich gefragt, ob er ein eigenes Instrument besitzt (B) oder eines leiht (L). Die Auswertung liefert:

- 100 der 400 Befragten singen nur im Chor.
- 40 % aller Befragten lernen Klavier.
- 18 % aller Befragten lernen Klavier und besitzen ein eigenes Instrument.
- Drei Fünftel der Gitarrenschüler besitzen ein eigenes Instrument.

**a)** Stelle das Baumdiagramm auf und vervollständige es.

**b)** Bestimme den Anteil der Klavierschüler, die ein eigenes Instrument besitzen.

**c)** Bestimme den Anteil aller Befragten, die ein eigenes Instrument besitzen.

## Fehlerhafte Lösung

**a)** Erste Stufe K, G, C, zweite Stufe B und L nur nach K und G. Eingetragen: Ast zu C und Pfadende von C: $\frac{100}{400}=0{,}25$, Ast zu K: $0{,}4$, Ast von K nach B: $0{,}18$, Ast von G nach B: $0{,}6$. Daraus folgen:

- Ast zu G: $1-0{,}4-0{,}25=0{,}35$
- Ast von K nach L: $1-0{,}18=0{,}82$, Ast von G nach L: $1-0{,}6=0{,}4$
- Pfadenden: K → B $0{,}4\cdot 0{,}18=0{,}072$, K → L $0{,}4\cdot 0{,}82=0{,}328$, G → B $0{,}35\cdot 0{,}6=0{,}21$, G → L $0{,}35\cdot 0{,}4=0{,}14$

Kontrolle: $0{,}072+0{,}328+0{,}21+0{,}14+0{,}25=1$

{% include baumdiagramm-allgemein.html baum="K[0,4](B[0,18|0,072] L[0,82|0,328]) G[0,35](B[0,6|0,21] L[0,4|0,14]) C[0,25|0,25]" %}

**b)** Der Anteil steht am Ast von K nach B: $0{,}18$, also 18 %.

**c)** Summe der Pfadenden von K → B und G → B: $0{,}072+0{,}21=0{,}282$, also 28,2 %.

## Auflösung

**Fehler in a):** Die 18 % beziehen sich auf **alle** Befragten und auf zwei Merkmale zugleich (Klavier und eigenes Instrument). Sie gehören deshalb ans Pfadende von K → B, nicht an den Ast von K nach B. Am Ast steht der Anteil innerhalb der Klavierschüler. Die Fehlvorstellung: Jede Prozentangabe wird an einen Ast geschrieben, ohne zu prüfen, worauf sie sich bezieht. b) und c) sind Folgefehler.

**Richtig:** Pfadende K → B: $0{,}18$, also Ast von K nach B: $0{,}18 : 0{,}4=0{,}45$, Ast von K nach L: $0{,}55$, Pfadende K → L: $0{,}4\cdot 0{,}55=0{,}22$. Der Zweig G bleibt unverändert.

{% include baumdiagramm-allgemein.html baum="K[0,4](B[0,45|0,18] L[0,55|0,22]) G[0,35](B[0,6|0,21] L[0,4|0,14]) C[0,25|0,25]" %}

**b)** $0{,}45$: 45 % der Klavierschüler besitzen ein eigenes Instrument.

**c)** $0{,}18+0{,}21=0{,}39$, also 39 % aller Befragten.

**Ohne Rechnung erkennbar:** Laut Text lernen 18 % aller Befragten Klavier und besitzen ein eigenes Instrument. Genau dieser Anteil muss am Pfadende von K → B stehen. Im fehlerhaften Baum steht dort $0{,}072$, also nur 7,2 %. Auch die Kontrolle „Summe der Pfadenden gleich 1“ deckt den Fehler nicht auf, deshalb lohnt der Abgleich mit dem Text.
