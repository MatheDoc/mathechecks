---
layout: null
permalink: /lernbereiche/analysis/ertragsgesetzliche-kostenfunktionen/fehlerloesungen/04-kennzahlen-rechnerisch-k3.html
fehlvorstellung: "Das Betriebsminimum gilt als günstigste Menge für beide Preisuntergrenzen, also $LPU=k(x_{BM})$ statt $LPU=k(x_{BO})$."
---
## Aufgabe

Eine Kaffeerösterei beschreibt ihre Gesamtkosten durch die ertragsgesetzliche Kostenfunktion $K(x)=0{,}25x^3-4x^2+30x+288$ ($x$ in ME, $K(x)$ in GE). Bestimme Betriebsminimum, Betriebsoptimum und beide Preisuntergrenzen.

## Fehlerhafte Lösung

- **Funktionen:** $k_v(x)=0{,}25x^2-4x+30$ und $k(x)=0{,}25x^2-4x+30+\frac{288}{x}$
- **Betriebsminimum:** $k_v'(x)=0{,}5x-4=0 \Rightarrow x=8$ und $k_v^{\prime\prime}(8)=0{,}5>0$. Das Betriebsminimum beträgt 8 ME.
- **Betriebsoptimum:** $k'(x)=0{,}5x-4-\frac{288}{x^2}=0 \Rightarrow x=12$ und $k^{\prime\prime}(12)\approx 0{,}83>0$. Das Betriebsoptimum beträgt 12 ME.
- **Preisuntergrenzen:** Im Betriebsminimum sind die Kosten pro ME am geringsten. Also wird $x=8$ eingesetzt. Kurzfristig zählen nur die variablen Stückkosten: $k_v(8)=14$. Langfristig zählen alle Stückkosten: $k(8)=50$. Die kurzfristige Preisuntergrenze beträgt 14 GE/ME, die langfristige 50 GE/ME.

## Auflösung

**Fehler:** Für die langfristige Preisuntergrenze wird das Betriebsminimum in $k$ eingesetzt. Bei 8 ME sind aber nur die variablen Stückkosten $k_v$ am geringsten. Die gesamten Stückkosten $k$ sind im Betriebsoptimum am geringsten. Es liegt bei einer größeren Menge, weil sich die Fixkosten dann auf mehr ME verteilen.

**Richtig:** $k(12)=36-48+30+24=42$. Die langfristige Preisuntergrenze beträgt 42 GE/ME. Betriebsminimum, kurzfristige Preisuntergrenze und Betriebsoptimum stimmen.

**Folge bei einem Marktpreis von 45 GE/ME:** Mit der falschen Preisuntergrenze von 50 GE/ME würde die Rösterei die Produktion auf Dauer aufgeben. Tatsächlich liegt der Preis über 42 GE/ME. Bei 12 ME sind alle Kosten gedeckt, und es bleibt ein Gewinn von $12\cdot(45-42)=36$ GE.
