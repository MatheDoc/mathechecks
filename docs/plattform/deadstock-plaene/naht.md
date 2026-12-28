# Kapitelplan „Die krumme Naht“ (Deadstock, Stufe Prüfzentrum)

Stand 2026-12-26. Der Autor hat die Beispielpartie im Chat bestätigt („Passt, Plan schreiben“). Was darüber hinausgeht, steht unter „Vom Autor noch nicht gesehen“. Rahmen: `../deadstock-kapitelplan.md`, `../spiele-kapitelmuster.md`. Vorbild für Code und Wertung: `planspiele/deadstock-1/scanner/`.

`key` `naht`, letztes Kapitel des Spiels. Checks BW 02, 04, 05, 06. Sneaker: Turbo Max, Viper High, Aloha Low (`Ware.PRUEFZENTRUM`).

**Idee:** Seit dem Ärger mit dem Kaufhaus geht jedes Paar ins Labor. Das ist sicher, aber teuer. Eine Liste verdächtiger Paare könnte Laborkosten sparen. Im Mittelpunkt steht die Vier-Felder-Tafel, im Scanner-Kapitel war es der Baum.

**Seit 2026-12-29 acht Fragen (4 + 4):** Die Laborkosten für alle Paare (unten Frage 1) werden nicht mehr eigens gefragt, alle anderen rücken um eins vor. Höchstens 750 Punkte. Es gilt die README des Kapitels.

## Bezeichnungen

F gefälscht, K krumme Naht, Ü Übergröße, S Ersatzsenkel fehlen.

| Größe | Bedeutung | Beispiel |
|---|---|---|
| `N` | Paare der ersten Lieferung | 1 000 |
| `c` | Labor je Paar | 18 € |
| `S` | Schaden je verkaufter Fälschung | 240 € |
| `f` | P(F), in beiden Teilen gleich | 10 % |
| `k` | P(K), Anteil der Liste an der Lieferung | 20 % |
| `q` | P_F(K) | 80 %, bei wertloser Liste `q = k` |
| `M` | Paare für die Basketball-Liga | 2 000 |
| `u` | P(Ü) | 15 % |
| `e` | P_F̄(Ü), Übergröße bei echten Paaren | 12 %, bei gleicher Verteilung `e = u` |
| `s` | P(S), unabhängig von F | 30 % (gegeben ist `f·s` = 3 %) |

## Wechselnde Fälle

| Merkmal | Möglichkeiten |
|---|---|
| `liste` | `nuetzlich`: Naht hängt mit Fälschungen zusammen; `wertlos`: unabhängig, Lösung 0 € |
| `groesse` | `mehr`: Fälschungen haben öfter Übergröße; `gleich`: unabhängig, der Rat des Großhändlers stimmt |

Alle vier Kombinationen kommen vor. Dieselben Angaben stehen in jedem Fall links, nur die Zahlen unterscheiden sich. Kein Text darf den Fall verraten.

## Ablauf

`[0, 1, 2, 3, 4, liste, 5, 6, 7, 8, uebergroesse]`. Der Anrufer meldet sich vor Frage 3 (Index 2), sein Rat kommt vor Entscheidung 1, der Trainer vor Frage 6 (Index 5), der Großhändler vor Entscheidung 2. Neue Lage immer erst allein zeigen, dann links ablegen.

### Links, Teil 1

- **Lieferung:** `N` Paare, laut Stichproben `f` gefälscht.
- **Labor:** `c` je Paar, erkennt jede Fälschung. Jede verkaufte Fälschung kostet `S` (Geld zurück, Porto, Ärger).
- **Die Liste** (erst nach dem Anruf): Darauf stehen `N·k` der `N` Paare, alle mit krummer Naht. Das Labor hat früher gefundene Fälschungen aufgeschnitten: `q` hatten eine krumme Naht. Selbst nachsehen geht nicht, dafür muss die Sohle heraus und das Paar ist unverkäuflich.
- Notizblock.

