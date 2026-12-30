# Nachtschalter

Planspiel zur Finanzmathematik nach dem Kapitelmuster (`docs/plattform/spiele-kapitelmuster.md`), auf dem Niveau von Nachspielzeit. Entwurf und Abweichungen davon: `docs/plattform/nachtschalter-kapitelplan.md`. Der Rahmen kommt aus `../kapitel-baustein/` („Ein Planspiel aus Kapiteln“).

Das Bankhaus Ewig & Erben führt nachts Konten für Unsterbliche, man selbst ist die neue Nachtschicht. M. Phisto aus dem Untergeschoss rät vor jeder Entscheidung zu dem Wert, der aus dem naheliegenden Fehler folgt. Er sagt, was er rechnet, und lügt nie; er lässt nur etwas weg.

| Stufe | Kapitel | Entscheidung 1 | Entscheidung 2 |
|---|---|---|---|
| Schalterhalle | Bitte wecken (`wecken/`) | Nach wie vielen Jahren reicht das Geld? | Der Zinssatz ändert sich: neues Weckjahr |
| | Das Porträt (`portraet/`) | Was sind zwei spätere Zahlungen heute wert? | Welcher Zinssatz steckt in Phistos Versprechen? |
| Kurhaus Nebelbad | Rente mit 867 (`rente867/`) | Welche Rente gibt der Topf her? | Neuer Preis, anderer Zahltag: Was muss im Topf sein? |
| | Ewig ist lang (`ewig/`) | Welche Entnahme lässt einen Rest übrig? | Was ist ein Rentenvertrag heute wert? |
| Untergeschoss | Der Pakt (`pakt/`) | Welche Annuität tilgt den Kredit genau? | Was ist laut verbranntem Tilgungsplan noch offen? |
| | Auf den Cent (`cent/`) | Welche Sondertilgung verkürzt die Laufzeit wie gewünscht? | Zinsbindung endet: neue Annuität |

Alle Kapitel gebaut am 2026-12-27, vom Autor noch nicht gesichtet.

- `plan.js`: Stufen, Kapitel, Checks und Texte. Ändert sich etwas, `../index.html` von Hand nachziehen.
- `index.html`: Startseite, das Bankhaus im Querschnitt mit Aufzug von der Schalterhalle bis zum Untergeschoss.

## Grenzen der Figuren

Geldgier, Blut und Wucher in einer Figur zu verbinden, knüpft an antisemitische Bilder an. Deshalb: Die Bank gehört keinem Vampir, der Vampir ist Kunde, „Blutsauger“ und „Wucherer“ kommen nicht vor, und Phisto ist ein Vertriebler mit Headset, keine Karikatur.

## Gemeinsamer Ordner `../nachtschalter-gemeinsam/`

| Datei | Inhalt |
|---|---|
| `bank.js` | `Bank`: Kundschaft der drei Stufen, Personal, Wertung, Fragen, Rückmeldungen, Tabellen der Berichte. Ohne Browser nutzbar. |
| `schalter.js` | `Schalter`: gemeinsamer Aufbau der Kapitelseiten (Karten links, Notizblock, Entscheidung, Start) |
| `laeufe.js` | `NachtLauf`: Säulen, Münztürme und Schuldenverlauf für die Läufe |
| `bilder.js` | `NachtBilder`: Kulissen (je Stufe ein Bild für Auswahl und Fragen: Halle und Friedhof, Kurhaus und Strand, Großraumbüro und Lavahöhle), Startseite, Bilder der Kundschaft und der Kapitelkarten |
| `wesen.js` | `NachtLeute`: Köpfe. Skelett, Mumie, Drache, Gespenst, Werwolf und Hexe sind eigene Zeichnungen (`eigen` in `../kapitel-baustein/leute.js`) |
| `nachtschalter.css`, `kurhaus.css`, `keller.css` | Aussehen; die beiden letzten legen die Farben ihrer Stufe darüber |
| `pruefe.js`, `pruefe_rechnen.py` | gemeinsame Teile der Logikprüfungen und der Gegenrechnungen |

Aus `../nachspielzeit-gemeinsam/` kommen Formelblatt, Zeitstrahl, Schreibweisen (`klienten.js`) und Rentenrechnung (`renten.js`). Änderungen dort wirken in beiden Spielen.

## Prüfen

- Logik: je Kapitel `pruefe_logik.js` (Deno, Ausgabedatei als Angabe), danach `pruefe_logik.py` mit dieser Datei. Python lässt Konten Jahr für Jahr laufen, sucht Zinssätze, Zeiten und Zahlungen durch Einschachteln und rechnet jede Gleichung der Rechenwege nach.
- Bildschirme: `python planspiele/kapitel-baustein/pruefe_bild.py planspiele/nachtschalter-1/<kapitel>`, Startseite mit `--spiel planspiele/nachtschalter-1`.
