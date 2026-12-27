# Eigenbau (Velotec: Gründerjahre, Stufe „Betrieb“)

Letztes Kapitel des Spiels nach `docs/plattform/spiele-kapitelmuster.md`, gebaut am 2026-12-24, gesichtet und überarbeitet am 2026-12-25 (Kulisse, Diagramm, Funktionsrechner, leichte Zwischenfrage, Texte), zweite Sichtung offen. Läuft auf dem Baustein `../../kapitel-baustein/`. Startseite, Schlösser und Punktestand kommen aus dem Spiel (`../README.md`). `index.html` startet auch per Doppelklick.

Checks: Parameter ökonomischer Funktionen bestimmen und beurteilen, Kostenkennzahlen mit Parameter.

## Ablauf

1. Anhänger wählen (Haubentaucher, Siebenschläfer, Barista, wie im Patent).
2. **Großauftrag:** Eine Handelskette nimmt zwölf Wochen lang jede Woche `x0` Stück zu einem festen Preis ab. Das Aluminium steckt als Parameter $a$ in $K_a(x)=Ax^3-bx^2+(l+a)x+d$. Fünf Fragen: Einstieg (Mehrkosten, Gesamtkosten oder Ablesen), Ergebnis oder Stückkosten, Betriebsminimum (hängt nicht von $a$ ab) oder Grenzkosten, Aluminiumpreis zur gewinnmaximalen Stückzahl `x0`, Aluminiumpreis ohne Gewinn und Verlust.
3. Ein Auftragsfertiger bietet an einzuspringen. **Entscheidung 1:** Bis zu welchem Aluminiumpreis baut Velotec selbst? Lauf über zwölf Wochen.
4. Das Aluminium bekommt einen Festpreis (zwei Fragen: eine leichte zu Gesamtkosten oder zu einer Stückzahl aus vorgegebenen Kosten, dann die kurzfristige Preisuntergrenze heute). Dann bietet ein Konkurrent mit: Die Handelskette vergibt einen Jahresauftrag, wenn Material und Lohn je Stück im günstigsten Fall höchstens `P` betragen. Ein Umbau vergrößert $t$ in $K_t(x)=Ax^3-tx^2+cx+d$. Zwei Fragen: Kennzahl für ein bestimmtes $t$, dann $t$ aus einer Bedingung.
5. **Entscheidung 2:** Auf welchen Wert von $t$ wird umgebaut, oder gar nicht?
6. Bilanz.

Fälle, 6 je Anhänger:

| Merkmal | Werte |
|---|---|
| `halle` | `bleibt`: Die festen Kosten laufen weiter, wenn der Auftragsfertiger baut; `weg`: Sie entfallen in dieser Woche |
| `umbau` | `lohnt` (zwei von drei Partien), `zuteuer`: Der nötige Umbau kostet mehr, als der Auftrag bringt; `unnoetig`: Die Vorgabe ist schon heute erfüllt |

**Aussage:** Beim Vergleich mit dem Auftragsfertiger zählen nur die Kosten, die wirklich entfallen. Beim Umbau zählt nicht der tiefste Wert, sondern was übrig bleibt.

Die Handelskette ersetzt im Jahresauftrag Material und Lohn und zahlt den Rest pauschal. Deshalb bringt ein Umbau über die Vorgabe hinaus nichts, und der beste Wert von $t$ ist die Grenze selbst oder der heutige Wert.

## Wertung

| | sehr gut (100) | brauchbar (50) |
|---|---|---|
| Entscheidung 1 | alle zwölf Wochen richtig | eine oder zwei Wochen falsch |
| Entscheidung 2, lohnt sich | Auftrag bekommen, mindestens 90 % des besten Ergebnisses | mindestens die Hälfte, oder die richtige Grenze abgerundet (dann fehlen wenige Cent) |
| Entscheidung 2, sonst | kein Umbau | entfällt |

Fragen wie im Baustein (sechs kleine, drei große), höchstens 800 Punkte. Die nächsten Wochenpreise liegen 1,5 bis 3 % neben der besten Grenze, auf ganze Euro gerundet genügt also.

Punkte ohne Rechnung im Mittel: mittlere Kurve im Diagramm als Grenze 0 bis 1, Mitte der Aluminiumpreise aus den Fragen etwa 40, feste Kosten falsch behandelt 0, Aluminiumpreis ohne Verlust 0; größter Umbau 0, Mitte zwischen heute und größtem Umbau 12 bis 20 (wenn er sich lohnt), nie umbauen 33 (mit der Ziehung im Spiel).

## Zahlen

Gerechnet wird je Woche, im Patent je Quartal. Die Bereiche stehen deshalb hier (`BEREICH` in `logik.js`), Namen und Texte der Anhänger in `../../velotec-gemeinsam/kosten.js` (`BETRIEB`). Die Ziehung verwirft, bis alles gilt, vor allem:

- Lohn und übriges Material sind je Stück immer positiv, auch nach dem größten Umbau. Darum steht vor $x$ die Summe $(l+a)$ und nicht $a$ allein: Sonst kostete ein Anhänger insgesamt weniger als sein Aluminium.
- Die Kosten steigen für jeden vorkommenden Wert von $a$ und $t$ überall.
- Naheliegende falsche Grenzen (feste Kosten falsch behandelt, Eigenbau ohne Verlust, gewinnmaximale Stückzahl, Preis des Auftragsfertigers) entscheiden mindestens drei Wochen falsch. Der Bericht erkennt sie.
- Die Werte von $t$ aus den Fragen und im Diagramm liegen mindestens 3 % neben der gesuchten Grenze.

## Rechner

Grundsatz des Autors (2026-12-25): Der Rechner **wertet aus**, Ansatz und Gleichung liegen bei den Lernenden. Der Funktionsrechner (`funktionsrechner` in `../../velotec-gemeinsam/werkzeug.js`) kennt $K_a$, $K_a'$, $k_a$ und $k_{v,a}$ (beim Umbau mit $t$):

- $x$ und Parameter eingetragen: Er nennt den Funktionswert.
- Nur eines von beiden eingetragen: Er zeigt den Term, der übrig bleibt, etwa $K_a'(39)=370{,}75+a$ oder $k_{v,16}(x)=0{,}25x^2-16x+584$.
- Rückwärts rechnet er nicht. Die Bedingung stellt man selbst auf und gibt die Koeffizienten in den Gleichungslöser ein (links bis Grad 3, rechts eine Zahl; das $x$ dort steht für die gesuchte Größe, auch für $a$ oder $t$).

Für Entscheidung 2 gibt es keinen fertigen Weg: Den Tiefpunkt $c-\frac{t^2}{4A}$ stellt man selbst auf.

## Dateien und Prüfen

- `logik.js`, `index.html`: Logik und Oberfläche
- `pruefe_logik.js`: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json [modell]`, 150 Partien je Fall und Anhänger
- `pruefe_logik.py`: `python pruefe_logik.py zahlen.json` rechnet alle Sollwerte unabhängig nach
- Oberfläche, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/velotec-1/eigenbau`

Einzelne Stelle: `?seed=7&wahl=taucher&halle=weg&umbau=lohnt#schritt=5`, Schritt 0 bis 13.
