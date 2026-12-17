---
layout: null
permalink: /lernbereiche/finanzmathematik/zinseszinsrechnung/fehlerloesungen/03-zinssatzwechsel.html
fehlvorstellung: "Die zweite Zinsphase wird mit dem ursprünglichen Anfangskapital begonnen statt mit dem Zwischenwert am Ende der ersten Phase; das Wachstum der ersten Phase geht dabei verloren."
---
## Aufgabe

Herr Albers legt $10\,000$ € an. In den ersten 6 Jahren wird das Kapital mit $4\,\%$ verzinst, anschließend 4 Jahre lang mit einem anderen Zinssatz. Nach insgesamt 10 Jahren beträgt das Guthaben $13\,400$ €. Mit welchem Zinssatz wurde das Kapital in der zweiten Zinsphase verzinst?

## Fehlerhafte Lösung

Gesucht ist $p_2$. In der zweiten Phase ($n_2=4$) wächst das Kapital auf $13\,400$ €:

$$
\begin{aligned}
13\,400 &= 10\,000 \cdot q_2^4 \\
q_2^4 &= 1{,}34 \\
q_2 &= \sqrt[4]{1{,}34} \approx 1{,}0759
\end{aligned}
$$

In der zweiten Phase wurde das Kapital mit etwa $7{,}59\,\%$ verzinst.

## Auflösung

**Fehler:** Die zweite Phase beginnt nicht mit den $10\,000$ €, sondern mit dem Guthaben am Ende der ersten Phase. In den ersten 6 Jahren ist das Kapital mit $4\,\%$ schon gewachsen. Wer mit $K_0$ rechnet, schreibt der zweiten Phase das ganze Wachstum der zehn Jahre zu, deshalb ist $p_2$ viel zu groß.

**Richtig:** Phase 1 ist vollständig bekannt, also wird der Zwischenwert vorwärts berechnet:

$$
K_6 = 10\,000 \cdot 1{,}04^6 \approx 12\,653{,}19\,\text{€}
$$

In der zweiten Phase ist $K_6$ das Anfangskapital:

$$
\begin{aligned}
13\,400 &= 12\,653{,}19 \cdot q_2^4 \\
q_2^4 &= \frac{13\,400}{12\,653{,}19} \approx 1{,}059021 \\
q_2 &= \sqrt[4]{1{,}059021} \approx 1{,}0144
\end{aligned}
$$

In der zweiten Phase wurde das Kapital mit etwa $1{,}44\,\%$ verzinst.

**Plausibilität:** Schon in den ersten 6 Jahren wächst das Kapital mit $4\,\%$ um mehr als $6\cdot 4\,\%=24\,\%$, also auf über $12\,400$ €. Bis zu den $13\,400$ € fehlen dann in 4 Jahren weniger als $1\,000$ €, also weniger als $10\,\%$ Zuwachs. Der Zinssatz der zweiten Phase muss deshalb klein sein, deutlich unter $4\,\%$; $7{,}59\,\%$ kann nicht stimmen.