**Anrufer (Meldung):** „Ich habe die Schuhe verpackt. Bei manchen ist die Naht unter der Sohle krumm, und ich habe mir diese Paare notiert. Die Liste könnt ihr kaufen.“

### Fragen, Teil 1

| Nr. | Art | Person | Frage | Lösung (Beispiel) |
|---|---|---|---|---|
| 1 | klein | Buchhalter | „Im Moment geht jedes Paar ins Labor. Was kostet uns das bei dieser Lieferung?“ | `N·c` = 18 000 € |
| 2 | klein | Verkäuferin | „Und wenn wir uns das Labor sparen und alles sofort verkaufen? Was kosten uns dann die Fälschungen?“ | `N·f·S` = 24 000 € |
| 3a | klein | Laborchefin | „Wie viele Fälschungen stehen dann wohl auf seiner Liste?“ | `N·f·q` = 80 Paare |
| 3b | klein | Anwältin | „Auf der Liste stehen auch echte Paare. Wie viele sind es wohl?“ | `N·k − N·f·q` = 120 Paare |
| 4 | groß | Sammlerin | „Mein Paar ist nachweislich echt, und trotzdem ist die Naht krumm! Bei wie viel Prozent der echten Paare kommt das vor?“ | (200 − 80) : 900 ≈ 13 % |
| 5 | klein | Lagerchefin | „Vielleicht hat er nie einen Schuh gesehen und die 200 Paare blind ausgelost. Wie viele Fälschungen stünden dann im Schnitt auf der Liste?“ | `N·k·f` = 20 Paare |

Fragen 1 und 2 wechseln nicht: Sie bauen das Muster für Entscheidung 1 auf. Nach Fälschungen, die nicht auf der Liste stehen, fragt niemand, das wäre die halbe Entscheidung. Frage 5 erklärt die Unabhängigkeit in Alltagssprache: Eine wertlose Liste enthält so viele Fälschungen wie eine ausgeloste.

Tipps:

1. Jedes Paar der Lieferung kostet denselben Betrag.
2. Bestimme zuerst, wie viele Fälschungen in der Lieferung stecken.
3. 3a: Gesucht sind Paare, die gefälscht sind und eine krumme Naht haben. Der Anteil aus dem Labor gilt nur für die Fälschungen. 3b zusätzlich: Alles andere auf der Liste ist echt.
4. Gesucht ist $P_{\overline{F}}(K)$. Das Ganze sind nur die echten Paare. Trage die Anzahlen in die Vier-Felder-Tafel ein.
5. Beim Auslosen sind Naht und Echtheit stochastisch unabhängig: Auf der Liste ist der Anteil der Fälschungen so groß wie in der ganzen Lieferung.

### Entscheidung 1 (`liste`)

**Rat des Anrufers, immer falsch:** „Ihr prüft nur noch die 200 Paare auf der Liste und spart 800-mal das Labor. Das sind 14 400 €. So viel ist sie wert!“ → `(N − N·k)·c`

**Laborchefin:** „Mit der Liste würden wir nur noch die Paare prüfen, die darauf stehen. Alle anderen verkaufst du ungeprüft. Ohne Liste prüfen wir weiter alle.“

**Auftrag:** Wie viel ist dir die Liste höchstens wert?
**Ziel:** der höchste Preis, bei dem du mit Liste nicht schlechter dastehst als ohne. Nützt sie dir nichts, trage 0 ein.

- ohne Liste: `N·c`
- mit Liste: `N·k·c + N·f·(1−q)·S`
- Lösung: `max(0, ohne − mit)`, im Beispiel 18 000 − (3 600 + 4 800) = **9 600 €**
- wertlos (`q = 20 %`): 3 600 + 80 · 240 = 22 800 €, mehr als 18 000 €, also **0 €**

**Eingabe:** negativ wird abgewiesen („Trage einen Betrag ab 0 ein.“), ebenso mehr als `N·c` („So viel kostet nicht einmal das Labor für alle Paare.“). Beides zählt nicht als Versuch.

