<script>
MathJax = { tex: { inlineMath: [['$', '$']], displayMath: [['$$', '$$']] } };
</script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"></script>

# Der k-Means-Algorithmus

## Idee

Der k-Means-Algorithmus gruppiert Datenpunkte zu Clustern. Im Wesentlichen ist das Vorgehen:

Zu Beginn: Startzentren wählen.

1. Zuordnen: Abstände zu den Clusterzentren berechnen und jeden Wert dem nächstgelegenen Zentrum zuordnen.
2. Aktualisieren: Neue Zentren als Mittelwerte der Cluster berechnen.

Wiederholen bis stationärer Zustand erreicht: Die Zuordnung ändert sich nicht mehr (und damit bleiben auch die Zentren gleich).

## Bildungsplan

> Sie nutzen das arithmetische Mittel zum Clustern von Daten mit einer Veränderlichen und verwenden dabei auch den k-Means Algorithmus (Z 5). Bei Daten mit zwei Veränderlichen visualisieren sie Cluster in Streudiagrammen (Z 6). Sie identifizieren die Bedeutung von Cluster-Algorithmen in privaten und beruflichen Kontexten (Z 7).

## Einordnung

Der k-Means-Algorithmus schließt sich in der 11. Jahrgangsstufe natürlich an die Idee des arithmetischen Mittels an. Möglich sind Bezüge zur Standardabweichung. Er bereitet methodisch auf iterative Optimierungsverfahren wie das Gradientenverfahren für neuronale Netze vor.

## Hinweise

- Diskussion der "Güte" (Standardabweichung) / Bezug zu Regression und neuronalen Netzen, bei k-Means: Summe der Abstandsquadrate aller Punkte zu ihren zugeordneten Clusterzentren.
- auch mittlere Abweichung betrachten?
- beachte Startzentren-Abhängigkeit: Gleiche Daten, zwei verschiedene Startzentren, zwei verschiedene Endergebnisse.
- Konvention bei gleichem Abstand: Der Wert wird dem Zentrum mit dem kleineren Index zugewiesen.
- Ellenbogen-Methode unpassend (reine Heuristik, theoretisch nicht fundiert).
- Beachte im graphischen Fall: evtl. keine Farbkopien, stattdessen evtl. Symbole: Kreis, Kreuz, Raute, Quadrat etc., Alternative: Clustergrenzen einzeichnen
- Zweidimensionaler Fall: keine unterschiedlichen Achsenskalierungen, nur gleichartige Größen (z. B. Längen).
- Zweidimensionaler Fall: nur graphisch, ansonsten zu klären: Abstandsdefinition nötig, Vektorbegriff einführen?, evtl. Ad-hoc-Definition $d(X;P)=\sqrt{(p_1-x_1)^2 + (p_2-x_2)^2}$, Mittelwerte komponentenweise berechnen
- Wording
    - Cluster: gruppierte Menge von Datenpunkten
    - (Cluster-)Zentrum: Mittelwerte der Punkte im Cluster (unsauber)
    - für den Endzustand: „stationärer Zustand“ (nicht „Konvergenz“)


## Rechnerische und graphische Durchführung

Jede Iteration besteht aus Zuordnen und Aktualisieren. Der Aktualisierungsschritt (neue Zentren als Mittelwerte) erfolgt immer rechnerisch. Die beiden Durchführungsarten unterscheiden sich nur im Zuordnungsschritt:

- **Rechnerische Durchführung:** Zuordnung über eine Tabelle mit den Abständen (eindimensional: $\mid x_i - z\mid$) bzw. Abstandsquadraten (zweidimensional: $d^2(P,z)$) zu allen Zentren.
- **Graphische Durchführung:** Zuordnung über eingezeichnete Clustergrenzen; anschließend neue Zentren **rechnerisch** bestimmen und für die nächste Iteration neu einzeichnen.
    - eindimensional: Mittelpunkte zwischen benachbarten Zentren auf dem Zahlenstrahl markieren, Werte nach Bereich zuordnen. Bei 3 Zentren zählen nur die Mittelpunkte zwischen benachbarten Zentren.
    - zweidimensional: Mittelsenkrechten zwischen den Zentren einzeichnen, Punkte nach Bereich zuordnen. Geht gut bei 2 Zentren, auch bei 3: Dann schneiden sich die drei Mittelsenkrechten in einem Punkt, Grenzen sind nur die Halbgeraden ab diesem Schnittpunkt.
    - Datenpunkte sollten nicht zu nah an den Grenzen liegen (Zeichenungenauigkeit).

## Aufgabentypen
- vollständige Durchführung bis zum stationären Zustand
- teilweise Durchführung, z. B. nur eine Iteration
- prüfen, ob stationärer Zustand erreicht
- Abhängigkeit von den Startzentren untersuchen
- Güte (Summe der Abstandsquadrate aller Punkte zu ihren zugeordneten Clusterzentren) berechnen
- Güte zweier stationärer Zustände vergleichen, Bezug zur Abhängigkeit von den Startzentren
- Interpretation gegebener k-Means-Bilder

## Muster für Anwendungsaufgaben

- a) ein Durchgang rechnerisch, b) ein Durchgang mit graphischer Zuordnung und anderen Startzentren: Beide führen zu verschiedenen stationären Zuständen.
- c) Güte beider stationärer Zustände vergleichen (Abhängigkeit von den Startzentren).
- d) Interpretation im Kontext, u. a. Clustergrenzen ablesen, neuen Wert zuordnen, schlechtere Einteilung im Kontext bewerten.
- Kürzungsoption (z. B. Klausur): in a) und b) jeweils nur eine Iteration.

<div style="page-break-after: always;"></div>

# Aufgaben

## Eindimensional, 10 Werte, 2 Zentren

### Aufgabe

Gegeben sind die Werte

2; 4; 5; 7; 8; 9; 11,5; 12; 13,5; 15

und die Startzentren $z_A = 4$ und $z_B = 10$.

Führe den k-Means-Algorithmus bis zum stationären Zustand durch.

Zusatz: Berechne die Güte des stationären Zustands (Summe der Abstandsquadrate aller Werte zu ihrem Clusterzentrum).


### Lösung

**1. Iteration**

Alte Zentren: $z_A = 4$ und $z_B = 10$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | Cluster |
|:---:|:---:|:---:|:---:|
| 2    | 2    | 8    | A |
| 4    | 0    | 6    | A |
| 5    | 1    | 5    | A |
| 7    | 3    | 3    | A (Gleichstand) |
| 8    | 4    | 2    | B |
| 9    | 5    | 1    | B |
| 11,5 | 7,5  | 1,5  | B |
| 12   | 8    | 2    | B |
| 13,5 | 9,5  | 3,5  | B |
| 15   | 11   | 5    | B |

Neue Zentren:

$z_A = \frac{2+4+5+7}{4} = \frac{18}{4} = 4{,}5$

$z_B = \frac{8+9+11{,}5+12+13{,}5+15}{6} = \frac{69}{6} = 11{,}5$

**2. Iteration**

Alte Zentren: $z_A = 4{,}5$ und $z_B = 11{,}5$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | Cluster |
|:---:|:---:|:---:|:---:|
| 2    | 2,5  | 9,5  | A |
| 4    | 0,5  | 7,5  | A |
| 5    | 0,5  | 6,5  | A |
| 7    | 2,5  | 4,5  | A |
| 8    | 3,5  | 3,5  | A (Gleichstand) |
| 9    | 4,5  | 2,5  | B |
| 11,5 | 7    | 0    | B |
| 12   | 7,5  | 0,5  | B |
| 13,5 | 9    | 2    | B |
| 15   | 10,5 | 3,5  | B |

Neue Zentren:

$z_A = \frac{2+4+5+7+8}{5} = \frac{26}{5} = 5{,}2$

$z_B = \frac{9+11{,}5+12+13{,}5+15}{5} = \frac{61}{5} = 12{,}2$

**3. Iteration**

Alte Zentren: $z_A = 5{,}2$ und $z_B = 12{,}2$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | Cluster |
|:---:|:---:|:---:|:---:|
| 2    | 3,2  | 10,2 | A |
| 4    | 1,2  | 8,2  | A |
| 5    | 0,2  | 7,2  | A |
| 7    | 1,8  | 5,2  | A |
| 8    | 2,8  | 4,2  | A |
| 9    | 3,8  | 3,2  | B |
| 11,5 | 6,3  | 0,7  | B |
| 12   | 6,8  | 0,2  | B |
| 13,5 | 8,3  | 1,3  | B |
| 15   | 9,8  | 2,8  | B |

Die Zuordnung der Werte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

Die endgültigen Clusterzentren sind:

$\boxed{z_A = 5{,}2 \qquad z_B = 12{,}2}$

**Zusatz: Güte**

Die Abstände zu den endgültigen Zentren stehen bereits in der Tabelle der 3. Iteration; sie müssen nur noch quadriert und addiert werden.

Cluster A: $3{,}2^2 + 1{,}2^2 + 0{,}2^2 + 1{,}8^2 + 2{,}8^2 = 10{,}24 + 1{,}44 + 0{,}04 + 3{,}24 + 7{,}84 = 22{,}8$

Cluster B: $3{,}2^2 + 0{,}7^2 + 0{,}2^2 + 1{,}3^2 + 2{,}8^2 = 10{,}24 + 0{,}49 + 0{,}04 + 1{,}69 + 7{,}84 = 20{,}3$

Güte: $22{,}8 + 20{,}3 = 43{,}1$

<div style="page-break-after: always;"></div>

## Eindimensional, 12 Werte, 3 Zentren

### Aufgabe

Gegeben sind die Werte

1; 2,5; 4; 6,5; 7; 7,5; 8; 11; 11,5; 14; 16,5; 17

und die Startzentren $z_A = 1$, $z_B = 4$ und $z_C = 7$.

Führe den k-Means-Algorithmus bis zum stationären Zustand durch.

Zusatz: Berechne die Güte des stationären Zustands.


### Musterlösung

**1. Iteration**

