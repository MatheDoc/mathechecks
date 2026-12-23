'use strict';
/* Richtung B, Plakat: heller Tag, wenige satte Farben, harte Schattenkanten, keine Umrisse. */
(() => {
  const { TAU, wirr, kreis, zug, speicher, gespann, id } = Probe;
  const F = { creme: '#f8ebcf', papier: '#fffaf0', tomate: '#e4472c', ziegel: '#b32f1d', petrol: '#12454f', tief: '#0b2f38', senf: '#f3ae2b', ocker: '#cf8416', see: '#7fc1b8', seetief: '#4c9a94', tinte: '#152832' };
  const flaeche = (c, f, ...p) => { c.fillStyle = f; zug(c, ...p); c.closePath(); c.fill(); };
  const kasten = (c, f, x, y, b, h, r = 0) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, b, h, r); c.fill(); };
  const scheibe = (c, f, x, y, r) => { c.fillStyle = f; kreis(c, x, y, r); c.fill(); };

  /* ================= Avatare: Licht von links, die Nase trennt Licht und Schatten ================= */
  const LEUTE = {
    buch: { name: 'Buchhalterin', haut: '#f0b98c', schatten: '#cf8458', haar: '#6a3720', haarS: '#47200f', kleid: '#2f8f8a', kleidS: '#1c6666', feld: F.senf, feldS: '#e09a1a', brille: true, lang: true },
    meister: { name: 'Meister', haut: '#cf8a5b', schatten: '#a05e37', haar: '#2a1b14', haarS: '#170d08', kleid: '#2c5f9e', kleidS: '#1c4377', feld: F.see, feldS: '#69b0a7', kappe: true },
  };
  const LAUNE = { neutral: { b: [77, 77, 73], auge: 6, neig: 0 }, erfreut: { b: [74, 73, 65], auge: 4.4, neig: -4 }, besorgt: { b: [80, 69, 72], auge: 7, neig: 4 } };
  function kopf(wer, laune = 'neutral') {
    const p = LEUTE[wer], l = LAUNE[laune], g = id(), K = 'M64 82C64 38 136 38 136 82L134 106Q131 130 112 143Q100 150 88 143Q69 130 66 106Z';
    const braue = (x, v) => `<path d="M${x - 12 * v} ${l.b[0]}Q${x} ${l.b[2]} ${x + 9 * v} ${l.b[1]}" fill="none" stroke="${p.haarS}" stroke-width="${p.kappe ? 6 : 4}" stroke-linecap="round"/>`;
    const auge = x => laune === 'erfreut' ? `<path d="M${x - 8} 93Q${x} 83 ${x + 8} 93" fill="none" stroke="${F.tinte}" stroke-width="4.4" stroke-linecap="round"/>`
      : `<g class="lid"><ellipse cx="${x}" cy="91" rx="8.5" ry="${l.auge}" fill="${F.papier}"/><circle cx="${x + (laune === 'besorgt' ? 2 : 0)}" cy="${laune === 'besorgt' ? 92.5 : 91}" r="4.6" fill="${F.tinte}"/><path d="M${x - 10} ${92 - l.auge * .5}Q${x} ${88.5 - l.auge} ${x + 10} ${92 - l.auge * .5}" fill="none" stroke="${F.tinte}" stroke-width="3.2" stroke-linecap="round"/></g>`;
    const mund = { neutral: `<path d="${p.kappe ? 'M91 129Q100 132 109 128' : 'M88 125Q100 129 113 124'}" fill="none" stroke="${p.kappe ? '#6b2a1c' : F.ziegel}" stroke-width="4.4" stroke-linecap="round"/>`, erfreut: `<path d="M82 118Q100 124 118 117Q115 139 100 139Q85 139 82 118Z" fill="#6b1a14"/><path d="M84 119.5Q100 124.5 116.5 118.5Q116 125 113 127Q100 130 87 127Q84.5 124 84 119.5Z" fill="${F.papier}"/>`, besorgt: `<path d="${p.kappe ? 'M90 134Q100 126 110 133' : 'M88 130Q100 120 113 128'}" fill="none" stroke="${p.kappe ? '#6b2a1c' : F.ziegel}" stroke-width="4.4" stroke-linecap="round"/>` }[laune];
    const leib = p.lang ? `<path d="M22 204Q24 160 80 152L100 172L120 152Q176 160 178 204Z" fill="${p.kleid}"/><path d="M100 172L120 152Q176 160 178 204H100Z" fill="${p.kleidS}"/><path d="M80 152L100 196L120 152L114 146H86Z" fill="${F.papier}"/><path d="M80 152L68 166L88 178L100 198L112 178L132 166L120 152L100 190Z" fill="${F.tief}"/>`
      : `<path d="M14 204Q18 162 78 151H122Q182 162 186 204Z" fill="${F.creme}"/><path d="M100 151H122Q182 162 186 204H100Z" fill="#dcc9a2"/><path d="M14 204Q18 164 58 155L72 204ZM186 204Q182 164 142 155L128 204Z" fill="${p.kleid}"/><path d="M186 204Q182 164 142 155L128 204Z" fill="${p.kleidS}"/><path d="M62 154H74L82 204H70ZM138 154H126L118 204H130Z" fill="${p.kleidS}"/><path d="M70 180H130V204H70Z" fill="${p.kleid}"/><path d="M100 180H130V204H100Z" fill="${p.kleidS}"/><circle cx="76" cy="184" r="4.5" fill="${F.senf}"/><circle cx="124" cy="184" r="4.5" fill="${F.senf}"/>`;
    const hinten = p.lang ? `<path d="M100 24C46 22 44 76 48 104Q50 132 42 156H158Q150 132 152 104C156 76 154 22 100 24Z" fill="${p.haar}"/><path d="M100 24V156H158Q150 132 152 104C156 76 154 22 100 24Z" fill="${p.haarS}"/>` : '';
    const vorn = p.lang ? `<path d="M116 34C80 30 58 50 56 100Q56 122 52 142Q70 122 69 90Q100 82 116 48Q124 78 133 92Q132 122 148 142Q144 122 144 100C146 60 136 40 116 34Z" fill="${p.haar}"/><path d="M116 48Q124 78 133 92Q132 122 148 142Q144 122 144 100C146 60 136 40 116 34Z" fill="${p.haarS}"/>`
      : `<path d="M62 72L64 108L73 94V72ZM138 72L136 108L127 94V72Z" fill="${p.haar}"/><path d="M58 72C54 14 146 14 142 72Q100 58 58 72Z" fill="${F.tomate}"/><path d="M104 28.5C132 30 144 46 142 72Q124 64 104 62.5Z" fill="${F.ziegel}"/><path d="M52 76Q100 46 148 76Q150 86 140 84Q100 66 60 84Q50 86 52 76Z" fill="${F.tief}"/><path d="M90 36H97L101 47L105 36H112L104.5 55H97.5Z" fill="${F.senf}"/>`;
    const brille = p.brille ? `<g fill="none" stroke="${F.tief}" stroke-width="4.2"><circle cx="82" cy="92" r="14.5"/><circle cx="118" cy="92" r="14.5"/><path d="M96.5 90Q100 87 103.5 90M67.5 90L63 88M132.5 90L137 88"/></g>` : '';
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}, ${laune}"><defs><clipPath id="${g}t"><path d="M8 0H192V172Q192 196 168 196H32Q8 196 8 172Z"/></clipPath><clipPath id="${g}k"><path d="${K}"/></clipPath></defs>
      <rect x="8" y="38" width="184" height="158" rx="24" fill="${p.feld}"/><g clip-path="url(#${g}t)"><path d="M8 196L192 60V196Z" fill="${p.feldS}"/><g transform="rotate(${l.neig} 100 150)">${hinten}</g><path d="M82 128H118V154L100 174L82 154Z" fill="${p.schatten}"/>${leib}
      <g transform="rotate(${l.neig} 100 150)"><path d="M66 88Q54 86 57 99Q60 111 69 108ZM134 88Q146 86 143 99Q140 111 131 108Z" fill="${p.schatten}"/><path d="${K}" fill="${p.haut}"/><path clip-path="url(#${g}k)" d="M102 30L104 84L114 111Q108 117 100 115L104 124L101 150H150V30Z" fill="${p.schatten}"/>
      ${p.lang ? `<circle cx="78" cy="112" r="7" fill="${F.tomate}" opacity=".28"/>` : ''}${auge(82)}${auge(118)}${braue(82, 1)}${braue(118, -1)}${mund}${p.kappe ? `<path d="M80 ${laune === 'erfreut' ? 119 : 122}Q88 111 100 115Q112 111 120 ${laune === 'erfreut' ? 119 : 122}Q108 122.5 100 120Q92 122.5 80 ${laune === 'erfreut' ? 119 : 122}Z" fill="${p.haarS}"/>` : ''}${vorn}${brille}</g></g></svg>`;
  }

  /* ================= Anhänger ================= */
  function laufrad(c, x, y, r, w) {
    scheibe(c, F.tinte, x, y, r); scheibe(c, F.papier, x, y, r * .72); c.fillStyle = F.senf;
    for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r * .72, w + k * TAU / 3, w + k * TAU / 3 + TAU / 6); c.fill(); } scheibe(c, F.tinte, x, y, r * .2);
  }
  const deichsel = c => { c.strokeStyle = F.tinte; c.lineWidth = 2.6; zug(c, [22, -12], [37, -12], [45, -16]); c.stroke(); scheibe(c, F.tinte, 46, -16.4, 2.4); };
  function anhaenger(c, x, y, s, art, w = 0) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; deichsel(c);
    if (art === 'packesel') {
      kasten(c, F.tomate, -34, -21, 64, 9, 2); kasten(c, F.ziegel, -34, -16.5, 64, 4.5, 2);
      kasten(c, F.ocker, 13.5, -34, 14, 13); flaeche(c, '#a9650d', [27.5, -34], [27.5, -21], [18, -21]);
      kasten(c, F.papier, -20, -53, 31, 32, 2); flaeche(c, '#dccfb4', [11, -53], [11, -21], [-8, -21], [2, -53]); kasten(c, F.petrol, -20, -53, 31, 6.5, 2); scheibe(c, F.senf, 6.5, -49.7, 1.7); kasten(c, F.see, -17, -50.7, 8, 2);
      scheibe(c, F.petrol, -4.5, -33.5, 10); scheibe(c, F.see, -4.5, -33.5, 7.4); c.fillStyle = F.papier; c.beginPath(); c.arc(-4.5, -33.5, 7.4, 3.6, 5.1); c.fill(); c.fillStyle = F.seetief; c.beginPath(); c.arc(-4.5, -33.5, 7.4, .1, 2.7); c.fill();
      kasten(c, F.tomate, -36, -29, 3, 14, 1); kasten(c, F.ziegel, 29, -29, 3, 14, 1);
    } else if (art === 'frosch') {
      c.save(); c.translate(-30, -49); c.rotate(.51); kasten(c, F.ocker, 0, -1.3, 34, 2.6); c.fillStyle = F.senf; c.beginPath(); c.ellipse(-5, 0, 9, 4.6, 0, 0, TAU); c.fill(); c.fillStyle = F.ocker; c.beginPath(); c.ellipse(-5, 0, 9, 4.6, 0, 0, Math.PI); c.fill(); c.restore();
      const rumpf = () => { c.beginPath(); c.moveTo(-38, -35); c.lineTo(39, -35); c.quadraticCurveTo(35, -10, 12, -10); c.lineTo(-20, -10); c.quadraticCurveTo(-36, -11, -38, -35); c.closePath(); };
      [[6.5, '#5aa345'], [22.5, '#3f8a3a']].forEach(([q, f]) => scheibe(c, f, q, -40, 8));
      c.fillStyle = '#5aa345'; rumpf(); c.fill(); c.save(); rumpf(); c.clip(); c.fillStyle = '#2f7035'; c.beginPath(); c.moveTo(-40, -15); c.quadraticCurveTo(10, -14, 24, -35); c.lineTo(44, -35); c.lineTo(44, 0); c.lineTo(-40, 0); c.fill(); [[-26, -26, 3.6], [-15, -21, 2.3], [-12, -29, 2.6]].forEach(([a, b, r]) => scheibe(c, '#2f7035', a, b, r)); c.restore();
      kasten(c, F.creme, -40, -37.5, 80, 4.6, 2.3); c.strokeStyle = F.tief; c.lineWidth = 2; c.beginPath(); c.moveTo(8, -26); c.quadraticCurveTo(20, -18, 31, -27); c.stroke();
      [6.5, 22.5].forEach(q => { scheibe(c, F.papier, q + 1.2, -41, 5.4); scheibe(c, F.tinte, q + 2.8, -41, 3); });
      flaeche(c, F.senf, [8.5, -48], [6.5, -58], [11, -53.5], [14.5, -60.5], [18, -53.5], [22.5, -58], [20.5, -48]); flaeche(c, F.ocker, [14.5, -60.5], [18, -53.5], [22.5, -58], [20.5, -48], [14.5, -48]);
    } else if (art === 'rohbau') {
      c.strokeStyle = F.tomate; c.lineWidth = 3.2; zug(c, [-31, -13], [27, -13], [27, -38], [-31, -38], [-31, -13], [-2, -38], [27, -13]); c.stroke(); [[-31, -38], [27, -38], [-2, -38], [-31, -13], [27, -13]].forEach(([a, b]) => scheibe(c, F.senf, a, b, 3)); kasten(c, F.papier, 24, -33, 11, 9); kasten(c, F.tomate, 26, -30.5, 7, 1.4); kasten(c, F.tomate, 26, -27.5, 5, 1.4);
    } else {
      kasten(c, F.petrol, -34, -18, 64, 6, 2); [[0, 6], [1, 5], [2, 4]].forEach(([r, n]) => { for (let k = 0; k < n; k++) { const a = -22 + r * 4 + k * 8, b = -22.2 - r * 7.1; scheibe(c, '#dfe6e6', a, b, 4.1); c.fillStyle = '#9fb3b6'; c.beginPath(); c.arc(a, b, 4.1, -.8, 2.3); c.fill(); scheibe(c, F.tief, a, b, 2.2); } });
      kasten(c, F.tomate, -14, -41, 2.6, 23); kasten(c, F.tomate, 8, -41, 2.6, 23);
    }
    laufrad(c, 0, -9.5, 9.5, w); c.restore();
  }
  const FELD = { packesel: [F.senf, '#e49c18'], frosch: ['#f4b6a0', '#ec9d84'], rohbau: [F.see, '#6ab1a8'], alu: ['#f0c56a', '#e6b24b'] };
  function karte(c, W, H, art) {
    const [f, d] = FELD[art]; c.fillStyle = f; c.fillRect(0, 0, W, H); scheibe(c, d, W / 2, H * .86, H * .68); c.fillStyle = F.petrol; c.fillRect(0, H * .86, W, H * .14 + 1); flaeche(c, F.tief, [W / 2 - H * .4, H * .86], [W / 2 + H * .36, H * .86], [W / 2 + H * .52, H], [W / 2 - H * .24, H]);
    anhaenger(c, W / 2 - 6, H * .875, Math.min((H * .86 - 12) / 61, W / 98), art, .3);
  }

  /* ================= Startseite: Fahrt vor großer Sonne ================= */
  const boden = H => H * .457;
  const FAHR = { speiche: 'rgba(21,40,50,.7)', reifen: F.tinte, felge: F.papier, rahmen: F.tomate, lampe: F.papier, haut: '#a9663f', hautDunkel: '#7a4527', hose: F.petrol, hoseDunkel: F.tief, schuh: F.papier, jacke: F.see, jackeDunkel: F.seetief, tasche: F.ziegel, haar: '#2a1710', helm: F.papier, helmStreif: F.tomate };
  const fest = speicher((c, W, H) => {
    const G = boden(H), sx = W * .735, sy = G - 128; c.fillStyle = F.creme; c.fillRect(0, 0, W, H);
    c.save(); c.beginPath(); c.rect(0, 0, W, G); c.clip(); c.fillStyle = '#f4dfb4'; for (let k = 0; k < 28; k++) { const a = k * TAU / 28 + .06; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 1100 * Math.cos(a), sy + 1100 * Math.sin(a)); c.lineTo(sx + 1100 * Math.cos(a + TAU / 56), sy + 1100 * Math.sin(a + TAU / 56)); c.fill(); }
    scheibe(c, F.creme, sx, sy, 226); scheibe(c, F.senf, sx, sy, 206); scheibe(c, F.tomate, sx, sy, 176); c.restore();
    const v = c.createLinearGradient(0, 0, W * .56, 0); v.addColorStop(0, 'rgba(248,235,207,1)'); v.addColorStop(.7, 'rgba(248,235,207,.85)'); v.addColorStop(1, 'rgba(248,235,207,0)'); c.fillStyle = v; c.fillRect(0, 0, W * .56, G);
    c.fillStyle = F.petrol; c.fillRect(0, G, W, H - G);
  });
  /* Papierkorn: liegt über allem Gezeichneten */
  const korn = speicher((c, W, H) => { for (let k = 0; k < 9000; k++) { c.fillStyle = k % 2 ? 'rgba(255,255,255,.11)' : 'rgba(21,40,50,.09)'; c.fillRect(wirr(k) * W, wirr(k + 9100) * H, 1.3, 1.3); } });
  const wolke = (c, x, y, s) => { c.fillStyle = F.papier; c.beginPath(); c.roundRect(x, y, 120 * s, 18 * s, 9 * s); c.roundRect(x + 24 * s, y - 13 * s, 66 * s, 22 * s, 11 * s); c.fill(); };
  function szene(c, W, H, t) {
    const G = boden(H); fest(c, W, H); c.save(); c.beginPath(); c.rect(0, 0, W, G + 12); c.clip();
    [[.62, 62, .9], [.86, 44, 1.2], [1.2, 108, .75]].forEach(([p, y, s]) => { const w = W * .62; wolke(c, W * .52 + ((p * W - t * 7 * s) % w + w) % w - 60, y, s); });
    const zieh = (v, breite, n, male) => { for (let k = 0; k < n; k++) { const L = n * breite, x = ((k * breite - t * v) % L + L) % L - breite; male(x, k); } };
    c.fillStyle = F.see; c.beginPath(); c.moveTo(0, G); for (let x = 0; x <= W; x += 12) c.lineTo(x, G - 34 - 15 * Math.sin((x + t * 6) / 130) - 7 * Math.sin((x + t * 6) / 57)); c.lineTo(W, G); c.fill();
    c.fillStyle = F.seetief; c.beginPath(); c.moveTo(0, G); for (let x = 0; x <= W; x += 12) c.lineTo(x, G - 17 - 9 * Math.sin((x + t * 16) / 96 + 1)); c.lineTo(W, G); c.fill();
    zieh(26, 270, 7, (x, k) => {
      if (k % 3 === 1) { const b = 26; for (let i = 0; i < 4; i++) { flaeche(c, F.petrol, [x + i * b, G], [x + i * b, G - 28], [x + (i + 1) * b, G - 42], [x + (i + 1) * b, G]); kasten(c, F.senf, x + i * b + 7, G - 21, 10, 9); } kasten(c, F.petrol, x + 4 * b + 4, G - 58, 9, 58); }
      else [0, 30, 52].forEach((d, i) => { const h = 34 + wirr(k * 5 + i) * 16; flaeche(c, i % 2 ? F.petrol : '#1c5a61', [x + d, G], [x + d + 13, G - h], [x + d + 26, G]); }); });
    c.restore();
    c.fillStyle = F.tinte; c.fillRect(0, G, W, 11); c.fillStyle = F.creme; zieh(118, 92, 17, x => c.fillRect(x, G + 4.5, 40, 2.6));
    const s = 2.25, a = t * 118 / (20 * s), y = G + 3 + Math.sin(t * 9) * .5; c.fillStyle = 'rgba(11,47,56,.9)'; c.beginPath(); c.ellipse(W * .742, G + 4, 235, 5, 0, 0, TAU); c.fill();
    c.strokeStyle = F.papier; c.lineWidth = 3; c.lineCap = 'round'; for (let k = 0; k < 4; k++) { const u = (t * .9 + k * .27) % 1, l = 60 * Math.sin(u * Math.PI); zug(c, [W * .56 - u * 60, G - 40 - k * 44], [W * .56 - u * 60 - l, G - 40 - k * 44]); c.globalAlpha = Math.sin(u * Math.PI) * .9; c.stroke(); } c.globalAlpha = 1;
    gespann(c, W * .765, y, s, a, FAHR, q => anhaenger(q, 0, 0, .95, 'packesel', a * 2)); korn(c, W, H);
  }
  const spur = (c, W, H) => { c.fillStyle = F.creme; c.fillRect(0, 0, W, H); c.fillStyle = '#f2dcae'; c.fillRect(0, H * .4, W, H); c.fillStyle = F.petrol; c.fillRect(0, H * .8, W, H * .2 + 1); };
  Probe.stile.push({ key: 'b', name: 'Plakat', kurz: 'Hell und grafisch wie ein gedrucktes Reiseplakat: wenige satte Farben, große Formen, harte Schattenkanten. Die Landschaft zieht vorbei, das Gespann bleibt groß im Bild.', kopf, anhaenger, karte, szene, spur, dreh: 1 });
})();