**Wertung:** `nuetzlich`: höchstens 2 % neben der Lösung sehr gut, höchstens 10 % brauchbar, sonst daneben. `wertlos`: nur genau 0 € ist sehr gut, alles andere daneben.

**Gründe im Bericht**, wenn der Betrag einem dieser Fehler entspricht:

| Betrag | Beispiel | Rückmeldung |
|---|---|---|
| `(N − N·k)·c` | 14 400 € | Die Fälschungen, die nicht auf der Liste stehen, sind vergessen. |
| `N·c − N·f·(1−q)·S` | 13 200 € | Auch die Paare auf der Liste müssen ins Labor. |
| `N·f·S − mit` | 15 600 € | Mit dem ungeprüften Verkauf verglichen. Ohne Liste würdest du aber alle prüfen, das ist günstiger. |
| `N·f·q·S` | 19 200 € | Die Fälschungen auf der Liste hätte das Labor auch ohne Liste gefunden. |
| 0 bei `nuetzlich` | | Die Liste hätte Kosten gespart. |

Bei `wertlos` und einem Betrag über 0: „Die Paare, die nicht auf der Liste stehen, sind genauso oft gefälscht wie alle anderen. Du müsstest sie weiter prüfen, also hilft die Liste nicht.“

**Lauf 1 (6 s):** Paare von der Liste laufen ins Labor, die anderen in den Verkauf. Dort tauchen die übersehenen Fälschungen auf. Daneben wachsen zwei Balken: Kosten ohne Liste; Kosten mit Liste aus Labor, Schaden und dem genannten Preis. Zähler: im Labor, ungeprüft verkauft, übersehene Fälschungen, Unterschied. Der Lauf zeigt immer, was mit Liste geschähe; bei 0 € und wertloser Liste sagt der Schlusssatz, dass sie im Müll landet und weiter alle Paare geprüft werden.

**Bericht 1:** Tabelle mit Zeilen „ohne Liste“ und „mit Liste“, Spalten Labor, übersehene Fälschungen, Liste (dein Preis), zusammen. Darunter die Vier-Felder-Tafel zu F und K und die Rechnung. Einen Preis des Anrufers gibt es nicht, gerechnet wird mit dem genannten Höchstpreis.

### Ereignis und links, Teil 2

**Trainer der Basketball-Liga:** „Wir nehmen 2 000 Paare. Jedes ist schon einer Person in ihrer Größe zugeteilt. Ist eins gefälscht, brauchen wir Ersatz in derselben Größe!“

- **Lieferung an die Liga:** `M` Paare aus derselben Quelle, wieder `f` gefälscht. Alle gehen ins Labor. Der Ersatz muss bestellt werden, bevor das Labor fertig ist. Es gelten die Anteile aus den Stichproben.
- **Größe:** `u` aller Paare haben Übergröße, bei den echten Paaren sind es `e`.
- **Ersatzsenkel:** `f·s` aller Paare sind gefälscht und ohne Ersatzsenkel. Fehlende Senkel kommen bei echten und gefälschten Paaren gleich oft vor.
- **Naht wie bisher:** `k` aller Paare krumm, bei Fälschungen `q`.
- Notizblock, nur Teil 2.

Die Liste ist nicht mehr zu haben, der Anrufer ist verschwunden. Das gehört in einen Halbsatz des Berichts oder der Meldung.

### Fragen, Teil 2

| Nr. | Art | Person | Frage | Lösung (Beispiel) |
|---|---|---|---|---|
| 6a | klein | Trainer | „Wie viele von uns müssen auf ein Ersatzpaar warten?“ | `M·f` = 200 Paare |
| 6b | klein | Lagerchefin | „Die Übergrößen kommen in ein eigenes Regal. Wie viele Paare haben keine Übergröße?“ | `M·(1−u)` = 1 700 Paare |
| 7 | groß | Lagerchefin | „Ich muss Ersatzsenkel nachbestellen. Bei wie viel Prozent aller Paare fehlen sie?“ | 0,03 : 0,1 = 30 % |
| 8a | klein | Verkäuferin | „Wie viele Paare sind echt und haben Ersatzsenkel? Die gehen sofort raus.“ | `M·(1−f)·(1−s)` = 1 260 Paare |
| 8b | klein | Verkäuferin | „Wie viele Paare sind echt, aber ohne Ersatzsenkel? Denen lege ich welche bei.“ | `M·(1−f)·s` = 540 Paare |
| 9 | groß | Trainer | „Bei einem Paar hat sich die Sohle gelöst, und die Naht ist krumm! Wie wahrscheinlich ist es gefälscht?“ | 0,08 : 0,2 = 40 %, bei `wertlos` 10 % |