Alte Zentren: $z_A = 1$, $z_B = 4$ und $z_C = 7$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 1    | 0    | 3    | 6    | A |
| 2,5  | 1,5  | 1,5  | 4,5  | A (Gleichstand) |
| 4    | 3    | 0    | 3    | B |
| 6,5  | 5,5  | 2,5  | 0,5  | C |
| 7    | 6    | 3    | 0    | C |
| 7,5  | 6,5  | 3,5  | 0,5  | C |
| 8    | 7    | 4    | 1    | C |
| 11   | 10   | 7    | 4    | C |
| 11,5 | 10,5 | 7,5  | 4,5  | C |
| 14   | 13   | 10   | 7    | C |
| 16,5 | 15,5 | 12,5 | 9,5  | C |
| 17   | 16   | 13   | 10   | C |

Neue Zentren:

$z_A = \frac{1+2{,}5}{2} = \frac{3{,}5}{2} = 1{,}75$

$z_B = \frac{4}{1} = 4$

$z_C = \frac{6{,}5+7+7{,}5+8+11+11{,}5+14+16{,}5+17}{9} = \frac{99}{9} = 11$

**2. Iteration**

Alte Zentren: $z_A = 1{,}75$, $z_B = 4$ und $z_C = 11$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 1    | 0,75  | 3    | 10   | A |
| 2,5  | 0,75  | 1,5  | 8,5  | A |
| 4    | 2,25  | 0    | 7    | B |
| 6,5  | 4,75  | 2,5  | 4,5  | B |
| 7    | 5,25  | 3    | 4    | B |
| 7,5  | 5,75  | 3,5  | 3,5  | B (Gleichstand) |
| 8    | 6,25  | 4    | 3    | C |
| 11   | 9,25  | 7    | 0    | C |
| 11,5 | 9,75  | 7,5  | 0,5  | C |
| 14   | 12,25 | 10   | 3    | C |
| 16,5 | 14,75 | 12,5 | 5,5  | C |
| 17   | 15,25 | 13   | 6    | C |

Neue Zentren:

$z_A = \frac{1+2{,}5}{2} = 1{,}75$

$z_B = \frac{4+6{,}5+7+7{,}5}{4} = \frac{25}{4} = 6{,}25$

$z_C = \frac{8+11+11{,}5+14+16{,}5+17}{6} = \frac{78}{6} = 13$

**3. Iteration**

Alte Zentren: $z_A = 1{,}75$, $z_B = 6{,}25$ und $z_C = 13$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 1    | 0,75  | 5,25  | 12   | A |
| 2,5  | 0,75  | 3,75  | 10,5 | A |
| 4    | 2,25  | 2,25  | 9    | A (Gleichstand) |
| 6,5  | 4,75  | 0,25  | 6,5  | B |
| 7    | 5,25  | 0,75  | 6    | B |
| 7,5  | 5,75  | 1,25  | 5,5  | B |
| 8    | 6,25  | 1,75  | 5    | B |
| 11   | 9,25  | 4,75  | 2    | C |
| 11,5 | 9,75  | 5,25  | 1,5  | C |
| 14   | 12,25 | 7,75  | 1    | C |
| 16,5 | 14,75 | 10,25 | 3,5  | C |
| 17   | 15,25 | 10,75 | 4    | C |

Neue Zentren:

$z_A = \frac{1+2{,}5+4}{3} = \frac{7{,}5}{3} = 2{,}5$

$z_B = \frac{6{,}5+7+7{,}5+8}{4} = \frac{29}{4} = 7{,}25$

$z_C = \frac{11+11{,}5+14+16{,}5+17}{5} = \frac{70}{5} = 14$

**4. Iteration**

Alte Zentren: $z_A = 2{,}5$, $z_B = 7{,}25$ und $z_C = 14$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 1    | 1,5  | 6,25 | 13   | A |
| 2,5  | 0    | 4,75 | 11,5 | A |
| 4    | 1,5  | 3,25 | 10   | A |
| 6,5  | 4    | 0,75 | 7,5  | B |
| 7    | 4,5  | 0,25 | 7    | B |
| 7,5  | 5    | 0,25 | 6,5  | B |
| 8    | 5,5  | 0,75 | 6    | B |
| 11   | 8,5  | 3,75 | 3    | C |
| 11,5 | 9    | 4,25 | 2,5  | C |
| 14   | 11,5 | 6,75 | 0    | C |
| 16,5 | 14   | 9,25 | 2,5  | C |
| 17   | 14,5 | 9,75 | 3    | C |

Die Zuordnung der Werte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

Die endgültigen Clusterzentren sind:

$\boxed{z_A = 2{,}5 \qquad z_B = 7{,}25 \qquad z_C = 14}$

**Zusatz: Güte**

Abstände aus der Tabelle der 4. Iteration quadrieren und addieren:

Cluster A: $1{,}5^2 + 0^2 + 1{,}5^2 = 2{,}25 + 0 + 2{,}25 = 4{,}5$

Cluster B: $0{,}75^2 + 0{,}25^2 + 0{,}25^2 + 0{,}75^2 = 0{,}5625 + 0{,}0625 + 0{,}0625 + 0{,}5625 = 1{,}25$

Cluster C: $3^2 + 2{,}5^2 + 0^2 + 2{,}5^2 + 3^2 = 9 + 6{,}25 + 0 + 6{,}25 + 9 = 30{,}5$

Güte: $4{,}5 + 1{,}25 + 30{,}5 = 36{,}25$

<div style="page-break-after: always;"></div>

## Zweidimensional, 6 Werte, 2 Zentren

### Aufgabe

Gegeben sind die Punkte

$P_1(1\mid 0)$, $P_2(4\mid 0)$, $P_3(4\mid 5)$, $P_4(7\mid 3)$, $P_5(8\mid 5)$, $P_6(10\mid 7)$

und die Startzentren $z_A = (4\mid 3)$ und $z_B = (3\mid 6)$.

Führe den k-Means-Algorithmus bis zum stationären Zustand durch.

Es ist $d^2(P,z) = (x_P-x_z)^2 + (y_P-y_z)^2$.

Zusatz: Berechne die Güte des stationären Zustands.


### Musterlösung

**1. Iteration**

Alte Zentren: $z_A = (4\mid 3)$ und $z_B = (3\mid 6)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_1(1\mid 0)$  | 18 | 40 | A |
| $P_2(4\mid 0)$  | 9  | 37 | A |
| $P_3(4\mid 5)$  | 4  | 2  | B |
| $P_4(7\mid 3)$  | 9  | 25 | A |
| $P_5(8\mid 5)$  | 20 | 26 | A |
| $P_6(10\mid 7)$ | 52 | 50 | B |

Neue Zentren:

$z_A = \left(\frac{1+4+7+8}{4} \,\Big|\, \frac{0+0+3+5}{4}\right) = \left(\frac{20}{4} \,\Big|\, \frac{8}{4}\right) = (5\mid 2)$

$z_B = \left(\frac{4+10}{2} \,\Big|\, \frac{5+7}{2}\right) = \left(\frac{14}{2} \,\Big|\, \frac{12}{2}\right) = (7\mid 6)$

**2. Iteration**

Alte Zentren: $z_A = (5\mid 2)$ und $z_B = (7\mid 6)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_1(1\mid 0)$  | 20 | 72 | A |
| $P_2(4\mid 0)$  | 5  | 45 | A |
| $P_3(4\mid 5)$  | 10 | 10 | A (Gleichstand) |
| $P_4(7\mid 3)$  | 5  | 9  | A |
| $P_5(8\mid 5)$  | 18 | 2  | B |
| $P_6(10\mid 7)$ | 50 | 10 | B |

Neue Zentren:

$z_A = \left(\frac{1+4+4+7}{4} \,\Big|\, \frac{0+0+5+3}{4}\right) = \left(\frac{16}{4} \,\Big|\, \frac{8}{4}\right) = (4\mid 2)$

$z_B = \left(\frac{8+10}{2} \,\Big|\, \frac{5+7}{2}\right) = \left(\frac{18}{2} \,\Big|\, \frac{12}{2}\right) = (9\mid 6)$

**3. Iteration**

Alte Zentren: $z_A = (4\mid 2)$ und $z_B = (9\mid 6)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_1(1\mid 0)$  | 13 | 100 | A |
| $P_2(4\mid 0)$  | 4  | 61  | A |
| $P_3(4\mid 5)$  | 9  | 26  | A |
| $P_4(7\mid 3)$  | 10 | 13  | A |
| $P_5(8\mid 5)$  | 25 | 2   | B |
| $P_6(10\mid 7)$ | 61 | 2   | B |

Die Zuordnung der Punkte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

Die endgültigen Clusterzentren sind:

$\boxed{z_A = (4\mid 2) \qquad z_B = (9\mid 6)}$

**Zusatz: Güte**

Die Abstandsquadrate stehen bereits in der Tabelle der 3. Iteration und müssen nur addiert werden:

Cluster A: $13 + 4 + 9 + 10 = 36$

Cluster B: $2 + 2 = 4$

Güte: $36 + 4 = 40$

<div style="page-break-after: always;"></div>

## Anwendung (eindimensional, Wirtschaft): Mitglieder im Fitnessstudio

Vollbeispiel: rechnerische und graphische Durchführung, Güte, Abhängigkeit von den Startzentren, Interpretation.

### Aufgabe

Ein Fitnessstudio möchte seine Mitglieder gezielt ansprechen: Wer selten kommt, soll wieder zum Training motiviert werden, wer regelmäßig kommt, soll dabeibleiben. Dazu sollen die Mitglieder anhand der Anzahl ihrer Besuche im vergangenen Jahr in drei Gruppen eingeteilt werden. Für 12 Mitglieder liegen folgende Besuchszahlen vor:

16; 22; 31; 43; 54; 58; 69; 90; 96; 112; 119; 128

Runde berechnete Zentren auf zwei Nachkommastellen.

a) Führe den k-Means-Algorithmus mit den Startzentren $z_A = 30$, $z_B = 40$ und $z_C = 50$ rechnerisch bis zum stationären Zustand durch.

b) Eine Kollegin wählt die Startzentren $z_A = 20$, $z_B = 110$ und $z_C = 120$. Führe den k-Means-Algorithmus mit diesen Startzentren bis zum stationären Zustand durch. Ordne die Werte dabei graphisch zu: Zeichne in jeder Iteration die Zentren und die Clustergrenzen auf einem Zahlenstrahl ein.

![Besuchszahlen mit den Startzentren der Kollegin](k-means-bilder/fitness-start-s2.svg)

