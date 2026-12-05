/* Bausteine 1: Impuls, Auswahlfragen (Prognose/Verständnis/Diagnose/Blitz), Kurzvideo, Sichern, Ordnen.
   Signatur: (schritt, ctx) -> HTMLElement. ctx kommt von der Bühne (player.js). */
(function () {
  'use strict';
  const LF = window.LF;

  /* ── Impuls ── */
  LF.baustein('impuls', { name: 'Impuls', icon: '💡', xp: 0, zweck: 'Rahmt die Einheit: Ziel, Nutzen und Dauer in einem Blick. Senkt die Einstiegshürde.' }, (s, ctx) => {
    const n = LF.el(`<div class="b-impuls">${s.bild || ''}<h2>${s.titel}</h2><div class="prosa">${s.html}</div></div>`);
    ctx.primaer(s.cta || 'Los geht’s', () => { ctx.fertig({ ok: null }); ctx.weiter(); }, true);
    return n;
  });

  /* ── Auswahlfragen in vier Spielarten ── */
  function wahl(s, ctx, modus) {
    const n = LF.el(`<div class="b-wahl ${modus}">
      ${s.kontext ? `<p class="b-kontext">${s.kontext}</p>` : ''}
      <h2 class="b-frage">${s.frage}</h2>
      <div class="opts">${s.optionen.map((o, k) => `<button class="opt" data-k="${k}"><span class="key">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}</div>
      ${modus === 'diagnose' ? `<div class="sicher" hidden><p>Wie sicher bist du?</p><div class="sicher-btns">
        <button data-c="2">😎 Sicher</button><button data-c="1">🤔 Unsicher</button><button data-c="0">🎲 Geraten</button></div></div>` : ''}
    </div>`);
    const opts = Array.from(n.querySelectorAll('.opt'));
    const t0 = Date.now();
    let gewaehlt = null;
    let conf = null;
    let fest = false;

    function pruefen() {
      if (fest || gewaehlt == null) return;
      fest = true;
      const ok = gewaehlt === s.richtig;
      opts.forEach((o) => { o.disabled = true; });
      if (modus === 'diagnose') {
        ctx.fertig({ ok, conf, check: s.check, gebiet: s.gebiet }, { auto: 250 });
        return;
      }
      opts[s.richtig].classList.add('richtig');
      if (!ok) opts[gewaehlt].classList.add('falsch');
      if (modus === 'prognose') {
        ctx.rueckmeldung('info', (ok ? '<b>Gute Vermutung.</b> ' : '<b>Spannend – genau das klären wir jetzt.</b> ') + (s.aufloesung || ''));
        ctx.fertig({ ok: null, vermutung: ok });
        return;
      }
      ctx.rueckmeldung(ok ? 'ok' : 'no', (ok ? '<b>Richtig.</b> ' : '<b>Nicht ganz.</b> ') + (s.erklaerung || ''));
      ctx.fertig({ ok, check: s.check, gebiet: s.gebiet, ms: Date.now() - t0 }, modus === 'blitz' && ok ? { auto: 900 } : {});
    }

    opts.forEach((o) => o.addEventListener('click', () => {
      if (fest) return;
      gewaehlt = +o.dataset.k;
      opts.forEach((x) => x.classList.toggle('gewaehlt', x === o));
      if (modus === 'blitz') return pruefen();
      if (modus === 'diagnose') { n.querySelector('.sicher').hidden = false; ctx.aktiv(conf != null); return; }
      ctx.aktiv(true);
    }));
    n.querySelectorAll('.sicher-btns button').forEach((b) => b.addEventListener('click', () => {
      if (fest) return;
      conf = +b.dataset.c;
      n.querySelectorAll('.sicher-btns button').forEach((x) => x.classList.toggle('gewaehlt', x === b));
      ctx.aktiv(gewaehlt != null);
    }));
    const label = { prognose: 'Vermutung festlegen', diagnose: 'Antwort festlegen', blitz: 'Antippen genügt', wahl: 'Prüfen' }[modus];
    ctx.primaer(label, pruefen, false);
    return n;
  }

  LF.baustein('prognose', { name: 'Prognose', icon: '🔮', xp: 5, zweck: 'Erst vermuten, dann lernen (Pretesting). Die eigene Vermutung macht neugierig auf die Auflösung; Fehler kosten nichts.' },
    (s, ctx) => wahl(s, ctx, 'prognose'));
  LF.baustein('wahl', { name: 'Verständnisfrage', icon: '❓', xp: 10, zweck: 'Prüft das Konzept, nicht die Rechnung. Sofortige, erklärende Rückmeldung.' },
    (s, ctx) => wahl(s, ctx, 'wahl'));
  LF.baustein('diagnose', { name: 'Diagnose-Item', icon: '🧭', xp: 5, zweck: 'Antwort plus Sicherheitsurteil, bewusst ohne Sofort-Feedback. Trennt Wissen, Lücke und Fehlvorstellung.' },
    (s, ctx) => wahl(s, ctx, 'diagnose'));
  LF.baustein('blitz', { name: 'Blitzfrage', icon: '⚡', xp: 8, zweck: 'Schneller Abruf über Themen hinweg (Interleaving). Ein Tipp genügt, das Tempo trägt.' },
    (s, ctx) => wahl(s, ctx, 'blitz'));

  /* ── Kurzvideo (Platzhalter im Zeitraffer) ── */
  LF.baustein('video', { name: 'Kurzvideo', icon: '🎬', xp: 5, zweck: 'Maximal 90 Sekunden, ein Gedanke, Hochformat. Liefert das Bild im Kopf, bevor gerechnet wird.' }, (s, ctx) => {
    const n = LF.el(`<div class="b-video">
      <div class="vid"><div class="vid-screen"><button class="vid-play" aria-label="Abspielen">▶</button><div class="vid-cap"></div></div><div class="vid-bar"><i></i></div></div>
      <div class="vid-info"><h2>${s.titel}</h2><p class="dim">${s.dauer} · Hochformat · Untertitel</p>
        <ol class="vid-kap">${s.kapitel.map((k) => `<li>${k}</li>`).join('')}</ol>
        <p class="proto">Prototyp: Platzhalter, läuft im Zeitraffer.</p></div>
    </div>`);
    const kap = Array.from(n.querySelectorAll('.vid-kap li'));
    const cap = n.querySelector('.vid-cap');
    const bar = n.querySelector('.vid-bar i');
    let k = -1;
    let timer = null;
    function tick() {
      if (!n.isConnected) return clearInterval(timer);
      k++;
      if (k >= kap.length) {
        clearInterval(timer);
        cap.textContent = '✓ gesehen';
        ctx.fertig({ ok: null });
        return;
      }
      kap.forEach((li, j) => li.classList.toggle('an', j === k));
      cap.innerHTML = s.kapitel[k];
      LF.typeset(cap);
      bar.style.width = (100 * (k + 1)) / kap.length + '%';
    }
    n.querySelector('.vid-play').addEventListener('click', (e) => {
      e.currentTarget.hidden = true;
      tick();
      timer = setInterval(tick, 1600);
    });
    ctx.primaer('Überspringen', () => { clearInterval(timer); ctx.fertig({ ok: null, score: 0 }); ctx.weiter(); }, true);
    return n;
  });

  /* ── Sichern: Merksatz + Selbsteinschätzung ── */
  LF.baustein('merken', { name: 'Sichern', icon: '📌', xp: 5, zweck: 'Verdichtet auf einen Merksatz und fragt das Gefühl ab. Die Selbsteinschätzung steuert, was als Nächstes empfohlen wird.' }, (s, ctx) => {
    const skala = ['😕 Wackelig', '🙂 Geht so', '😀 Ziemlich sicher', '🤩 Sitzt'];
    const n = LF.el(`<div class="b-merken">
      <div class="merk"><span class="merk-kopf">📌 Merke</span>${s.html}</div>
      <p class="b-frage klein">${s.frage || 'Wie sicher fühlst du dich jetzt damit?'}</p>
      <div class="skala">${skala.map((t, k) => `<button data-k="${k}">${t}</button>`).join('')}</div>
    </div>`);
    const bs = Array.from(n.querySelectorAll('.skala button'));
    bs.forEach((b) => b.addEventListener('click', () => {
      bs.forEach((x) => x.classList.toggle('gewaehlt', x === b));
      ctx.fertig({ ok: null, gefuehl: +b.dataset.k });
    }));
    return n;
  });

  /* ── Ordnen: Schritte in die richtige Reihenfolge tippen ── */
  LF.baustein('ordnen', { name: 'Ordnen', icon: '🧩', xp: 10, zweck: 'Baut das Verfahren als Ganzes auf: Reihenfolge der Schritte statt Einzelrechnung.' }, (s, ctx) => {
    let pool;
    do { pool = LF.mischen(s.teile.map((t, k) => k)); } while (pool.every((v, k) => v === k));
    const folge = [];
    let versuche = 0;
    let fest = false;
    const n = LF.el(`<div class="b-ordnen"><h2 class="b-frage">${s.frage}</h2>
      <ol class="ord-ziel"></ol><div class="ord-pool"></div><p class="dim klein">Tippe die Schritte in der richtigen Reihenfolge an. Erneutes Antippen nimmt einen Schritt zurück.</p></div>`);
    const ziel = n.querySelector('.ord-ziel');
    const poolEl = n.querySelector('.ord-pool');
    function malen(falsch) {
      ziel.innerHTML = folge.map((k, pos) => `<li><button data-k="${k}" class="${falsch && k !== pos ? 'falsch' : ''}">${s.teile[k]}</button></li>`).join('')
        + Array.from({ length: s.teile.length - folge.length }, () => '<li class="leer"></li>').join('');
      poolEl.innerHTML = pool.filter((k) => !folge.includes(k)).map((k) => `<button data-k="${k}">${s.teile[k]}</button>`).join('');
      LF.typeset(n);
      ctx.aktiv(folge.length === s.teile.length);
    }
    n.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-k]');
      if (!b || fest) return;
      const k = +b.dataset.k;
      const pos = folge.indexOf(k);
      if (pos >= 0) folge.splice(pos, 1); else folge.push(k);
      ctx.rueckmeldung(null);
      malen(false);
    });
    ctx.primaer('Prüfen', () => {
      versuche++;
      if (folge.every((k, pos) => k === pos)) {
        fest = true;
        ctx.rueckmeldung('ok', '<b>Genau so.</b> ' + (s.erklaerung || ''));
        ctx.fertig({ ok: true, score: versuche === 1 ? 1 : 0.6 });
      } else if (versuche >= 2) {
        fest = true;
        folge.splice(0, folge.length, ...s.teile.map((t, k) => k));
        malen(false);
        ctx.rueckmeldung('no', '<b>So ist die Reihenfolge.</b> ' + (s.erklaerung || ''));
        ctx.fertig({ ok: false });
      } else {
        malen(true);
        ctx.rueckmeldung('no', '<b>Noch nicht.</b> Die markierten Schritte stehen an der falschen Stelle.');
      }
    }, false);
    malen(false);
    return n;
  });
})();
