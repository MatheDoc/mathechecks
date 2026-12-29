'use strict';
/* Was alle Kapitel der Planspiele zu Funktionen an Oberfläche teilen: Karten links, rechts Diagramm mit eigenem Graphen, Umformer und Taschenrechner, Entscheidungen, Aufruf des Bausteins. Braucht kapitel.js, fn.js, graph.js, umformer.js. */
const Buehne = (() => {
  const K = Kapitel, { GROSS } = Kern; let O = null;
  const dl = L => `<div class="dl">${L.map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('')}</div>`, karte = (titel, inhalt, fuss = '') => `<div class="panel eng"><h3>${titel}</h3>${inhalt}${fuss ? `<p class="small dim fuss">${fuss}</p>` : ''}</div>`;
  /* Notizblock: nach dem Ereignis (Frage ab) nur noch, was dann gilt */
  const notiz = (ab = 4) => { const zwei = K.ab(ab); return `<div class="panel eng">${K.notizblock(K.S.notiz.filter(q => !zwei || q.zwei).map(q => ({ t: q.merke, wichtig: q.wert === GROSS })))}</div>`; };
  const messung = (kopf, zeilen) => `<table class="mess"><tr>${kopf.map(x => `<th>${x}</th>`).join('')}</tr>${zeilen.map(z => `<tr>${z.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  /* O.diagramm(s): { titel, legende, hoehe, eigen: true (eigene Gerade mitzeichnen) oder 'quad' (eigene Parabel; ohne a wird es eine Gerade), thema (sonst titel; wechselt es, werden ihre Felder geleert), vari: Buchstabe (sonst t), wechsel: [[Schlüssel, Name], …] (Knöpfe zum Umschalten, gewählt in K.S.dia; die eigene Gerade bleibt je Diagramm erhalten), male(c, W, H, eigen, maus) } */
  function rechts(s) {
    const D = O.diagramm(s), thema = D.thema || D.titel, f = (n, wort, p) => K.rechenfeld(n, `aria-label="${wort}" placeholder="${p}" class="ko"`);
    const alt = K.S.gerade = K.S.gerade || {};
    if (K.S.thema !== thema) { alt[K.S.thema] = [K.S.r.gm, K.S.r.gb, K.S.r.ga]; [K.S.r.gm, K.S.r.gb, K.S.r.ga] = D.wechsel && alt[thema] || ['', '', '']; K.S.thema = thema; }
    return `<div class="panel eng"><div class="dia-kopf"><h3>${D.titel}</h3>${(D.wechsel || []).map(([w, n]) => `<button class="btn ghost klein" data-act="dia" data-d="${w}" aria-pressed="${w === D.zeigt}">${n}</button>`).join('')}</div><canvas id="bild" class="bild" style="height:${D.hoehe || 190}px;margin-top:6px"></canvas>${D.eigen === 'quad' ? `<div class="eigen q"><span><i class="lg e" style="background:var(--eigen)"></i>Dein Graph:</span>${f('ga', 'Faktor vor x²', 'a')}<span><i>${D.vari || 'x'}</i>² +</span>${f('gm', 'Faktor vor x', 'b')}<span><i>${D.vari || 'x'}</i> +</span>${f('gb', 'Zahl ohne x', 'c')}</div>` : D.eigen ? `<div class="eigen"><span><i class="lg e" style="background:var(--eigen)"></i>Dein Graph:</span>${f('gm', 'Steigung m', 'm')}<span>· <i>${D.vari || 't'}</i> +</span>${f('gb', 'Achsenabschnitt b', 'b')}</div>` : ''}${D.legende ? `<p class="small dim fuss">${D.legende}</p>` : ''}</div>
      ${O.umformer(s) ? Umformer.karte() : ''}<div class="panel eng"><h3>Taschenrechner</h3>${K.taschenrechner(D.platz || 'z. B. 12*7-30', { zeile: true, antwort: true })}</div>`;
  }
  function male() {
    const c = K.el('bild'); if (!c) return; const s = K.S.s, D = O.diagramm(s), x = K.fit(c), quad = D.eigen === 'quad', m = Kern.parse(K.feld('gm') || (quad && K.feld('ga') ? '0' : '')), b = Kern.parse(K.feld('gb') || '0'), a = quad ? Kern.parse(K.feld('ga') || '0') : 0; x.clearRect(0, 0, c.clientWidth, c.clientHeight);
    D.male(x, c.clientWidth, c.clientHeight, D.eigen && m != null && b != null && a != null ? t => a * t * t + m * t + b : null, K.S.maus);
  }
  const entscheidung = (E, { stelle, grenze = () => 1000, zuviel = 'Das ist viel zu viel. Prüfe die Zahl.', ganz, extra = () => '', text, lauf }) => ({
    id: E.id, werte: (s, [x]) => E.werte(s, x), stelle, text, lauf: (s, e) => ({ hoehe: 250, dauer: 6, bericht: E.bericht(s, e), ...lauf(s, e) }), beste: s => Math.round(E.soll(s) * 100) / 100, schlecht: E.schlecht,
    pruefe: (s, [x]) => x < 0 ? 'Hier gehört eine Zahl ohne Minuszeichen hin.' : !x ? 'Trage eine Zahl über 0 ein.' : ganz && x !== Math.round(x) ? 'Trage eine ganze Zahl ein.' : x > grenze(s) ? zuviel : extra(s, x),
  });
  /* o: quadratisch (Umformer löst auch quadratische Gleichungen), key, logik, ablauf, start, links, diagramm, umformer(s), meldung, saetze(s), kulisse, leute, bild(c, W, H, auswahl), tipp, kauf, knopf */
  function starte(o) {
    O = { umformer: () => true, ...o }; Umformer.stelle(o.quadratisch);
    K.starte({
      spiel: SPIEL.kapitel(o.key), logik: o.logik, auswahl: o.logik.OBJEKTE, ablauf: o.ablauf, texte: { teil: s => o.wahl(s).name, start: { hilfe: 'Diagramm, Umformer und Taschenrechner sind eingebaut.', ...o.start }, tipp: o.tipp, kauf: o.kauf },
      blaettern: true, leute: o.leute, neu: () => ({ um: Umformer.neu() }), bild: (c, W, H, m) => o.bild(c, W, H, m.key), kulisse: o.kulisse, links: o.links, rechts, male, rechner: male, aktionen: { ...Umformer.aktionen, dia: b => { const ein = K.app.querySelectorAll('[id^=ein-]'), w = [...ein].map(f => f.value); K.S.dia = b.dataset.d; K.render(); w.forEach((v, i) => { const f = K.el('ein-' + i); if (f) f.value = v; }); K.app.querySelector(`[data-d=${b.dataset.d}]`).focus({ preventScroll: true }); }, ...o.aktionen }, meldung: o.meldung, wertText: Fn.wertText,
      bilanz: s => ({ titel: `${o.titel}, ${o.wahl(s).name}`, name: o.wahl(s).name, knopf: o.knopf, saetze: o.saetze(s), bild: (c, W, H) => o.bild(c, W, H, o.wahl(s).key) }),
    });
  }
  return { dl, karte, notiz, messung, entscheidung, starte };
})();