c) Berechne die Güte beider stationärer Zustände. Welche Einteilung ist besser?

d) Interpretiere die bessere Einteilung.

1. Beschreibe die drei Mitgliedergruppen.
2. Gib an, wie viele Besuche ein Mitglied haben muss, damit es der mittleren Gruppe zugeordnet wird.
3. Ein weiteres Mitglied kam im vergangenen Jahr 85-mal. Welcher Gruppe wird es zugeordnet?
4. Erkläre am Beispiel der Mitglieder mit 16 und 58 Besuchen, warum die Einteilung der Kollegin für die gezielte Ansprache weniger geeignet ist.

### Musterlösung

Legende zu den Abbildungen: Kreis = Cluster A, Kreuz = Cluster B, Quadrat = Cluster C, Dreieck = Clusterzentrum, gestrichelt = Clustergrenze.

#### a) Rechnerische Durchführung

**1. Iteration**

Alte Zentren: $z_A = 30$, $z_B = 40$ und $z_C = 50$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 16 | 14 | 24 | 34 | A |
| 22 | 8 | 18 | 28 | A |
| 31 | 1 | 9 | 19 | A |
| 43 | 13 | 3 | 7 | B |
| 54 | 24 | 14 | 4 | C |
| 58 | 28 | 18 | 8 | C |
| 69 | 39 | 29 | 19 | C |
| 90 | 60 | 50 | 40 | C |
| 96 | 66 | 56 | 46 | C |
| 112 | 82 | 72 | 62 | C |
| 119 | 89 | 79 | 69 | C |
| 128 | 98 | 88 | 78 | C |

Neue Zentren:

$z_A = \frac{16+22+31}{3} = \frac{69}{3} = 23$

$z_B = 43$

$z_C = \frac{54+58+69+90+96+112+119+128}{8} = \frac{726}{8} = 90{,}75$

**2. Iteration**

Alte Zentren: $z_A = 23$, $z_B = 43$ und $z_C = 90{,}75$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 16 | 7 | 27 | 74,75 | A |
| 22 | 1 | 21 | 68,75 | A |
| 31 | 8 | 12 | 59,75 | A |
| 43 | 20 | 0 | 47,75 | B |
| 54 | 31 | 11 | 36,75 | B |
| 58 | 35 | 15 | 32,75 | B |
| 69 | 46 | 26 | 21,75 | C |
| 90 | 67 | 47 | 0,75 | C |
| 96 | 73 | 53 | 5,25 | C |
| 112 | 89 | 69 | 21,25 | C |
| 119 | 96 | 76 | 28,25 | C |
| 128 | 105 | 85 | 37,25 | C |

Neue Zentren:

$z_A = \frac{16+22+31}{3} = \frac{69}{3} = 23$

$z_B = \frac{43+54+58}{3} = \frac{155}{3} \approx 51{,}67$

$z_C = \frac{69+90+96+112+119+128}{6} = \frac{614}{6} \approx 102{,}33$

**3. Iteration**

Alte Zentren: $z_A = 23$, $z_B = 51{,}67$ und $z_C = 102{,}33$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 16 | 7 | 35,67 | 86,33 | A |
| 22 | 1 | 29,67 | 80,33 | A |
| 31 | 8 | 20,67 | 71,33 | A |
| 43 | 20 | 8,67 | 59,33 | B |
| 54 | 31 | 2,33 | 48,33 | B |
| 58 | 35 | 6,33 | 44,33 | B |
| 69 | 46 | 17,33 | 33,33 | B |
| 90 | 67 | 38,33 | 12,33 | C |
| 96 | 73 | 44,33 | 6,33 | C |
| 112 | 89 | 60,33 | 9,67 | C |
| 119 | 96 | 67,33 | 16,67 | C |
| 128 | 105 | 76,33 | 25,67 | C |

Neue Zentren:

$z_A = \frac{16+22+31}{3} = \frac{69}{3} = 23$

$z_B = \frac{43+54+58+69}{4} = \frac{224}{4} = 56$

$z_C = \frac{90+96+112+119+128}{5} = \frac{545}{5} = 109$

**4. Iteration**

Alte Zentren: $z_A = 23$, $z_B = 56$ und $z_C = 109$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 16 | 7 | 40 | 93 | A |
| 22 | 1 | 34 | 87 | A |
| 31 | 8 | 25 | 78 | A |
| 43 | 20 | 13 | 66 | B |
| 54 | 31 | 2 | 55 | B |
| 58 | 35 | 2 | 51 | B |
| 69 | 46 | 13 | 40 | B |
| 90 | 67 | 34 | 19 | C |
| 96 | 73 | 40 | 13 | C |
| 112 | 89 | 56 | 3 | C |
| 119 | 96 | 63 | 10 | C |
| 128 | 105 | 72 | 19 | C |

Die Zuordnung der Werte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = 23 \qquad z_B = 56 \qquad z_C = 109}$

![Stationärer Zustand bei den Startzentren 30, 40, 50](k-means-bilder/fitness-s1-stationaer.svg)

#### b) Durchführung mit graphischer Zuordnung

Die Clustergrenzen liegen jeweils in der Mitte zwischen benachbarten Zentren.

**1. Iteration**

Alte Zentren: $z_A = 20$, $z_B = 110$ und $z_C = 120$; Clustergrenzen bei $65$ und $115$.

![1. Iteration](k-means-bilder/fitness-s2-iteration1.svg)

Zuordnung: A: 16, 22, 31, 43, 54, 58; B: 69, 90, 96, 112; C: 119, 128

Neue Zentren:

$z_A = \frac{16+22+31+43+54+58}{6} = \frac{224}{6} \approx 37{,}33$

$z_B = \frac{69+90+96+112}{4} = \frac{367}{4} = 91{,}75$

$z_C = \frac{119+128}{2} = \frac{247}{2} = 123{,}5$

**2. Iteration**

Alte Zentren: $z_A = 37{,}33$, $z_B = 91{,}75$ und $z_C = 123{,}5$; Clustergrenzen bei $\frac{37{,}33+91{,}75}{2} = 64{,}54$ und $\frac{91{,}75+123{,}5}{2} = 107{,}625$.

![2. Iteration](k-means-bilder/fitness-s2-iteration2.svg)

Zuordnung: A: 16, 22, 31, 43, 54, 58; B: 69, 90, 96; C: 112, 119, 128

Neue Zentren:

$z_A = \frac{16+22+31+43+54+58}{6} = \frac{224}{6} \approx 37{,}33$

$z_B = \frac{69+90+96}{3} = \frac{255}{3} = 85$

$z_C = \frac{112+119+128}{3} = \frac{359}{3} \approx 119{,}67$

**3. Iteration**

Alte Zentren: $z_A = 37{,}33$, $z_B = 85$ und $z_C = 119{,}67$; Clustergrenzen bei $\frac{37{,}33+85}{2} = 61{,}165$ und $\frac{85+119{,}67}{2} = 102{,}335$.

![3. Iteration](k-means-bilder/fitness-s2-iteration3.svg)

Zuordnung: A: 16, 22, 31, 43, 54, 58; B: 69, 90, 96; C: 112, 119, 128

Die Zuordnung hat sich gegenüber der vorherigen Iteration nicht verändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = 37{,}33 \qquad z_B = 85 \qquad z_C = 119{,}67}$

#### c) Güte

Startzentren 30, 40, 50 (Abstände aus der Tabelle der 4. Iteration):

Cluster A: $7^2 + 1^2 + 8^2 = 114$

Cluster B: $13^2 + 2^2 + 2^2 + 13^2 = 346$

Cluster C: $19^2 + 13^2 + 3^2 + 10^2 + 19^2 = 1000$

Güte: $114 + 346 + 1000 = 1460$

Startzentren der Kollegin (Abstände zu den Zentren $37{,}33$, $85$ und $119{,}67$):

Cluster A: $21{,}33^2 + 15{,}33^2 + 6{,}33^2 + 5{,}67^2 + 16{,}67^2 + 20{,}67^2 \approx 1467{,}33$

Cluster B: $16^2 + 5^2 + 11^2 = 402$

Cluster C: $7{,}67^2 + 0{,}67^2 + 8{,}33^2 \approx 128{,}67$

Güte: $1467{,}33 + 402 + 128{,}67 \approx 1998$

Die Einteilung aus a) hat die kleinere Güte ($1460 < 1998$) und ist damit besser. Beide Einteilungen sind stationäre Zustände: Welcher erreicht wird, hängt von den Startzentren ab. Deshalb lohnt es sich, den Algorithmus mit verschiedenen Startzentren durchzuführen und die Güte zu vergleichen.

#### d) Interpretation

1. Gruppe A (16 bis 31 Besuche, Zentrum 23): Mitglieder, die selten kommen, im Schnitt etwa alle zwei Wochen. Bei ihnen besteht die Gefahr, dass sie kündigen. Gruppe B (43 bis 69 Besuche, Zentrum 56): Mitglieder, die etwa einmal pro Woche trainieren. Gruppe C (90 bis 128 Besuche, Zentrum 109): Vielnutzer, die etwa zweimal pro Woche trainieren.
2. Die Clustergrenzen liegen bei $\frac{23+56}{2} = 39{,}5$ und $\frac{56+109}{2} = 82{,}5$. Ein Mitglied gehört zur mittleren Gruppe, wenn es zwischen 40- und 82-mal im Studio war.
3. $85 > 82{,}5$: Das Mitglied wird Gruppe C zugeordnet.
4. Bei der Kollegin liegen die Mitglieder mit 16 und 58 Besuchen in derselben Gruppe und würden gleich angesprochen, obwohl das eine kaum noch kommt und das andere jede Woche trainiert. Gleichzeitig sind die Vielnutzer auf zwei Gruppen verteilt (69 bis 96 und 112 bis 128 Besuche). Die Gruppen der Einteilung aus a) sind dagegen in sich ähnlicher, was sich in der kleineren Güte zeigt.

<div style="page-break-after: always;"></div>

## Anwendung (eindimensional, Technik): Lärmzonen in einer Werkhalle

Musteraufgabe: ein Durchgang rechnerisch, ein Durchgang mit graphischer Zuordnung und anderen Startzentren, Vergleich der Güte, Interpretation. Kürzungsoption (z. B. für eine Klausur): in a) und b) jeweils nur eine Iteration durchführen.

