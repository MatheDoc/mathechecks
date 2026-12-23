---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/fehlerloesungen/02-kennzahlen-graphisch.html
fehlvorstellung: "Beim Hochpunkt der Gewinnfunktion wird die y-Koordinate als Menge und die x-Koordinate als Gewinn gedeutet."
---
## Aufgabe

Ein Hersteller ist alleiniger Anbieter eines faltbaren Fahrradhelms. Das Diagramm zeigt die Preis-Absatz-Funktion $p$ (in GE/ME) sowie die Erlösfunktion $E$ und die Gewinnfunktion $G$ (in GE), $x$ ist die Menge in ME. Bestimme die Sättigungsmenge, die Gewinnschwelle, die Gewinngrenze, die gewinnmaximale Menge und den maximalen Gewinn.

{% include graph.html
   funktionen='[
    {"name":"p(x)", "term":"-6*x+120", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e", "beschriftung_x":17, "beschriftung_seite":"rechts"},
    {"name":"E(x)", "term":"-6*x^2+120*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":14, "beschriftung_seite":"rechts"},
    {"name":"G(x)", "term":"-0.25*x^3+60.25*x-60", "beschreibung":"Gewinnfunktion", "color":"#1f77b4", "beschriftung_x":5, "beschriftung_seite":"rechts_unten"}
   ]'
   xachse="Menge x in ME"
   yachse="Betrag y in GE bzw. GE/ME"
   xmin=0
   xmax=21
   ymin=-100
   ymax=700
   xdtick=1
   ydtick=100
%}

## Fehlerhafte Lösung

- **Sättigungsmenge:** Der Graph von $p$ schneidet die $x$-Achse bei $20$. Die Sättigungsmenge beträgt 20 ME.
- **Gewinnschwelle und Gewinngrenze:** Der Graph von $G$ hat die positiven Nullstellen $1$ und $15$. Die Gewinnschwelle liegt bei 1 ME, die Gewinngrenze bei 15 ME.
- **Gewinnmaximum:** Der Graph von $G$ hat den Hochpunkt $(9\mid 300)$. Die gewinnmaximale Menge beträgt 300 ME, der maximale Gewinn 9 GE.

## Auflösung

**Fehler:** Beim Hochpunkt von $G$ sind die Koordinaten vertauscht gedeutet. Auf der $x$-Achse steht die Menge, auf der $y$-Achse der Gewinn.

**Richtig:** Der Hochpunkt $(9\mid 300)$ bedeutet: Die gewinnmaximale Menge beträgt 9 ME, der maximale Gewinn 300 GE. Alle anderen Angaben stimmen.

**An den Ergebnissen erkennbar:** Die gewinnmaximale Menge muss zwischen Gewinnschwelle und Gewinngrenze liegen, hier zwischen 1 ME und 15 ME. 300 ME lassen sich außerdem gar nicht absetzen, denn die Sättigungsmenge beträgt nur 20 ME.
