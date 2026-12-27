# Verschollen im Zoll (Bauplan)

Stand 2026-12-26, Beispielpartie vom Autor bestätigt („Passt so“). Noch nicht gebaut. Kapitel `zoll`, Stufe 2 „Online-Shop“, erstes Kapitel der Stufe. Checks: MZE 01, 02, 04. Allgemeine Regeln: `../spiele-kapitelmuster.md`, `../deadstock-kapitelplan.md`. Vorbild für Aufbau und Code: `planspiele/deadstock-1/scanner/`.

**Idee:** Jedes bestellte Paar muss durch den Zoll und dann heil durch den Transport. Beschlagnahmte Paare sind endgültig weg, ihr Weg endet dort. Der Baum hat deshalb drei Enden: beschlagnahmt, beschädigt, heil.

## Bezeichnungen

| Zeichen | Bedeutung | Beispiel |
|---|---|---|
| `z`, `d = 1 − z` | beschlagnahmt, durch den Zoll gekommen | 0,30 und 0,70 |
| `b` | beschädigt, bezogen auf geladene Paare (Ast) | 0,20 |
| `e = d · b` | beschädigt, bezogen auf alle bestellten Paare (Pfadende) | 0,14 |
| `p = d · (1 − b)` | heil angekommen, bezogen auf alle bestellten | 0,56 |
| `V`, `EK` | Verkaufspreis, Einkaufspreis je Paar | 110 €, 45 € |
| `n0` | Testlieferung | 200 |
| `N`, `T = N · p` | richtige Bestellmenge, Vorbestellungen | 600, 336 |
| `M` | Paare im nächsten Drop | 1 000 |
| `k`, `c`, `h = (1 − k)(1 − c)` | Konkurrentin: beschlagnahmt, beschädigt (Ast), heil | 0,20, 0,10, 0,72 |
| `q` | neue Quote aus dem Angebot, ersetzt `b` oder `z` | 0,05 |
| `probe`, `probe · q` | Belegzahlen des Angebots | 240, 12 |
| `r`, `foto = M · p · r` | Anteil der Personen mit Foto, Zahl der Fotos | 0,35, 196 |
| `zus` | zusätzlich heil je bestelltem Paar durch das Angebot | 0,105 |

In Tipps und Rechenwegen: $Z$ „kommt durch den Zoll“, $B$ „kommt beschädigt an“, Pfadenden als $P(Z\cap B)$. Für den Ast „Ast von $Z$ zu $B$“ schreiben, nicht $P_Z(B)$: Bedingte Wahrscheinlichkeiten kommen erst im Prüfzentrum. Das Wort Erwartungswert kommt nicht vor.

## Wechselnde Fälle

| Merkmal | Möglichkeiten |
|---|---|
| `angabe` | `ast`: Die Spedition zählt („Von den Paaren, die sie lädt, kommen 20 % beschädigt an“). `ende`: Das eigene Lager zählt („Von allen Paaren, die wir bestellen, kommen 14 % beschädigt bei uns an“). |
| `angebot` | `transport`: neue Spediteurin, `b` sinkt auf `q`. `zoll`: Zollberaterin, `z` sinkt auf `q`. |

Damit Ast und Pfadende nicht wie ein Trick wirken, steht immer dabei, **wer zählt und wovon**: Die Spedition kennt nur geladene Paare, das Lager vergleicht mit der Bestellung. Die Bezugsgröße steht in beiden Fassungen gleich deutlich, kein Hinweis „Achtung“.

## Linke Spalte

Teil 1:
- **Zoll:** „Beschlagnahmt im Schnitt **30 %** aller bestellten Paare.“
- **Spedition** (`ast`) oder **Unser Lager** (`ende`): Satz wie oben.
- **Preise je Paar:** Einkauf 45 €, Verkauf 110 €, dazu, falls F4 danach fragt, beschädigt als Bastlerware 15 €. „Bezahlt wird jedes bestellte Paar, auch wenn es nicht ankommt.“
- **Testlieferung:** 200 Paare sind unterwegs.
- Notizblock.

