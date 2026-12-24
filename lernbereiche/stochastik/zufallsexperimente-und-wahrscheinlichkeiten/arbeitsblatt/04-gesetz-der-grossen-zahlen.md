---
layout: arbeitsblatt
module_key: arbeitsblatt
page_context: Lernbereich
title: "Wahrscheinlichkeiten schätzen: Das Gesetz der großen Zahlen"
check_id: stochastik__zufallsexperimente-und-wahrscheinlichkeiten__04
gebiet: stochastik
lernbereich: zufallsexperimente-und-wahrscheinlichkeiten
published: true
sitemap: false
noindex: true
permalink: /lernbereiche/stochastik/zufallsexperimente-und-wahrscheinlichkeiten/arbeitsblatt/04-gesetz-der-grossen-zahlen.html
---

<div class="ab-szenario" markdown="1">
**Szenario.** An einer Schule findet ein Spieleabend mit einem Würfelturnier statt. Gespielt wird mit einem achtflächigen Würfel, der die Zahlen 1 bis 8 trägt. In den 50 Würfen des Turniers fällt die 5 am häufigsten, nämlich 9-mal. Ein Gast vermutet: „Der Würfel ist gezinkt!“ Bei einem fairen Würfel hat jede der acht Zahlen dieselbe Wahrscheinlichkeit $\frac{1}{8}=0{,}125$.
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 1</h3>

a) Berechne die relative Häufigkeit der 5 im Turnier.

<div class="ab-raum" style="--zeilen:1"></div>

b) Was vermutest du? Kreuze an.

<table style="width:100%">
<thead><tr><th>Aussage</th><th style="width:20mm; text-align:center">stimmt</th><th style="width:30mm; text-align:center">stimmt nicht</th></tr></thead>
<tbody>
<tr><td>Auch bei einem fairen Würfel kann eine Zahl deutlich öfter fallen als die anderen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wirft man einen fairen achtflächigen Würfel 8-mal, fällt sicher jede Zahl genau einmal.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wirft man den Würfel noch einmal 50-mal, fällt die 5 sicher wieder genau 9-mal.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
<tr><td>Wer wissen will, ob der Würfel gezinkt ist, sollte ihn noch viel öfter werfen.</td><td style="text-align:center"><span class="ab-kreuz"></span></td><td style="text-align:center"><span class="ab-kreuz"></span></td></tr>
</tbody>
</table>

<div class="ab-loesung" data-titel="Aufgabe 1" markdown="1">
a) $\frac{9}{50}=0{,}18$

b) Die erste und die letzte Aussage stimmen, die beiden mittleren nicht: Wie oft eine Zahl fällt, hängt vom Zufall ab und ist bei jeder Wiederholung anders.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 2</h3>

Der achtflächige Würfel des Spieleabends wird geprüft: Aylin und Ben werfen ihn jeweils 1 000-mal. Clara führt die Strichliste des Turniers weiter, bis auch sie bei 1 000 Würfen ist. Nach $n$ Würfen notieren sie jeweils, wie oft die 5 gefallen ist, und berechnen die relative Häufigkeit $h_n$. Die gestrichelte Linie zeigt die Wahrscheinlichkeit $0{,}125$ bei einem fairen Würfel.

