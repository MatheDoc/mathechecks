# Bau mir eins (Prototyp)

Lernformat unter `/bau-mir-eins/`, Stand 2027-01-01: Prototyp mit zwei Ketten, seit 2027-01-02 zurückgestellt und nicht mehr in der Leiste links verlinkt (nur über die Adresse erreichbar), `noindex`. Ohne Konto, ohne KI, nichts wird gespeichert.

**Idee:** umgekehrte Aufgaben. Man erfindet ein Objekt, das alle Bedingungen erfüllt. Es gibt viele Lösungen, aber jede Runde bringt eine neue Bedingung, an der der naheliegende Bauplan scheitert. Geübt wird der Weg von der Eigenschaft zum Objekt; Training und Test gehen meist umgekehrt.

**Entschieden 2027-01-01:**

- Bedingungen dürfen unerfüllbar sein („Geht nicht“).
- Eigenes Format mit wenigen starken Ketten (Richtwert 10 bis 15), nicht eine Kette zu jedem Check.

| Datei | Inhalt |
|---|---|
| `index.html` | Seite (Layout `shell`); ohne `?kette=` die Auswahl |
| `bau.js`, `bau.css` | Oberfläche und Ablauf, für alle Ketten gleich |
| `ketten/<id>.js` | alles, was eine Kette ausmacht: Eingabe, Bild, Bedingungen, Runden, Gründe |
| `term.js` | Terme ganzrationaler Funktionen lesen, Nullstellen, Vorzeichen, Maximum |
| `zahlen.js` | Zahlen in deutscher Schreibweise; `genau` rundet nie gegen die Prüfung |
| `pruefe_ketten.js` | prüft Terme, Lösungen und unerfüllbare Runden: `node bau-mir-eins/pruefe_ketten.js` |

Zum Ausprobieren einzelner Stellen: `?kette=gewinn&runde=3&zahlen=2`.

## Ablauf

1. **Bauen und prüfen.** Die Bedingungen stehen als Liste da, nach dem Prüfen mit Haken oder Kreuz und dem Wert am eigenen Entwurf („Bei dir: bei 5 ME“). Das Bild erscheint erst nach dem Prüfen.
2. **Nächste Bedingung.** Der Entwurf bleibt stehen und wird gleich an der neuen Bedingung gemessen. Was nicht mehr gilt, ist bis zum ersten Prüfen durchgestrichen.
3. **„Geht nicht“** gibt es in jeder Runde. Man wählt einen Grund. Passt er nicht, sagt die Seite nur, woran er scheitert („Für Parabeln stimmt das.“), und man sucht weiter oder baut doch.
4. **„Ich komme nicht weiter“** nennt einen Zwischenschritt, den man bauen kann. Danach gibt es „Auflösen“: Man sieht eine Lösung und baut selbst eine mit anderen Zahlen.
5. Nach der letzten Runde folgt die nächste Kette, keine Zusammenfassung.

## Regeln

- **Die Seite belehrt nicht.** Sie zeigt Folgen am Entwurf, keine Diagnose und keinen Rat.
- **Keine Schieberegler:** Sonst schiebt man, bis alles grün ist.
- **Falsche Gründe müssen verlocken** und dürfen die Lösung nicht verraten. Die Antwort widerlegt nur den Grund.
- **Unerfüllbare Runden** stehen nicht immer am Ende. Dass sie unerfüllbar sind, weist `pruefe_ketten.js` nach.

## Ketten

| Kette | Check | Runden | Aha-Moment |
|---|---|---|---|
| `gewinn` | Ganzrationale ökonomische Funktionen 6 | Gewinnzone; größter Gewinn; Maximum nicht in der Mitte; Maximum links der Mitte (**geht nicht**) | Parabeln sind symmetrisch. Mit Grad 3 rückt das Maximum nach rechts; nach links nur mit zweiter Gewinnzone |
| `krankheitstest` | Bedingte Wahrscheinlichkeiten 5 | guter Test; trotzdem sind die meisten Positiven gesund; seltene Krankheit und mindestens die Hälfte der Positiven krank (**geht nicht**); weniger Fehlalarme erlaubt | Bei seltenen Krankheiten überwiegen die Fehlalarme. Es hilft nur, sie zu senken |

## Neue Kette

Eine Datei in `ketten/` nach dem Muster der vorhandenen, dann in `bau.js` und `pruefe_ketten.js` eintragen. Nötig sind drei Zahlensätze (`zahlen`), Eingabe (`felder`, `rohAus`, `lies`), `bild`, die Bedingungen mit `text`, `pruefe` und `beiDir` und je Runde Zwischenschritt, Lösung (oder `unmoeglich`) und drei Gründe. Idee für die nächste: Nullprodukt von Matrizen (A · B = 0 ohne Null-Einträge, dann B · A ≠ 0, dann A invertierbar: geht nicht).

## Offen

- Mit Lernenden noch nicht erprobt. Vor allem: Denken sie um, oder probieren sie nur herum?
- Ob die Gründe zu viel verraten.
- Eintrag in `docs/plattform/lernformate.md`.
