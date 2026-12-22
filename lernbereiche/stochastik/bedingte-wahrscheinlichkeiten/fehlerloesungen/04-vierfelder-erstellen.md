---
layout: null
permalink: /lernbereiche/stochastik/bedingte-wahrscheinlichkeiten/fehlerloesungen/04-vierfelder-erstellen.html
fehlvorstellung: "Innere Felder werden als Produkt der Randwerte berechnet, obwohl die stochastische Unabhängigkeit nicht gegeben ist."
---
## Aufgabe

Ein Fitnessstudio wertet die Daten seiner Mitglieder aus. Wir betrachten die Ereignisse

- $A$: Ein Mitglied hat einen Jahresvertrag.
- $B$: Ein Mitglied besucht Kurse.

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | ① | ③ | $0{,}4$ |
| $\overline{B}$ | ② | $0{,}27$ | ⑧ |
| $\Sigma$ | $0{,}65$ | ⑥ | $1$ |
{: .vft-table}


Vervollständige die Vier-Felder-Tafel.

## Fehlerhafte Lösung

<div style="display:flex; align-items:center; gap:6mm" markdown="1">
<div style="flex:1 1 58%" markdown="1">

- $⑥=1-0{,}65=0{,}35$ und $⑧=1-0{,}4=0{,}6$
- $①=0{,}65\cdot 0{,}4=0{,}26$
- $②=0{,}65-0{,}26=0{,}39$
- $③=0{,}4-0{,}26=0{,}14$

</div>
<div style="flex:1 1 42%" markdown="1">

|                | $A$ | $\overline{A}$ | $\Sigma$ |
| --- | --- | --- | --- |
| $B$ | $0{,}26$ | $0{,}14$ | $0{,}4$ |
| $\overline{B}$ | $0{,}39$ | $0{,}27$ | $0{,}6$ |
| $\Sigma$ | $0{,}65$ | $0{,}35$ | $1$ |
{: .vft-table}


</div>
</div>

## Auflösung

**Fehler bei ①:** Das innere Feld wurde als Produkt der Randwerte berechnet. Das ist nur erlaubt, wenn $A$ und $B$ stochastisch unabhängig sind, und davon steht nichts in der Aufgabe. Dahinter steckt die Vorstellung, jede Vier-Felder-Tafel sei multiplikativ. ② und ③ sind Folgefehler, ⑥ und ⑧ sind richtig.

**Richtig:** Mit dem gegebenen Feld $④=0{,}27$ gelingt der Einstieg über Differenzen:

- $③=0{,}35-0{,}27=0{,}08$
- $②=0{,}6-0{,}27=0{,}33$
- $①=0{,}4-0{,}08=0{,}32$
- Kontrolle mit der $A$-Spalte: $0{,}32+0{,}33=0{,}65$

**An der Tafel erkennbar:** Die $\overline{A}$-Spalte geht nicht auf, denn $0{,}14+0{,}27=0{,}41\neq 0{,}35$. Auch die $\overline{B}$-Zeile passt nicht: $0{,}39+0{,}27=0{,}66\neq 0{,}6$.
