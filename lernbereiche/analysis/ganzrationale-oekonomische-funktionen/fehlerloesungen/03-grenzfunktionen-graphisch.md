---
layout: null
permalink: /lernbereiche/analysis/ganzrationale-oekonomische-funktionen/fehlerloesungen/03-grenzfunktionen-graphisch.html
fehlvorstellung: "Der Hochpunkt der Grenzgewinnfunktion wird als Hochpunkt der Gewinnfunktion gedeutet."
---
## Aufgabe

Eine Kerzenmanufaktur verkauft Stumpenkerzen zum Marktpreis. Das Diagramm zeigt den Graphen der Grenzgewinnfunktion $G'$ (in GE/ME) in Abhängigkeit von der Menge $x$ (in ME). Bestimme den maximalen Grenzgewinn, die gewinnmaximale Menge und den Grenzgewinn bei 6 ME.

{% include graph.html
   funktionen='[
    {"name":"G′(x)", "term":"-x^2+6*x+27", "beschreibung":"Grenzgewinnfunktion", "color":"#1f77b4", "beschriftung_x":7.5, "beschriftung_seite":"rechts"}
   ]'
   xachse="Menge x in ME"
   yachse="GE/ME"
   xmin=0
   xmax=12
   ymin=-40
   ymax=40
%}

## Fehlerhafte Lösung

- **Maximaler Grenzgewinn:** Der Graph von $G'$ hat den Hochpunkt $(3\mid 36)$. Der maximale Grenzgewinn beträgt 36 GE/ME.
- **Gewinnmaximale Menge:** Am Hochpunkt $(3\mid 36)$ ist der Gewinn am größten. Die gewinnmaximale Menge beträgt 3 ME.
- **Grenzgewinn bei 6 ME:** Am Graphen liest man $G'(6)=27$ ab. Der Grenzgewinn beträgt 27 GE/ME.

## Auflösung

**Fehler:** Der Hochpunkt von $G'$ ist nicht der Hochpunkt von $G$. Bei 3 ME ist nicht der Gewinn am größten, sondern sein Anstieg.

**Richtig:** Der Gewinn ist maximal, wo $G'$ eine Nullstelle mit Vorzeichenwechsel von $+$ nach $-$ hat. Die gewinnmaximale Menge beträgt 9 ME. Die anderen Angaben stimmen.

**Am Ergebnis erkennbar:** Der Grenzgewinn bei 6 ME ist positiv, der Gewinn steigt dort also noch. Er kann deshalb nicht schon bei 3 ME maximal gewesen sein.