<div markdown="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 81" style="display:block; width:160mm; height:81mm; margin:0 auto" font-family="inherit" font-size="3.4" role="img" aria-label="Relative Häufigkeit der 5 in Abhängigkeit von der Anzahl der Würfe"><line x1="14" y1="68" x2="154" y2="68" stroke="#999" stroke-width="0.2"/><line x1="14" y1="65.8" x2="154" y2="65.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="63.6" x2="154" y2="63.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="61.4" x2="154" y2="61.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="59.2" x2="154" y2="59.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="57" x2="154" y2="57" stroke="#999" stroke-width="0.2"/><line x1="14" y1="54.8" x2="154" y2="54.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="52.6" x2="154" y2="52.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="50.4" x2="154" y2="50.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="48.2" x2="154" y2="48.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="46" x2="154" y2="46" stroke="#999" stroke-width="0.2"/><line x1="14" y1="43.8" x2="154" y2="43.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="41.6" x2="154" y2="41.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="39.4" x2="154" y2="39.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="37.2" x2="154" y2="37.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="35" x2="154" y2="35" stroke="#999" stroke-width="0.2"/><line x1="14" y1="32.8" x2="154" y2="32.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="30.6" x2="154" y2="30.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="28.4" x2="154" y2="28.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="26.2" x2="154" y2="26.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="24" x2="154" y2="24" stroke="#999" stroke-width="0.2"/><line x1="14" y1="21.8" x2="154" y2="21.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="19.6" x2="154" y2="19.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="17.4" x2="154" y2="17.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="15.2" x2="154" y2="15.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="13" x2="154" y2="13" stroke="#999" stroke-width="0.2"/><line x1="14" y1="10.8" x2="154" y2="10.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="8.6" x2="154" y2="8.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="6.4" x2="154" y2="6.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="4.2" x2="154" y2="4.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="2" x2="154" y2="2" stroke="#999" stroke-width="0.2"/><line x1="14" y1="68" x2="14" y2="2" stroke="#999" stroke-width="0.2"/><line x1="21" y1="68" x2="21" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="28" y1="68" x2="28" y2="2" stroke="#999" stroke-width="0.2"/><line x1="35" y1="68" x2="35" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="42" y1="68" x2="42" y2="2" stroke="#999" stroke-width="0.2"/><line x1="49" y1="68" x2="49" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="56" y1="68" x2="56" y2="2" stroke="#999" stroke-width="0.2"/><line x1="63" y1="68" x2="63" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="70" y1="68" x2="70" y2="2" stroke="#999" stroke-width="0.2"/><line x1="77" y1="68" x2="77" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="84" y1="68" x2="84" y2="2" stroke="#999" stroke-width="0.2"/><line x1="91" y1="68" x2="91" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="98" y1="68" x2="98" y2="2" stroke="#999" stroke-width="0.2"/><line x1="105" y1="68" x2="105" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="112" y1="68" x2="112" y2="2" stroke="#999" stroke-width="0.2"/><line x1="119" y1="68" x2="119" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="126" y1="68" x2="126" y2="2" stroke="#999" stroke-width="0.2"/><line x1="133" y1="68" x2="133" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="140" y1="68" x2="140" y2="2" stroke="#999" stroke-width="0.2"/><line x1="147" y1="68" x2="147" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="154" y1="68" x2="154" y2="2" stroke="#999" stroke-width="0.2"/><line x1="14" y1="68" x2="154" y2="68" stroke="#000" stroke-width="0.35"/><line x1="14" y1="68" x2="14" y2="2" stroke="#000" stroke-width="0.35"/><text x="12.5" y="69.20" text-anchor="end">0</text><text x="12.5" y="58.20" text-anchor="end">0,05</text><text x="12.5" y="47.20" text-anchor="end">0,10</text><text x="12.5" y="36.20" text-anchor="end">0,15</text><text x="12.5" y="25.20" text-anchor="end">0,20</text><text x="12.5" y="14.20" text-anchor="end">0,25</text><text x="12.5" y="3.20" text-anchor="end">0,30</text><text x="14" y="72.6" text-anchor="middle">0</text><text x="28" y="72.6" text-anchor="middle">100</text><text x="42" y="72.6" text-anchor="middle">200</text><text x="56" y="72.6" text-anchor="middle">300</text><text x="70" y="72.6" text-anchor="middle">400</text><text x="84" y="72.6" text-anchor="middle">500</text><text x="98" y="72.6" text-anchor="middle">600</text><text x="112" y="72.6" text-anchor="middle">700</text><text x="126" y="72.6" text-anchor="middle">800</text><text x="140" y="72.6" text-anchor="middle">900</text><text x="154" y="72.6" text-anchor="middle">1 000</text><text x="84.0" y="78.5" text-anchor="middle">Anzahl n der Würfe</text><text transform="translate(3 35.0) rotate(-90)" text-anchor="middle">relative Häufigkeit der 5</text><line x1="14" y1="40.5" x2="154" y2="40.5" stroke="#000" stroke-width="0.35" stroke-dasharray="3 1.5"/><polyline fill="none" stroke="#c0392b" stroke-width=".55" points="15.4,2.0 15.7,13.0 16.0,20.9 16.2,26.8 16.5,19.1 16.8,13.0 17.1,8.0 17.4,13.0 17.6,8.8 17.9,13.0 18.2,9.3 18.5,6.1 18.8,9.8 19.0,13.0 19.3,15.9 19.6,13.0 19.9,15.6 20.2,13.0 20.4,15.4 20.7,17.6 21.0,15.2 21.3,17.2 21.6,19.1 21.8,16.9 22.1,18.7 22.4,16.7 22.7,18.3 23.0,16.4 23.2,14.7 23.5,16.2 23.8,17.7 24.1,19.1 24.4,17.5 24.6,18.8 24.9,17.2 25.2,15.8 25.5,17.0 25.8,15.6 26.0,16.8 26.3,18.0 26.6,19.1 26.9,17.8 27.2,18.9 27.4,17.6 27.7,18.6 28.0,19.6 28.3,20.5 28.6,21.5 28.8,22.3 29.1,23.2 29.4,24.0 29.7,24.8 30.0,23.6 30.2,22.5 30.5,23.3 30.8,22.2 31.1,22.9 31.4,23.6 31.6,22.6 31.9,23.3 32.2,24.0 32.5,24.7 32.8,25.3 33.0,25.9 33.3,25.0 33.6,24.0 33.9,24.6 34.2,25.2 34.4,24.3 34.7,24.9 35.0,25.5 35.3,26.0 35.6,26.6 35.8,25.7 36.1,24.8 36.4,25.4 36.7,25.9 37.0,26.4 37.2,26.9 37.5,26.1 37.8,26.6 38.1,27.1 38.4,27.5 38.6,28.0 38.9,27.2 39.2,27.7 39.5,28.1 39.8,28.5 40.0,27.8 40.3,27.0 40.6,27.5 40.9,27.9 41.2,28.3 41.4,26.5 41.7,25.8 42.0,26.2 42.7,27.2 43.4,28.2 44.1,28.1 44.8,29.0 45.5,29.9 46.2,29.7 46.9,30.6 47.6,30.4 48.3,30.3 49.0,30.2 49.7,30.9 50.4,30.8 51.1,30.6 51.8,31.3 52.5,30.4 53.2,30.3 53.9,30.9 54.6,29.3 55.3,30.0 56.0,30.6 56.7,31.2 57.4,31.8 58.1,32.4 58.8,32.2 59.5,32.8 60.2,33.3 60.9,33.2 61.6,33.7 62.3,34.2 63.0,33.4 63.7,33.9 64.4,34.4 65.1,34.2 65.8,34.7 66.5,34.6 67.2,35.0 67.9,35.4 68.6,35.3 69.3,35.7 70.0,35.5 70.7,35.4 71.4,35.8 72.1,35.1 72.8,35.5 73.5,35.4 74.2,35.3 74.9,35.1 75.6,35.0 76.3,35.4 77.0,35.7 77.7,36.1 78.4,36.0 79.1,36.3 79.8,36.6 80.5,36.5 81.2,36.8 81.9,36.7 82.6,35.7 83.3,35.6 84.0,35.4 84.7,35.3 85.4,35.6 86.1,36.0 86.8,35.8 87.5,35.7 88.2,36.0 88.9,36.3 89.6,36.2 90.3,36.5 91.0,36.8 91.7,37.1 92.4,37.0 93.1,36.8 93.8,37.1 94.5,37.4 95.2,37.7 95.9,37.9 96.6,38.2 97.3,38.1 98.0,38.3 98.7,38.2 99.4,38.1 100.1,38.0 100.8,37.8 101.5,38.1 102.2,38.0 102.9,37.9 103.6,37.4 104.3,37.6 105.0,37.9 105.7,37.4 106.4,37.7 107.1,37.6 107.8,37.1 108.5,37.4 109.2,37.6 109.9,37.8 110.6,37.7 111.3,37.9 112.0,37.8 112.7,37.1 113.4,37.0 114.1,36.9 114.8,37.1 115.5,37.4 116.2,37.6 116.9,37.8 117.6,37.7 118.3,37.6 119.0,37.8 119.7,38.0 120.4,37.9 121.1,37.5 121.8,37.7 122.5,37.9 123.2,38.1 123.9,38.3 124.6,38.5 125.3,38.7 126.0,38.6 126.7,38.8 127.4,38.9 128.1,39.1 128.8,39.0 129.5,39.2 130.2,39.1 130.9,39.3 131.6,39.5 132.3,39.6 133.0,39.5 133.7,39.4 134.4,39.6 135.1,39.5 135.8,39.4 136.5,39.6 137.2,39.5 137.9,39.4 138.6,39.6 139.3,39.7 140.0,39.9 140.7,40.0 141.4,40.2 142.1,40.1 142.8,39.8 143.5,39.9 144.2,39.8 144.9,39.5 145.6,39.4 146.3,39.4 147.0,39.3 147.7,39.0 148.4,38.9 149.1,39.0 149.8,39.0 150.5,38.7 151.2,38.8 151.9,38.7 152.6,38.9 153.3,39.0 154.0,39.0"/><polyline fill="none" stroke="#1f5fa8" stroke-width=".55" stroke-dasharray="1.4 .7" points="15.4,68.0 15.7,49.7 16.0,52.3 16.2,54.2 16.5,55.8 16.8,57.0 17.1,58.0 17.4,58.8 17.6,59.5 17.9,60.1 18.2,60.7 18.5,54.2 18.8,55.1 19.0,55.8 19.3,56.4 19.6,57.0 19.9,57.5 20.2,58.0 20.4,58.4 20.7,58.8 21.0,59.2 21.3,59.5 21.6,59.9 21.8,60.1 22.1,60.4 22.4,60.7 22.7,60.9 23.0,57.7 23.2,54.7 23.5,55.1 23.8,55.4 24.1,55.8 24.4,56.1 24.6,56.4 24.9,56.7 25.2,57.0 25.5,54.6 25.8,52.3 26.0,52.7 26.3,53.0 26.6,50.9 26.9,48.9 27.2,49.3 27.4,47.4 27.7,47.8 28.0,46.0 28.3,46.4 28.6,44.7 28.8,45.2 29.1,45.6 29.4,46.0 29.7,46.4 30.0,46.8 30.2,47.1 30.5,47.5 30.8,47.8 31.1,48.2 31.4,48.5 31.6,47.0 31.9,45.7 32.2,46.0 32.5,46.3 32.8,46.7 33.0,47.0 33.3,47.3 33.6,47.6 33.9,47.9 34.2,48.1 34.4,48.4 34.7,48.7 35.0,48.9 35.3,49.2 35.6,49.4 35.8,49.7 36.1,48.5 36.4,47.4 36.7,47.6 37.0,47.9 37.2,48.1 37.5,47.0 37.8,46.0 38.1,46.3 38.4,46.5 38.6,46.8 38.9,47.0 39.2,47.2 39.5,47.5 39.8,46.5 40.0,46.7 40.3,46.9 40.6,47.2 40.9,47.4 41.2,46.5 41.4,46.7 41.7,46.9 42.0,47.1 42.7,47.6 43.4,47.0 44.1,46.5 44.8,46.0 45.5,45.5 46.2,46.0 46.9,45.5 47.6,45.1 48.3,44.7 49.0,44.2 49.7,44.7 50.4,45.2 51.1,44.8 51.8,44.4 52.5,43.2 53.2,43.6 53.9,43.3 54.6,42.2 55.3,41.9 56.0,41.6 56.7,42.0 57.4,42.5 58.1,42.2 58.8,42.6 59.5,43.0 60.2,43.3 60.9,43.0 61.6,43.4 62.3,43.8 63.0,43.5 63.7,43.8 64.4,42.9 65.1,43.3 65.8,43.6 66.5,43.9 67.2,44.3 67.9,44.6 68.6,44.3 69.3,44.6 70.0,44.4 70.7,44.6 71.4,43.3 72.1,42.6 72.8,41.8 73.5,42.1 74.2,41.9 74.9,41.2 75.6,41.0 76.3,40.8 77.0,41.1 77.7,40.9 78.4,41.2 79.1,41.5 79.8,41.3 80.5,40.2 81.2,40.5 81.9,39.4 82.6,39.3 83.3,39.6 84.0,39.8 84.7,40.1 85.4,40.0 86.1,40.2 86.8,40.5 87.5,40.3 88.2,40.6 88.9,40.9 89.6,41.1 90.3,41.4 91.0,41.2 91.7,41.4 92.4,41.3 93.1,41.1 93.8,41.4 94.5,41.2 95.2,41.1 95.9,40.5 96.6,40.8 97.3,41.0 98.0,41.2 98.7,40.7 99.4,40.6 100.1,40.8 100.8,40.7 101.5,40.9 102.2,40.8 102.9,41.0 103.6,41.2 104.3,41.4 105.0,41.6 105.7,41.8 106.4,42.0 107.1,42.2 107.8,42.4 108.5,42.6 109.2,42.4 109.9,42.3 110.6,42.2 111.3,42.4 112.0,42.5 112.7,42.7 113.4,42.9 114.1,43.1 114.8,42.9 115.5,42.8 116.2,43.0 116.9,43.2 117.6,43.0 118.3,42.6 119.0,42.8 119.7,42.6 120.4,42.8 121.1,43.0 121.8,43.1 122.5,42.7 123.2,42.9 123.9,43.1 124.6,43.2 125.3,42.8 126.0,43.0 126.7,42.9 127.4,43.0 128.1,43.2 128.8,43.0 129.5,43.2 130.2,43.1 130.9,43.0 131.6,42.9 132.3,43.0 133.0,42.6 133.7,42.8 134.4,42.7 135.1,42.6 135.8,42.5 136.5,42.1 137.2,42.0 137.9,42.1 138.6,42.0 139.3,41.7 140.0,41.8 140.7,42.0 141.4,42.1 142.1,41.6 142.8,41.7 143.5,41.6 144.2,41.5 144.9,41.4 145.6,41.6 146.3,41.5 147.0,41.4 147.7,41.5 148.4,41.6 149.1,41.3 149.8,41.5 150.5,41.4 151.2,41.3 151.9,41.2 152.6,41.3 153.3,41.5 154.0,41.6"/><text x="28.7" y="16.3" fill="#c0392b" stroke="#fff" stroke-width="1" paint-order="stroke" font-weight="bold">Aylin</text><text x="24.08" y="58.1" fill="#1f5fa8" stroke="#fff" stroke-width="1" paint-order="stroke" font-weight="bold">Ben</text></svg></div>

