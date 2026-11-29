# Aufgabengenerator (Python)

Gilt für CLI, Core, Generatoren und Exporte in `aufgaben/`.

@README.md

## Prioritäten

1. Fachliche und mathematische Korrektheit
2. Korrektes, validierbares Ausgabeformat
3. Reproduzierbarkeit und robuste Parameterlogik
4. Wartbarkeit und Lesbarkeit

## Arbeitsmodus

- Ursachen beheben, nicht nur Symptome.
- Bestehende APIs, Dateistrukturen und Konfigurationsmuster respektieren.
- Bei Textausgaben die didaktischen Regeln beachten (Arbeitsaufträge statt Fragesätze, LaTeX-Konvention).
- Zusammenhang mit `aufgaben/project_config.json` und dem Feld `Sammlung` in `_data/checks.json` beachten.
- Nach jeder Generatoränderung den Batch für die betroffenen Sammlungen laufen lassen (`python aufgaben/run.py <filter>`) und Stichproben der Ausgabe prüfen.
- Bei erheblicher Unklarheit kurz nachfragen, bevor umfangreich geändert wird.