### Aufgabe

In einer Werkhalle wurde an 10 Arbeitsplätzen der mittlere Lärmpegel über eine Arbeitsschicht gemessen (in dB(A)):

58; 60; 66; 68; 73; 82; 85; 87; 92; 94

Die Fachkraft für Arbeitssicherheit möchte die Arbeitsplätze in drei Lärmzonen einteilen, um Schutzmaßnahmen zu planen.

Runde berechnete Zentren auf zwei Nachkommastellen.

a) Führe den k-Means-Algorithmus mit den Startzentren $z_A = 56$, $z_B = 78$ und $z_C = 94$ rechnerisch bis zum stationären Zustand durch.

b) Führe den k-Means-Algorithmus mit den Startzentren $z_A = 56$, $z_B = 68$ und $z_C = 72$ bis zum stationären Zustand durch. Ordne die Werte dabei graphisch zu: Zeichne in jeder Iteration die Zentren und die Clustergrenzen auf einem Zahlenstrahl ein.

![Lärmpegel mit den Startzentren aus b)](k-means-bilder/laerm-start-s2.svg)

c) Berechne die Güte beider stationärer Zustände. Welche Einteilung ist besser?

d) Interpretiere die bessere Einteilung.

1. Beschreibe die drei Lärmzonen.
2. Gib an, ab welchem Lärmpegel ein Arbeitsplatz der lautesten Zone zugeordnet wird.
3. Nach der Lärm- und Vibrations-Arbeitsschutzverordnung muss der Arbeitgeber ab 80 dB(A) Gehörschutz zur Verfügung stellen, ab 85 dB(A) müssen die Beschäftigten ihn tragen. Vergleiche diese Vorgaben mit der Einteilung in Lärmzonen.
4. Erkläre am Beispiel der Arbeitsplätze mit 73 dB(A) und 82 dB(A), warum die Einteilung aus a) für die Planung von Schutzmaßnahmen weniger geeignet ist.

### Musterlösung

Legende zu den Abbildungen: Kreis = Cluster A, Kreuz = Cluster B, Quadrat = Cluster C, Dreieck = Clusterzentrum, gestrichelt = Clustergrenze.

#### a) Rechnerische Durchführung

**1. Iteration**

Alte Zentren: $z_A = 56$, $z_B = 78$ und $z_C = 94$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 58 | 2 | 20 | 36 | A |
| 60 | 4 | 18 | 34 | A |
| 66 | 10 | 12 | 28 | A |
| 68 | 12 | 10 | 26 | B |
| 73 | 17 | 5 | 21 | B |
| 82 | 26 | 4 | 12 | B |
| 85 | 29 | 7 | 9 | B |
| 87 | 31 | 9 | 7 | C |
| 92 | 36 | 14 | 2 | C |
| 94 | 38 | 16 | 0 | C |

Neue Zentren:

$z_A = \frac{58+60+66}{3} = \frac{184}{3} \approx 61{,}33$

$z_B = \frac{68+73+82+85}{4} = \frac{308}{4} = 77$

$z_C = \frac{87+92+94}{3} = \frac{273}{3} = 91$

**2. Iteration**

Alte Zentren: $z_A = 61{,}33$, $z_B = 77$ und $z_C = 91$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 58 | 3,33 | 19 | 33 | A |
| 60 | 1,33 | 17 | 31 | A |
| 66 | 4,67 | 11 | 25 | A |
| 68 | 6,67 | 9 | 23 | A |
| 73 | 11,67 | 4 | 18 | B |
| 82 | 20,67 | 5 | 9 | B |
| 85 | 23,67 | 8 | 6 | C |
| 87 | 25,67 | 10 | 4 | C |
| 92 | 30,67 | 15 | 1 | C |
| 94 | 32,67 | 17 | 3 | C |

Neue Zentren:

$z_A = \frac{58+60+66+68}{4} = \frac{252}{4} = 63$

$z_B = \frac{73+82}{2} = \frac{155}{2} = 77{,}5$

$z_C = \frac{85+87+92+94}{4} = \frac{358}{4} = 89{,}5$

**3. Iteration**

Alte Zentren: $z_A = 63$, $z_B = 77{,}5$ und $z_C = 89{,}5$

| $x_i$ | $\mid x_i-z_A\mid$ | $\mid x_i-z_B\mid$ | $\mid x_i-z_C\mid$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| 58 | 5 | 19,5 | 31,5 | A |
| 60 | 3 | 17,5 | 29,5 | A |
| 66 | 3 | 11,5 | 23,5 | A |
| 68 | 5 | 9,5 | 21,5 | A |
| 73 | 10 | 4,5 | 16,5 | B |
| 82 | 19 | 4,5 | 7,5 | B |
| 85 | 22 | 7,5 | 4,5 | C |
| 87 | 24 | 9,5 | 2,5 | C |
| 92 | 29 | 14,5 | 2,5 | C |
| 94 | 31 | 16,5 | 4,5 | C |

Die Zuordnung der Werte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = 63 \qquad z_B = 77{,}5 \qquad z_C = 89{,}5}$

![Stationärer Zustand bei den Startzentren 56, 78, 94](k-means-bilder/laerm-s1-stationaer.svg)

#### b) Durchführung mit graphischer Zuordnung

Die Clustergrenzen liegen jeweils in der Mitte zwischen benachbarten Zentren.

**1. Iteration**

Alte Zentren: $z_A = 56$, $z_B = 68$ und $z_C = 72$; Clustergrenzen bei $62$ und $70$.

![1. Iteration](k-means-bilder/laerm-s2-iteration1.svg)

Zuordnung: A: 58, 60; B: 66, 68; C: 73, 82, 85, 87, 92, 94

Neue Zentren:

$z_A = \frac{58+60}{2} = \frac{118}{2} = 59$

$z_B = \frac{66+68}{2} = \frac{134}{2} = 67$

$z_C = \frac{73+82+85+87+92+94}{6} = \frac{513}{6} = 85{,}5$

**2. Iteration**

Alte Zentren: $z_A = 59$, $z_B = 67$ und $z_C = 85{,}5$; Clustergrenzen bei $\frac{59+67}{2} = 63$ und $\frac{67+85{,}5}{2} = 76{,}25$.

![2. Iteration](k-means-bilder/laerm-s2-iteration2.svg)

Zuordnung: A: 58, 60; B: 66, 68, 73; C: 82, 85, 87, 92, 94

Neue Zentren:

$z_A = \frac{58+60}{2} = \frac{118}{2} = 59$

$z_B = \frac{66+68+73}{3} = \frac{207}{3} = 69$

$z_C = \frac{82+85+87+92+94}{5} = \frac{440}{5} = 88$

**3. Iteration**

Alte Zentren: $z_A = 59$, $z_B = 69$ und $z_C = 88$; Clustergrenzen bei $\frac{59+69}{2} = 64$ und $\frac{69+88}{2} = 78{,}5$.

![3. Iteration](k-means-bilder/laerm-s2-iteration3.svg)

Zuordnung: A: 58, 60; B: 66, 68, 73; C: 82, 85, 87, 92, 94

Die Zuordnung hat sich gegenüber der vorherigen Iteration nicht verändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = 59 \qquad z_B = 69 \qquad z_C = 88}$

#### c) Güte

Startzentren aus a) (Abstände aus der Tabelle der 3. Iteration):

Cluster A: $5^2 + 3^2 + 3^2 + 5^2 = 68$

Cluster B: $4{,}5^2 + 4{,}5^2 = 40{,}5$

Cluster C: $4{,}5^2 + 2{,}5^2 + 2{,}5^2 + 4{,}5^2 = 53$

Güte: $68 + 40{,}5 + 53 = 161{,}5$

Startzentren aus b) (Abstände zu den Zentren $59$, $69$ und $88$):

Cluster A: $1^2 + 1^2 = 2$

Cluster B: $3^2 + 1^2 + 4^2 = 26$

Cluster C: $6^2 + 3^2 + 1^2 + 4^2 + 6^2 = 98$

Güte: $2 + 26 + 98 = 126$

Die Einteilung aus b) hat die kleinere Güte ($126 < 161{,}5$) und ist damit besser. Beide Einteilungen sind stationäre Zustände: Welcher erreicht wird, hängt von den Startzentren ab.

#### d) Interpretation

1. Zone A (58 dB(A) und 60 dB(A), Zentrum 59 dB(A)): ruhige Arbeitsplätze. Zone B (66 dB(A) bis 73 dB(A), Zentrum 69 dB(A)): mittlere Lärmbelastung. Zone C (82 dB(A) bis 94 dB(A), Zentrum 88 dB(A)): laute Arbeitsplätze.
2. Die Grenze zwischen Zone B und Zone C liegt bei $\frac{69+88}{2} = 78{,}5$. Ab einem Lärmpegel von 78,5 dB(A) wird ein Arbeitsplatz der lautesten Zone zugeordnet.
3. Alle Arbeitsplätze der Zone C liegen über 80 dB(A): Für die ganze Zone muss Gehörschutz bereitgestellt werden. Tragepflicht besteht aber nur an den Arbeitsplätzen mit 85, 87, 92 und 94 dB(A), nicht an dem mit 82 dB(A). Die Clustergrenze (78,5 dB(A)) ergibt sich aus den Daten, nicht aus den Vorschriften. Für die Pflichten nach der Verordnung muss man deshalb die Grenzwerte direkt anwenden; die Lärmzonen helfen bei der Planung, z. B. von Schallschutzmaßnahmen.
4. In der Einteilung aus a) bilden die Arbeitsplätze mit 73 dB(A) und 82 dB(A) eine eigene Zone. Für den einen ist kein Gehörschutz vorgeschrieben, für den anderen muss er bereitgestellt werden: Die Zone ist für einheitliche Schutzmaßnahmen ungeeignet. Außerdem fasst die Zone A ruhige (58 dB(A), 60 dB(A)) und deutlich lautere Arbeitsplätze (66 dB(A), 68 dB(A)) zusammen.

<div style="page-break-after: always;"></div>

## Anwendung (zweidimensional, Wirtschaft): Standorte für Auslieferungslager

Musteraufgabe: ein Durchgang rechnerisch, ein Durchgang mit graphischer Zuordnung und anderen Startzentren, Vergleich der Güte, Interpretation. Kürzungsoption (z. B. für eine Klausur): in a) und b) jeweils nur eine Iteration durchführen.

