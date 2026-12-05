/* Formate 1: Standort (Diagnostik) und Entdecken (Check neu lernen).
   Ein Format = Steckbrief + Phasen + Schritte (Bausteine) + Fazit. Alle Zahlen per Python nachgerechnet. */
(function () {
  'use strict';
  const LF = window.LF;
  const R = String.raw;

  /* ═════════ Standort ═════════ */
  const feld = (r) => (r.ok ? (r.conf === 2 ? 'sitzt' : 'festigen') : r.conf === 2 ? 'irrtum' : 'luecke');
  const FELDER = {
    irrtum: { name: 'Irrtum', sub: 'falsch, aber sicher', plan: 'entdecken', tun: 'neu aufrollen – hier sitzt eine Fehlvorstellung' },
    luecke: { name: 'Lücke', sub: 'falsch und unsicher', plan: 'entdecken', tun: 'von Grund auf lernen' },
    festigen: { name: 'Wackelig', sub: 'richtig, aber unsicher', plan: 'festigen', tun: 'Sicherheit aufbauen' },
    sitzt: { name: 'Sitzt', sub: 'richtig und sicher', plan: 'abrufen', tun: 'nur noch wachhalten' },
  };

  LF.registriere({
    id: 'standort', name: 'Standort', rolle: 'Diagnostik', icon: '🧭', farbe: '#38bdf8', minuten: 4, quer: true,
    motto: 'Wo stehe ich?',
    kurz: 'Sechs Fragen quer durch die Themen, jeweils mit Sicherheitsurteil. Am Ende steht ein Kompetenzbild und ein Plan.',
    wann: 'Vor einem neuen Lernbereich, vor einer Klausur, nach längerer Pause.',
    ertrag: 'Kompetenzbild in vier Feldern plus priorisierter Lernplan.',
    prinzipien: ['Sicherheitsurteil trennt Lücke von Fehlvorstellung', 'Kein Sofort-Feedback: misst statt lehrt', 'Ergebnis ist ein Plan, keine Note'],
    phasen: [{ id: 'a', name: 'Einstieg' }, { id: 'b', name: '6 Fragen' }],
    schritte: [
      { phase: 'a', typ: 'impuls', titel: 'Kurzer Standort-Check', cta: 'Starten',
        html: '<p>Sechs Fragen, kein Zeitdruck, keine Note. Sag zu jeder Antwort dazu, wie sicher du bist.</p><p>Rückmeldung gibt es gesammelt am Ende – als Bild deiner Stärken und als Plan.</p>',
        regie: 'Nimmt den Prüfungscharakter heraus. Wer keine Note fürchtet, antwortet ehrlicher – und nur ehrliche Antworten sind diagnostisch brauchbar.' },
      { phase: 'b', typ: 'diagnose', check: 'Ableitungen berechnen', gebiet: 'Analysis',
        frage: R`Für $f(x)=x^2-4x$ gilt $f'(3)=\;?$`, optionen: [R`$-3$`, R`$2$`, R`$6$`, R`$5$`], richtig: 1,
        regie: 'Distraktoren sind Fehlermuster: −3 ist der Funktionswert, 6 vergisst den linearen Term.' },
      { phase: 'b', typ: 'diagnose', check: 'Bedingungen für Extremstellen', gebiet: 'Analysis',
        frage: R`Es gilt $f'(x_0)=0$. Was folgt daraus sicher?`,
        optionen: [R`Bei $x_0$ liegt ein Extrempunkt.`, R`Der Graph hat bei $x_0$ eine waagerechte Tangente.`, R`Bei $x_0$ liegt ein Wendepunkt.`, R`Der Graph schneidet bei $x_0$ die $x$-Achse.`], richtig: 1,
        regie: 'Konzeptfrage. „Sicher + Antwort A“ ist die klassische Fehlvorstellung und landet im Feld Irrtum.' },
      { phase: 'b', typ: 'diagnose', check: 'Extrempunkte bestimmen', gebiet: 'Analysis',
        frage: R`Der Graph von $f(x)=x^3-3x+2$ hat einen Tiefpunkt bei`, optionen: [R`$(1\mid 0)$`, R`$(-1\mid 4)$`, R`$(0\mid 2)$`, R`$(1\mid 4)$`], richtig: 0 },
      { phase: 'b', typ: 'diagnose', check: 'Binomialverteilung anwenden', gebiet: 'Stochastik',
        frage: R`$X$ ist binomialverteilt mit $n=20$ und $p=0{,}05$. Wie groß ist $P(X=2)$ ungefähr?`,
        optionen: [R`$0{,}3774$`, R`$0{,}0596$`, R`$0{,}1887$`, R`$0{,}9245$`], richtig: 2,
        regie: 'Distraktoren: P(X=1), P(X=3) und P(X≤2) – trennt Einzel- von kumulierter Wahrscheinlichkeit.' },
      { phase: 'b', typ: 'diagnose', check: 'Gleichungssysteme lösen', gebiet: 'Lineare Algebra',
        frage: R`Welches Paar $(x\mid y)$ löst $2x+y=7$ und $x-y=2$?`, optionen: [R`$(2\mid 3)$`, R`$(4\mid -1)$`, R`$(1\mid 5)$`, R`$(3\mid 1)$`], richtig: 3 },
      { phase: 'b', typ: 'diagnose', check: 'Zinseszins berechnen', gebiet: 'Finanzmathematik',
        frage: 'Ein Kapital von 5 000 € wird 4 Jahre lang zu 3 % p. a. mit Zinseszins angelegt. Wie hoch ist das Endkapital?',
        optionen: ['5 600,00 €', '5 627,54 €', '5 463,64 €', '5 796,37 €'], richtig: 1 },
    ],
    fazit(erg) {
      const items = erg.filter((r) => r.schritt.typ === 'diagnose').map((r) => ({ check: r.check, gebiet: r.gebiet, feld: feld(r) }));
      const in_ = (k) => items.filter((it) => it.feld === k);
      const quad = (k) => `<div class="quad q-${k}"><b>${FELDER[k].name}</b><small>${FELDER[k].sub}</small>
        ${in_(k).map((it) => `<span class="q-chip">${it.check}</span>`).join('') || '<span class="q-leer">–</span>'}</div>`;
      const plan = ['irrtum', 'luecke', 'festigen', 'sitzt'].flatMap((k) => in_(k).map((it) => ({ it, k })));
      const kalibriert = erg.filter((r) => r.schritt.typ === 'diagnose' && ((r.ok && r.conf === 2) || (!r.ok && r.conf < 2))).length;
      const kritisch = in_('irrtum').length + in_('luecke').length;
      return {
        emoji: '🧭',
        titel: 'Dein Standort',
        text: kritisch ? `${kritisch} ${kritisch === 1 ? 'Check braucht' : 'Checks brauchen'} einen Neustart. Bei ${kalibriert} von ${items.length} Fragen hat dein Gefühl gestimmt.`
          : `Keine Lücken gefunden. Bei ${kalibriert} von ${items.length} Fragen hat dein Gefühl gestimmt.`,
        html: `<div class="matrix"><div class="m-achse m-y"><span>sicher</span><span>unsicher</span></div>
            <div class="m-feld">${quad('sitzt')}${quad('irrtum')}${quad('festigen')}${quad('luecke')}</div>
            <div class="m-achse m-x"><span>richtig</span><span>falsch</span></div></div>
          <div class="plan"><p class="kick">Dein Plan · wichtigstes zuerst</p><ol>${plan.map(({ it, k }) =>
            `<li class="q-${k}"><span class="p-ico">${LF.formate[FELDER[k].plan].icon}</span><div><b>${it.check}</b><small>${it.gebiet} · ${LF.formate[FELDER[k].plan].name}: ${FELDER[k].tun}</small></div></li>`).join('')}</ol></div>`,
        weiter: kritisch ? [{ id: 'entdecken', label: 'Mit dem ersten Check starten' }] : [{ id: 'festigen', label: 'Wackeliges festigen' }, { id: 'mix', label: 'Mix spielen' }],
      };
    },
  });

  /* ═════════ Entdecken ═════════ */
  LF.registriere({
    id: 'entdecken', name: 'Entdecken', rolle: 'Check neu lernen', icon: '✨', farbe: '#8b7bff', minuten: 12, hebt: 1,
    motto: 'Verstehen, wie es geht',
    kurz: 'Vom ersten Bild im Kopf bis zur ersten selbst gelösten Aufgabe. Die Stütze wird Schritt für Schritt abgebaut.',
    wann: 'Ein Check ist neu oder im Standort als Lücke oder Irrtum markiert.',
    ertrag: 'Erste Aufgabe ohne Hilfe gelöst, Verfahren als Merksatz gesichert.',
    prinzipien: ['Vermuten vor Erklären (Pretesting)', 'Lösungsbeispiel mit Selbsterklärung', 'Fading: vormachen → mitmachen → selbst', 'Eine Idee pro Bildschirm'],
    phasen: [{ id: 'a', name: 'Aktivieren' }, { id: 'b', name: 'Verstehen' }, { id: 'c', name: 'Vormachen' }, { id: 'd', name: 'Mitmachen' }, { id: 'e', name: 'Selbst' }, { id: 'f', name: 'Sichern' }],
    schritte: [
      { phase: 'a', typ: 'impuls', titel: 'Extrempunkte bestimmen', cta: 'Los geht’s',
        html: '<p>In rund 12 Minuten berechnest du Hoch- und Tiefpunkte eines Graphen – erst mit Geländer, am Ende allein.</p><ul class="haken"><li>Du brauchst: ableiten, quadratische Gleichungen lösen</li><li>Du bekommst: ein Verfahren in vier Schritten</li></ul>',
        regie: 'Ziel, Dauer und Voraussetzungen in drei Zeilen. Kein Vorwissenstest, der abschreckt.' },
      { phase: 'a', typ: 'prognose',
        frage: 'Ein Graph hat einen Hochpunkt. Was vermutest du: Wie groß ist die Steigung genau an dieser Stelle?',
        optionen: ['Sie ist dort am größten.', 'Sie ist dort null.', 'Sie ist dort negativ.', 'Das lässt sich nicht sagen.'], richtig: 1,
        aufloesung: 'Im nächsten Schritt prüfst du es selbst am Graphen.',
        regie: 'Die Vermutung wird nicht bewertet und nicht ausführlich aufgelöst – das übernimmt das Erkunden. So entsteht ein Grund, weiterzumachen.' },
      { phase: 'b', typ: 'erkunden', koeff: [1, -6, 9, 1], xr: [-0.5, 4.5], yr: [-1, 7], start: 0.3, ziele: [1, 3],
        frage: 'Verschiebe die Tangente. An welchen zwei Stellen liegt sie waagerecht?',
        fazit: R`<b>Entdeckt.</b> Bei $x=1$ und $x=3$ ist die Steigung null, also $f'(x)=0$. Vor dem Hochpunkt steigt der Graph, danach fällt er.`,
        regie: 'Das Konzept wird gesehen, bevor es als Formel auftaucht. Der Schritt endet erst, wenn beide Stellen gefunden sind.' },
      { phase: 'b', typ: 'video', titel: 'Von der waagerechten Tangente zum Extrempunkt', dauer: '75 Sekunden',
        kapitel: [R`Am Extrempunkt liegt die Tangente waagerecht: $f'(x)=0$`, 'Das allein reicht nicht: Auch ein Sattelpunkt hat eine waagerechte Tangente', R`$f''(x)<0$ bedeutet Rechtskurve, also Hochpunkt`, R`$f''(x)>0$ bedeutet Linkskurve, also Tiefpunkt`],
        regie: 'Das Video kommt nach dem Erkunden: Es benennt, was gerade selbst beobachtet wurde, und ergänzt genau eine neue Idee (zweite Ableitung).' },
      { phase: 'c', typ: 'beispiel', aufgabe: R`Bestimme die Extrempunkte des Graphen von $f(x)=x^3-6x^2+9x+1$.`,
        schritte: [
          { titel: 'Ableitungen bilden', html: R`$f'(x)=3x^2-12x+9$ und $f''(x)=6x-12$` },
          { titel: 'Notwendige Bedingung', html: R`$f'(x)=0$ führt auf $x^2-4x+3=0$, also $x_1=1$ und $x_2=3$.`,
            warum: { frage: 'Warum wird die erste Ableitung gleich null gesetzt?', richtig: 1,
              optionen: [R`Weil der Graph dort die $x$-Achse schneidet`, 'Weil die Tangente an einem Extrempunkt waagerecht liegt', 'Weil dort die Krümmung wechselt'],
              erklaerung: 'Waagerechte Tangente heißt Steigung null. So findet man die Kandidaten.' } },
          { titel: 'Hinreichende Bedingung', html: R`$f''(1)=-6<0$: Hochpunkt. $\quad f''(3)=6>0$: Tiefpunkt.`,
            warum: { frage: 'Wozu dient die zweite Ableitung hier?', richtig: 1,
              optionen: [R`Sie liefert die $y$-Koordinate`, 'Sie entscheidet zwischen Hochpunkt und Tiefpunkt'],
              erklaerung: 'Negativ bedeutet Rechtskurve (Hochpunkt), positiv Linkskurve (Tiefpunkt).' } },
          { titel: R`$y$-Koordinaten berechnen`, html: R`$f(1)=5$ und $f(3)=1$. Ergebnis: Hochpunkt $H(1\mid 5)$, Tiefpunkt $T(3\mid 1)$.`,
            warum: { frage: 'In welche Funktion werden die Stellen dafür eingesetzt?', richtig: 0,
              optionen: [R`In $f$`, R`In $f'$`, R`In $f''$`],
              erklaerung: R`Der Punkt liegt auf dem Graphen von $f$. In $f'$ eingesetzt käme null heraus.` } },
        ],
        regie: 'Kein Text zum Durchscrollen: Jeder Schritt erscheint einzeln, die Warum-Frage erzwingt eine eigene Begründung.' },
      { phase: 'd', typ: 'luecken', aufgabe: R`Jetzt du – der Weg steht schon da. Gesucht sind die Extrempunkte von $g(x)=x^3-3x+2$.`,
        zeilen: [
          R`Ableitungen: $g'(x)=3x^2-3$ und $g''(x)=6x$`,
          R`Notwendige Bedingung: $3x^2-3=0$, also $x_1=$ [[a]] und $x_2=$ [[b]] <span class="dim klein">(kleinere Stelle zuerst)</span>`,
          R`Hinreichende Bedingung: $g''(x_1)=$ [[c]], also liegt bei $x_1$ ein [[art]]`,
          R`$y$-Koordinate: $g(x_1)=$ [[d]]`,
        ],
        felder: { a: { l: -1 }, b: { l: 1 }, c: { l: -6 }, art: { opt: ['Hochpunkt', 'Tiefpunkt'], l: 0 },
          d: { l: 4, irrtum: [[0, R`Du hast $g(1)$ berechnet. Gefragt ist $g(x_1)$ mit $x_1=-1$.`]] } },
        tipps: [R`$3x^2-3=0$ ist gleichbedeutend mit $x^2=1$.`, R`Setze $x_1=-1$ in $g''(x)=6x$ ein. Ein negativer Wert bedeutet Hochpunkt.`],
        loesung: R`$x_1=-1$ und $x_2=1$. $g''(-1)=-6<0$: Hochpunkt. $g(-1)=4$, also $H(-1\mid 4)$.`,
        regie: 'Gleiches Verfahren, neue Funktion, halbe Stütze. Die Struktur des Beispiels bleibt sichtbar, nur die Ergebnisse fehlen.' },
      { phase: 'e', typ: 'rechnen', aufgabe: R`Ohne Geländer: Bestimme den Tiefpunkt des Graphen von $h(x)=2x^3-9x^2+12x-4$.`,
        zeilen: [R`$T\,($ [[x]] $\mid$ [[y]] $)$`],
        felder: { x: { l: 2, irrtum: [[1, R`Bei $x=1$ ist $h''(1)=-6<0$. Das ist der Hochpunkt.`]] }, y: { l: 0 } },
        tipps: [R`$h'(x)=6x^2-18x+12$. Teile die Gleichung $h'(x)=0$ durch 6.`, R`$x^2-3x+2=0$ hat die Lösungen $x=1$ und $x=2$.`, R`$h''(x)=12x-18$. An welcher der beiden Stellen ist der Wert positiv?`],
        loesung: R`$h'(x)=0$ liefert $x=1$ und $x=2$. $h''(2)=6>0$: Tiefpunkt. $h(2)=0$, also $T(2\mid 0)$.`,
        regie: 'Der Beweis für den Lernenden selbst: Es geht allein. Die Tippleiter bleibt als Netz, kostet aber Quote.' },
      { phase: 'f', typ: 'ordnen', frage: 'Bring das Verfahren in die richtige Reihenfolge.',
        teile: [R`$f'$ und $f''$ bilden`, R`$f'(x)=0$ lösen`, R`Kandidaten in $f''$ einsetzen`, R`Kandidaten in $f$ einsetzen`],
        erklaerung: 'Ableiten, Kandidaten finden, Art entscheiden, Punkt angeben.',
        regie: 'Wechsel von der Einzelrechnung zur Vogelperspektive: Das Verfahren wird als Ganzes abgerufen.' },
      { phase: 'f', typ: 'merken',
        html: R`<p>Extrempunkte in vier Schritten: ableiten, $f'(x)=0$ lösen, mit $f''$ die Art entscheiden, mit $f$ die $y$-Koordinate berechnen.</p>`,
        regie: 'Die Selbsteinschätzung fließt in die Empfehlung ein: „Wackelig“ führt zu mehr Stütze beim Festigen.' },
    ],
    fazit(erg) {
      const selbst = erg.find((r) => r.schritt.typ === 'rechnen') || {};
      const gefuehl = (erg.find((r) => r.gefuehl != null) || {}).gefuehl;
      const allein = selbst.ok && !selbst.tipps;
      return {
        emoji: allein ? '🚀' : '🌱',
        titel: allein ? 'Du kannst das jetzt.' : 'Der Anfang ist gemacht.',
        text: allein ? 'Du hast einen Tiefpunkt ohne jede Hilfe bestimmt. Morgen festigst du das, damit es bleibt.'
          : 'Das Verfahren kennst du jetzt. Beim Festigen startest du mit etwas mehr Stütze.',
        html: `<div class="hinweis">⏳ <b>Bewusst Pause:</b> Festigen wird erst morgen empfohlen${gefuehl != null && gefuehl <= 1 ? ' – und beginnt auf Stufe 1' : ''}. Mit Abstand geübt bleibt mehr hängen.</div>`,
        weiter: [{ id: 'festigen', label: 'Festigen (ab morgen empfohlen)' }, { id: 'abrufen', label: 'Karten dazu' }],
      };
    },
  });
})();