a) Ergänze die relativen Häufigkeiten in Claras Tabelle. Trage die Werte als Punkte in das Diagramm ein und verbinde sie.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:50mm">Anzahl $n$ der Würfe</th><th style="text-align:center">50</th><th style="text-align:center">100</th><th style="text-align:center">200</th><th style="text-align:center">500</th><th style="text-align:center">1 000</th></tr></thead>
<tbody>
<tr><td style="height:10mm">Anzahl der Fünfen</td><td style="text-align:center">9</td><td style="text-align:center">15</td><td style="text-align:center">26</td><td style="text-align:center">60</td><td style="text-align:center">123</td></tr>
<tr><td style="height:12mm">relative Häufigkeit $h_n$</td><td></td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Lies die Werte von Aylin und Ben ab und ergänze Claras Werte.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:42mm"></th><th style="text-align:center">Aylin</th><th style="text-align:center">Ben</th><th style="text-align:center">Clara</th><th style="width:48mm; text-align:center">größter minus kleinster Wert</th></tr></thead>
<tbody>
<tr><td style="height:12mm">nach 50 Würfen</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="height:12mm">nach 1 000 Würfen</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

c) Beschreibe, wie sich die drei Kurven mit wachsender Anzahl der Würfe verändern. Spricht das Ergebnis dafür, dass der Würfel gezinkt ist?

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 2" markdown="1">
a) $h_{50}=\frac{9}{50}=0{,}18$, $h_{100}=\frac{15}{100}=0{,}15$, $h_{200}=\frac{26}{200}=0{,}13$, $h_{500}=\frac{60}{500}=0{,}12$, $h_{1\,000}=\frac{123}{1\,000}=0{,}123$

