---
layout: null
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/beispiele/03-absolute-haeufigkeiten.html
---

Ein Fitnessstudio hat $300$ Mitglieder. Jedes Mitglied hat einen Jahres- oder einen Monatsvertrag und nutzt Kurse oder nicht:

| Gruppe | Anzahl |
| --- | --- |
| Jahresvertrag, nutzt Kurse | $84$ |
| Jahresvertrag, nutzt keine Kurse | $126$ |
| Monatsvertrag, nutzt Kurse | $57$ |
| Monatsvertrag, nutzt keine Kurse | $33$ |

Ein Mitglied wird zufällig ausgewählt. Jedes Mitglied hat dieselbe Chance, also ist jede Wahrscheinlichkeit die Anzahl der passenden Mitglieder geteilt durch $300$.

**Einfach:** Das Mitglied hat einen Jahresvertrag. Dazu gehören die ersten beiden Gruppen:

$$
P=\frac{84+126}{300}=\frac{210}{300}=0{,}7
$$

**Und:** Das Mitglied hat einen Monatsvertrag und nutzt Kurse. Das ist genau eine Gruppe:

$$
P=\frac{57}{300}=0{,}19
$$

**Oder:** Das Mitglied hat einen Jahresvertrag oder nutzt Kurse. Dazu gehören alle Gruppen mit mindestens einer der Eigenschaften, also alle außer „Monatsvertrag, keine Kurse“:

$$
P=\frac{84+126+57}{300}=\frac{267}{300}=0{,}89
$$

**Entweder … oder:** Das Mitglied hat entweder einen Jahresvertrag oder nutzt Kurse. Genau eine Eigenschaft trifft zu, die Gruppe „Jahresvertrag, nutzt Kurse“ zählt also nicht:

$$
P=\frac{126+57}{300}=\frac{183}{300}=0{,}61
$$

**Weder … noch:** Das Mitglied hat weder einen Jahresvertrag noch nutzt es Kurse. Übrig bleibt nur die letzte Gruppe:

$$
P=\frac{33}{300}=0{,}11
$$