Teil 2: Drop mit `M` bestellten Paaren, die bisherigen Quoten in derselben Form wie in Teil 1, Verkaufspreis, das Angebot mit den Belegzahlen (nicht mit der Quote, die fragt F5), Notizblock. Der Notizblock behält F2, weil `b` bzw. `e` weiter gebraucht wird. Das weicht vom Scanner ab, dort zeigt Teil 2 nur neue Notizen.

## Fragen

Acht Fragen, fünf kleine und drei große. Zwischen zwei großen steht immer eine kleine oder eine Entscheidung. Wortlaute vom Autor bestätigt; die mit * gekennzeichneten zweiten Fassungen sind neu formuliert, nur ihre Art war besprochen.

### Teil 1

**F1, klein, Fahrerin** (MZE 01, Einstieg), Einheit Paare
- „Ich lade nur, was der Zoll freigibt. Mit wie vielen Paaren rechne ich bei eurer Testlieferung?“
- `n0 · d` = 200 · 0,7 = **140**
- Tipp: Der Zoll nennt den Anteil, der beschlagnahmt wird. Gesucht ist der Rest.

**F2, klein, Versicherer**, Einheit %
- `ast` (MZE 01): „Ich zahle für Transportschäden. Wie viel Prozent aller Paare, die ihr bestellt, kommen beschädigt bei euch an?“ `d · b` = 0,7 · 0,2 = 0,14, also **14 %**. Tipp: Gesucht ist $P(Z\cap B)$, das Ende des Pfads. Entlang des Pfads wird multipliziert.
- `ende`* (MZE 02): „Ich zahle nur für Paare, die eure Spedition geladen hat. Wie viel Prozent davon kommen beschädigt an?“ `e : d` = 0,14 : 0,7 = 0,2, also **20 %**. Tipp: Gesucht ist der Ast von $Z$ zu $B$. Das Pfadende und der erste Ast sind bekannt.

**F3, groß, Konkurrentin** (MZE 02), Einheit %
- „Bei mir kommen 72 % aller bestellten Paare heil an. Dabei macht mein Spediteur 10 % der Paare kaputt, die er lädt. Wie viel Prozent nimmt mir also der Zoll weg?“
- `h : (1 − c)` = 0,72 : 0,9 = 0,8, also 1 − 0,8 = 0,2 = **20 %**
- Tipp: Heil heißt: durch den Zoll und dann nicht beschädigt. Das Pfadende kennst du, gesucht ist zuerst der Ast davor.

**F4, klein, Buchhalter** (daneben, leicht), Einheit €
- Fassung 1: „Was haben wir für die Paare bezahlt, die der Zoll aus der Testlieferung beschlagnahmt?“ `n0 · z · EK` = 200 · 0,3 · 45 = **2 700 €**
- Fassung 2*: „Die beschädigten Paare der Testlieferung verkaufe ich als Bastlerware, für 15 € das Paar. Wie viel kommt da herein?“ `n0 · e · Bastlerpreis` = 200 · 0,14 · 15 = **420 €**. Nur, wenn `n0 · e` ganz ist, sonst Fassung 1.

**Rat vor E1: Rico ruft an.**
- `ast`: „30 % weg, 20 % kaputt? Dann bestell einfach 50 % mehr, als du brauchst. Hab ich immer so gemacht.“
- `ende`: „30 % weg, 14 % kaputt? Dann bestell einfach 44 % mehr, …“
- Sein Wert: `T · (1 + z + b)` bzw. `T · (1 + z + e)`, im Beispiel 504 bzw. rund 484. Er rechnet die Verluste auf die Vorbestellungen statt auf die Bestellung.

### Entscheidung 1 (`bestellung`), Shop-Managerin

- Rede: „Der Vorverkauf ist vorbei: 336 Paare sind bezahlt. Jetzt müssen wir bestellen, und unterwegs geht wieder Ware verloren.“
- Auftrag: „Wie viele Paare bestellst du?“
- Ziel: „Im Schnitt sollen genau so viele Paare heil ankommen, wie vorbestellt sind.“
- Lösung: `T : p` = 336 : 0,56 = **600 Paare**
- **Runden:** entfällt. Gezogen wird `N`, `T` ergibt sich und ist krumm, die Lösung geht immer auf. Eine Eingabe mit Nachkommastellen ist kein Versuch: „Gesucht ist eine ganze Zahl.“ Eine Eingabe unter `T`: „So viele Paare sind schon vorbestellt.“, ebenfalls kein Versuch.
- **Wertung strenger als im Scanner:** sehr gut bis 1 %, brauchbar bis 5 % daneben. Bei 10 % bekämen Denkfehler Punkte.

