# Deadstock (Prototyp)

Drittes Planspiel, Gebiet Stochastik: Handel mit gebrauchten Sneakern, vom Flohmarkttisch über den Online-Shop zum Prüfzentrum. Der Laden heißt wie das Spiel. Idee, Entscheidungen und Stand stehen in `docs/plattform/spiele.md` („Prototyp: Deadstock“); diese Datei ist die Landkarte für die Arbeit am Code.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Das ganze Spiel, ohne Jekyll-Kopf, per Doppelklick lauffähig. Lädt `../kasse.js` und MathJax. |
| `pruefe_logik.js` | Logikprüfung über viele Ziehungen (Deno, Node fehlt auf dem Rechner des Autors). |

## Aufbau von `index.html`

Ein `<script>`, zwei Teile:

1. **Logik ohne DOM** (bis `module.exports`): Helfer, Checks, Kapitel, Stufen, die neun Kapitelbauer, Auswertung. Das Prüfskript lädt genau diesen Teil.
2. **Oberfläche** (IIFE, läuft nur mit `document`): Kulisse, Darstellungen, Werkzeuge, die Bildschirme Start, Plan, Lauf, Abrechnung, Bilanz.

### Gliederung

`STUFEN` (`key`, `name`, `thema`) und `KAPITEL` (`key`, `nr`, `title`, `kurz`, `stufe`, `checks: { zug, vor }`) wie in Bude und Velotec. `CHECKS` hält Kurztexte der 18 Checks (ZE 1–6, MZE 1–5, BW 1–7), `trainingUrl` baut den Link ins Training (`PLATTFORM = ''`).

| Stufe | Kapitel (`key`) | Entscheidungen (`key`, Typ) | Check |
|---|---|---|---|
| Flohmarkt | 1 Das Lager (`lager`) | `auftrag` Zahl: Stückzahl zusagen, mit Lagerfilter | ZE 1 (Filter: ZE 2) |
| | | `strichliste` Limit mit Wahl des Verkäufers | ZE 3 |
| | | `neuer` Wahl: neuer Verkäufer mit wenigen Käufen, zwei Welten | ZE 4 |
| | 2 Der Restposten (`restposten`) | `gebot` Limit: Paletten mit zwei Mängeln | ZE 5 |
| | | `katalog` Wahl: drei Paletten als Venn-Diagramm | ZE 6 |
| | | `aufbereiter` Zahl: Paare anmelden („mindestens ein Mangel“) | ZE 5 |
| Online-Shop | 1 Der Importweg (`importweg`) | `route` Wahl: drei fertige Bäume | MZE 4 |
| | | `kurs` Limit: Baum mit früh endendem Ast | MZE 4 |
| | 2 Das Leck (`leck`) | `angebot` Wahl: lückenhafter Baum, drei Angebote | MZE 2 (MZE 1) |
| | | `quote` Zahl: Retourenquote melden | MZE 3 |
| | 3 Der Rahmenvertrag (`vertrag`) | `kette` Wahl: Bronze, Silber, Gold, leeres Baumblatt | MZE 5 |
| | | `zusage` Zahl: Stückzahl zusagen | MZE 5 |
| Prüfzentrum | 1 Der Scanner (`scanner`) | `sauber`, `truebe` (Reihenfolge gewürfelt), `still`: Regel für Paare mit bzw. ohne Alarm | BW 3 |
| | 2 Die Retouren (`retouren`) | `zahlweg` Wahl: lückenhafte Vier-Felder-Tafel, abhängig oder unabhängig gewürfelt | BW 5 |
| | | `scheine` Zahl: Tafel aus zwei Randwerten | BW 4 |
| | 3 Das Indiz (`indiz`) | `merkmale` Wahl: welches Merkmal kaufen, Tafelblatt | BW 6 |
| | | `ersatz` Zahl: Schadenersatz ansetzen | BW 2 |
| | 4 Der Großkunde (`grosskunde`) | `regress` Wahl: welche der drei Quellen, Baumblatt | BW 7 |
| | | `mischung` Zahl: Anteil der Quelle festlegen | BW 7 |

