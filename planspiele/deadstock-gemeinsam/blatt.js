'use strict';
/* Baum- und Tafelblatt von Deadstock. Welche Bäume und Tafeln es gibt, sagt das Kapitel (Aufbau der Angaben: ../deadstock-1/README.md). Zwei Fassungen:
   ergänzend (Prüfzentrum): Das Blatt trägt Gegenwahrscheinlichkeiten, Produkte und Randsummen nach. Es bildet nie einen Quotienten; fehlt für einen Wert eine Division, bleibt sein Feld leer.
   streng (Online-Shop): Es steht nur da, was man einträgt. Gemeldet werden allein Widersprüche zwischen eigenen Einträgen.
   Blatt.loese ist ohne Browser nutzbar, Blatt.karte und Blatt.rechner brauchen kapitel.js. Eingaben stehen in K.S.r unter form-feld, mit Merkmal unter form-merkmal-feld. */
const Blatt = (() => {
  const EPS = 1e-6, GERUNDET = 5e-4 + 1e-9, da = x => x != null;
  /* „8 %“ und „0,08“ sind dasselbe, auch Terme wie 1-0,85 sind erlaubt */
  const lies = t => { const u = String(t || '').trim(); if (!u) return null; const v = Kern.rechne(u.replace(/%$/, '')); return v == null ? null : /%$/.test(u) ? v / 100 : v; };
  const strich = t => `<span class="quer">${t}</span>`, paar = t => [t, strich(t)], zwei = (E, Z) => E.map(n => ({ n, aeste: Z.map(m => ({ n: m })) }));

  /* Baum in Listen zerlegt: knoten mit Feld a0, a01, … (Weg durch die Äste), gruppen von Ästen an einem Punkt, Pfadenden e01 …, Summen s0 … über alle Enden mit derselben Aufschrift */
  const zerlegt = new WeakMap();
  function teile(form) {
    if (zerlegt.has(form)) return zerlegt.get(form); const knoten = [], gruppen = [];
    const geh = (aeste, weg, namen, oben) => { gruppen.push(aeste.map((_, i) => 'a' + weg + i)); return aeste.map((a, i) => { const w = weg + i, k = { feld: 'a' + w, weg: w, n: a.n, namen: [...namen, a.n], stufe: w.length, oben, pfad: Array.from(w, (_, j) => 'a' + w.slice(0, j + 1)) }; knoten.push(k); k.unten = a.aeste ? geh(a.aeste, w, k.namen, k) : []; if (!a.aeste) k.ende = 'e' + w; return k; }); };
    const wurzel = geh(form.aeste, '', [], null), enden = knoten.filter(k => k.ende); enden.forEach((k, i) => { k.y = i + .5; });
    const hoehe = k => da(k.y) ? k.y : k.y = k.unten.map(hoehe).reduce((a, b) => a + b, 0) / k.unten.length; wurzel.forEach(hoehe);
    const summen = (form.summen || []).map((n, j) => ({ feld: 's' + j, n, enden: enden.filter(k => k.n === n).map(k => k.ende) }));
    const t = { knoten, gruppen, enden, summen, mitte: wurzel.reduce((a, k) => a + k.y, 0) / wurzel.length, stufen: Math.max(...enden.map(k => k.stufe)) }; zerlegt.set(form, t); return t;
  }
  function baum(form, ein) {
    const { gruppen, enden, summen } = teile(form), w = { ...ein }, tol = form.streng ? GERUNDET : EPS, summe = L => L.reduce((a, k) => a + (ein[k] || 0), 0), leer = f => ({ w: { ...ein }, fehler: f });
    if (Object.values(ein).some(v => da(v) && (v < 0 || v > 1))) return leer('Am Baum stehen Zahlen von 0 bis 1, etwa 0,08 oder 8 %.');
    for (const g of gruppen) if (g.every(k => da(ein[k])) && Math.abs(summe(g) - 1) > tol || summe(g) > 1 + tol) return leer('Die Äste, die von einem Punkt ausgehen, ergeben zusammen 1.');
    if (form.streng) {
      if (enden.some(k => da(ein[k.ende]) && k.pfad.every(a => da(ein[a])) && Math.abs(k.pfad.reduce((p, a) => p * ein[a], 1) - ein[k.ende]) > tol)) return leer('Ein Pfadende passt nicht zu seinen Ästen.');
      if (summen.some(s => da(ein[s.feld]) && s.enden.every(e => da(ein[e])) && Math.abs(summe(s.enden) - ein[s.feld]) > tol)) return leer('Eine Summe passt nicht zu ihren Pfadenden.');
      return leer('');
    }
    for (const g of gruppen) { const offen = g.filter(k => !da(ein[k])); if (offen.length === 1) w[offen[0]] = Math.max(0, +(1 - summe(g)).toFixed(10)); }
    for (const k of enden) if (k.pfad.every(a => da(w[a]))) w[k.ende] = k.pfad.reduce((p, a) => p * w[a], 1);
    for (const s of summen) if (s.enden.every(e => da(w[e]))) w[s.feld] = s.enden.reduce((a, e) => a + w[e], 0);
    return { w, fehler: '' };
  }
  /* Tafel: Felder t00 … t22, Zeile und Spalte 2 sind die Summen. Nur Plus und Minus. */
  const LINIEN = [0, 1, 2].flatMap(i => [[`t${i}0`, `t${i}1`, `t${i}2`], [`t0${i}`, `t1${i}`, `t2${i}`]]);
  function tafel(ein) {
    const w = { ...ein }; let neu = true;
    while (neu) { neu = false; for (const [a, b, s] of LINIEN) { const f = [a, b, s].filter(k => !da(w[k])); if (f.length !== 1) continue; w[f[0]] = +(f[0] === s ? w[a] + w[b] : w[s] - w[f[0] === a ? b : a]).toFixed(10); neu = true; } }
    const max = Math.max(1, ...Object.values(w).filter(da).map(Math.abs)), schief = LINIEN.some(([a, b, s]) => da(w[a]) && da(w[b]) && da(w[s]) && Math.abs(w[a] + w[b] - w[s]) > EPS * max) || Object.values(w).some(v => da(v) && v < -EPS);
    return schief ? { w: { ...ein }, fehler: 'Diese Zahlen passen nicht zusammen.' } : { w, fehler: '' };
  }
  /* Felder zum Eintragen; Pfadenden und Summen gehören nur in der strengen Fassung dazu */
  function felder(form) { if (!form.aeste) return [...new Set(LINIEN.flat())]; const { knoten, enden, summen } = teile(form); return [...knoten.map(k => k.feld), ...(form.streng ? [...enden.map(k => k.ende), ...summen.map(s => s.feld)] : [])]; }
  const loese = (form, ein) => form.aeste ? baum(form, ein) : tafel(ein);

  /* ---------- Oberfläche ---------- */
  const text = (v, n = 6) => { const t = Kern.zahl(v, Math.abs(v) >= 100 ? 2 : n); return t.includes(',') ? t.replace(/0+$/, '').replace(/,$/, '') : t; }, sag = t => t.replace(/<[^>]*>/g, '') + (t.includes('<') ? ' quer' : '');
  /* Feld: Eingabe; ergänzend an derselben Stelle der ergänzte Wert als Knopf, der ihn ins zuletzt benutzte Feld setzt; streng ein kleiner Pfeil, der den eigenen Eintrag weitergibt */
  const knopf = (id, name) => `<button class="bw" data-act="wert" data-f="${id}" data-name="${name}" hidden></button>`, wert = (id, name, stil = '') => `<span class="bf" style="${stil}">${knopf(id, name)}</span>`;
  const feld = (id, name, stil, streng) => `<span class="bf${streng ? ' streng' : ''}" style="${stil || ''}">${Kapitel.rechenfeld(id, `aria-label="${name}"`)}${streng ? `<button class="pf" data-act="pfeil" data-f="${id}" title="In das zuletzt benutzte Feld einsetzen, sonst in den Taschenrechner" aria-label="${name} einsetzen" hidden>›</button>` : knopf(id, name)}</span>`;
  /* Lage der Spalten: je Stufe Feld und Aufschrift, dann die Pfadenden. lang: Aufschriften der ersten Stufe sind Wörter */
  const LAGE = { 1: { f: [60], k: [150], e: 180, b: 64, luft: [0] }, 2: { f: [44, 172], k: [112, 250], e: 276, b: 64, luft: [16] }, lang: { f: [44, 176], k: [120, 254], e: 280, b: 64, luft: [38] }, 3: { f: [22, 118, 214], k: [84, 180, 278], e: 304, b: 56, luft: [18, 18] } };
  function baumHtml(form, vor) {
    const { knoten, enden, summen, mitte, stufen } = teile(form), L = LAGE[form.lang ? 'lang' : stufen], h = enden.length < 5 ? 45 : enden.length < 7 ? 34 : 30, H = enden.length * h, y = k => k.y * h, id = f => `${vor}-${f}`, st = form.streng, ende = Math.min(92, 384 - L.e);
    const name = k => k.namen.map((n, i) => n ? sag(n) : `${+k.weg[i] + 1}`).join(', dann ');
    const strecken = knoten.map(k => `M${k.oben ? L.k[k.stufe - 2] + (k.oben.n ? L.luft[k.stufe - 2] : 5) : 4} ${k.oben ? y(k.oben) : mitte * h}L${L.k[k.stufe - 1]} ${y(k)}`).join(''), kurz = enden.filter(k => k.stufe < stufen).map(k => `M${L.k[k.stufe - 1] + 22} ${y(k)}L${L.e - 6} ${y(k)}`).join('');
    const teil = knoten.map(k => (k.n ? `<b class="kn" style="left:${L.k[k.stufe - 1]}px;top:${y(k)}px">${k.n}</b>` : `<i class="kn punkt" style="left:${L.k[k.stufe - 1] - 3}px;top:${y(k)}px"></i>`) + feld(id(k.feld), 'Ast ' + name(k), `left:${L.f[k.stufe - 1]}px;top:${k.oben ? y(k) : mitte * h + (y(k) - mitte * h) * .72}px;width:${L.b}px`, st)
      + (k.ende ? (st ? feld : wert)(id(k.ende), 'Pfad ' + name(k), `left:${L.e}px;top:${y(k)}px;width:${ende}px`, st) : '')).join('');
    return `<div class="baum" style="height:${H}px"><svg width="100%" height="${H}" aria-hidden="true"><path d="${strecken}"/>${kurz ? `<path class="kurz" d="${kurz}"/>` : ''}</svg>${teil}</div>${summen.length ? `<div class="rand"><span class="small dim">Pfade addiert</span>${summen.map(s => `<b>${s.n}</b>${(st ? feld : wert)(id(s.feld), 'Summe ' + sag(s.n), '', st)}`).join('')}</div>` : ''}`;
  }
  const tafelHtml = (form, vor) => { const S = [...form.spalten, 'Σ'], Z = [...form.zeilen, 'Σ']; return `<table class="tafel"><tr><th></th>${S.map(x => `<th>${x}</th>`).join('')}</tr>${Z.map((z, i) => `<tr><th>${z}</th>${S.map((s, j) => `<td>${feld(`${vor}-t${i}${j}`, `Zeile ${sag(z)}, Spalte ${sag(s)}`)}</td>`).join('')}</tr>`).join('')}</table>`; };
  let formen = {}, merkmale = null;
  /* die gezeigte Form: { key, m, form, vor }, vor ist der Anfang aller Feldnamen */
  function jetzt() { const S = Kapitel.S, key = formen[S.blatt] ? S.blatt : Object.keys(formen)[0], m = !merkmale ? '' : merkmale[S.merkmal] ? S.merkmal : Object.keys(merkmale)[0]; return { key, m, form: typeof formen[key] === 'function' ? formen[key](m) : formen[key], vor: m ? `${key}-${m}` : key }; }
  const reiter = (act, L, an) => Object.keys(L).map(k => `<button data-act="${act}" data-k="${k}" class="${k === an ? 'an' : ''}" aria-pressed="${k === an}">${L[k]}</button>`).join('');
  function male() {
    const { key, m, form, vor } = jetzt(), namen = Object.fromEntries(Object.keys(formen).map(k => [k, (typeof formen[k] === 'function' ? formen[k](m) : formen[k]).name]));
    return `<div class="panel blatt" id="blatt"><div class="reiter">${reiter('blatt', namen, key)}<span class="sp"></span><button class="leer" data-act="blattleer">leeren</button></div>${merkmale && Object.keys(merkmale).length > 1 ? `<div class="reiter">${reiter('merkmal', merkmale, m)}</div>` : ''}${form.aeste ? baumHtml(form, vor) : tafelHtml(form, vor)}<p class="hinw small" id="blatthinw"></p></div>`;
  }
  const karte = (F, M = null) => { formen = F; merkmale = M; return male(); };
  /* nach jeder Eingabe. Ergänzend: Werte zeigen, Eingabefelder dahinter verstecken; das Feld, in dem man gerade steht, bleibt. Streng: Pfeile zeigen, bei Termen den Wert statt des Terms (deadstock.css). */
  function rechner() {
    const b = document.getElementById('blatt'); if (!b) return; const { form, vor } = jetzt(), ein = {}, roh = {}, F = felder(form); F.forEach(k => { roh[k] = Kapitel.feld(`${vor}-${k}`).trim(); ein[k] = lies(roh[k]); });
    const { w, fehler } = loese(form, ein), kaputt = F.some(k => roh[k] && ein[k] == null);
    b.querySelectorAll('.bw').forEach(x => { const k = x.dataset.f.slice(vor.length + 1), i = x.previousElementSibling, zeig = da(w[k]) && !roh[k] && i !== document.activeElement; x.hidden = !zeig; if (i) i.style.visibility = zeig ? 'hidden' : ''; if (zeig) { x.textContent = text(w[k]); x.dataset.v = +w[k].toFixed(12); x.title = `${x.dataset.name}: in das zuletzt benutzte Feld einsetzen`; } });
    b.querySelectorAll('.pf').forEach(x => { const k = x.dataset.f.slice(vor.length + 1), f = x.parentElement; x.hidden = !da(ein[k]); if (da(ein[k])) { x.dataset.v = +ein[k].toFixed(12); f.dataset.wert = text(ein[k], 4); } f.classList.toggle('term', da(ein[k]) && /[-+*/^:·×÷−(]/.test(roh[k])); });
    const h = document.getElementById('blatthinw'); h.textContent = fehler || (kaputt ? 'Ein Eintrag ist keine Zahl.' : form.hinweis || (form.streng ? 'Hier steht nur, was du einträgst. Rechnungen wie 0,7*0,2 sind erlaubt.' : '')); h.classList.toggle('loss', !!(fehler || kaputt));
  }
  const ersetze = () => { document.getElementById('blatt').outerHTML = male(); rechner(); };
  const aktionen = {
    blatt: b => { Kapitel.S.blatt = b.dataset.k; ersetze(); }, merkmal: b => { Kapitel.S.merkmal = b.dataset.k; ersetze(); },
    blattleer: () => { const { form, vor } = jetzt(); felder(form).forEach(k => delete Kapitel.S.r[`${vor}-${k}`]); ersetze(); },
    /* nie in das eigene Feld: Wer gerade dort geschrieben hat, will den Wert im Taschenrechner */
    pfeil: b => { if (Kapitel.S.letzt === 'r-' + b.dataset.f) Kapitel.S.letzt = 'r-t'; Kapitel.setzeWert(b); },
  };
  if (typeof document !== 'undefined') document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('#blatt')) setTimeout(rechner, 0); });
  return { lies, loese, felder, strich, paar, zwei, rechner, aktionen, karte };
})();