### Lauf 1 (6 s)

Kartons laufen durch das Zolltor und in den Lkw zum Shop. Drei Stapel wachsen: beschlagnahmt, beschädigt, heil. Danach steht der Stapel heil neben den Vorbestellungen. Zähler: bestellt, durch den Zoll, heil, Vorbestellungen. Schlusssatz: alle bedient, „x Kunden gehen leer aus“ oder „x Paare bleiben übrig“.

Kein Zufall, es treten die Schnittwerte ein. Bei falscher Bestellung `x`: beschlagnahmt und heil auf ganze Paare runden, beschädigt ist der Rest, damit die Summe stimmt.

Bericht als Tabelle, Zeilen: deine Bestellung, richtige Bestellung, Rico. Spalten: bestellt, beschlagnahmt, beschädigt, heil, Unterschied zu den Vorbestellungen. Darunter die Rechnung. Beispiel: 600 ergibt 180, 84, 336. Ricos 504 ergibt 151, 71, 282, es fehlen 54.

Erkannte Fehler, je ein Satz:

| Eingabe | Satz |
|---|---|
| Ricos Wert | Die Verluste gehen von der Bestellung ab, nicht von den Vorbestellungen. |
| `T : (1 − z − b)`, 672 (`ast`) | Beschädigt werden nur Paare, die durch den Zoll kommen. Die Prozente beziehen sich auf Verschiedenes. |
| `T : (d · (1 − e))`, 558 (`ende`) | Der Anteil gilt schon für alle bestellten Paare, nicht nur für die geladenen. |
| `T : d`, 480 | Der Transport fehlt. |

### Ereignis

Eigener Bildschirm. Für den nächsten Drop sind `M` = 1 000 Paare bestellt.
- `transport`, neue Spediteurin: „Ich polstere jeden Karton. Zuletzt habe ich 240 Paare geladen, nur 12 kamen beschädigt an.“
- `zoll`*, Zollberaterin: „Mit meinen Papieren geht mehr durch. Zuletzt habe ich 300 Paare angemeldet, nur 45 wurden beschlagnahmt.“

### Teil 2

**F5, klein, Buchhalter** (daneben, leicht), Einheit %
- `transport`: „Wie viel Prozent ihrer Paare kamen beschädigt an?“ 12 : 240 = **5 %**
- `zoll`*: „Wie viel Prozent ihrer Paare wurden beschlagnahmt?“ 45 : 300 = **15 %**

**F6, groß, Influencerin** (MZE 01 und 02, drei Stufen), Einheit %
- „Ich brauche 196 Fotos von Leuten, die ihr Paar aus diesem Drop tragen. Jedes heile Paar geht an eine andere Person. Wie viel Prozent von ihnen müssen ein Foto posten, wenn ihr bei der alten Spedition bleibt?“ Bei `zoll`* endet die Frage mit „wenn beim Zoll alles so bleibt wie bisher?“
- `foto : (M · p)` = 196 : (1 000 · 0,56) = 196 : 560 = 0,35, also **35 %**
- Tipp: Der Baum bekommt eine dritte Stufe. Bestimme zuerst, wie viele Personen ein heiles Paar bekommen.

**F7, klein** (MZE 04)
- Fassung 1, Kundenservice, %: „Wie wahrscheinlich geht ein bestelltes Paar bisher unterwegs verloren, also beschlagnahmt oder beschädigt?“ `z + e` = 0,3 + 0,14 = 0,44, also **44 %**; auch `1 − p`.
- Fassung 2*, Buchhalter, €: „Wie viel Umsatz entgeht uns bei diesem Drop bisher, weil Paare beschlagnahmt werden oder beschädigt ankommen?“ `M · (1 − p) · V` = 1 000 · 0,44 · 110 = **48 400 €**. In Teil 2 gibt es keine Bastlerware, deshalb den Preis links weglassen.
- Tipp: Es zählen zwei Pfadenden, oder du nimmst das Gegenereignis.

