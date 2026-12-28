'use strict';
/* Gemeinsame Logik der Planspiel-Kapitel, ohne Oberfläche (README.md):
   1. Zufall und Fälle, 2. Zahlen schreiben und lesen, Taschenrechner, 3. Punkte, Antwort prüfen, Rückmeldung */
const Kern = (() => {
  const EPS = 1e-9;

  /* ---------- 1. Zufall und Fälle ---------- */
  function zufall(seed) {
    let s = seed >>> 0;
    const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return { r, einer: L => L[Math.floor(r() * L.length)], aus: (lo, hi, st = 1) => lo + st * Math.floor(r() * (Math.floor((hi - lo) / st + EPS) + 1)) };
  }
  const reihe = (lo, hi, st = 1) => Array.from({ length: Math.round((hi - lo) / st) + 1 }, (_, i) => lo + i * st);
  /* alle Kombinationen: { lage: ['A', 'B'], ereignis: ['x', 'y'] } ergibt vier Fälle */
  const alleFaelle = F => Object.keys(F).reduce((L, k) => L.flatMap(f => F[k].map(v => ({ ...f, [k]: v }))), [{}]);
  /* Fall der nächsten Partie, nie derselbe wie der letzte. wunsch legt Merkmale fest, oft(f) sagt, wie oft ein Fall im Lostopf liegt. */
  function fall(F, seed, wunsch = {}, letzte = '', oft = () => 1) {
    const L = alleFaelle(F).filter(v => Object.keys(wunsch).every(k => !wunsch[k] || v[k] === wunsch[k])), M = L.filter(v => Object.values(v).join() !== letzte);
    return zufall(seed ^ 0x5bd1e995).einer((M.length ? M : L).flatMap(f => Array(oft(f)).fill(f)));
  }

  /* ---------- 2. Zahlen ---------- */
  const NB = '\u00a0';
  function zahl(x, n) {
    const d = n != null ? n : Math.abs(x - Math.round(x)) < 0.005 ? 0 : 2, [g, k] = Math.abs(x).toFixed(d).split('.');
    const null_ = Number(Math.abs(x).toFixed(d)) === 0;
    return (x < 0 && !null_ ? '−' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, NB) : g) + (k ? ',' + k : '');
  }
  const eur = (x, n) => zahl(x, n) + NB + '€', pkt = v => (v > 0 ? '+' : v < 0 ? '−' : '') + zahl(Math.abs(v), 0);   /* Punkte immer mit Vorzeichen */
  const und = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' und ' + L[L.length - 1];
  const ganz = x => x >= 0 && Math.abs(x - Math.round(x)) < EPS;
  /* Zahl im Term: bis zu sechs Nachkommastellen, Dezimalkomma und Tausendergruppen in TeX */
  function tz(x, n = 6) {
    const s = String(+Math.abs(x).toFixed(n)).includes('e') ? Math.abs(x).toFixed(n).replace(/0+$/, '') : String(+Math.abs(x).toFixed(n)), [g, k] = s.split('.');
    return (x < 0 ? '-' : '') + (g.length > 3 ? g.replace(/\B(?=(\d{3})+$)/g, '\\,') : g) + (k ? '{,}' + k : '');
  }
  /* Eingabe lesen, auch mit Einheit dahinter; null, wenn es keine Zahl ist */
  function parse(s) {
    const u = String(s == null ? '' : s).replace(/[\s\u00a0€%]/g, '').replace(/(t|Tonnen|Stück|Pakete|Jahre?)$/i, '').replace(/−/g, '-').replace(/^\+/, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(u)) return parseFloat(u.replace(/\./g, '').replace(',', '.'));   /* 132.000 meint 132000 */
    return /^-?\d*[.,]?\d+$/.test(u) ? parseFloat(u.replace(',', '.')) : null;
  }
  /* Term ausrechnen: + - * / ^ mit Klammern, Dezimalkomma, e (Eulersche Zahl), π oder pi, ln( ) und log mit Basis, x als Platzhalter; „2x“ heißt 2·x. null bei ungültigem Term.
     Logarithmus zur Basis 1,03: log_1,03(1,5) wie im Skript oder log(1,03; 1,5). Ohne Basis bleibt er ungültig, weil unklar wäre, welche gemeint ist.
     name: anderer Buchstabe für den Platzhalter, etwa t. Ein Exponent mit mehreren Faktoren braucht Klammern: e^(-0,3*5), denn e^-0,3*5 ist (e^-0,3)·5. */
  function rechne(text, x, name = 'x') {
    const s = String(text).replace(/[\s\u00a0]/g, '').replace(/,/g, '.').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').toLowerCase().replace(/π|pi/g, '(3.141592653589793)').replace(/log/g, 'G').replace(/ln/g, 'L').split(name).join('X');
    if (!s || /[^0-9.+\-*/()^XeLG_;]/.test(s) || (/X/.test(s) && x == null)) return null;
    let i = 0;
    const basis = () => { if (s[i] === '(') { i++; const v = summe(); if (s[i] !== ')') throw 0; i++; return v; } if (s[i] === 'X') { i++; return x; } if (s[i] === 'e') { i++; return Math.E; } if (s[i] === 'L') { i++; if (s[i] !== '(') throw 0; return Math.log(basis()); }
      if (s[i] === 'G') { i++; let a, b; if (s[i] === '_') { i++; a = basis(); if (s[i] !== '(') throw 0; b = basis(); } else { if (s[i++] !== '(') throw 0; a = summe(); if (s[i++] !== ';') throw 0; b = summe(); if (s[i++] !== ')') throw 0; } if (a <= 0 || b <= 0) throw 0; return Math.log(b) / Math.log(a); }
      const m = /^\d*\.?\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); };
    const potenz = () => { const b = basis(); if (s[i] !== '^') return b; i++; let v = 1; if (s[i] === '-') { i++; v = -1; } return Math.pow(b, v * potenz()); };
    const vz = () => s[i] === '-' ? (i++, -vz()) : s[i] === '+' ? (i++, vz()) : potenz();
    const produkt = () => { let v = vz(); for (;;) { if (s[i] === '*') { i++; v *= vz(); } else if (s[i] === '/') { i++; v /= vz(); } else if (/[(XeLG]/.test(s[i] || '')) v *= potenz(); else return v; } };
    const summe = () => { let v = produkt(); while (s[i] === '+' || s[i] === '-') { const op = s[i++], w = produkt(); v = op === '+' ? v + w : v - w; } return v; };
    try { const v = summe(); return i === s.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }

  /* ---------- 3. Punkte und Antworten ----------
     Eine Frage ist KLEIN oder GROSS wert. Mit Tipp gibt es die Hälfte, die gekaufte Lösung kostet ihren Wert.
     Eine Entscheidung bringt 100 (sehr gut), 50 (brauchbar) oder 0, Abzug gibt es dort nie. */
  const KLEIN = 50, GROSS = 100, STUFEN = { gut: 100, brauchbar: 50, daneben: 0 };
  const punkteFrage = (wert, wie) => wie === 'allein' ? wert : wie === 'tipp' ? wert / 2 : -wert;
  /* Eine Antwort ist eine Zahl oder eine Liste (mehrere Felder). f.tol: erlaubte Abweichung, f.betrag: Vorzeichen egal */
  const liste = v => [].concat(v);
  /* f.antippen: Die Antwort ist eine Menge von Nummern, die Reihenfolge ist egal */
  const sortiert = L => [...L].sort((a, b) => a - b);
  function stimmt(f, v) {
    const [s, w] = [liste(f.soll), liste(v)].map(L => f.antippen ? sortiert(L) : L);
    return s.length === w.length && s.every((x, i) => w[i] != null && Math.abs((f.betrag ? Math.abs(w[i]) : w[i]) - x) <= (f.tol || 0) + EPS);
  }
  /* Angetippte Menge: wie viele zu viel sind und wie viele fehlen, aber nicht, welche. f.dinge: Einzahl und Mehrzahl */
  function rueckmeldungMenge(f, w) {
    const [ein, mehr] = f.dinge, s = liste(f.soll), zuviel = w.filter(x => !s.includes(x)).length, offen = s.filter(x => !w.includes(x)).length, n = k => `${k}${NB}${k === 1 ? ein : mehr}`;
    return [zuviel && `${n(zuviel)} ${zuviel === 1 ? 'passt' : 'passen'} nicht`, offen && `${zuviel ? offen : n(offen)} ${offen === 1 ? 'fehlt' : 'fehlen'} noch`].filter(Boolean).join(', ') + '.';
  }
  /* Rückmeldung ohne eigenen Text je Frage: falsches Vorzeichen, der Wert ist im Kapitel etwas anderes (f.bekannt), knapp daneben, sonst allgemein.
     Das Kapitel legt fest: nah(f, v, b), ab wann v als der bekannte Wert b gilt; knapp(f, v), Text oder ''; schreibe(v, f), wie der Wert im Satz steht. */
  function rueckmeldung(f, v, { nah, knapp, schreibe }) {
    if (f.antippen) return rueckmeldungMenge(f, liste(v));
    const s = liste(f.soll), w = liste(v), eine = w.length < 2, WORT = ['Keine', 'Eine', 'Zwei', 'Drei', 'Vier'];
    if (eine && stimmt(f, -w[0])) return 'Der Betrag stimmt. Prüfe das Vorzeichen.';
    const t = f.bekannt.map(b => ({ name: b.name, w: liste(b.wert) })).filter(b => b.w.length === w.length && b.w.every((x, i) => Math.abs(x - w[i]) <= nah(f, w[i], x) + EPS) && !stimmt(f, b.w))
      .sort((a, b) => Math.abs(a.w[0] - w[0]) - Math.abs(b.w[0] - w[0]))[0];
    if (t) return `${eine ? `${schreibe(w[0], f)} ist` : 'Das sind'} hier ${t.name}. Gefragt ist etwas anderes.`;
    if (eine) return knapp(f, w[0]) || 'Lies noch einmal, was gefragt ist, und prüfe deinen Ansatz.';
    /* mehrere Zahlen: wie viele stimmen, aber nicht, welche */
    const n = s.filter((x, i) => x === w[i]).length, alle = WORT[s.length].toLowerCase();
    return n ? `${WORT[n]} der ${alle} Zahlen ${n === 1 ? 'stimmt' : 'stimmen'}. Rechne alle ${alle} noch einmal nach.` : `Keine der ${alle} Zahlen stimmt. Prüfe deinen Ansatz.`;
  }

  return { EPS, NB, zufall, reihe, alleFaelle, fall, zahl, eur, pkt, und, ganz, tz, parse, rechne, KLEIN, GROSS, STUFEN, punkteFrage, liste, stimmt, rueckmeldung };
})();
