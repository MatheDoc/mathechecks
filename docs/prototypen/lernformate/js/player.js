/* Lernformate-Prototyp – Bühne: spielt ein Format Schritt für Schritt ab.
   Ein Format ist reine Daten (Phasen + Schritte); jeder Schritt ist ein Baustein. */
(function () {
  'use strict';
  const LF = window.LF;

  LF.quote = (erg) => {
    const w = erg.filter((r) => r && r.ok !== null && (r.score != null || typeof r.ok === 'boolean'))
      .map((r) => (r.score != null ? r.score : r.ok ? 1 : 0));
    return w.length ? w.reduce((a, b) => a + b, 0) / w.length : null;
  };

  LF.play = function (id) {
    const f = LF.formate[id];
    const app = document.getElementById('app');
    const schritte = f.schritte;
    const ergebnisse = [];
    const xpStart = LF.state.xp;
    const t0 = Date.now();
    let i = -1;
    let teil = 0;
    let handler = null;

    const root = LF.el(`
      <div class="stage" style="--f:${f.farbe}">
        <header class="st-top">
          <button class="st-x" aria-label="Format beenden" title="Beenden">✕</button>
          <div class="st-bar">${f.phasen.map((p) => `<div class="seg" data-p="${p.id}"><i></i><span>${p.name}</span></div>`).join('')}</div>
          <button class="ghost st-regie ${LF.state.regie ? 'an' : ''}" title="Didaktische Anmerkungen ein- und ausblenden">🎬</button>
          <span class="pill">⚡ <b data-xp>${LF.state.xp}</b></span>
        </header>
        <main class="st-main"><div class="st-wrap"></div></main>
        <footer class="st-foot">
          <div class="st-fb" hidden></div>
          <div class="st-act"><span class="st-name">${f.icon} ${f.name}</span><button class="btn primaer">Weiter</button></div>
        </footer>
      </div>`);
    app.innerHTML = '';
    app.appendChild(root);

    const wrap = root.querySelector('.st-wrap');
    const main = root.querySelector('.st-main');
    const fb = root.querySelector('.st-fb');
    const btn = root.querySelector('.btn.primaer');
    const foot = root.querySelector('.st-foot');

    const sichtbar = (s) => !s.wenn || s.wenn(ergebnisse);

    function malen() {
      f.phasen.forEach((p) => {
        const idx = schritte.map((s, k) => (s.phase === p.id && sichtbar(s) ? k : -1)).filter((k) => k >= 0);
        const fertig = idx.filter((k) => k < i).length + (idx.includes(i) ? teil : 0);
        const seg = root.querySelector(`.seg[data-p="${p.id}"]`);
        seg.querySelector('i').style.width = (idx.length ? (100 * fertig) / idx.length : i >= 0 ? 100 : 0) + '%';
        seg.classList.toggle('aktiv', i >= 0 && i < schritte.length && schritte[i].phase === p.id);
      });
    }

    function weiter() {
      do { i++; } while (i < schritte.length && !sichtbar(schritte[i]));
      teil = 0;
      if (i >= schritte.length) return ende();
      zeige();
    }

    function ctxFuer(idx, s) {
      let erledigt = false;
      const ctx = {
        format: f,
        ergebnisse,
        primaer(label, fn, aktiv) { btn.textContent = label; handler = fn; btn.disabled = aktiv === false; },
        aktiv(a) { btn.disabled = !a; },
        rueckmeldung(art, html) {
          if (!art) { fb.hidden = true; return; }
          fb.hidden = false;
          fb.className = 'st-fb ' + art;
          fb.innerHTML = html;
          LF.typeset(fb);
        },
        fortschritt(p) { teil = Math.max(0, Math.min(1, p)); malen(); },
        fertig(res, opt) {
          if (erledigt) return;
          erledigt = true;
          res = res || {};
          opt = opt || {};
          ergebnisse[idx] = Object.assign({ schritt: s }, res);
          const score = res.score != null ? res.score : res.ok === false ? 0 : 1;
          const basis = s.xp != null ? s.xp : LF.bausteinInfo[s.typ].xp != null ? LF.bausteinInfo[s.typ].xp : 10;
          LF.xp(Math.round(basis * score));
          teil = 1;
          malen();
          if (opt.auto) { btn.disabled = true; setTimeout(weiter, opt.auto); }
          else ctx.primaer(opt.label || 'Weiter', weiter, true);
        },
        weiter,
      };
      return ctx;
    }

    function zeige() {
      const s = schritte[i];
      const info = LF.bausteinInfo[s.typ];
      const phase = f.phasen.find((p) => p.id === s.phase);
      fb.hidden = true;
      const ctx = ctxFuer(i, s);
      ctx.primaer('Weiter', weiter, false);
      const box = LF.el(`<section class="step">
        <div class="st-kick"><span class="chip">${info.icon} ${s.b || info.name}</span><span class="ph">${phase.name}</span></div>
      </section>`);
      box.appendChild(LF.bausteine[s.typ](s, ctx));
      box.appendChild(LF.el(`<aside class="regie-note"><b>🎬 Regie · ${s.b || info.name}</b>
        <p>${info.zweck}</p>${s.regie ? `<p><i>Hier:</i> ${s.regie}</p>` : ''}</aside>`));
      wrap.innerHTML = '';
      wrap.appendChild(box);
      LF.typeset(box);
      main.scrollTop = 0;
      malen();
      const erstes = box.querySelector('input:not([type=range]), textarea');
      if (erstes && window.matchMedia('(min-width: 720px)').matches) erstes.focus();
    }

    function ende() {
      malen();
      const erg = ergebnisse.filter(Boolean);
      LF.xp(20);
      const alt = LF.state.stufe;
      const hebt = typeof f.hebt === 'function' ? f.hebt(erg) : f.hebt;
      if (hebt != null && LF.state.stufe < hebt) LF.state.stufe = hebt;
      LF.state.erledigt[id] = (LF.state.erledigt[id] || 0) + 1;
      LF.state.heute = Math.min(LF.state.ziel, LF.state.heute + 1);
      LF.save();
      const fz = f.fazit(erg, LF) || {};
      const q = LF.quote(erg);
      const min = Math.max(1, Math.round((Date.now() - t0) / 60000));
      const stufen = LF.stufen.map((n, k) =>
        `<li class="${k <= LF.state.stufe ? 'an' : ''} ${k > alt && k <= LF.state.stufe ? 'neu' : ''}"><i></i><span>${n}</span></li>`).join('');
      const konfetti = Array.from({ length: 28 }, (_, k) =>
        `<i style="--x:${Math.round(Math.random() * 100)}%;--d:${(Math.random() * 0.6).toFixed(2)}s;--h:${(k * 47) % 360}"></i>`).join('');
      foot.hidden = true;
      wrap.innerHTML = '';
      const box = LF.el(`<section class="fazit">
        <div class="konfetti" aria-hidden="true">${konfetti}</div>
        <div class="fz-emoji">${fz.emoji || '🎉'}</div>
        <h1>${fz.titel || 'Geschafft!'}</h1>
        <p class="fz-text">${fz.text || ''}</p>
        <div class="fz-stats">
          <div><b>+${LF.state.xp - xpStart}</b><span>XP</span></div>
          ${q == null ? '' : `<div><b>${Math.round(q * 100)} %</b><span>Quote</span></div>`}
          <div><b>${min} min</b><span>Dauer</span></div>
        </div>
        ${fz.html || ''}
        ${f.quer ? '' : `<div class="fz-check">
          <p><b>${LF.check.name}</b> · Stand nach diesem Format</p>
          <ol class="stufen">${stufen}</ol>
        </div>`}
        <div class="fz-weiter">
          <p class="kick">Sinnvoll als Nächstes</p>
          ${(fz.weiter || []).map((w, k) => `<a class="btn ${k ? 'leise' : 'primaer'}" href="#/f/${w.id}">${LF.formate[w.id].icon} ${w.label}</a>`).join('')}
          <a class="btn leise" href="#/">Zur Übersicht</a>
        </div>
      </section>`);
      wrap.appendChild(box);
      LF.typeset(box);
      main.scrollTop = 0;
    }

    btn.addEventListener('click', () => { if (!btn.disabled && handler) handler(); });
    root.querySelector('.st-x').addEventListener('click', () => { location.hash = '#/'; });
    root.querySelector('.st-regie').addEventListener('click', (e) => { LF.setRegie(!LF.state.regie); e.currentTarget.classList.toggle('an', LF.state.regie); });
    root.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;
      if (!btn.disabled && !foot.hidden) { e.preventDefault(); btn.click(); }
    });

    weiter();
  };
})();