Keine Frage verbindet Größe und Echtheit: Jeder Wert aus dieser Tafel ließe nur noch eine Subtraktion übrig.

Tipps:

6. 6a: Warten muss, wem ein gefälschtes Paar zugeteilt ist. 6b: Gesucht ist das Gegenteil von Übergröße.
7. Die Merkmale sind stochastisch unabhängig: Der Anteil ohne Senkel ist bei den Fälschungen derselbe wie bei allen Paaren. Am Baum ist der Pfad gegeben, gesucht ist der zweite Ast.
8. Bei echten Paaren fehlen die Senkel genauso oft wie bei allen. Multipliziere entlang des Pfades.
9. Gesucht ist $P_K(F)$. Das Ganze sind nur die Paare mit krummer Naht.

### Entscheidung 2 (`uebergroesse`)

**Rat des Großhändlers** (Chef vom Großhandel Nord, schon vorhanden): „15 % aller Paare haben Übergröße, also auch 15 % eurer 200 Fälschungen. Ich schicke euch 30.“ → `M·f·u`. Der Rat stimmt bei `gleich` und ist bei `mehr` falsch. Das ist so gewollt.

**Auftrag:** Wie viele Ersatzpaare in Übergröße bestellst du?
**Ziel:** genau so viele, wie du brauchst. Zu wenige: Leute ohne Schuhe. Zu viele: Du bleibst auf Riesenschuhen sitzen.

Lösung: `M·u − M·(1−f)·e`, im Beispiel 300 − 216 = **84 Paare**, bei `gleich` 300 − 270 = 30 Paare.

| Paare | gefälscht | echt | Summe |
|---|---|---|---|
| Übergröße | **84** | 216 | 300 |
| andere Größe | 116 | 1 584 | 1 700 |
| Summe | 200 | 1 800 | 2 000 |

**Eingabe:** ganze Zahl ab 0, höchstens `M·f` („So viele Fälschungen gibt es gar nicht.“).

**Wertung:** höchstens 2 % daneben sehr gut, höchstens 10 % oder ein Paar daneben brauchbar, sonst daneben.

**Gründe im Bericht:** `M·f·u` (30): „Bei echten Paaren ist Übergröße seltener als insgesamt, bei Fälschungen also häufiger.“ `M·f·e` (24): „Die 12 % gelten für echte Paare, nicht für Fälschungen.“ `M·f`: „Nicht jede Fälschung hat Übergröße.“ Bei `gleich` und richtiger Zahl: „Der Großhändler hatte recht: Echte und gefälschte Paare haben gleich oft Übergröße.“

**Lauf 2 (6 s):** Das Labor sortiert die Fälschungen aus, sie stapeln sich nach Größe. Dann werden die bestellten Ersatzkartons in Übergröße verteilt. Übrig bleiben leere Plätze oder Riesenschuhe. Zähler: geprüft, Fälschungen, davon Übergröße, übrig oder fehlend. **Bericht 2:** die Tafel mit markiertem Feld, daneben eigene Bestellung und Rat des Großhändlers.

In beiden Läufen treten die berechneten Anzahlen genau ein, wie im Scanner-Kapitel.

## Zahlenbereiche