**F8, groß, Fahrerin** (MZE 01, drei Stufen), Einheit %
- „Fahren wir doch durch die Schweiz! Dann geht es zweimal durch den Zoll, und jedes Mal werden 30 % beschlagnahmt. Wie viel Prozent der Paare kämen mit unserer alten Spedition heil an?“
- `d · d · (1 − b)` = 0,7 · 0,7 · 0,8 = 0,392, also **39,2 %**
- Tipp: Ein Paar muss dreimal Glück haben. Zeichne den Pfad mit drei Ästen.

Prozentfragen: auf ganze Prozent gerundet genügt (Toleranz 0,6), bei F8 eine Nachkommastelle (Toleranz 0,15). Bei F2 `ast` und F7 Toleranz 0,6 ebenso, der genaue Wert wird angezeigt. Dezimalzahl statt Prozent und halbe Paare zählen wie im Scanner nicht als Fehlversuch.

Nach dem Anteil heiler Paare fragt vor E1 niemand, nach der Differenz durch das Angebot vor E2 niemand. Das wäre jeweils die halbe Entscheidung.

### Entscheidung 2 (`aufpreis`)

- Rede: „Mein Aufpreis gilt für jedes bestellte Paar, auch für beschlagnahmte. Jedes Paar, das zusätzlich heil ankommt, verkauft ihr für 110 €.“ Bei `zoll` „auch wenn es trotzdem beschlagnahmt wird“.
- Auftrag: „Wie viel Aufpreis je bestelltem Paar zahlst du höchstens?“
- Ziel: „Der höchste Aufpreis, bei dem du im Schnitt nichts verlierst.“
- Lösung: `transport`: `d · (b − q) · V` = 0,7 · 0,15 · 110 = **11,55 €**. `zoll`: `(z − q) · (1 − b) · V` = 0,15 · 0,8 · 110 = **13,20 €**.
- Die Anbieterin nennt keinen Preis, kein Umschlag, kein Rat davor.
- Wertung wie im Scanner: sehr gut bis 2 %, brauchbar bis 10 %.
- Sperre ohne Versuch: Betrag unter 0 oder über `V`.

### Lauf 2 (6 s)

Alte und neue Lösung laufen untereinander als zwei Wege mit denselben `M` Paaren, rechts die heilen Stapel (560 gegen 665). Danach zwei Balken: Aufpreis für alle `M` Paare gegen den zusätzlichen Erlös (105 · 110 € = 11 550 €). Bericht: Tabelle mit den Zeilen bisher und mit Angebot (beschlagnahmt, beschädigt, heil), dazu dein Aufpreis und der richtige Aufpreis, je Paar und gesamt.

Erkannte Fehler: `(b − q) · V` = 16,50 € (Zoll vergessen: Nur Paare, die durchkommen, werden überhaupt transportiert), bei `zoll` `(z − q) · V` = 16,50 € (auch von den zusätzlichen Paaren gehen welche kaputt), `(e − q) · V` = 9,90 € bei `ende` und `transport` (Pfadende mit Ast verglichen), `(z − q) · (1 − e) · V` = 14,19 € bei `ende` und `zoll` (Pfadende als Ast benutzt), `zus · V · M` (Betrag für alle Paare statt je Paar; über `V`, also durch die Sperre abgefangen).

## Punkte

Höchstens 5 · 50 + 3 · 100 + 2 · 100 = **750**, schlechtester Durchgang −550.

## Ziehung

Zahlenbereiche:

| | Nova Lite | Wave Pro | Onyx High |
|---|---|---|---|
| `V` in € | 40, 45, 50, 55, 60 | 90, 100, 110, 120, 130 | 250, 280, 300, 320, 350, 400 |
| `EK` in € | 15, 20, 25 | 40, 45, 50, 55 | 120, 140, 150, 160 |
| Bastlerpreis in € (Vorschlag) | 5, 8 | 12, 15, 20 | 40, 50, 60 |
| `N` | 1 000 bis 3 000, Schritt 50 | 400 bis 1 200, Schritt 20 | 150 bis 600, Schritt 10 |
| `n0` | 400, 500, 600 | 200, 300 | 100, 200 |
| `M` | 2 000, 3 000, 4 000, 5 000 | 1 000, 1 200, 1 500, 2 000 | 400, 500, 600, 800, 1 000 |

