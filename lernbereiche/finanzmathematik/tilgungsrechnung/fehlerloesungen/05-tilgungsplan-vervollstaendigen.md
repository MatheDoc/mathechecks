---
layout: null
permalink: /lernbereiche/finanzmathematik/tilgungsrechnung/fehlerloesungen/05-tilgungsplan-vervollstaendigen.html
fehlvorstellung: "Beim Rückwärtsrechnen wird die ganze Annuität zur Restschuld am Jahresende addiert, als bestünde sie nur aus Tilgung; dass die Restschuld im Jahr auch Zinsen getragen hat, wird übersehen."
---
## Aufgabe

Ein Fahrradladen zahlt ein Annuitätendarlehen zu $3{,}5\,\%$ mit einer Annuität von $6\,982{,}88$ € zurück. Am Ende des 3. Jahres beträgt die Restschuld $31\,528{,}06$ €. Vervollständige die Zeile des 3. Jahres im Tilgungsplan.

## Fehlerhafte Lösung

Die Restschuld zu Beginn des 3. Jahres ist die Restschuld am Ende plus die Annuität des Jahres:

$$\begin{aligned}
RK_2 &= 31\,528{,}06+6\,982{,}88=38\,510{,}94 \\
Z_3 &= 38\,510{,}94\cdot 0{,}035\approx 1\,347{,}88 \\
T_3 &= 6\,982{,}88-1\,347{,}88=5\,635{,}00
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 3 | 38 510,94 | 1 347,88 | 5 635,00 | 6 982,88 | 31 528,06 |

## Auflösung

**Fehler:** In der ersten Zeile wird die ganze Annuität addiert. Die Restschuld sinkt im Jahr aber nur um die Tilgung; der Rest der Annuität bezahlt die Zinsen, die auf die Restschuld zu Jahresbeginn anfallen. Fehlen Zinsen und Tilgung, gilt $RK_3=RK_2\cdot q-A$, rückwärts also $RK_2=\frac{RK_3+A}{q}$.

**Richtig:**

$$\begin{aligned}
RK_2 &= \frac{31\,528{,}06+6\,982{,}88}{1{,}035}=\frac{38\,510{,}94}{1{,}035}\approx 37\,208{,}64 \\
Z_3 &= 37\,208{,}64\cdot 0{,}035\approx 1\,302{,}30 \\
T_3 &= 6\,982{,}88-1\,302{,}30=5\,680{,}58
\end{aligned}$$

| Jahr | Restschuld (Jahresanfang) | Zinsen | Tilgung | Annuität | Restschuld (Jahresende) |
|---|---|---|---|---|---|
| 3 | 37 208,64 | 1 302,30 | 5 680,58 | 6 982,88 | 31 528,06 |

**Probe:** In jeder Zeile muss die Restschuld am Jahresanfang minus Tilgung die Restschuld am Jahresende ergeben. In der fehlerhaften Zeile ist $38\,510{,}94-5\,635{,}00=32\,875{,}94$, nicht $31\,528{,}06$: Die Zeile passt nicht zu sich selbst. Richtig ist $37\,208{,}64-5\,680{,}58=31\,528{,}06$.