### Aufgabe

Ein Getränkegroßhändler beliefert neun Kunden in einem Landkreis. Er möchte zwei Auslieferungslager errichten und jeden Kunden vom nächstgelegenen Lager aus beliefern. Die Lage der Kunden ist in einem Koordinatensystem angegeben (Angaben in km):

$P_1(0\mid 10)$, $P_2(1\mid 7)$, $P_3(4\mid 9)$, $P_4(5\mid 8)$, $P_5(7\mid 2)$, $P_6(8\mid 1)$, $P_7(9\mid 3)$, $P_8(9\mid 8)$, $P_9(12\mid 2)$

Als Lagerstandorte werden die Clusterzentren eines k-Means-Algorithmus mit zwei Clustern gewählt. Es ist $d^2(P,z) = (x_P-x_z)^2 + (y_P-y_z)^2$.

Runde berechnete Zentren auf zwei Nachkommastellen.

a) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (10\mid 4)$ und $z_B = (11\mid 2)$ rechnerisch bis zum stationären Zustand durch.

b) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (6\mid 1)$ und $z_B = (11\mid 3)$ bis zum stationären Zustand durch. Ordne die Punkte dabei graphisch zu: Zeichne in jeder Iteration die Zentren und die Mittelsenkrechte ihrer Verbindungsstrecke ein.

![Kundenorte mit den Startzentren aus b)](k-means-bilder/lager-start.svg)

c) Berechne die Güte beider stationärer Zustände. Welche Einteilung ist besser?

d) Interpretiere die bessere Einteilung.

1. Gib die Lagerstandorte an und beschreibe, welche Kunden von welchem Lager beliefert werden.
2. Ein neuer Kunde in $N(6\mid 5)$ kommt hinzu. Von welchem Lager wird er beliefert?
3. Erkläre am Beispiel des Kunden $P_8$, wie sich die beiden Einteilungen unterscheiden.
4. Der k-Means-Algorithmus berücksichtigt nur die quadrierten Luftlinienentfernungen. Nenne zwei Gründe, warum die berechneten Zentren in der Praxis nur ein erster Anhaltspunkt für die Lagerstandorte sind.

### Musterlösung

Legende zu den Abbildungen: Kreis = Cluster A, Kreuz = Cluster B, Dreieck = Clusterzentrum, gestrichelt = Clustergrenze (Mittelsenkrechte), gepunktet = Verbindungsstrecke der Zentren.

#### a) Rechnerische Durchführung

**1. Iteration**

Alte Zentren: $z_A = (10\mid 4)$ und $z_B = (11\mid 2)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_{1}(0\mid 10)$ | 136 | 185 | A |
| $P_{2}(1\mid 7)$ | 90 | 125 | A |
| $P_{3}(4\mid 9)$ | 61 | 98 | A |
| $P_{4}(5\mid 8)$ | 41 | 72 | A |
| $P_{5}(7\mid 2)$ | 13 | 16 | A |
| $P_{6}(8\mid 1)$ | 13 | 10 | B |
| $P_{7}(9\mid 3)$ | 2 | 5 | A |
| $P_{8}(9\mid 8)$ | 17 | 40 | A |
| $P_{9}(12\mid 2)$ | 8 | 1 | B |

Neue Zentren:

$z_A = \left(\frac{0+1+4+5+7+9+9}{7} \,\Big|\, \frac{10+7+9+8+2+3+8}{7}\right) = \left(\frac{35}{7} \,\Big|\, \frac{47}{7}\right) \approx (5\mid 6{,}71)$

$z_B = \left(\frac{8+12}{2} \,\Big|\, \frac{1+2}{2}\right) = \left(\frac{20}{2} \,\Big|\, \frac{3}{2}\right) = (10\mid 1{,}5)$

**2. Iteration**

Alte Zentren: $z_A = (5\mid 6{,}71)$ und $z_B = (10\mid 1{,}5)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_{1}(0\mid 10)$ | 35,82 | 172,25 | A |
| $P_{2}(1\mid 7)$ | 16,08 | 111,25 | A |
| $P_{3}(4\mid 9)$ | 6,24 | 92,25 | A |
| $P_{4}(5\mid 8)$ | 1,66 | 67,25 | A |
| $P_{5}(7\mid 2)$ | 26,18 | 9,25 | B |
| $P_{6}(8\mid 1)$ | 41,6 | 4,25 | B |
| $P_{7}(9\mid 3)$ | 29,76 | 3,25 | B |
| $P_{8}(9\mid 8)$ | 17,66 | 43,25 | A |
| $P_{9}(12\mid 2)$ | 71,18 | 4,25 | B |

Neue Zentren:

$z_A = \left(\frac{0+1+4+5+9}{5} \,\Big|\, \frac{10+7+9+8+8}{5}\right) = \left(\frac{19}{5} \,\Big|\, \frac{42}{5}\right) = (3{,}8\mid 8{,}4)$

$z_B = \left(\frac{7+8+9+12}{4} \,\Big|\, \frac{2+1+3+2}{4}\right) = \left(\frac{36}{4} \,\Big|\, \frac{8}{4}\right) = (9\mid 2)$

**3. Iteration**

Alte Zentren: $z_A = (3{,}8\mid 8{,}4)$ und $z_B = (9\mid 2)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | Cluster |
|:---:|:---:|:---:|:---:|
| $P_{1}(0\mid 10)$ | 17 | 145 | A |
| $P_{2}(1\mid 7)$ | 9,8 | 89 | A |
| $P_{3}(4\mid 9)$ | 0,4 | 74 | A |
| $P_{4}(5\mid 8)$ | 1,6 | 52 | A |
| $P_{5}(7\mid 2)$ | 51,2 | 4 | B |
| $P_{6}(8\mid 1)$ | 72,4 | 2 | B |
| $P_{7}(9\mid 3)$ | 56,2 | 1 | B |
| $P_{8}(9\mid 8)$ | 27,2 | 36 | A |
| $P_{9}(12\mid 2)$ | 108,2 | 9 | B |

Die Zuordnung der Punkte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (3{,}8\mid 8{,}4) \qquad z_B = (9\mid 2)}$

![Stationärer Zustand bei den Startzentren aus a)](k-means-bilder/lager-s1-stationaer.svg)

#### b) Durchführung mit graphischer Zuordnung

Die Clustergrenze ist die Mittelsenkrechte der Verbindungsstrecke der beiden Zentren. Punkte auf der Seite von $z_A$ gehören zu Cluster A, die übrigen zu Cluster B.

**1. Iteration**

Alte Zentren: $z_A = (6\mid 1)$ und $z_B = (11\mid 3)$

![1. Iteration](k-means-bilder/lager-s2-iteration1.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$, $P_4$, $P_5$, $P_6$; B: $P_7$, $P_8$, $P_9$

Neue Zentren:

$z_A = \left(\frac{0+1+4+5+7+8}{6} \,\Big|\, \frac{10+7+9+8+2+1}{6}\right) = \left(\frac{25}{6} \,\Big|\, \frac{37}{6}\right) \approx (4{,}17\mid 6{,}17)$

$z_B = \left(\frac{9+9+12}{3} \,\Big|\, \frac{3+8+2}{3}\right) = \left(\frac{30}{3} \,\Big|\, \frac{13}{3}\right) \approx (10\mid 4{,}33)$

**2. Iteration**

Alte Zentren: $z_A = (4{,}17\mid 6{,}17)$ und $z_B = (10\mid 4{,}33)$

![2. Iteration](k-means-bilder/lager-s2-iteration2.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$, $P_4$; B: $P_5$, $P_6$, $P_7$, $P_8$, $P_9$

Neue Zentren:

$z_A = \left(\frac{0+1+4+5}{4} \,\Big|\, \frac{10+7+9+8}{4}\right) = \left(\frac{10}{4} \,\Big|\, \frac{34}{4}\right) = (2{,}5\mid 8{,}5)$

$z_B = \left(\frac{7+8+9+9+12}{5} \,\Big|\, \frac{2+1+3+8+2}{5}\right) = \left(\frac{45}{5} \,\Big|\, \frac{16}{5}\right) = (9\mid 3{,}2)$

**3. Iteration**

Alte Zentren: $z_A = (2{,}5\mid 8{,}5)$ und $z_B = (9\mid 3{,}2)$

![3. Iteration](k-means-bilder/lager-s2-iteration3.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$, $P_4$; B: $P_5$, $P_6$, $P_7$, $P_8$, $P_9$

Die Zuordnung hat sich gegenüber der vorherigen Iteration nicht verändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (2{,}5\mid 8{,}5) \qquad z_B = (9\mid 3{,}2)}$

#### c) Güte

Startzentren aus a) (Abstandsquadrate aus der Tabelle der 3. Iteration):

Cluster A: $17 + 9{,}8 + 0{,}4 + 1{,}6 + 27{,}2 = 56$

Cluster B: $4 + 2 + 1 + 9 = 16$

Güte: $56 + 16 = 72$

Startzentren aus b) (Abstandsquadrate zu den Zentren $(2{,}5\mid 8{,}5)$ und $(9\mid 3{,}2)$):

Cluster A: $8{,}5 + 4{,}5 + 2{,}5 + 6{,}5 = 22$

Cluster B: $5{,}44 + 5{,}84 + 0{,}04 + 23{,}04 + 10{,}44 = 44{,}8$

Güte: $22 + 44{,}8 = 66{,}8$

Die Einteilung aus b) hat die kleinere Güte ($66{,}8 < 72$) und ist damit besser. Beide Einteilungen sind stationäre Zustände: Welcher erreicht wird, hängt von den Startzentren ab.

#### d) Interpretation