Zusammen 21 Entscheidungen. Die Sprungmarken zählen sie von 1 bis 21 in dieser Reihenfolge.

### Eine Entscheidung (Runde)

Jeder Kapitelbauer (`baueLager(z)` … `baueGrosskunde(z)`, Tabelle `BAUER`) zieht mit dem Zufall `z` seine Zahlen und gibt die Runden zurück. Felder einer Runde:

- `key`, `titel`, `check`, `lage` (Text), `akte` (Angaben), `bild` (Darstellungen: `lager`, `striche`, `venn`, `baum`, `tafel`), `werkzeuge` (`filter`, `neben`, `blatt`), `frage`, `los`.
- `typ`:
  - `wahl`: `optionen`.
  - `zahl`: `eingabe { lo, hi, schritt, einheit }`; `scharf: true` heißt, genau eine Zahl des Rasters ist die beste.
  - `limit`: `kurse` (Preise je Posten) gegen ein Limit; gekauft wird, wenn der Preis nicht über dem Limit liegt. Jeder richtig entschiedene Posten zählt, alle richtig bringt die Prämie `SAUBER`.
- `erg(v, o)`: das Ergebnis als Geldfluss (siehe unten). `ziel { v, o }` ist die beste Wahl, `fallen` sind die nahe liegenden Fehlgriffe mit Text für die Abrechnung, `nullZiel` markiert Runden, deren beste Wahl 0 € bringt.
- `kalk`: bis zu zwei Werte, die vor dem Lauf einzutragen sind (`soll`, `fehler` als Liste typischer Fehlwerte mit Rückmeldung, `art: 'janein'` für eine Ja-Nein-Frage, etwa „abhängig?“ bei Retouren und Indiz). Ein Versuch, `PRAEMIE` je richtigem Wert.
- `welten` (nur `neuer`): mehrere mögliche Wahrheiten mit Gewicht; der Lauf zieht eine.
- `blatt { st, karten, richtig, tafel? }`: Vorlage für das Baum- oder Tafelblatt.
- `erklaere()`, `sag(ein)`: Rechenweg für die Abrechnung, Kurzfassung der Entscheidung.

### Geld: Anteil mal Postengröße

Das Spiel liegt im Lehrgang vor den Zufallsgrößen und kommt ohne das Wort Erwartungswert aus. `erg` liefert `{ fix: [{ label, betrag }], fluss: [Posten] }`, ein Posten ist `{ art: 'kisten' | 'baum' | 'tafel', n, label, blaetter: [{ label, p, wert, ort }] }`. Gerechnet ist ein Ergebnis Summe der festen Beträge plus `n · p · wert` über alle Blätter („von 100 Paaren sind 85 echt, jedes bringt 60 €“).

`simuliere` verteilt die `n` Paare eines Postens auf die Blätter: Sollwert plus gedämpfte Streuung (`STREUUNG`), auf ganze Paare gerundet nach größten Resten. `fest` am Posten schaltet die Streuung ab (Zusagen, Meldungen: abgerechnet wird über den ganzen Zeitraum), `echt` lässt sie ungedämpft (kleine Stichprobe in `neuer`).

### Auswertung

`runden(key, seed)` baut die Runden eines Kapitels, `raster(r)` alle zulässigen Eingaben, `gerechnet(r, ein)` den Betrag, `beste(r)` das Beste durch Durchprobieren, `werte(r, ein)` die Abrechnung (Abstand, `ok`, getroffene Falle), `kalkOk`, `fehlerbild`, `gemeistert(runden, verlauf)`.

