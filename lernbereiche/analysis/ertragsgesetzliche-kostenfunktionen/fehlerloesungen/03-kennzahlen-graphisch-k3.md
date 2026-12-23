---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/03-kennzahlen-graphisch-k3.html
fehlvorstellung: "Die Stückkosten $k$ werden der kurzen und die variablen Stückkosten $k_v$ der langen Frist zugeordnet, weil die Fixkosten angeblich schon kurzfristig gedeckt sein müssen."
---
## Aufgabe

Das Diagramm zeigt die Graphen der Grenzkosten $K'$, der Stückkosten $k$ und der variablen Stückkosten $k_v$ einer Möbeltischlerei ($x$ in ME, Kosten in GE/ME). Bestimme die Kostenkennzahlen.

{% include graph.html
   funktionen='[
    {"name":"K\u2032(x)", "term":"2.2222222*x^2-13.3333333*x+30", "beschreibung":"Grenzkostenfunktion", "beschriftung_x":7, "beschriftung_seite":"links"},
    {"name":"k(x)", "term":"0.7407407*x^2-6.6666667*x+30+80/x", "beschreibung":"Stückkostenfunktion", "beschriftung_x":2.4, "beschriftung_seite":"rechts"},
    {"name":"k<sub>v</sub>(x)", "term":"0.7407407*x^2-6.6666667*x+30", "beschreibung":"variable Stückkostenfunktion", "beschriftung_x":8, "beschriftung_seite":"rechts_unten"}
   ]'
   titel="Kostenfunktionen"
   xachse="Menge x in ME"
   yachse="Betrag y in GE/ME"
   xmin=0
   xmax=9
   ymin=0
   ymax=60
   xdtick=1
   ydtick=5
%}

## Fehlerhafte Lösung

- **Übergang vom degressiven zum progressiven Kostenanstieg:** Der Tiefpunkt von $K'$ liegt bei $x=3$, also $x_w=3$ ME.
- **Kurze Frist:** Auch die Fixkosten müssen sofort bezahlt werden. Deshalb zählt der Tiefpunkt von $k$. Er liegt bei $(6\mid 30)$, also $BM=6$ ME und $KPU=30$ GE/ME.
- **Lange Frist:** Dafür bleibt der Tiefpunkt von $k_v$. Er liegt bei $(4{,}5\mid 15)$, also $BO=4{,}5$ ME und $LPU=15$ GE/ME.

## Auflösung

**Fehler:** Die Graphen von $k$ und $k_v$ sind den falschen Fristen zugeordnet. Kurzfristig fallen die Fixkosten ohnehin an, ob produziert wird oder nicht. Für die Entscheidung zählen dann nur die variablen Stückkosten $k_v$. Langfristig muss der Preis auch die Fixkosten decken, also zählen die Stückkosten $k$.

**Richtig:** Der Tiefpunkt von $k_v$ liegt bei $(4{,}5\mid 15)$, also $BM=4{,}5$ ME und $KPU=15$ GE/ME. Der Tiefpunkt von $k$ liegt bei $(6\mid 30)$, also $BO=6$ ME und $LPU=30$ GE/ME. Der Übergang bei $x_w=3$ ME stimmt.

**Am Vergleich erkennbar:** Die langfristige Preisuntergrenze (15 GE/ME) wäre kleiner als die kurzfristige (30 GE/ME). Das kann nicht sein, denn langfristig muss der Preis mehr Kosten decken als kurzfristig.