<div markdown="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 81" style="display:block; width:160mm; height:81mm; margin:0 auto" font-family="inherit" font-size="3.4" role="img" aria-label="Relative Häufigkeit der 5 in Abhängigkeit von der Anzahl der Würfe"><line x1="14" y1="68" x2="154" y2="68" stroke="#999" stroke-width="0.2"/><line x1="14" y1="65.8" x2="154" y2="65.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="63.6" x2="154" y2="63.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="61.4" x2="154" y2="61.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="59.2" x2="154" y2="59.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="57" x2="154" y2="57" stroke="#999" stroke-width="0.2"/><line x1="14" y1="54.8" x2="154" y2="54.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="52.6" x2="154" y2="52.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="50.4" x2="154" y2="50.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="48.2" x2="154" y2="48.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="46" x2="154" y2="46" stroke="#999" stroke-width="0.2"/><line x1="14" y1="43.8" x2="154" y2="43.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="41.6" x2="154" y2="41.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="39.4" x2="154" y2="39.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="37.2" x2="154" y2="37.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="35" x2="154" y2="35" stroke="#999" stroke-width="0.2"/><line x1="14" y1="32.8" x2="154" y2="32.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="30.6" x2="154" y2="30.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="28.4" x2="154" y2="28.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="26.2" x2="154" y2="26.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="24" x2="154" y2="24" stroke="#999" stroke-width="0.2"/><line x1="14" y1="21.8" x2="154" y2="21.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="19.6" x2="154" y2="19.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="17.4" x2="154" y2="17.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="15.2" x2="154" y2="15.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="13" x2="154" y2="13" stroke="#999" stroke-width="0.2"/><line x1="14" y1="10.8" x2="154" y2="10.8" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="8.6" x2="154" y2="8.6" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="6.4" x2="154" y2="6.4" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="4.2" x2="154" y2="4.2" stroke="#ddd" stroke-width="0.12"/><line x1="14" y1="2" x2="154" y2="2" stroke="#999" stroke-width="0.2"/><line x1="14" y1="68" x2="14" y2="2" stroke="#999" stroke-width="0.2"/><line x1="21" y1="68" x2="21" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="28" y1="68" x2="28" y2="2" stroke="#999" stroke-width="0.2"/><line x1="35" y1="68" x2="35" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="42" y1="68" x2="42" y2="2" stroke="#999" stroke-width="0.2"/><line x1="49" y1="68" x2="49" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="56" y1="68" x2="56" y2="2" stroke="#999" stroke-width="0.2"/><line x1="63" y1="68" x2="63" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="70" y1="68" x2="70" y2="2" stroke="#999" stroke-width="0.2"/><line x1="77" y1="68" x2="77" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="84" y1="68" x2="84" y2="2" stroke="#999" stroke-width="0.2"/><line x1="91" y1="68" x2="91" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="98" y1="68" x2="98" y2="2" stroke="#999" stroke-width="0.2"/><line x1="105" y1="68" x2="105" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="112" y1="68" x2="112" y2="2" stroke="#999" stroke-width="0.2"/><line x1="119" y1="68" x2="119" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="126" y1="68" x2="126" y2="2" stroke="#999" stroke-width="0.2"/><line x1="133" y1="68" x2="133" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="140" y1="68" x2="140" y2="2" stroke="#999" stroke-width="0.2"/><line x1="147" y1="68" x2="147" y2="2" stroke="#bbb" stroke-width="0.12"/><line x1="154" y1="68" x2="154" y2="2" stroke="#999" stroke-width="0.2"/><line x1="14" y1="68" x2="154" y2="68" stroke="#000" stroke-width="0.35"/><line x1="14" y1="68" x2="14" y2="2" stroke="#000" stroke-width="0.35"/><text x="12.5" y="69.20" text-anchor="end">0</text><text x="12.5" y="58.20" text-anchor="end">0,05</text><text x="12.5" y="47.20" text-anchor="end">0,10</text><text x="12.5" y="36.20" text-anchor="end">0,15</text><text x="12.5" y="25.20" text-anchor="end">0,20</text><text x="12.5" y="14.20" text-anchor="end">0,25</text><text x="12.5" y="3.20" text-anchor="end">0,30</text><text x="14" y="72.6" text-anchor="middle">0</text><text x="28" y="72.6" text-anchor="middle">100</text><text x="42" y="72.6" text-anchor="middle">200</text><text x="56" y="72.6" text-anchor="middle">300</text><text x="70" y="72.6" text-anchor="middle">400</text><text x="84" y="72.6" text-anchor="middle">500</text><text x="98" y="72.6" text-anchor="middle">600</text><text x="112" y="72.6" text-anchor="middle">700</text><text x="126" y="72.6" text-anchor="middle">800</text><text x="140" y="72.6" text-anchor="middle">900</text><text x="154" y="72.6" text-anchor="middle">1 000</text><text x="84.0" y="78.5" text-anchor="middle">Anzahl n der Würfe</text><text transform="translate(3 35.0) rotate(-90)" text-anchor="middle">relative Häufigkeit der 5</text><line x1="14" y1="40.5" x2="154" y2="40.5" stroke="#000" stroke-width="0.35" stroke-dasharray="3 1.5"/><polyline fill="none" stroke="#c0392b" stroke-width=".55" points="15.4,2.0 15.7,13.0 16.0,20.9 16.2,26.8 16.5,19.1 16.8,13.0 17.1,8.0 17.4,13.0 17.6,8.8 17.9,13.0 18.2,9.3 18.5,6.1 18.8,9.8 19.0,13.0 19.3,15.9 19.6,13.0 19.9,15.6 20.2,13.0 20.4,15.4 20.7,17.6 21.0,15.2 21.3,17.2 21.6,19.1 21.8,16.9 22.1,18.7 22.4,16.7 22.7,18.3 23.0,16.4 23.2,14.7 23.5,16.2 23.8,17.7 24.1,19.1 24.4,17.5 24.6,18.8 24.9,17.2 25.2,15.8 25.5,17.0 25.8,15.6 26.0,16.8 26.3,18.0 26.6,19.1 26.9,17.8 27.2,18.9 27.4,17.6 27.7,18.6 28.0,19.6 28.3,20.5 28.6,21.5 28.8,22.3 29.1,23.2 29.4,24.0 29.7,24.8 30.0,23.6 30.2,22.5 30.5,23.3 30.8,22.2 31.1,22.9 31.4,23.6 31.6,22.6 31.9,23.3 32.2,24.0 32.5,24.7 32.8,25.3 33.0,25.9 33.3,25.0 33.6,24.0 33.9,24.6 34.2,25.2 34.4,24.3 34.7,24.9 35.0,25.5 35.3,26.0 35.6,26.6 35.8,25.7 36.1,24.8 36.4,25.4 36.7,25.9 37.0,26.4 37.2,26.9 37.5,26.1 37.8,26.6 38.1,27.1 38.4,27.5 38.6,28.0 38.9,27.2 39.2,27.7 39.5,28.1 39.8,28.5 40.0,27.8 40.3,27.0 40.6,27.5 40.9,27.9 41.2,28.3 41.4,26.5 41.7,25.8 42.0,26.2 42.7,27.2 43.4,28.2 44.1,28.1 44.8,29.0 45.5,29.9 46.2,29.7 46.9,30.6 47.6,30.4 48.3,30.3 49.0,30.2 49.7,30.9 50.4,30.8 51.1,30.6 51.8,31.3 52.5,30.4 53.2,30.3 53.9,30.9 54.6,29.3 55.3,30.0 56.0,30.6 56.7,31.2 57.4,31.8 58.1,32.4 58.8,32.2 59.5,32.8 60.2,33.3 60.9,33.2 61.6,33.7 62.3,34.2 63.0,33.4 63.7,33.9 64.4,34.4 65.1,34.2 65.8,34.7 66.5,34.6 67.2,35.0 67.9,35.4 68.6,35.3 69.3,35.7 70.0,35.5 70.7,35.4 71.4,35.8 72.1,35.1 72.8,35.5 73.5,35.4 74.2,35.3 74.9,35.1 75.6,35.0 76.3,35.4 77.0,35.7 77.7,36.1 78.4,36.0 79.1,36.3 79.8,36.6 80.5,36.5 81.2,36.8 81.9,36.7 82.6,35.7 83.3,35.6 84.0,35.4 84.7,35.3 85.4,35.6 86.1,36.0 86.8,35.8 87.5,35.7 88.2,36.0 88.9,36.3 89.6,36.2 90.3,36.5 91.0,36.8 91.7,37.1 92.4,37.0 93.1,36.8 93.8,37.1 94.5,37.4 95.2,37.7 95.9,37.9 96.6,38.2 97.3,38.1 98.0,38.3 98.7,38.2 99.4,38.1 100.1,38.0 100.8,37.8 101.5,38.1 102.2,38.0 102.9,37.9 103.6,37.4 104.3,37.6 105.0,37.9 105.7,37.4 106.4,37.7 107.1,37.6 107.8,37.1 108.5,37.4 109.2,37.6 109.9,37.8 110.6,37.7 111.3,37.9 112.0,37.8 112.7,37.1 113.4,37.0 114.1,36.9 114.8,37.1 115.5,37.4 116.2,37.6 116.9,37.8 117.6,37.7 118.3,37.6 119.0,37.8 119.7,38.0 120.4,37.9 121.1,37.5 121.8,37.7 122.5,37.9 123.2,38.1 123.9,38.3 124.6,38.5 125.3,38.7 126.0,38.6 126.7,38.8 127.4,38.9 128.1,39.1 128.8,39.0 129.5,39.2 130.2,39.1 130.9,39.3 131.6,39.5 132.3,39.6 133.0,39.5 133.7,39.4 134.4,39.6 135.1,39.5 135.8,39.4 136.5,39.6 137.2,39.5 137.9,39.4 138.6,39.6 139.3,39.7 140.0,39.9 140.7,40.0 141.4,40.2 142.1,40.1 142.8,39.8 143.5,39.9 144.2,39.8 144.9,39.5 145.6,39.4 146.3,39.4 147.0,39.3 147.7,39.0 148.4,38.9 149.1,39.0 149.8,39.0 150.5,38.7 151.2,38.8 151.9,38.7 152.6,38.9 153.3,39.0 154.0,39.0"/><polyline fill="none" stroke="#1f5fa8" stroke-width=".55" stroke-dasharray="1.4 .7" points="15.4,68.0 15.7,49.7 16.0,52.3 16.2,54.2 16.5,55.8 16.8,57.0 17.1,58.0 17.4,58.8 17.6,59.5 17.9,60.1 18.2,60.7 18.5,54.2 18.8,55.1 19.0,55.8 19.3,56.4 19.6,57.0 19.9,57.5 20.2,58.0 20.4,58.4 20.7,58.8 21.0,59.2 21.3,59.5 21.6,59.9 21.8,60.1 22.1,60.4 22.4,60.7 22.7,60.9 23.0,57.7 23.2,54.7 23.5,55.1 23.8,55.4 24.1,55.8 24.4,56.1 24.6,56.4 24.9,56.7 25.2,57.0 25.5,54.6 25.8,52.3 26.0,52.7 26.3,53.0 26.6,50.9 26.9,48.9 27.2,49.3 27.4,47.4 27.7,47.8 28.0,46.0 28.3,46.4 28.6,44.7 28.8,45.2 29.1,45.6 29.4,46.0 29.7,46.4 30.0,46.8 30.2,47.1 30.5,47.5 30.8,47.8 31.1,48.2 31.4,48.5 31.6,47.0 31.9,45.7 32.2,46.0 32.5,46.3 32.8,46.7 33.0,47.0 33.3,47.3 33.6,47.6 33.9,47.9 34.2,48.1 34.4,48.4 34.7,48.7 35.0,48.9 35.3,49.2 35.6,49.4 35.8,49.7 36.1,48.5 36.4,47.4 36.7,47.6 37.0,47.9 37.2,48.1 37.5,47.0 37.8,46.0 38.1,46.3 38.4,46.5 38.6,46.8 38.9,47.0 39.2,47.2 39.5,47.5 39.8,46.5 40.0,46.7 40.3,46.9 40.6,47.2 40.9,47.4 41.2,46.5 41.4,46.7 41.7,46.9 42.0,47.1 42.7,47.6 43.4,47.0 44.1,46.5 44.8,46.0 45.5,45.5 46.2,46.0 46.9,45.5 47.6,45.1 48.3,44.7 49.0,44.2 49.7,44.7 50.4,45.2 51.1,44.8 51.8,44.4 52.5,43.2 53.2,43.6 53.9,43.3 54.6,42.2 55.3,41.9 56.0,41.6 56.7,42.0 57.4,42.5 58.1,42.2 58.8,42.6 59.5,43.0 60.2,43.3 60.9,43.0 61.6,43.4 62.3,43.8 63.0,43.5 63.7,43.8 64.4,42.9 65.1,43.3 65.8,43.6 66.5,43.9 67.2,44.3 67.9,44.6 68.6,44.3 69.3,44.6 70.0,44.4 70.7,44.6 71.4,43.3 72.1,42.6 72.8,41.8 73.5,42.1 74.2,41.9 74.9,41.2 75.6,41.0 76.3,40.8 77.0,41.1 77.7,40.9 78.4,41.2 79.1,41.5 79.8,41.3 80.5,40.2 81.2,40.5 81.9,39.4 82.6,39.3 83.3,39.6 84.0,39.8 84.7,40.1 85.4,40.0 86.1,40.2 86.8,40.5 87.5,40.3 88.2,40.6 88.9,40.9 89.6,41.1 90.3,41.4 91.0,41.2 91.7,41.4 92.4,41.3 93.1,41.1 93.8,41.4 94.5,41.2 95.2,41.1 95.9,40.5 96.6,40.8 97.3,41.0 98.0,41.2 98.7,40.7 99.4,40.6 100.1,40.8 100.8,40.7 101.5,40.9 102.2,40.8 102.9,41.0 103.6,41.2 104.3,41.4 105.0,41.6 105.7,41.8 106.4,42.0 107.1,42.2 107.8,42.4 108.5,42.6 109.2,42.4 109.9,42.3 110.6,42.2 111.3,42.4 112.0,42.5 112.7,42.7 113.4,42.9 114.1,43.1 114.8,42.9 115.5,42.8 116.2,43.0 116.9,43.2 117.6,43.0 118.3,42.6 119.0,42.8 119.7,42.6 120.4,42.8 121.1,43.0 121.8,43.1 122.5,42.7 123.2,42.9 123.9,43.1 124.6,43.2 125.3,42.8 126.0,43.0 126.7,42.9 127.4,43.0 128.1,43.2 128.8,43.0 129.5,43.2 130.2,43.1 130.9,43.0 131.6,42.9 132.3,43.0 133.0,42.6 133.7,42.8 134.4,42.7 135.1,42.6 135.8,42.5 136.5,42.1 137.2,42.0 137.9,42.1 138.6,42.0 139.3,41.7 140.0,41.8 140.7,42.0 141.4,42.1 142.1,41.6 142.8,41.7 143.5,41.6 144.2,41.5 144.9,41.4 145.6,41.6 146.3,41.5 147.0,41.4 147.7,41.5 148.4,41.6 149.1,41.3 149.8,41.5 150.5,41.4 151.2,41.3 151.9,41.2 152.6,41.3 153.3,41.5 154.0,41.6"/><text x="28.7" y="16.3" fill="#c0392b" stroke="#fff" stroke-width="1" paint-order="stroke" font-weight="bold">Aylin</text><text x="24.08" y="58.1" fill="#1f5fa8" stroke="#fff" stroke-width="1" paint-order="stroke" font-weight="bold">Ben</text><polyline fill="none" stroke="#000" stroke-width=".5" points="21.0,28.4 28.0,35.0 42.0,39.4 84.0,41.6 154.0,40.9"/><circle cx="21.0" cy="28.4" r="1"/><circle cx="28.0" cy="35.0" r="1"/><circle cx="42.0" cy="39.4" r="1"/><circle cx="84.0" cy="41.6" r="1"/><circle cx="154.0" cy="40.9" r="1"/><text x="32.2" y="33.9" fill="#000" stroke="#fff" stroke-width="1" paint-order="stroke" font-weight="bold">Clara</text></svg></div>

