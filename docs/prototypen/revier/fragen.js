// Erzeugt von build_fragen.py aus test/ und _data/checks.json. Nicht von Hand bearbeiten.
window.REVIER_DATEN = {
 "lernbereiche": [
  {
   "gebiet": "stochastik",
   "lernbereich": "zufallsgroessen",
   "titel": "Zufallsgrößen",
   "url": "https://www.mathechecks.de/lernbereiche/stochastik/zufallsgroessen/",
   "checks": [
    {
     "id": "stochastik__zufallsgroessen__01",
     "nr": 1,
     "kurz": "Verteilung aufstellen",
     "kann": "die Wahrscheinlichkeitsverteilung einer Zufallsgröße aus einem Baumdiagramm aufstellen.",
     "fragen": [
      {
       "frage": "Ein Pfad im Baumdiagramm hat die Äste \\(0{,}5\\) und \\(0{,}4\\). Wie groß ist seine Wahrscheinlichkeit?",
       "antworten": [
        "\\(0{,}2\\)",
        "\\(0{,}9\\)",
        "\\(0{,}1\\)",
        "\\(0{,}45\\)"
       ],
       "fehler": [
        "Wahrscheinlichkeiten addiert statt multipliziert",
        "Differenz gebildet",
        "Mittelwert gebildet"
       ],
       "vorlage": {
        "frage": "Ein Pfad im Baumdiagramm hat die Äste \\([[a]]\\) und \\([[b]]\\). Wie groß ist seine Wahrscheinlichkeit?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "a*b",
        "f1": "a+b",
        "f2": "abs(a-b)",
        "f3": "(a+b)/2"
       },
       "varianten": [
        {
         "a": "0{,}5",
         "b": "0{,}4",
         "r": "0{,}2",
         "f1": "0{,}9",
         "f2": "0{,}1",
         "f3": "0{,}45"
        },
        {
         "a": "0{,}6",
         "b": "0{,}3",
         "r": "0{,}18",
         "f1": "0{,}9",
         "f2": "0{,}3",
         "f3": "0{,}45"
        },
        {
         "a": "0{,}8",
         "b": "0{,}5",
         "r": "0{,}4",
         "f1": "1{,}3",
         "f2": "0{,}3",
         "f3": "0{,}65"
        },
        {
         "a": "0{,}7",
         "b": "0{,}2",
         "r": "0{,}14",
         "f1": "0{,}9",
         "f2": "0{,}5",
         "f3": "0{,}45"
        },
        {
         "a": "0{,}4",
         "b": "0{,}3",
         "r": "0{,}12",
         "f1": "0{,}7",
         "f2": "0{,}1",
         "f3": "0{,}35"
        },
        {
         "a": "0{,}9",
         "b": "0{,}6",
         "r": "0{,}54",
         "f1": "1{,}5",
         "f2": "0{,}3",
         "f3": "0{,}75"
        }
       ]
      },
      {
       "frage": "Zwei Pfade führen zum selben Wert von \\(X\\), ihre Wahrscheinlichkeiten sind \\(0{,}12\\) und \\(0{,}28\\). Wie groß ist \\(P(X=x_i)\\) für diesen Wert?",
       "antworten": [
        "\\(0{,}4\\)",
        "\\(0{,}0336\\)",
        "\\(0{,}28\\)",
        "\\(0{,}16\\)"
       ],
       "fehler": [
        "Pfadwahrscheinlichkeiten multipliziert",
        "Nur einen Pfad berücksichtigt",
        "Differenz gebildet"
       ],
       "vorlage": {
        "frage": "Zwei Pfade führen zum selben Wert von \\(X\\), ihre Wahrscheinlichkeiten sind \\([[a]]\\) und \\([[b]]\\). Wie groß ist \\(P(X=x_i)\\) für diesen Wert?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[b]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "a+b",
        "f1": "a*b",
        "f3": "b-a"
       },
       "varianten": [
        {
         "a": "0{,}12",
         "b": "0{,}28",
         "r": "0{,}4",
         "f1": "0{,}0336",
         "f3": "0{,}16"
        },
        {
         "a": "0{,}15",
         "b": "0{,}25",
         "r": "0{,}4",
         "f1": "0{,}0375",
         "f3": "0{,}1"
        },
        {
         "a": "0{,}08",
         "b": "0{,}32",
         "r": "0{,}4",
         "f1": "0{,}0256",
         "f3": "0{,}24"
        },
        {
         "a": "0{,}20",
         "b": "0{,}30",
         "r": "0{,}5",
         "f1": "0{,}06",
         "f3": "0{,}1"
        },
        {
         "a": "0{,}18",
         "b": "0{,}24",
         "r": "0{,}42",
         "f1": "0{,}0432",
         "f3": "0{,}06"
        },
        {
         "a": "0{,}10",
         "b": "0{,}35",
         "r": "0{,}45",
         "f1": "0{,}035",
         "f3": "0{,}25"
        }
       ]
      },
      {
       "frage": "Was ist bei Pfaden zu tun, die zum selben Wert der Zufallsgröße führen?",
       "antworten": [
        "Ihre Wahrscheinlichkeiten addieren",
        "Ihre Wahrscheinlichkeiten multiplizieren",
        "Den Wert doppelt in die Tabelle schreiben",
        "Nur den wahrscheinlicheren Pfad nehmen"
       ],
       "fehler": [
        "Pfadmultiplikations- statt Pfadadditionsregel",
        "Gleiche Werte nicht zusammengefasst",
        "Einen Pfad weggelassen"
       ]
      },
      {
       "frage": "Ein Spiel kostet 2 € Einsatz, bei einem Treffer werden 5 € ausgezahlt. \\(X\\) ist der Gewinn. Welchen Wert hat \\(X\\) bei einem Treffer?",
       "antworten": [
        "\\(3\\)",
        "\\(5\\)",
        "\\(7\\)",
        "\\(-2\\)"
       ],
       "fehler": [
        "Auszahlung statt Gewinn",
        "Einsatz addiert",
        "Wert bei Niete"
       ],
       "vorlage": {
        "frage": "Ein Spiel kostet [[e]] € Einsatz, bei einem Treffer werden [[a]] € ausgezahlt. \\(X\\) ist der Gewinn. Welchen Wert hat \\(X\\) bei einem Treffer?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[a]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "a-e",
        "f2": "a+e",
        "f3": "-e"
       },
       "varianten": [
        {
         "e": "2",
         "a": "5",
         "r": "3",
         "f2": "7",
         "f3": "-2"
        },
        {
         "e": "1",
         "a": "4",
         "r": "3",
         "f2": "5",
         "f3": "-1"
        },
        {
         "e": "3",
         "a": "10",
         "r": "7",
         "f2": "13",
         "f3": "-3"
        },
        {
         "e": "2",
         "a": "8",
         "r": "6",
         "f2": "10",
         "f3": "-2"
        },
        {
         "e": "5",
         "a": "20",
         "r": "15",
         "f2": "25",
         "f3": "-5"
        },
        {
         "e": "4",
         "a": "6",
         "r": "2",
         "f2": "10",
         "f3": "-4"
        }
       ]
      },
      {
       "frage": "Ein Spiel kostet 2 € Einsatz. \\(X\\) ist der Gewinn. Welchen Wert hat \\(X\\) bei einer Niete?",
       "antworten": [
        "\\(-2\\)",
        "\\(0\\)",
        "\\(2\\)",
        "\\(-4\\)"
       ],
       "fehler": [
        "Einsatz nicht abgezogen",
        "Vorzeichen vergessen",
        "Einsatz doppelt abgezogen"
       ],
       "vorlage": {
        "frage": "Ein Spiel kostet [[e]] € Einsatz. \\(X\\) ist der Gewinn. Welchen Wert hat \\(X\\) bei einer Niete?",
        "antworten": [
         "\\([[r]]\\)",
         "\\(0\\)",
         "\\([[e]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "-e",
        "f3": "-2*e"
       },
       "varianten": [
        {
         "e": "2",
         "r": "-2",
         "f3": "-4"
        },
        {
         "e": "1",
         "r": "-1",
         "f3": "-2"
        },
        {
         "e": "3",
         "r": "-3",
         "f3": "-6"
        },
        {
         "e": "5",
         "r": "-5",
         "f3": "-10"
        },
        {
         "e": "4",
         "r": "-4",
         "f3": "-8"
        }
       ]
      },
      {
       "frage": "Ein Glücksrad hat drei gleich große Felder mit den Auszahlungen 0 €, 0 € und 3 €, der Einsatz beträgt 1 €. \\(X\\) ist der Gewinn. Welche Werte kann \\(X\\) annehmen?",
       "antworten": [
        "\\(-1\\) und \\(2\\)",
        "\\(0\\) und \\(3\\)",
        "\\(-1\\), \\(-1\\) und \\(2\\)",
        "\\(0\\) und \\(2\\)"
       ],
       "fehler": [
        "Auszahlung statt Gewinn",
        "gleiche Werte doppelt aufgeführt",
        "Einsatz nur beim Gewinnfeld berücksichtigt"
       ],
       "vorlage": {
        "frage": "Ein Glücksrad hat drei gleich große Felder mit den Auszahlungen 0 €, 0 € und [[a]] €, der Einsatz beträgt [[e]] €. \\(X\\) ist der Gewinn. Welche Werte kann \\(X\\) annehmen?",
        "antworten": [
         "\\(-[[e]]\\) und \\([[g]]\\)",
         "\\(0\\) und \\([[a]]\\)",
         "\\(-[[e]]\\), \\(-[[e]]\\) und \\([[g]]\\)",
         "\\(0\\) und \\([[g]]\\)"
        ]
       },
       "rechnung": {
        "g": "a-e"
       },
       "varianten": [
        {
         "a": "3",
         "e": "1",
         "g": "2"
        },
        {
         "a": "5",
         "e": "2",
         "g": "3"
        },
        {
         "a": "4",
         "e": "1",
         "g": "3"
        },
        {
         "a": "6",
         "e": "2",
         "g": "4"
        },
        {
         "a": "10",
         "e": "3",
         "g": "7"
        }
       ]
      },
      {
       "frage": "Eine Münze wird zweimal geworfen, \\(X\\) ist die Anzahl der Wappen. Wie groß ist \\(P(X=1)\\)?",
       "antworten": [
        "\\(0{,}5\\)",
        "\\(0{,}25\\)",
        "\\(\\frac{1}{3}\\)",
        "\\(0{,}75\\)"
       ],
       "fehler": [
        "nur einen der beiden Pfade berücksichtigt",
        "drei Werte als gleich wahrscheinlich angenommen",
        "Gegenwahrscheinlichkeit eines Pfads"
       ]
      },
      {
       "frage": "In einer Verteilungstabelle stehen die Wahrscheinlichkeiten \\(0{,}5\\), \\(0{,}3\\) und \\(0{,}1\\). Was folgt?",
       "antworten": [
        "Es fehlt eine Wahrscheinlichkeit von \\(0{,}1\\)",
        "Die Tabelle ist vollständig",
        "Es fehlt eine Wahrscheinlichkeit von \\(0{,}9\\)",
        "Die Werte müssen addiert \\(0\\) ergeben"
       ],
       "fehler": [
        "Summenbedingung nicht geprüft",
        "Summe statt Ergänzung zu 1",
        "Wahrscheinlichkeiten mit Werten verwechselt"
       ],
       "vorlage": {
        "frage": "In einer Verteilungstabelle stehen die Wahrscheinlichkeiten \\([[a]]\\), \\([[b]]\\) und \\([[c]]\\). Was folgt?",
        "antworten": [
         "Es fehlt eine Wahrscheinlichkeit von \\([[r]]\\)",
         "Die Tabelle ist vollständig",
         "Es fehlt eine Wahrscheinlichkeit von \\([[s]]\\)",
         "Die Werte müssen addiert \\(0\\) ergeben"
        ]
       },
       "rechnung": {
        "r": "1-(a+b+c)",
        "s": "a+b+c"
       },
       "varianten": [
        {
         "a": "0{,}5",
         "b": "0{,}3",
         "c": "0{,}1",
         "r": "0{,}1",
         "s": "0{,}9"
        },
        {
         "a": "0{,}4",
         "b": "0{,}3",
         "c": "0{,}1",
         "r": "0{,}2",
         "s": "0{,}8"
        },
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "c": "0{,}1",
         "r": "0{,}4",
         "s": "0{,}6"
        },
        {
         "a": "0{,}3",
         "b": "0{,}3",
         "c": "0{,}1",
         "r": "0{,}3",
         "s": "0{,}7"
        },
        {
         "a": "0{,}25",
         "b": "0{,}35",
         "c": "0{,}15",
         "r": "0{,}25",
         "s": "0{,}75"
        }
       ]
      },
      {
       "frage": "Zwei unabhängige Fehler treten mit \\(0{,}1\\) und \\(0{,}2\\) auf. Wie groß ist die Wahrscheinlichkeit für beide Fehler?",
       "antworten": [
        "\\(0{,}02\\)",
        "\\(0{,}3\\)",
        "\\(0{,}72\\)",
        "\\(0{,}2\\)"
       ],
       "fehler": [
        "Addiert statt multipliziert",
        "Wahrscheinlichkeit für keinen Fehler",
        "Nur den größeren Fehler genommen"
       ],
       "vorlage": {
        "frage": "Zwei unabhängige Fehler treten mit \\([[a]]\\) und \\([[b]]\\) auf. Wie groß ist die Wahrscheinlichkeit für beide Fehler?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[b]]\\)"
        ]
       },
       "rechnung": {
        "r": "a*b",
        "f1": "a+b",
        "f2": "(1-a)*(1-b)"
       },
       "varianten": [
        {
         "a": "0{,}1",
         "b": "0{,}2",
         "r": "0{,}02",
         "f1": "0{,}3",
         "f2": "0{,}72"
        },
        {
         "a": "0{,}1",
         "b": "0{,}3",
         "r": "0{,}03",
         "f1": "0{,}4",
         "f2": "0{,}63"
        },
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "r": "0{,}06",
         "f1": "0{,}5",
         "f2": "0{,}56"
        },
        {
         "a": "0{,}1",
         "b": "0{,}4",
         "r": "0{,}04",
         "f1": "0{,}5",
         "f2": "0{,}54"
        },
        {
         "a": "0{,}2",
         "b": "0{,}5",
         "r": "0{,}1",
         "f1": "0{,}7",
         "f2": "0{,}4"
        },
        {
         "a": "0{,}05",
         "b": "0{,}2",
         "r": "0{,}01",
         "f1": "0{,}25",
         "f2": "0{,}76"
        }
       ]
      },
      {
       "frage": "Zwei unabhängige Fehler treten mit \\(0{,}1\\) und \\(0{,}2\\) auf. Welcher Term liefert die Wahrscheinlichkeit für genau einen Fehler?",
       "antworten": [
        "\\(0{,}1\\cdot0{,}8+0{,}9\\cdot0{,}2\\)",
        "\\(0{,}1+0{,}2\\)",
        "\\(0{,}1\\cdot0{,}2\\)",
        "\\(0{,}9\\cdot0{,}8\\)"
       ],
       "fehler": [
        "Gegenwahrscheinlichkeiten vergessen",
        "Wahrscheinlichkeit für beide Fehler",
        "Wahrscheinlichkeit für keinen Fehler"
       ],
       "vorlage": {
        "frage": "Zwei unabhängige Fehler treten mit \\([[a]]\\) und \\([[b]]\\) auf. Welcher Term liefert die Wahrscheinlichkeit für genau einen Fehler?",
        "antworten": [
         "\\([[a]]\\cdot[[qb]]+[[qa]]\\cdot[[b]]\\)",
         "\\([[a]]+[[b]]\\)",
         "\\([[a]]\\cdot[[b]]\\)",
         "\\([[qa]]\\cdot[[qb]]\\)"
        ]
       },
       "rechnung": {
        "qa": "1-a",
        "qb": "1-b"
       },
       "varianten": [
        {
         "a": "0{,}1",
         "b": "0{,}2",
         "qa": "0{,}9",
         "qb": "0{,}8"
        },
        {
         "a": "0{,}1",
         "b": "0{,}3",
         "qa": "0{,}9",
         "qb": "0{,}7"
        },
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "qa": "0{,}8",
         "qb": "0{,}7"
        },
        {
         "a": "0{,}1",
         "b": "0{,}4",
         "qa": "0{,}9",
         "qb": "0{,}6"
        },
        {
         "a": "0{,}2",
         "b": "0{,}5",
         "qa": "0{,}8",
         "qb": "0{,}5"
        },
        {
         "a": "0{,}05",
         "b": "0{,}2",
         "qa": "0{,}95",
         "qb": "0{,}8"
        }
       ]
      }
     ]
    },
    {
     "id": "stochastik__zufallsgroessen__02",
     "nr": 2,
     "kurz": "Erwartungswert und Standardabweichung",
     "kann": "den Erwartungswert und die Standardabweichung einer Zufallsgröße berechnen.",
     "fragen": [
      {
       "frage": "Welche Formel berechnet den Erwartungswert einer diskreten Zufallsgröße?",
       "antworten": [
        "\\(E(X)=\\sum x_i\\cdot P(X=x_i)\\)",
        "\\(E(X)=\\sum x_i+P(X=x_i)\\)",
        "\\(E(X)=\\sum P(X=x_i)\\)",
        "\\(E(X)=\\sqrt{\\sum x_i^2}\\)"
       ],
       "fehler": [
        "Werte und Wahrscheinlichkeiten addiert statt multipliziert",
        "Nur die stets 1 ergebende Wahrscheinlichkeitssumme gebildet",
        "Ungewichtete Quadratsumme verwendet"
       ]
      },
      {
       "frage": "Es gilt \\(P(X=-1)=0{,}25\\) und \\(P(X=1)=0{,}75\\). Wie groß ist \\(E(X)\\)?",
       "antworten": [
        "\\(0{,}5\\)",
        "\\(1\\)",
        "\\(-0{,}5\\)",
        "\\(0\\)"
       ],
       "fehler": [
        "Nur den wahrscheinlicheren Wert übernommen",
        "Vorzeichen der negativen Ausprägung vertauscht",
        "Werte ungewichtet gemittelt"
       ],
       "vorlage": {
        "frage": "Es gilt \\(P(X=-1)=[[a]]\\) und \\(P(X=1)=[[b]]\\). Wie groß ist \\(E(X)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\(1\\)",
         "\\([[f2]]\\)",
         "\\(0\\)"
        ]
       },
       "rechnung": {
        "b": "1-a",
        "r": "1-2*a",
        "f2": "2*a-1"
       },
       "varianten": [
        {
         "a": "0{,}25",
         "b": "0{,}75",
         "r": "0{,}5",
         "f2": "-0{,}5"
        },
        {
         "a": "0{,}2",
         "b": "0{,}8",
         "r": "0{,}6",
         "f2": "-0{,}6"
        },
        {
         "a": "0{,}4",
         "b": "0{,}6",
         "r": "0{,}2",
         "f2": "-0{,}2"
        },
        {
         "a": "0{,}1",
         "b": "0{,}9",
         "r": "0{,}8",
         "f2": "-0{,}8"
        },
        {
         "a": "0{,}3",
         "b": "0{,}7",
         "r": "0{,}4",
         "f2": "-0{,}4"
        }
       ]
      },
      {
       "frage": "Wie wird der Erwartungswert anschaulich beschrieben?",
       "antworten": [
        "Als gewichteter Mittelwert der möglichen Werte",
        "Als größter möglicher Wert",
        "Als wahrscheinlichster Wert",
        "Als Summe aller möglichen Werte"
       ],
       "fehler": [
        "Erwartungswert mit Maximum verwechselt",
        "Erwartungswert mit Modalwert verwechselt",
        "Wahrscheinlichkeitsgewichtung ausgelassen"
       ]
      },
      {
       "frage": "Kann der Erwartungswert negativ sein?",
       "antworten": [
        "Ja, wenn negative Werte ausreichend stark gewichtet sind",
        "Nein, Wahrscheinlichkeiten sind nicht negativ",
        "Nur wenn eine Wahrscheinlichkeit negativ ist",
        "Nur wenn alle Werte positiv sind"
       ],
       "fehler": [
        "Vorzeichen der Werte mit dem der Wahrscheinlichkeiten verwechselt",
        "Unzulässige negative Wahrscheinlichkeit vorausgesetzt",
        "Bedingung für einen negativen Erwartungswert umgekehrt"
       ]
      },
      {
       "frage": "Die Zufallsgröße \\(X\\) misst einen Gewinn in Euro. Welche Einheit hat \\(E(X)\\)?",
       "antworten": [
        "Euro",
        "Prozent",
        "Keine Einheit",
        "Euro zum Quadrat"
       ],
       "fehler": [
        "Wahrscheinlichkeitsangabe mit der Einheit des Werts verwechselt",
        "Einheit der Zufallsgröße ignoriert",
        "Einheit der Varianz statt des Erwartungswerts gewählt"
       ]
      },
      {
       "frage": "Welche Formel berechnet die Standardabweichung einer diskreten Zufallsgröße?",
       "antworten": [
        "\\(\\sigma(X)=\\sqrt{\\sum (x_i-E(X))^2\\cdot P(X=x_i)}\\)",
        "\\(\\sigma(X)=\\sum x_i\\cdot P(X=x_i)\\)",
        "\\(\\sigma(X)=\\sum (x_i-E(X))\\)",
        "\\(\\sigma(X)=\\sqrt{\\sum P(X=x_i)}\\)"
       ],
       "fehler": [
        "Formel des Erwartungswerts gewählt",
        "Abweichungen weder quadriert noch gewichtet",
        "Nur die Wahrscheinlichkeitssumme unter die Wurzel gesetzt"
       ]
      },
      {
       "frage": "Es gilt \\(E(X)=2\\) und \\(x_i=3\\). Wie groß ist die Abweichung \\(x_i-E(X)\\)?",
       "antworten": [
        "\\(1\\)",
        "\\(5\\)",
        "\\(-1\\)",
        "\\(6\\)"
       ],
       "fehler": [
        "Wert und Erwartungswert addiert",
        "Subtraktionsrichtung vertauscht",
        "Wert und Erwartungswert multipliziert"
       ],
       "vorlage": {
        "frage": "Es gilt \\(E(X)=[[m]]\\) und \\(x_i=[[x]]\\). Wie groß ist die Abweichung \\(x_i-E(X)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "x-m",
        "f1": "x+m",
        "f2": "m-x",
        "f3": "x*m"
       },
       "varianten": [
        {
         "m": "2",
         "x": "3",
         "r": "1",
         "f1": "5",
         "f2": "-1",
         "f3": "6"
        },
        {
         "m": "4",
         "x": "7",
         "r": "3",
         "f1": "11",
         "f2": "-3",
         "f3": "28"
        },
        {
         "m": "3",
         "x": "5",
         "r": "2",
         "f1": "8",
         "f2": "-2",
         "f3": "15"
        },
        {
         "m": "1",
         "x": "6",
         "r": "5",
         "f1": "7",
         "f2": "-5",
         "f3": "6"
        },
        {
         "m": "5",
         "x": "8",
         "r": "3",
         "f1": "13",
         "f2": "-3",
         "f3": "40"
        },
        {
         "m": "2",
         "x": "6",
         "r": "4",
         "f1": "8",
         "f2": "-4",
         "f3": "12"
        }
       ]
      },
      {
       "frage": "Die quadrierte Abweichung ist \\(4\\), die zugehörige Wahrscheinlichkeit \\(0{,}2\\). Welchen Beitrag liefert dieser Wert zur Varianz?",
       "antworten": [
        "\\(0{,}8\\)",
        "\\(4{,}2\\)",
        "\\(20\\)",
        "\\(3{,}8\\)"
       ],
       "fehler": [
        "Quadrierte Abweichung und Wahrscheinlichkeit addiert",
        "Durch die Wahrscheinlichkeit geteilt",
        "Wahrscheinlichkeit subtrahiert"
       ],
       "vorlage": {
        "frage": "Die quadrierte Abweichung ist \\([[q]]\\), die zugehörige Wahrscheinlichkeit \\([[p]]\\). Welchen Beitrag liefert dieser Wert zur Varianz?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "q*p",
        "f1": "q+p",
        "f2": "q/p",
        "f3": "q-p"
       },
       "varianten": [
        {
         "q": "4",
         "p": "0{,}2",
         "r": "0{,}8",
         "f1": "4{,}2",
         "f2": "20",
         "f3": "3{,}8"
        },
        {
         "q": "9",
         "p": "0{,}1",
         "r": "0{,}9",
         "f1": "9{,}1",
         "f2": "90",
         "f3": "8{,}9"
        },
        {
         "q": "16",
         "p": "0{,}25",
         "r": "4",
         "f1": "16{,}25",
         "f2": "64",
         "f3": "15{,}75"
        },
        {
         "q": "4",
         "p": "0{,}5",
         "r": "2",
         "f1": "4{,}5",
         "f2": "8",
         "f3": "3{,}5"
        },
        {
         "q": "9",
         "p": "0{,}2",
         "r": "1{,}8",
         "f1": "9{,}2",
         "f2": "45",
         "f3": "8{,}8"
        },
        {
         "q": "25",
         "p": "0{,}1",
         "r": "2{,}5",
         "f1": "25{,}1",
         "f2": "250",
         "f3": "24{,}9"
        },
        {
         "q": "4",
         "p": "0{,}1",
         "r": "0{,}4",
         "f1": "4{,}1",
         "f2": "40",
         "f3": "3{,}9"
        }
       ]
      },
      {
       "frage": "Wie erhält man aus der Varianz die Standardabweichung?",
       "antworten": [
        "Durch Wurzelziehen",
        "Durch Quadrieren",
        "Durch Verdoppeln",
        "Durch Subtraktion vom Erwartungswert"
       ],
       "fehler": [
        "Umkehrung von Varianz und Standardabweichung vertauscht",
        "Unbegründeten Faktor verwendet",
        "Varianz fälschlich mit Erwartungswert verrechnet"
       ]
      },
      {
       "frage": "Eine Zufallsgröße nimmt sicher den Wert \\(5\\) an. Wie groß ist ihre Standardabweichung?",
       "antworten": [
        "\\(0\\)",
        "\\(5\\)",
        "\\(25\\)",
        "\\(1\\)"
       ],
       "fehler": [
        "Sicheren Wert mit Streuung verwechselt",
        "Wert quadriert",
        "Sichere Wahrscheinlichkeit als Standardabweichung übernommen"
       ],
       "vorlage": {
        "frage": "Eine Zufallsgröße nimmt sicher den Wert \\([[c]]\\) an. Wie groß ist ihre Standardabweichung?",
        "antworten": [
         "\\(0\\)",
         "\\([[c]]\\)",
         "\\([[q]]\\)",
         "\\(1\\)"
        ]
       },
       "rechnung": {
        "q": "c*c"
       },
       "varianten": [
        {
         "c": "5",
         "q": "25"
        },
        {
         "c": "3",
         "q": "9"
        },
        {
         "c": "4",
         "q": "16"
        },
        {
         "c": "7",
         "q": "49"
        },
        {
         "c": "10",
         "q": "100"
        }
       ]
      }
     ]
    },
    {
     "id": "stochastik__zufallsgroessen__03",
     "nr": 3,
     "kurz": "E(X) und σ interpretieren",
     "kann": "den Erwartungswert und die Standardabweichung im Sachzusammenhang interpretieren.",
     "fragen": [
      {
       "frage": "Was beschreibt der Erwartungswert \\(E(X)\\) im Sachzusammenhang?",
       "antworten": [
        "Den langfristig erwarteten Durchschnittswert",
        "Den größten möglichen Wert",
        "Den Wert jedes einzelnen Versuchs",
        "Die Streuung der Werte"
       ],
       "fehler": [
        "Erwartungswert mit Maximum verwechselt",
        "Langfristigen Mittelwert als sicheres Einzelergebnis gedeutet",
        "Erwartungswert mit Standardabweichung verwechselt"
       ]
      },
      {
       "frage": "Muss der Erwartungswert selbst ein möglicher Wert der Zufallsgröße sein?",
       "antworten": [
        "Nein",
        "Ja, immer",
        "Nur bei negativen Werten",
        "Nur wenn die Standardabweichung größer als 1 ist"
       ],
       "fehler": [
        "Gewichteten Mittelwert fälschlich als möglichen Einzelwert vorausgesetzt",
        "Möglichkeit ohne Grundlage vom Vorzeichen abhängig gemacht",
        "Möglichkeit ohne Grundlage von der Standardabweichung abhängig gemacht"
       ]
      },
      {
       "frage": "Was beschreibt die Standardabweichung \\(\\sigma(X)\\)?",
       "antworten": [
        "Wie stark die Werte um den Erwartungswert streuen",
        "Welcher Wert am häufigsten auftritt",
        "Wie groß die Summe der Wahrscheinlichkeiten ist",
        "Welchen Maximalwert X annimmt"
       ],
       "fehler": [
        "Standardabweichung mit Modalwert verwechselt",
        "Standardabweichung mit Wahrscheinlichkeitssumme verwechselt",
        "Streuung mit Maximum verwechselt"
       ]
      },
      {
       "frage": "Zwei Zufallsgrößen haben denselben Erwartungswert. Welche ist konstanter?",
       "antworten": [
        "Die mit der kleineren Standardabweichung",
        "Die mit der größeren Standardabweichung",
        "Immer die mit dem größeren Maximalwert",
        "Beide müssen gleich konstant sein"
       ],
       "fehler": [
        "Größere Streuung als höhere Konstanz gedeutet",
        "Konstanz nur vom Maximum abhängig gemacht",
        "Gleiche Lage mit gleicher Streuung verwechselt"
       ]
      },
      {
       "frage": "Der Gewinn \\(X\\) der Spielenden hat \\(E(X)=-0{,}2\\) (in €). Was nimmt der Betreiber bei 100 Spielen im Mittel ein?",
       "antworten": [
        "\\(20\\) €",
        "\\(-20\\) €",
        "\\(0{,}2\\) €",
        "\\(2\\) €"
       ],
       "fehler": [
        "Perspektive nicht gewechselt",
        "Nicht hochgerechnet",
        "Falsch hochgerechnet"
       ],
       "vorlage": {
        "frage": "Der Gewinn \\(X\\) der Spielenden hat \\(E(X)=-[[e]]\\) (in €). Was nimmt der Betreiber bei [[n]] Spielen im Mittel ein?",
        "antworten": [
         "\\([[r]]\\) €",
         "\\(-[[r]]\\) €",
         "\\([[e]]\\) €",
         "\\([[f3]]\\) €"
        ]
       },
       "rechnung": {
        "r": "e*n",
        "f3": "e*n/10"
       },
       "varianten": [
        {
         "e": "0{,}2",
         "n": "100",
         "r": "20",
         "f3": "2"
        },
        {
         "e": "0{,}5",
         "n": "100",
         "r": "50",
         "f3": "5"
        },
        {
         "e": "0{,}1",
         "n": "200",
         "r": "20",
         "f3": "2"
        },
        {
         "e": "0{,}3",
         "n": "50",
         "r": "15",
         "f3": "1{,}5"
        },
        {
         "e": "0{,}4",
         "n": "200",
         "r": "80",
         "f3": "8"
        },
        {
         "e": "0{,}25",
         "n": "40",
         "r": "10",
         "f3": "1"
        }
       ]
      },
      {
       "frage": "Eine Zufallsgröße \\(X\\) hat \\(E(X)=1{,}5\\) und \\(\\sigma(X)=0{,}5\\). Welches Intervall ergibt die Faustregel \\(E(X)\\pm\\sigma(X)\\)?",
       "antworten": [
        "\\([1;2]\\)",
        "\\([1;1{,}5]\\)",
        "\\([1{,}5;2]\\)",
        "\\([-1;2]\\)"
       ],
       "fehler": [
        "Nur untere Intervallhälfte angegeben",
        "Nur obere Intervallhälfte angegeben",
        "Erwartungswert und Standardabweichung vertauscht"
       ],
       "vorlage": {
        "frage": "Eine Zufallsgröße \\(X\\) hat \\(E(X)=[[m]]\\) und \\(\\sigma(X)=[[s]]\\). Welches Intervall ergibt die Faustregel \\(E(X)\\pm\\sigma(X)\\)?",
        "antworten": [
         "\\([[[a]];[[b]]]\\)",
         "\\([[[a]];[[m]]]\\)",
         "\\([[[m]];[[b]]]\\)",
         "\\([[[v]];[[b]]]\\)"
        ]
       },
       "rechnung": {
        "a": "m-s",
        "b": "m+s",
        "v": "s-m"
       },
       "varianten": [
        {
         "m": "1{,}5",
         "s": "0{,}5",
         "a": "1",
         "b": "2",
         "v": "-1"
        },
        {
         "m": "4",
         "s": "1{,}5",
         "a": "2{,}5",
         "b": "5{,}5",
         "v": "-2{,}5"
        },
        {
         "m": "2{,}5",
         "s": "0{,}5",
         "a": "2",
         "b": "3",
         "v": "-2"
        },
        {
         "m": "6",
         "s": "2",
         "a": "4",
         "b": "8",
         "v": "-4"
        },
        {
         "m": "10",
         "s": "3",
         "a": "7",
         "b": "13",
         "v": "-7"
        },
        {
         "m": "3{,}5",
         "s": "1{,}5",
         "a": "2",
         "b": "5",
         "v": "-2"
        }
       ]
      },
      {
       "frage": "Ein Spiel kostet 1 € Einsatz, die Auszahlung \\(A\\) hat \\(E(A)=1\\). Was gilt?",
       "antworten": [
        "Das Spiel ist fair",
        "Das Spiel begünstigt den Betreiber",
        "Das Spiel begünstigt die Spielenden",
        "Bei jedem Spiel wird 1 € ausgezahlt"
       ],
       "fehler": [
        "Fairness falsch eingeschätzt",
        "Fairness falsch eingeschätzt",
        "Erwartungswert als sicherer Wert gedeutet"
       ]
      },
      {
       "frage": "Es gilt \\(E(X)=1{,}5\\), \\(\\sigma(X)=0{,}5\\). Wo liegt der Wert 3 relativ zur Ein-Sigma-Umgebung?",
       "antworten": [
        "Oberhalb der Umgebung",
        "Innerhalb der Umgebung",
        "Genau auf der oberen Grenze",
        "Unterhalb der Umgebung"
       ],
       "fehler": [
        "Abstand zum Erwartungswert unterschätzt",
        "Obere Grenze falsch berechnet",
        "Richtung der Abweichung verwechselt"
       ]
      },
      {
       "frage": "Es gilt \\(E(X)=2{,}5\\), \\(\\sigma(X)=2\\). Wo liegt der Wert 2 relativ zur Ein-Sigma-Umgebung?",
       "antworten": [
        "Innerhalb der Umgebung",
        "Unterhalb der Umgebung",
        "Genau auf der unteren Grenze",
        "Oberhalb der Umgebung"
       ],
       "fehler": [
        "Jeden Wert unter dem Erwartungswert als außerhalb gedeutet",
        "Standardabweichung mit der unteren Grenze verwechselt",
        "Richtung der Abweichung verwechselt"
       ]
      },
      {
       "frage": "Zwei Zufallsgrößen haben denselben Erwartungswert, aber unterschiedliche Standardabweichungen. Was folgt?",
       "antworten": [
        "Sie haben denselben langfristigen Mittelwert, aber unterschiedlich starke Schwankungen",
        "Sie haben unterschiedliche Mittelwerte",
        "Sie besitzen dieselbe Verteilung",
        "Die mit größerer Standardabweichung hat sicher größere Einzelwerte"
       ],
       "fehler": [
        "Gleiche Erwartungswerte ignoriert",
        "Gleiche Lage und gleiche Verteilung verwechselt",
        "Stärkere Streuung als sichere Größenordnung jedes Einzelwerts gedeutet"
       ]
      }
     ]
    },
    {
     "id": "stochastik__zufallsgroessen__04",
     "nr": 4,
     "kurz": "Wert und Wkt bestimmen",
     "kann": "bei gegebenem Erwartungswert einen fehlenden Wert und eine fehlende Wahrscheinlichkeit einer Wahrscheinlichkeitsverteilung bestimmen.",
     "fragen": [
      {
       "frage": "In einer Wahrscheinlichkeitsverteilung fehlt eine Wahrscheinlichkeit. Was wird zuerst verwendet?",
       "antworten": [
        "Die Summe aller Wahrscheinlichkeiten ist \\(1\\)",
        "Die Summe aller Werte ist \\(1\\)",
        "Der Erwartungswert ist immer \\(0\\)",
        "Die größte Wahrscheinlichkeit ist \\(1\\)"
       ],
       "fehler": [
        "Mögliche Werte mit Wahrscheinlichkeiten verwechselt",
        "Erwartungswert ohne Grundlage festgelegt",
        "Summenbedingung auf eine Einzelwahrscheinlichkeit übertragen"
       ]
      },
      {
       "frage": "In einer Wahrscheinlichkeitsverteilung fehlt nur die Wahrscheinlichkeit \\(y\\), die übrigen summieren sich zu \\(0{,}91\\). Wie groß ist \\(y\\)?",
       "antworten": [
        "\\(0{,}09\\)",
        "\\(0{,}91\\)",
        "\\(1{,}91\\)",
        "\\(0{,}009\\)"
       ],
       "fehler": [
        "Bekannte Summe als fehlenden Wert übernommen",
        "Bekannte Summe zu 1 addiert",
        "Dezimalstelle bei der Ergänzung verschoben"
       ],
       "vorlage": {
        "frage": "In einer Wahrscheinlichkeitsverteilung fehlt nur die Wahrscheinlichkeit \\(y\\), die übrigen summieren sich zu \\([[s]]\\). Wie groß ist \\(y\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[s]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "1-s",
        "f2": "1+s",
        "f3": "(1-s)/10"
       },
       "varianten": [
        {
         "s": "0{,}91",
         "r": "0{,}09",
         "f2": "1{,}91",
         "f3": "0{,}009"
        },
        {
         "s": "0{,}85",
         "r": "0{,}15",
         "f2": "1{,}85",
         "f3": "0{,}015"
        },
        {
         "s": "0{,}76",
         "r": "0{,}24",
         "f2": "1{,}76",
         "f3": "0{,}024"
        },
        {
         "s": "0{,}64",
         "r": "0{,}36",
         "f2": "1{,}64",
         "f3": "0{,}036"
        },
        {
         "s": "0{,}88",
         "r": "0{,}12",
         "f2": "1{,}88",
         "f3": "0{,}012"
        },
        {
         "s": "0{,}97",
         "r": "0{,}03",
         "f2": "1{,}97",
         "f3": "0{,}003"
        }
       ]
      },
      {
       "frage": "Ein unbekannter Wert \\(x\\) hat die Wahrscheinlichkeit \\(0{,}39\\). Welcher Term gehört in die Erwartungswertgleichung?",
       "antworten": [
        "\\(0{,}39x\\)",
        "\\(x+0{,}39\\)",
        "\\(\\frac{x}{0{,}39}\\)",
        "\\(0{,}39-x\\)"
       ],
       "fehler": [
        "Wert und Wahrscheinlichkeit addiert",
        "Wert durch Wahrscheinlichkeit geteilt",
        "Differenz statt gewichteten Beitrag gebildet"
       ],
       "vorlage": {
        "frage": "Ein unbekannter Wert \\(x\\) hat die Wahrscheinlichkeit \\([[p]]\\). Welcher Term gehört in die Erwartungswertgleichung?",
        "antworten": [
         "\\([[p]]x\\)",
         "\\(x+[[p]]\\)",
         "\\(\\frac{x}{[[p]]}\\)",
         "\\([[p]]-x\\)"
        ]
       },
       "varianten": [
        {
         "p": "0{,}39"
        },
        {
         "p": "0{,}25"
        },
        {
         "p": "0{,}12"
        },
        {
         "p": "0{,}45"
        },
        {
         "p": "0{,}08"
        }
       ]
      },
      {
       "frage": "Wie groß ist \\((-5)\\cdot0{,}05+1\\cdot0{,}09+4\\cdot0{,}1\\)?",
       "antworten": [
        "\\(0{,}24\\)",
        "\\(-0{,}24\\)",
        "\\(0{,}74\\)",
        "\\(0{,}49\\)"
       ],
       "fehler": [
        "Vorzeichen des ersten Beitrags auf die ganze Summe übertragen",
        "Vorzeichen des ersten Beitrags ignoriert",
        "Ersten negativen Beitrag nicht berücksichtigt"
       ],
       "vorlage": {
        "frage": "Wie groß ist \\(([[x1]])\\cdot[[p1]]+[[x2]]\\cdot[[p2]]+[[x3]]\\cdot[[p3]]\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "x1*p1+x2*p2+x3*p3",
        "f1": "-(x1*p1+x2*p2+x3*p3)",
        "f2": "-x1*p1+x2*p2+x3*p3",
        "f3": "x2*p2+x3*p3"
       },
       "varianten": [
        {
         "x1": "-5",
         "p1": "0{,}05",
         "x2": "1",
         "p2": "0{,}09",
         "x3": "4",
         "p3": "0{,}1",
         "r": "0{,}24",
         "f1": "-0{,}24",
         "f2": "0{,}74",
         "f3": "0{,}49"
        },
        {
         "x1": "-4",
         "p1": "0{,}1",
         "x2": "2",
         "p2": "0{,}15",
         "x3": "5",
         "p3": "0{,}1",
         "r": "0{,}4",
         "f1": "-0{,}4",
         "f2": "1{,}2",
         "f3": "0{,}8"
        },
        {
         "x1": "-2",
         "p1": "0{,}2",
         "x2": "1",
         "p2": "0{,}3",
         "x3": "6",
         "p3": "0{,}1",
         "r": "0{,}5",
         "f1": "-0{,}5",
         "f2": "1{,}3",
         "f3": "0{,}9"
        },
        {
         "x1": "-10",
         "p1": "0{,}05",
         "x2": "2",
         "p2": "0{,}2",
         "x3": "3",
         "p3": "0{,}1",
         "r": "0{,}2",
         "f1": "-0{,}2",
         "f2": "1{,}2",
         "f3": "0{,}7"
        },
        {
         "x1": "-3",
         "p1": "0{,}1",
         "x2": "1",
         "p2": "0{,}25",
         "x3": "2",
         "p3": "0{,}3",
         "r": "0{,}55",
         "f1": "-0{,}55",
         "f2": "1{,}15",
         "f3": "0{,}85"
        },
        {
         "x1": "-6",
         "p1": "0{,}05",
         "x2": "2",
         "p2": "0{,}1",
         "x3": "5",
         "p3": "0{,}08",
         "r": "0{,}3",
         "f1": "-0{,}3",
         "f2": "0{,}9",
         "f3": "0{,}6"
        }
       ]
      },
      {
       "frage": "Es gilt \\(E(X)=-0{,}93\\), der unbekannte Beitrag ist \\(0{,}39x\\), die bekannten Beiträge ergeben \\(0{,}24\\). Welche Gleichung passt?",
       "antworten": [
        "\\(-0{,}93=0{,}39x+0{,}24\\)",
        "\\(-0{,}93=0{,}39+x+0{,}24\\)",
        "\\(0{,}24=0{,}39x-0{,}93\\)",
        "\\(-0{,}93=0{,}39x\\cdot0{,}24\\)"
       ],
       "fehler": [
        "Wert und Wahrscheinlichkeit getrennt addiert",
        "Erwartungswertgleichung falsch umgestellt",
        "Beiträge multipliziert statt addiert"
       ],
       "vorlage": {
        "frage": "Es gilt \\(E(X)=[[e]]\\), der unbekannte Beitrag ist \\([[p]]x\\), die bekannten Beiträge ergeben \\([[c]]\\). Welche Gleichung passt?",
        "antworten": [
         "\\([[e]]=[[p]]x+[[c]]\\)",
         "\\([[e]]=[[p]]+x+[[c]]\\)",
         "\\([[c]]=[[p]]x[[e]]\\)",
         "\\([[e]]=[[p]]x\\cdot[[c]]\\)"
        ]
       },
       "varianten": [
        {
         "e": "-0{,}93",
         "p": "0{,}39",
         "c": "0{,}24"
        },
        {
         "e": "-0{,}40",
         "p": "0{,}25",
         "c": "0{,}35"
        },
        {
         "e": "-0{,}26",
         "p": "0{,}12",
         "c": "0{,}10"
        },
        {
         "e": "-0{,}50",
         "p": "0{,}20",
         "c": "0{,}30"
        },
        {
         "e": "-1{,}10",
         "p": "0{,}30",
         "c": "0{,}10"
        }
       ]
      },
      {
       "frage": "Aus \\(-0{,}93=0{,}39x+0{,}24\\) folgt welcher Zwischenschritt?",
       "antworten": [
        "\\(-1{,}17=0{,}39x\\)",
        "\\(-0{,}69=0{,}39x\\)",
        "\\(-1{,}17=x\\)",
        "\\(0{,}24=0{,}39x\\)"
       ],
       "fehler": [
        "0,24 auf beiden Seiten addiert statt subtrahiert",
        "Noch nicht durch 0,39 geteilt",
        "Erwartungswert fälschlich entfernt"
       ],
       "vorlage": {
        "frage": "Aus \\([[e]]=[[p]]x+[[c]]\\) folgt welcher Zwischenschritt?",
        "antworten": [
         "\\([[d]]=[[p]]x\\)",
         "\\([[s]]=[[p]]x\\)",
         "\\([[d]]=x\\)",
         "\\([[c]]=[[p]]x\\)"
        ],
        "fehler": [
         "[[cf]] auf beiden Seiten addiert statt subtrahiert",
         "Noch nicht durch [[pf]] geteilt",
         "Erwartungswert fälschlich entfernt"
        ]
       },
       "rechnung": {
        "d": "e-c",
        "s": "e+c"
       },
       "varianten": [
        {
         "e": "-0{,}93",
         "p": "0{,}39",
         "c": "0{,}24",
         "d": "-1{,}17",
         "s": "-0{,}69",
         "cf": "0,24",
         "pf": "0,39"
        },
        {
         "e": "-0{,}40",
         "p": "0{,}25",
         "c": "0{,}35",
         "d": "-0{,}75",
         "s": "-0{,}05",
         "cf": "0,35",
         "pf": "0,25"
        },
        {
         "e": "-0{,}26",
         "p": "0{,}12",
         "c": "0{,}10",
         "d": "-0{,}36",
         "s": "-0{,}16",
         "cf": "0,10",
         "pf": "0,12"
        },
        {
         "e": "-0{,}50",
         "p": "0{,}20",
         "c": "0{,}30",
         "d": "-0{,}80",
         "s": "-0{,}20",
         "cf": "0,30",
         "pf": "0,20"
        },
        {
         "e": "-1{,}10",
         "p": "0{,}30",
         "c": "0{,}10",
         "d": "-1{,}20",
         "s": "-1{,}00",
         "cf": "0,10",
         "pf": "0,30"
        },
        {
         "e": "0{,}74",
         "p": "0{,}15",
         "c": "0{,}14",
         "d": "0{,}60",
         "s": "0{,}88",
         "cf": "0,14",
         "pf": "0,15"
        }
       ]
      },
      {
       "frage": "Es gilt \\(-1{,}17=0{,}39x\\). Welchen Wert hat \\(x\\)?",
       "antworten": [
        "\\(-3\\)",
        "\\(3\\)",
        "\\(-0{,}4563\\)",
        "\\(-0{,}78\\)"
       ],
       "fehler": [
        "Vorzeichen beim Dividieren verloren",
        "Beide Seiten multipliziert statt dividiert",
        "Koeffizient subtrahiert statt dividiert"
       ],
       "vorlage": {
        "frage": "Es gilt \\([[d]]=[[p]]x\\). Welchen Wert hat \\(x\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "d/p",
        "f1": "-d/p",
        "f2": "d*p",
        "f3": "d+p"
       },
       "varianten": [
        {
         "d": "-1{,}17",
         "p": "0{,}39",
         "r": "-3",
         "f1": "3",
         "f2": "-0{,}4563",
         "f3": "-0{,}78"
        },
        {
         "d": "-0{,}75",
         "p": "0{,}25",
         "r": "-3",
         "f1": "3",
         "f2": "-0{,}1875",
         "f3": "-0{,}5"
        },
        {
         "d": "-0{,}36",
         "p": "0{,}12",
         "r": "-3",
         "f1": "3",
         "f2": "-0{,}0432",
         "f3": "-0{,}24"
        },
        {
         "d": "-1{,}20",
         "p": "0{,}40",
         "r": "-3",
         "f1": "3",
         "f2": "-0{,}48",
         "f3": "-0{,}8"
        },
        {
         "d": "-0{,}90",
         "p": "0{,}15",
         "r": "-6",
         "f1": "6",
         "f2": "-0{,}135",
         "f3": "-0{,}75"
        },
        {
         "d": "-1{,}60",
         "p": "0{,}20",
         "r": "-8",
         "f1": "8",
         "f2": "-0{,}32",
         "f3": "-1{,}4"
        }
       ]
      },
      {
       "frage": "In einer Verteilung fehlen eine Wahrscheinlichkeit und ein Wert \\(x\\), \\(E(X)\\) ist gegeben. Warum wird zuerst die fehlende Wahrscheinlichkeit bestimmt?",
       "antworten": [
        "Sie wird für den zugehörigen Term der Erwartungswertgleichung benötigt",
        "Der Erwartungswert darf vorher nicht bekannt sein",
        "Wahrscheinlichkeiten müssen ganzzahlig sein",
        "Der fehlende Wert ist immer gleich der Wahrscheinlichkeit"
       ],
       "fehler": [
        "Gegebenen Erwartungswert fälschlich als Hindernis angesehen",
        "Wahrscheinlichkeiten fälschlich auf ganze Zahlen beschränkt",
        "Wert und Wahrscheinlichkeit gleichgesetzt"
       ]
      },
      {
       "frage": "Welche Bedingung muss jede berechnete Wahrscheinlichkeit erfüllen?",
       "antworten": [
        "\\(0\\leq p\\leq1\\)",
        "\\(p>1\\)",
        "\\(p<0\\)",
        "\\(p\\) muss ganzzahlig sein"
       ],
       "fehler": [
        "Wahrscheinlichkeitsbereich nach oben verletzt",
        "Wahrscheinlichkeitsbereich nach unten verletzt",
        "Wahrscheinlichkeiten fälschlich auf ganze Zahlen beschränkt"
       ]
      },
      {
       "frage": "Eine Verteilung hat die Wahrscheinlichkeiten \\(0{,}2\\), \\(0{,}3\\) und \\(y\\). Wie groß ist \\(y\\)?",
       "antworten": [
        "\\(0{,}5\\)",
        "\\(0{,}06\\)",
        "\\(0{,}8\\)",
        "\\(1{,}5\\)"
       ],
       "fehler": [
        "Gegebene Wahrscheinlichkeiten multipliziert",
        "Nur 0,2 von 1 abgezogen",
        "Gegebene Summe zu 1 addiert"
       ],
       "vorlage": {
        "frage": "Eine Verteilung hat die Wahrscheinlichkeiten \\([[a]]\\), \\([[b]]\\) und \\(y\\). Wie groß ist \\(y\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ],
        "fehler": [
         "Gegebene Wahrscheinlichkeiten multipliziert",
         "Nur [[af]] von 1 abgezogen",
         "Gegebene Summe zu 1 addiert"
        ]
       },
       "rechnung": {
        "r": "1-a-b",
        "f1": "a*b",
        "f2": "1-a",
        "f3": "1+a+b"
       },
       "varianten": [
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "r": "0{,}5",
         "f1": "0{,}06",
         "f2": "0{,}8",
         "f3": "1{,}5",
         "af": "0,2"
        },
        {
         "a": "0{,}1",
         "b": "0{,}4",
         "r": "0{,}5",
         "f1": "0{,}04",
         "f2": "0{,}9",
         "f3": "1{,}5",
         "af": "0,1"
        },
        {
         "a": "0{,}3",
         "b": "0{,}4",
         "r": "0{,}3",
         "f1": "0{,}12",
         "f2": "0{,}7",
         "f3": "1{,}7",
         "af": "0,3"
        },
        {
         "a": "0{,}25",
         "b": "0{,}35",
         "r": "0{,}4",
         "f1": "0{,}0875",
         "f2": "0{,}75",
         "f3": "1{,}6",
         "af": "0,25"
        },
        {
         "a": "0{,}15",
         "b": "0{,}25",
         "r": "0{,}6",
         "f1": "0{,}0375",
         "f2": "0{,}85",
         "f3": "1{,}4",
         "af": "0,15"
        },
        {
         "a": "0{,}1",
         "b": "0{,}6",
         "r": "0{,}3",
         "f1": "0{,}06",
         "f2": "0{,}9",
         "f3": "1{,}7",
         "af": "0,1"
        }
       ]
      }
     ]
    },
    {
     "id": "stochastik__zufallsgroessen__05",
     "nr": 5,
     "kurz": "Zwei Wkt bestimmen",
     "kann": "bei gegebenem Erwartungswert zwei fehlende Wahrscheinlichkeiten einer Wahrscheinlichkeitsverteilung bestimmen.",
     "fragen": [
      {
       "frage": "In einer Verteilung fehlen zwei Wahrscheinlichkeiten \\(x\\) und \\(y\\). Wie viele unabhängige Gleichungen werden zur eindeutigen Bestimmung benötigt?",
       "antworten": [
        "Zwei",
        "Eine",
        "Drei",
        "Keine"
       ],
       "fehler": [
        "Eine Gleichung für zwei Unbekannte als ausreichend angesehen",
        "Anzahl der benötigten Gleichungen überschätzt",
        "Gleichungssystem fälschlich für unnötig gehalten"
       ]
      },
      {
       "frage": "In einer Wahrscheinlichkeitsverteilung fehlen nur \\(x\\) und \\(y\\), die bekannten Wahrscheinlichkeiten summieren sich zu \\(0{,}5\\). Welche Gleichung folgt?",
       "antworten": [
        "\\(x+y=0{,}5\\)",
        "\\(x+y=1\\)",
        "\\(xy=0{,}5\\)",
        "\\(x-y=0{,}5\\)"
       ],
       "fehler": [
        "Bekannte Wahrscheinlichkeiten bei der Gesamtsumme ignoriert",
        "Fehlende Wahrscheinlichkeiten multipliziert",
        "Ohne Grundlage eine Differenz gebildet"
       ],
       "vorlage": {
        "frage": "In einer Wahrscheinlichkeitsverteilung fehlen nur \\(x\\) und \\(y\\), die bekannten Wahrscheinlichkeiten summieren sich zu \\([[s]]\\). Welche Gleichung folgt?",
        "antworten": [
         "\\(x+y=[[r]]\\)",
         "\\(x+y=1\\)",
         "\\(xy=[[r]]\\)",
         "\\(x-y=[[r]]\\)"
        ]
       },
       "rechnung": {
        "r": "1-s"
       },
       "varianten": [
        {
         "s": "0{,}5",
         "r": "0{,}5"
        },
        {
         "s": "0{,}6",
         "r": "0{,}4"
        },
        {
         "s": "0{,}3",
         "r": "0{,}7"
        },
        {
         "s": "0{,}45",
         "r": "0{,}55"
        },
        {
         "s": "0{,}7",
         "r": "0{,}3"
        },
        {
         "s": "0{,}2",
         "r": "0{,}8"
        }
       ]
      },
      {
       "frage": "Die fehlende Wahrscheinlichkeit \\(x\\) gehört zum Wert \\(-1\\), die fehlende Wahrscheinlichkeit \\(y\\) zum Wert \\(4\\). Welche Terme stehen in der Erwartungswertgleichung?",
       "antworten": [
        "\\(-x+4y\\)",
        "\\(x+y\\)",
        "\\(-4x+y\\)",
        "\\(4x-y\\)"
       ],
       "fehler": [
        "Werte der Zufallsgröße nicht als Gewichte verwendet",
        "Werte -1 und 4 den falschen Wahrscheinlichkeiten zugeordnet",
        "Vorzeichen und Zuordnung vertauscht"
       ]
      },
      {
       "frage": "Wie groß ist \\((-4)\\cdot0{,}15+(-2)\\cdot0{,}27+1\\cdot0{,}08\\)?",
       "antworten": [
        "\\(-1{,}06\\)",
        "\\(-1{,}14\\)",
        "\\(1{,}22\\)",
        "\\(-0{,}46\\)"
       ],
       "fehler": [
        "Positiven Beitrag 0,08 ausgelassen",
        "Vorzeichen der negativen Beiträge verloren",
        "Ersten Beitrag \\(-0{,}6\\) ausgelassen"
       ],
       "vorlage": {
        "frage": "Wie groß ist \\(([[x1]])\\cdot[[p1]]+([[x2]])\\cdot[[p2]]+[[x3]]\\cdot[[p3]]\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ],
        "fehler": [
         "Positiven Beitrag [[b3]] ausgelassen",
         "Vorzeichen der negativen Beiträge verloren",
         "Ersten Beitrag \\([[b1]]\\) ausgelassen"
        ]
       },
       "rechnung": {
        "r": "x1*p1+x2*p2+x3*p3",
        "f1": "x1*p1+x2*p2",
        "f2": "-x1*p1-x2*p2+x3*p3",
        "f3": "x2*p2+x3*p3",
        "b1": "x1*p1",
        "b3": "x3*p3"
       },
       "varianten": [
        {
         "x1": "-4",
         "p1": "0{,}15",
         "x2": "-2",
         "p2": "0{,}27",
         "x3": "1",
         "p3": "0{,}08",
         "r": "-1{,}06",
         "f1": "-1{,}14",
         "f2": "1{,}22",
         "f3": "-0{,}46",
         "b1": "-0{,}6",
         "b3": "0,08"
        },
        {
         "x1": "-3",
         "p1": "0{,}2",
         "x2": "-1",
         "p2": "0{,}25",
         "x3": "2",
         "p3": "0{,}1",
         "r": "-0{,}65",
         "f1": "-0{,}85",
         "f2": "1{,}05",
         "f3": "-0{,}05",
         "b1": "-0{,}6",
         "b3": "0,2"
        },
        {
         "x1": "-5",
         "p1": "0{,}1",
         "x2": "-2",
         "p2": "0{,}2",
         "x3": "3",
         "p3": "0{,}1",
         "r": "-0{,}60",
         "f1": "-0{,}90",
         "f2": "1{,}20",
         "f3": "-0{,}10",
         "b1": "-0{,}5",
         "b3": "0,3"
        },
        {
         "x1": "-2",
         "p1": "0{,}3",
         "x2": "-1",
         "p2": "0{,}15",
         "x3": "4",
         "p3": "0{,}05",
         "r": "-0{,}55",
         "f1": "-0{,}75",
         "f2": "0{,}95",
         "f3": "0{,}05",
         "b1": "-0{,}6",
         "b3": "0,2"
        },
        {
         "x1": "-6",
         "p1": "0{,}05",
         "x2": "-3",
         "p2": "0{,}1",
         "x3": "2",
         "p3": "0{,}25",
         "r": "-0{,}10",
         "f1": "-0{,}60",
         "f2": "1{,}10",
         "f3": "0{,}20",
         "b1": "-0{,}3",
         "b3": "0,5"
        }
       ]
      },
      {
       "frage": "Die Erwartungswertgleichung lautet \\(0{,}29=-1{,}06-x+4y\\). Welche Gleichung entsteht nach Zusammenfassen der Zahlen?",
       "antworten": [
        "\\(-x+4y=1{,}35\\)",
        "\\(-x+4y=-0{,}77\\)",
        "\\(x+y=1{,}35\\)",
        "\\(-x+4y=0{,}29\\)"
       ],
       "fehler": [
        "Bekannte Beiträge addiert statt auf die andere Seite gebracht",
        "Gewichte -1 und 4 ausgelassen",
        "Bekannte Beiträge in der Gleichung ignoriert"
       ]
      },
      {
       "frage": "Wie wird \\(x+y=0{,}5\\) nach \\(x\\) aufgelöst?",
       "antworten": [
        "\\(x=0{,}5-y\\)",
        "\\(x=0{,}5+y\\)",
        "\\(x=y-0{,}5\\)",
        "\\(x=0{,}5y\\)"
       ],
       "fehler": [
        "y auf beiden Seiten addiert statt subtrahiert",
        "Subtraktionsreihenfolge vertauscht",
        "Summe fälschlich als Produkt behandelt"
       ]
      },
      {
       "frage": "Wie wird \\(-x+4y=1{,}35\\) nach \\(x\\) aufgelöst?",
       "antworten": [
        "\\(x=4y-1{,}35\\)",
        "\\(x=1{,}35-4y\\)",
        "\\(x=4y+1{,}35\\)",
        "\\(x=\\frac{1{,}35}{4y}\\)"
       ],
       "fehler": [
        "Vorzeichen beim Multiplizieren mit -1 nicht vollständig geändert",
        "Konstante mit falschem Vorzeichen übernommen",
        "Lineare Gleichung fälschlich durch den Variablenterm dividiert"
       ]
      },
      {
       "frage": "Welche Gleichung entsteht durch Gleichsetzen von \\(x=0{,}5-y\\) und \\(x=4y-1{,}35\\)?",
       "antworten": [
        "\\(0{,}5-y=4y-1{,}35\\)",
        "\\(0{,}5+y=4y+1{,}35\\)",
        "\\(0{,}5-y=4y+1{,}35\\)",
        "\\(0{,}5y=4y-1{,}35\\)"
       ],
       "fehler": [
        "Vorzeichen beider Terme verändert",
        "Vorzeichen der Konstanten verändert",
        "Differenz 0,5-y fälschlich als Produkt geschrieben"
       ]
      },
      {
       "frage": "Aus \\(0{,}5-y=4y-1{,}35\\) folgt \\(1{,}85=5y\\). Welchen Wert hat \\(y\\)?",
       "antworten": [
        "\\(0{,}37\\)",
        "\\(0{,}27\\)",
        "\\(0{,}5\\)",
        "\\(9{,}25\\)"
       ],
       "fehler": [
        "Konstante 1,35 statt 1,85 durch 5 geteilt",
        "Wahrscheinlichkeitssumme als y übernommen",
        "Beide Seiten multipliziert statt dividiert"
       ]
      },
      {
       "frage": "Es gilt \\(x+y=0{,}5\\) und \\(y=0{,}37\\). Welchen Wert hat \\(x\\)?",
       "antworten": [
        "\\(0{,}13\\)",
        "\\(0{,}87\\)",
        "\\(0{,}185\\)",
        "\\(-0{,}13\\)"
       ],
       "fehler": [
        "Werte addiert statt subtrahiert",
        "Werte multipliziert",
        "Subtraktionsreihenfolge vertauscht"
       ],
       "vorlage": {
        "frage": "Es gilt \\(x+y=[[s]]\\) und \\(y=[[y]]\\). Welchen Wert hat \\(x\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "s-y",
        "f1": "s+y",
        "f2": "s*y",
        "f3": "y-s"
       },
       "varianten": [
        {
         "s": "0{,}5",
         "y": "0{,}37",
         "r": "0{,}13",
         "f1": "0{,}87",
         "f2": "0{,}185",
         "f3": "-0{,}13"
        },
        {
         "s": "0{,}4",
         "y": "0{,}15",
         "r": "0{,}25",
         "f1": "0{,}55",
         "f2": "0{,}06",
         "f3": "-0{,}25"
        },
        {
         "s": "0{,}6",
         "y": "0{,}22",
         "r": "0{,}38",
         "f1": "0{,}82",
         "f2": "0{,}132",
         "f3": "-0{,}38"
        },
        {
         "s": "0{,}3",
         "y": "0{,}12",
         "r": "0{,}18",
         "f1": "0{,}42",
         "f2": "0{,}036",
         "f3": "-0{,}18"
        },
        {
         "s": "0{,}7",
         "y": "0{,}45",
         "r": "0{,}25",
         "f1": "1{,}15",
         "f2": "0{,}315",
         "f3": "-0{,}25"
        },
        {
         "s": "0{,}45",
         "y": "0{,}2",
         "r": "0{,}25",
         "f1": "0{,}65",
         "f2": "0{,}09",
         "f3": "-0{,}25"
        }
       ]
      }
     ]
    }
   ]
  },
  {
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
       ],
       "vorlage": {
        "frage": "In \\(\\binom{[[n]]}{[[k]]}\\cdot[[p]]^[[k]]\\cdot[[q]]^[[m]]\\): Wie viele Versuche gibt es?",
        "antworten": [
         "\\([[n]]\\)",
         "\\([[k]]\\)",
         "\\([[m]]\\)",
         "\\([[p]]\\)"
        ]
       },
       "rechnung": {
        "q": "1-p",
        "m": "n-k"
       },
       "varianten": [
        {
         "n": "8",
         "k": "2",
         "p": "0{,}1",
         "q": "0{,}9",
         "m": "6"
        },
        {
         "n": "10",
         "k": "3",
         "p": "0{,}2",
         "q": "0{,}8",
         "m": "7"
        },
        {
         "n": "12",
         "k": "4",
         "p": "0{,}3",
         "q": "0{,}7",
         "m": "8"
        },
        {
         "n": "9",
         "k": "2",
         "p": "0{,}4",
         "q": "0{,}6",
         "m": "7"
        },
        {
         "n": "15",
         "k": "5",
         "p": "0{,}2",
         "q": "0{,}8",
         "m": "10"
        },
        {
         "n": "7",
         "k": "3",
         "p": "0{,}6",
         "q": "0{,}4",
         "m": "4"
        }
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
       ],
       "vorlage": {
        "frage": "In \\(\\binom{[[n]]}{[[k]]}\\cdot[[p]]^[[k]]\\cdot[[q]]^[[m]]\\): Wie viele Treffer werden betrachtet?",
        "antworten": [
         "\\([[k]]\\)",
         "\\([[n]]\\)",
         "\\([[m]]\\)",
         "\\([[q]]\\)"
        ]
       },
       "rechnung": {
        "q": "1-p",
        "m": "n-k"
       },
       "varianten": [
        {
         "n": "8",
         "k": "2",
         "p": "0{,}1",
         "q": "0{,}9",
         "m": "6"
        },
        {
         "n": "10",
         "k": "3",
         "p": "0{,}2",
         "q": "0{,}8",
         "m": "7"
        },
        {
         "n": "12",
         "k": "4",
         "p": "0{,}3",
         "q": "0{,}7",
         "m": "8"
        },
        {
         "n": "9",
         "k": "2",
         "p": "0{,}4",
         "q": "0{,}6",
         "m": "7"
        },
        {
         "n": "15",
         "k": "5",
         "p": "0{,}2",
         "q": "0{,}8",
         "m": "10"
        },
        {
         "n": "7",
         "k": "3",
         "p": "0{,}6",
         "q": "0{,}4",
         "m": "4"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B(1;[[p]])\\): Wie groß ist \\(P(X=1)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\(1\\)",
         "\\(0\\)"
        ]
       },
       "rechnung": {
        "r": "p",
        "f1": "1-p"
       },
       "varianten": [
        {
         "p": "0{,}3",
         "r": "0{,}3",
         "f1": "0{,}7"
        },
        {
         "p": "0{,}4",
         "r": "0{,}4",
         "f1": "0{,}6"
        },
        {
         "p": "0{,}2",
         "r": "0{,}2",
         "f1": "0{,}8"
        },
        {
         "p": "0{,}6",
         "r": "0{,}6",
         "f1": "0{,}4"
        },
        {
         "p": "0{,}1",
         "r": "0{,}1",
         "f1": "0{,}9"
        },
        {
         "p": "0{,}7",
         "r": "0{,}7",
         "f1": "0{,}3"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B(1;[[p]])\\): Wie groß ist \\(P(X=0)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\(1\\)",
         "\\(0\\)"
        ]
       },
       "rechnung": {
        "r": "1-p",
        "f1": "p"
       },
       "varianten": [
        {
         "p": "0{,}3",
         "r": "0{,}7",
         "f1": "0{,}3"
        },
        {
         "p": "0{,}4",
         "r": "0{,}6",
         "f1": "0{,}4"
        },
        {
         "p": "0{,}2",
         "r": "0{,}8",
         "f1": "0{,}2"
        },
        {
         "p": "0{,}6",
         "r": "0{,}4",
         "f1": "0{,}6"
        },
        {
         "p": "0{,}1",
         "r": "0{,}9",
         "f1": "0{,}1"
        },
        {
         "p": "0{,}7",
         "r": "0{,}3",
         "f1": "0{,}7"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B(2;[[p]])\\): Wie groß ist \\(P(X=2)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\(1\\)"
        ]
       },
       "rechnung": {
        "r": "p*p",
        "f1": "p",
        "f2": "1-(1-p)**2"
       },
       "varianten": [
        {
         "p": "0{,}5",
         "r": "0{,}25",
         "f1": "0{,}5",
         "f2": "0{,}75"
        },
        {
         "p": "0{,}2",
         "r": "0{,}04",
         "f1": "0{,}2",
         "f2": "0{,}36"
        },
        {
         "p": "0{,}4",
         "r": "0{,}16",
         "f1": "0{,}4",
         "f2": "0{,}64"
        },
        {
         "p": "0{,}1",
         "r": "0{,}01",
         "f1": "0{,}1",
         "f2": "0{,}19"
        },
        {
         "p": "0{,}3",
         "r": "0{,}09",
         "f1": "0{,}3",
         "f2": "0{,}51"
        },
        {
         "p": "0{,}6",
         "r": "0{,}36",
         "f1": "0{,}6",
         "f2": "0{,}84"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B(2;[[p]])\\): Wie groß ist \\(P(X=1)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\(1\\)"
        ]
       },
       "rechnung": {
        "r": "2*p*(1-p)",
        "f1": "p*(1-p)",
        "f2": "1-(1-p)**2"
       },
       "varianten": [
        {
         "p": "0{,}5",
         "r": "0{,}5",
         "f1": "0{,}25",
         "f2": "0{,}75"
        },
        {
         "p": "0{,}2",
         "r": "0{,}32",
         "f1": "0{,}16",
         "f2": "0{,}36"
        },
        {
         "p": "0{,}4",
         "r": "0{,}48",
         "f1": "0{,}24",
         "f2": "0{,}64"
        },
        {
         "p": "0{,}1",
         "r": "0{,}18",
         "f1": "0{,}09",
         "f2": "0{,}19"
        },
        {
         "p": "0{,}3",
         "r": "0{,}42",
         "f1": "0{,}21",
         "f2": "0{,}51"
        }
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
       ],
       "vorlage": {
        "frage": "\\(X\\) zählt die Treffer bei [[n]] Schüssen. Welche ganzzahlige Grenze beschreibt „höchstens \\([[pr]]\\,\\%\\) Treffer“?",
        "antworten": [
         "\\(X\\leq[[g]]\\)",
         "\\(X\\leq[[h]]\\)",
         "\\(X\\geq[[g]]\\)",
         "\\(X\\geq[[h]]\\)"
        ],
        "fehler": [
         "\\([[x]]\\) für höchstens nach außen aufgerundet",
         "Höchstens als mindestens gedeutet und abgerundet",
         "Höchstens als mindestens gedeutet und aufgerundet"
        ]
       },
       "rechnung": {
        "g": "floor(n*pr/100)",
        "h": "floor(n*pr/100)+1",
        "x": "n*pr/100"
       },
       "varianten": [
        {
         "n": "10",
         "pr": "26",
         "g": "2",
         "h": "3",
         "x": "2{,}6"
        },
        {
         "n": "20",
         "pr": "32",
         "g": "6",
         "h": "7",
         "x": "6{,}4"
        },
        {
         "n": "10",
         "pr": "45",
         "g": "4",
         "h": "5",
         "x": "4{,}5"
        },
        {
         "n": "20",
         "pr": "18",
         "g": "3",
         "h": "4",
         "x": "3{,}6"
        },
        {
         "n": "50",
         "pr": "15",
         "g": "7",
         "h": "8",
         "x": "7{,}5"
        },
        {
         "n": "10",
         "pr": "72",
         "g": "7",
         "h": "8",
         "x": "7{,}2"
        }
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
       ],
       "vorlage": {
        "frage": "Ein Einzelwahrscheinlichkeits-Histogramm hat bei \\(k=[[k]]\\) die Balkenhöhe \\([[h]]\\). Was ist \\(P(X=[[k]])\\)?",
        "antworten": [
         "\\([[h]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "f1": "1-h",
        "f2": "2*h",
        "f3": "h/k"
       },
       "varianten": [
        {
         "k": "3",
         "h": "0{,}24",
         "f1": "0{,}76",
         "f2": "0{,}48",
         "f3": "0{,}08"
        },
        {
         "k": "2",
         "h": "0{,}36",
         "f1": "0{,}64",
         "f2": "0{,}72",
         "f3": "0{,}18"
        },
        {
         "k": "4",
         "h": "0{,}28",
         "f1": "0{,}72",
         "f2": "0{,}56",
         "f3": "0{,}07"
        },
        {
         "k": "5",
         "h": "0{,}15",
         "f1": "0{,}85",
         "f2": "0{,}30",
         "f3": "0{,}03"
        },
        {
         "k": "2",
         "h": "0{,}14",
         "f1": "0{,}86",
         "f2": "0{,}28",
         "f3": "0{,}07"
        },
        {
         "k": "3",
         "h": "0{,}12",
         "f1": "0{,}88",
         "f2": "0{,}24",
         "f3": "0{,}04"
        }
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
       ],
       "vorlage": {
        "frage": "Die Einzelbalken bei \\(k=[[k1]],[[k2]],[[k3]]\\) haben die Höhen \\([[a]];[[b]];[[c]]\\). Wie groß ist \\(P([[k1]]\\leq X\\leq[[k3]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[b]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ],
        "fehler": [
         "Nur den mittleren Balken verwendet",
         "Balken bei [[k3]] vergessen",
         "Größten und kleinsten Balken subtrahiert"
        ]
       },
       "rechnung": {
        "k2": "k1+1",
        "k3": "k1+2",
        "r": "a+b+c",
        "f2": "a+b",
        "f3": "max(a,b,c)-min(a,b,c)"
       },
       "varianten": [
        {
         "k1": "2",
         "a": "0{,}15",
         "b": "0{,}25",
         "c": "0{,}20",
         "k2": "3",
         "k3": "4",
         "r": "0{,}60",
         "f2": "0{,}40",
         "f3": "0{,}10"
        },
        {
         "k1": "3",
         "a": "0{,}10",
         "b": "0{,}30",
         "c": "0{,}25",
         "k2": "4",
         "k3": "5",
         "r": "0{,}65",
         "f2": "0{,}40",
         "f3": "0{,}20"
        },
        {
         "k1": "1",
         "a": "0{,}20",
         "b": "0{,}35",
         "c": "0{,}15",
         "k2": "2",
         "k3": "3",
         "r": "0{,}70",
         "f2": "0{,}55",
         "f3": "0{,}20"
        },
        {
         "k1": "4",
         "a": "0{,}12",
         "b": "0{,}28",
         "c": "0{,}18",
         "k2": "5",
         "k3": "6",
         "r": "0{,}58",
         "f2": "0{,}40",
         "f3": "0{,}16"
        },
        {
         "k1": "5",
         "a": "0{,}22",
         "b": "0{,}24",
         "c": "0{,}14",
         "k2": "6",
         "k3": "7",
         "r": "0{,}60",
         "f2": "0{,}46",
         "f3": "0{,}10"
        }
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
       ],
       "vorlage": {
        "frage": "Die Einzelbalken bei \\(k=[[k1]],[[k2]],[[k3]]\\) sind \\([[a]];[[b]];[[c]]\\). Wie groß ist \\(P(X\\geq[[k2]])\\), wenn für größere \\(k\\) keine Balkenhöhe mehr positiv ist?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[b]]\\)",
         "\\([[f3]]\\)"
        ],
        "fehler": [
         "Balken bei [[k1]] statt bei [[k3]] einbezogen",
         "Nur den Balken bei [[k2]] verwendet",
         "Gegenwahrscheinlichkeit zum Balken bei [[k3]] gebildet"
        ]
       },
       "rechnung": {
        "k2": "k1+1",
        "k3": "k1+2",
        "r": "b+c",
        "f1": "a+b",
        "f3": "1-c"
       },
       "varianten": [
        {
         "k1": "5",
         "a": "0{,}18",
         "b": "0{,}12",
         "c": "0{,}05",
         "k2": "6",
         "k3": "7",
         "r": "0{,}17",
         "f1": "0{,}30",
         "f3": "0{,}95"
        },
        {
         "k1": "3",
         "a": "0{,}20",
         "b": "0{,}10",
         "c": "0{,}04",
         "k2": "4",
         "k3": "5",
         "r": "0{,}14",
         "f1": "0{,}30",
         "f3": "0{,}96"
        },
        {
         "k1": "6",
         "a": "0{,}15",
         "b": "0{,}08",
         "c": "0{,}03",
         "k2": "7",
         "k3": "8",
         "r": "0{,}11",
         "f1": "0{,}23",
         "f3": "0{,}97"
        },
        {
         "k1": "4",
         "a": "0{,}25",
         "b": "0{,}15",
         "c": "0{,}06",
         "k2": "5",
         "k3": "6",
         "r": "0{,}21",
         "f1": "0{,}40",
         "f3": "0{,}94"
        },
        {
         "k1": "7",
         "a": "0{,}12",
         "b": "0{,}07",
         "c": "0{,}02",
         "k2": "8",
         "k3": "9",
         "r": "0{,}09",
         "f1": "0{,}19",
         "f3": "0{,}98"
        }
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
       ],
       "vorlage": {
        "frage": "Die Einzelbalken bei \\(k=0,1,2\\) sind \\([[a]];[[b]];[[c]]\\). Wie groß ist \\(P(X<2)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[b]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "a+b",
        "f1": "a+b+c",
        "f3": "1-(a+b+c)"
       },
       "varianten": [
        {
         "a": "0{,}10",
         "b": "0{,}30",
         "c": "0{,}40",
         "r": "0{,}40",
         "f1": "0{,}80",
         "f3": "0{,}20"
        },
        {
         "a": "0{,}15",
         "b": "0{,}35",
         "c": "0{,}30",
         "r": "0{,}50",
         "f1": "0{,}80",
         "f3": "0{,}20"
        },
        {
         "a": "0{,}20",
         "b": "0{,}30",
         "c": "0{,}25",
         "r": "0{,}50",
         "f1": "0{,}75",
         "f3": "0{,}25"
        },
        {
         "a": "0{,}10",
         "b": "0{,}20",
         "c": "0{,}30",
         "r": "0{,}30",
         "f1": "0{,}60",
         "f3": "0{,}40"
        },
        {
         "a": "0{,}05",
         "b": "0{,}20",
         "c": "0{,}35",
         "r": "0{,}25",
         "f1": "0{,}60",
         "f3": "0{,}40"
        }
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
       ],
       "vorlage": {
        "frage": "Einzelbalken: bei \\(k=1\\) Höhe \\([[a]]\\), bei \\(k=2\\) Höhe \\([[b]]\\). Wie groß ist \\(P(1\\leq X<3)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[b]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "a+b",
        "f2": "b-a",
        "f3": "a*b"
       },
       "varianten": [
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "r": "0{,}5",
         "f2": "0{,}1",
         "f3": "0{,}06"
        },
        {
         "a": "0{,}1",
         "b": "0{,}4",
         "r": "0{,}5",
         "f2": "0{,}3",
         "f3": "0{,}04"
        },
        {
         "a": "0{,}3",
         "b": "0{,}4",
         "r": "0{,}7",
         "f2": "0{,}1",
         "f3": "0{,}12"
        },
        {
         "a": "0{,}2",
         "b": "0{,}5",
         "r": "0{,}7",
         "f2": "0{,}3",
         "f3": "0{,}1"
        },
        {
         "a": "0{,}1",
         "b": "0{,}3",
         "r": "0{,}4",
         "f2": "0{,}2",
         "f3": "0{,}03"
        },
        {
         "a": "0{,}3",
         "b": "0{,}5",
         "r": "0{,}8",
         "f2": "0{,}2",
         "f3": "0{,}15"
        }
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
       ],
       "vorlage": {
        "frage": "Einzelbalken: \\(P(X=0)=[[a]]\\), \\(P(X=1)=[[b]]\\), \\(P(X=2)=[[c]]\\). Wie groß ist \\(P(X\\leq1)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[b]]\\)",
         "\\([[f2]]\\)",
         "\\([[c]]\\)"
        ]
       },
       "rechnung": {
        "r": "a+b",
        "f2": "a+b+c"
       },
       "varianten": [
        {
         "a": "0{,}1",
         "b": "0{,}4",
         "c": "0{,}3",
         "r": "0{,}5",
         "f2": "0{,}8"
        },
        {
         "a": "0{,}2",
         "b": "0{,}3",
         "c": "0{,}4",
         "r": "0{,}5",
         "f2": "0{,}9"
        },
        {
         "a": "0{,}1",
         "b": "0{,}2",
         "c": "0{,}5",
         "r": "0{,}3",
         "f2": "0{,}8"
        },
        {
         "a": "0{,}3",
         "b": "0{,}4",
         "c": "0{,}2",
         "r": "0{,}7",
         "f2": "0{,}9"
        },
        {
         "a": "0{,}2",
         "b": "0{,}5",
         "c": "0{,}1",
         "r": "0{,}7",
         "f2": "0{,}8"
        }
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
       ],
       "vorlage": {
        "frage": "Einzelbalken bei \\(k=[[k]]\\) und \\(k=[[kp]]\\) haben die Höhen \\([[a]]\\) und \\([[b]]\\). Welche Summe liefert \\(P([[k]]\\leq X\\leq[[kp]])\\)?",
        "antworten": [
         "\\([[a]]+[[b]]\\)",
         "\\([[a]]-[[b]]\\)",
         "\\(1-[[a]]\\)",
         "\\([[a]]\\cdot[[b]]\\)"
        ]
       },
       "rechnung": {
        "kp": "k+1"
       },
       "varianten": [
        {
         "k": "3",
         "a": "0{,}22",
         "b": "0{,}18",
         "kp": "4"
        },
        {
         "k": "2",
         "a": "0{,}25",
         "b": "0{,}15",
         "kp": "3"
        },
        {
         "k": "5",
         "a": "0{,}12",
         "b": "0{,}08",
         "kp": "6"
        },
        {
         "k": "4",
         "a": "0{,}20",
         "b": "0{,}16",
         "kp": "5"
        },
        {
         "k": "6",
         "a": "0{,}14",
         "b": "0{,}09",
         "kp": "7"
        }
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
       ],
       "vorlage": {
        "frage": "Die einzigen positiven Einzelbalken liegen bei \\(k=0,1,2\\) mit Höhen \\([[a]];[[b]];[[c]]\\). Wie groß ist \\(P(X>0)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[a]]\\)",
         "\\([[b]]\\)",
         "\\(1\\)"
        ]
       },
       "rechnung": {
        "r": "b+c"
       },
       "varianten": [
        {
         "a": "0{,}25",
         "b": "0{,}50",
         "c": "0{,}25",
         "r": "0{,}75"
        },
        {
         "a": "0{,}10",
         "b": "0{,}60",
         "c": "0{,}30",
         "r": "0{,}90"
        },
        {
         "a": "0{,}20",
         "b": "0{,}50",
         "c": "0{,}30",
         "r": "0{,}80"
        },
        {
         "a": "0{,}15",
         "b": "0{,}45",
         "c": "0{,}40",
         "r": "0{,}85"
        },
        {
         "a": "0{,}30",
         "b": "0{,}50",
         "c": "0{,}20",
         "r": "0{,}70"
        },
        {
         "a": "0{,}36",
         "b": "0{,}48",
         "c": "0{,}16",
         "r": "0{,}64"
        }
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
       ],
       "vorlage": {
        "frage": "Welche Balken werden für \\(P([[a]]<X\\leq[[b]])\\) in einer Einzeldarstellung addiert?",
        "antworten": [
         "Die Balken bei \\([[a1]],[[a2]],[[b]]\\)",
         "Die Balken bei \\([[a]],[[a1]],[[a2]],[[b]]\\)",
         "Die Balken bei \\([[a1]],[[a2]]\\)",
         "Nur der Balken bei \\([[b]]\\)"
        ],
        "fehler": [
         "Ausgeschlossene Untergrenze [[a]] einbezogen",
         "Eingeschlossene Obergrenze [[b]] ausgelassen",
         "Intervallwahrscheinlichkeit auf einen Einzelbalken reduziert"
        ]
       },
       "rechnung": {
        "a1": "a+1",
        "a2": "a+2",
        "b": "a+3"
       },
       "varianten": [
        {
         "a": "2",
         "a1": "3",
         "a2": "4",
         "b": "5"
        },
        {
         "a": "4",
         "a1": "5",
         "a2": "6",
         "b": "7"
        },
        {
         "a": "1",
         "a1": "2",
         "a2": "3",
         "b": "4"
        },
        {
         "a": "6",
         "a1": "7",
         "a2": "8",
         "b": "9"
        },
        {
         "a": "3",
         "a1": "4",
         "a2": "5",
         "b": "6"
        }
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
       ],
       "vorlage": {
        "frage": "Ein kumulierter Balken bei \\(k=[[k]]\\) hat die Höhe \\([[h]]\\). Was bedeutet sie?",
        "antworten": [
         "\\(P(X\\leq[[k]])=[[h]]\\)",
         "\\(P(X=[[k]])=[[h]]\\)",
         "\\(P(X\\geq[[k]])=[[h]]\\)",
         "\\(P(X<[[k]])=[[h]]\\)"
        ],
        "fehler": [
         "Kumulierte mit Einzelwahrscheinlichkeit verwechselt",
         "Kumulierte Unterseite als Oberseite gedeutet",
         "Wert [[k]] fälschlich ausgeschlossen"
        ]
       },
       "varianten": [
        {
         "k": "4",
         "h": "0{,}70"
        },
        {
         "k": "3",
         "h": "0{,}55"
        },
        {
         "k": "6",
         "h": "0{,}85"
        },
        {
         "k": "2",
         "h": "0{,}30"
        },
        {
         "k": "5",
         "h": "0{,}64"
        }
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
       ],
       "vorlage": {
        "frage": "Kumulierte Höhen: bei \\(k=[[k]]\\) \\([[a]]\\), bei \\(k=[[kp]]\\) \\([[b]]\\). Wie groß ist \\(P(X=[[kp]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[b]]\\)",
         "\\([[a]]\\)",
         "\\([[f3]]\\)"
        ],
        "fehler": [
         "Kumulierte Höhe bei [[kp]] direkt als Einzelwert verwendet",
         "Vorherige kumulierte Höhe als Einzelwert verwendet",
         "Kumulierte Höhen addiert"
        ]
       },
       "rechnung": {
        "kp": "k+1",
        "r": "b-a",
        "f3": "a+b"
       },
       "varianten": [
        {
         "k": "3",
         "a": "0{,}55",
         "b": "0{,}75",
         "kp": "4",
         "r": "0{,}20",
         "f3": "1{,}30"
        },
        {
         "k": "2",
         "a": "0{,}30",
         "b": "0{,}55",
         "kp": "3",
         "r": "0{,}25",
         "f3": "0{,}85"
        },
        {
         "k": "5",
         "a": "0{,}60",
         "b": "0{,}82",
         "kp": "6",
         "r": "0{,}22",
         "f3": "1{,}42"
        },
        {
         "k": "1",
         "a": "0{,}15",
         "b": "0{,}40",
         "kp": "2",
         "r": "0{,}25",
         "f3": "0{,}55"
        },
        {
         "k": "4",
         "a": "0{,}48",
         "b": "0{,}70",
         "kp": "5",
         "r": "0{,}22",
         "f3": "1{,}18"
        },
        {
         "k": "6",
         "a": "0{,}72",
         "b": "0{,}90",
         "kp": "7",
         "r": "0{,}18",
         "f3": "1{,}62"
        }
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
       ],
       "vorlage": {
        "frage": "Die kumulierte Höhe bei \\(k=[[k]]\\) ist \\([[h]]\\). Wie groß ist \\(P(X\\geq[[kp]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[h]]\\)",
         "\\([[f2]]\\)",
         "\\(1\\)"
        ],
        "fehler": [
         "Kumulierte Wahrscheinlichkeit statt Gegenwahrscheinlichkeit gewählt",
         "\\(1-[[h]]\\) falsch berechnet",
         "Mindestens [[kp]] als sicher angenommen"
        ]
       },
       "rechnung": {
        "kp": "k+1",
        "r": "1-h",
        "f2": "1-h+0.05"
       },
       "varianten": [
        {
         "k": "5",
         "h": "0{,}82",
         "kp": "6",
         "r": "0{,}18",
         "f2": "0{,}23"
        },
        {
         "k": "3",
         "h": "0{,}64",
         "kp": "4",
         "r": "0{,}36",
         "f2": "0{,}41"
        },
        {
         "k": "7",
         "h": "0{,}91",
         "kp": "8",
         "r": "0{,}09",
         "f2": "0{,}14"
        },
        {
         "k": "4",
         "h": "0{,}73",
         "kp": "5",
         "r": "0{,}27",
         "f2": "0{,}32"
        },
        {
         "k": "6",
         "h": "0{,}88",
         "kp": "7",
         "r": "0{,}12",
         "f2": "0{,}17"
        },
        {
         "k": "2",
         "h": "0{,}46",
         "kp": "3",
         "r": "0{,}54",
         "f2": "0{,}59"
        }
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
       ],
       "vorlage": {
        "frage": "Kumulierte Höhen: bei \\(k=[[k1]]\\) \\([[a]]\\), bei \\(k=[[k2]]\\) \\([[b]]\\). Wie groß ist \\(P([[ku]]\\leq X\\leq[[k2]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[b]]\\)",
         "\\([[a]]\\)"
        ]
       },
       "rechnung": {
        "ku": "k1+1",
        "r": "b-a",
        "f1": "a+b"
       },
       "varianten": [
        {
         "k1": "1",
         "k2": "4",
         "a": "0{,}25",
         "b": "0{,}80",
         "ku": "2",
         "r": "0{,}55",
         "f1": "1{,}05"
        },
        {
         "k1": "2",
         "k2": "5",
         "a": "0{,}30",
         "b": "0{,}75",
         "ku": "3",
         "r": "0{,}45",
         "f1": "1{,}05"
        },
        {
         "k1": "1",
         "k2": "3",
         "a": "0{,}20",
         "b": "0{,}65",
         "ku": "2",
         "r": "0{,}45",
         "f1": "0{,}85"
        },
        {
         "k1": "3",
         "k2": "6",
         "a": "0{,}40",
         "b": "0{,}90",
         "ku": "4",
         "r": "0{,}50",
         "f1": "1{,}30"
        },
        {
         "k1": "2",
         "k2": "6",
         "a": "0{,}35",
         "b": "0{,}85",
         "ku": "3",
         "r": "0{,}50",
         "f1": "1{,}20"
        },
        {
         "k1": "0",
         "k2": "3",
         "a": "0{,}10",
         "b": "0{,}70",
         "ku": "1",
         "r": "0{,}60",
         "f1": "0{,}80"
        }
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
       ],
       "vorlage": {
        "frage": "Welche Höhen braucht man für \\(P(X=[[k]])\\) in einer kumulierten Darstellung?",
        "antworten": [
         "Die Höhen bei \\([[k]]\\) und \\([[km]]\\)",
         "Nur die Höhe bei \\([[k]]\\)",
         "Die Höhen bei \\([[kp]]\\) und \\([[k]]\\)",
         "Die Höhen bei \\([[k]]\\) und \\(0\\)"
        ],
        "fehler": [
         "Kumulierten Wert direkt als Einzelwert verwendet",
         "Einzelwahrscheinlichkeit für [[kp]] vorbereitet",
         "Falsche Ausgangshöhe 0 gewählt"
        ]
       },
       "rechnung": {
        "km": "k-1",
        "kp": "k+1"
       },
       "varianten": [
        {
         "k": "7",
         "km": "6",
         "kp": "8"
        },
        {
         "k": "4",
         "km": "3",
         "kp": "5"
        },
        {
         "k": "9",
         "km": "8",
         "kp": "10"
        },
        {
         "k": "5",
         "km": "4",
         "kp": "6"
        },
        {
         "k": "12",
         "km": "11",
         "kp": "13"
        }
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
       ],
       "vorlage": {
        "frage": "Die kumulierte Höhe bei \\(k=[[k]]\\) ist \\([[h]]\\). Wie groß ist \\(P(X>[[k]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[h]]\\)",
         "\\([[f2]]\\)",
         "\\(1\\)"
        ],
        "fehler": [
         "Kumulierten Anteil unverändert übernommen",
         "Gegenwahrscheinlichkeit falsch berechnet",
         "Mehr als [[k]] als sicher angenommen"
        ]
       },
       "rechnung": {
        "r": "1-h",
        "f2": "h/2"
       },
       "varianten": [
        {
         "k": "2",
         "h": "0{,}40",
         "r": "0{,}60",
         "f2": "0{,}20"
        },
        {
         "k": "3",
         "h": "0{,}30",
         "r": "0{,}70",
         "f2": "0{,}15"
        },
        {
         "k": "4",
         "h": "0{,}60",
         "r": "0{,}40",
         "f2": "0{,}30"
        },
        {
         "k": "1",
         "h": "0{,}20",
         "r": "0{,}80",
         "f2": "0{,}10"
        },
        {
         "k": "5",
         "h": "0{,}70",
         "r": "0{,}30",
         "f2": "0{,}35"
        },
        {
         "k": "6",
         "h": "0{,}80",
         "r": "0{,}20",
         "f2": "0{,}40"
        }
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
       ],
       "vorlage": {
        "frage": "Kumulierte Höhen: bei \\(k=0\\) \\([[a]]\\), bei \\(k=1\\) \\([[b]]\\). Wie groß ist \\(P(X=1)\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[b]]\\)",
         "\\([[a]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "b-a",
        "f3": "a+b"
       },
       "varianten": [
        {
         "a": "0{,}10",
         "b": "0{,}35",
         "r": "0{,}25",
         "f3": "0{,}45"
        },
        {
         "a": "0{,}20",
         "b": "0{,}50",
         "r": "0{,}30",
         "f3": "0{,}70"
        },
        {
         "a": "0{,}05",
         "b": "0{,}30",
         "r": "0{,}25",
         "f3": "0{,}35"
        },
        {
         "a": "0{,}15",
         "b": "0{,}55",
         "r": "0{,}40",
         "f3": "0{,}70"
        },
        {
         "a": "0{,}25",
         "b": "0{,}60",
         "r": "0{,}35",
         "f3": "0{,}85"
        },
        {
         "a": "0{,}10",
         "b": "0{,}45",
         "r": "0{,}35",
         "f3": "0{,}55"
        }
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
       ],
       "vorlage": {
        "frage": "Kumulierte Höhen: bei \\(k=[[k1]]\\) \\([[a]]\\), bei \\(k=[[k2]]\\) \\([[b]]\\). Wie groß ist \\(P([[ku]]\\leq X\\leq[[k2]])\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[b]]\\)",
         "\\([[a]]\\)"
        ]
       },
       "rechnung": {
        "ku": "k1+1",
        "r": "b-a",
        "f1": "a+b"
       },
       "varianten": [
        {
         "k1": "4",
         "k2": "8",
         "a": "0{,}60",
         "b": "0{,}95",
         "ku": "5",
         "r": "0{,}35",
         "f1": "1{,}55"
        },
        {
         "k1": "3",
         "k2": "7",
         "a": "0{,}40",
         "b": "0{,}85",
         "ku": "4",
         "r": "0{,}45",
         "f1": "1{,}25"
        },
        {
         "k1": "5",
         "k2": "9",
         "a": "0{,}55",
         "b": "0{,}90",
         "ku": "6",
         "r": "0{,}35",
         "f1": "1{,}45"
        },
        {
         "k1": "2",
         "k2": "6",
         "a": "0{,}25",
         "b": "0{,}70",
         "ku": "3",
         "r": "0{,}45",
         "f1": "0{,}95"
        },
        {
         "k1": "6",
         "k2": "10",
         "a": "0{,}50",
         "b": "0{,}92",
         "ku": "7",
         "r": "0{,}42",
         "f1": "1{,}42"
        },
        {
         "k1": "4",
         "k2": "7",
         "a": "0{,}45",
         "b": "0{,}80",
         "ku": "5",
         "r": "0{,}35",
         "f1": "1{,}25"
        }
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
       ],
       "vorlage": {
        "frage": "Die kumulierte Höhe bei \\(k=[[k]]\\) ist \\([[h]]\\). Welcher Ausdruck liefert \\(P(X\\geq[[kp]])\\)?",
        "antworten": [
         "\\(1-[[h]]\\)",
         "\\([[h]]\\)",
         "\\(1+[[h]]\\)",
         "\\([[h]]-1\\)"
        ]
       },
       "rechnung": {
        "kp": "k+1"
       },
       "varianten": [
        {
         "k": "6",
         "h": "0{,}92",
         "kp": "7"
        },
        {
         "k": "4",
         "h": "0{,}75",
         "kp": "5"
        },
        {
         "k": "8",
         "h": "0{,}96",
         "kp": "9"
        },
        {
         "k": "3",
         "h": "0{,}58",
         "kp": "4"
        },
        {
         "k": "5",
         "h": "0{,}81",
         "kp": "6"
        }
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
       ],
       "vorlage": {
        "frage": "Gesucht ist das kleinste \\(n\\) mit \\(P(X\\geq[[k]])\\geq[[s]]\\). Für \\(n=[[n1]]\\) gilt \\([[v1]]\\), für \\(n=[[n2]]\\) gilt \\([[v2]]\\). Welches \\(n\\) passt?",
        "antworten": [
         "\\([[n2]]\\)",
         "\\([[n1]]\\)",
         "\\([[k]]\\)",
         "\\([[n3]]\\)"
        ],
        "fehler": [
         "Prüfwert unter [[sf]] akzeptiert",
         "Treffergrenze statt Versuchsanzahl gewählt",
         "Kleinsten bestätigten Wert unnötig überschritten"
        ]
       },
       "rechnung": {
        "n2": "n1+1",
        "n3": "n1+2"
       },
       "varianten": [
        {
         "k": "12",
         "s": "0{,}30",
         "n1": "20",
         "v1": "0{,}27",
         "v2": "0{,}33",
         "n2": "21",
         "n3": "22",
         "sf": "0,30"
        },
        {
         "k": "8",
         "s": "0{,}50",
         "n1": "15",
         "v1": "0{,}46",
         "v2": "0{,}54",
         "n2": "16",
         "n3": "17",
         "sf": "0,50"
        },
        {
         "k": "5",
         "s": "0{,}90",
         "n1": "12",
         "v1": "0{,}87",
         "v2": "0{,}92",
         "n2": "13",
         "n3": "14",
         "sf": "0,90"
        },
        {
         "k": "20",
         "s": "0{,}75",
         "n1": "34",
         "v1": "0{,}72",
         "v2": "0{,}77",
         "n2": "35",
         "n3": "36",
         "sf": "0,75"
        },
        {
         "k": "3",
         "s": "0{,}95",
         "n1": "9",
         "v1": "0{,}93",
         "v2": "0{,}96",
         "n2": "10",
         "n3": "11",
         "sf": "0,95"
        },
        {
         "k": "15",
         "s": "0{,}60",
         "n1": "27",
         "v1": "0{,}57",
         "v2": "0{,}63",
         "n2": "28",
         "n3": "29",
         "sf": "0,60"
        }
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
       ],
       "vorlage": {
        "frage": "Gesucht ist das kleinste \\(p\\) in Hundertstelschritten mit \\(P(X\\leq[[k]])\\leq[[s]]\\). Prüfwerte: \\(p=[[p1]]:[[v1]]\\), \\(p=[[p2]]:[[v2]]\\). Ergebnis?",
        "antworten": [
         "\\(p=[[p2]]\\)",
         "\\(p=[[p1]]\\)",
         "\\(p=[[s]]\\)",
         "\\(p=[[p3]]\\)"
        ],
        "fehler": [
         "Prüfwert über [[sf]] akzeptiert",
         "Schranke als Trefferwahrscheinlichkeit übernommen",
         "Kleinsten bestätigten Wert überschritten"
        ]
       },
       "rechnung": {
        "p2": "p1+0.01",
        "p3": "p1+0.02"
       },
       "varianten": [
        {
         "k": "10",
         "s": "0{,}30",
         "p1": "0{,}40",
         "v1": "0{,}34",
         "v2": "0{,}28",
         "p2": "0{,}41",
         "p3": "0{,}42",
         "sf": "0,30"
        },
        {
         "k": "6",
         "s": "0{,}10",
         "p1": "0{,}25",
         "v1": "0{,}12",
         "v2": "0{,}09",
         "p2": "0{,}26",
         "p3": "0{,}27",
         "sf": "0,10"
        },
        {
         "k": "15",
         "s": "0{,}20",
         "p1": "0{,}55",
         "v1": "0{,}23",
         "v2": "0{,}18",
         "p2": "0{,}56",
         "p3": "0{,}57",
         "sf": "0,20"
        },
        {
         "k": "4",
         "s": "0{,}05",
         "p1": "0{,}31",
         "v1": "0{,}06",
         "v2": "0{,}04",
         "p2": "0{,}32",
         "p3": "0{,}33",
         "sf": "0,05"
        },
        {
         "k": "8",
         "s": "0{,}25",
         "p1": "0{,}36",
         "v1": "0{,}27",
         "v2": "0{,}22",
         "p2": "0{,}37",
         "p3": "0{,}38",
         "sf": "0,25"
        }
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
       ],
       "vorlage": {
        "frage": "Gesucht ist das größte \\(k\\) mit \\(P(X\\geq k)\\geq[[s]]\\). Prüfwerte: \\(k=[[k1]]:[[v1]]\\), \\(k=[[k2]]:[[v2]]\\). Ergebnis?",
        "antworten": [
         "\\(k=[[k1]]\\)",
         "\\(k=[[k2]]\\)",
         "\\(k=[[s]]\\)",
         "\\(k=[[k0]]\\)"
        ],
        "fehler": [
         "Prüfwert unter [[sf]] akzeptiert",
         "Wahrscheinlichkeitsschranke als Trefferzahl gewählt",
         "Größten zulässigen Wert unterschritten"
        ]
       },
       "rechnung": {
        "k2": "k1+1",
        "k0": "k1-1"
       },
       "varianten": [
        {
         "s": "0{,}80",
         "k1": "4",
         "v1": "0{,}84",
         "v2": "0{,}76",
         "k2": "5",
         "k0": "3",
         "sf": "0,80"
        },
        {
         "s": "0{,}90",
         "k1": "7",
         "v1": "0{,}93",
         "v2": "0{,}88",
         "k2": "8",
         "k0": "6",
         "sf": "0,90"
        },
        {
         "s": "0{,}75",
         "k1": "12",
         "v1": "0{,}78",
         "v2": "0{,}71",
         "k2": "13",
         "k0": "11",
         "sf": "0,75"
        },
        {
         "s": "0{,}95",
         "k1": "3",
         "v1": "0{,}97",
         "v2": "0{,}92",
         "k2": "4",
         "k0": "2",
         "sf": "0,95"
        },
        {
         "s": "0{,}60",
         "k1": "9",
         "v1": "0{,}65",
         "v2": "0{,}55",
         "k2": "10",
         "k0": "8",
         "sf": "0,60"
        },
        {
         "s": "0{,}85",
         "k1": "6",
         "v1": "0{,}88",
         "v2": "0{,}82",
         "k2": "7",
         "k0": "5",
         "sf": "0,85"
        }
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
       ],
       "vorlage": {
        "frage": "Gesucht ist das größte \\(n\\) mit \\(P(X\\leq[[k]])\\geq[[s]]\\). Prüfwerte: \\(n=[[n1]]:[[v1]]\\), \\(n=[[n2]]:[[v2]]\\). Ergebnis?",
        "antworten": [
         "\\(n=[[n1]]\\)",
         "\\(n=[[n2]]\\)",
         "\\(n=[[k]]\\)",
         "\\(n=[[n0]]\\)"
        ],
        "fehler": [
         "Prüfwert unter [[sf]] akzeptiert",
         "Treffergrenze statt Versuchsanzahl gewählt",
         "Größten zulässigen Wert unnötig unterschritten"
        ]
       },
       "rechnung": {
        "n2": "n1+1",
        "n0": "n1-1"
       },
       "varianten": [
        {
         "k": "5",
         "s": "0{,}70",
         "n1": "9",
         "v1": "0{,}74",
         "v2": "0{,}68",
         "n2": "10",
         "n0": "8",
         "sf": "0,70"
        },
        {
         "k": "3",
         "s": "0{,}80",
         "n1": "7",
         "v1": "0{,}83",
         "v2": "0{,}78",
         "n2": "8",
         "n0": "6",
         "sf": "0,80"
        },
        {
         "k": "8",
         "s": "0{,}90",
         "n1": "14",
         "v1": "0{,}92",
         "v2": "0{,}89",
         "n2": "15",
         "n0": "13",
         "sf": "0,90"
        },
        {
         "k": "10",
         "s": "0{,}60",
         "n1": "22",
         "v1": "0{,}63",
         "v2": "0{,}58",
         "n2": "23",
         "n0": "21",
         "sf": "0,60"
        },
        {
         "k": "4",
         "s": "0{,}75",
         "n1": "11",
         "v1": "0{,}77",
         "v2": "0{,}73",
         "n2": "12",
         "n0": "10",
         "sf": "0,75"
        },
        {
         "k": "6",
         "s": "0{,}85",
         "n1": "10",
         "v1": "0{,}87",
         "v2": "0{,}82",
         "n2": "11",
         "n0": "9",
         "sf": "0,85"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B([[n]];[[p]])\\): Wie groß ist \\(\\mu\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "n*p",
        "f1": "n",
        "f2": "p",
        "f3": "n/p"
       },
       "varianten": [
        {
         "n": "4",
         "p": "0{,}5",
         "r": "2",
         "f1": "4",
         "f2": "0{,}5",
         "f3": "8"
        },
        {
         "n": "10",
         "p": "0{,}2",
         "r": "2",
         "f1": "10",
         "f2": "0{,}2",
         "f3": "50"
        },
        {
         "n": "20",
         "p": "0{,}5",
         "r": "10",
         "f1": "20",
         "f2": "0{,}5",
         "f3": "40"
        },
        {
         "n": "20",
         "p": "0{,}25",
         "r": "5",
         "f1": "20",
         "f2": "0{,}25",
         "f3": "80"
        },
        {
         "n": "30",
         "p": "0{,}1",
         "r": "3",
         "f1": "30",
         "f2": "0{,}1",
         "f3": "300"
        },
        {
         "n": "50",
         "p": "0{,}2",
         "r": "10",
         "f1": "50",
         "f2": "0{,}2",
         "f3": "250"
        },
        {
         "n": "40",
         "p": "0{,}25",
         "r": "10",
         "f1": "40",
         "f2": "0{,}25",
         "f3": "160"
        },
        {
         "n": "10",
         "p": "0{,}4",
         "r": "4",
         "f1": "10",
         "f2": "0{,}4",
         "f3": "25"
        }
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
       ],
       "vorlage": {
        "frage": "Für \\(X\\sim B([[n]];[[p]])\\): Wie groß ist \\(\\sigma\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sqrt(n*p*(1-p))",
        "f1": "n*p*(1-p)",
        "f2": "n*p",
        "f3": "sqrt(n*p)"
       },
       "varianten": [
        {
         "n": "25",
         "p": "0{,}2",
         "r": "2",
         "f1": "4",
         "f2": "5",
         "f3": "\\sqrt{5}"
        },
        {
         "n": "100",
         "p": "0{,}5",
         "r": "5",
         "f1": "25",
         "f2": "50",
         "f3": "\\sqrt{50}"
        },
        {
         "n": "100",
         "p": "0{,}2",
         "r": "4",
         "f1": "16",
         "f2": "20",
         "f3": "\\sqrt{20}"
        },
        {
         "n": "100",
         "p": "0{,}1",
         "r": "3",
         "f1": "9",
         "f2": "10",
         "f3": "\\sqrt{10}"
        },
        {
         "n": "16",
         "p": "0{,}5",
         "r": "2",
         "f1": "4",
         "f2": "8",
         "f3": "\\sqrt{8}"
        },
        {
         "n": "36",
         "p": "0{,}5",
         "r": "3",
         "f1": "9",
         "f2": "18",
         "f3": "\\sqrt{18}"
        },
        {
         "n": "48",
         "p": "0{,}25",
         "r": "3",
         "f1": "9",
         "f2": "12",
         "f3": "\\sqrt{12}"
        },
        {
         "n": "64",
         "p": "0{,}5",
         "r": "4",
         "f1": "16",
         "f2": "32",
         "f3": "\\sqrt{32}"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(n=[[n]]\\), \\(\\mu=[[mu]]\\). Wie groß ist \\(p\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "mu/n",
        "f1": "mu",
        "f2": "1-mu/n",
        "f3": "1/n"
       },
       "varianten": [
        {
         "n": "25",
         "mu": "5",
         "r": "0{,}2",
         "f1": "5",
         "f2": "0{,}8",
         "f3": "0{,}04"
        },
        {
         "n": "10",
         "mu": "2",
         "r": "0{,}2",
         "f1": "2",
         "f2": "0{,}8",
         "f3": "0{,}1"
        },
        {
         "n": "20",
         "mu": "5",
         "r": "0{,}25",
         "f1": "5",
         "f2": "0{,}75",
         "f3": "0{,}05"
        },
        {
         "n": "50",
         "mu": "10",
         "r": "0{,}2",
         "f1": "10",
         "f2": "0{,}8",
         "f3": "0{,}02"
        },
        {
         "n": "10",
         "mu": "4",
         "r": "0{,}4",
         "f1": "4",
         "f2": "0{,}6",
         "f3": "0{,}1"
        },
        {
         "n": "20",
         "mu": "4",
         "r": "0{,}2",
         "f1": "4",
         "f2": "0{,}8",
         "f3": "0{,}05"
        },
        {
         "n": "10",
         "mu": "3",
         "r": "0{,}3",
         "f1": "3",
         "f2": "0{,}7",
         "f3": "0{,}1"
        },
        {
         "n": "40",
         "mu": "10",
         "r": "0{,}25",
         "f1": "10",
         "f2": "0{,}75",
         "f3": "0{,}025"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(n=[[n]]\\), \\(\\mu=[[mu]]\\). Wie groß ist \\(\\sigma\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sqrt(mu*(1-mu/n))",
        "f1": "mu*(1-mu/n)",
        "f2": "mu",
        "f3": "sqrt(mu)"
       },
       "varianten": [
        {
         "n": "9",
         "mu": "3",
         "r": "\\sqrt{2}",
         "f1": "2",
         "f2": "3",
         "f3": "\\sqrt{3}"
        },
        {
         "n": "25",
         "mu": "5",
         "r": "2",
         "f1": "4",
         "f2": "5",
         "f3": "\\sqrt{5}"
        },
        {
         "n": "16",
         "mu": "4",
         "r": "\\sqrt{3}",
         "f1": "3",
         "f2": "4",
         "f3": "2"
        },
        {
         "n": "20",
         "mu": "10",
         "r": "\\sqrt{5}",
         "f1": "5",
         "f2": "10",
         "f3": "\\sqrt{10}"
        },
        {
         "n": "18",
         "mu": "6",
         "r": "2",
         "f1": "4",
         "f2": "6",
         "f3": "\\sqrt{6}"
        },
        {
         "n": "12",
         "mu": "6",
         "r": "\\sqrt{3}",
         "f1": "3",
         "f2": "6",
         "f3": "\\sqrt{6}"
        },
        {
         "n": "36",
         "mu": "6",
         "r": "\\sqrt{5}",
         "f1": "5",
         "f2": "6",
         "f3": "\\sqrt{6}"
        },
        {
         "n": "100",
         "mu": "10",
         "r": "3",
         "f1": "9",
         "f2": "10",
         "f3": "\\sqrt{10}"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(p=[[p]]\\), \\(\\mu=[[mu]]\\). Wie groß ist \\(n\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "mu/p",
        "f1": "mu*p",
        "f2": "mu",
        "f3": "mu*(1-p)"
       },
       "varianten": [
        {
         "p": "0{,}2",
         "mu": "5",
         "r": "25",
         "f1": "1",
         "f2": "5",
         "f3": "4"
        },
        {
         "p": "0{,}25",
         "mu": "5",
         "r": "20",
         "f1": "1{,}25",
         "f2": "5",
         "f3": "3{,}75"
        },
        {
         "p": "0{,}1",
         "mu": "3",
         "r": "30",
         "f1": "0{,}3",
         "f2": "3",
         "f3": "2{,}7"
        },
        {
         "p": "0{,}2",
         "mu": "10",
         "r": "50",
         "f1": "2",
         "f2": "10",
         "f3": "8"
        },
        {
         "p": "0{,}4",
         "mu": "8",
         "r": "20",
         "f1": "3{,}2",
         "f2": "8",
         "f3": "4{,}8"
        },
        {
         "p": "0{,}25",
         "mu": "8",
         "r": "32",
         "f1": "2",
         "f2": "8",
         "f3": "6"
        },
        {
         "p": "0{,}2",
         "mu": "4",
         "r": "20",
         "f1": "0{,}8",
         "f2": "4",
         "f3": "3{,}2"
        },
        {
         "p": "0{,}1",
         "mu": "5",
         "r": "50",
         "f1": "0{,}5",
         "f2": "5",
         "f3": "4{,}5"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(p=[[p]]\\), \\(\\mu=[[mu]]\\). Wie groß ist \\(\\sigma\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sqrt(mu*(1-p))",
        "f1": "mu*(1-p)",
        "f2": "mu",
        "f3": "sqrt(mu)"
       },
       "varianten": [
        {
         "p": "0{,}5",
         "mu": "8",
         "r": "2",
         "f1": "4",
         "f2": "8",
         "f3": "\\sqrt{8}"
        },
        {
         "p": "0{,}2",
         "mu": "5",
         "r": "2",
         "f1": "4",
         "f2": "5",
         "f3": "\\sqrt{5}"
        },
        {
         "p": "0{,}5",
         "mu": "18",
         "r": "3",
         "f1": "9",
         "f2": "18",
         "f3": "\\sqrt{18}"
        },
        {
         "p": "0{,}1",
         "mu": "10",
         "r": "3",
         "f1": "9",
         "f2": "10",
         "f3": "\\sqrt{10}"
        },
        {
         "p": "0{,}2",
         "mu": "20",
         "r": "4",
         "f1": "16",
         "f2": "20",
         "f3": "\\sqrt{20}"
        },
        {
         "p": "0{,}5",
         "mu": "32",
         "r": "4",
         "f1": "16",
         "f2": "32",
         "f3": "\\sqrt{32}"
        },
        {
         "p": "0{,}25",
         "mu": "12",
         "r": "3",
         "f1": "9",
         "f2": "12",
         "f3": "\\sqrt{12}"
        },
        {
         "p": "0{,}75",
         "mu": "36",
         "r": "3",
         "f1": "9",
         "f2": "36",
         "f3": "6"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(\\mu=[[mu]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(p\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "1-sigma**2/mu",
        "f1": "sigma**2/mu",
        "f2": "sigma/mu",
        "f3": "sigma**2"
       },
       "varianten": [
        {
         "mu": "5",
         "sigma": "2",
         "r": "0{,}2",
         "f1": "0{,}8",
         "f2": "0{,}4",
         "f3": "4"
        },
        {
         "mu": "10",
         "sigma": "3",
         "r": "0{,}1",
         "f1": "0{,}9",
         "f2": "0{,}3",
         "f3": "9"
        },
        {
         "mu": "20",
         "sigma": "2",
         "r": "0{,}8",
         "f1": "0{,}2",
         "f2": "0{,}1",
         "f3": "4"
        },
        {
         "mu": "40",
         "sigma": "6",
         "r": "0{,}1",
         "f1": "0{,}9",
         "f2": "0{,}15",
         "f3": "36"
        },
        {
         "mu": "80",
         "sigma": "8",
         "r": "0{,}2",
         "f1": "0{,}8",
         "f2": "0{,}1",
         "f3": "64"
        },
        {
         "mu": "80",
         "sigma": "4",
         "r": "0{,}8",
         "f1": "0{,}2",
         "f2": "0{,}05",
         "f3": "16"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(\\mu=[[mu]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(n\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "mu/(1-sigma**2/mu)",
        "f1": "mu",
        "f2": "mu*sigma",
        "f3": "sigma**2"
       },
       "varianten": [
        {
         "mu": "5",
         "sigma": "2",
         "r": "25",
         "f1": "5",
         "f2": "10",
         "f3": "4"
        },
        {
         "mu": "10",
         "sigma": "3",
         "r": "100",
         "f1": "10",
         "f2": "30",
         "f3": "9"
        },
        {
         "mu": "20",
         "sigma": "2",
         "r": "25",
         "f1": "20",
         "f2": "40",
         "f3": "4"
        },
        {
         "mu": "40",
         "sigma": "6",
         "r": "400",
         "f1": "40",
         "f2": "240",
         "f3": "36"
        },
        {
         "mu": "80",
         "sigma": "8",
         "r": "400",
         "f1": "80",
         "f2": "640",
         "f3": "64"
        },
        {
         "mu": "80",
         "sigma": "4",
         "r": "100",
         "f1": "80",
         "f2": "320",
         "f3": "16"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(\\mu=[[mu]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(n\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "mu/(1-sigma**2/mu)",
        "f1": "mu",
        "f2": "sigma**2",
        "f3": "mu/(1-sigma**2/mu)**2"
       },
       "varianten": [
        {
         "mu": "8",
         "sigma": "2",
         "r": "16",
         "f1": "8",
         "f2": "4",
         "f3": "32"
        },
        {
         "mu": "18",
         "sigma": "3",
         "r": "36",
         "f1": "18",
         "f2": "9",
         "f3": "72"
        },
        {
         "mu": "32",
         "sigma": "4",
         "r": "64",
         "f1": "32",
         "f2": "16",
         "f3": "128"
        },
        {
         "mu": "50",
         "sigma": "5",
         "r": "100",
         "f1": "50",
         "f2": "25",
         "f3": "200"
        },
        {
         "mu": "2",
         "sigma": "1",
         "r": "4",
         "f1": "2",
         "f2": "1",
         "f3": "8"
        },
        {
         "mu": "5",
         "sigma": "2",
         "r": "25",
         "f1": "5",
         "f2": "4",
         "f3": "125"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(p=[[p]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(n\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sigma**2/(p*(1-p))",
        "f1": "sigma**2/p",
        "f2": "sigma",
        "f3": "p*(1-p)"
       },
       "varianten": [
        {
         "p": "0{,}5",
         "sigma": "1",
         "r": "4",
         "f1": "2",
         "f2": "1",
         "f3": "0{,}25"
        },
        {
         "p": "0{,}5",
         "sigma": "2",
         "r": "16",
         "f1": "8",
         "f2": "2",
         "f3": "0{,}25"
        },
        {
         "p": "0{,}5",
         "sigma": "3",
         "r": "36",
         "f1": "18",
         "f2": "3",
         "f3": "0{,}25"
        },
        {
         "p": "0{,}2",
         "sigma": "2",
         "r": "25",
         "f1": "20",
         "f2": "2",
         "f3": "0{,}16"
        },
        {
         "p": "0{,}1",
         "sigma": "3",
         "r": "100",
         "f1": "90",
         "f2": "3",
         "f3": "0{,}09"
        },
        {
         "p": "0{,}2",
         "sigma": "4",
         "r": "100",
         "f1": "80",
         "f2": "4",
         "f3": "0{,}16"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(p=[[p]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(\\mu\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sigma**2/(1-p)",
        "f1": "sigma**2/(p*(1-p))",
        "f2": "sigma**2",
        "f3": "sigma"
       },
       "varianten": [
        {
         "p": "0{,}5",
         "sigma": "2",
         "r": "8",
         "f1": "16",
         "f2": "4",
         "f3": "2"
        },
        {
         "p": "0{,}5",
         "sigma": "3",
         "r": "18",
         "f1": "36",
         "f2": "9",
         "f3": "3"
        },
        {
         "p": "0{,}2",
         "sigma": "2",
         "r": "5",
         "f1": "25",
         "f2": "4",
         "f3": "2"
        },
        {
         "p": "0{,}1",
         "sigma": "3",
         "r": "10",
         "f1": "100",
         "f2": "9",
         "f3": "3"
        },
        {
         "p": "0{,}2",
         "sigma": "4",
         "r": "20",
         "f1": "100",
         "f2": "16",
         "f3": "4"
        },
        {
         "p": "0{,}5",
         "sigma": "4",
         "r": "32",
         "f1": "64",
         "f2": "16",
         "f3": "4"
        },
        {
         "p": "0{,}8",
         "sigma": "2",
         "r": "20",
         "f1": "25",
         "f2": "4",
         "f3": "2"
        }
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
       ],
       "vorlage": {
        "frage": "Für eine Binomialverteilung gilt \\(p=[[p]]\\), \\(\\sigma=[[sigma]]\\). Wie groß ist \\(n\\)?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[f2]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "sigma**2/(p*(1-p))",
        "f1": "sigma**2/p",
        "f2": "sigma**2/(1-p)",
        "f3": "sigma**2"
       },
       "varianten": [
        {
         "p": "0{,}2",
         "sigma": "2",
         "r": "25",
         "f1": "20",
         "f2": "5",
         "f3": "4"
        },
        {
         "p": "0{,}1",
         "sigma": "3",
         "r": "100",
         "f1": "90",
         "f2": "10",
         "f3": "9"
        },
        {
         "p": "0{,}2",
         "sigma": "4",
         "r": "100",
         "f1": "80",
         "f2": "20",
         "f3": "16"
        },
        {
         "p": "0{,}8",
         "sigma": "2",
         "r": "25",
         "f1": "5",
         "f2": "20",
         "f3": "4"
        },
        {
         "p": "0{,}25",
         "sigma": "3",
         "r": "48",
         "f1": "36",
         "f2": "12",
         "f3": "9"
        },
        {
         "p": "0{,}9",
         "sigma": "3",
         "r": "100",
         "f1": "10",
         "f2": "90",
         "f3": "9"
        },
        {
         "p": "0{,}75",
         "sigma": "3",
         "r": "48",
         "f1": "12",
         "f2": "36",
         "f3": "9"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\). Welche reelle absolute Umgebung beschreibt „Abweichung höchstens [[d]]“?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[fa]]\\leq X\\leq[[fb]]\\)",
         "\\([[d]]\\leq X\\leq[[mu]]\\)",
         "\\([[mu]]\\leq X\\leq[[b]]\\)"
        ],
        "fehler": [
         "Grenzen bereits nach außen gerundet",
         "Abweichung [[d]] als untere Grenze verwendet",
         "Nur die obere Hälfte der Umgebung betrachtet"
        ]
       },
       "rechnung": {
        "a": "mu-d",
        "b": "mu+d",
        "fa": "floor(mu-d)",
        "fb": "ceil(mu+d)"
       },
       "varianten": [
        {
         "mu": "7{,}5",
         "d": "2",
         "a": "5{,}5",
         "b": "9{,}5",
         "fa": "5",
         "fb": "10"
        },
        {
         "mu": "12{,}5",
         "d": "3",
         "a": "9{,}5",
         "b": "15{,}5",
         "fa": "9",
         "fb": "16"
        },
        {
         "mu": "4{,}5",
         "d": "2",
         "a": "2{,}5",
         "b": "6{,}5",
         "fa": "2",
         "fb": "7"
        },
        {
         "mu": "10{,}5",
         "d": "4",
         "a": "6{,}5",
         "b": "14{,}5",
         "fa": "6",
         "fb": "15"
        },
        {
         "mu": "8{,}5",
         "d": "3",
         "a": "5{,}5",
         "b": "11{,}5",
         "fa": "5",
         "fb": "12"
        },
        {
         "mu": "15{,}5",
         "d": "2",
         "a": "13{,}5",
         "b": "17{,}5",
         "fa": "13",
         "fb": "18"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\). Welche ganzzahlige Umgebung gehört zur absoluten Abweichung höchstens \\([[d]]\\)?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[am]]\\leq X\\leq[[bp]]\\)",
         "\\([[a]]\\leq X\\leq[[bp]]\\)",
         "\\([[am]]\\leq X\\leq[[b]]\\)"
        ]
       },
       "rechnung": {
        "a": "ceil(mu-d)",
        "b": "floor(mu+d)",
        "am": "ceil(mu-d)-1",
        "bp": "floor(mu+d)+1"
       },
       "varianten": [
        {
         "mu": "8{,}2",
         "d": "1{,}5",
         "a": "7",
         "b": "9",
         "am": "6",
         "bp": "10"
        },
        {
         "mu": "12{,}4",
         "d": "2{,}5",
         "a": "10",
         "b": "14",
         "am": "9",
         "bp": "15"
        },
        {
         "mu": "5{,}6",
         "d": "1{,}5",
         "a": "5",
         "b": "7",
         "am": "4",
         "bp": "8"
        },
        {
         "mu": "20{,}3",
         "d": "2{,}5",
         "a": "18",
         "b": "22",
         "am": "17",
         "bp": "23"
        },
        {
         "mu": "9{,}7",
         "d": "2{,}5",
         "a": "8",
         "b": "12",
         "am": "7",
         "bp": "13"
        },
        {
         "mu": "14{,}6",
         "d": "3{,}5",
         "a": "12",
         "b": "18",
         "am": "11",
         "bp": "19"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\). Wie groß ist der Radius einer relativen \\([[pr]]\\,\\%\\)-Umgebung?",
        "antworten": [
         "\\([[r]]\\)",
         "\\([[f1]]\\)",
         "\\([[mu]]\\)",
         "\\([[f3]]\\)"
        ]
       },
       "rechnung": {
        "r": "mu*pr/100",
        "f1": "pr/100",
        "f3": "mu*pr"
       },
       "varianten": [
        {
         "mu": "7{,}5",
         "pr": "10",
         "r": "0{,}75",
         "f1": "0{,}10",
         "f3": "75"
        },
        {
         "mu": "12",
         "pr": "20",
         "r": "2{,}4",
         "f1": "0{,}20",
         "f3": "240"
        },
        {
         "mu": "40",
         "pr": "5",
         "r": "2",
         "f1": "0{,}05",
         "f3": "200"
        },
        {
         "mu": "8",
         "pr": "25",
         "r": "2",
         "f1": "0{,}25",
         "f3": "200"
        },
        {
         "mu": "15",
         "pr": "10",
         "r": "1{,}5",
         "f1": "0{,}10",
         "f3": "150"
        },
        {
         "mu": "30",
         "pr": "20",
         "r": "6",
         "f1": "0{,}20",
         "f3": "600"
        }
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
       ],
       "vorlage": {
        "frage": "Für ganzzahliges \\(X\\): Welche Grenzen folgen bei \\(\\mu=[[mu]]\\) und höchstens \\([[pr]]\\,\\%\\) Abweichung?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[am]]\\leq X\\leq[[bp]]\\)",
         "\\([[a]]\\leq X\\leq[[bp]]\\)",
         "\\([[am]]\\leq X\\leq[[b]]\\)"
        ],
        "fehler": [
         "Reelle Grenzen [[ra]] und [[rb]] nach außen gerundet",
         "Obere Grenze nach außen gerundet",
         "Untere Grenze nach außen gerundet"
        ]
       },
       "rechnung": {
        "a": "ceil(mu*(1-pr/100))",
        "b": "floor(mu*(1+pr/100))",
        "am": "ceil(mu*(1-pr/100))-1",
        "bp": "floor(mu*(1+pr/100))+1",
        "ra": "mu*(1-pr/100)",
        "rb": "mu*(1+pr/100)"
       },
       "varianten": [
        {
         "mu": "7{,}5",
         "pr": "10",
         "a": "7",
         "b": "8",
         "am": "6",
         "bp": "9",
         "ra": "6,75",
         "rb": "8,25"
        },
        {
         "mu": "12",
         "pr": "20",
         "a": "10",
         "b": "14",
         "am": "9",
         "bp": "15",
         "ra": "9,6",
         "rb": "14,4"
        },
        {
         "mu": "15",
         "pr": "10",
         "a": "14",
         "b": "16",
         "am": "13",
         "bp": "17",
         "ra": "13,5",
         "rb": "16,5"
        },
        {
         "mu": "22",
         "pr": "10",
         "a": "20",
         "b": "24",
         "am": "19",
         "bp": "25",
         "ra": "19,8",
         "rb": "24,2"
        },
        {
         "mu": "8",
         "pr": "20",
         "a": "7",
         "b": "9",
         "am": "6",
         "bp": "10",
         "ra": "6,4",
         "rb": "9,6"
        },
        {
         "mu": "25",
         "pr": "10",
         "a": "23",
         "b": "27",
         "am": "22",
         "bp": "28",
         "ra": "22,5",
         "rb": "27,5"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\) und \\(\\sigma=[[sigma]]\\). Welche Grenzen hat die \\(2\\sigma\\)-Umgebung?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[a1]]\\leq X\\leq[[b1]]\\)",
         "\\([[a3]]\\leq X\\leq[[b3]]\\)",
         "\\(2\\leq X\\leq[[m2]]\\)"
        ]
       },
       "rechnung": {
        "a": "mu-2*sigma",
        "b": "mu+2*sigma",
        "a1": "mu-sigma",
        "b1": "mu+sigma",
        "a3": "mu-3*sigma",
        "b3": "mu+3*sigma",
        "m2": "2*mu"
       },
       "varianten": [
        {
         "mu": "10",
         "sigma": "2",
         "a": "6",
         "b": "14",
         "a1": "8",
         "b1": "12",
         "a3": "4",
         "b3": "16",
         "m2": "20"
        },
        {
         "mu": "20",
         "sigma": "3",
         "a": "14",
         "b": "26",
         "a1": "17",
         "b1": "23",
         "a3": "11",
         "b3": "29",
         "m2": "40"
        },
        {
         "mu": "15",
         "sigma": "4",
         "a": "7",
         "b": "23",
         "a1": "11",
         "b1": "19",
         "a3": "3",
         "b3": "27",
         "m2": "30"
        },
        {
         "mu": "30",
         "sigma": "5",
         "a": "20",
         "b": "40",
         "a1": "25",
         "b1": "35",
         "a3": "15",
         "b3": "45",
         "m2": "60"
        },
        {
         "mu": "12",
         "sigma": "3",
         "a": "6",
         "b": "18",
         "a1": "9",
         "b1": "15",
         "a3": "3",
         "b3": "21",
         "m2": "24"
        },
        {
         "mu": "25",
         "sigma": "4",
         "a": "17",
         "b": "33",
         "a1": "21",
         "b1": "29",
         "a3": "13",
         "b3": "37",
         "m2": "50"
        }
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
       ],
       "vorlage": {
        "frage": "Für ganzzahliges \\(X\\): Welche Grenzen folgen aus \\([[x]]\\leq X\\leq[[y]]\\)?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[am]]\\leq X\\leq[[bp]]\\)",
         "\\([[a]]\\leq X\\leq[[bp]]\\)",
         "\\([[am]]\\leq X\\leq[[b]]\\)"
        ]
       },
       "rechnung": {
        "a": "ceil(x)",
        "b": "floor(y)",
        "am": "floor(x)",
        "bp": "ceil(y)"
       },
       "varianten": [
        {
         "x": "2{,}92",
         "y": "12{,}08",
         "a": "3",
         "b": "12",
         "am": "2",
         "bp": "13"
        },
        {
         "x": "4{,}37",
         "y": "15{,}63",
         "a": "5",
         "b": "15",
         "am": "4",
         "bp": "16"
        },
        {
         "x": "7{,}4",
         "y": "18{,}6",
         "a": "8",
         "b": "18",
         "am": "7",
         "bp": "19"
        },
        {
         "x": "1{,}25",
         "y": "8{,}75",
         "a": "2",
         "b": "8",
         "am": "1",
         "bp": "9"
        },
        {
         "x": "10{,}62",
         "y": "21{,}38",
         "a": "11",
         "b": "21",
         "am": "10",
         "bp": "22"
        },
        {
         "x": "5{,}81",
         "y": "14{,}19",
         "a": "6",
         "b": "14",
         "am": "5",
         "bp": "15"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\) und \\(\\sigma=[[sigma]]\\). Welche ganzzahligen Grenzen hat die \\(2\\sigma\\)-Umgebung?",
        "antworten": [
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\([[am]]\\leq X\\leq[[bp]]\\)",
         "\\([[a]]\\leq X\\leq[[bp]]\\)",
         "\\([[am]]\\leq X\\leq[[b]]\\)"
        ],
        "fehler": [
         "Reelle Grenzen [[ra]] und [[rb]] nach außen gerundet",
         "Obere Grenze nach außen gerundet",
         "Untere Grenze nach außen gerundet"
        ]
       },
       "rechnung": {
        "a": "ceil(mu-2*sigma)",
        "b": "floor(mu+2*sigma)",
        "am": "ceil(mu-2*sigma)-1",
        "bp": "floor(mu+2*sigma)+1",
        "ra": "mu-2*sigma",
        "rb": "mu+2*sigma"
       },
       "varianten": [
        {
         "mu": "12{,}5",
         "sigma": "1{,}5",
         "a": "10",
         "b": "15",
         "am": "9",
         "bp": "16",
         "ra": "9,5",
         "rb": "15,5"
        },
        {
         "mu": "20{,}4",
         "sigma": "2{,}5",
         "a": "16",
         "b": "25",
         "am": "15",
         "bp": "26",
         "ra": "15,4",
         "rb": "25,4"
        },
        {
         "mu": "8{,}5",
         "sigma": "1{,}5",
         "a": "6",
         "b": "11",
         "am": "5",
         "bp": "12",
         "ra": "5,5",
         "rb": "11,5"
        },
        {
         "mu": "16{,}2",
         "sigma": "3{,}5",
         "a": "10",
         "b": "23",
         "am": "9",
         "bp": "24",
         "ra": "9,2",
         "rb": "23,2"
        },
        {
         "mu": "30{,}5",
         "sigma": "4{,}5",
         "a": "22",
         "b": "39",
         "am": "21",
         "bp": "40",
         "ra": "21,5",
         "rb": "39,5"
        },
        {
         "mu": "11{,}8",
         "sigma": "2{,}5",
         "a": "7",
         "b": "16",
         "am": "6",
         "bp": "17",
         "ra": "6,8",
         "rb": "16,8"
        }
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
       ],
       "vorlage": {
        "frage": "Es ist \\(\\mu=[[mu]]\\). Welche ganzzahligen Werte gehören zu „um mindestens [[d]] vom Erwartungswert abweichen“?",
        "antworten": [
         "\\(X\\leq[[a]]\\) oder \\(X\\geq[[b]]\\)",
         "\\([[a]]\\leq X\\leq[[b]]\\)",
         "\\(X\\leq[[am]]\\) oder \\(X\\geq[[bp]]\\)",
         "\\(X\\geq[[b]]\\)"
        ]
       },
       "rechnung": {
        "a": "mu-d",
        "b": "mu+d",
        "am": "mu-d-1",
        "bp": "mu+d+1"
       },
       "varianten": [
        {
         "mu": "10",
         "d": "3",
         "a": "7",
         "b": "13",
         "am": "6",
         "bp": "14"
        },
        {
         "mu": "20",
         "d": "4",
         "a": "16",
         "b": "24",
         "am": "15",
         "bp": "25"
        },
        {
         "mu": "15",
         "d": "2",
         "a": "13",
         "b": "17",
         "am": "12",
         "bp": "18"
        },
        {
         "mu": "12",
         "d": "5",
         "a": "7",
         "b": "17",
         "am": "6",
         "bp": "18"
        },
        {
         "mu": "25",
         "d": "6",
         "a": "19",
         "b": "31",
         "am": "18",
         "bp": "32"
        },
        {
         "mu": "8",
         "d": "3",
         "a": "5",
         "b": "11",
         "am": "4",
         "bp": "12"
        }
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
       ],
       "vorlage": {
        "frage": "Welches Ereignis ist das Gegenereignis zu \\(|X-\\mu|\\leq[[d]]\\)?",
        "antworten": [
         "\\(|X-\\mu|>[[d]]\\)",
         "\\(|X-\\mu|\\geq[[d]]\\)",
         "\\(|X-\\mu|<[[d]]\\)",
         "\\(|X-\\mu|=[[d]]\\)"
        ],
        "fehler": [
         "Randwerte [[d]] fälschlich beiden Ereignissen zugeordnet",
         "Inneres Ereignis nur streng formuliert",
         "Nur die Randwerte statt des gesamten Gegenereignisses gewählt"
        ]
       },
       "varianten": [
        {
         "d": "4"
        },
        {
         "d": "3"
        },
        {
         "d": "5"
        },
        {
         "d": "2"
        },
        {
         "d": "6"
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