Für alle: `z` 15 bis 40 %, `b` 10 bis 30 %, beide in Fünferschritten oder beide gerade; `k` 10 bis 35 % und `c` 5 bis 20 % in Fünferschritten; `q` bei `transport` 2, 3, 4, 5, 6, 8, 10 %, bei `zoll` 5, 8, 10, 12, 15, 20 %; `r` 15 bis 45 % in Fünferschritten oder 60 %; `probe` 120, 150, 160, 180, 240, 250, 300, 320, 350, 400, 450.

Ablauf: **zuerst die zulässigen Paare (`z`, `b`) bestimmen und gleichverteilt eines wählen**, dann die übrigen Zahlen bis zu 400-mal ziehen, danach ein neues Paar. Wird alles auf einmal gezogen und verworfen, überwiegen wenige Paare. In der Prüfung brauchte eine Partie höchstens rund 15 000 Versuche.

Bedingungen:

1. **Quoten:** `z ≠ b`, `z ≠ e`, `e` hat höchstens drei Nachkommastellen.
2. **E1:** Mehr als 6 % neben der Lösung liegen Ricos Wert, `T · (2 − p)` (Verlust aufgeschlagen), `T : d`, das Doppelte und das Anderthalbfache von `T`, dazu `T : (1 − z − b)` bei `ast` und `T : (d · (1 − e))` bei `ende`. Es bleiben 39 Paare (`z`, `b`) bei `ast` und 25 bei `ende`.
3. **Ganze Paare:** `N · d`, `N · e`, `T`, `n0 · d`, `M · d`, `M · e`, `M · zus`; bei `transport` auch `M · d · q`, bei `zoll` `M · q` und `M · (1 − q) · b`. `T` ist kein Vielfaches von 10.
4. **F3:** `k ≠ z`, `k ≠ c`, `c ≠ b`, `h ≠ p`, `h` höchstens drei Nachkommastellen. `k` liegt mindestens 1 Prozentpunkt neben `1 − h − c` und mindestens 2 neben `1 − h`.
5. **Angebot:** Verbesserung mindestens 8 Prozentpunkte, `probe · q` ganz und mindestens 4.
6. **E2:** Mehr als 12 % neben der Lösung liegen bei `transport` `b − q`, `p · (b − q)`, `b`, `e`, `d · q` und bei `ende` auch `|e − q|`; bei `zoll` `z − q`, `z`, `p · (z − q)`, `z · (1 − b)` (jeweils mal `V`). Damit liegt der Ast vor dem Transport immer deutlich unter 1.
7. **Ausnahme:** `(z − q) · (1 − e)` bei `ende` und `zoll` muss nur mehr als 3 % daneben liegen. Der Fehler wird damit nie sehr gut, manchmal brauchbar. Mit 12 % blieben nur 7 bis 9 Paare (`z`, `b`) übrig, und ein fester Faktor brächte bei E1 im Mittel rund 70 Punkte.
8. **F6:** `foto` ganz, `r` mindestens 3 Prozentpunkte neben `foto : M`, `r` ungleich `z`, `b`, `q`; `foto` ungleich `M · d`, `M · e`, `M · z`, `T`, `probe`.
9. **F8:** `d · d · (1 − b)` klar neben `p` (mehr als 5 %), `e` und `1 − 2z − b` (je mindestens 1 Prozentpunkt).

Geprüft in Python mit exakten Brüchen, 250 Partien je Sneaker und Fall, mindestens 249 verschiedene Zahlensätze. Die Bestellung ist das 1,60- bis 2,38-Fache der Vorbestellungen. Der beste feste Faktor, den niemand kennt, bringt bei E1 im Mittel 26 bis 43 von 100 Punkten, der beste feste Anteil am Verkaufspreis bei E2 11 bis 28. Vorbestellungen: Nova Lite 432 bis 1 872, Wave Pro 168 bis 714, Onyx High 63 bis 357. Aufpreise: 2,24 bis 15,96 €, 5,04 bis 34,12 €, 15,68 bis 106,40 €. Beim Bauen mit `pruefe_logik.js` und `pruefe_logik.py` an der echten Ziehung wiederholen.

