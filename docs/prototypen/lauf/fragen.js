// Erzeugt von build_fragen.py aus test/ und _data/checks.json. Nicht von Hand bearbeiten.
window.LAUF_DATEN = {
 "gebiet": "stochastik",
 "lernbereich": "binomialverteilung",
 "titel": "Binomialverteilung",
 "url": "https://www.mathechecks.de/lernbereiche/stochastik/binomialverteilung/",
 "checks": [
  {
   "id": "stochastik__binomialverteilung__01",
   "nr": 1,
   "kurz": "Eigenschaften Binomialverteilung",
   "kann": "die Bedingungen einer binomialverteilten Zufallsgröße überprüfen.",
   "fragen": [
    {
     "frage": "Welche Bedingung einer Binomialverteilung liefert die Angabe „20 Würfe“?",
     "antworten": [
      "Die Versuchsanzahl ist fest.",
      "Die Trefferwahrscheinlichkeit ist \\(20\\).",
      "Es gibt 20 mögliche Ausgänge.",
      "Die Versuche enden nach dem ersten Treffer."
     ],
     "fehler": [
      "Versuchsanzahl als Wahrscheinlichkeit gedeutet",
      "Versuchsanzahl mit Anzahl der Ausgänge verwechselt",
      "Feste Anzahl durch eine Abbruchregel ersetzt"
     ]
    },
    {
     "frage": "Eine Münze wird zehnmal geworfen; Treffer bedeutet „Kopf“. Warum gibt es pro Versuch genau zwei relevante Ausgänge?",
     "antworten": [
      "Jeder Wurf ist entweder Treffer oder Niete.",
      "Die Münze wird zehnmal geworfen.",
      "Kopf tritt mit Wahrscheinlichkeit \\(0{,}5\\) ein.",
      "Die Würfe sind nummeriert."
     ],
     "fehler": [
      "Feste Versuchsanzahl statt Zweiteilung genannt",
      "Konstante Trefferwahrscheinlichkeit statt Zweiteilung genannt",
      "Nummerierung der Versuche mit Versuchsausgängen verwechselt"
     ]
    },
    {
     "frage": "Es werden fünf Karten ohne Zurücklegen gezogen. Welche Binomialbedingung ist im Allgemeinen verletzt?",
     "antworten": [
      "Die Trefferwahrscheinlichkeit bleibt nicht konstant.",
      "Die Anzahl der Ziehungen ist nicht fest.",
      "Es gibt nie Treffer und Nieten.",
      "Die Zufallsgröße kann keine Treffer zählen."
     ],
     "fehler": [
      "Trotz vorgegebener Ziehungszahl eine variable Versuchsanzahl behauptet",
      "Treffer und Niete beim Kartenziehen ausgeschlossen",
      "Eine Zählvariable fälschlich ausgeschlossen"
     ]
    },
    {
     "frage": "Ein Würfel wird zwölfmal geworfen; Treffer bedeutet „eine Sechs“. Ist die Treffer-Niete-Bedingung erfüllt?",
     "antworten": [
      "Ja, jeder Wurf wird in Sechs und Nicht-Sechs eingeteilt.",
      "Nein, ein Würfel hat sechs Seiten.",
      "Nein, zwölf ist keine Wahrscheinlichkeit.",
      "Ja, weil genau sechs Treffer auftreten."
     ],
     "fehler": [
      "Physische Würfelergebnisse statt der festgelegten Treffer-Einteilung gezählt",
      "Versuchsanzahl mit Wahrscheinlichkeit verwechselt",
      "Aus der Trefferdefinition eine feste Trefferzahl gefolgert"
     ]
    },
    {
     "frage": "Ein Passwort wird so oft eingegeben, bis es stimmt. Welche Binomialbedingung fehlt?",
     "antworten": [
      "Eine feste Versuchsanzahl.",
      "Zwei mögliche Ausgänge pro Eingabe.",
      "Eine Trefferwahrscheinlichkeit.",
      "Eine Definition für Treffer."
     ],
     "fehler": [
      "Richtig/falsch als zwei Ausgänge übersehen",
      "Vorhandene Erfolgswahrscheinlichkeit bestritten",
      "„Passwort stimmt“ als Trefferdefinition übersehen"
     ]
    },
    {
     "frage": "Bei 30 unabhängigen Schüssen ist die Trefferchance jedes Mal \\(0{,}4\\). Welche Aussage prüft die Konstanz?",
     "antworten": [
      "Für jeden Schuss gilt dieselbe Trefferwahrscheinlichkeit \\(0{,}4\\).",
      "Es fallen genau zwölf Treffer.",
      "Es gibt 30 verschiedene Trefferwahrscheinlichkeiten.",
      "Nach einem Treffer endet der Versuch."
     ],
     "fehler": [
      "Erwartete Trefferzahl als sichere Trefferzahl gedeutet",
      "Konstanz in ihr Gegenteil verkehrt",
      "Eine nicht gegebene Abbruchregel ergänzt"
     ]
    },
    {
     "frage": "Ein Würfel wird 15-mal geworfen. Welche Zufallsgröße ist binomialverteilt, wenn „gerade Augenzahl“ als Treffer gilt?",
     "antworten": [
      "Die Anzahl der Würfe mit gerader Augenzahl.",
      "Die Summe aller Augenzahlen.",
      "Die größte geworfene Augenzahl.",
      "Die Reihenfolge der Augenzahlen."
     ],
     "fehler": [
      "Summe statt Trefferanzahl gewählt",
      "Maximum statt Trefferanzahl gewählt",
      "Abfolge statt Trefferanzahl gewählt"
     ]
    },
    {
     "frage": "Aus einer großen Produktion werden 40 Teile unabhängig geprüft. Jedes Teil ist mit gleicher Wahrscheinlichkeit fehlerhaft. Welche Bedingung ist zusätzlich nötig?",
     "antworten": [
      "Jedes Teil wird als fehlerhaft oder nicht fehlerhaft eingestuft.",
      "Es müssen genau 20 Teile fehlerhaft sein.",
      "Die Fehlerwahrscheinlichkeit muss \\(0{,}5\\) sein.",
      "Die Prüfung muss nach einem Fehler enden."
     ],
     "fehler": [
      "Eine feste Trefferzahl statt zwei Ausgängen gefordert",
      "Konstante Wahrscheinlichkeit unnötig auf 0,5 festgelegt",
      "Eine Abbruchregel statt fester 40 Prüfungen verlangt"
     ]
    },
    {
     "frage": "Welche Änderung macht zehn Ziehungen aus einer Urne eher binomialgeeignet?",
     "antworten": [
      "Nach jeder Ziehung wird die Kugel zurückgelegt.",
      "Die Ziehung endet beim ersten Treffer.",
      "Es werden gleichzeitig verschieden viele Kugeln gezogen.",
      "Treffer werden nicht gezählt."
     ],
     "fehler": [
      "Feste Versuchsanzahl durch Abbruchregel zerstört",
      "Gleichartige Einzelversuche aufgegeben",
      "Die benötigte Trefferanzahl als Zufallsgröße entfernt"
     ]
    },
    {
     "frage": "Welche Aussage gehört nicht zu den Bedingungen einer Binomialverteilung?",
     "antworten": [
      "Es muss mindestens ein Treffer auftreten.",
      "Die Versuchsanzahl ist fest.",
      "Pro Versuch gibt es Treffer oder Niete.",
      "Die Trefferwahrscheinlichkeit ist konstant."
     ],
     "fehler": [
      "Die feste Versuchsanzahl fälschlich verworfen",
      "Die Zweiteilung in Treffer und Niete fälschlich verworfen",
      "Die konstante Trefferwahrscheinlichkeit fälschlich verworfen"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__02",
   "nr": 2,
   "kurz": "Bernoulli-Parameter",
   "kann": "die Parameter der Bernoulli-Formel im Sachzusammenhang interpretieren.",
   "fragen": [
    {
     "frage": "In \\(P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}\\): Was bedeutet \\(n\\)?",
     "antworten": [
      "Anzahl der Versuche",
      "Anzahl der Treffer",
      "Trefferwahrscheinlichkeit pro Versuch",
      "Wahrscheinlichkeit für genau \\(k\\) Treffer"
     ],
     "fehler": [
      "\\(n\\) mit \\(k\\) verwechselt",
      "\\(n\\) mit \\(p\\) verwechselt",
      "Versuchsanzahl mit dem Formelwert verwechselt"
     ]
    },
    {
     "frage": "In der Bernoulli-Formel: Was bedeutet \\(k\\)?",
     "antworten": [
      "Anzahl der Treffer",
      "Anzahl der Versuche",
      "Anzahl der Nieten",
      "Trefferwahrscheinlichkeit"
     ],
     "fehler": [
      "\\(k\\) mit \\(n\\) verwechselt",
      "Trefferzahl durch \\(n-k\\) ersetzt",
      "Trefferzahl mit \\(p\\) verwechselt"
     ]
    },
    {
     "frage": "Bei Paketen bedeutet Treffer „zu spät“. Was beschreibt \\(p=0{,}1\\)?",
     "antworten": [
      "Ein einzelnes Paket kommt mit Wahrscheinlichkeit \\(0{,}1\\) zu spät.",
      "Genau ein Paket kommt zu spät.",
      "\\(10\\) Pakete werden untersucht.",
      "Alle Pakete kommen zusammen mit Wahrscheinlichkeit \\(0{,}1\\) zu spät."
     ],
     "fehler": [
      "Einzelwahrscheinlichkeit als sichere Trefferzahl gedeutet",
      "Dezimalzahl als Versuchsanzahl gelesen",
      "Trefferwahrscheinlichkeit pro Versuch als Gesamtwahrscheinlichkeit gedeutet"
     ]
    },
    {
     "frage": "Bei Paketen bedeutet Treffer „zu spät“ und \\(p=0{,}1\\). Was bedeutet \\(1-p=0{,}9\\)?",
     "antworten": [
      "Ein Paket kommt mit Wahrscheinlichkeit \\(0{,}9\\) pünktlich.",
      "Genau neun Pakete kommen pünktlich.",
      "Ein Paket kommt mit Wahrscheinlichkeit \\(0{,}9\\) zu spät.",
      "Kein Paket kommt pünktlich."
     ],
     "fehler": [
      "Nietenwahrscheinlichkeit als Anzahl gedeutet",
      "Gegenwahrscheinlichkeit erneut dem Treffer zugeordnet",
      "Positive Nietenwahrscheinlichkeit als Unmöglichkeit gedeutet"
     ]
    },
    {
     "frage": "\\(X\\) zählt die Treffer. Was beschreibt \\(P(X=3)\\)?",
     "antworten": [
      "Die Wahrscheinlichkeit für genau drei Treffer.",
      "Die Wahrscheinlichkeit für höchstens drei Treffer.",
      "Die Wahrscheinlichkeit für mindestens drei Treffer.",
      "Die Anzahl aller Versuche ist drei."
     ],
     "fehler": [
      "Gleichheit als höchstens gelesen",
      "Gleichheit als mindestens gelesen",
      "Trefferzahl mit Versuchsanzahl verwechselt"
     ]
    },
    {
     "frage": "Welche Bedeutung hat \\(\\binom{n}{k}\\) in der Bernoulli-Formel?",
     "antworten": [
      "Anzahl der Anordnungen mit genau \\(k\\) Treffern unter \\(n\\) Versuchen",
      "Wahrscheinlichkeit eines einzelnen Treffers",
      "Anzahl der Nieten",
      "Wahrscheinlichkeit für genau \\(k\\) Treffer"
     ],
     "fehler": [
      "Kombinationsanzahl mit \\(p\\) verwechselt",
      "Kombinationsanzahl mit \\(n-k\\) verwechselt",
      "Anzahl von Anordnungen mit dem gesamten Formelwert verwechselt"
     ]
    },
    {
     "frage": "In \\(\\binom{8}{2}\\cdot0{,}1^2\\cdot0{,}9^6\\): Wie viele Versuche gibt es?",
     "antworten": [
      "\\(8\\)",
      "\\(2\\)",
      "\\(6\\)",
      "\\(0{,}1\\)"
     ],
     "fehler": [
      "Trefferzahl statt Versuchsanzahl gewählt",
      "Nietenanzahl statt Versuchsanzahl gewählt",
      "Trefferwahrscheinlichkeit statt Versuchsanzahl gewählt"
     ]
    },
    {
     "frage": "In \\(\\binom{8}{2}\\cdot0{,}1^2\\cdot0{,}9^6\\): Wie viele Treffer werden betrachtet?",
     "antworten": [
      "\\(2\\)",
      "\\(8\\)",
      "\\(6\\)",
      "\\(0{,}9\\)"
     ],
     "fehler": [
      "Versuchsanzahl statt Trefferzahl gewählt",
      "Nietenanzahl statt Trefferzahl gewählt",
      "Nietenwahrscheinlichkeit statt Trefferzahl gewählt"
     ]
    },
    {
     "frage": "In \\(\\binom{10}{4}p^4(1-p)^6\\): Was zählt der Exponent \\(6\\)?",
     "antworten": [
      "Die sechs Nieten.",
      "Die vier Treffer.",
      "Die zehn Versuche.",
      "Sechs mögliche Anordnungen."
     ],
     "fehler": [
      "Exponent von \\(p\\) statt von \\(1-p\\) gedeutet",
      "\\(n\\) statt \\(n-k\\) gewählt",
      "Nietenanzahl mit Kombinationsanzahl verwechselt"
     ]
    },
    {
     "frage": "Eine Maschine prüft \\(n=50\\) Teile; Treffer bedeutet „fehlerhaft“. Was ist \\(X\\)?",
     "antworten": [
      "Die Anzahl fehlerhafter Teile unter den 50 Teilen.",
      "Die Fehlerwahrscheinlichkeit eines Teils.",
      "Die Anzahl aller geprüften Teile.",
      "Die Anzahl nicht fehlerhafter Teile."
     ],
     "fehler": [
      "Zufallsgröße mit Parameter \\(p\\) verwechselt",
      "Trefferanzahl mit festem \\(n\\) verwechselt",
      "Trefferanzahl durch Nietenanzahl ersetzt"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__03",
   "nr": 3,
   "kurz": "Intervall-Wkt berechnen",
   "kann": "Intervallwahrscheinlichkeiten der Binomialverteilung berechnen.",
   "fragen": [
    {
     "frage": "Für \\(X\\sim B(1;0{,}3)\\): Wie groß ist \\(P(X=1)\\)?",
     "antworten": [
      "\\(0{,}3\\)",
      "\\(0{,}7\\)",
      "\\(1\\)",
      "\\(0\\)"
     ],
     "fehler": [
      "Nietenwahrscheinlichkeit statt Trefferwahrscheinlichkeit gewählt",
      "Sicheres Ereignis angenommen",
      "Treffer fälschlich für unmöglich gehalten"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(1;0{,}3)\\): Wie groß ist \\(P(X=0)\\)?",
     "antworten": [
      "\\(0{,}7\\)",
      "\\(0{,}3\\)",
      "\\(1\\)",
      "\\(0\\)"
     ],
     "fehler": [
      "Trefferwahrscheinlichkeit statt Nietenwahrscheinlichkeit gewählt",
      "Niete als sicheres Ereignis gedeutet",
      "Niete fälschlich für unmöglich gehalten"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(2;0{,}5)\\): Wie groß ist \\(P(X=2)\\)?",
     "antworten": [
      "\\(0{,}25\\)",
      "\\(0{,}5\\)",
      "\\(0{,}75\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Nur eine Trefferwahrscheinlichkeit berücksichtigt",
      "Gegenwahrscheinlichkeit zu null Treffern gebildet",
      "Zwei Treffer als sicher angenommen"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(2;0{,}5)\\): Wie groß ist \\(P(X\\geq1)\\)?",
     "antworten": [
      "\\(0{,}75\\)",
      "\\(0{,}25\\)",
      "\\(0{,}5\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Nur zwei Treffer statt mindestens eines berechnet",
      "Nur genau einen der beiden Pfade berücksichtigt",
      "Mindestens einen Treffer als sicher angenommen"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(2;0{,}5)\\): Wie groß ist \\(P(X=1)\\)?",
     "antworten": [
      "\\(0{,}5\\)",
      "\\(0{,}25\\)",
      "\\(0{,}75\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Nur eine der zwei möglichen Anordnungen gezählt",
      "Mindestens einen statt genau einen Treffer berechnet",
      "Genau einen Treffer als sicher angenommen"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(3;1)\\): Wie groß ist \\(P(2\\leq X\\leq3)\\)?",
     "antworten": [
      "\\(1\\)",
      "\\(0\\)",
      "\\(\\frac{2}{3}\\)",
      "\\(\\frac{1}{3}\\)"
     ],
     "fehler": [
      "Den sicheren Wert \\(X=3\\) ausgeschlossen",
      "Intervalllänge durch Versuchsanzahl geteilt",
      "Nur einen von drei Versuchen als Treffer gezählt"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(4;0)\\): Wie groß ist \\(P(X\\leq1)\\)?",
     "antworten": [
      "\\(1\\)",
      "\\(0\\)",
      "\\(0{,}25\\)",
      "\\(0{,}75\\)"
     ],
     "fehler": [
      "Den sicheren Wert \\(X=0\\) ausgeschlossen",
      "Grenze 1 durch \\(n=4\\) geteilt",
      "Gegenanteil zur Grenze verwendet"
     ]
    },
    {
     "frage": "Bei 20 Würfen bedeutet Treffer „Sechs“. Gesucht ist die Wahrscheinlichkeit für höchstens drei Sechsen. Welcher Ansatz passt?",
     "antworten": [
      "\\(P(X\\leq3)\\) mit \\(n=20\\) und \\(p=\\frac{1}{6}\\)",
      "\\(P(X\\leq3)\\) mit \\(n=3\\) und \\(p=\\frac{1}{6}\\)",
      "\\(P(X\\geq3)\\) mit \\(n=20\\) und \\(p=\\frac{1}{6}\\)",
      "\\(P(X\\leq3)\\) mit \\(n=20\\) und \\(p=\\frac{5}{6}\\)"
     ],
     "fehler": [
      "Intervallgrenze als Versuchsanzahl eingesetzt",
      "Höchstens mit mindestens verwechselt",
      "Nietenwahrscheinlichkeit statt Trefferwahrscheinlichkeit verwendet"
     ]
    },
    {
     "frage": "\\(X\\) zählt die Treffer bei 10 Schüssen. Welche ganzzahlige Grenze beschreibt „höchstens \\(26\\,\\%\\) Treffer“?",
     "antworten": [
      "\\(X\\leq2\\)",
      "\\(X\\leq3\\)",
      "\\(X\\geq2\\)",
      "\\(X\\geq3\\)"
     ],
     "fehler": [
      "\\(2{,}6\\) für höchstens nach außen aufgerundet",
      "Höchstens als mindestens gedeutet und abgerundet",
      "Höchstens als mindestens gedeutet und aufgerundet"
     ]
    },
    {
     "frage": "Bei \\(X\\sim B(2;0{,}5)\\) ist \\(P(X\\leq0)=0{,}25\\). Wie groß ist \\(P(X\\geq1)\\)?",
     "antworten": [
      "\\(0{,}75\\)",
      "\\(0{,}25\\)",
      "\\(0{,}5\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Wahrscheinlichkeit des Gegenereignisses unverändert übernommen",
      "Nur die Differenz zu \\(0{,}75\\) falsch gebildet",
      "Gegenereignis als sicher angenommen"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__04",
   "nr": 4,
   "kurz": "Histogramm Einzel-Wkt",
   "kann": "Intervallwahrscheinlichkeiten der Binomialverteilung mithilfe eines Histogramms der Einzelwahrscheinlichkeiten bestimmen.",
   "fragen": [
    {
     "frage": "Ein Einzelwahrscheinlichkeits-Histogramm hat bei \\(k=3\\) die Balkenhöhe \\(0{,}24\\). Was ist \\(P(X=3)\\)?",
     "antworten": [
      "\\(0{,}24\\)",
      "\\(0{,}76\\)",
      "\\(0{,}48\\)",
      "\\(0{,}08\\)"
     ],
     "fehler": [
      "Gegenwahrscheinlichkeit gebildet",
      "Balkenhöhe verdoppelt",
      "Balkenhöhe durch Trefferzahl geteilt"
     ]
    },
    {
     "frage": "Die Einzelbalken bei \\(k=2,3,4\\) haben die Höhen \\(0{,}15;0{,}25;0{,}20\\). Wie groß ist \\(P(2\\leq X\\leq4)\\)?",
     "antworten": [
      "\\(0{,}60\\)",
      "\\(0{,}25\\)",
      "\\(0{,}40\\)",
      "\\(0{,}10\\)"
     ],
     "fehler": [
      "Nur den mittleren Balken verwendet",
      "Balken bei 4 vergessen",
      "Größten und kleinsten Balken subtrahiert"
     ]
    },
    {
     "frage": "Die Einzelbalken bei \\(k=5,6,7\\) sind \\(0{,}18;0{,}12;0{,}05\\). Wie groß ist \\(P(X\\geq6)\\), wenn für größere \\(k\\) keine Balkenhöhe mehr positiv ist?",
     "antworten": [
      "\\(0{,}17\\)",
      "\\(0{,}30\\)",
      "\\(0{,}12\\)",
      "\\(0{,}95\\)"
     ],
     "fehler": [
      "Balken bei 5 statt bei 7 einbezogen",
      "Nur den Balken bei 6 verwendet",
      "Gegenwahrscheinlichkeit zum Balken bei 7 gebildet"
     ]
    },
    {
     "frage": "Die Einzelbalken bei \\(k=0,1,2\\) sind \\(0{,}10;0{,}30;0{,}40\\). Wie groß ist \\(P(X<2)\\)?",
     "antworten": [
      "\\(0{,}40\\)",
      "\\(0{,}80\\)",
      "\\(0{,}30\\)",
      "\\(0{,}20\\)"
     ],
     "fehler": [
      "Balken bei 2 trotz strenger Grenze einbezogen",
      "Nur den Balken bei 1 verwendet",
      "Restwahrscheinlichkeit statt Balkensumme gebildet"
     ]
    },
    {
     "frage": "Was gibt die Höhe eines Balkens über \\(k\\) in einem Histogramm der Einzelwahrscheinlichkeiten an?",
     "antworten": [
      "\\(P(X=k)\\)",
      "\\(P(X\\leq k)\\)",
      "\\(P(X\\geq k)\\)",
      "\\(P(X<k)\\)"
     ],
     "fehler": [
      "Einzel- mit kumulierter Wahrscheinlichkeit verwechselt",
      "Balken als obere Restwahrscheinlichkeit gedeutet",
      "Wert \\(k\\) fälschlich ausgeschlossen"
     ]
    },
    {
     "frage": "Einzelbalken: bei \\(k=1\\) Höhe \\(0{,}2\\), bei \\(k=2\\) Höhe \\(0{,}3\\). Wie groß ist \\(P(1\\leq X<3)\\)?",
     "antworten": [
      "\\(0{,}5\\)",
      "\\(0{,}3\\)",
      "\\(0{,}1\\)",
      "\\(0{,}06\\)"
     ],
     "fehler": [
      "Nur den Balken bei 2 verwendet",
      "Balkenhöhen subtrahiert",
      "Balkenhöhen multipliziert"
     ]
    },
    {
     "frage": "Einzelbalken: \\(P(X=0)=0{,}1\\), \\(P(X=1)=0{,}4\\), \\(P(X=2)=0{,}3\\). Wie groß ist \\(P(X\\leq1)\\)?",
     "antworten": [
      "\\(0{,}5\\)",
      "\\(0{,}4\\)",
      "\\(0{,}8\\)",
      "\\(0{,}3\\)"
     ],
     "fehler": [
      "Nur den Balken bei 1 verwendet",
      "Balken bei 2 zusätzlich einbezogen",
      "Nur den Balken bei 2 verwendet"
     ]
    },
    {
     "frage": "Einzelbalken bei \\(k=3\\) und \\(k=4\\) haben die Höhen \\(0{,}22\\) und \\(0{,}18\\). Welche Summe liefert \\(P(3\\leq X\\leq4)\\)?",
     "antworten": [
      "\\(0{,}22+0{,}18\\)",
      "\\(0{,}22-0{,}18\\)",
      "\\(1-0{,}22\\)",
      "\\(0{,}22\\cdot0{,}18\\)"
     ],
     "fehler": [
      "Einzelbalken subtrahiert",
      "Gegenwahrscheinlichkeit eines Balkens gebildet",
      "Einzelbalken multipliziert"
     ]
    },
    {
     "frage": "Die einzigen positiven Einzelbalken liegen bei \\(k=0,1,2\\) mit Höhen \\(0{,}25;0{,}50;0{,}25\\). Wie groß ist \\(P(X>0)\\)?",
     "antworten": [
      "\\(0{,}75\\)",
      "\\(0{,}25\\)",
      "\\(0{,}50\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Nur den ausgeschlossenen Balken bei 0 gewählt",
      "Nur den Balken bei 1 gewählt",
      "Balken bei 0 trotz strenger Grenze einbezogen"
     ]
    },
    {
     "frage": "Welche Balken werden für \\(P(2<X\\leq5)\\) in einer Einzeldarstellung addiert?",
     "antworten": [
      "Die Balken bei \\(3,4,5\\)",
      "Die Balken bei \\(2,3,4,5\\)",
      "Die Balken bei \\(3,4\\)",
      "Nur der Balken bei \\(5\\)"
     ],
     "fehler": [
      "Ausgeschlossene Untergrenze 2 einbezogen",
      "Eingeschlossene Obergrenze 5 ausgelassen",
      "Intervallwahrscheinlichkeit auf einen Einzelbalken reduziert"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__05",
   "nr": 5,
   "kurz": "Histogramm Kumul-Wkt",
   "kann": "Intervallwahrscheinlichkeiten der Binomialverteilung mithilfe eines Histogramms der kumulierten Wahrscheinlichkeiten bestimmen.",
   "fragen": [
    {
     "frage": "Ein kumulierter Balken bei \\(k=4\\) hat die Höhe \\(0{,}70\\). Was bedeutet sie?",
     "antworten": [
      "\\(P(X\\leq4)=0{,}70\\)",
      "\\(P(X=4)=0{,}70\\)",
      "\\(P(X\\geq4)=0{,}70\\)",
      "\\(P(X<4)=0{,}70\\)"
     ],
     "fehler": [
      "Kumulierte mit Einzelwahrscheinlichkeit verwechselt",
      "Kumulierte Unterseite als Oberseite gedeutet",
      "Wert 4 fälschlich ausgeschlossen"
     ]
    },
    {
     "frage": "Kumulierte Höhen: bei \\(k=3\\) \\(0{,}55\\), bei \\(k=4\\) \\(0{,}75\\). Wie groß ist \\(P(X=4)\\)?",
     "antworten": [
      "\\(0{,}20\\)",
      "\\(0{,}75\\)",
      "\\(0{,}55\\)",
      "\\(1{,}30\\)"
     ],
     "fehler": [
      "Kumulierte Höhe bei 4 direkt als Einzelwert verwendet",
      "Vorherige kumulierte Höhe als Einzelwert verwendet",
      "Kumulierte Höhen addiert"
     ]
    },
    {
     "frage": "Die kumulierte Höhe bei \\(k=5\\) ist \\(0{,}82\\). Wie groß ist \\(P(X\\geq6)\\)?",
     "antworten": [
      "\\(0{,}18\\)",
      "\\(0{,}82\\)",
      "\\(0{,}23\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Kumulierte Wahrscheinlichkeit statt Gegenwahrscheinlichkeit gewählt",
      "\\(1-0{,}82\\) falsch berechnet",
      "Mindestens 6 als sicher angenommen"
     ]
    },
    {
     "frage": "Kumulierte Höhen: bei \\(k=1\\) \\(0{,}25\\), bei \\(k=4\\) \\(0{,}80\\). Wie groß ist \\(P(2\\leq X\\leq4)\\)?",
     "antworten": [
      "\\(0{,}55\\)",
      "\\(1{,}05\\)",
      "\\(0{,}80\\)",
      "\\(0{,}25\\)"
     ],
     "fehler": [
      "Kumulierte Höhen addiert",
      "Nur obere kumulierte Höhe verwendet",
      "Nur abzuziehende untere Höhe verwendet"
     ]
    },
    {
     "frage": "Welche Höhen braucht man für \\(P(X=7)\\) in einer kumulierten Darstellung?",
     "antworten": [
      "Die Höhen bei \\(7\\) und \\(6\\)",
      "Nur die Höhe bei \\(7\\)",
      "Die Höhen bei \\(8\\) und \\(7\\)",
      "Die Höhen bei \\(7\\) und \\(0\\)"
     ],
     "fehler": [
      "Kumulierten Wert direkt als Einzelwert verwendet",
      "Einzelwahrscheinlichkeit für 8 vorbereitet",
      "Falsche Ausgangshöhe 0 gewählt"
     ]
    },
    {
     "frage": "Die kumulierte Höhe bei \\(k=2\\) ist \\(0{,}40\\). Wie groß ist \\(P(X>2)\\)?",
     "antworten": [
      "\\(0{,}60\\)",
      "\\(0{,}40\\)",
      "\\(0{,}20\\)",
      "\\(1\\)"
     ],
     "fehler": [
      "Kumulierten Anteil unverändert übernommen",
      "Gegenwahrscheinlichkeit falsch berechnet",
      "Mehr als 2 als sicher angenommen"
     ]
    },
    {
     "frage": "Kumulierte Höhen: bei \\(k=0\\) \\(0{,}10\\), bei \\(k=1\\) \\(0{,}35\\). Wie groß ist \\(P(X=1)\\)?",
     "antworten": [
      "\\(0{,}25\\)",
      "\\(0{,}35\\)",
      "\\(0{,}10\\)",
      "\\(0{,}45\\)"
     ],
     "fehler": [
      "Höhe bei 1 direkt verwendet",
      "Höhe bei 0 statt Differenz verwendet",
      "Kumulierte Höhen addiert"
     ]
    },
    {
     "frage": "Kumulierte Höhen: bei \\(k=4\\) \\(0{,}60\\), bei \\(k=8\\) \\(0{,}95\\). Wie groß ist \\(P(5\\leq X\\leq8)\\)?",
     "antworten": [
      "\\(0{,}35\\)",
      "\\(1{,}55\\)",
      "\\(0{,}95\\)",
      "\\(0{,}60\\)"
     ],
     "fehler": [
      "Kumulierte Höhen addiert",
      "Nur obere kumulierte Höhe verwendet",
      "Nur untere kumulierte Höhe verwendet"
     ]
    },
    {
     "frage": "Warum nehmen kumulierte Balkenhöhen mit wachsendem \\(k\\) nicht ab?",
     "antworten": [
      "Zu \\(P(X\\leq k)\\) kommen nur weitere Einzelwahrscheinlichkeiten hinzu.",
      "Jede Einzelwahrscheinlichkeit wird größer.",
      "Alle Balken haben dieselbe Höhe.",
      "Die Trefferwahrscheinlichkeit \\(p\\) wächst mit \\(k\\)."
     ],
     "fehler": [
      "Monotonie fälschlich jeder Einzelwahrscheinlichkeit zugeschrieben",
      "Kumulierte Darstellung als konstant gedeutet",
      "Parameter \\(p\\) fälschlich von \\(k\\) abhängig gemacht"
     ]
    },
    {
     "frage": "Die kumulierte Höhe bei \\(k=6\\) ist \\(0{,}92\\). Welcher Ausdruck liefert \\(P(X\\geq7)\\)?",
     "antworten": [
      "\\(1-0{,}92\\)",
      "\\(0{,}92\\)",
      "\\(1+0{,}92\\)",
      "\\(0{,}92-1\\)"
     ],
     "fehler": [
      "Kumulierten unteren Anteil direkt übernommen",
      "Gegenwahrscheinlichkeit addiert statt subtrahiert",
      "Subtraktionsreihenfolge vertauscht"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__06",
   "nr": 6,
   "kurz": "n, p oder k bestimmen",
   "kann": "die Versuchsanzahl, die Trefferwahrscheinlichkeit oder eine Trefferanzahl so bestimmen, dass eine Intervallwahrscheinlichkeit eine vorgegebene Bedingung erfüllt.",
   "fragen": [
    {
     "frage": "Welcher Ansatz passt zur Frage: Wie oft muss bei Trefferchance \\(0{,}4\\) mindestens versucht werden, damit mindestens 6 Treffer mit Wahrscheinlichkeit mindestens \\(0{,}5\\) auftreten?",
     "antworten": [
      "Kleinstes \\(n\\) mit \\(P(X\\geq6)\\geq0{,}5\\)",
      "Kleinstes \\(p\\) mit \\(P(X\\geq6)\\geq0{,}5\\)",
      "Größtes \\(k\\) mit \\(P(X\\geq k)\\geq0{,}5\\)",
      "Kleinstes \\(n\\) mit \\(P(X\\leq6)\\geq0{,}5\\)"
     ],
     "fehler": [
      "Gesuchtes \\(n\\) durch \\(p\\) ersetzt",
      "Gegebene Grenze 6 als gesucht behandelt",
      "Mindestens 6 mit höchstens 6 verwechselt"
     ]
    },
    {
     "frage": "Welcher Ansatz bestimmt den Mindestanteil \\(p\\), sodass höchstens 12 Treffer mit Wahrscheinlichkeit höchstens \\(0{,}2\\) auftreten?",
     "antworten": [
      "Kleinstes \\(p\\) mit \\(P(X\\leq12)\\leq0{,}2\\)",
      "Kleinstes \\(n\\) mit \\(P(X\\leq12)\\leq0{,}2\\)",
      "Größtes \\(k\\) mit \\(P(X\\leq k)\\leq0{,}2\\)",
      "Kleinstes \\(p\\) mit \\(P(X\\geq12)\\leq0{,}2\\)"
     ],
     "fehler": [
      "Gesuchtes \\(p\\) durch \\(n\\) ersetzt",
      "Gegebene Grenze als gesucht behandelt",
      "Höchstens mit mindestens verwechselt"
     ]
    },
    {
     "frage": "Welcher Ansatz passt zu „höchstens wie viele Treffer mit Wahrscheinlichkeit mindestens \\(0{,}75\\)“?",
     "antworten": [
      "Kleinstes \\(k\\) mit \\(P(X\\leq k)\\geq0{,}75\\)",
      "Kleinstes \\(n\\) mit \\(P(X\\leq k)\\geq0{,}75\\)",
      "Kleinstes \\(p\\) mit \\(P(X\\leq k)\\geq0{,}75\\)",
      "Größtes \\(k\\) mit \\(P(X\\geq k)\\geq0{,}75\\)"
     ],
     "fehler": [
      "Gesuchte Grenze durch Versuchsanzahl ersetzt",
      "Gesuchte Grenze durch Trefferwahrscheinlichkeit ersetzt",
      "Höchstens-Ereignis mit Mindestens-Ereignis vertauscht"
     ]
    },
    {
     "frage": "Bei festem \\(p\\) und festem \\(k\\): Wie verändert sich \\(P(X\\geq k)\\) typischerweise, wenn \\(n\\) wächst?",
     "antworten": [
      "Sie wächst oder bleibt gleich.",
      "Sie sinkt immer.",
      "Sie bleibt stets gleich.",
      "Sie wird zu \\(p\\)."
     ],
     "fehler": [
      "Monotonierichtung vertauscht",
      "Zusätzliche Versuche als wirkungslos behandelt",
      "Intervallwahrscheinlichkeit mit Einzelparameter gleichgesetzt"
     ]
    },
    {
     "frage": "Bei festem \\(n,k\\): Wie verändert sich \\(P(X\\leq k)\\), wenn \\(p\\) wächst?",
     "antworten": [
      "Sie sinkt oder bleibt gleich.",
      "Sie wächst immer.",
      "Sie bleibt stets gleich.",
      "Sie wird gleich \\(k\\)."
     ],
     "fehler": [
      "Monotonierichtung vertauscht",
      "Einfluss von \\(p\\) bestritten",
      "Wahrscheinlichkeit mit Treffergrenze gleichgesetzt"
     ]
    },
    {
     "frage": "Bei festem \\(n,p\\): Wie verändert sich \\(P(X\\geq k)\\), wenn \\(k\\) wächst?",
     "antworten": [
      "Sie sinkt oder bleibt gleich.",
      "Sie wächst immer.",
      "Sie bleibt stets gleich.",
      "Sie wird gleich \\(k/n\\)."
     ],
     "fehler": [
      "Monotonierichtung vertauscht",
      "Einfluss der Grenze bestritten",
      "Intervallwahrscheinlichkeit als einfachen Anteil gedeutet"
     ]
    },
    {
     "frage": "Gesucht ist das kleinste \\(n\\) mit \\(P(X\\geq12)\\geq0{,}30\\). Für \\(n=20\\) gilt \\(0{,}27\\), für \\(n=21\\) gilt \\(0{,}33\\). Welches \\(n\\) passt?",
     "antworten": [
      "\\(21\\)",
      "\\(20\\)",
      "\\(12\\)",
      "\\(22\\)"
     ],
     "fehler": [
      "Prüfwert unter 0,30 akzeptiert",
      "Treffergrenze statt Versuchsanzahl gewählt",
      "Kleinsten bestätigten Wert unnötig überschritten"
     ]
    },
    {
     "frage": "Gesucht ist das kleinste \\(p\\) in Hundertstelschritten mit \\(P(X\\leq10)\\leq0{,}30\\). Prüfwerte: \\(p=0{,}40:0{,}34\\), \\(p=0{,}41:0{,}28\\). Ergebnis?",
     "antworten": [
      "\\(p=0{,}41\\)",
      "\\(p=0{,}40\\)",
      "\\(p=0{,}30\\)",
      "\\(p=0{,}42\\)"
     ],
     "fehler": [
      "Prüfwert über 0,30 akzeptiert",
      "Schranke als Trefferwahrscheinlichkeit übernommen",
      "Kleinsten bestätigten Wert überschritten"
     ]
    },
    {
     "frage": "Gesucht ist das größte \\(k\\) mit \\(P(X\\geq k)\\geq0{,}80\\). Prüfwerte: \\(k=4:0{,}84\\), \\(k=5:0{,}76\\). Ergebnis?",
     "antworten": [
      "\\(k=4\\)",
      "\\(k=5\\)",
      "\\(k=0{,}80\\)",
      "\\(k=3\\)"
     ],
     "fehler": [
      "Prüfwert unter 0,80 akzeptiert",
      "Wahrscheinlichkeitsschranke als Trefferzahl gewählt",
      "Größten zulässigen Wert unterschritten"
     ]
    },
    {
     "frage": "Gesucht ist das größte \\(n\\) mit \\(P(X\\leq5)\\geq0{,}70\\). Prüfwerte: \\(n=9:0{,}74\\), \\(n=10:0{,}68\\). Ergebnis?",
     "antworten": [
      "\\(n=9\\)",
      "\\(n=10\\)",
      "\\(n=5\\)",
      "\\(n=8\\)"
     ],
     "fehler": [
      "Prüfwert unter 0,70 akzeptiert",
      "Treffergrenze statt Versuchsanzahl gewählt",
      "Größten zulässigen Wert unnötig unterschritten"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__07",
   "nr": 7,
   "kurz": "Kenngrößen direkt berechnen",
   "kann": "aus zwei der Größen Versuchsanzahl, Trefferwahrscheinlichkeit und Erwartungswert die übrigen Kenngrößen einer binomialverteilten Zufallsgröße berechnen.",
   "fragen": [
    {
     "frage": "Welche Formel berechnet den Erwartungswert einer Binomialverteilung?",
     "antworten": [
      "\\(\\mu=np\\)",
      "\\(\\mu=n(1-p)\\)",
      "\\(\\mu=\\sqrt{np(1-p)}\\)",
      "\\(\\mu=n/p\\)"
     ],
     "fehler": [
      "Erwartete Nieten statt Treffer berechnet",
      "Standardabweichungsformel gewählt",
      "Multiplikation durch Division ersetzt"
     ]
    },
    {
     "frage": "Welche Formel berechnet die Standardabweichung einer Binomialverteilung?",
     "antworten": [
      "\\(\\sigma=\\sqrt{np(1-p)}\\)",
      "\\(\\sigma=np(1-p)\\)",
      "\\(\\sigma=np\\)",
      "\\(\\sigma=\\sqrt{np}\\)"
     ],
     "fehler": [
      "Varianz statt Standardabweichung angegeben",
      "Erwartungswertformel gewählt",
      "Faktor \\(1-p\\) vergessen"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(4;0{,}5)\\): Wie groß ist \\(\\mu\\)?",
     "antworten": [
      "\\(2\\)",
      "\\(4\\)",
      "\\(0{,}5\\)",
      "\\(8\\)"
     ],
     "fehler": [
      "Versuchsanzahl unverändert übernommen",
      "Trefferwahrscheinlichkeit statt Erwartungswert gewählt",
      "Durch \\(p\\) geteilt statt mit \\(p\\) multipliziert"
     ]
    },
    {
     "frage": "Für \\(X\\sim B(25;0{,}2)\\): Wie groß ist \\(\\sigma\\)?",
     "antworten": [
      "\\(2\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(\\sqrt{5}\\)"
     ],
     "fehler": [
      "Varianz statt Standardabweichung gewählt",
      "Erwartungswert statt Standardabweichung gewählt",
      "Faktor \\(1-p\\) vergessen"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung sind \\(n\\) und \\(\\mu\\) bekannt. Welche Formel liefert \\(p\\)?",
     "antworten": [
      "\\(p=\\frac{\\mu}{n}\\)",
      "\\(p=\\frac{n}{\\mu}\\)",
      "\\(p=n\\mu\\)",
      "\\(p=1-\\mu\\)"
     ],
     "fehler": [
      "Quotient umgekehrt",
      "Multipliziert statt dividiert",
      "Erwartungswert fälschlich direkt von 1 abgezogen"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(n=25\\), \\(\\mu=5\\). Wie groß ist \\(p\\)?",
     "antworten": [
      "\\(0{,}2\\)",
      "\\(5\\)",
      "\\(0{,}8\\)",
      "\\(0{,}04\\)"
     ],
     "fehler": [
      "Erwartungswert als Wahrscheinlichkeit verwendet",
      "Nietenwahrscheinlichkeit statt Trefferwahrscheinlichkeit gewählt",
      "Kehrwert von \\(n\\) statt \\(\\mu/n\\) gebildet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(n=9\\), \\(\\mu=3\\). Wie groß ist \\(\\sigma\\)?",
     "antworten": [
      "\\(\\sqrt{2}\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(\\sqrt{3}\\)"
     ],
     "fehler": [
      "Varianz statt Standardabweichung gewählt",
      "Erwartungswert gewählt",
      "Faktor \\(1-p\\) vergessen"
     ]
    },
    {
     "frage": "Wie wird \\(\\mu=np\\) nach \\(n\\) umgestellt?",
     "antworten": [
      "\\(n=\\frac{\\mu}{p}\\)",
      "\\(n=\\frac{p}{\\mu}\\)",
      "\\(n=\\mu p\\)",
      "\\(n=\\mu-p\\)"
     ],
     "fehler": [
      "Quotient umgekehrt",
      "Multipliziert statt dividiert",
      "Subtrahiert statt dividiert"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}2\\), \\(\\mu=5\\). Wie groß ist \\(n\\)?",
     "antworten": [
      "\\(25\\)",
      "\\(1\\)",
      "\\(5\\)",
      "\\(4\\)"
     ],
     "fehler": [
      "\\(\\mu p\\) statt \\(\\mu/p\\) berechnet",
      "Erwartungswert übernommen",
      "\\(\\mu(1-p)\\) statt \\(\\mu/p\\) berechnet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}5\\), \\(\\mu=8\\). Wie groß ist \\(\\sigma\\)?",
     "antworten": [
      "\\(2\\)",
      "\\(4\\)",
      "\\(8\\)",
      "\\(\\sqrt{8}\\)"
     ],
     "fehler": [
      "Varianz statt Standardabweichung gewählt",
      "Erwartungswert gewählt",
      "Faktor \\(1-p\\) vergessen"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__08",
   "nr": 8,
   "kurz": "Kenngrößen aus σ berechnen",
   "kann": "aus der Standardabweichung und der Trefferwahrscheinlichkeit oder dem Erwartungswert die übrigen Kenngrößen einer binomialverteilten Zufallsgröße berechnen.",
   "fragen": [
    {
     "frage": "Für eine Binomialverteilung sind \\(\\mu\\) und \\(\\sigma\\) bekannt. Welche Identität hilft, \\(p\\) zu bestimmen?",
     "antworten": [
      "\\(\\sigma^2=\\mu(1-p)\\)",
      "\\(\\sigma=\\mu(1-p)\\)",
      "\\(\\sigma^2=\\mu p\\)",
      "\\(\\sigma^2=\\mu/p\\)"
     ],
     "fehler": [
      "Quadrat der Standardabweichung vergessen",
      "Faktor \\(1-p\\) durch \\(p\\) ersetzt",
      "Multiplikation mit \\(1-p\\) durch Division durch \\(p\\) ersetzt"
     ]
    },
    {
     "frage": "Wie wird \\(\\sigma^2=np(1-p)\\) nach \\(n\\) umgestellt?",
     "antworten": [
      "\\(n=\\frac{\\sigma^2}{p(1-p)}\\)",
      "\\(n=\\frac{\\sigma}{p(1-p)}\\)",
      "\\(n=\\sigma^2p(1-p)\\)",
      "\\(n=\\frac{p(1-p)}{\\sigma^2}\\)"
     ],
     "fehler": [
      "Standardabweichung nicht quadriert",
      "Multipliziert statt dividiert",
      "Quotient umgekehrt"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(\\mu=5\\), \\(\\sigma=2\\). Wie groß ist \\(p\\)?",
     "antworten": [
      "\\(0{,}2\\)",
      "\\(0{,}8\\)",
      "\\(0{,}4\\)",
      "\\(4\\)"
     ],
     "fehler": [
      "\\(\\sigma^2/\\mu\\) als \\(p\\) statt als \\(1-p\\) verwendet",
      "\\(\\sigma/\\mu\\) statt \\(1-\\sigma^2/\\mu\\) berechnet",
      "Varianz als Wahrscheinlichkeit verwendet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(\\mu=5\\), \\(\\sigma=2\\). Wie groß ist \\(n\\)?",
     "antworten": [
      "\\(25\\)",
      "\\(5\\)",
      "\\(10\\)",
      "\\(4\\)"
     ],
     "fehler": [
      "Erwartungswert übernommen",
      "Mit \\(\\sigma\\) multipliziert statt durch \\(p\\) geteilt",
      "Varianz als Versuchsanzahl verwendet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(\\mu=3\\), \\(\\sigma=\\sqrt{2}\\). Wie groß ist \\(p\\)?",
     "antworten": [
      "\\(\\frac{1}{3}\\)",
      "\\(\\frac{2}{3}\\)",
      "\\(\\frac{\\sqrt{2}}{3}\\)",
      "\\(2\\)"
     ],
     "fehler": [
      "\\(\\sigma^2/\\mu\\) als \\(p\\) statt als \\(1-p\\) verwendet",
      "\\(\\sigma/\\mu\\) statt Varianz durch Erwartungswert verwendet",
      "Varianz als Wahrscheinlichkeit verwendet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(\\mu=8\\), \\(\\sigma=2\\). Wie groß ist \\(n\\)?",
     "antworten": [
      "\\(16\\)",
      "\\(8\\)",
      "\\(4\\)",
      "\\(32\\)"
     ],
     "fehler": [
      "Erwartungswert übernommen",
      "Varianz als Versuchsanzahl verwendet",
      "Mit \\(1/p\\) doppelt multipliziert"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}5\\), \\(\\sigma=1\\). Wie groß ist \\(n\\)?",
     "antworten": [
      "\\(4\\)",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0{,}25\\)"
     ],
     "fehler": [
      "Nur durch \\(p\\) geteilt",
      "Standardabweichung als Versuchsanzahl übernommen",
      "\\(p(1-p)\\) statt Quotient berechnet"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}5\\), \\(\\sigma=2\\). Wie groß ist \\(\\mu\\)?",
     "antworten": [
      "\\(8\\)",
      "\\(16\\)",
      "\\(4\\)",
      "\\(2\\)"
     ],
     "fehler": [
      "Versuchsanzahl übernommen",
      "Varianz statt Erwartungswert gewählt",
      "Standardabweichung übernommen"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}2\\), \\(\\sigma=2\\). Wie groß ist \\(n\\)?",
     "antworten": [
      "\\(25\\)",
      "\\(20\\)",
      "\\(5\\)",
      "\\(4\\)"
     ],
     "fehler": [
      "Durch \\(p\\) geteilt, aber \\(1-p\\) vergessen",
      "Späteren Erwartungswert statt \\(n\\) gewählt",
      "Varianz als Versuchsanzahl übernommen"
     ]
    },
    {
     "frage": "Für eine Binomialverteilung gilt \\(p=0{,}75\\), \\(\\sigma=\\sqrt{3}\\). Welches Paar \\((n;\\mu)\\) folgt?",
     "antworten": [
      "\\((16;12)\\)",
      "\\((12;16)\\)",
      "\\((4;3)\\)",
      "\\((16;4)\\)"
     ],
     "fehler": [
      "Versuchsanzahl und Erwartungswert vertauscht",
      "Varianz fälschlich direkt durch \\(p\\) geteilt",
      "Erwartete Nieten statt Treffer als \\(\\mu\\) verwendet"
     ]
    }
   ]
  },
  {
   "id": "stochastik__binomialverteilung__09",
   "nr": 9,
   "kurz": "Umgebungen des Erwartungswerts",
   "kann": "Wahrscheinlichkeiten für absolute, relative und Sigma-Umgebungen des Erwartungswerts einer binomialverteilten Zufallsgröße berechnen.",
   "fragen": [
    {
     "frage": "Es ist \\(\\mu=7{,}5\\). Welche reelle absolute Umgebung beschreibt „Abweichung höchstens 2“?",
     "antworten": [
      "\\(5{,}5\\leq X\\leq9{,}5\\)",
      "\\(5\\leq X\\leq10\\)",
      "\\(2\\leq X\\leq7{,}5\\)",
      "\\(7{,}5\\leq X\\leq9{,}5\\)"
     ],
     "fehler": [
      "Grenzen bereits nach außen gerundet",
      "Abweichung 2 als untere Grenze verwendet",
      "Nur die obere Hälfte der Umgebung betrachtet"
     ]
    },
    {
     "frage": "Es ist \\(\\mu=8{,}2\\). Welche ganzzahlige Umgebung gehört zur absoluten Abweichung höchstens \\(1{,}5\\)?",
     "antworten": [
      "\\(7\\leq X\\leq9\\)",
      "\\(6\\leq X\\leq10\\)",
      "\\(7\\leq X\\leq10\\)",
      "\\(6\\leq X\\leq9\\)"
     ],
     "fehler": [
      "Beide reellen Grenzen nach außen gerundet",
      "Obere Grenze nach außen gerundet",
      "Untere Grenze nach außen gerundet"
     ]
    },
    {
     "frage": "Es ist \\(\\mu=7{,}5\\). Wie groß ist der Radius einer relativen \\(10\\,\\%\\)-Umgebung?",
     "antworten": [
      "\\(0{,}75\\)",
      "\\(0{,}10\\)",
      "\\(7{,}5\\)",
      "\\(75\\)"
     ],
     "fehler": [
      "Prozentsatz ohne Multiplikation mit \\(\\mu\\) übernommen",
      "Erwartungswert statt Anteil gewählt",
      "Prozentangabe ohne Division durch 100 multipliziert"
     ]
    },
    {
     "frage": "Für ganzzahliges \\(X\\): Welche Grenzen folgen bei \\(\\mu=7{,}5\\) und höchstens \\(10\\,\\%\\) Abweichung?",
     "antworten": [
      "\\(7\\leq X\\leq8\\)",
      "\\(6\\leq X\\leq9\\)",
      "\\(7\\leq X\\leq9\\)",
      "\\(6\\leq X\\leq8\\)"
     ],
     "fehler": [
      "Reelle Grenzen 6,75 und 8,25 nach außen gerundet",
      "Obere Grenze nach außen gerundet",
      "Untere Grenze nach außen gerundet"
     ]
    },
    {
     "frage": "Welche Faktoren begrenzen eine relative \\(r\\)-Umgebung von \\(\\mu\\)?",
     "antworten": [
      "\\((1-r)\\mu\\) und \\((1+r)\\mu\\)",
      "\\(\\mu-r\\) und \\(\\mu+r\\)",
      "\\(\\mu-r\\sigma\\) und \\(\\mu+r\\sigma\\)",
      "\\(r\\mu\\) und \\(\\mu\\)"
     ],
     "fehler": [
      "Absolute statt relative Umgebung gebildet",
      "Sigma- statt relative Umgebung gebildet",
      "Nur Radius und Erwartungswert statt beider Grenzen angegeben"
     ]
    },
    {
     "frage": "Es ist \\(\\mu=10\\) und \\(\\sigma=2\\). Welche Grenzen hat die \\(2\\sigma\\)-Umgebung?",
     "antworten": [
      "\\(6\\leq X\\leq14\\)",
      "\\(8\\leq X\\leq12\\)",
      "\\(4\\leq X\\leq16\\)",
      "\\(2\\leq X\\leq20\\)"
     ],
     "fehler": [
      "Nur eine Standardabweichung verwendet",
      "Drei statt zwei Standardabweichungen verwendet",
      "Faktoren und Kennzahlen als Grenzen verwendet"
     ]
    },
    {
     "frage": "Für ganzzahliges \\(X\\): Welche Grenzen folgen aus \\(2{,}92\\leq X\\leq12{,}08\\)?",
     "antworten": [
      "\\(3\\leq X\\leq12\\)",
      "\\(2\\leq X\\leq13\\)",
      "\\(3\\leq X\\leq13\\)",
      "\\(2\\leq X\\leq12\\)"
     ],
     "fehler": [
      "Beide Grenzen nach außen gerundet",
      "Obere Grenze nach außen gerundet",
      "Untere Grenze nach außen gerundet"
     ]
    },
    {
     "frage": "Es ist \\(\\mu=12{,}5\\) und \\(\\sigma=1{,}5\\). Welche ganzzahligen Grenzen hat die \\(2\\sigma\\)-Umgebung?",
     "antworten": [
      "\\(10\\leq X\\leq15\\)",
      "\\(9\\leq X\\leq16\\)",
      "\\(10\\leq X\\leq16\\)",
      "\\(9\\leq X\\leq15\\)"
     ],
     "fehler": [
      "Reelle Grenzen 9,5 und 15,5 nach außen gerundet",
      "Obere Grenze nach außen gerundet",
      "Untere Grenze nach außen gerundet"
     ]
    },
    {
     "frage": "Es ist \\(\\mu=10\\). Welche ganzzahligen Werte gehören zu „um mindestens 3 vom Erwartungswert abweichen“?",
     "antworten": [
      "\\(X\\leq7\\) oder \\(X\\geq13\\)",
      "\\(7\\leq X\\leq13\\)",
      "\\(X\\leq6\\) oder \\(X\\geq14\\)",
      "\\(X\\geq13\\)"
     ],
     "fehler": [
      "innerhalb statt außerhalb der Grenzen",
      "Grenzen fälschlich ausgeschlossen",
      "nur eine Seite betrachtet"
     ]
    },
    {
     "frage": "Welches Ereignis ist das Gegenereignis zu \\(|X-\\mu|\\leq4\\)?",
     "antworten": [
      "\\(|X-\\mu|>4\\)",
      "\\(|X-\\mu|\\geq4\\)",
      "\\(|X-\\mu|<4\\)",
      "\\(|X-\\mu|=4\\)"
     ],
     "fehler": [
      "Randwerte 4 fälschlich beiden Ereignissen zugeordnet",
      "Inneres Ereignis nur streng formuliert",
      "Nur die Randwerte statt des gesamten Gegenereignisses gewählt"
     ]
    }
   ]
  }
 ]
};