1. Lager A in $(2{,}5\mid 8{,}5)$ beliefert die vier Kunden im Nordwesten ($P_1$ bis $P_4$), Lager B in $(9\mid 3{,}2)$ die fünf Kunden im Südosten und Osten ($P_5$ bis $P_9$).
2. $N(6\mid 5)$ liegt in der Abbildung der 3. Iteration auf der Seite von $z_B$. Rechnerisch: $d^2(N,z_A) = 3{,}5^2 + 3{,}5^2 = 24{,}5$ und $d^2(N,z_B) = 3^2 + 1{,}8^2 = 12{,}24$. Der Kunde wird von Lager B beliefert.
3. In der Einteilung aus a) gehört $P_8$ zu Lager A. Dadurch rückt Lager A nach $(3{,}8\mid 8{,}4)$, weg von $P_1$ und $P_2$, und Lager B beliefert nur die vier Kunden im Südosten. In der Einteilung aus b) gehört $P_8$ zu Lager B; Lager A liegt mitten zwischen seinen vier Kunden. Für die Randkunden $P_1$ und $P_2$ sinken die Abstandsquadrate in b) deutlich (8,5 statt 17 bzw. 4,5 statt 9,8), für einige andere Kunden steigen sie etwas; insgesamt ist die Summe der Abstandsquadrate in b) kleiner (66,8 statt 72).
4. Mögliche Gründe: Lieferwege folgen dem Straßennetz, nicht der Luftlinie. Kunden werden unterschiedlich oft und mit unterschiedlichen Mengen beliefert. Am berechneten Standort muss ein geeignetes und bezahlbares Grundstück verfügbar sein.

<div style="page-break-after: always;"></div>

## Anwendung (zweidimensional, Technik): Restholzplatten sortieren

Musteraufgabe: ein Durchgang rechnerisch, ein Durchgang mit graphischer Zuordnung und anderen Startzentren, Vergleich der Güte, Interpretation. Drei Zentren: In der graphischen Zuordnung schneiden sich drei Mittelsenkrechten. Kürzungsoption (z. B. für eine Klausur): in a) und b) jeweils nur eine Iteration durchführen.

### Aufgabe

In einer Schreinerei fallen beim Zuschnitt rechteckige Restholzplatten an. Eine Kamera an der Zuschnittanlage misst Länge und Breite jeder Platte; als Länge wird jeweils die längere Seite gemessen. Die Platten sollen auf drei Lagerfächer verteilt werden, sodass in jedem Fach möglichst ähnlich große Platten liegen. Neun Platten wurden bisher gemessen (Länge $\mid$ Breite, in dm):

$P_1(3\mid 1)$, $P_2(4\mid 3)$, $P_3(6\mid 4)$, $P_4(8\mid 2)$, $P_5(9\mid 1)$, $P_6(10\mid 6)$, $P_7(11\mid 5)$, $P_8(12\mid 2)$, $P_9(12\mid 6)$

Die Einteilung erfolgt mit dem k-Means-Algorithmus mit drei Clustern. Es ist $d^2(P,z) = (x_P-x_z)^2 + (y_P-y_z)^2$.

Runde berechnete Zentren und Abstandsquadrate auf zwei Nachkommastellen.

a) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (8\mid 4)$, $z_B = (9\mid 2)$ und $z_C = (12\mid 3)$ rechnerisch bis zum stationären Zustand durch.

b) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (2\mid 5)$, $z_B = (13\mid 4)$ und $z_C = (11\mid 6)$ bis zum stationären Zustand durch. Ordne die Punkte dabei graphisch zu: Zeichne in jeder Iteration die Zentren und die Clustergrenzen ein.

![Restholzplatten mit den Startzentren aus b)](k-means-bilder/holz-start.svg)

c) Berechne die Güte beider stationärer Zustände. Welche Einteilung ist besser?

d) Interpretiere die bessere Einteilung.

1. Beschreibe, welche Art von Platten in den drei Fächern liegt.
2. Eine neue Platte ist 8 dm lang und 4 dm breit. In welches Fach kommt sie? Beurteile die Zuordnung.
3. Erkläre am Beispiel der Platte $P_8$, wie sich die beiden Einteilungen unterscheiden.
4. Die Schreinerei möchte die Fächer passend zu den Clusterzentren bauen, z. B. Fach C mit $11\,\text{dm} \times 5{,}67\,\text{dm}$. Beurteile diesen Vorschlag.
5. Begründe, warum festgelegt werden muss, welche Seite einer Platte als Länge gilt.

### Musterlösung

Legende zu den Abbildungen: Kreis = Cluster A, Kreuz = Cluster B, Quadrat = Cluster C, Dreieck = Clusterzentrum, gestrichelt = Clustergrenze.

#### a) Rechnerische Durchführung

**1. Iteration**

Alte Zentren: $z_A = (8\mid 4)$, $z_B = (9\mid 2)$ und $z_C = (12\mid 3)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(3\mid 1)$ | 34 | 37 | 85 | A |
| $P_{2}(4\mid 3)$ | 17 | 26 | 64 | A |
| $P_{3}(6\mid 4)$ | 4 | 13 | 37 | A |
| $P_{4}(8\mid 2)$ | 4 | 1 | 17 | B |
| $P_{5}(9\mid 1)$ | 10 | 1 | 13 | B |
| $P_{6}(10\mid 6)$ | 8 | 17 | 13 | A |
| $P_{7}(11\mid 5)$ | 10 | 13 | 5 | C |
| $P_{8}(12\mid 2)$ | 20 | 9 | 1 | C |
| $P_{9}(12\mid 6)$ | 20 | 25 | 9 | C |

Neue Zentren:

$z_A = \left(\frac{3+4+6+10}{4} \,\Big|\, \frac{1+3+4+6}{4}\right) = \left(\frac{23}{4} \,\Big|\, \frac{14}{4}\right) = (5{,}75\mid 3{,}5)$

$z_B = \left(\frac{8+9}{2} \,\Big|\, \frac{2+1}{2}\right) = \left(\frac{17}{2} \,\Big|\, \frac{3}{2}\right) = (8{,}5\mid 1{,}5)$

$z_C = \left(\frac{11+12+12}{3} \,\Big|\, \frac{5+2+6}{3}\right) = \left(\frac{35}{3} \,\Big|\, \frac{13}{3}\right) \approx (11{,}67\mid 4{,}33)$

**2. Iteration**

Alte Zentren: $z_A = (5{,}75\mid 3{,}5)$, $z_B = (8{,}5\mid 1{,}5)$ und $z_C = (11{,}67\mid 4{,}33)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(3\mid 1)$ | 13,81 | 30,5 | 86,26 | A |
| $P_{2}(4\mid 3)$ | 3,31 | 22,5 | 60,6 | A |
| $P_{3}(6\mid 4)$ | 0,31 | 12,5 | 32,26 | A |
| $P_{4}(8\mid 2)$ | 7,31 | 0,5 | 18,9 | B |
| $P_{5}(9\mid 1)$ | 16,81 | 0,5 | 18,22 | B |
| $P_{6}(10\mid 6)$ | 24,31 | 22,5 | 5,58 | C |
| $P_{7}(11\mid 5)$ | 29,81 | 18,5 | 0,9 | C |
| $P_{8}(12\mid 2)$ | 41,31 | 12,5 | 5,54 | C |
| $P_{9}(12\mid 6)$ | 45,31 | 32,5 | 2,9 | C |

Neue Zentren:

$z_A = \left(\frac{3+4+6}{3} \,\Big|\, \frac{1+3+4}{3}\right) = \left(\frac{13}{3} \,\Big|\, \frac{8}{3}\right) \approx (4{,}33\mid 2{,}67)$

$z_B = \left(\frac{8+9}{2} \,\Big|\, \frac{2+1}{2}\right) = \left(\frac{17}{2} \,\Big|\, \frac{3}{2}\right) = (8{,}5\mid 1{,}5)$

$z_C = \left(\frac{10+11+12+12}{4} \,\Big|\, \frac{6+5+2+6}{4}\right) = \left(\frac{45}{4} \,\Big|\, \frac{19}{4}\right) = (11{,}25\mid 4{,}75)$

**3. Iteration**

Alte Zentren: $z_A = (4{,}33\mid 2{,}67)$, $z_B = (8{,}5\mid 1{,}5)$ und $z_C = (11{,}25\mid 4{,}75)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(3\mid 1)$ | 4,56 | 30,5 | 82,13 | A |
| $P_{2}(4\mid 3)$ | 0,22 | 22,5 | 55,63 | A |
| $P_{3}(6\mid 4)$ | 4,56 | 12,5 | 28,13 | A |
| $P_{4}(8\mid 2)$ | 13,92 | 0,5 | 18,13 | B |
| $P_{5}(9\mid 1)$ | 24,6 | 0,5 | 19,13 | B |
| $P_{6}(10\mid 6)$ | 43,24 | 22,5 | 3,13 | C |
| $P_{7}(11\mid 5)$ | 49,92 | 18,5 | 0,13 | C |
| $P_{8}(12\mid 2)$ | 59,28 | 12,5 | 8,13 | C |
| $P_{9}(12\mid 6)$ | 69,92 | 32,5 | 2,13 | C |

Die Zuordnung der Punkte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (4{,}33\mid 2{,}67) \qquad z_B = (8{,}5\mid 1{,}5) \qquad z_C = (11{,}25\mid 4{,}75)}$

![Stationärer Zustand bei den Startzentren aus a)](k-means-bilder/holz-s1-stationaer.svg)

#### b) Durchführung mit graphischer Zuordnung

Bei drei Zentren: Mittelsenkrechten der drei Verbindungsstrecken einzeichnen. Sie schneiden sich in einem Punkt; Clustergrenzen sind nur die Halbgeraden ab diesem Schnittpunkt. Jeder Punkt gehört zu dem Zentrum, in dessen Bereich er liegt.

**1. Iteration**

Alte Zentren: $z_A = (2\mid 5)$, $z_B = (13\mid 4)$ und $z_C = (11\mid 6)$; die Mittelsenkrechten schneiden sich in $(7{,}1\mid 0{,}1)$.