b) Kleine Ableseunterschiede sind in Ordnung.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="width:42mm"></th><th style="text-align:center">Aylin</th><th style="text-align:center">Ben</th><th style="text-align:center">Clara</th><th style="width:48mm; text-align:center">größter minus kleinster Wert</th></tr></thead>
<tbody>
<tr><td>nach 50 Würfen</td><td style="text-align:center">$0{,}24$</td><td style="text-align:center">$0{,}04$</td><td style="text-align:center">$0{,}18$</td><td style="text-align:center">$0{,}24-0{,}04=0{,}20$</td></tr>
<tr><td>nach 1 000 Würfen</td><td style="text-align:center">$0{,}13$</td><td style="text-align:center">$0{,}12$</td><td style="text-align:center">$0{,}123$</td><td style="text-align:center">$0{,}13-0{,}12=0{,}01$</td></tr>
</tbody>
</table>

c) Am Anfang liegen die Kurven weit auseinander und springen stark. Mit wachsender Anzahl der Würfe rücken sie zusammen und verlaufen immer ruhiger. Am Ende liegen alle drei nahe bei $0{,}125$. Das spricht nicht für einen gezinkten Würfel, die 9 Fünfen im Turnier waren vermutlich Zufall.
</div>
</section>

<div class="ab-info" markdown="1">
**Empirisches Gesetz der großen Zahlen:** Wird ein Zufallsexperiment sehr oft unter gleichen Bedingungen wiederholt, so stabilisiert sich die relative Häufigkeit eines Ereignisses in der Nähe seiner Wahrscheinlichkeit.