## Werkzeuge

Baumblatt in strenger Fassung und Taschenrechner. Eine Tafel gibt es hier nicht. Keine Frage verlangt den Baum.

**Strenges Blatt:**
- **Ergänzt nichts:** keine Gegenwahrscheinlichkeiten, Produkte oder Summen.
- **Rechnet Terme aus:** In jedem Feld darf `1-0,3`, `0,7*0,2` oder `0,14/0,7` stehen. So kostet das Blatt vermutlich kaum Zeit; gemessen ist das nicht, bei der Sichtung darauf achten.
- **Jeder gültige Eintrag lässt sich mit einem Klick** in das zuletzt benutzte Feld übernehmen, der Term bleibt dabei änderbar.
- **Meldet nur Widersprüche:** Äste an einem Knoten ergeben zusammen nicht 1 (erst, wenn beide eingetragen sind), Pfadende passt nicht zum Produkt seiner Äste (erst, wenn alle drei eingetragen sind, Toleranz für gerundete Einträge 0,0005), Zahl außerhalb von 0 bis 1.
- **Zwei leere Bäume** „Baum 1“ und „Baum 2“ zum Umschalten, etwa für die Konkurrentin oder für bisher und Angebot. Neutral benannt, damit sie keinen Ansatz verraten. Einträge bleiben das ganze Kapitel erhalten, „leeren“ gilt nur für den gezeigten Baum.
- **Hinweiszeile:** „Hier steht nur, was du einträgst. Rechnungen wie 0,7*0,2 sind erlaubt.“

## Nötig an gemeinsamen Dateien

Vor dem Bauen mit `absender` abgleichen, beide Kapitel der Stufe brauchen dasselbe.

| Datei | Änderung |
|---|---|
| `deadstock-gemeinsam/ware.js` | Liste `ONLINESHOP` mit Nova Lite, Wave Pro, Onyx High. Vorschlag für die `key`: `novalite`, `wavepro`, `onyxhigh`; danach unveränderlich, in beiden Kapiteln gleich. |
| `deadstock-gemeinsam/blatt.js` | 1. Beschriftungen als Angabe statt fest `F`, `A`, Quellen. 2. Schalter `streng`. 3. Neue Form für den gekürzten Baum: erste Stufe zwei Äste, zweite Stufe nur hinter „durch den Zoll“, drei Pfadenden; Pfadenden sind hier Eingabefelder, bisher nur Anzeige. 4. Mehrere Bäume derselben Form mit getrennten Einträgen. 5. Hinweiszeile als Angabe. Der Scanner muss danach unverändert laufen. |
| `deadstock-gemeinsam/pruefe_blatt.js` | strenge Fassung: ergänzt nie etwas, Terme, die drei Widersprüche, gekürzter Baum |
| `deadstock-gemeinsam/bilder.js` | drei Sneaker (`MODELLE`), Kulisse und Auswahlkarte der Stufe Online-Shop, Zolltor, Lkw, Kartons für die Läufe; Personen: Fahrerin, Konkurrentin, Shop-Managerin, neue Spediteurin, Zollberaterin, Influencerin, Kundenservice. Versicherer, Buchhalter und Rico gibt es schon. |
| `deadstock-gemeinsam/deadstock.css` | bleibt, dazu eigene Farben der Stufe Online-Shop, danach geladen |
| `deadstock-1/plan.js` | bei `zoll` `folgt: true` streichen |
| `planspiele/index.html`, `deadstock-1/README.md` | nachziehen, neue `zoll/README.md` nach dem Muster des Scanners |

Look: Streetwear, Shop im Handy, Zollhalle mit Kartons und Klebeband. Keine Marktstände, Lichterketten oder Abendhimmel.

`ablauf`: `[0, 1, 2, 3, bestellung, 4, 5, 6, 7, aufpreis]`, Teil 2 beginnt bei Index 4.

## Offen

- Zeitbedarf des strengen Blatts, erst bei der Sichtung oder mit Lernenden zu klären.
- Wortlaute mit * hat der Autor nicht einzeln gesehen, bei der Sichtung mitprüfen.
- Bastlerpreise sind nicht mitgeprüft; sie gehen nur in F4, Fassung 2 ein.
