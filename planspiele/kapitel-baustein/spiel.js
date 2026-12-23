'use strict';
/* Rahmen eines Planspiels aus Kapiteln nach dem Kapitelmuster (README.md, „Ein Planspiel aus Kapiteln“): Startseite mit Stufen, Schlössern und Punktestand,
   dazu alles, was ein Kapitel über das Spiel wissen muss. Braucht spielstand.js, kasse.js, kern.js, leute.js und kapitel.js.
   const SPIEL = Spiel({ … }) steht in plan.js des Spiels; Startseite: SPIEL.startseite({ … }), Kapitel: Kapitel.starte({ spiel: SPIEL.kapitel('key'), … }) */
const Spiel = plan => {
  const { zahl, pkt } = Kern, START = '../index.html';
  /* Kapitel mit folgt: true sind angekündigt: sichtbar, aber nicht in der Kette (folge) */
  const alle = plan.stufen.flatMap(st => st.kapitel.map(k => ({ ...k, stufe: st.name }))).map((k, i) => ({ ...k, nr: i + 1 })), folge = alle.filter(k => !k.folgt);
  const uebersicht = () => { const U = Kasse.punkte.uebersicht(plan.key, folge); return Object.fromEntries(folge.map((k, i) => [k.key, U[i]])); };
  /* Startguthaben und je Kapitel das beste Ergebnis; ohne: Kapitel, das nicht mitzählt */
  const punkte = ohne => { const s = Kasse.punkte.stand(plan.key); return folge.reduce((a, k) => a + (k.key !== ohne && s[k.key] ? s[k.key].bestes : 0), plan.guthaben); };
  const training = id => { const [g, lb, nr] = id.split('__'); return `<a href="/lernbereiche/${g}/${lb}/training.html#check-${+nr}" target="_blank" rel="noopener">${plan.checks[id]}</a>`; };

  /* Kompetenzen eines Kapitels, nach Lernbereich zusammengefasst: „Lernbereich: a; b“. Die Texte in checks haben die Form „Lernbereich Nummer: Kompetenz“. */
  function kompetenzen(k) {
    const M = new Map(); k.checks.forEach(id => { const [, lb, was] = /^(.*) \d+: (.*)$/.exec(plan.checks[id]); M.set(lb, [...(M.get(lb) || []), was]); });
    return [...M].map(([lb, L]) => `<span><b>${lb}:</b> ${L.join('; ')}</span>`).join('');
  }

  function kapitel(key) {
    const i = folge.findIndex(k => k.key === key), ich = folge[i], offen = () => uebersicht()[key].offen;
    return {
      schluessel: `planspiel-${plan.key}-${key}`, guthaben: plan.guthaben, texte: { marke: plan.marke, kapitel: ich.title }, ueber: `Stufe ${ich.stufe} · Kapitel ${ich.title}`,
      start: START, zurueck: `<a class="zurueck" href="${START}">← Übersicht</a>`, lernen: ich.checks.map(training).join('; '),
      sockel: () => punkte(key), je: () => (Kasse.punkte.stand(plan.key)[key] || { je: {} }).je,
      melde: l => Kasse.punkte.melde({ spiel: plan.key, key, checks: ich.checks, ...l }),
      weiter: () => { const n = folge[i + 1]; return n && uebersicht()[n.key].offen ? { title: n.title, url: `../${n.key}/index.html` } : null; },
      /* Gesperrt: erst den Stand aus dem Konto abwarten (neues Gerät), dann zur Übersicht */
      async pruefeSchloss(los) {
        if (offen()) return los();
        await Promise.race([Spielstand.bereit('planspiel:' + plan.key), new Promise(r => setTimeout(r, 6000))]);
        if (offen()) los(); else location.replace(START);
      },
      beiAenderung: Kasse.beiAenderung,
    };
  }

  /* bilder: { key: (x, W, H) => … } zeichnet die Karte eines Kapitels; kulisse(c, W, H, t, platz) den Hintergrund.
     platz: { boden, links, stufen }: Rechts neben dem Text und über den Stufen ist Raum für einen Blickfang; boden ist seine Unterkante, links sein linker Rand.
     stufen: je Stufe { y, frei }, y ist ihre Oberkante, frei { x, y, b, h } die Fläche rechts neben ihren Karten (b höchstens 0: kein Platz).
     lang: Die Kulisse reicht über die ganze Seite, sonst nur über den ersten Bildschirm und läuft dann ins Dunkle aus. */
  function startseite({ bilder, kulisse, lang = false }) {
    const K = Kapitel;
    function karte(k, u) {
      const e = u && u.eintrag, innen = `<canvas data-bild="${k.key}"></canvas><span class="nr"><span class="small dim">Kapitel ${k.nr}</span>${k.folgt ? '<span class="ps-marke zu">folgt</span>' : u.marke}</span><h3>${k.title}</h3><p>${k.kurz}</p><div class="checks">${kompetenzen(k)}</div>
        ${e ? `<span class="best">Bestes Ergebnis: ${pkt(e.bestes)} von ${zahl(e.max, 0)}</span>` : ''}${u ? u.hinweis : ''}`;
      return u && u.offen ? `<a class="modell" data-kapitel="${k.key}" href="${k.key}/index.html">${innen}</a>` : `<div class="modell zu" data-kapitel="${k.key}">${innen}</div>`;
    }
    function render() {
      const U = uebersicht();
      K.app.innerHTML = `<div class="spielkopf"><div class="hero"><a class="zurueck" href="../?spiel=${plan.key}">← Planspiele</a><div class="sub">Planspiel · ${plan.gebiet}</div><h1>${plan.titel}</h1><p>${plan.text}</p>
          <p class="dim regel">Du startest mit ${zahl(plan.guthaben)} Punkten. Von jedem Kapitel zählt dein bestes Ergebnis. Abgeschlossen ist ein Kapitel, wenn du die Bilanz erreichst, egal mit wie vielen Punkten.</p></div>
          <div class="konto">${Kasse.anzeige('Punkte', zahl(punkte(), 0), 'id="stand"')}${Kasse.punkte.fortschritt(plan.key, folge)}</div></div>
        <div class="stufen">${plan.stufen.map((st, i) => `<section class="stufe"><div class="stufe-kopf"><h2>Stufe ${i + 1} · ${st.name}</h2><p class="dim">${st.thema}</p></div>
          <div class="karten">${alle.filter(k => k.stufe === st.name).map(k => karte(k, U[k.key])).join('')}</div></section>`).join('')}</div>`;
      male();
    }
    const male = () => K.app.querySelectorAll('[data-bild]').forEach(c => { if (bilder[c.dataset.bild]) bilder[c.dataset.bild](K.fit(c), c.clientWidth, c.clientHeight); });
    const flaeche = st => { const o = scrollY, k = st.querySelector('.karten').getBoundingClientRect(), l = [...st.querySelectorAll('.modell')].pop().getBoundingClientRect(), x = l.right + 18; return { y: st.getBoundingClientRect().top + o, frei: { x, y: k.top + o, b: k.right - x, h: k.height } }; };
    K.el('kulisse').classList.add(lang ? 'lang' : 'oben'); render(); K.kulisse((c, W, H, t) => { const s = K.app.querySelector('.stufen'), h = K.app.querySelector('.hero').getBoundingClientRect(); kulisse(c, W, H, t, { boden: s.offsetTop - 22, links: h.right + 30, stufen: [...s.children].map(flaeche) }); }, male); Kasse.beiAenderung(render);
    addEventListener('pageshow', e => { if (e.persisted) render(); });   /* „Zurück“ im Browser zeigt sonst den alten Stand */
  }

  return { plan, folge, punkte, kapitel, startseite };
};