Das hilft, wenn man eine Wahrscheinlichkeit nicht durch Abzählen bestimmen kann. Ein Kronkorken zum Beispiel kann auf zwei Seiten landen, aber die beiden Lagen sind nicht gleich wahrscheinlich. Man wirft ihn deshalb sehr oft und verwendet die relative Häufigkeit als **Schätzwert** für die Wahrscheinlichkeit.
</div>

<section class="ab-ueberblick" markdown="1">
<h3>Überblick</h3>

- **Schätzwert wählen:** Von mehreren Versuchsreihen liefert die mit den meisten Durchführungen den verlässlichsten Schätzwert.
- **Auffälligen Wert beurteilen:** Bei wenigen Durchführungen kann er Zufall sein. Weicht die relative Häufigkeit auch nach sehr vielen Durchführungen deutlich ab, stimmt die angenommene Wahrscheinlichkeit vermutlich nicht.
- **Anzahl vorhersagen:** Tritt ein Ereignis mit der Wahrscheinlichkeit $p$ ein, ist bei $n$ Durchführungen ungefähr mit $n\cdot p$ Treffern zu rechnen. Ist $p$ unbekannt, nimmt man den Schätzwert.
- **Nächster Versuch:** Die Wahrscheinlichkeit ist jedes Mal dieselbe, egal was vorher passiert ist.
</section>