![1. Iteration](k-means-bilder/holz-s2-iteration1.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$; B: $P_5$, $P_8$; C: $P_4$, $P_6$, $P_7$, $P_9$

Neue Zentren:

$z_A = \left(\frac{3+4+6}{3} \,\Big|\, \frac{1+3+4}{3}\right) = \left(\frac{13}{3} \,\Big|\, \frac{8}{3}\right) \approx (4{,}33\mid 2{,}67)$

$z_B = \left(\frac{9+12}{2} \,\Big|\, \frac{1+2}{2}\right) = \left(\frac{21}{2} \,\Big|\, \frac{3}{2}\right) = (10{,}5\mid 1{,}5)$

$z_C = \left(\frac{8+10+11+12}{4} \,\Big|\, \frac{2+6+5+6}{4}\right) = \left(\frac{41}{4} \,\Big|\, \frac{19}{4}\right) = (10{,}25\mid 4{,}75)$

**2. Iteration**

Alte Zentren: $z_A = (4{,}33\mid 2{,}67)$, $z_B = (10{,}5\mid 1{,}5)$ und $z_C = (10{,}25\mid 4{,}75)$

![2. Iteration](k-means-bilder/holz-s2-iteration2.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$; B: $P_4$, $P_5$, $P_8$; C: $P_6$, $P_7$, $P_9$

Neue Zentren:

$z_A = \left(\frac{3+4+6}{3} \,\Big|\, \frac{1+3+4}{3}\right) = \left(\frac{13}{3} \,\Big|\, \frac{8}{3}\right) \approx (4{,}33\mid 2{,}67)$

$z_B = \left(\frac{8+9+12}{3} \,\Big|\, \frac{2+1+2}{3}\right) = \left(\frac{29}{3} \,\Big|\, \frac{5}{3}\right) \approx (9{,}67\mid 1{,}67)$

$z_C = \left(\frac{10+11+12}{3} \,\Big|\, \frac{6+5+6}{3}\right) = \left(\frac{33}{3} \,\Big|\, \frac{17}{3}\right) \approx (11\mid 5{,}67)$

**3. Iteration**

Alte Zentren: $z_A = (4{,}33\mid 2{,}67)$, $z_B = (9{,}67\mid 1{,}67)$ und $z_C = (11\mid 5{,}67)$

![3. Iteration](k-means-bilder/holz-s2-iteration3.svg)

Zuordnung: A: $P_1$, $P_2$, $P_3$; B: $P_4$, $P_5$, $P_8$; C: $P_6$, $P_7$, $P_9$

Die Zuordnung hat sich gegenüber der vorherigen Iteration nicht verändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (4{,}33\mid 2{,}67) \qquad z_B = (9{,}67\mid 1{,}67) \qquad z_C = (11\mid 5{,}67)}$

#### c) Güte

Startzentren aus a) (Abstandsquadrate aus der Tabelle der 3. Iteration):

Cluster A: $4{,}56 + 0{,}22 + 4{,}56 = 9{,}34$

Cluster B: $0{,}5 + 0{,}5 = 1$

Cluster C: $3{,}13 + 0{,}13 + 8{,}13 + 2{,}13 = 13{,}52$

Güte: $9{,}34 + 1 + 13{,}52 = 23{,}86$

Startzentren aus b) (Abstandsquadrate zu den Zentren $(4{,}33\mid 2{,}67)$, $(9{,}67\mid 1{,}67)$ und $(11\mid 5{,}67)$):

Cluster A: $4{,}56 + 0{,}22 + 4{,}56 = 9{,}34$

Cluster B: $2{,}9 + 0{,}9 + 5{,}54 = 9{,}34$

Cluster C: $1{,}11 + 0{,}45 + 1{,}11 = 2{,}67$

Güte: $9{,}34 + 9{,}34 + 2{,}67 = 21{,}35$

Die Einteilung aus b) hat die kleinere Güte ($21{,}35 < 23{,}86$) und ist damit besser. Beide Einteilungen sind stationäre Zustände: Welcher erreicht wird, hängt von den Startzentren ab. (Mit ungerundeten Werten: $21{,}33$ bzw. $23{,}83$; die Abweichung entsteht durch Rundung.)

#### d) Interpretation

1. Fach A ($P_1$ bis $P_3$, Zentrum etwa $4{,}3\,\text{dm} \times 2{,}7\,\text{dm}$): kleine Platten. Fach B ($P_4$, $P_5$, $P_8$, Zentrum etwa $9{,}7\,\text{dm} \times 1{,}7\,\text{dm}$): lange, schmale Platten. Fach C ($P_6$, $P_7$, $P_9$, Zentrum $11\,\text{dm} \times 5{,}7\,\text{dm}$): große Platten.
2. Der Punkt $(8\mid 4)$ liegt in der Abbildung der 3. Iteration im Bereich von $z_B$, nahe an der Grenze zu $z_C$. Rechnerisch: $d^2$ zu $z_A$, $z_B$, $z_C$: $15{,}24$; $8{,}22$; $11{,}79$. Die Platte kommt in Fach B. Die Zuordnung ist nicht eindeutig sinnvoll: Mit 4 dm ist die Platte deutlich breiter als die Platten in Fach B (1 dm bis 2 dm), aber kleiner als die in Fach C. Sie liegt zwischen den Clustern.
3. In der Einteilung aus a) liegt die lange, schmale Platte $P_8(12\mid 2)$ bei den großen Platten in Fach C, und Fach B enthält nur $P_4$ und $P_5$. In der Einteilung aus b) liegt $P_8$ bei den anderen langen, schmalen Platten in Fach B, und Fach C enthält nur die großen Platten.
4. Das Zentrum beschreibt eine durchschnittliche Platte des Clusters, nicht die größte. $P_9$ ist mit $12\,\text{dm} \times 6\,\text{dm}$ länger und breiter als das Zentrum von Fach C und würde nicht hineinpassen. Die Fachgröße muss sich nach der größten Platte richten (bei Fach C: $12\,\text{dm} \times 6\,\text{dm}$), zuzüglich Spielraum.
5. Ohne Festlegung könnte dieselbe Platte als $(12\mid 2)$ oder als $(2\mid 12)$ erfasst werden. Die beiden Punkte liegen weit auseinander ($d^2 = 10^2 + 10^2 = 200$) und würden verschiedenen Clustern zugeordnet, obwohl es sich um gleich große Platten handelt. Erst durch die Festlegung „Länge = längere Seite“ gehört zu jeder Plattengröße genau ein Punkt; alle Punkte liegen dann auf oder unterhalb der Geraden $y = x$.


## Anwendung (zweidimensional, Wirtschaft): Einkaufsverhalten online und in der Filiale

Musteraufgabe: ein Durchgang rechnerisch, ein Durchgang mit graphischer Zuordnung und anderen Startzentren, Vergleich der Güte, Interpretation. Die beiden Achsen sind verschiedene Größen derselben Einheit; anders als im eindimensionalen Fall liegen die Cluster nicht auf einer Skala „wenig – mittel – viel“, sondern in verschiedenen Bereichen der Ebene. Kürzungsoption (z. B. für eine Klausur): in a) und b) jeweils nur eine Iteration durchführen.

### Aufgabe

Ein Modehändler verkauft in seinen Filialen und in einem Onlineshop. Für zehn Kunden mit Kundenkarte ist bekannt, wie viel sie im vergangenen Jahr online ($x$) und in den Filialen ($y$) ausgegeben haben (in 100 €):

$P_1(2\mid 10)$, $P_2(2\mid 11)$, $P_3(4\mid 7)$, $P_4(6\mid 3)$, $P_5(7\mid 1)$, $P_6(9\mid 3)$, $P_7(9\mid 8)$, $P_8(10\mid 0)$, $P_9(10\mid 9)$, $P_{10}(11\mid 7)$

Der Händler möchte die Kunden in drei Gruppen einteilen, um sie gezielt anzusprechen. Es ist $d^2(P,z) = (x_P-x_z)^2 + (y_P-y_z)^2$.

Runde berechnete Zentren und Abstandsquadrate auf zwei Nachkommastellen.

a) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (6\mid 4)$, $z_B = (8\mid 1)$ und $z_C = (9\mid 0)$ rechnerisch bis zum stationären Zustand durch.

b) Führe den k-Means-Algorithmus mit den Startzentren $z_A = (2\mid 3)$, $z_B = (2\mid 6)$ und $z_C = (4\mid 11)$ bis zum stationären Zustand durch. Ordne die Punkte dabei graphisch zu: Zeichne in jeder Iteration die Zentren und die Clustergrenzen ein.

![Kunden mit den Startzentren aus b)](k-means-bilder/kunden-start.svg)

c) Berechne die Güte beider stationärer Zustände. Welche Einteilung ist besser?

d) Interpretiere die bessere Einteilung.

1. Beschreibe die drei Kundengruppen und schlage für jede Gruppe eine passende Werbemaßnahme vor.
2. Bei zwei Merkmalen gibt es vier Kombinationen von „viel“ und „wenig“. Welche Kombination bildet keine eigene Gruppe? Ordne einen Kunden mit $Q(1\mid 1)$ zu und beurteile das Ergebnis.
3. In der Einteilung aus a) hat ein Cluster das Zentrum $(6{,}33\mid 8{,}67)$. Erkläre, warum dieses Zentrum keinen typischen Kunden der Gruppe beschreibt.
4. In der Einteilung aus a) besteht Cluster C nur aus $P_8$. Beurteile, ob eine solche Gruppe für die Kundenansprache sinnvoll ist.

### Musterlösung

Legende zu den Abbildungen: Kreis = Cluster A, Kreuz = Cluster B, Quadrat = Cluster C, Dreieck = Clusterzentrum, gestrichelt = Clustergrenze.

#### a) Rechnerische Durchführung

**1. Iteration**

Alte Zentren: $z_A = (6\mid 4)$, $z_B = (8\mid 1)$ und $z_C = (9\mid 0)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(2\mid 10)$ | 52 | 117 | 149 | A |
| $P_{2}(2\mid 11)$ | 65 | 136 | 170 | A |
| $P_{3}(4\mid 7)$ | 13 | 52 | 74 | A |
| $P_{4}(6\mid 3)$ | 1 | 8 | 18 | A |
| $P_{5}(7\mid 1)$ | 10 | 1 | 5 | B |
| $P_{6}(9\mid 3)$ | 10 | 5 | 9 | B |
| $P_{7}(9\mid 8)$ | 25 | 50 | 64 | A |
| $P_{8}(10\mid 0)$ | 32 | 5 | 1 | C |
| $P_{9}(10\mid 9)$ | 41 | 68 | 82 | A |
| $P_{10}(11\mid 7)$ | 34 | 45 | 53 | A |

Neue Zentren:

$z_A = \left(\frac{2+2+4+6+9+10+11}{7} \,\Big|\, \frac{10+11+7+3+8+9+7}{7}\right) = \left(\frac{44}{7} \,\Big|\, \frac{55}{7}\right) \approx (6{,}29\mid 7{,}86)$

