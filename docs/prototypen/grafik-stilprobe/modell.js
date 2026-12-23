'use strict';
/* Richtung C, Modellwerkstatt: alles räumlich von schräg oben, wie ein Miniaturmodell. Leute wie geknetete Figuren. */
(() => {
  const { TAU, hell, dunkel, wirr, lin, rad, kreis, zug, speicher, id } = Probe;

  /* ================= Avatare ================= */
  const LEUTE = {
    buch: { name: 'Buchhalterin', haut: '#f0bd95', haar: '#74452a', kleid: '#2fa39a', brille: true, lang: true },
    meister: { name: 'Meister', haut: '#c98a5e', haar: '#33241b', kleid: '#3a72bd', kappe: '#ef5a3c' },
  };
  function kopf(wer, laune = 'neutral') {
    const p = LEUTE[wer], g = id(), froh = laune === 'erfreut', sorge = laune === 'besorgt', neig = froh ? -4 : sorge ? 4 : 0;
    const kugel = (n, f, x = .34, y = .26) => `<radialGradient id="${g}${n}" cx="${x}" cy="${y}" r=".85"><stop offset="0" stop-color="${hell(f, .42)}"/><stop offset=".38" stop-color="${f}"/><stop offset="1" stop-color="${dunkel(f, .46)}"/></radialGradient>`;
    const auge = x => froh ? `<path d="M${x - 7} 98Q${x} 88 ${x + 7} 98" fill="none" stroke="#1d1512" stroke-width="4.6" stroke-linecap="round"/>` : `<g class="lid"><ellipse cx="${x + (sorge ? 1.5 : 0)}" cy="96" rx="${sorge ? 5.6 : 5.2}" ry="${sorge ? 7.8 : 7}" fill="#1d1512"/><circle cx="${x - 1.7 + (sorge ? 1.5 : 0)}" cy="92.8" r="2" fill="#fff"/><circle cx="${x + 2}" cy="99.5" r="1" fill="#fff" opacity=".6"/></g>`;
    const braue = (x, v) => { const [a, i] = froh ? [80, 78] : sorge ? [85, 76] : [82, 81.5]; return `<path d="M${x - 9 * v} ${a}Q${x} ${(a + i) / 2 - (sorge ? 0 : 4)} ${x + 8 * v} ${i}" fill="none" stroke="${dunkel(p.haar, .15)}" stroke-width="${p.kappe ? 6 : 4.6}" stroke-linecap="round"/>`; };
    const mund = froh ? `<path d="M84 117Q100 122 116 117Q114 136 100 136Q86 136 84 117Z" fill="#6d1f1d"/><path d="M90 131Q100 124 110 131Q106 136 100 136Q94 136 90 131Z" fill="#ef7f74"/><path d="M86 118.5Q100 123 114 118.5L113 123Q100 127 87 123Z" fill="#fff"/>` : `<path d="${sorge ? p.kappe ? 'M92 131Q100 125 108 131' : 'M91 127Q100 119 109 127' : p.kappe ? 'M91 126Q100 131 109 126' : 'M89 121Q100 128 111 121'}" fill="none" stroke="#6d2c22" stroke-width="4" stroke-linecap="round"/>`;
    const haarH = p.lang ? `<path d="M100 30C44 30 42 84 44 112Q46 142 62 148H138Q154 142 156 112C158 84 156 30 100 30Z" fill="url(#${g}h)"/>` : `<path d="M56 78Q52 110 66 118H134Q148 110 144 78Z" fill="url(#${g}h)"/>`;
    const haarV = p.lang ? `<path d="M122 42C84 22 50 50 52 96Q54 104 60 100Q96 92 116 62Q126 84 142 98Q150 102 149 90C148 60 138 46 122 42Z" fill="url(#${g}h)"/><path d="M68 66Q80 46 104 44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".28"/><path d="M62 92Q92 84 112 60" fill="none" stroke="${dunkel(p.haar, .4)}" stroke-width="2" opacity=".5"/>`
      : `<path d="M53 76C48 14 152 14 147 76Q100 62 53 76Z" fill="url(#${g}m)"/><path d="M100 30Q101 48 100 66M74 38Q66 52 66 70M126 38Q134 52 134 70" fill="none" stroke="${dunkel(p.kappe, .35)}" stroke-width="2" opacity=".5"/><path d="M68 56Q74 38 92 34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".4"/><ellipse cx="100" cy="84" rx="50" ry="9" fill="#2a130a" opacity=".35" filter="url(#${g}u)"/><path d="M46 78Q100 52 154 78Q158 92 144 88Q100 72 56 88Q42 92 46 78Z" fill="url(#${g}m)"/><circle cx="100" cy="52" r="9" fill="#ffd45c"/><path d="M95.5 48L100 57L104.5 48" fill="none" stroke="#8a4d10" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    const brille = p.brille ? `<g fill="none"><circle cx="82" cy="97" r="15" fill="#fff" fill-opacity=".16"/><circle cx="118" cy="97" r="15" fill="#fff" fill-opacity=".16"/><g stroke="#23405c" stroke-width="5"><circle cx="82" cy="97" r="15"/><circle cx="118" cy="97" r="15"/><path d="M97 95Q100 92 103 95M67 94L58 91M133 94L142 91"/></g><path d="M70 91A14.5 14.5 0 0 1 80 82.6M106 91A14.5 14.5 0 0 1 116 82.6" stroke="#a9cbe6" stroke-width="1.8" stroke-linecap="round"/></g>` : '';
    const leib = `<path d="M34 206C32 166 60 152 100 152C140 152 168 166 166 206Z" fill="url(#${g}k)"/>` + (p.lang ? `<path d="M80 154Q100 176 120 154L114 146H86Z" fill="#fff6e6"/><path d="M78 153Q100 184 122 153" fill="none" stroke="${dunkel(p.kleid, .3)}" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="184" r="4" fill="#ffd45c"/>` : `<path d="M70 156L72 206H128L130 156Q100 172 70 156Z" fill="#f3e6cf"/><path d="M66 155L74 184H126L134 155" fill="none" stroke="${dunkel(p.kleid, .12)}" stroke-width="9" stroke-linecap="round"/><path d="M70 182H130V206H70Z" fill="url(#${g}k)"/><circle cx="75" cy="184" r="5" fill="#ffd45c"/><circle cx="125" cy="184" r="5" fill="#ffd45c"/>`);
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}, ${laune}"><defs>${kugel('f', p.haut)}${kugel('h', p.haar)}${kugel('k', p.kleid, .3, .1)}${p.kappe ? kugel('m', p.kappe) : ''}<linearGradient id="${g}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6f6c"/><stop offset="1" stop-color="#58b8a4"/></linearGradient><filter id="${g}u" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="${g}r"><circle cx="100" cy="100" r="96"/></clipPath></defs>
      <circle cx="100" cy="100" r="96" fill="url(#${g}b)"/><g clip-path="url(#${g}r)"><ellipse cx="112" cy="188" rx="86" ry="16" fill="#0b3c3c" opacity=".5" filter="url(#${g}u)"/><g transform="rotate(${neig} 100 160)">${haarH}</g>${leib}<ellipse cx="102" cy="152" rx="30" ry="9" fill="#1a1010" opacity=".42" filter="url(#${g}u)"/>
      <g transform="rotate(${neig} 100 160)"><circle cx="54" cy="100" r="10" fill="url(#${g}f)"/><circle cx="146" cy="100" r="10" fill="url(#${g}f)"/><path d="M54 92C54 44 146 44 146 92C146 128 130 147 100 147C70 147 54 128 54 92Z" fill="url(#${g}f)"/><ellipse cx="70" cy="114" rx="10" ry="7" fill="#ee5f4a" opacity="${froh ? .42 : sorge ? .12 : .26}"/><ellipse cx="130" cy="114" rx="10" ry="7" fill="#ee5f4a" opacity="${froh ? .36 : sorge ? .1 : .2}"/>
      ${auge(82)}${auge(118)}${braue(82, 1)}${braue(118, -1)}<ellipse cx="102" cy="112" rx="8" ry="4" fill="${dunkel(p.haut, .5)}" opacity=".35" filter="url(#${g}u)"/><circle cx="100" cy="108" r="7" fill="url(#${g}f)"/>${p.kappe ? `<path d="M78 ${froh ? 117 : 120}Q86 109 100 114Q114 109 122 ${froh ? 117 : 120}Q110 123 100 118.5Q90 123 78 ${froh ? 117 : 120}Z" fill="url(#${g}h)"/>` : ''}${mund}${haarV}${brille}</g></g><circle cx="100" cy="100" r="95" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3"/></svg>`;
  }

  /* ================= Räumliches Zeichnen =================
     x läuft nach rechts vorn, y nach links vorn, z nach oben. R(c, X, Y, u): Nullpunkt auf dem Bildschirm und Größe einer Einheit */
  function R(c, X, Y, u) {
    const p = (x, y, z) => [X + (x - y) * .87 * u, Y + (x + y) * .4 * u - z * .94 * u];
    const fl = (f, ...P) => { c.fillStyle = f; zug(c, ...P.map(q => p(...q))); c.closePath(); c.fill(); };
    const li = (b, f, ...P) => { c.lineWidth = b * u; c.strokeStyle = f; zug(c, ...P.map(q => p(...q))); c.stroke(); };
    /* Quader ab Ecke (x, y, z) mit den Maßen a, b, h; oben hell, vorn rechts dunkel */
    const qu = (x, y, z, a, b, h, f, fo, fr) => { fl(f, [x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h]); fl(fr || dunkel(f, .28), [x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h]); fl(fo || hell(f, .3), [x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h]); };
    /* Kreis in der Wand (Ebene längs x) oder liegend */
    const kr = (x, y, z, r, f, liegt) => { c.fillStyle = f; c.beginPath(); for (let k = 0; k < 30; k++) { const w = k * TAU / 30, q = liegt ? p(x + r * Math.cos(w), y + r * Math.sin(w), z) : p(x + r * Math.cos(w), y, z + r * Math.sin(w)); k ? c.lineTo(...q) : c.moveTo(...q); } c.closePath(); c.fill(); };
    const ku = (x, y, z, r, f) => { const [a, b] = p(x, y, z); c.fillStyle = rad(c, a - r * u * .35, b - r * u * .4, r * u * 1.5, [0, hell(f, .5)], [.4, f], [1, dunkel(f, .45)]); kreis(c, a, b, r * u); c.fill(); };
    const saeule = (x, y, z, r, h, f, fo) => { const [a, b] = p(x, y, z), [, d] = p(x, y, z + h), rx = r * 1.23 * u, ry = r * .566 * u; c.fillStyle = lin(c, a - rx, 0, a + rx, 0, [0, hell(f, .2)], [.4, f], [1, dunkel(f, .4)]); c.beginPath(); c.ellipse(a, b, rx, ry, 0, 0, Math.PI); c.lineTo(a - rx, d); c.ellipse(a, d, rx, ry, 0, Math.PI, 0, true); c.closePath(); c.fill(); c.fillStyle = fo || hell(f, .35); c.beginPath(); c.ellipse(a, d, rx, ry, 0, 0, TAU); c.fill(); };
    const schatten = (x, y, rx, ry, a) => { const [A, B] = p(x, y, 0); c.save(); c.transform(.87 * u, .4 * u, -.87 * u, .4 * u, A, B); c.scale(rx, ry); c.fillStyle = rad(c, 0, 0, 1, [0, `rgba(4,28,32,${a})`], [.6, `rgba(4,28,32,${a * .6})`], [1, 'rgba(4,28,32,0)']); kreis(c, 0, 0, 1); c.fill(); c.restore(); };
    return { p, fl, li, qu, kr, ku, saeule, schatten, c, u };
  }
  const G = { gelb: '#ffc93c', rot: '#ef5a3c', holz: '#d9a062', gruen: '#5fb84d', weiss: '#f4f1ea', stahl: '#b9c6cc', gummi: '#2b3238', blau: '#3a72bd' };
  function laufrad(q, x, y, r, w) {
    for (let k = 0; k < 5; k++) q.kr(x, y + k * .035, r, r, k < 4 ? '#171c20' : G.gummi); const Y = y + .145; q.kr(x, Y, r, r * .72, '#dfe6e8'); q.kr(x, Y, r, r * .6, '#6f7d84');
    q.c.lineCap = 'round'; for (let k = 0; k < 5; k++) { const a = w + k * TAU / 5; q.li(.055, '#eef3f4', [x, Y, r], [x + r * .64 * Math.cos(a), Y, r + r * .64 * Math.sin(a)]); } q.kr(x, Y, r, r * .2, G.gelb);
  }
  /* Anhänger um (x, y) auf Höhe z; Länge 2,2. teile: 0 nur Rahmen, 1 mit Rädern, 2 fertig */
  function wagen(q, x, y, art, w = 0, teile = 2, z = 0) {
    const c = q.c, h = .34, o = R(c, ...q.p(x, y, z), q.u); c.lineCap = c.lineJoin = 'round';
    if (!z) o.schatten(0, 0, 1.45, .95, .5);
    if (teile) laufrad(o, 0, -.62, .34, w);
    o.li(.1, '#8fa0a8', [.9, 0, h], [1.5, 0, h], [1.75, 0, h + .14]); o.ku(1.76, 0, h + .16, .085, G.stahl);
    if (art === 'frosch' && teile > 1) {
      const N = 14, br = t => .56 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 3.2)), .5), oben = t => .98 + .1 * t * t, unten = t => .24 + .5 * Math.pow(Math.abs(t), 4), X = t => t * 1.15, T = k => -1 + 2 * k / N;
      const rand = [...Array(N + 1).keys()].map(k => T(k)), ring = f => [...rand.map(t => [X(t), br(t), oben(t) + f]), ...rand.slice().reverse().map(t => [X(t), -br(t), oben(t) + f])];
      for (let k = 0; k < N; k++) { const a = T(k), b = T(k + 1), m = (a + b) / 2, f = m < .3 ? hell(G.gruen, .16 * (1 - Math.abs(m + .3))) : dunkel(G.gruen, (m - .3) * .55), q1 = t => [X(t), br(t), oben(t)], q2 = t => [X(t) * .97, br(t) * .97, .56 + .26 * t * t], q3 = t => [X(t) * .84, br(t) * .66, unten(t)]; o.fl(f, q1(a), q1(b), q2(b), q2(a)); o.fl(dunkel(f, .22), q2(a), q2(b), q3(b), q3(a)); }
      o.fl('#235c33', ...ring(0)); o.fl('#9fdd80', ...ring(.05)); o.fl('#2c6b3b', ...ring(.05).map(([a, b, d]) => [a * .9, b * .8, d])); o.qu(-.55, -.4, .92, .3, .8, .06, G.holz);
      o.li(.075, '#c98744', [-1, .12, 1.06], [.15, -.3, 1.36]); { const [a, b] = o.p(-1.12, .17, 1.03); c.fillStyle = G.gelb; c.beginPath(); c.ellipse(a, b, .25 * q.u, .13 * q.u, -.05, 0, TAU); c.fill(); }
      [[-.24, 1], [.24, 1]].forEach(([d]) => { o.ku(.72, d, 1.23, .22, G.gruen); const [a, b] = o.p(.86, d + .07, 1.26); c.fillStyle = '#fffdf2'; kreis(c, a, b, .135 * q.u); c.fill(); c.fillStyle = '#1b1712'; kreis(c, a + .03 * q.u, b + .01 * q.u, .078 * q.u); c.fill(); c.fillStyle = '#fff'; kreis(c, a, b - .03 * q.u, .028 * q.u); c.fill(); });
      { const [a, b] = o.p(.7, 0, 1.42), k = .3 * q.u, K = (f, ...P) => { c.fillStyle = f; zug(c, ...P.map(([m, n]) => [a + m * k, b + n * k])); c.closePath(); c.fill(); }; K('#ffce45', [-.75, .1], [-.95, -1], [-.4, -.5], [0, -1.3], [.4, -.5], [.95, -1], [.75, .1], [0, .32]); K('#d9921c', [0, -1.3], [.4, -.5], [.95, -1], [.75, .1], [0, .32]); c.fillStyle = G.rot; kreis(c, a, b - .1 * k, .16 * k); c.fill(); }
      { c.lineWidth = .045 * q.u; c.strokeStyle = '#1d4a29'; c.beginPath(); const [a, b] = o.p(.45, .56, .76), [d, e] = o.p(1.08, .3, .8), [m, n] = o.p(.9, .62, .52); c.moveTo(a, b); c.quadraticCurveTo(m, n, d, e); c.stroke(); }
    } else {
      const f = teile > 1 && art !== 'rohbau' ? G.gelb : '#8fa0a8';
      if (art === 'rohbau' || teile < 2) { [-.5, .42].forEach(d => o.qu(-1, d, h, 2, .09, .1, f)); [-1, -.05, .92].forEach(d => o.qu(d, -.5, h, .09, 1, .1, f));
        if (teile > 1) { [[-1, -.5], [.92, -.5], [-1, .42], [.92, .42]].forEach(([a, b]) => o.qu(a, b, h + .1, .08, .08, .75, f)); [-.5, .42].forEach(d => o.qu(-1, d, h + .85, 2, .08, .08, f)); [-1, .92].forEach(d => o.qu(d, -.5, h + .85, .08, 1, .08, f)); o.qu(.2, -.1, h + .1, .5, .3, .2, G.rot); } }
      else {
        o.qu(-1.05, -.55, h, 2.1, 1.1, .16, G.gelb); for (let k = 1; k < 8; k++) o.li(.014, 'rgba(120,70,10,.45)', [-1.05 + k * .2625, -.55, h + .16], [-1.05 + k * .2625, .55, h + .16]);
        if (art === 'packesel') { const Z = h + .16; o.qu(-.72, -.45, Z, .95, .88, 1.08, G.weiss, '#ffffff', '#c3c5c3'); o.fl('#d7dad8', [-.72, .43, Z + .88], [.23, .43, Z + .88], [.23, .43, Z + .9], [-.72, .43, Z + .9]); o.fl('#4a6b7c', [-.65, .43, Z + .94], [-.35, .43, Z + .94], [-.35, .43, Z + 1.03], [-.65, .43, Z + 1.03]); o.kr(.08, .43, Z + .98, .055, G.rot);
          o.kr(-.245, .43, Z + .44, .33, '#a9b4b8'); o.kr(-.245, .43, Z + .44, .27, '#23566e'); o.kr(-.245, .43, Z + .4, .2, '#62a9c4'); c.globalAlpha = .7; o.fl('#ffffff', [-.4, .43, Z + .55], [-.3, .43, Z + .64], [-.22, .43, Z + .64], [-.38, .43, Z + .48]); c.globalAlpha = 1;
          o.fl(G.rot, [-.05, .435, Z], [.05, .435, Z], [.05, .435, Z + 1.08], [-.05, .435, Z + 1.08]); o.fl('#ff8a6c', [-.05, -.45, Z + 1.085], [.05, -.45, Z + 1.085], [.05, .43, Z + 1.085], [-.05, .43, Z + 1.085]); o.qu(.42, -.32, Z, .5, .62, .44, G.holz); o.fl('#f3dcae', [.62, -.32, Z + .445], [.72, -.32, Z + .445], [.72, .3, Z + .445], [.62, .3, Z + .445]); }
        else for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) { const Y = -.36 + r * .12 + k * .24, Z = h + .28 + r * .2; { const [a0, b0] = o.p(-.95, Y, Z), [a1, b1] = o.p(.95, Y, Z); c.lineCap = 'butt'; c.lineWidth = .23 * q.u; c.strokeStyle = lin(c, a0 + 4, b0 - 5, a0 - 4, b0 + 5, [0, '#f5f9fa'], [.5, '#a5b4bb'], [1, '#71828a']); zug(c, [a0, b0], [a1, b1]); c.stroke(); c.fillStyle = '#d5dee1'; c.beginPath(); c.ellipse(a1, b1, .09 * q.u, .115 * q.u, .3, 0, TAU); c.fill(); c.fillStyle = '#33454d'; c.beginPath(); c.ellipse(a1, b1, .05 * q.u, .07 * q.u, .3, 0, TAU); c.fill(); } }
      }
    }
    if (teile) laufrad(o, 0, .5, .34, w);
  }
  const MASS = 26;   /* Länge des Anhängers wie bei den anderen Richtungen, etwa 60·s */
  function anhaenger(c, x, y, s, art, w = 0) { c.save(); c.translate(x, y); c.scale(s, s); wagen(R(c, 0, -9, MASS), 0, 0, art, -w); c.restore(); }
  function karte(c, W, H, art) {
    c.fillStyle = rad(c, W / 2, H * .4, W * .7, [0, '#3f9f96'], [1, '#17595b']); c.fillRect(0, 0, W, H); const u = Math.min(H * .33, W * .225), q = R(c, W / 2, H * .7, u);
    c.fillStyle = 'rgba(5,40,44,.45)'; c.beginPath(); c.ellipse(W / 2 + 8, H * .77, u * 2.25, u * .98, 0, 0, TAU); c.fill(); q.saeule(0, 0, -.14, 1.68, .14, '#f1e3c6', '#fdf4df'); wagen(q, 0, 0, art, .3);
  }

  /* ================= Startseite: aufgeschnittene Werkstatt mit laufendem Band ================= */
  const LA = 11, LB = 6.2, WH = 2.3, ort = (c, W, H) => R(c, W * .7, H * .147, H * .0475), band = { a: 2.9, b: 4.5, h: .34 };
  function figur(q, x, y, f, haut, kopfbedeckung, t, z = 0) {
    const o = R(q.c, ...q.p(x, y, z), q.u), d = Math.abs(Math.sin(t)) * .05; if (!z) o.schatten(.05, .05, .42, .42, .45);
    o.saeule(0, 0, 0, .19, .34, '#26343d'); o.saeule(0, 0, .3 + d, .23, .46, f); o.ku(0, 0, .8 + d, .215, f); o.ku(0, 0, 1.06 + d, .235, haut); const [a, b] = o.p(0, 0, 1.1 + d), u = q.u;
    q.c.fillStyle = kopfbedeckung; q.c.beginPath(); q.c.arc(a, b, .245 * u, Math.PI * .97, Math.PI * 2.03); q.c.fill(); q.c.fillStyle = dunkel(kopfbedeckung, .25); q.c.beginPath(); q.c.ellipse(a + .06 * u, b, .25 * u, .06 * u, .1, 0, TAU); q.c.fill();
  }
  const fest = speicher((c, W, H) => {
    c.fillStyle = lin(c, 0, 0, W * .5, H, [0, '#0d4348'], [.6, '#19686a'], [1, '#0f4d52']); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, W * .74, H * .22, W * .4, [0, 'rgba(150,232,205,.5)'], [1, 'rgba(150,232,205,0)']); c.fillRect(0, 0, W, H);
    const q = ort(c, W, H); c.save(); c.filter = 'blur(14px)'; q.fl('rgba(3,34,40,.6)', [.6, .6, -1.2], [LA + .6, .6, -1.2], [LA + .6, LB + .6, -1.2], [.6, LB + .6, -1.2]); c.restore();
    q.qu(-.2, -.2, -.42, LA + .4, LB + .4, .42, '#cbb58c', '#f0e0bd', '#a08a62');
    for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) q.fl('rgba(190,160,105,.22)', [i, j, .001], [i + 1, j, .001], [i + 1, j + 1, .001], [i, j + 1, .001]);
    /* Wände: innen, dann die Schnittkanten */
    q.fl('#f7d9a0', [0, 0, 0], [LA, 0, 0], [LA, 0, WH], [0, 0, WH]); q.fl('#e6b978', [0, 0, 0], [0, LB, 0], [0, LB, WH], [0, 0, WH]); q.fl('#2f8a86', [0, 0, 0], [LA, 0, 0], [LA, 0, .6], [0, 0, .6]); q.fl('#24716f', [0, 0, 0], [0, LB, 0], [0, LB, .6], [0, 0, .6]);
    q.fl('#fff3d6', [-.2, -.2, WH], [LA, -.2, WH], [LA, 0, WH], [0, 0, WH], [0, LB, WH], [-.2, LB, WH]); q.fl('#c9a469', [LA, -.2, 0], [LA, 0, 0], [LA, 0, WH], [LA, -.2, WH]); q.fl('#d9b478', [-.2, LB, 0], [0, LB, 0], [0, LB, WH], [-.2, LB, WH]);
    /* Fenster mit Licht auf dem Boden */
    [6.3, 8, 9.7].forEach(x => { q.fl('#ffffff', [x - .62, 0, .95], [x + .62, 0, .95], [x + .62, 0, 1.95], [x - .62, 0, 1.95]); q.fl('#a7e3ee', [x - .54, 0, 1.03], [x + .54, 0, 1.03], [x + .54, 0, 1.87], [x - .54, 0, 1.87]); q.fl('rgba(255,255,255,.55)', [x - .3, 0, 1.03], [x, 0, 1.03], [x + .3, 0, 1.87], [x, 0, 1.87]); q.li(.07, '#fff', [x, 0, 1.03], [x, 0, 1.87]); q.fl('rgba(255,250,215,.5)', [x - .5, .5, .002], [x + .5, .5, .002], [x + 1.2, 2.3, .002], [x + .2, 2.3, .002]); });
    /* Schriftzug auf der Rückwand, in der Wandebene */
    { const [a, b] = q.p(1.15, 0, 1.22), u = q.u; c.save(); c.transform(.87, .4, 0, .94, a, b); c.fillStyle = '#123f45'; c.beginPath(); c.roundRect(-.25 * u, -.72 * u, 4.2 * u, 1 * u, .12 * u); c.fill(); c.font = `800 ${.8 * u}px Bahnschrift, "Arial Narrow", system-ui`; c.fillStyle = '#fff6e0'; c.fillText('VELO', 0, .1 * u); const m = c.measureText('VELO').width; c.fillStyle = G.gelb; c.fillText('TEC', m + .03 * u, .1 * u); c.restore(); }
    /* Regal an der linken Wand */
    q.schatten(.5, 1.5, .9, 1.5, .3); [.1, .8, 1.5].forEach(z => q.qu(.02, .5, z, .55, 2, .07, '#9a6b3e')); [[.6, .17, .5, G.rot], [1.25, .17, .6, G.blau], [2, .17, .4, G.gelb], [.6, .87, .7, G.holz], [1.5, .87, .45, G.gruen], [2.05, .87, .35, G.weiss], [.7, 1.57, .5, G.stahl], [1.4, 1.57, .8, G.rot]].forEach(([y, z, b, f]) => q.qu(.08, y, z, .4, b, .4, f));
    /* Werkbank unter dem Schriftzug, Schreibtisch unter den Fenstern */
    q.schatten(3, .7, 1.5, .7, .35); [[1.8, .2], [3.9, .2], [1.8, .95], [3.9, .95]].forEach(([a, b]) => q.qu(a, b, 0, .1, .1, .75, '#7a5230')); q.qu(1.7, .12, .75, 2.4, 1, .1, G.holz); q.qu(2, .3, .85, .5, .4, .24, G.rot); q.saeule(3, .5, .85, .12, .22, G.stahl); q.saeule(3.4, .45, .85, .1, .3, G.gelb); q.qu(3.65, .5, .85, .3, .3, .12, G.blau);
    q.schatten(6.4, .8, 1.2, .7, .35); [[5.6, .2], [7.2, .2], [5.6, .95], [7.2, .95]].forEach(([a, b]) => q.qu(a, b, 0, .08, .08, .7, '#d8d4ca')); q.qu(5.5, .12, .7, 1.85, 1, .08, '#fbf7ee'); q.qu(6.1, .3, .78, .7, .06, .46, '#33454d'); q.fl('#8ff0d0', [6.15, .361, .83], [6.75, .361, .83], [6.75, .361, 1.19], [6.15, .361, 1.19]); q.qu(6.95, .35, .78, .25, .35, .16, G.rot); q.saeule(5.75, .5, .78, .08, .14, G.gelb); q.schatten(8.7, .5, .9, .5, .3); q.qu(8.1, .1, 0, 1.1, .55, .75, G.blau); q.li(.03, 'rgba(255,255,255,.5)', [8.65, .65, .05], [8.65, .65, .7]); q.qu(8.25, .2, .75, .4, .3, .2, G.holz);
    q.saeule(10.3, .7, 0, .26, .4, '#c9683f'); [[0, .75, .3], [-.14, .62, .22], [.14, .65, .22]].forEach(([d, z, r]) => q.ku(10.3 + d, .7 + d, z, r, '#3f9b53'));
    /* Band */
    q.schatten(LA / 2, (band.a + band.b) / 2 + .3, 5.6, 1.3, .35); q.qu(.5, band.a, 0, 10, band.b - band.a, band.h, '#3f5560', '#26343d', '#2c3e47'); q.fl(G.gelb, [.5, band.b, band.h - .1], [10.5, band.b, band.h - .1], [10.5, band.b, band.h], [.5, band.b, band.h]);
  });
  const vorn = speicher((c, W, H) => { const q = ort(c, W, H);
    [[1.2, 5.2, .8, .7, .6, G.holz], [1.25, 5.25, .5, .5, .5, '#e6b678', .6], [2.3, 5.3, .6, .6, .5, G.holz]].forEach(([x, y, a, b, h, f, z = 0]) => { if (!z) q.schatten(x + a / 2, y + b / 2, a, b, .4); q.qu(x, y, z, a, b, h, f); });
    q.schatten(8.7, 5.5, .8, .6, .4); [0, .22, .44].forEach(z => { q.saeule(8.7, 5.45, z, .4, .2, G.gummi, '#4a565d'); q.saeule(8.7, 5.45, z + .19, .2, .012, '#8fa0a8'); });
  });
  function bogen(q, x, f, teil) { const a = band.a - .22, b = band.b + .04, z = 2.15; if (!teil) return q.qu(x - .15, a, 0, .3, .18, z, f); q.qu(x - .15, b, 0, .3, .18, z, f); q.qu(x - .2, a - .04, z, .4, b - a + .28, .3, f); }
  function szene(c, W, H, t) {
    fest(c, W, H); const q = ort(c, W, H), mitte = (band.a + band.b) / 2, u = q.u;
    figur(q, 6.35, 1.6, '#2fa39a', '#f0bd95', '#74452a', t * 1.5); figur(q, 3.1, 1.75, '#8a5fa8', '#8a5a3c', '#1f1815', t * 1.9 + 1);
    /* Rollen des Bandes */
    c.lineWidth = .04 * u; c.strokeStyle = 'rgba(160,190,200,.35)'; c.beginPath(); for (let k = 0; k < 20; k++) { const x = .5 + ((k * .5 + t * .42) % 10); c.moveTo(...q.p(x, band.a, band.h)); c.lineTo(...q.p(x, band.b, band.h)); } c.stroke();
    const eingang = 1.5, ausgang = 9.35, B = [4, 6.9], ab = 3.15, n = 4, L = n * ab, dinge = [];
    q.qu(.35, band.a - .15, band.h, eingang - .35, band.b - band.a + .3, 1.75, '#2f8a86', '#4db3a8', '#1a5456'); q.fl('#0c2c31', [eingang, band.a + .1, band.h], [eingang, band.b - .1, band.h], [eingang, band.b - .1, band.h + 1.5], [eingang, band.a + .1, band.h + 1.5]);
    for (let k = 0; k < n; k++) { const x = -.9 + (t * .42 + k * ab) % L; if (x < ausgang + 1.15) dinge.push([x, () => { const teile = x < B[0] ? 0 : x < B[1] ? 1 : 2; c.save(); if (x < eingang + 1.3) { const o = band.h + 1.5, y0 = band.a + .1, y1 = band.b - .1; zug(c, ...[[eingang, y1, band.h], [eingang, y1, o], [eingang, y0, o], [14, y0, o], [14, y0, band.h], [14, y1, band.h]].map(p => q.p(...p))); c.clip(); } if (x > ausgang - 1.8) { const o = 2.6, xe = ausgang + 1.4, y0 = band.a - .15, y1 = band.b + .15; zug(c, ...[[0, y1, band.h], [0, y1, o], [0, y0, o], [xe, y0, o], [xe, y0, band.h], [xe, y1, band.h]].map(p => q.p(...p))); c.clip(); } const ruck = Math.min(...B.map(b => Math.abs(x - b))) < .12 ? -.03 : 0; wagen(q, x, mitte, k % 2 ? 'packesel' : 'frosch', -t * 1.2, teile, band.h + .02 + ruck); c.restore(); }]); }
    B.forEach((b, i) => { const f = i ? G.gelb : G.rot; dinge.push([b, () => { bogen(q, b, f); const z = 1.5 + .45 * Math.abs(Math.sin(t * .42 * Math.PI / ab + (i ? .5 : 0))); q.qu(b - .1, mitte - .1, z, .2, .2, 2.15 - z, G.stahl); q.qu(b - .22, mitte - .35, z - .12, .44, .7, .14, '#5d7079'); bogen(q, b, f, 1); const [X, Y] = q.p(b + .2, mitte, 2.3); c.fillStyle = Math.sin(t * 4 + i) > 0 ? '#c8ffd8' : '#4b8f6a'; kreis(c, X, Y, .08 * u); c.fill(); }]); });
    dinge.push([ausgang + 1.6, () => { q.qu(ausgang, band.a - .15, band.h, 1.4, band.b - band.a + .3, 1.75, '#ef5a3c', '#ff8a68', '#a83823'); q.fl('#5d1a10', [ausgang + 1.4, band.a + .1, band.h], [ausgang + 1.4, band.b - .1, band.h], [ausgang + 1.4, band.b - .1, band.h + 1.45], [ausgang + 1.4, band.a + .1, band.h + 1.45]); const [a, b] = q.p(ausgang + .16, band.b + .15, band.h + .72); c.save(); c.transform(.87, .4, 0, .94, a, b); c.font = `800 ${.32 * u}px Bahnschrift, "Arial Narrow", system-ui`; c.fillStyle = '#fff2e2'; c.fillText('VERSAND', 0, 0); c.restore(); }]);
    dinge.sort((a, b) => a[0] - b[0]).forEach(d => d[1]());
    /* Funken an der ersten Station */
    { const nah = Math.min(...[...Array(n).keys()].map(k => Math.abs(-.9 + (t * .42 + k * ab) % L - B[0]))); if (nah < .8) for (let k = 0; k < 14; k++) { const v = (t * 2.4 + wirr(k)) % 1, [a, b] = q.p(B[0] + .3, band.b, band.h + .35), w = -2.8 + wirr(k + 7) * 2.5; c.fillStyle = `rgba(255,${190 + (k % 3) * 25},90,${(1 - v).toFixed(2)})`; c.fillRect(a + Math.cos(w) * v * 34, b + Math.sin(w) * v * 26 + v * v * 26, 2.4, 2.4); } }
    figur(q, 5.3, 5.3, G.blau, '#c98a5e', G.rot, t * 1.7); vorn(c, W, H);
  }
  const spur = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a686a'], [1, '#48a196']); c.fillRect(0, 0, W, H); };
  Probe.stile.push({ key: 'c', name: 'Modellwerkstatt', kurz: 'Räumlich von schräg oben wie ein Miniaturmodell: In der aufgeschnittenen Werkstatt läuft das Band, die Anhänger bekommen Räder und Aufbau. Die Leute sind geknetete Figuren.', kopf, anhaenger, karte, szene, spur, dreh: -1 });
})();