<div class="ab-beispiel" markdown="1">
<h3>Musterbeispiel</h3>
<div data-ab-beispiel></div>
</div>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 3</h3>

Für den nächsten Spieleabend hat Ben einen achtflächigen Würfel aus Holz gebaut. Er möchte wissen, mit welcher Wahrscheinlichkeit die 8 fällt. In Reihe 1 fiel bei 60 Würfen 15-mal eine Acht, in Reihe 2 bei 2 000 Würfen 320-mal. Ergänze.

a) Relative Häufigkeiten:

$$
h_{60}=\frac{\luecke[15mm]}{\luecke[15mm]}=\luecke[25mm]\qquad\qquad
h_{2\,000}=\frac{\luecke[20mm]}{\luecke[20mm]}=\luecke[25mm]
$$

b) Verlässlicherer Schätzwert: Reihe <span class="ab-luecke" style="min-width:15mm"></span>. Man schätzt $P(\text{Acht})\approx\luecke[25mm]$. Begründe die Wahl der Reihe.

<div class="ab-raum" style="--zeilen:2"></div>

c) Vorhersage für 300 weitere Würfe:

$$
\luecke[20mm]\cdot\luecke[25mm]=\luecke[20mm]
$$

Es ist ungefähr mit <span class="ab-luecke" style="min-width:20mm"></span> Achten zu rechnen.

d) Bei einem fairen achtflächigen Würfel wäre $P(\text{Acht})=\frac{1}{8}=0{,}125$. Ist Bens Würfel fair? Beurteile mithilfe deines Schätzwerts.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 3" markdown="1">
a) $h_{60}=\frac{15}{60}=0{,}25$ und $h_{2\,000}=\frac{320}{2\,000}=0{,}16$

b) Reihe 2, $P(\text{Acht})\approx 0{,}16$. Die Reihe umfasst viel mehr Würfe. Bei nur 60 Würfen schwankt die relative Häufigkeit noch stark.

c) $300\cdot 0{,}16=48$. Es ist ungefähr mit 48 Achten zu rechnen.

d) Vermutlich nicht. Nach 2 000 Würfen müsste die relative Häufigkeit nahe bei $0{,}125$ liegen. Sie beträgt aber $0{,}16$, die Acht fällt also deutlich zu oft. Statt ungefähr $2\,000\cdot 0{,}125=250$ Achten waren es 320.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 4</h3>

<div data-ab-training="15" data-raum="2,2,0,3,0" data-titel="Aufgabe 4">
<div class="ab-training-loesung" data-aufgabe="15" markdown="1">
a) $\frac{450}{1\,500}=0{,}3$

b) $\frac{12}{50}=0{,}24$

c) Reihe 1, weil sie deutlich mehr Durchführungen umfasst.

d) Mit dem Schätzwert aus Reihe 1: $500\cdot 0{,}3=150$. Es ist ungefähr mit 150 Sechsen zu rechnen.

e) Die Wahrscheinlichkeit für „Sechs“ ist beim nächsten Wurf dieselbe, auch wenn zuvor mehrmals hintereinander „keine Sechs“ eingetreten ist.
</div>
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 5</h3>

Eine faire Münze zeigt mit der Wahrscheinlichkeit $0{,}5$ Kopf. Sie wird 10 000-mal geworfen. Zwischendurch wird gezählt, wie oft bis dahin Kopf gefallen ist.

