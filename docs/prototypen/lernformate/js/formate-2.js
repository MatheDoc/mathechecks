/* Formate 2: Festigen (Check vertiefen), Abrufen (Flashcards), Mix (verschachtelter Abruf). */
(function () {
  'use strict';
  const LF = window.LF;
  const R = String.raw;

  /* ═════════ Festigen ═════════ */
  const aufAnhieb = (r) => r && r.ok && r.versuche === 1 && !r.tipps;

  LF.registriere({
    id: 'festigen', name: 'Festigen', rolle: 'Check vertiefen', icon: '🧗', farbe: '#2f7fe6', minuten: 10,
    hebt: (erg) => (erg.some((r) => r.schritt.phase === 'd' && r.ok) && erg.filter((r) => r.schritt.phase === 'b').every((r) => r.ok) ? 3 : 2),
    motto: 'Sicher werden',
    kurz: 'Eine Leiter mit vier Stufen: Basis, Variation, Anwendung, Abi-Niveau. Wer sicher ist, überspringt; wer hängt, bekommt eine Stufe mehr Übung.',
    wann: 'Frühestens einen Tag nach dem Entdecken oder wenn ein Check als wackelig gilt.',
    ertrag: 'Der Check hält auch bei Sonderfällen, im Sachkontext und mit Parameter.',
    prinzipien: ['Variation statt Wiederholung derselben Aufgabe', 'Adaptiv in beide Richtungen', 'Fehlermuster-Feedback und gestufte Tipps', 'Abstand zum Erstlernen (Spacing)'],
    phasen: [{ id: 'a', name: 'Basis' }, { id: 'b', name: 'Variation' }, { id: 'c', name: 'Anwendung' }, { id: 'd', name: 'Abi-Niveau' }],
    schritte: [
      { phase: 'a', typ: 'impuls', titel: 'Vier Stufen bis Abi-Niveau', cta: 'Erste Stufe',
        html: '<p>Die Leiter passt sich an: Löst du die Basis auf Anhieb, geht es direkt weiter. Hängst du, gibt es eine zweite Runde auf derselben Stufe.</p><p>Tipps sind erlaubt. Sie kosten etwas Quote, aber nie den Fortschritt.</p>',
        regie: 'Macht die Adaptivität transparent. Lernende sollen wissen, warum sie eine Aufgabe (nicht) bekommen.' },
      { phase: 'a', typ: 'rechnen', stufe: 'Stufe 1 · Basis',
        aufgabe: R`Bestimme den Hochpunkt des Graphen von $k(x)=x^3-3x^2-9x+5$.`,
        zeilen: [R`$H\,($ [[x]] $\mid$ [[y]] $)$`],
        felder: { x: { l: -1, irrtum: [[3, R`Bei $x=3$ ist $k''(3)=12>0$. Dort liegt der Tiefpunkt.`]] }, y: { l: 10, irrtum: [[-22, R`$-22$ ist die $y$-Koordinate des Tiefpunkts.`]] } },
        tipps: [R`$k'(x)=3x^2-6x-9$. Teile $k'(x)=0$ durch 3.`, R`$x^2-2x-3=0$ hat die Lösungen $x=-1$ und $x=3$.`, R`$k''(x)=6x-6$. An welcher Stelle ist der Wert negativ?`],
        loesung: R`$k'(x)=0$ liefert $x=-1$ und $x=3$. $k''(-1)=-12<0$: Hochpunkt. $k(-1)=10$, also $H(-1\mid 10)$.`,
        regie: 'Dieselbe Kompetenz wie beim Entdecken, neue Funktion, einen Tag später. Wer hier auf Anhieb löst, überspringt die zweite Basis-Aufgabe.' },
      { phase: 'a', typ: 'rechnen', stufe: 'Stufe 1 · Basis, zweite Runde', wenn: (erg) => !aufAnhieb(erg[1]),
        aufgabe: R`Noch einmal auf dieser Stufe: Bestimme den Tiefpunkt des Graphen von $p(x)=x^3+3x^2-9x+2$.`,
        zeilen: [R`$T\,($ [[x]] $\mid$ [[y]] $)$`],
        felder: { x: { l: 1, irrtum: [[-3, R`Bei $x=-3$ ist $p''(-3)=-12<0$. Dort liegt der Hochpunkt.`]] }, y: { l: -3 } },
        tipps: [R`$p'(x)=3x^2+6x-9$, also $x^2+2x-3=0$ mit den Lösungen $x=-3$ und $x=1$.`, R`$p''(x)=6x+6$ ist bei $x=1$ positiv.`],
        loesung: R`$p'(x)=0$ liefert $x=-3$ und $x=1$. $p''(1)=12>0$: Tiefpunkt. $p(1)=-3$, also $T(1\mid -3)$.`,
        regie: 'Erscheint nur, wenn die erste Basis-Aufgabe nicht auf Anhieb und ohne Tipp gelöst wurde. Aufstieg erst, wenn das Fundament trägt.' },
      { phase: 'b', typ: 'wahl', b: 'Sonderfall',
        frage: R`Für $s(x)=x^3-3x^2+3x$ gilt $s'(1)=0$ und $s''(1)=0$. Was folgt daraus?`,
        optionen: [R`Bei $x=1$ liegt ein Hochpunkt.`, R`Bei $x=1$ kann kein Extrempunkt liegen.`, R`Mit $s''$ ist keine Entscheidung möglich. Der Vorzeichenwechsel von $s'$ muss geprüft werden.`, 'Die Rechnung enthält einen Fehler.'], richtig: 2,
        erklaerung: R`$s'(x)=3(x-1)^2$ wird nie negativ und wechselt das Vorzeichen nicht. Bei $x=1$ liegt ein Sattelpunkt.`,
        regie: 'Variation heißt: die Grenze des Verfahrens zeigen. Wer nur das Schema kann, scheitert hier – und lernt genau deshalb.' },
      { phase: 'b', typ: 'wahl', b: 'Perspektivwechsel',
        frage: R`Der Graph von $f'$ ist eine nach oben geöffnete Parabel mit den Nullstellen $x=-2$ und $x=4$. Wo hat der Graph von $f$ einen Hochpunkt?`,
        optionen: [R`Bei $x=-2$`, R`Bei $x=4$`, R`Bei $x=1$`, R`Das lässt sich ohne $f''$ nicht sagen.`], richtig: 0,
        erklaerung: R`Links von $-2$ ist $f'$ positiv, rechts davon negativ: Der Graph von $f$ steigt erst und fällt dann.`,
        regie: 'Gleiche Idee, andere Darstellung (Graph der Ableitung statt Term). Typischer Abitur-Baustein im hilfsmittelfreien Teil.' },
      { phase: 'c', typ: 'rechnen', stufe: 'Stufe 3 · Anwendung',
        aufgabe: R`Der Wasserstand eines Speicherbeckens wird im Zeitraum $0\leq t\leq 4$ beschrieben durch $w(t)=-t^3+9t^2-15t+20$ ($t$ in Stunden, $w$ in cm). Bestimme den niedrigsten und den höchsten Wasserstand in diesem Zeitraum.`,
        zeilen: [R`Niedrigster Stand: [[w1]] cm zum Zeitpunkt $t=$ [[t1]]`, R`Höchster Stand: [[w2]] cm zum Zeitpunkt $t=$ [[t2]]`],
        felder: { w1: { l: 13 }, t1: { l: 1 },
          w2: { l: 40, irrtum: [[45, R`$45$ cm würden bei $t=5$ erreicht. Das liegt außerhalb des Zeitraums.`]] },
          t2: { l: 4, irrtum: [[5, R`$t=5$ liegt außerhalb des Zeitraums $0\leq t\leq 4$. Prüfe die Ränder.`]] } },
        tipps: [R`$w'(t)=-3t^2+18t-15$. Die Gleichung $w'(t)=0$ führt auf $t^2-6t+5=0$.`, R`Kandidaten sind $t=1$ und $t=5$. Liegen beide im Zeitraum?`, R`Vergleiche $w(1)$ mit den Randwerten $w(0)$ und $w(4)$.`],
        loesung: R`$w'(t)=0$ liefert $t=1$ und $t=5$; nur $t=1$ liegt im Zeitraum. $w(0)=20$, $w(1)=13$, $w(4)=40$. Niedrigster Stand: 13 cm bei $t=1$. Höchster Stand: 40 cm am Rand bei $t=4$.`,
        regie: 'Sachkontext plus Falle: Das lokale Maximum liegt außerhalb des Intervalls. Das Fehlermuster-Feedback benennt genau das.' },
      { phase: 'd', typ: 'rechnen', stufe: 'Stufe 4 · Abi-Niveau', wenn: (erg) => !!(erg[5] && erg[5].ok),
        aufgabe: R`Gegeben ist die Funktionenschar $f_a(x)=x^3-3a^2x$ mit $a>0$. Für welchen Wert von $a$ liegt der Tiefpunkt des Graphen auf der Höhe $y=-16$?`,
        zeilen: [R`$a=$ [[a]]`],
        felder: { a: { l: 2 } },
        tipps: [R`$f_a'(x)=3x^2-3a^2$ hat die Nullstellen $x=-a$ und $x=a$.`, R`$f_a''(a)=6a>0$: Der Tiefpunkt liegt bei $x=a$.`, R`$f_a(a)=a^3-3a^3=-2a^3$. Setze diesen Term gleich $-16$.`],
        loesung: R`Tiefpunkt $T(a\mid -2a^3)$. Aus $-2a^3=-16$ folgt $a^3=8$, also $a=2$.`,
        regie: 'Wird nur freigeschaltet, wenn die Anwendung gelöst wurde. Sonst endet die Einheit mit einem Erfolg auf Stufe 3 statt mit Frust auf Stufe 4.' },
    ],
    fazit(erg) {
      const namen = { a: 'Basis', b: 'Variation', c: 'Anwendung', d: 'Abi-Niveau' };
      const bestanden = [];
      const zeilen = Object.keys(namen).map((p, k) => {
        const rs = erg.filter((r) => r.schritt.phase === p && r.schritt.typ !== 'impuls');
        let st = 'offen', txt = 'beim nächsten Mal';
        if (rs.length) {
          const letzte = rs[rs.length - 1];
          const alle = p === 'a' ? letzte.ok : rs.every((r) => r.ok);
          const glatt = rs.every((r) => r.ok && (r.versuche == null || aufAnhieb(r)));
          st = alle ? (glatt ? 'top' : 'ok') : 'no';
          txt = alle ? (glatt ? 'auf Anhieb' : 'gelöst') : 'noch nicht sicher';
          bestanden[k] = alle;
        }
        return `<li class="l-${st}"><span class="l-nr">${k + 1}</span><b>${namen[p]}</b><small>${txt}</small></li>`;
      }).join('');
      const hoechste = [0, 1, 2, 3].findIndex((k) => !bestanden[k]) < 0 ? 4 : [0, 1, 2, 3].findIndex((k) => !bestanden[k]);
      const luecke = hoechste < 4 && bestanden.some((b, k) => b && k > hoechste);
      return {
        emoji: hoechste === 4 ? '🏔️' : '🧗',
        titel: hoechste === 4 ? 'Gipfel erreicht.' : hoechste ? `Stufe ${hoechste} sitzt.` : 'Dranbleiben lohnt sich.',
        text: hoechste === 4 ? 'Vom Standardfall bis zur Parameteraufgabe: Der Check trägt.'
          : luecke ? `Weiter oben lief es schon, aber Stufe ${hoechste + 1} wackelt noch. Dort setzt die nächste Einheit an.` : 'Die nächste Einheit startet dort, wo es heute gehakt hat.',
        html: `<ol class="leiter">${zeilen}</ol>`,
        weiter: hoechste >= 3 ? [{ id: 'erklaeren', label: 'Jetzt erklären' }, { id: 'ernstfall', label: 'Ernstfall proben' }] : [{ id: 'klinik', label: 'Fehlerklinik' }, { id: 'abrufen', label: 'Karten dazu' }],
      };
    },
  });

  /* ═════════ Abrufen ═════════ */
  LF.registriere({
    id: 'abrufen', name: 'Abrufen', rolle: 'Flashcards', icon: '🃏', farbe: '#f472b6', minuten: 3, quer: true,
    motto: 'Im Kopf behalten',
    kurz: 'Ein kleiner Stapel fälliger Karten. Umdrehen, ehrlich bewerten, fertig. Was sitzt, kommt später wieder.',
    wann: 'Täglich zwischendurch – im Bus, vor der Stunde, als Einstieg.',
    ertrag: 'Begriffe und Bedingungen bleiben abrufbar; die Fälligkeiten verschieben sich.',
    prinzipien: ['Aktiver Abruf schlägt Wiederlesen', 'Verteilte Wiederholung (Leitner-Fächer)', 'Klein und endlich: der Stapel hat ein Ende'],
    phasen: [{ id: 'a', name: 'Heutiger Stapel' }],
    schritte: [
      { phase: 'a', typ: 'karten', karten: [
        { tag: 'Extrempunkte', fach: 1, v: R`Notwendige Bedingung für eine Extremstelle $x_0$?`, r: R`$f'(x_0)=0$<small>Die Tangente liegt waagerecht.</small>` },
        { tag: 'Extrempunkte', fach: 1, v: 'Hinreichende Bedingung für einen Hochpunkt?', r: R`$f'(x_0)=0$ und $f''(x_0)<0$` },
        { tag: 'Extrempunkte', fach: 2, v: R`Was gilt, wenn $f'(x_0)=0$ und $f''(x_0)=0$?`, r: R`Keine Entscheidung möglich.<small>Vorzeichenwechsel von $f'$ prüfen.</small>` },
        { tag: 'Extrempunkte', fach: 2, v: 'Extremstelle oder Extrempunkt – was ist der Unterschied?', r: R`Stelle: nur der $x$-Wert.<br>Punkt: $(x_0\mid f(x_0))$.` },
        { tag: 'Ableitungen', fach: 3, v: R`Ableitung von $f(x)=x^n$?`, r: R`$f'(x)=n\cdot x^{n-1}$` },
        { tag: 'Extrempunkte', fach: 1, v: R`Größter Wert auf einem Intervall $[a;b]$ – was ist zu vergleichen?`, r: R`Die lokalen Extremwerte im Intervall und die Randwerte $f(a)$ und $f(b)$.` },
      ],
      regie: 'Selbstbewertung statt Eingabe: schnell, mobil, ehrlich. Die Fächer oben machen die Wiederholungslogik sichtbar – das System wird durchschaubar statt magisch.' },
    ],
    fazit(erg) {
      const k = erg.find((r) => r.bilanz) || { bilanz: { nochmal: 0, fast: 0, sicher: 0 }, fach: [] };
      const wann = ['morgen', 'in 3 Tagen', 'in 1 Woche', 'in 3 Wochen'];
      return {
        emoji: '✨',
        titel: 'Stapel geschafft.',
        text: `${k.bilanz.sicher} sicher, ${k.bilanz.fast} fast, ${k.bilanz.nochmal}-mal „Nochmal“. Mehr gibt es heute nicht – der Stapel ist bewusst endlich.`,
        html: `<div class="faellig">${wann.map((w, i) => `<div><b>${k.fach.filter((f) => f === i + 1).length}</b><span>${w}</span></div>`).join('')}</div>`,
        weiter: [{ id: 'mix', label: 'Mix spielen' }, { id: 'erklaeren', label: 'Erklären' }],
      };
    },
  });

  /* ═════════ Mix ═════════ */
  const blitz = (gebiet, frage, optionen, richtig, erklaerung, regie) => ({ phase: 'a', typ: 'blitz', gebiet, frage, optionen, richtig, erklaerung, regie });

  LF.registriere({
    id: 'mix', name: 'Mix', rolle: 'Verschachtelter Abruf', icon: '🔀', farbe: '#f5a623', minuten: 4, quer: true,
    motto: 'Alles durcheinander',
    kurz: 'Acht schnelle Fragen aus allen Gebieten, bunt gemischt. Erst erkennen, worum es geht – dann antworten.',
    wann: 'Zwei- bis dreimal pro Woche, sobald mehrere Checks angelegt sind. Ideal vor Klausuren.',
    ertrag: 'Verfahren werden am Aufgabentyp erkannt, nicht an der Kapitelüberschrift.',
    prinzipien: ['Interleaving: Themenwechsel nach jeder Frage', 'Tempo ohne Zeitdruck-Anzeige', 'Serie als Spielmechanik'],
    phasen: [{ id: 'a', name: '8 Fragen' }],
    schritte: [
      blitz('Analysis', R`$f(x)=x^3$. Wie groß ist $f'(2)$?`, [R`$6$`, R`$8$`, R`$12$`, R`$4$`], 2, R`$f'(x)=3x^2$, also $f'(2)=12$.`,
        'Themenwechsel nach jeder Frage zwingt dazu, zuerst den Aufgabentyp zu erkennen. Genau das verlangt die Prüfung.'),
      blitz('Stochastik', R`$P(A)=0{,}3$. Wie groß ist die Wahrscheinlichkeit des Gegenereignisses?`, [R`$0{,}7$`, R`$0{,}3$`, R`$0{,}09$`, R`$1{,}3$`], 0, R`$1-0{,}3=0{,}7$`),
      blitz('Analysis', R`An welcher Stelle hat $f(x)=x^3-3x^2$ ihre Wendestelle?`, [R`$x=0$`, R`$x=1$`, R`$x=2$`, R`$x=3$`], 1, R`$f''(x)=6x-6=0$ liefert $x=1$. Bei $x=0$ und $x=2$ liegen die Extremstellen.`),
      blitz('Finanzmathematik', 'Wie viel sind 2 % von 350 €?', ['3,50 €', '7,00 €', '70,00 €', '17,50 €'], 1, R`$0{,}02\cdot 350=7$`),
      blitz('Lineare Algebra', R`Skalarprodukt von $\begin{pmatrix}1\\2\\3\end{pmatrix}$ und $\begin{pmatrix}2\\0\\-1\end{pmatrix}$?`, [R`$-1$`, R`$5$`, R`$1$`, R`$0$`], 0, R`$1\cdot 2+2\cdot 0+3\cdot(-1)=-1$`),
      blitz('Stochastik', R`$X$ ist binomialverteilt mit $n=50$ und $p=0{,}2$. Erwartungswert?`, [R`$8$`, R`$10$`, R`$25$`, R`$40$`], 1, R`$\mu=n\cdot p=10$`),
      blitz('Analysis', R`$\ln(e^2)=\;?$`, [R`$2$`, R`$e$`, R`$e^2$`, R`$1$`], 0, R`Der natürliche Logarithmus hebt die $e$-Funktion auf.`),
      blitz('Analysis', R`$f'(4)=0$ und $f''(4)=5$. Bei $x=4$ liegt ein …`, ['Hochpunkt', 'Tiefpunkt', 'Sattelpunkt', 'Wendepunkt'], 1, R`$f''(4)>0$ bedeutet Linkskurve, also Tiefpunkt.`),
    ],
    fazit(erg) {
      const rs = erg.filter((r) => r.schritt.typ === 'blitz');
      const ok = rs.filter((r) => r.ok).length;
      let serie = 0, best = 0;
      rs.forEach((r) => { serie = r.ok ? serie + 1 : 0; best = Math.max(best, serie); });
      const gebiete = Array.from(new Set(rs.map((r) => r.gebiet)));
      const sek = rs.length ? Math.round(rs.reduce((a, r) => a + r.ms, 0) / rs.length / 1000) : 0;
      return {
        emoji: ok === rs.length ? '🔥' : '🔀',
        titel: `${ok} von ${rs.length} richtig`,
        text: `Längste Serie: ${best}. Im Schnitt ${sek} ${sek === 1 ? 'Sekunde' : 'Sekunden'} pro Frage.`,
        html: `<div class="balken">${gebiete.map((g) => {
          const alle = rs.filter((r) => r.gebiet === g);
          const t = alle.filter((r) => r.ok).length;
          return `<div><span>${g}</span><i><em style="width:${(100 * t) / alle.length}%"></em></i><b>${t}/${alle.length}</b></div>`;
        }).join('')}</div>`,
        weiter: [{ id: 'abrufen', label: 'Karten dazu' }, { id: 'standort', label: 'Standort prüfen' }],
      };
    },
  });
})();