| | `N` | `c` in € | `S` in € | `M` |
|---|---|---|---|---|
| Turbo Max | 1 000, 2 000 | 14, 15, 16, 18, 20, 24 | 220, 240, 250, 260, 280 | 2 000, 3 000, 4 000 |
| Viper High | 400, 500, 600 | 40, 45, 50, 60, 70 | 640, 660, 700, 750, 800 | 1 000, 1 500, 2 000 |
| Aloha Low | 200, 300, 400, 500 | 120, 140, 150, 160, 180, 200 | 2 100, 2 200, 2 400, 2 500 | 600, 800, 1 000 |

| Anteil | Werte in % |
|---|---|
| `f` | 5, 6, 8, 10, 12, 15 |
| `k` | 15, 20, 25, 30 |
| `q` (`nuetzlich`) | 60, 70, 75, 80, 85, 90 |
| `u` | 10, 12, 15, 20 |
| `e` (`mehr`) | 4, 5, 6, 8, 10, 12, 15, dabei `e < u` |
| `s` | 20, 25, 30, 35, 40 |

## Bedingungen der Ziehung

„Klar daneben“ heißt: mehr als 12 % der Lösung entfernt.

**Teil 1**

- `N·f`, `N·k`, `N·f·q` ganzzahlig; mindestens zwei Fälschungen auf der Liste und zwei daneben, mindestens ein echtes Paar auf der Liste.
- **Ungeprüft verkaufen kostet mindestens 15 % mehr als alles prüfen:** `N·f·S > 1,15·N·c`. Sonst wäre die Liste auch bei Unabhängigkeit etwas wert.
- `f ≠ k`.
- `wertlos`: Mit Liste entstehen mindestens 10 % höhere Kosten als ohne (bezogen auf `N·c`).
- `nuetzlich`: Die Liste ist mindestens 10 % von `N·c` wert. Klar daneben liegen die vier Fehler aus der Tabelle oben sowie `N·c`, `N·f·S`, `N·f·S − N·c`, `mit`, `N·k·c` und `N·c − N·k·c − N·f·q·S`.
- `nuetzlich`, Frage 4: Ergebnis mindestens 3 % und mindestens 1,2 Prozentpunkte neben dem Anteil an allen Paaren. Frage 9: höchstens 90 %.

**Teil 2**

- `M·f`, `M·u`, `M·(1−f)·e`, `M·f·s`, `M·(1−f)·s` ganzzahlig.
- Mindestens fünf Fälschungen in Übergröße, weniger als 80 % aller Fälschungen.
- `u` ungleich `f` und `k`; `s` ungleich `f`, `k` und `u`.
- Klar daneben: `M·f`, die Hälfte davon, `M·(1−f)·e`, `M·u`, die Hälfte davon. Bei `mehr` außerdem `M·f·u` und `M·f·e`, alle dort mindestens drei Paare entfernt.

Python-Probe mit diesen Regeln, 400 Ziehungen je Sneaker und Fallkombination: jeweils mindestens 388 verschiedene Zahlensätze, höchstens 581 Versuche je Ziehung. Die Beispielpartie ist in allen vier Kombinationen zulässig.

## Raten

Punkte im Mittel von 100, aus derselben Probe:

| Strategie | Liste | Übergröße |
|---|---|---|
| Rat befolgen | 0 | 50 (100 bei `gleich`, 0 bei `mehr`) |
| immer 0 € | 50 (100 bei `wertlos`, 0 bei `nuetzlich`) | – |
| bester fester Anteil, passend zu Sneaker und Fall | höchstens 18 bei `nuetzlich` (Anteil an `N·c`) | höchstens 35 (Anteil an `M·f`) |

Die 50 Punkte hat der Autor mit der Beispielpartie angenommen. Höchstens 800 Punkte: sechs kleine Fragen, drei große, zwei Entscheidungen; schlechtester Durchgang −600.

Fragen in Prozent: ganze Prozent genügen (Toleranz 0,6). Eine Dezimalzahl statt Prozent und ein halbes Paar zählen nicht als Fehlversuch, wie im Scanner-Kapitel. In `bekannt` der Rückmeldung gehören bei Frage 4 der Anteil an allen Paaren und an der Liste, bei Frage 9 `f·q` und `q`. Stimmt ein bekannter Wert mit der Lösung überein (bei `wertlos` möglich), gilt er als richtig.