**Gemeistert** ist ein Kapitel, wenn jede Entscheidung höchstens 2 % (mindestens 2 €) unter der besten liegt, bei scharfen Zahlen genau die beste ist, und mindestens die Hälfte der Kalkulationswerte stimmt.

### Jeder Start bringt andere Zahlen

`zufall(seed)` liefert `aus(lo, hi, schritt)`, `einer(liste)`, `ja(p)`, `misch(liste)` und `bis(fn)`: Letzteres zieht so lange neu, bis die Bedingungen der Runde halten (beste Wahl deutlich vor der zweitbesten, Fallen wirklich schlechter, kein Preis an der Schwelle). Die Bedingungen stehen im jeweiligen Kapitelbauer direkt bei den Bereichen; wer einen Bereich ändert, lässt danach das Prüfskript laufen. Auch die beste Option wechselt von Start zu Start (z. B. welches Angebot im Leck gewinnt, ob die Retoure vom Zahlungsweg abhängt).

### Werkzeuge

Sie rechnen, entscheiden aber nicht.

- **Lagerfilter** (`mengeParse`, `mengeTest`, `mengeHtml`, `filterHtml`): Tasten $A$, $B$, $C$, $\cap$, $\cup$, Gegenereignis, Klammern. Das Lager zählt und hebt hervor, was der eingegebene Ausdruck beschreibt. Die Mengenschreibweise ist die Bedienung, keine Abfrage.
- **Nebenrechnung** (`rechne`): Grundrechenarten mit Dezimalkomma, in jeder Runde.
- **Baum- und Tafelblatt** (`blattLoesen`, `blattHtml`): Die Angaben der Akte liegen als Zahlenkärtchen bereit; man klickt ein Kärtchen und dann die Stelle im leeren Baum oder in der leeren Vier-Felder-Tafel, eigene Zahlen lassen sich als Kärtchen anlegen. Den Rest rechnet das Blatt. Ob ein Kärtchen an einen Ast, ans Pfadende oder in ein Innenfeld gehört, entscheidet die Spielerin.

Die Vier-Felder-Tafel steht wie im Training: $A$ in Spalten, $B$ in Zeilen.

### Oberfläche

- **Erscheinungsbild je Stufe:** Klassen `st-flohmarkt`, `st-shop`, `st-labor` am `body` setzen nur Flächenfarben; die Datenfarben (`--gain`, `--loss`, `--akzent`, `--kuehl`, `--gold`) bleiben gleich. Die Kulisse malt `KULISSEN[stufe]` auf die Leinwand `#kulisse` (Marktbuden mit Lichtern, Lagerregale, Labor mit UV-Raster); die Sohlenabdrücke am unteren Rand ziehen sich durch alle Stufen.
- **Bildschirme:** `home` (Kapitelkarten mit Schlössern aus `Kasse.uebersicht`), `plan` (Lage, Akte, Darstellung, Werkzeuge, Kalkulation, Entscheidung), `lauf`, `bericht`, `bilanz`.
- **Lauf:** Die Paare laufen als Punkte durch den Baum (`flussSvg`), fallen in die Vier-Felder-Tafel oder in Kisten; bei Limit-Runden zeigt ein Streifen (`streifenSvg`) die Preise gegen das Limit und den Wert je Paar. Rechts läuft die Kasse mit; die gestrichelte Prognose erscheint nur, wenn der erste Kalkulationswert stimmt. In `neuer` zeigt der Verlauf stattdessen, wie die relative Häufigkeit sich mit wachsender Zahl an Käufen einpendelt.
- **Abrechnung:** Tabelle „Paare gerechnet, im Lauf, je Paar, Betrag“, Rückmeldung zur Kalkulation mit dem erkannten Fehlerbild, Rechenweg, Link ins Training des Checks.
- **Kasse:** `Kasse.melde` am Ende eines regulär gespielten Kapitels (Spiel `deadstock`, Einheit €, `betrag` ohne Startkasse).

## Stellschrauben

