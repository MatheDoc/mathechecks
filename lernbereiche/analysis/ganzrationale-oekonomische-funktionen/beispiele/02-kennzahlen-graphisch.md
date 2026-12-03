---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/beispiele/02-kennzahlen-graphisch.html
---
**Angebotspolypol** mit Kapazitätsgrenze bei 13 ME: Der Marktpreis ist die konstante Höhe von $p$, der maximale Erlös wird an der Kapazitätsgrenze erreicht.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"32*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728"},
    {"name":"G(x)", "term":"-0.5*x^3+6*x^2+2*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"},
    {"name":"p(x)", "term":"32", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e"}
   ]'
   punkte='[
     {"x":0,"y":32,"text":"Marktpreis 32 GE"},
     {"x":13,"y":416,"text":"maximaler Erlös 416 GE an der Kapazitätsgrenze 13 ME"},
     {"x":4,"y":104,"text":"Übergang vom degressiven zum progressiven Kostenwachstum bei 4 ME"},
     {"x":3.06,"y":0,"text":"Gewinnschwelle 3,06 ME"},
     {"x":11.63,"y":0,"text":"Gewinngrenze 11,63 ME"},
     {"x":8.16,"y":96.16,"text":"gewinnmaximale Menge 8,16 ME, maximaler Gewinn 96,16 GE"}
   ]'
   titel="Ökonomische Funktionen (Polypol)"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=14
   ymin=-100
   ymax=450
%}

**Angebotsmonopol:** Höchstpreis und Sättigungsmenge liest man an $p$ ab, erlösmaximale Menge und maximalen Erlös am Hochpunkt von $E$. Die übrigen Kennzahlen werden wie im Polypol abgelesen.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"-8*x^2+108*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728"},
    {"name":"G(x)", "term":"-0.5*x^3-2*x^2+78*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"},
    {"name":"p(x)", "term":"-8*x+108", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e"}
   ]'
   punkte='[
     {"x":0,"y":108,"text":"Höchstpreis 108 GE"},
     {"x":13.5,"y":0,"text":"Sättigungsmenge 13,5 ME"},
     {"x":6.75,"y":364.5,"text":"erlösmaximale Menge 6,75 ME, maximaler Erlös 364,5 GE"},
     {"x":4,"y":104,"text":"Übergang vom degressiven zum progressiven Kostenwachstum bei 4 ME"},
     {"x":0.63,"y":0,"text":"Gewinnschwelle 0,63 ME"},
     {"x":10.27,"y":0,"text":"Gewinngrenze 10,27 ME"},
     {"x":6,"y":240,"text":"gewinnmaximale Menge 6 ME, maximaler Gewinn 240 GE"}
   ]'
   titel="Ökonomische Funktionen (Monopol)"
   xachse="Menge x in ME"
   yachse="Betrag y in GE"
   xmin=0
   xmax=14
   ymin=-100
   ymax=400
%}
