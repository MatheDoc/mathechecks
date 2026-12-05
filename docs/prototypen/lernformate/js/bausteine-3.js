/* Bausteine 3: Fehlersuche, Erklären, Kartenstapel, Prüfungsaufgabe. */
(function () {
  'use strict';
  const LF = window.LF;

  /* ── Fehlersuche: die falsche Zeile einer fremden Lösung finden ── */
  LF.baustein('fehler', { name: 'Fehlersuche', icon: '🩺', xp: 15, zweck: 'Fremde Lösung prüfen statt selbst rechnen. Schärft den Blick für typische Fehlermuster – ohne dass es der eigene Fehler ist.' }, (s, ctx) => {
    const n = LF.el(`<div class="b-fehler">
      <div class="aufg">${s.aufgabe}</div>
      <p class="dim klein">Genau eine Zeile enthält einen Fehler. Tippe sie an.</p>
      <ol class="fz">${s.zeilen.map((z, k) => `<li><button data-k="${k}">${z}</button></li>`).join('')}</ol>
      <div class="korrektur" hidden><span class="merk-kopf">✅ Richtig wäre</span>${s.korrektur}</div>
    </div>`);
    const bs = Array.from(n.querySelectorAll('.fz button'));
    let gewaehlt = null;
    let versuche = 0;
    function aufloesen(ok) {
      bs.forEach((b) => { b.disabled = true; });
      bs[s.falsch].classList.add('gefunden');
      n.querySelector('.korrektur').hidden = false;
      ctx.rueckmeldung(ok ? 'ok' : 'info', (ok ? '<b>Gefunden.</b> ' : '<b>Hier steckt der Fehler.</b> ') + s.erklaerung);
      ctx.fertig({ ok, score: ok ? (versuche === 1 ? 1 : 0.5) : 0, muster: s.muster });
    }
    bs.forEach((b) => b.addEventListener('click', () => {
      gewaehlt = +b.dataset.k;
      bs.forEach((x) => x.classList.toggle('gewaehlt', x === b));
      ctx.aktiv(true);
    }));
    ctx.primaer('Diagnose stellen', () => {
      versuche++;
      if (gewaehlt === s.falsch) return aufloesen(true);
      bs[gewaehlt].classList.remove('gewaehlt');
      bs[gewaehlt].classList.add('sauber');
      bs[gewaehlt].disabled = true;
      if (versuche >= 2) return aufloesen(false);
      ctx.rueckmeldung('no', '<b>Diese Zeile stimmt.</b> Rechne die anderen nach – ein Versuch bleibt.');
      ctx.aktiv(false);
    }, false);
    return n;
  });

  /* ── Erklären: frei formulieren, Kernideen-Abgleich, einmal überarbeiten ── */
  LF.baustein('erklaeren', { name: 'Erklären', icon: '🎓', xp: 30, zweck: 'Wer erklären kann, hat verstanden (Feynman). Rückmeldung entlang von Kernideen, dann eine Überarbeitungsrunde.' }, (s, ctx) => {
    const n = LF.el(`<div class="b-erklaeren">
      <div class="chat"><span class="avatar">${s.avatar || '🙋'}</span><div class="blase"><b>${s.wer}</b><p>${s.frage}</p></div></div>
      <textarea rows="6" placeholder="Erkläre es so, dass ${s.wer} es versteht …"></textarea>
      <div class="erk-fuss"><span class="dim klein" data-zaehler>0 Zeichen</span><span class="proto">Prototyp: Stichwort-Erkennung statt KI-Auswertung</span></div>
      <ul class="ideen" hidden></ul>
      <div class="muster" hidden><span class="merk-kopf">💬 So könnte es klingen</span>${s.muster}</div>
    </div>`);
    const ta = n.querySelector('textarea');
    const ideen = n.querySelector('.ideen');
    let runde = 0;
    ta.addEventListener('input', () => {
      n.querySelector('[data-zaehler]').textContent = ta.value.trim().length + ' Zeichen';
      ctx.aktiv(ta.value.trim().length >= 30);
    });
    function abschicken() {
      runde++;
      const text = ta.value.toLowerCase();
      const treffer = s.ideen.map((i) => i.woerter.some((w) => new RegExp(w).test(text)));
      const anz = treffer.filter(Boolean).length;
      ideen.hidden = false;
      ideen.innerHTML = s.ideen.map((i, k) => `<li class="${treffer[k] ? 'da' : 'fehlt'}">${treffer[k] ? '✓' : '○'} ${i.label}</li>`).join('');
      LF.typeset(ideen);
      if (anz < s.ideen.length && runde === 1) {
        ctx.rueckmeldung('info', `<b>${anz} von ${s.ideen.length} Kernideen erkannt.</b> Ergänze deine Erklärung um die offenen Punkte – eine Runde hast du noch.`);
        ctx.primaer('Überarbeitet abschicken', abschicken, true);
        ta.focus();
        return;
      }
      ta.readOnly = true;
      n.querySelector('.muster').hidden = false;
      LF.typeset(n.querySelector('.muster'));
      const score = anz / s.ideen.length;
      ctx.rueckmeldung(score === 1 ? 'ok' : 'info', score === 1 ? '<b>Rund erklärt.</b> Alle Kernideen sind drin.' : `<b>${anz} von ${s.ideen.length} Kernideen.</b> Vergleiche mit der Beispielerklärung.`);
      ctx.fertig({ ok: score >= 0.75, score, runden: runde });
    }
    ctx.primaer('Erklärung abschicken', abschicken, false);
    return n;
  });

  /* ── Kartenstapel: umdrehen, selbst bewerten, Leitner-Fächer ── */
  LF.baustein('karten', { name: 'Kartenstapel', icon: '🃏', xp: 30, zweck: 'Aktiver Abruf mit verteilter Wiederholung. Was sitzt, wandert ein Fach weiter und kommt später wieder.' }, (s, ctx) => {
    const fach = s.karten.map((k) => k.fach || 1);
    const namen = ['täglich', 'in 3 Tagen', 'in 1 Woche', 'in 3 Wochen'];
    let schlange = s.karten.map((k, i) => i);
    const bilanz = { nochmal: 0, fast: 0, sicher: 0 };
    let offen = false;
    const n = LF.el(`<div class="b-karten">
      <div class="faecher">${namen.map((t, k) => `<div class="fach" data-fach="${k + 1}"><b>0</b><span>${t}</span></div>`).join('')}</div>
      <div class="karte-raum"><button class="karte" aria-label="Karte umdrehen"><div class="k-innen">
        <div class="k-seite k-vorn"><span class="k-tag"></span><div class="k-text"></div><span class="k-hint">Antwort im Kopf formulieren, dann umdrehen</span></div>
        <div class="k-seite k-hinten"><span class="k-tag">Antwort</span><div class="k-text"></div></div>
      </div></button></div>
      <div class="bewerten" hidden>
        <button data-r="nochmal">🔁 Nochmal<small>kommt gleich wieder</small></button>
        <button data-r="fast">🤏 Fast<small>bleibt im Fach</small></button>
        <button data-r="sicher">✅ Sicher<small>ein Fach weiter</small></button>
      </div>
      <p class="dim klein mitte" data-rest></p>
    </div>`);
    const karte = n.querySelector('.karte');
    function faecher() {
      namen.forEach((t, k) => { n.querySelector(`.fach[data-fach="${k + 1}"] b`).textContent = fach.filter((v) => v === k + 1).length; });
    }
    function zeige() {
      const k = s.karten[schlange[0]];
      offen = false;
      karte.classList.remove('offen');
      n.querySelector('.bewerten').hidden = true;
      n.querySelector('.k-vorn .k-tag').textContent = k.tag;
      n.querySelector('.k-vorn .k-text').innerHTML = k.v;
      n.querySelector('.k-hinten .k-text').innerHTML = k.r;
      n.querySelector('[data-rest]').textContent = `Noch ${schlange.length} ${schlange.length === 1 ? 'Karte' : 'Karten'} · Leertaste dreht um, 1 / 2 / 3 bewertet`;
      LF.typeset(karte);
      ctx.primaer('Umdrehen', drehen, true);
      faecher();
    }
    function drehen() {
      if (offen) return;
      offen = true;
      karte.classList.add('offen');
      n.querySelector('.bewerten').hidden = false;
      ctx.primaer('Ehrlich bewerten ↑', null, false);
    }
    function bewerten(r) {
      if (!offen) return;
      const i = schlange.shift();
      bilanz[r]++;
      if (r === 'nochmal') { fach[i] = 1; schlange.push(i); }
      if (r === 'sicher') fach[i] = Math.min(4, fach[i] + 1);
      const ziel = n.querySelector(`.fach[data-fach="${fach[i]}"]`);
      ziel.classList.remove('puls');
      void ziel.offsetWidth;
      ziel.classList.add('puls');
      ctx.fortschritt(1 - schlange.length / s.karten.length);
      if (schlange.length) return zeige();
      faecher();
      document.removeEventListener('keydown', taste);
      n.querySelector('.karte-raum').innerHTML = '<div class="k-fertig">Stapel für heute geschafft ✨</div>';
      n.querySelector('.bewerten').hidden = true;
      n.querySelector('[data-rest]').textContent = '';
      ctx.fertig({ ok: null, score: 1, bilanz, fach: fach.slice() });
    }
    function taste(e) {
      if (!n.isConnected) return document.removeEventListener('keydown', taste);
      if (e.key === ' ') { e.preventDefault(); drehen(); }
      const r = { 1: 'nochmal', 2: 'fast', 3: 'sicher' }[e.key];
      if (r) bewerten(r);
    }
    karte.addEventListener('click', drehen);
    n.querySelectorAll('.bewerten button').forEach((b) => b.addEventListener('click', () => bewerten(b.dataset.r)));
    document.addEventListener('keydown', taste);
    zeige();
    return n;
  });

  /* ── Prüfungsaufgabe: auf Zeit, ohne Hilfe, danach Selbstkorrektur am Erwartungshorizont ── */
  LF.baustein('klausur', { name: 'Prüfungsaufgabe', icon: '⏱️', xp: 40, zweck: 'Prüfungsbedingungen: Operator, Zeit, keine Hilfe. Danach Selbstkorrektur am Erwartungshorizont – so wird sichtbar, wo Punkte liegen bleiben.' }, (s, ctx) => {
    const mmss = (t) => `${Math.floor(Math.abs(t) / 60)}:${String(Math.abs(t) % 60).padStart(2, '0')}`;
    const n = LF.el(`<div class="b-klausur">
      <div class="kl-kopf"><span class="kl-be">${s.be} BE</span><span class="kl-uhr" data-uhr>${mmss(s.zeit)}</span></div>
      <div class="aufg">${s.aufgabe}</div>
      <p class="kl-regel" data-regel>📝 Rechne auf Papier wie in der Prüfung: vollständiger Rechenweg, Antwortsatz. Keine Tipps, keine Rückmeldung.</p>
      <div class="horizont" hidden>
        <p class="b-frage klein">Erwartungshorizont: Hake ab, was in deiner Lösung steht.</p>
        <ul>${s.horizont.map((h, k) => `<li><label><input type="checkbox" data-be="${h.be}" data-k="${k}"><span class="eh-text">${h.html}</span><span class="eh-be">${h.be} BE</span></label></li>`).join('')}</ul>
        <p class="kl-summe">Deine Punkte: <b data-summe>0</b> / ${s.be} BE</p>
      </div>
    </div>`);
    const uhr = n.querySelector('[data-uhr]');
    const start = Date.now();
    let sek = 0;
    const timer = setInterval(() => {
      if (!n.isConnected) return clearInterval(timer);
      sek = Math.round((Date.now() - start) / 1000);
      const rest = s.zeit - sek;
      uhr.textContent = (rest < 0 ? '+' : '') + mmss(rest);
      uhr.classList.toggle('knapp', rest <= 60);
    }, 500);
    const summe = () => Array.from(n.querySelectorAll('.horizont input:checked')).reduce((a, c) => a + +c.dataset.be, 0);
    n.querySelectorAll('.horizont input').forEach((c) => c.addEventListener('change', () => { n.querySelector('[data-summe]').textContent = summe(); }));
    ctx.primaer('Abgeben', () => {
      clearInterval(timer);
      uhr.classList.remove('knapp');
      uhr.textContent = '⏱ ' + mmss(sek);
      n.querySelector('[data-regel]').hidden = true;
      n.querySelector('.horizont').hidden = false;
      LF.typeset(n.querySelector('.horizont'));
      ctx.fortschritt(0.5);
      ctx.primaer('Bewertung übernehmen', () => {
        const be = summe();
        n.querySelectorAll('.horizont input').forEach((c) => { c.disabled = true; });
        const klausur = { be, von: s.be, sek, zeit: s.zeit, offen: s.horizont.filter((h, k) => !n.querySelector(`input[data-k="${k}"]`).checked) };
        ctx.fertig({ ok: be / s.be >= 0.5, score: be / s.be, klausur });
        ctx.weiter();
      }, true);
    }, true);
    return n;
  });
})();