| Konstante | Wert | Bedeutung |
|---|---|---|
| `START_KASSE` | 200 | Kasse zu Beginn eines Kapitels (€) |
| `PRAEMIE` | 10 | je richtigem Kalkulationswert |
| `SAUBER` | 30 | Limit-Runde: alle Posten richtig entschieden |
| `STREUUNG` | 0,25 | Dämpfung der Streuung im Lauf |
| `TOL` | 0,00051 | Toleranz der Kalkulationswerte (vier Nachkommastellen) |

Die Bereiche der Zahlen stehen am Anfang jedes Kapitelbauers.

## Sprungmarken und Schalter

- `#plan=n`, `#lauf=n`, `#bericht=n`, `#bilanz=n` mit n von 1 bis 21: direkt zu einem Bildschirm der n-ten Entscheidung; die Entscheidungen davor werden automatisch gespielt, über Kapitelgrenzen hinweg. Solche Läufe werden nicht gemeldet.
- `?seed=<Zahl>`: feste Ziehung. `?fast`: ohne Animation. `?gut`: Sprungmarken mit der besten Wahl und richtiger Kalkulation (sonst mit einem typischen Irrtum und leerer Kalkulation). `?demo`: füllt bei `#plan` Eingaben und Werkzeuge. `?frei`: alle Kapitel offen (aus `kasse.js`).

## Prüfen

```
deno run --allow-read planspiele/deadstock/pruefe_logik.js [Ziehungen] [-v]
```

Vorgabe 2 000 Ziehungen je Kapitel. Geprüft wird je Runde und Ziehung:

- Das angegebene Ziel ist die beste Wahl beim Durchprobieren.
- Der Abstand zur nächstbesten Wahl (zweitbeste Option, Rasternachbarn bei scharfen Zahlen, jede Falle) liegt über der Meisterungsgrenze.
- Limit-Runden: kein Preis näher als 1 € an der Schwelle; das Ziel holt die Prämie.
- Kalkulationswerte liegen zwischen 0 und 1 und fallen mit keinem Fehlerbild zusammen.
- Das Blatt liefert mit den richtigen Kärtchen den ersten Kalkulationswert; die Anteile eines Postens ergeben zusammen 1.
- Der Lauf trifft im Mittel die Rechnung (erste 12 Ziehungen, je 400 Läufe).
- Texte ohne `undefined` oder `NaN`; Lagerfilter, Nebenrechnung, Eingabe von Wahrscheinlichkeiten, Kurztexte der Checks.

Die Ausgabe nennt je Runde den kleinsten Abstand, die kleinste Falle, die Spannweite der besten Beträge und wie oft welche Option die beste war. Stand 2026-12-20: 2 000 Ziehungen, 396 294 Prüfungen, 0 Fehler.

Oberfläche: Edge ohne Fenster über die Sprungmarken (`--dump-dom`, `--screenshot`), je Entscheidung Plan, Lauf und Abrechnung mit guter und mit schlechter Wahl.

## Bekannte Lücken

- Von Hand und mit Lernenden nicht gespielt. Automatisch geprüft sind Logik und fehlerfreie Bildschirme; Klickwege (Filtertasten, Kärtchen ablegen, Eingabeprüfung vor dem Lauf, Schlösser) sind nur aus dem Code heraus durchdacht.
- ZE 4 (`neuer`) ist eine Runde ohne Kalkulation: Belohnt wird, wer der kleinen Stichprobe nicht traut; ausrechnen lässt sich das mit dem Stoff nicht.
- MZE 1 und BW 1 sind nur Voraussetzung; ZE 2 kommt allein als Bedienung des Lagerfilters vor.
- Das Blatt nimmt Kärtchen per Klick, nicht per Ziehen.
- Die Kennzahl „Paare“ im Lauf steht auch bei Bestellungen (Retouren).
- Kein Team- oder Duellmodus, keine Stempel.