## Werkzeug und gemeinsame Dateien

### `blatt.js`

- **Tafel zuerst:** Reiter Vier-Felder-Tafel, dann Baum; Startwert `blatt: 'tafel'`. Der Baum mit drei Quellen fehlt hier.
- **Beschriftung als Angabe:** F und das zweite Merkmal kommen aus dem Kapitel, ebenso die Hinweiszeile. „Zurück an Absender“ braucht dasselbe. Der Scanner übergibt seine heutigen Texte und sieht unverändert aus.
- **Zweites Merkmal umschaltbar:** Teil 1 nur K (Naht), ohne Umschalter. Teil 2 drei Knöpfe: Naht (K), Übergröße (Ü), Senkel (S). Jedes Merkmal behält seine eigenen Einträge, auch beim Umschalten zwischen Baum und Tafel. Dafür gehört das Merkmal in den Feldschlüssel. Teil 2 beginnt leer, weil sich die Anzahlen ändern.
- F in Spalten, zweites Merkmal in Zeilen.
- **Ergänzen wie bisher:** Tafel nur Summen und Differenzen, Baum auch Gegenwahrscheinlichkeiten und Produkte. Nie ein Quotient, und keine Meldung zur Unabhängigkeit. Die strenge Fassung des Online-Shops gilt hier nicht.
- `pruefe_blatt.js`: Fälle für getrennte Einträge je Merkmal und dafür, dass der Scanner gleich bleibt.

Dazu der Taschenrechner aus dem Baustein.

### Weitere Dateien

- `bilder.js`: neue Person `trainer`; alle anderen gibt es (`fremder` als Anrufer, `nord` als Großhändler). Für die Läufe große Schuhe oder Kartons in Übergröße, Labortisch, Verkaufsregal. Kulisse `zentrum` und Auswahlbild `vitrine` wie im Scanner-Kapitel. Kartenbild der Startseite vorhanden, beim Bauen ansehen.
- `ware.js`: keine Änderung.
- `plan.js`: `folgt` bei `naht` streichen; Kapitelliste in `planspiele/index.html` und README nachziehen.
- Neu: `planspiele/deadstock-1/naht/` mit `index.html`, `logik.js`, `pruefe_logik.js`, `pruefe_logik.py`, `README.md`.

Texte: Hilfe heißt „Am Prüftisch nachfragen“, Beratung durch die Statistikerin, wie im Scanner-Kapitel.

## Beim Bauen prüfen

- Alle Anzahlen unabhängig in Python auszählen, je Sneaker und Fallkombination viele Partien.
- Lesbarkeit links in Teil 2: vier Angabenblöcke und Notizblock müssen bei 1366 × 768 ohne Scrollen passen. Wird es eng, „Naht wie bisher“ und „Ersatzsenkel“ in eine Tabelle zusammenziehen.
- Blicktest für Entscheidung 1: Verstehen Unbeteiligte, was mit den Paaren neben der Liste geschieht und warum 0 € richtig sein kann?

## Vom Autor noch nicht gesehen

- die zweiten Fassungen 3b, 6b, 8b
- die Zahlenbereiche von Viper High und Aloha Low
- Tipps, Sätze im Bericht, Sätze zu abgewiesenen Eingaben
- die Grenze „ein Paar daneben ist noch brauchbar“ bei Entscheidung 2

Zu seinen vier offenen Fragen kam keine Einzelantwort. Mit „Passt“ gelten die Empfehlungen: Die Liste bleibt so erklärt, der Rat des Großhändlers darf stimmen, bei wertloser Liste zählt nur 0 €, Frage 9 bleibt.

## Offen für den Abgleich

- Das Blatt wird von „Zurück an Absender“, „Verschollen im Zoll“ und diesem Kapitel geändert: Beschriftung als Angabe nur einmal bauen, zuerst.
- Frage 9 fragt wie zwei Fragen im Scanner-Kapitel vom Merkmal zurück, hier aber nach der Fälschung und mit der Tafel.
