---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/beispiele/02-kennzahlen-graphisch.html
---
**Angebotspolypol** mit Kapazitätsgrenze bei 13 ME: Bestimme die Kennzahlen anhand des Diagramms.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"32*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":8, "beschriftung_seite":"links"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728", "beschriftung_x":12.6, "beschriftung_seite":"links"},
    {"name":"G(x)", "term":"-0.5*x^3+6*x^2+2*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"},
    {"name":"p(x)", "term":"32", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e"}
   ]'
   punkte='[
     {"x":0,"y":32,"text":"Marktpreis 32 GE/ME"},
     {"x":13,"y":416,"text":"maximaler Erlös 416 GE an der Kapazitätsgrenze 13 ME","label":"E<sub>max</sub>","label_seite":"unten"},
     {"x":4,"y":104,"text":"Übergang vom degressiven zum progressiven Kostenwachstum bei 4 ME","label":"x<sub>w</sub>","label_seite":"oben"},
     {"x":3.06,"y":0,"text":"Gewinnschwelle 3,06 ME","label":"x<sub>GS</sub>","label_seite":"links_unten"},
     {"x":11.63,"y":0,"text":"Gewinngrenze 11,63 ME","label":"x<sub>GG</sub>","label_seite":"links_unten"},
     {"x":8.16,"y":96.16,"text":"gewinnmaximale Menge 8,16 ME, maximaler Gewinn 96,16 GE","label":"Hochpunkt","label_seite":"unten"}
   ]'
   titel="Ökonomische Funktionen (Polypol)"
   xachse="Menge x in ME"
   yachse="Betrag y in GE bzw. GE/ME"
   xmin=0
   xmax=14
   ymin=-100
   ymax=450
   xdtick=1
   ydtick=50
%}

- **Marktpreis:** Der Graph von $p$ verläuft auf der konstanten Höhe von etwa $32$, also $p\approx 32$ GE/ME. Dasselbe ergibt die Steigung von $E$ mit dem Punkt $(10\mid 320)$: $\frac{320}{10}=32$.
- **Maximaler Erlös:** An der Kapazitätsgrenze $x=13$ liest man $E_{max}\approx 415$ GE ab.
- **Übergang vom degressiven zum progressiven Kostenwachstum:** Der Wendepunkt von $K$ liegt bei $x_w\approx 4$ ME.
- **Gewinnschwelle und Gewinngrenze:** Die positiven Nullstellen von $G$ sind $x_{GS}\approx 3{,}1$ ME und $x_{GG}\approx 11{,}6$ ME.
- **Gewinnmaximum:** Der Hochpunkt von $G$ liegt etwa bei $(8{,}2\mid 95)$, also $x_{Gmax}\approx 8{,}2$ ME und $G_{max}\approx 95$ GE.

**Angebotsmonopol:** Bestimme die Kennzahlen anhand des Diagramms.

{% include graph.html
   funktionen='[
    {"name":"E(x)", "term":"-8*x^2+108*x", "beschreibung":"Erlösfunktion", "color":"#2ca02c", "beschriftung_x":12, "beschriftung_seite":"rechts"},
    {"name":"K(x)", "term":"0.5*x^3-6*x^2+30*x+48", "beschreibung":"Kostenfunktion", "color":"#d62728"},
    {"name":"G(x)", "term":"-0.5*x^3-2*x^2+78*x-48", "beschreibung":"Gewinnfunktion", "color":"#1f77b4"},
    {"name":"p(x)", "term":"-8*x+108", "beschreibung":"Preis-Absatz-Funktion", "color":"#ff7f0e", "beschriftung_x":11.5, "beschriftung_seite":"oben"}
   ]'
   punkte='[
     {"x":0,"y":108,"text":"Höchstpreis 108 GE/ME","label":"p<sub>H</sub>","label_seite":"rechts"},
     {"x":13.5,"y":0,"text":"Sättigungsmenge 13,5 ME","label":"s<sub>m</sub>","label_seite":"oben"},
     {"x":6.75,"y":364.5,"text":"erlösmaximale Menge 6,75 ME, maximaler Erlös 364,5 GE","label":"Hochpunkt","label_seite":"oben"},
     {"x":4,"y":104,"text":"Übergang vom degressiven zum progressiven Kostenwachstum bei 4 ME","label":"x<sub>w</sub>","label_seite":"oben"},
     {"x":0.63,"y":0,"text":"Gewinnschwelle 0,63 ME","label":"x<sub>GS</sub>","label_seite":"rechts_unten"},
     {"x":10.27,"y":0,"text":"Gewinngrenze 10,27 ME","label":"x<sub>GG</sub>","label_seite":"links_unten"},
     {"x":6,"y":240,"text":"gewinnmaximale Menge 6 ME, maximaler Gewinn 240 GE","label":"Hochpunkt","label_seite":"oben"}
   ]'
   titel="Ökonomische Funktionen (Monopol)"
   xachse="Menge x in ME"
   yachse="Betrag y in GE bzw. GE/ME"
   xmin=0
   xmax=14
   ymin=-100
   ymax=400
   xdtick=1
   ydtick=50
%}

- **Höchstpreis und Sättigungsmenge:** Der Graph von $p$ schneidet die $y$-Achse bei $p_H\approx 110$ GE/ME und die $x$-Achse bei $s_m\approx 13{,}5$ ME.
- **Erlösmaximum:** Der Hochpunkt von $E$ liegt etwa bei $(6{,}8\mid 365)$, also $x_{Emax}\approx 6{,}8$ ME und $E_{max}\approx 365$ GE.
- **Wie im Polypol abzulesen:** $x_w\approx 4$ ME, $x_{GS}\approx 0{,}6$ ME, $x_{GG}\approx 10{,}3$ ME, $x_{Gmax}\approx 6$ ME und $G_{max}\approx 240$ GE.