a) Ergänze die Tabelle.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="text-align:center">Anzahl der Würfe</th><th style="text-align:center">Anzahl Kopf</th><th style="text-align:center">zu erwartende Anzahl Kopf</th><th style="text-align:center">Unterschied der Anzahlen</th><th style="text-align:center">relative Häufigkeit</th><th style="text-align:center">Unterschied zu $0{,}5$</th></tr></thead>
<tbody>
<tr><td style="text-align:center; height:12mm">100</td><td style="text-align:center">56</td><td style="text-align:center">50</td><td style="text-align:center">6</td><td style="text-align:center">$0{,}56$</td><td style="text-align:center">$0{,}06$</td></tr>
<tr><td style="text-align:center; height:12mm">1 000</td><td style="text-align:center">520</td><td></td><td></td><td></td><td></td></tr>
<tr><td style="text-align:center; height:12mm">10 000</td><td style="text-align:center">5 050</td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>

b) Nach 100 Würfen sagt jemand: „Kopf kam 6-mal zu oft. Das muss sich später wieder ausgleichen, sonst nähert sich die relative Häufigkeit nicht der $0{,}5$.“ Beurteile die Aussage mithilfe der Tabelle.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 5" markdown="1">
a) Zu erwarten ist jeweils die Hälfte der Würfe.

<table style="width:100%; table-layout:fixed">
<thead><tr><th style="text-align:center">Anzahl der Würfe</th><th style="text-align:center">Anzahl Kopf</th><th style="text-align:center">zu erwartende Anzahl Kopf</th><th style="text-align:center">Unterschied der Anzahlen</th><th style="text-align:center">relative Häufigkeit</th><th style="text-align:center">Unterschied zu $0{,}5$</th></tr></thead>
<tbody>
<tr><td style="text-align:center">1 000</td><td style="text-align:center">520</td><td style="text-align:center">500</td><td style="text-align:center">20</td><td style="text-align:center">$0{,}52$</td><td style="text-align:center">$0{,}02$</td></tr>
<tr><td style="text-align:center">10 000</td><td style="text-align:center">5 050</td><td style="text-align:center">5 000</td><td style="text-align:center">50</td><td style="text-align:center">$0{,}505$</td><td style="text-align:center">$0{,}005$</td></tr>
</tbody>
</table>

b) Die Aussage ist falsch. Es gleicht sich nichts aus: Der Unterschied der Anzahlen wächst sogar von 6 über 20 auf 50. Trotzdem nähert sich die relative Häufigkeit der $0{,}5$, denn der Unterschied wird durch eine viel größere Anzahl von Würfen geteilt: $\frac{6}{100}=0{,}06$, aber $\frac{50}{10\,000}=0{,}005$.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 6</h3>

Auf einem Schulfest steht ein Glücksrad. Auf dem Schild daneben steht: „Bei jeder Drehung beträgt die Gewinnchance 30 %.“

a) Eine Gruppe dreht 20-mal und gewinnt dabei 3-mal. Sie beschwert sich: „Das Schild ist falsch, die Gewinnchance beträgt nur 15 %.“ Beurteile die Beschwerde.

<div class="ab-raum" style="--zeilen:3"></div>

b) Am Ende des Tages wurde das Glücksrad 800-mal gedreht, 232 Drehungen waren Gewinne. Beurteile die Angabe auf dem Schild.

<div class="ab-raum" style="--zeilen:3"></div>

<div class="ab-loesung" data-titel="Aufgabe 6" markdown="1">
a) Die relative Häufigkeit $\frac{3}{20}=0{,}15$ stimmt, als Schätzwert ist sie aber unbrauchbar. 20 Drehungen sind zu wenige, eine solche Abweichung kann Zufall sein.

b) $\frac{232}{800}=0{,}29$. Nach vielen Drehungen liegt die relative Häufigkeit nahe bei $0{,}3$. Die Daten passen gut zur Angabe auf dem Schild. Exakt bewiesen ist sie damit nicht.
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Aufgabe 7</h3>

<div data-ab-fehler data-raum="3,3,3" data-titel="Aufgabe 7" data-zusatz="Welche relative Häufigkeit müsste in den nächsten 150 Truhen auftreten, damit (2) stimmt? Warum passt das nicht zur Aufgabe?"></div>
</section>

<section class="ab-aufgabe ab-zusatz" markdown="1">
<h3>Aufgabe 8</h3>

Bei einer Geburt kommt mit der Wahrscheinlichkeit von etwa $0{,}5$ ein Junge zur Welt. Ein Tag heißt „Jungentag“, wenn mehr als 60 % der an diesem Tag geborenen Kinder Jungen sind.

a) In einem Geburtshaus kommt an 300 Tagen jeweils genau ein Kind zur Welt. Bestimme, wie viele dieser Tage ungefähr Jungentage sind.

<div class="ab-raum" style="--zeilen:3"></div>

b) In einer kleinen Klinik kommen jeden Tag 15 Kinder zur Welt, in einer großen 45. In welcher der beiden Kliniken gibt es im Laufe eines Jahres mehr Jungentage, oder sind es ungefähr gleich viele? Begründe.

<div class="ab-raum" style="--zeilen:4"></div>

<div class="ab-loesung" data-titel="Aufgabe 8" markdown="1">
a) Bei einem Kind beträgt der Anteil der Jungen entweder 0 % oder 100 %. Jeder Tag, an dem ein Junge geboren wird, ist also ein Jungentag. Das sind ungefähr $300\cdot 0{,}5=150$ Tage.

b) In der kleinen Klinik. Bei 15 Geburten schwankt der Anteil der Jungen stärker um 50 % als bei 45 Geburten, er liegt deshalb öfter über 60 %. Je mehr Geburten am Tag, desto seltener sind Jungentage. (Zum Vergleich: Eine genauere Rechnung ergibt ungefähr 55 Jungentage im Jahr in der kleinen und 25 in der großen Klinik.)
</div>
</section>

<section class="ab-aufgabe" markdown="1">
<h3>Abschlusscheck</h3>

Kreuze jeweils die richtige Antwort an.

<div data-ab-test="2,6,3,7,8" data-titel="Abschlusscheck"></div>
</section>
