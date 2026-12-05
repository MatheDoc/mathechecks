/* Bausteine 2: Erkunden (Tangenten-Widget), Lösungsbeispiel mit Warum-Fragen, Lückenlösung/Aufgabe mit Tippleiter. */
(function () {
  'use strict';
  const LF = window.LF;
  const de = (v, n) => v.toFixed(n == null ? 2 : n).replace('.', ',').replace('-', '−');

  /* ── Erkunden: Tangente an einem Graphen verschieben ── */
  LF.baustein('erkunden', { name: 'Erkunden', icon: '🧪', xp: 10, zweck: 'Ein Regler, eine Beobachtung. Der Zusammenhang wird selbst entdeckt, bevor er formuliert wird.' }, (s, ctx) => {
    const c = s.koeff;
    const f = (x) => c.reduce((a, k) => a * x + k, 0);
    const df = (x) => c.slice(0, -1).reduce((a, k, i) => a * x + k * (c.length - 1 - i), 0);
    const [x0, x1] = s.xr;
    const [y0, y1] = s.yr;
    const W = 560, H = 340, P = 30;
    const sx = (W - 2 * P) / (x1 - x0), sy = (H - 2 * P) / (y1 - y0);
    const X = (x) => P + (x - x0) * sx;
    const Y = (y) => H - P - (y - y0) * sy;
    let d = '';
    for (let k = 0; k <= 160; k++) {
      const x = x0 + ((x1 - x0) * k) / 160;
      d += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1);
    }
    let gitter = '';
    for (let x = Math.ceil(x0); x <= x1; x++) gitter += `<line x1="${X(x)}" y1="${P}" x2="${X(x)}" y2="${H - P}"/><text x="${X(x)}" y="${Y(0) + 16}" text-anchor="middle">${x}</text>`;
    for (let y = Math.ceil(y0); y <= y1; y++) gitter += `<line x1="${P}" y1="${Y(y)}" x2="${W - P}" y2="${Y(y)}"/>${y ? `<text x="${X(0) - 8}" y="${Y(y) + 4}" text-anchor="end">${y}</text>` : ''}`;
    const n = LF.el(`<div class="b-erkunden">
      <h2 class="b-frage">${s.frage}</h2>
      <svg viewBox="0 0 ${W} ${H}" class="plot" role="img" aria-label="Graph mit verschiebbarer Tangente">
        <defs><clipPath id="plotclip"><rect x="${P}" y="${P}" width="${W - 2 * P}" height="${H - 2 * P}"/></clipPath></defs>
        <g class="gitter">${gitter}</g>
        <line class="achse" x1="${P}" y1="${Y(0)}" x2="${W - P}" y2="${Y(0)}"/><line class="achse" x1="${X(0)}" y1="${P}" x2="${X(0)}" y2="${H - P}"/>
        <g clip-path="url(#plotclip)"><path class="kurve" d="${d}"/><line class="tangente"/></g>
        <circle class="punkt" r="7"/>
      </svg>
      <div class="erk-steuer">
        <input type="range" min="${x0 + 0.2}" max="${x1 - 0.2}" step="0.05" value="${s.start}" aria-label="Stelle x">
        <div class="erk-werte"><span>$x$ = <b data-x></b></span><span class="steig">Steigung = <b data-m></b> <em data-art></em></span></div>
        <div class="erk-ziele">${s.ziele.map((z, k) => `<span class="ziel" data-z="${k}">◎ Stelle ${k + 1}</span>`).join('')}</div>
      </div>
    </div>`);
    const tan = n.querySelector('.tangente');
    const pkt = n.querySelector('.punkt');
    const gefunden = new Set();
    function setze(x) {
      const m = df(x);
      const len = Math.hypot(sx, m * sy);
      const ux = (95 * sx) / len, uy = (95 * -m * sy) / len;
      tan.setAttribute('x1', X(x) - ux); tan.setAttribute('y1', Y(f(x)) - uy);
      tan.setAttribute('x2', X(x) + ux); tan.setAttribute('y2', Y(f(x)) + uy);
      pkt.setAttribute('cx', X(x)); pkt.setAttribute('cy', Y(f(x)));
      const art = Math.abs(m) < 0.05 ? 'flach' : m > 0 ? 'steigt' : 'faellt';
      n.dataset.art = art;
      n.querySelector('[data-x]').textContent = de(x);
      n.querySelector('[data-m]').textContent = de(Math.abs(m) < 0.005 ? 0 : m);
      n.querySelector('[data-art]').textContent = { flach: 'waagerecht', steigt: 'steigt', faellt: 'fällt' }[art];
      s.ziele.forEach((z, k) => {
        if (Math.abs(x - z) < 0.03 && !gefunden.has(k)) {
          gefunden.add(k);
          const chip = n.querySelector(`.ziel[data-z="${k}"]`);
          chip.classList.add('an');
          chip.textContent = `✓ x = ${de(z, 0)}`;
          ctx.fortschritt(gefunden.size / s.ziele.length);
          if (gefunden.size === s.ziele.length) {
            ctx.rueckmeldung('ok', s.fazit);
            ctx.fertig({ ok: null });
          }
        }
      });
    }
    n.querySelector('input').addEventListener('input', (e) => setze(parseFloat(e.target.value)));
    setze(s.start);
    return n;
  });

  /* ── Lösungsbeispiel: Schritt für Schritt, mit Warum-Fragen (Selbsterklärung) ── */
  LF.baustein('beispiel', { name: 'Lösungsbeispiel', icon: '👣', xp: 15, zweck: 'Vorgerechnet, aber nicht passiv: Nach jedem Schritt eine Warum-Frage (Selbsterklärungseffekt).' }, (s, ctx) => {
    const n = LF.el(`<div class="b-beispiel"><div class="aufg">${s.aufgabe}</div><ol class="wk"></ol></div>`);
    const liste = n.querySelector('.wk');
    let k = -1;
    let treffer = 0;
    let fragen = 0;
    function naechster() {
      k++;
      const st = s.schritte[k];
      const li = LF.el(`<li class="neu"><h3>${st.titel}</h3><div class="prosa">${st.html}</div></li>`);
      liste.appendChild(li);
      const letzter = k === s.schritte.length - 1;
      const weiterLabel = letzter ? 'Verstanden' : 'Nächster Schritt';
      ctx.fortschritt(k / s.schritte.length);
      if (st.warum) {
        fragen++;
        const w = LF.el(`<div class="warum"><p>🤔 ${st.warum.frage}</p><div class="warum-opts">${st.warum.optionen.map((o, j) => `<button data-j="${j}">${o}</button>`).join('')}</div><p class="warum-erk" hidden></p></div>`);
        li.appendChild(w);
        ctx.primaer(weiterLabel, weiter, false);
        w.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
          if (w.dataset.fest) return;
          w.dataset.fest = '1';
          const ok = +b.dataset.j === st.warum.richtig;
          if (ok) treffer++;
          w.querySelectorAll('button').forEach((x, j) => {
            x.disabled = true;
            if (j === st.warum.richtig) x.classList.add('richtig'); else if (x === b) x.classList.add('falsch');
          });
          const erk = w.querySelector('.warum-erk');
          erk.hidden = false;
          erk.innerHTML = (ok ? '✓ ' : '→ ') + st.warum.erklaerung;
          LF.typeset(erk);
          ctx.aktiv(true);
        }));
      } else {
        ctx.primaer(weiterLabel, weiter, true);
      }
      LF.typeset(li);
      li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    function weiter() {
      if (k < s.schritte.length - 1) return naechster();
      ctx.fertig({ ok: null, score: fragen ? treffer / fragen : 1 });
      ctx.weiter();
    }
    naechster();
    return n;
  });

  /* ── Lückenlösung und Aufgabe: Eingabefelder, Fehlermuster-Feedback, Tippleiter ── */
  function rechnen(s, ctx) {
    const feld = (key) => {
      const fd = s.felder[key];
      if (fd.opt) return `<select data-f="${key}"><option value="">wählen</option>${fd.opt.map((o, j) => `<option value="${j}">${o}</option>`).join('')}</select>`;
      return `<input data-f="${key}" inputmode="decimal" autocomplete="off" size="${fd.breite || 4}" aria-label="Eingabe">`;
    };
    const n = LF.el(`<div class="b-rechnen">
      ${s.stufe ? `<span class="stufe-b">${s.stufe}</span>` : ''}
      <div class="aufg">${s.aufgabe}</div>
      <div class="zeilen">${s.zeilen.map((z) => `<div class="zeile">${z.replace(/\[\[(\w+)\]\]/g, (m, key) => feld(key))}</div>`).join('')}</div>
      <ol class="tipps"></ol>
      <div class="hilfe"><button class="link" data-tipp>💡 Tipp</button><span class="dim klein" data-tippinfo></span></div>
    </div>`);
    const felder = Array.from(n.querySelectorAll('[data-f]'));
    const tippBtn = n.querySelector('[data-tipp]');
    const tippInfo = n.querySelector('[data-tippinfo]');
    const tipps = s.tipps || [];
    let genutzt = 0;
    let versuche = 0;
    let fest = false;

    const stimmt = (e) => {
      const fd = s.felder[e.dataset.f];
      return fd.opt ? e.value !== '' && +e.value === fd.l : LF.gleich(e.value, fd.l, fd.tol);
    };
    function tippStand() {
      if (!tipps.length && !s.loesung) { n.querySelector('.hilfe').hidden = true; return; }
      const rest = tipps.length - genutzt;
      tippBtn.textContent = rest > 0 ? '💡 Tipp' : '👀 Lösung zeigen';
      tippInfo.textContent = rest > 0 ? `${genutzt} von ${tipps.length} genutzt · jeder Tipp kostet etwas Quote` : 'Zählt als nicht gelöst – dafür siehst du den ganzen Weg.';
    }
    function sperren() { fest = true; felder.forEach((e) => { e.disabled = true; }); n.querySelector('.hilfe').hidden = true; }

    tippBtn.addEventListener('click', () => {
      if (fest) return;
      if (genutzt < tipps.length) {
        const li = LF.el(`<li class="neu">${tipps[genutzt]}</li>`);
        n.querySelector('.tipps').appendChild(li);
        LF.typeset(li);
        genutzt++;
        tippStand();
        return;
      }
      felder.forEach((e) => {
        const fd = s.felder[e.dataset.f];
        e.value = fd.opt ? fd.l : String(fd.l).replace('.', ',');
        e.classList.remove('no');
        e.classList.add('gezeigt');
      });
      sperren();
      ctx.rueckmeldung('info', '<b>Lösungsweg.</b> ' + (s.loesung || ''));
      ctx.fertig({ ok: false, score: 0, tipps: genutzt, versuche, stufe: s.stufe });
    });

    ctx.primaer('Prüfen', () => {
      if (fest) return;
      if (felder.some((e) => e.value.trim() === '')) { ctx.rueckmeldung('info', 'Fülle zuerst alle Felder aus.'); return; }
      versuche++;
      let richtige = 0;
      let irrtum = '';
      felder.forEach((e) => {
        const ok = stimmt(e);
        e.classList.toggle('ok', ok);
        e.classList.toggle('no', !ok);
        if (ok) { richtige++; return; }
        const fd = s.felder[e.dataset.f];
        (fd.irrtum || []).forEach(([wert, text]) => { if (!irrtum && (fd.opt ? +e.value === wert : LF.gleich(e.value, wert, 1e-6))) irrtum = text; });
      });
      if (richtige === felder.length) {
        const score = Math.max(0.2, 1 - 0.25 * (versuche - 1) - 0.15 * genutzt);
        sperren();
        ctx.rueckmeldung('ok', (versuche === 1 && !genutzt ? '<b>Auf Anhieb richtig.</b> ' : '<b>Richtig.</b> ') + (s.erklaerung || s.loesung || ''));
        ctx.fertig({ ok: true, score, tipps: genutzt, versuche, stufe: s.stufe });
      } else {
        ctx.rueckmeldung('no', `<b>${richtige} von ${felder.length} ${felder.length === 1 ? 'Feld stimmt' : 'Feldern stimmen'}.</b> `
          + (irrtum || (genutzt < tipps.length ? 'Schau dir die markierten Felder an oder hol dir einen Tipp.' : 'Schau dir die markierten Felder noch einmal an.')));
      }
    }, true);
    tippStand();
    return n;
  }

  LF.baustein('luecken', { name: 'Lückenlösung', icon: '🪜', xp: 15, zweck: 'Fading: Der Lösungsweg steht, einzelne Stellen fehlen. Die Stütze wird von Aufgabe zu Aufgabe kleiner.' }, rechnen);
  LF.baustein('rechnen', { name: 'Aufgabe', icon: '✏️', xp: 20, zweck: 'Selbst rechnen. Rückmeldung nennt das Fehlermuster, nicht nur „falsch“. Tipps kommen gestuft und kosten Quote.' }, rechnen);
})();
