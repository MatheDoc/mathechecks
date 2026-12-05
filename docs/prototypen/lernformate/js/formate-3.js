/* Formate 3: Fehlerklinik, Erklären (Feynman), Ernstfall (Prüfungssimulation). */
(function () {
  'use strict';
  const LF = window.LF;
  const R = String.raw;

  /* ═════════ Fehlerklinik ═════════ */
  LF.registriere({
    id: 'klinik', name: 'Fehlerklinik', rolle: 'Fehleranalyse', icon: '🩺', farbe: '#fb7185', minuten: 5,
    motto: 'Aus Fehlern lernen',
    kurz: 'Drei fremde Lösungen, in jeder steckt genau ein typischer Fehler. Finden, benennen, korrigieren.',
    wann: 'Wenn beim Festigen dieselben Fehler wiederkehren oder kurz vor einer Klausur.',
    ertrag: 'Ein persönliches Fehler-Radar: drei Kontrollfragen für die eigene Lösung.',
    prinzipien: ['Fehlerhafte Lösungsbeispiele (erroneous examples)', 'Fehler sind fremd – das nimmt die Scham', 'Später: Fälle aus den eigenen Fehlermustern'],
    phasen: [{ id: 'a', name: '3 Fälle' }, { id: 'b', name: 'Fehler-Radar' }],
    schritte: [
      { phase: 'a', typ: 'fehler', muster: 'Vorzeichen der zweiten Ableitung falsch gedeutet',
        aufgabe: R`<b>Fall 1.</b> Gesucht waren die Extrempunkte von $f(x)=x^3-3x^2-24x+4$.`,
        zeilen: [R`$f'(x)=3x^2-6x-24$ und $f''(x)=6x-6$`, R`$f'(x)=0$ führt auf $x^2-2x-8=0$, also $x_1=-2$ und $x_2=4$`, R`$f''(-2)=-18<0$, also Tiefpunkt bei $x=-2$`, R`$f(-2)=32$`],
        falsch: 2, erklaerung: 'Eine negative zweite Ableitung bedeutet Rechtskurve – also Hochpunkt, nicht Tiefpunkt.',
        korrektur: R`<p>$f''(-2)=-18<0$, also Hochpunkt $H(-2\mid 32)$.</p>`,
        regie: 'Der häufigste Fehler im Check. Hier wird er an einer fremden Lösung gesucht – das senkt die Abwehr und schärft den Blick.' },
      { phase: 'a', typ: 'fehler', muster: 'In die falsche Funktion eingesetzt',
        aufgabe: R`<b>Fall 2.</b> Gesucht war der Tiefpunkt von $f(x)=x^3-12x+3$.`,
        zeilen: [R`$f'(x)=3x^2-12$ und $f''(x)=6x$`, R`$f'(x)=0$ liefert $x_1=-2$ und $x_2=2$`, R`$f''(2)=12>0$, also Tiefpunkt bei $x=2$`, R`$y$-Koordinate: $f'(2)=0$, also $T(2\mid 0)$`],
        falsch: 3, erklaerung: R`Die $y$-Koordinate gehört zum Graphen von $f$. In $f'$ eingesetzt kommt an jeder Extremstelle null heraus.`,
        korrektur: R`<p>$f(2)=-13$, also $T(2\mid -13)$.</p>` },
      { phase: 'a', typ: 'fehler', muster: 'Lösung beim Umformen verloren',
        aufgabe: R`<b>Fall 3.</b> Gesucht waren alle Extrempunkte von $f(x)=x^3-6x^2$.`,
        zeilen: [R`$f'(x)=3x^2-12x$ und $f''(x)=6x-12$`, R`$3x^2-12x=0\;\mid\,:3x$, also $x=4$`, R`$f''(4)=12>0$, also Tiefpunkt bei $x=4$`, R`$f(4)=-32$, also $T(4\mid -32)$`],
        falsch: 1, erklaerung: R`Wer durch $x$ teilt, verliert die Lösung $x=0$. Besser ausklammern.`,
        korrektur: R`<p>$3x(x-4)=0$, also $x_1=0$ und $x_2=4$. Es fehlt der Hochpunkt $H(0\mid 0)$.</p>`,
        regie: 'Der Fehler steht früh, alles danach ist folgerichtig. Trainiert, eine Lösung von vorn zu prüfen statt nur das Ergebnis.' },
      { phase: 'b', typ: 'merken', b: 'Fehler-Radar', frage: 'Wie gut erkennst du diese Fehler künftig in deiner eigenen Lösung?',
        html: R`<p>Drei Kontrollfragen vor dem Abgeben:</p><ol><li>Alle Lösungen von $f'(x)=0$ gefunden – nirgends durch $x$ geteilt?</li><li>Vorzeichen von $f''$ richtig gedeutet: negativ heißt Hochpunkt?</li><li>$y$-Koordinate mit $f$ berechnet, nicht mit $f'$?</li></ol>`,
        regie: 'Aus drei Fällen wird ein übertragbares Werkzeug. Das Radar taucht im Format Ernstfall vor dem Abgeben wieder auf.' },
    ],
    fazit(erg) {
      const rs = erg.filter((r) => r.schritt.typ === 'fehler');
      const ok = rs.filter((r) => r.ok).length;
      return {
        emoji: ok === rs.length ? '🔬' : '🩺',
        titel: `${ok} von ${rs.length} Fehlern gefunden`,
        text: ok === rs.length ? 'Du siehst die typischen Fallen. Jetzt gilt es, sie in der eigenen Rechnung zu vermeiden.' : 'Die übersehenen Muster kommen beim nächsten Festigen gezielt wieder.',
        html: `<ul class="muster-liste">${rs.map((r) => `<li class="${r.ok ? 'da' : 'fehlt'}">${r.ok ? '✓' : '○'} ${r.muster}</li>`).join('')}</ul>`,
        weiter: [{ id: 'festigen', label: 'Festigen' }, { id: 'ernstfall', label: 'Ernstfall proben' }],
      };
    },
  });

  /* ═════════ Erklären ═════════ */
  LF.registriere({
    id: 'erklaeren', name: 'Erklären', rolle: 'Feynman-Methode', icon: '🎓', farbe: '#31cda8', minuten: 5, hebt: 3,
    motto: 'In eigenen Worten',
    kurz: 'Eine Mitschülerin stellt eine echte Verständnisfrage. Du erklärst frei, bekommst Rückmeldung entlang der Kernideen und darfst einmal nachbessern.',
    wann: 'Wenn das Rechnen sitzt. Erklären prüft, ob dahinter auch Verständnis steckt.',
    ertrag: 'Begründungen für „Erläutern“- und „Begründen“-Operatoren im Abitur.',
    prinzipien: ['Erklären deckt Scheinwissen auf', 'Adressat statt Prüfer: Erklären für eine Person', 'Überarbeiten statt nur bewertet werden'],
    phasen: [{ id: 'a', name: 'Erklären' }, { id: 'b', name: 'Nachfrage' }],
    schritte: [
      { phase: 'a', typ: 'erklaeren', wer: 'Mia', avatar: '🙋‍♀️',
        frage: R`Ich hab $f'(x)=0$ gelöst und $x=2$ raus. Dann ist da doch ein Extrempunkt, oder? Wozu soll ich noch die zweite Ableitung ausrechnen?`,
        ideen: [
          { label: 'Steigung null heißt zunächst nur: waagerechte Tangente', woerter: ['waagerecht', 'tangente', 'steigung.{0,12}(0|null)'] },
          { label: 'Gegenbeispiel: Sattelpunkt', woerter: ['sattel', 'x\\^3', 'x³', 'terrasse'] },
          { label: 'Zweite Ableitung oder Vorzeichenwechsel entscheidet', woerter: ['zweite.{0,3}ableitung', "f''", 'vorzeichen', 'krümm'] },
          { label: 'Hochpunkt und Tiefpunkt werden unterschieden', woerter: ['hochpunkt', 'tiefpunkt', 'maximum', 'minimum', 'hoch- (und|oder) tief'] },
        ],
        muster: R`<p>„$f'(2)=0$ heißt erst mal nur: Die Tangente liegt dort waagerecht. Das passiert an einem Hochpunkt und an einem Tiefpunkt, aber auch an einem Sattelpunkt – zum Beispiel bei $x^3$ an der Stelle 0, da geht der Graph danach einfach weiter nach oben. Mit der zweiten Ableitung findest du heraus, was vorliegt: negativ heißt Hochpunkt, positiv heißt Tiefpunkt.“</p>`,
        regie: 'Die Frage ist bewusst als Fehlvorstellung formuliert. In der Plattform wertet eine KI aus; entscheidend ist die Struktur: Kernideen sichtbar machen, dann eine Überarbeitungsrunde.' },
      { phase: 'b', typ: 'wahl', kontext: '🙋‍♀️ Mia hakt nach:',
        frage: R`„Und wenn $f''(2)$ auch null ist – dann ist es doch sicher ein Sattelpunkt?“`,
        optionen: ['Ja, dann liegt immer ein Sattelpunkt vor.', R`Nicht unbedingt. Dann entscheidet der Vorzeichenwechsel von $f'$.`, 'Dann gibt es dort keine waagerechte Tangente.'], richtig: 1,
        erklaerung: R`Gegenbeispiel: $f(x)=x^4$ hat bei $x=0$ einen Tiefpunkt, obwohl $f''(0)=0$ gilt.`,
        regie: 'Eine gute Erklärung hält einer Nachfrage stand. Die Nachfrage prüft die Grenze der eben gegebenen Erklärung.' },
    ],
    fazit(erg) {
      const e = erg.find((r) => r.schritt.typ === 'erklaeren') || { score: 0 };
      const voll = e.score === 1;
      return {
        emoji: voll ? '🎓' : '💬',
        titel: voll ? 'Das war eine runde Erklärung.' : 'Guter Anfang – da geht noch mehr.',
        text: voll ? 'Wer es so erklären kann, hat es verstanden. Zeit für den Ernstfall.' : `${Math.round(e.score * 4)} von 4 Kernideen waren drin. Die fehlenden findest du in der Beispielerklärung und in den Karten wieder.`,
        weiter: voll ? [{ id: 'ernstfall', label: 'Ernstfall proben' }, { id: 'mix', label: 'Mix spielen' }] : [{ id: 'abrufen', label: 'Karten dazu' }, { id: 'ernstfall', label: 'Ernstfall proben' }],
      };
    },
  });

  /* ═════════ Ernstfall ═════════ */
  LF.registriere({
    id: 'ernstfall', name: 'Ernstfall', rolle: 'Prüfungssimulation', icon: '⏱️', farbe: '#e4b63a', minuten: 10,
    hebt: (erg) => { const k = erg.find((r) => r.klausur); return k && k.score >= 0.8 ? 4 : null; },
    motto: 'Wie in der Prüfung',
    kurz: 'Eine Aufgabe im Abiturstil: Operator, Bewertungseinheiten, Zeit. Ohne Hilfe lösen, dann selbst am Erwartungshorizont korrigieren.',
    wann: 'Wenn ein Check als sicher gilt – und regelmäßig in den Wochen vor der Prüfung.',
    ertrag: 'Realistisches Bild: Punkte, Zeitbedarf und wo Punkte liegen bleiben.',
    prinzipien: ['Üben unter Prüfungsbedingungen', 'Selbstkorrektur am Erwartungshorizont', 'Papier und Stift statt Eingabefelder'],
    phasen: [{ id: 'a', name: 'Briefing' }, { id: 'b', name: 'Aufgabe und Korrektur' }],
    schritte: [
      { phase: 'a', typ: 'impuls', titel: 'Eine Aufgabe, 6 BE, 8 Minuten', cta: 'Uhr starten',
        html: '<p>Papier und Stift bereitlegen. Es gibt keinen Tipp und keine Rückmeldung zwischendurch – genau wie in der Prüfung.</p><p>Danach korrigierst du dich selbst am Erwartungshorizont.</p>',
        regie: 'Der Bruch mit allen anderen Formaten ist Absicht: keine Hilfen, keine Sofort-Rückmeldung, kein Spiel. Die Bühne wird ruhig.' },
      { phase: 'b', typ: 'klausur', be: 6, zeit: 480,
        aufgabe: R`<p>Der Gewinn eines Unternehmens wird beschrieben durch $G(x)=-x^3+6x^2+15x-20$ mit $x\geq 0$ ($x$ in Mengeneinheiten, $G$ in Geldeinheiten).</p><p><b>Bestimmen Sie</b> die gewinnmaximale Ausbringungsmenge und den maximalen Gewinn.</p>`,
        horizont: [
          { be: 1, html: R`Ableitung: $G'(x)=-3x^2+12x+15$` },
          { be: 2, html: R`$G'(x)=0$ gelöst: $x^2-4x-5=0$, also $x=5$ ($x=-1$ entfällt)` },
          { be: 1, html: R`Nachweis des Maximums: $G''(5)=-18<0$` },
          { be: 1, html: R`Maximaler Gewinn: $G(5)=80$` },
          { be: 1, html: 'Antwortsatz mit Einheiten: 5 ME und 80 GE' },
        ],
        regie: 'Selbstkorrektur am Erwartungshorizont zeigt, wofür es Punkte gibt – oft überraschend: Nachweis und Antwortsatz zählen ein Drittel.' },
    ],
    fazit(erg) {
      const k = (erg.find((r) => r.klausur) || {}).klausur || { be: 0, von: 6, sek: 0, zeit: 480, offen: [] };
      const min = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      return {
        emoji: k.be === k.von ? '🏆' : k.be / k.von >= 0.5 ? '💪' : '🧭',
        titel: `${k.be} von ${k.von} BE`,
        text: `Zeit: ${min(k.sek)} von ${min(k.zeit)} Minuten.` + (k.be === k.von ? ' Volle Punktzahl – der Check ist Abi-reif.' : ' Unten siehst du, wo Punkte liegen geblieben sind.'),
        html: k.offen.length ? `<div class="plan"><p class="kick">Hier lagen Punkte</p><ol>${k.offen.map((h) => `<li class="q-luecke"><span class="p-ico">${h.be} BE</span><div>${h.html}</div></li>`).join('')}</ol></div>` : '',
        weiter: k.be === k.von ? [{ id: 'mix', label: 'Mix spielen' }, { id: 'abrufen', label: 'Karten dazu' }] : [{ id: 'klinik', label: 'Fehlerklinik' }, { id: 'festigen', label: 'Festigen' }],
      };
    },
  });
})();