$z_B = \left(\frac{7+9}{2} \,\Big|\, \frac{1+3}{2}\right) = \left(\frac{16}{2} \,\Big|\, \frac{4}{2}\right) = (8\mid 2)$

$z_C = (10\mid 0)$ (Cluster C enthält nur $P_{8}$)

**2. Iteration**

Alte Zentren: $z_A = (6{,}29\mid 7{,}86)$, $z_B = (8\mid 2)$ und $z_C = (10\mid 0)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(2\mid 10)$ | 22,98 | 100 | 164 | A |
| $P_{2}(2\mid 11)$ | 28,26 | 117 | 185 | A |
| $P_{3}(4\mid 7)$ | 5,98 | 41 | 85 | A |
| $P_{4}(6\mid 3)$ | 23,7 | 5 | 25 | B |
| $P_{5}(7\mid 1)$ | 47,56 | 2 | 10 | B |
| $P_{6}(9\mid 3)$ | 30,96 | 2 | 10 | B |
| $P_{7}(9\mid 8)$ | 7,36 | 37 | 65 | A |
| $P_{8}(10\mid 0)$ | 75,54 | 8 | 0 | C |
| $P_{9}(10\mid 9)$ | 15,06 | 53 | 81 | A |
| $P_{10}(11\mid 7)$ | 22,92 | 34 | 50 | A |

Neue Zentren:

$z_A = \left(\frac{2+2+4+9+10+11}{6} \,\Big|\, \frac{10+11+7+8+9+7}{6}\right) = \left(\frac{38}{6} \,\Big|\, \frac{52}{6}\right) \approx (6{,}33\mid 8{,}67)$

$z_B = \left(\frac{6+7+9}{3} \,\Big|\, \frac{3+1+3}{3}\right) = \left(\frac{22}{3} \,\Big|\, \frac{7}{3}\right) \approx (7{,}33\mid 2{,}33)$

$z_C = (10\mid 0)$ (Cluster C enthält nur $P_{8}$)

**3. Iteration**

Alte Zentren: $z_A = (6{,}33\mid 8{,}67)$, $z_B = (7{,}33\mid 2{,}33)$ und $z_C = (10\mid 0)$

| Punkt | $d^2(P,z_A)$ | $d^2(P,z_B)$ | $d^2(P,z_C)$ | Cluster |
|:---:|:---:|:---:|:---:|:---:|
| $P_{1}(2\mid 10)$ | 20,52 | 87,24 | 164 | A |
| $P_{2}(2\mid 11)$ | 24,18 | 103,58 | 185 | A |
| $P_{3}(4\mid 7)$ | 8,22 | 32,9 | 85 | A |
| $P_{4}(6\mid 3)$ | 32,26 | 2,22 | 25 | B |
| $P_{5}(7\mid 1)$ | 59,28 | 1,88 | 10 | B |
| $P_{6}(9\mid 3)$ | 39,28 | 3,24 | 10 | B |
| $P_{7}(9\mid 8)$ | 7,58 | 34,94 | 65 | A |
| $P_{8}(10\mid 0)$ | 88,64 | 12,56 | 0 | C |
| $P_{9}(10\mid 9)$ | 13,58 | 51,62 | 81 | A |
| $P_{10}(11\mid 7)$ | 24,6 | 35,28 | 50 | A |

Die Zuordnung der Punkte zu den Clustern hat sich gegenüber der vorherigen Iteration nicht verändert. Damit bleiben auch die Clusterzentren unverändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (6{,}33\mid 8{,}67) \qquad z_B = (7{,}33\mid 2{,}33) \qquad z_C = (10\mid 0)}$

![Stationärer Zustand bei den Startzentren aus a)](k-means-bilder/kunden-s1-stationaer.svg)

#### b) Durchführung mit graphischer Zuordnung

Mittelsenkrechten der Verbindungsstrecken einzeichnen; Grenzen sind die Halbgeraden ab ihrem gemeinsamen Schnittpunkt. In der 1. Iteration liegt dieser Schnittpunkt außerhalb des Zeichenbereichs, sichtbar sind dann nur zwei Grenzen.

**1. Iteration**

Alte Zentren: $z_A = (2\mid 3)$, $z_B = (2\mid 6)$ und $z_C = (4\mid 11)$

![1. Iteration](k-means-bilder/kunden-s2-iteration1.svg)

Zuordnung: A: $P_4$, $P_5$, $P_6$, $P_8$; B: $P_3$; C: $P_1$, $P_2$, $P_7$, $P_9$, $P_{10}$

Neue Zentren:

$z_A = \left(\frac{6+7+9+10}{4} \,\Big|\, \frac{3+1+3+0}{4}\right) = \left(\frac{32}{4} \,\Big|\, \frac{7}{4}\right) = (8\mid 1{,}75)$

$z_B = (4\mid 7)$ (Cluster B enthält nur $P_{3}$)

$z_C = \left(\frac{2+2+9+10+11}{5} \,\Big|\, \frac{10+11+8+9+7}{5}\right) = \left(\frac{34}{5} \,\Big|\, \frac{45}{5}\right) = (6{,}8\mid 9)$

**2. Iteration**

Alte Zentren: $z_A = (8\mid 1{,}75)$, $z_B = (4\mid 7)$ und $z_C = (6{,}8\mid 9)$

![2. Iteration](k-means-bilder/kunden-s2-iteration2.svg)

Zuordnung: A: $P_4$, $P_5$, $P_6$, $P_8$; B: $P_1$, $P_2$, $P_3$; C: $P_7$, $P_9$, $P_{10}$

Neue Zentren:

$z_A = \left(\frac{6+7+9+10}{4} \,\Big|\, \frac{3+1+3+0}{4}\right) = \left(\frac{32}{4} \,\Big|\, \frac{7}{4}\right) = (8\mid 1{,}75)$

$z_B = \left(\frac{2+2+4}{3} \,\Big|\, \frac{10+11+7}{3}\right) = \left(\frac{8}{3} \,\Big|\, \frac{28}{3}\right) \approx (2{,}67\mid 9{,}33)$

$z_C = \left(\frac{9+10+11}{3} \,\Big|\, \frac{8+9+7}{3}\right) = \left(\frac{30}{3} \,\Big|\, \frac{24}{3}\right) = (10\mid 8)$

**3. Iteration**

Alte Zentren: $z_A = (8\mid 1{,}75)$, $z_B = (2{,}67\mid 9{,}33)$ und $z_C = (10\mid 8)$

![3. Iteration](k-means-bilder/kunden-s2-iteration3.svg)

Zuordnung: A: $P_4$, $P_5$, $P_6$, $P_8$; B: $P_1$, $P_2$, $P_3$; C: $P_7$, $P_9$, $P_{10}$

Die Zuordnung hat sich gegenüber der vorherigen Iteration nicht verändert: Der stationäre Zustand ist erreicht.

$\boxed{z_A = (8\mid 1{,}75) \qquad z_B = (2{,}67\mid 9{,}33) \qquad z_C = (10\mid 8)}$

#### c) Güte

Startzentren aus a) (Abstandsquadrate aus der Tabelle der 3. Iteration):

Cluster A: $20{,}52 + 24{,}18 + 8{,}22 + 7{,}58 + 13{,}58 + 24{,}6 = 98{,}68$

Cluster B: $2{,}22 + 1{,}88 + 3{,}24 = 7{,}34$

Cluster C: $0$ ($P_8$ liegt genau im Zentrum)

Güte: $98{,}68 + 7{,}34 + 0 = 106{,}02$

Startzentren aus b) (Abstandsquadrate zu den Zentren $(8\mid 1{,}75)$, $(2{,}67\mid 9{,}33)$ und $(10\mid 8)$):

Cluster A: $5{,}56 + 1{,}56 + 2{,}56 + 7{,}06 = 16{,}74$

Cluster B: $0{,}9 + 3{,}24 + 7{,}2 = 11{,}34$

Cluster C: $1 + 1 + 2 = 4$

Güte: $16{,}74 + 11{,}34 + 4 = 32{,}08$

Die Einteilung aus b) hat eine deutlich kleinere Güte ($32{,}08 < 106{,}02$) und ist damit besser. Beide Einteilungen sind stationäre Zustände: Welcher erreicht wird, hängt von den Startzentren ab. (Mit ungerundeten Werten: $32{,}08$ bzw. $106$.)

#### d) Interpretation

1. Gruppe A ($P_4$, $P_5$, $P_6$, $P_8$, Zentrum $(8\mid 1{,}75)$): kaufen viel online, wenig in der Filiale; Maßnahme z. B. Gutschein für einen Filialbesuch. Gruppe B ($P_1$ bis $P_3$, Zentrum $(2{,}67\mid 9{,}33)$): kaufen viel in der Filiale, wenig online; Maßnahme z. B. Rabattcode für den Onlineshop. Gruppe C ($P_7$, $P_9$, $P_{10}$, Zentrum $(10\mid 8)$): kaufen auf beiden Wegen viel; Maßnahme z. B. Treueprogramm, das beide Wege verbindet.
2. Keine Gruppe bilden Kunden, die auf beiden Wegen wenig kaufen. $Q(1\mid 1)$: $d^2$ zu $z_A$, $z_B$, $z_C$: $49{,}56$; $72{,}18$; $130$. $Q$ wird Gruppe A (viel online) zugeordnet, obwohl er online nur 100 € ausgibt. Der Algorithmus ordnet jeden Kunden dem nächstgelegenen Zentrum zu, auch wenn er zu keiner Gruppe passt. Gibt es viele solche Kunden, sollte man mit vier Clustern arbeiten.
3. Das Cluster fasst die Filialkunden $P_1$ bis $P_3$ (wenig online) und die Kunden $P_7$, $P_9$, $P_{10}$ (viel online) zusammen. Das Zentrum liegt mit 633 € online und 867 € in der Filiale dazwischen, in einem Bereich, in dem kein Kunde liegt. Eine Werbemaßnahme für diesen „Durchschnittskunden“ würde keinen der sechs Kunden gut treffen.
4. Eine Gruppe mit einem einzigen Kunden ist für gezielte Werbung kaum sinnvoll. $P_8$ kauft wie die anderen Onlinekunden viel online und wenig in der Filiale und gehört inhaltlich zu ihnen; die Einteilung aus b) ordnet ihn auch so zu.
