'use strict';
/* Richtung A, Abendlicht: warme Lampen, nasse Straße, plastische Schatten. Führt das alte Velotec weiter. */
(() => {
  const { TAU, hexa, hell, dunkel, wirr, lin, rad, kreis, zug, speicher, gespann, id } = Probe;

  /* ================= Avatare ================= */
  const LEUTE = {
    buch: { name: 'Buchhalterin', haut: '#e6b48c', haar: '#74432a', kleid: '#3f7886', iris: '#5b7a4a', lippe: '#b9564c', brille: true, lang: true },
    meister: { name: 'Meister', haut: '#bf8058', haar: '#2b2019', kleid: '#2f5c96', iris: '#4a2f1c', lippe: '#93493a', kappe: '#cf4530', bart: true },
  };
  const LAUNE = {
    neutral: { aussen: 82, innen: 80.5, bogen: 75, oben: 84, unten: 98, blick: 0, neig: 0, wange: .22 },
    erfreut: { aussen: 80, innen: 78, bogen: 70, oben: 84.5, unten: 95, blick: 0, neig: -3, wange: .5 },
    besorgt: { aussen: 85, innen: 74.5, bogen: 77, oben: 82.5, unten: 98.5, blick: 1.6, neig: 2.5, wange: .1 },
  };
  function kopf(wer, laune = 'neutral') {
    const p = LEUTE[wer], l = LAUNE[laune], g = id(), S = dunkel(p.haut, .42), SS = dunkel(p.haut, .62), L = hell(p.haut, .28), KOPF = 'M67 84C64 46 136 46 133 84C135 106 127 124 114 134Q100 143 86 134C73 124 65 106 67 84Z';
    const spiegel = f => f + `<g transform="matrix(-1 0 0 1 200 0)">${f}</g>`;
    const auge = (x, k) => `<g class="lid"><path id="${g}e${k}" d="M${x - 9.5} 92Q${x} ${l.oben - 1} ${x + 9.5} 92Q${x} ${l.unten} ${x - 9.5} 92Z" fill="#f4ece2"/><clipPath id="${g}c${k}"><path d="M${x - 9.5} 92Q${x} ${l.oben - 1} ${x + 9.5} 92Q${x} ${l.unten} ${x - 9.5} 92Z"/></clipPath>
      <g clip-path="url(#${g}c${k})"><circle cx="${x + l.blick}" cy="${91.2 + l.blick * .5}" r="4.9" fill="${dunkel(p.iris, .35)}"/><circle cx="${x + l.blick}" cy="${92 + l.blick * .5}" r="3.7" fill="${p.iris}"/><circle cx="${x + l.blick}" cy="${91.2 + l.blick * .5}" r="2.3" fill="#120c08"/><circle cx="${x - 1.6 + l.blick}" cy="89.4" r="1.4" fill="#fff"/><path d="M${x - 10} 85h20v4.4q-10-4-20 0z" fill="#20100a" opacity=".3"/></g>
      <path d="M${x - 10} 92.4Q${x} ${l.oben - 2} ${x + 10} 91.8" fill="none" stroke="#1e120c" stroke-width="${p.lang ? 2.5 : 1.9}" stroke-linecap="round"/><path d="M${x - 7} 96Q${x} ${l.unten + 1} ${x + 7} 96" fill="none" stroke="${S}" stroke-width="1" opacity=".6"/></g><path d="M${x - 8} ${l.oben + 2}Q${x} ${l.oben - 4.5} ${x + 8} ${l.oben + 2}" fill="none" stroke="${S}" stroke-width="1.1" opacity=".65"/>`;
    const braue = (x, v) => `<path d="M${x - 11 * v} ${l.aussen}Q${x - 2 * v} ${l.bogen} ${x + 9 * v} ${l.innen}" fill="none" stroke="${dunkel(p.haar, .1)}" stroke-width="${p.bart ? 4.4 : 2.8}" stroke-linecap="round"/>`;
    const mund = { neutral: `<path d="M88 121.5Q94 118.6 100 120Q106 118.6 112 121.5Q100 127.5 88 121.5Z" fill="${p.lippe}" opacity=".85"/><path d="M85.5 119.5Q88 121.5 91 121.4Q100 123.6 109 121.4Q112 121.5 114.5 119.5" fill="none" stroke="${SS}" stroke-width="1.6" stroke-linecap="round"/>`,
      erfreut: `<path d="M83 117Q100 121.5 117 117Q113 133.5 100 133.5Q87 133.5 83 117Z" fill="#5a1c18"/><path d="M85.6 118.2Q100 122 114.4 118.2Q113.6 122.6 112 124Q100 126.5 88 124Q86.4 122.6 85.6 118.2Z" fill="#fbf4ea"/><path d="M91 131Q100 126.5 109 131Q105 133.5 100 133.5Q95 133.5 91 131Z" fill="#c8645c"/><path d="M83 117Q100 121.5 117 117M87 126Q92 135 100 135Q108 135 113 126" fill="none" stroke="${p.lippe}" stroke-width="1.9" stroke-linecap="round"/>`,
      besorgt: `<path d="M89 125Q95 119.5 100 120.5Q105 119.5 111 125Q100 124.5 89 125Z" fill="${p.lippe}" opacity=".85"/><path d="M88 125.5Q100 120 112 125.5" fill="none" stroke="${SS}" stroke-width="1.7" stroke-linecap="round"/><path d="M94 131Q100 128.5 106 131" fill="none" stroke="${S}" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>` }[laune];
    const falten = laune === 'erfreut' ? spiegel(`<path d="M80 110Q76 117 79 124" fill="none" stroke="${S}" stroke-width="1.4" opacity=".6" stroke-linecap="round"/>`) : laune === 'besorgt' ? `<path d="M97 73v5M103 73.5v4.5M88 66Q100 63 112 66" fill="none" stroke="${S}" stroke-width="1.3" opacity=".55" stroke-linecap="round"/>` : '';
    const straehnen = `<path d="M96 45Q72 50 64 88M108 44Q134 50 137 90M90 46Q70 56 62 116M114 47Q136 60 139 118" fill="none" stroke="${hell(p.haar, .25)}" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>`;
    const haarHinten = p.lang ? `<path d="M100 36C56 34 52 74 55 104C57 128 49 144 57 156C76 166 124 166 143 156C151 144 143 128 145 104C148 74 144 34 100 36Z" fill="url(#${g}h)"/>` : '';
    const haarVorn = p.lang ? `<path d="M104 45C78 43 66 62 65 86C64 104 60 122 60 140C50 128 53 104 55 84C57 52 76 35 102 36C128 35 145 54 145 84C147 104 150 128 140 140C140 122 136 104 135 86C131 74 118 64 104 45Z" fill="url(#${g}h)"/>${straehnen}<path d="M104 45C96 60 82 68 66 80C68 58 80 43 104 45Z" fill="${dunkel(p.haar, .15)}"/><path d="M99 47C90 58 80 64 70 71" fill="none" stroke="${hell(p.haar, .4)}" stroke-width="1.5" opacity=".6"/>`
      : `<path d="M65 70C62 80 64 92 66 100L70 88L72 72ZM135 70C138 80 136 92 134 100L130 88L128 72Z" fill="${p.haar}"/>`;
    const kappe = p.kappe ? `<path d="M64 76C58 34 142 34 136 76Q100 64 64 76Z" fill="url(#${g}k)"/><path d="M100 41Q101 54 100 67M82 46Q76 56 75 70M118 46Q124 56 125 70" fill="none" stroke="${dunkel(p.kappe, .4)}" stroke-width="1.1" opacity=".7"/><circle cx="100" cy="42" r="2.6" fill="${dunkel(p.kappe, .25)}"/><path d="M62 77Q100 58 138 77Q142 84 134 84Q100 70 66 84Q58 84 62 77Z" fill="${dunkel(p.kappe, .3)}"/><path d="M63 77Q100 59 137 77" fill="none" stroke="${hell(p.kappe, .45)}" stroke-width="1.4" opacity=".8"/><path d="M92.5 50.5L100 63.5L107.5 50.5L103.5 50.5L100 57L96.5 50.5Z" fill="#ffd98a"/><path d="M68 85Q100 72 132 85Q131 92 128 90Q100 78 72 90Q69 92 68 85Z" fill="#1a0c06" opacity=".34"/>` : '';
    const stoppeln = p.bart ? `<path d="M68 100C70 122 78 130 88 136Q100 143 112 136C122 130 130 122 132 100C126 112 121 112 115 112Q100 107 85 112C79 112 74 112 68 100Z" fill="${p.haar}" opacity=".36"/><path d="M84 116.5Q92 110 100 113Q108 110 116 116.5Q108 117.6 100 116.6Q92 117.6 84 116.5Z" fill="${dunkel(p.haar, .05)}"/>` : '';
    const brille = p.brille ? `<g fill="none" stroke-linecap="round"><path d="M71 88Q71 81.5 78 81.5H90Q96.5 81.5 96 89Q95 102.5 84 102.5Q72 102.5 71 88ZM129 88Q129 81.5 122 81.5H110Q103.5 81.5 104 89Q105 102.5 116 102.5Q128 102.5 129 88Z" fill="rgba(255,225,180,.1)" stroke="#2b1712" stroke-width="2.7"/><path d="M96 88Q100 85 104 88M71 87L66 89M129 87L134 89" stroke="#2b1712" stroke-width="2.4"/><path d="M75 90Q75 85 80 84.5M108 90Q108 85 113 84.5" stroke="#ffe9c4" stroke-width="1.7" opacity=".85"/></g>` : '';
    const kleid = p.lang ? `<path d="M22 204C24 168 54 156 82 150L100 166L118 150C146 156 176 168 178 204Z" fill="url(#${g}s)"/><path d="M82 150L100 188L118 150L112 146H88Z" fill="#f2e6d4"/><path d="M83 148L74 158L92 180L100 190L108 180L126 158L117 148L100 178Z" fill="${dunkel(p.kleid, .22)}"/><path d="M74 158L92 180" stroke="${hell(p.kleid, .4)}" stroke-width="1.3" opacity=".7"/><path d="M50 172Q46 186 48 204M150 172Q154 186 152 204" stroke="${dunkel(p.kleid, .45)}" stroke-width="1.6" fill="none"/>`
      : `<path d="M16 204C18 168 50 158 80 150Q100 166 120 150C150 158 182 168 184 204Z" fill="#d8cdbd"/><path d="M16 204C18 168 42 161 66 154L76 204ZM184 204C182 168 158 161 134 154L124 204Z" fill="url(#${g}s)"/><path d="M62 154L70 153L80 204H70ZM138 154L130 153L120 204H130Z" fill="${hell(p.kleid, .16)}"/><path d="M74 180H126V204H74Z" fill="${dunkel(p.kleid, .1)}"/><path d="M74 180H126" stroke="${hell(p.kleid, .45)}" stroke-width="1.3" opacity=".7"/><circle cx="75" cy="183" r="3.4" fill="#e6c27a"/><circle cx="125" cy="183" r="3.4" fill="#e6c27a"/><path d="M82 151Q100 166 118 151" fill="none" stroke="#a99a86" stroke-width="2"/>`;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${p.name}, ${laune}"><defs>
      <radialGradient id="${g}b" cx=".3" cy=".25" r=".95"><stop offset="0" stop-color="#b8743a"/><stop offset=".5" stop-color="#5a3320"/><stop offset="1" stop-color="#1b1015"/></radialGradient>
      <linearGradient id="${g}f" x1="0" y1=".1" x2="1" y2=".5"><stop offset="0" stop-color="${L}"/><stop offset=".45" stop-color="${p.haut}"/><stop offset="1" stop-color="${dunkel(p.haut, .3)}"/></linearGradient>
      <linearGradient id="${g}h" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${hell(p.haar, .16)}"/><stop offset=".45" stop-color="${p.haar}"/><stop offset="1" stop-color="${dunkel(p.haar, .5)}"/></linearGradient>
      <linearGradient id="${g}s" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="${hell(p.kleid, .25)}"/><stop offset=".5" stop-color="${p.kleid}"/><stop offset="1" stop-color="${dunkel(p.kleid, .5)}"/></linearGradient>
      ${p.kappe ? `<linearGradient id="${g}k" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${hell(p.kappe, .3)}"/><stop offset=".45" stop-color="${p.kappe}"/><stop offset="1" stop-color="${dunkel(p.kappe, .5)}"/></linearGradient>` : ''}
      <radialGradient id="${g}w"><stop offset="0" stop-color="#e2604a"/><stop offset="1" stop-color="#e2604a" stop-opacity="0"/></radialGradient>
      <clipPath id="${g}r"><circle cx="100" cy="100" r="96"/></clipPath><clipPath id="${g}g"><path d="${KOPF}"/></clipPath></defs>
      <circle cx="100" cy="100" r="97" fill="url(#${g}b)"/><g clip-path="url(#${g}r)"><g fill="#ffcf7d"><circle cx="38" cy="52" r="13" opacity=".22"/><circle cx="22" cy="88" r="8" opacity=".16"/><circle cx="164" cy="42" r="9" opacity=".12"/><circle cx="60" cy="24" r="7" opacity=".16"/></g>
      <g transform="translate(0 4)"><g transform="rotate(${l.neig} 100 150)">${haarHinten}</g><path d="M84 126H116V152Q100 170 84 152Z" fill="${dunkel(p.haut, .28)}"/>${kleid}
      <g transform="rotate(${l.neig} 100 150)"><path d="M84 132Q100 148 116 132V140Q100 156 84 140Z" fill="${SS}" opacity=".5"/>
        <path d="M68 88Q58 84 60 97Q62 108 70 107Z" fill="${p.haut}"/><path d="M132 88Q142 84 140 97Q138 108 130 107Z" fill="${dunkel(p.haut, .3)}"/>
        <path d="${KOPF}" fill="url(#${g}f)"/><g clip-path="url(#${g}g)"><path d="M118 40Q132 84 119 112Q113 128 96 146H150V40Z" fill="${S}" opacity=".3"/><ellipse cx="79" cy="109" rx="13" ry="9" fill="url(#${g}w)" opacity="${l.wange}"/><ellipse cx="121" cy="109" rx="13" ry="9" fill="url(#${g}w)" opacity="${l.wange * .8}"/></g>
        ${stoppeln}${auge(83, 0)}${auge(117, 1)}${braue(83, 1)}${braue(117, -1)}
        <path d="M103 88Q106 101 109 107Q108 112 101 112Q104 104 103 88Z" fill="${S}" opacity=".5"/><path d="M99 86Q98 98 97 105" fill="none" stroke="${L}" stroke-width="2.6" opacity=".6" stroke-linecap="round"/><path d="M92.5 109.5Q95 113.5 100 112.8Q105 113.5 108 109.5" fill="none" stroke="${S}" stroke-width="1.7" stroke-linecap="round"/>
        ${mund}${falten}${haarVorn}${kappe}${brille}<path d="M133 84C135 106 127 124 114 134" fill="none" stroke="#ffb066" stroke-width="1.8" opacity=".55" ${p.lang ? 'display="none"' : ''}/></g></g></g>
      <circle cx="100" cy="100" r="96.5" fill="none" stroke="#ffcf8a" stroke-opacity=".4" stroke-width="2.5"/></svg>`;
  }

  /* ================= Anhänger: Aufstandspunkt (x, y), Breite etwa 60·s, Deichsel rechts ================= */
  function laufrad(c, x, y, r, w) {
    c.fillStyle = rad(c, x - r * .3, y - r * .4, r * 1.5, [0, '#4a4641'], [.6, '#1c1a19'], [1, '#080707']); kreis(c, x, y, r); c.fill();
    c.fillStyle = '#2a1c12'; kreis(c, x, y, r * .74); c.fill(); c.strokeStyle = lin(c, x - r, y - r, x + r, y + r, [0, '#fdf6ea'], [.5, '#9b948b'], [1, '#4a4540']); c.lineWidth = r * .13; kreis(c, x, y, r * .74); c.stroke();
    c.strokeStyle = 'rgba(235,228,216,.8)'; c.lineWidth = r * .035; c.beginPath(); for (let k = 0; k < 14; k++) { const q = w + k * TAU / 14; c.moveTo(x + r * .1 * Math.cos(q + 1.2), y + r * .1 * Math.sin(q + 1.2)); c.lineTo(x + r * .7 * Math.cos(q), y + r * .7 * Math.sin(q)); } c.stroke();
    c.fillStyle = lin(c, x - 2, y - 2, x + 2, y + 2, [0, '#fff'], [1, '#77706a']); kreis(c, x, y, r * .15); c.fill();
    c.strokeStyle = 'rgba(255,214,150,.55)'; c.lineWidth = r * .05; c.beginPath(); c.arc(x, y, r * .95, 3.5, 5.1); c.stroke();
  }
  const rohr = (c, b, ...p) => { zug(c, ...p); c.lineWidth = b; c.strokeStyle = '#4b4743'; c.stroke(); c.save(); c.translate(0, -b * .22); zug(c, ...p); c.lineWidth = b * .35; c.strokeStyle = '#e3dace'; c.stroke(); c.restore(); };
  const holz = (c, x, y, b, h, n) => { c.fillStyle = lin(c, 0, y, 0, y + h, [0, '#d9a468'], [1, '#8a5a30']); c.beginPath(); c.roundRect(x, y, b, h, .8); c.fill(); c.strokeStyle = 'rgba(60,32,14,.55)'; c.lineWidth = .4; c.beginPath(); for (let k = 1; k < n; k++) { c.moveTo(x + b * k / n, y); c.lineTo(x + b * k / n, y + h); } c.stroke(); c.fillStyle = 'rgba(255,236,200,.6)'; c.fillRect(x, y, b, .6); };
  const deichsel = c => { rohr(c, 2.2, [22, -13], [37, -13], [45, -16]); c.fillStyle = '#c9c0b4'; kreis(c, 46, -16.4, 2); c.fill(); };
  function anhaenger(c, x, y, s, art, w = 0) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
    c.fillStyle = rad(c, 0, 0, 1, [0, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,0)']); c.save(); c.scale(42, 3.4); kreis(c, 0, 0, 1); c.fill(); c.restore();
    deichsel(c);
    if (art === 'packesel') {
      rohr(c, 2.4, [-31, -13], [28, -13]); holz(c, -33, -20.5, 63, 5, 9);
      c.fillStyle = lin(c, 0, -17, 0, -13, [0, '#ffd75e'], [1, '#c4811a']); c.beginPath(); c.roundRect(-33, -16.6, 63, 3.4, 1); c.fill(); c.fillStyle = 'rgba(255,250,220,.7)'; c.fillRect(-32, -16.4, 61, .5);
      [-32, 28].forEach(q => { c.fillStyle = lin(c, q, 0, q + 2, 0, [0, '#ffe08a'], [1, '#a86c14']); c.beginPath(); c.roundRect(q - .4, -28, 2.2, 12, 1); c.fill(); });
      c.fillStyle = lin(c, 14, 0, 27, 0, [0, '#d4a26c'], [1, '#96683a']); c.fillRect(13.5, -31.5, 13, 11); c.fillStyle = '#ecd6a8'; c.fillRect(18.8, -31.5, 2.4, 11); c.fillStyle = 'rgba(255,240,205,.6)'; c.fillRect(13.5, -31.5, 13, .6);
      c.fillStyle = lin(c, -20, 0, 11, 0, [0, '#fffdf8'], [.55, '#e9e3da'], [1, '#aaa299']); c.beginPath(); c.roundRect(-19.5, -51.5, 30, 31, 2.2); c.fill();      /* Waschmaschine */
      c.fillStyle = 'rgba(90,80,72,.25)'; c.fillRect(-19.5, -45, 30, .5); c.fillStyle = '#5d6670'; c.beginPath(); c.roundRect(-17, -49.8, 9, 3, .8); c.fill(); c.fillStyle = '#7ff0b0'; c.fillRect(-16, -48.8, 3, 1); c.fillStyle = '#8c857c'; kreis(c, 5.5, -48.2, 1.9); c.fill(); c.fillStyle = '#fff'; kreis(c, 5.1, -48.6, .9); c.fill();
      c.strokeStyle = lin(c, -14, -43, 5, -24, [0, '#ffffff'], [.5, '#a9a39b'], [1, '#6a645d']); c.lineWidth = 2; c.fillStyle = rad(c, -7, -37, 12, [0, '#7fb6cf'], [.6, '#2b566f'], [1, '#12283a']); kreis(c, -4.5, -33, 9); c.fill(); c.stroke();
      c.fillStyle = 'rgba(214,240,250,.5)'; c.beginPath(); c.arc(-4.5, -33, 7.6, .25, Math.PI - .5); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.1; c.beginPath(); c.arc(-4.5, -33, 6.2, 3.4, 4.5); c.stroke();
      c.fillStyle = lin(c, 0, -52, 0, -20, [0, '#ff9a4a'], [1, '#c2521c']); c.fillRect(6.2, -52.2, 2.2, 31.7); c.fillStyle = '#d8d0c4'; c.fillRect(5.6, -29, 3.4, 3.6); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(-18, -51.3, 27, .5);
      c.strokeStyle = '#d6901c'; c.lineWidth = 2; c.beginPath(); c.arc(0, -9, 11, 3.5, 5.92); c.stroke();
    } else if (art === 'frosch') {
      rohr(c, 2.2, [-24, -10], [24, -12]);
      c.save(); c.translate(-30, -48); c.rotate(.51); c.fillStyle = lin(c, 0, -1, 0, 1.2, [0, '#e8b878'], [1, '#8a5628']); c.fillRect(0, -1, 34, 2); c.beginPath(); c.ellipse(-5, 0, 8, 3.8, 0, 0, TAU); c.fillStyle = lin(c, 0, -4, 0, 4, [0, '#ffcf86'], [1, '#b06a2c']); c.fill(); c.strokeStyle = 'rgba(80,40,14,.6)'; c.lineWidth = .5; zug(c, [-12, 0], [2, 0]); c.stroke(); c.restore();
      const RUMPF = () => { c.beginPath(); c.moveTo(-37, -34); c.quadraticCurveTo(0, -30, 38, -36); c.quadraticCurveTo(35, -13, 14, -10.5); c.lineTo(-22, -10.5); c.quadraticCurveTo(-34, -13, -37, -34); c.closePath(); };
      c.fillStyle = lin(c, 0, -36, 0, -10, [0, '#8fd45a'], [.45, '#4a9a3c'], [1, '#1c4a26']); RUMPF(); c.fill(); c.save(); RUMPF(); c.clip();
      c.fillStyle = 'rgba(240,250,190,.75)'; c.beginPath(); c.moveTo(-40, -17); c.quadraticCurveTo(4, -13, 40, -23); c.lineTo(40, -8); c.lineTo(-40, -8); c.fill(); c.fillStyle = lin(c, 0, -20, 0, -9, [0, 'rgba(20,60,20,0)'], [1, 'rgba(14,44,18,.75)']); c.fillRect(-40, -20, 80, 12);
      c.fillStyle = 'rgba(28,80,34,.45)'; [[-24, -26, 3], [-14, -22, 2], [-8, -27, 2.4], [-29, -21, 1.7]].forEach(([a, b, r]) => { c.beginPath(); c.ellipse(a, b, r * 1.3, r, 0, 0, TAU); c.fill(); }); c.restore();
      c.strokeStyle = '#173a1c'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(7, -26.5); c.quadraticCurveTo(20, -19.5, 34, -29); c.stroke(); c.beginPath(); c.moveTo(5.5, -28.5); c.quadraticCurveTo(6, -26, 8.5, -25.6); c.stroke(); c.fillStyle = 'rgba(240,120,90,.45)'; c.beginPath(); c.ellipse(8, -22.5, 3, 1.7, .3, 0, TAU); c.fill();
      c.strokeStyle = lin(c, 0, -37, 0, -33, [0, '#e9bd7d'], [1, '#8d5a2b']); c.lineWidth = 2; c.beginPath(); c.moveTo(-37.5, -34.2); c.quadraticCurveTo(0, -30.2, 38.5, -36.2); c.stroke();
      [[7, .92], [22, 1]].forEach(([q, f]) => { c.fillStyle = rad(c, q - 2, -42.5, 9 * f, [0, '#b6ea78'], [.6, '#4f9f3d'], [1, '#235a2a']); kreis(c, q, -39.5, 7.2 * f); c.fill(); c.fillStyle = '#fffbe6'; kreis(c, q + 1.2, -40, 5); c.fill(); c.fillStyle = '#e2a52a'; kreis(c, q + 2.2, -40, 3.3); c.fill(); c.fillStyle = '#140d06'; c.beginPath(); c.ellipse(q + 2.5, -40, 1.5, 2.5, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; kreis(c, q + 1.2, -41.6, 1); c.fill(); });
      c.fillStyle = lin(c, 7, -56, 21, -45, [0, '#fff0a8'], [.5, '#f0b429'], [1, '#a86f10']); zug(c, [8.5, -46.5], [6.8, -55], [11, -51], [14.3, -57.5], [17.6, -51], [21.8, -55], [20.2, -46.5]); c.closePath(); c.fill(); c.fillStyle = '#e2473a'; kreis(c, 14.3, -49, 1.2); c.fill(); c.fillStyle = '#fff6cc'; [[6.8, -55.3], [14.3, -57.8], [21.8, -55.3]].forEach(([a, b]) => { kreis(c, a, b, 1); c.fill(); });
    } else if (art === 'rohbau') {
      rohr(c, 2.6, [-31, -13], [26, -13]); rohr(c, 2, [-30, -13], [-30, -36], [24, -36], [24, -13]); rohr(c, 1.6, [-30, -36], [-3, -13], [24, -36]); rohr(c, 1.6, [-3, -36], [-3, -13]);
      c.fillStyle = '#ffd75e'; [[-30, -36], [24, -36], [-3, -36]].forEach(([a, b]) => { kreis(c, a, b, 1.6); c.fill(); }); c.fillStyle = '#ecd9b4'; c.save(); c.translate(24, -30); c.rotate(.12); c.fillRect(-3, 0, 9, 7); c.fillStyle = '#b0402c'; c.fillRect(-1, 2, 5, .8); c.fillRect(-1, 4, 4, .8); c.restore();
    } else {
      rohr(c, 2.4, [-31, -13], [28, -13]); holz(c, -33, -18, 63, 4, 9);
      [[0, 6], [1, 5], [2, 4]].forEach(([r, n]) => { for (let k = 0; k < n; k++) { const a = -22 + r * 4 + k * 8, b = -22.2 - r * 7; c.fillStyle = lin(c, a - 4, b - 4, a + 4, b + 4, [0, '#ffffff'], [.4, '#c3ccd4'], [.7, '#7d8892'], [1, '#d5dde3']); kreis(c, a, b, 4); c.fill(); c.fillStyle = '#241a14'; kreis(c, a, b, 2.5); c.fill(); c.strokeStyle = 'rgba(255,205,140,.7)'; c.lineWidth = .5; c.beginPath(); c.arc(a, b, 2.5, .3, 2); c.stroke(); } });
      c.fillStyle = '#d96a2a'; c.fillRect(-14, -41, 1.8, 23); c.fillRect(8, -41, 1.8, 23);
    }
    laufrad(c, 0, -9, 9, w);
    c.fillStyle = 'rgba(255,60,40,.35)'; kreis(c, -33, -15, 3); c.fill(); c.fillStyle = '#ff5a44'; kreis(c, -33, -15, 1.3); c.fill(); c.restore();
  }
  /* Kartenbild: Lichtkegel über dem Werkstattboden */
  function karte(c, W, H, art) {
    c.fillStyle = lin(c, 0, 0, 0, H, [0, '#1a1210'], [.72, '#4a2b18'], [.725, '#2a1a12'], [1, '#150d0a']); c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1; c.beginPath(); for (let k = 1; k < 16; k++) { c.moveTo(W * k / 16, 0); c.lineTo(W * k / 16, H * .72); } c.stroke();
    c.fillStyle = lin(c, 0, 0, 0, H, [0, 'rgba(255,214,140,.5)'], [1, 'rgba(255,190,100,.06)']); zug(c, [W / 2 - 16, 8], [W / 2 + 16, 8], [W / 2 + W * .42, H * .92], [W / 2 - W * .42, H * .92]); c.fill();
    c.fillStyle = rad(c, 0, 0, 1, [0, 'rgba(255,200,120,.5)'], [1, 'rgba(255,190,110,0)']); c.save(); c.translate(W / 2, H * .9); c.scale(W * .44, H * .12); kreis(c, 0, 0, 1); c.fill(); c.restore();
    c.fillStyle = '#0d0806'; c.fillRect(W / 2 - .8, 0, 1.6, 5); c.beginPath(); c.moveTo(W / 2 - 20, 11); c.quadraticCurveTo(W / 2, -4, W / 2 + 20, 11); c.fill(); c.fillStyle = '#fff1c4'; c.beginPath(); c.ellipse(W / 2, 11, 13, 2.6, 0, 0, TAU); c.fill();
    anhaenger(c, W / 2 - 6, H * .9, Math.min((H * .9 - 16) / 60, W / 98), art, .3);
  }

  /* ================= Startseite: Werkstatt am Abend, G ist der Boden ================= */
  const boden = H => H * .457;
  const FAHR = { speiche: 'rgba(230,220,205,.55)', reifen: '#0e0b0a', felge: '#b8aea0', rahmen: '#c93f2c', rahmenLicht: '#ffb48a', lampe: '#fff3c8', haut: '#a96c47', hautDunkel: '#5e3a28', hose: '#33415c', hoseDunkel: '#1a2233', schuh: '#e9dfd0', jacke: '#2f8a86', jackeDunkel: '#17484a', jackeLicht: '#a8f0dc', tasche: '#8a4b26', haar: '#1b120e', helm: '#ffd24a', helmStreif: '#8a5f10' };
  function fahrrad(c, x, y, s, t) {   /* im Montageständer */
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = c.lineJoin = 'round'; const l = (b, f, ...p) => { c.lineWidth = b; c.strokeStyle = f; zug(c, ...p); c.stroke(); };
    l(4, '#1c1310', [27, -30], [27, 18]); l(4, '#1c1310', [12, 18], [42, 18]); l(3, '#1c1310', [27, -30], [16, -30]);
    [[0, t * 1.3], [58, .4]].forEach(([X, a]) => { c.lineWidth = .5; c.strokeStyle = 'rgba(60,34,18,.9)'; c.beginPath(); for (let k = 0; k < 16; k++) { const w = a + k * TAU / 16; c.moveTo(X, 0); c.lineTo(X + 18 * Math.cos(w), 18 * Math.sin(w)); } c.stroke(); c.lineWidth = 2.8; c.strokeStyle = '#17100d'; kreis(c, X, 0, 18.5); c.stroke(); });
    l(3, '#1f7a78', [0, 0], [24, 0], [15, -33], [0, 0]); l(3.4, '#1f7a78', [16, -28], [46, -30], [24, 0]); l(3, '#1f7a78', [45, -38], [58, 0]); l(2.6, '#17100d', [45, -38], [46, -42], [54, -43]); l(3.6, '#17100d', [8, -37], [20, -37]); l(1.8, '#17100d', [24 - 7 * Math.cos(t * .8), -7 * Math.sin(t * .8)], [24 + 7 * Math.cos(t * .8), 7 * Math.sin(t * .8)]);
    c.restore();
  }
  function bau(c, W, H) {
    const G = boden(H), x0 = W * .545, x1 = W * .985, dach = G - 214, n = 5, z = (x1 - x0) / n, tx = x0 + 158, tb = 292, to = G - 142;
    /* Dach mit Oberlichtern */
    for (let i = 0; i < n; i++) { const a = x0 + i * z; c.fillStyle = lin(c, a, 0, a + z, 0, [0, '#120c0e'], [1, '#2d1e1a']); zug(c, [a, dach + 2], [a, dach - 6], [a + z, dach - 50], [a + z, dach + 2]); c.fill();
      c.fillStyle = lin(c, 0, dach - 44, 0, dach, [0, 'rgba(255,205,120,.85)'], [1, 'rgba(255,150,60,.35)']); zug(c, [a + z - 34, dach - 4], [a + z - 34, dach - 30], [a + z - 6, dach - 42], [a + z - 6, dach - 4]); c.fill(); c.strokeStyle = '#17100f'; c.lineWidth = 2; zug(c, [a + z - 20, dach], [a + z - 20, dach - 40]); c.stroke();
      c.strokeStyle = 'rgba(255,190,120,.6)'; c.lineWidth = 1.5; zug(c, [a, dach - 6], [a + z, dach - 50]); c.stroke(); }
    /* Ziegelwand */
    c.fillStyle = lin(c, 0, dach, 0, G, [0, '#3a2420'], [1, '#5c3626']); c.fillRect(x0, dach, x1 - x0, G - dach);
    for (let y = dach, r = 0; y < G; y += 7, r++) for (let x = x0 - (r % 2) * 9, k = 0; x < x1; x += 18, k++) { const q = wirr(r * 71 + k); c.fillStyle = q > .5 ? `rgba(255,170,110,${((q - .5) * .2).toFixed(3)})` : `rgba(10,4,4,${(.06 + q * .3).toFixed(3)})`; const a = Math.max(x, x0), b = Math.min(x + 17, x1); c.fillRect(a, y, b - a, 6); }
    c.fillStyle = '#1b1212'; c.fillRect(x0 - 5, dach - 1, x1 - x0 + 10, 6); c.fillStyle = 'rgba(255,190,120,.5)'; c.fillRect(x0 - 5, dach - 1, x1 - x0 + 10, 1.2);
    /* Fenster */
    [x0 + 28, x0 + 90, x0 + 484, x0 + 540].forEach((x, i) => { c.fillStyle = '#1a1110'; c.fillRect(x - 3, G - 110, 48, 62); c.fillStyle = rad(c, x + 21, G - 96, 60, [0, '#ffdf98'], [1, '#c26a26']); c.fillRect(x, G - 107, 42, 56); c.fillStyle = 'rgba(70,32,12,.75)'; if (i % 2) { c.fillRect(x + 5, G - 68, 32, 17); c.fillRect(x + 12, G - 82, 14, 14); } else { c.beginPath(); c.arc(x + 21, G - 66, 11, 0, TAU); c.fill(); c.fillRect(x + 6, G - 57, 30, 6); }
      c.strokeStyle = '#1a1110'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 21, G - 107); c.lineTo(x + 21, G - 51); c.moveTo(x, G - 80); c.lineTo(x + 42, G - 80); c.stroke(); c.fillStyle = '#6b4a38'; c.fillRect(x - 5, G - 48, 52, 4); });
    /* Halle hinter dem Tor */
    c.fillStyle = '#120b0a'; c.fillRect(tx - 8, to - 8, tb + 16, G - to + 8); c.save(); c.beginPath(); c.rect(tx, to, tb, G - to); c.clip();
    c.fillStyle = lin(c, 0, to, 0, G, [0, '#a85f28'], [.5, '#f2b25c'], [.8, '#d98c3e'], [.805, '#8a5028'], [1, '#c98242']); c.fillRect(tx, to, tb, G - to);
    c.fillStyle = 'rgba(96,48,20,.55)'; c.fillRect(tx + 14, to + 34, 104, 46); c.strokeStyle = '#4d2914'; c.lineWidth = 2.6; c.lineCap = 'round';   /* Werkzeugwand */
    [[24, 0], [38, 1], [52, 2], [66, 0], [80, 1], [96, 2]].forEach(([q, a]) => { const X = tx + q + 4, Y = to + 42; c.beginPath(); c.moveTo(X, Y); c.lineTo(X, Y + 26); c.stroke(); c.beginPath(); if (a === 0) c.arc(X, Y, 4, .8, 5.5); else if (a === 1) { c.moveTo(X - 6, Y); c.lineTo(X + 6, Y); } else c.arc(X, Y + 27, 4, 0, TAU); c.stroke(); });
    c.fillStyle = '#5d3218'; c.fillRect(tx + 8, G - 46, 96, 6); c.fillRect(tx + 14, G - 40, 6, 32); c.fillRect(tx + 90, G - 40, 6, 32); c.fillStyle = '#7c4722'; c.fillRect(tx + 34, G - 40, 40, 22); c.fillStyle = '#2f6f74'; c.fillRect(tx + 24, G - 58, 20, 12); c.fillStyle = '#b53d2a'; c.fillRect(tx + 60, G - 54, 14, 8);
    c.fillStyle = '#6a3a1c'; [30, 58, 86].forEach(d => c.fillRect(tx + tb - 74, to + d, 66, 4)); [[0, 30, '#c98746', 18], [22, 30, '#8f4a24', 14], [42, 30, '#d9a05c', 20], [4, 58, '#2f6f74', 24], [34, 58, '#b9783c', 16], [0, 86, '#a2602e', 20], [26, 86, '#d09048', 28]].forEach(([a, b, f, g]) => { c.fillStyle = f; c.fillRect(tx + tb - 72 + a, to + b - 16, g, 16); });
    c.restore();
    /* Tor oben eingerollt, Kanten im Licht */
    c.fillStyle = '#241817'; c.fillRect(tx - 8, to - 14, tb + 16, 14); c.strokeStyle = 'rgba(255,205,140,.5)'; c.lineWidth = 1; [3, 7, 11].forEach(d => { zug(c, [tx - 8, to - 14 + d], [tx + tb + 8, to - 14 + d]); c.stroke(); }); c.fillStyle = 'rgba(255,214,140,.75)'; c.fillRect(tx - 2, to, 2, G - to); c.fillRect(tx + tb, to, 2, G - to);
    /* Leuchtschrift */
    c.fillStyle = '#160e0f'; c.beginPath(); c.roundRect(tx + 18, dach + 14, tb - 36, 40, 7); c.fill(); c.strokeStyle = 'rgba(255,200,120,.55)'; c.lineWidth = 1.5; c.stroke();
    c.font = '800 31px Bahnschrift, "Arial Narrow", system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ffb52e'; c.fillStyle = '#ffe9ac'; [26, 12, 4].forEach(b => { c.shadowBlur = b; c.fillText('V E L O T E C', tx + tb / 2, dach + 36); }); c.shadowBlur = 0; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    return { tx, tb, to, x0, x1, dach };
  }
  const fest = speicher((c, W, H) => {
    const G = boden(H); c.fillStyle = lin(c, 0, 0, 0, G, [0, '#0a0d1c'], [.4, '#241a33'], [.75, '#7a3a34'], [1, '#e08a3e']); c.fillRect(0, 0, W, G);
    for (let k = 0; k < 90; k++) { c.fillStyle = `rgba(255,240,220,${(.15 + wirr(k) * .6).toFixed(2)})`; const r = wirr(k + 500) > .9 ? 1.4 : .7; kreis(c, wirr(k + 100) * W, wirr(k + 200) * G * .5, r); c.fill(); }
    for (let k = 0; k < 26; k++) { c.save(); c.translate(wirr(k + 60) * W * 1.1, G * (.42 + wirr(k + 90) * .34)); c.scale(150 + wirr(k) * 150, 9 + wirr(k + 30) * 10); c.fillStyle = rad(c, 0, 0, 1, [0, k % 3 ? 'rgba(240,140,90,.2)' : 'rgba(40,24,50,.45)'], [1, 'rgba(0,0,0,0)']); kreis(c, 0, 0, 1); c.fill(); c.restore(); }
    [['#3c2230', 40, 74, 0], ['#1d1219', 22, 64, 300]].forEach(([f, h0, dh, sd], e) => { for (let x = -20, k = 0; x < W; k++) { const b = 34 + wirr(k + sd) * 52, h = h0 + wirr(k + sd + 40) * dh * (x > W * .4 ? 1 : .75); c.fillStyle = f; c.fillRect(x, G - h, b, h); if (wirr(k + sd + 9) > .6) { zug(c, [x, G - h], [x + b / 2, G - h - 14], [x + b, G - h]); c.fill(); } if (e) for (let i = 0; i < 12; i++) if (wirr(k * 13 + i) > .66) { c.fillStyle = `rgba(255,206,120,${(.25 + wirr(k + i) * .55).toFixed(2)})`; c.fillRect(x + 7 + (i % 3) * 13, G - h + 9 + Math.floor(i / 3) * 14, 5, 7); } x += b; } });
    const m = bau(c, W, H);
    /* nasse Straße mit Spiegelung */
    c.fillStyle = lin(c, 0, G, 0, H, [0, '#2a1c1c'], [.25, '#171014'], [1, '#0a0709']); c.fillRect(0, G, W, H - G);
    c.save(); c.beginPath(); c.rect(0, G, W, H - G); c.clip(); c.globalAlpha = .34; c.translate(0, 2 * G + 6); c.scale(1, -1); bau(c, W, H); c.restore();
    c.fillStyle = lin(c, 0, G, 0, G + 190, [0, 'rgba(14,9,12,.15)'], [1, 'rgba(10,7,9,1)']); c.fillRect(0, G, W, H - G);
    c.fillStyle = lin(c, 0, G, 0, G + 150, [0, 'rgba(255,186,96,.42)'], [1, 'rgba(255,170,80,0)']); zug(c, [m.tx, G], [m.tx + m.tb, G], [m.tx + m.tb + 70, G + 150], [m.tx - 70, G + 150]); c.fill();
    for (let k = 0; k < 60; k++) { c.fillStyle = 'rgba(12,8,10,.35)'; c.fillRect(W * .42 + wirr(k) * W * .58, G + 4 + wirr(k + 70) * 110, 40 + wirr(k + 9) * 90, 1.5); }
    c.fillStyle = '#4d3830'; c.fillRect(0, G - 1, W, 4); c.fillStyle = 'rgba(255,200,130,.35)'; c.fillRect(W * .4, G - 1, W * .6, 1);
    /* links dunkel, damit der Text lesbar bleibt */
    c.fillStyle = lin(c, 0, 0, W * .56, 0, [0, 'rgba(10,8,14,.9)'], [.72, 'rgba(10,8,14,.72)'], [1, 'rgba(10,8,14,0)']); c.fillRect(0, 0, W * .56, H);
  });
  function szene(c, W, H, t) {
    const G = boden(H), x0 = W * .545, x1 = W * .985, tx = x0 + 158, tb = 292, to = G - 142, dach = G - 214; fest(c, W, H);
    const sx = x0 + 34; c.fillStyle = '#2c1c1b'; c.fillRect(sx, dach - 74, 22, 58); c.fillStyle = 'rgba(255,180,110,.4)'; c.fillRect(sx + 20.6, dach - 72, 1.4, 48); c.fillStyle = '#2c1c1b'; c.fillRect(sx - 3, dach - 78, 28, 6);
    for (let k = 0; k < 6; k++) { const u = (t * .06 + k / 6) % 1; c.fillStyle = `rgba(255,206,170,${(.17 * (1 - u)).toFixed(3)})`; kreis(c, sx + 11 + u * 90 + Math.sin(t * .4 + k) * 6, dach - 84 - u * 70, 7 + u * 24); c.fill(); }
    c.save(); c.beginPath(); c.rect(tx, to, tb, G - to); c.clip();
    [.27, .7].forEach((q, i) => { const X = tx + tb * q, d = Math.sin(t * .8 + i * 2) * .03; c.save(); c.translate(X, to); c.rotate(d); c.fillStyle = lin(c, 0, 14, 0, 150, [0, 'rgba(255,240,190,.5)'], [1, 'rgba(255,220,150,0)']); zug(c, [-12, 16], [12, 16], [66, 150], [-66, 150]); c.fill(); c.fillStyle = '#2a1711'; c.fillRect(-1, 0, 2, 9); c.beginPath(); c.moveTo(-17, 17); c.quadraticCurveTo(0, 0, 17, 17); c.fill(); c.fillStyle = '#fff8dc'; c.beginPath(); c.ellipse(0, 17, 11, 2.6, 0, 0, TAU); c.fill(); c.restore(); });
    fahrrad(c, tx + 128, G - 30, 1.18, t);
    for (let k = 0; k < 16; k++) { const u = (wirr(k) + t * .015 * (1 + wirr(k + 5))) % 1; c.fillStyle = `rgba(255,246,214,${(.5 * Math.sin(u * Math.PI)).toFixed(2)})`; c.fillRect(tx + wirr(k + 20) * tb, G - u * 130, 1.6, 1.6); }
    c.restore();
    if (Math.sin(t * 1.7) + Math.sin(t * 7.3) > 1.92) { c.fillStyle = 'rgba(22,14,15,.45)'; c.beginPath(); c.roundRect(tx + 19, dach + 15, tb - 38, 38, 6); c.fill(); }   /* die Schrift flackert selten */
    /* Gespann: taucht links aus dem Dunkel auf */
    const s = 1.18, weg = W * .72, x = W * .43 + (t * 46 + 828) % weg, an = Math.min(1, Math.max(0, (x - W * .43) / 130)), a = x / (20 * s); c.save(); c.globalAlpha = an;
    c.fillStyle = lin(c, x + 60, 0, x + 270, 0, [0, 'rgba(255,240,190,.5)'], [1, 'rgba(255,235,180,0)']); zug(c, [x + 62, G - 62], [x + 270, G - 58], [x + 270, G + 12], [x + 150, G + 10]); c.fill();
    c.save(); c.globalAlpha = an * .22; c.translate(0, 2 * G + 8); c.scale(1, -1); gespann(c, x, G + 2, s, a, FAHR, q => anhaenger(q, 0, 0, .95, 'packesel', a * 2.1)); c.restore();
    gespann(c, x, G + 4, s, a, FAHR, q => anhaenger(q, 0, 0, .95, 'packesel', a * 2.1)); c.restore();
  }
  const spur = (c, W, H) => { c.fillStyle = lin(c, 0, 0, 0, H, [0, '#2a1a1c'], [.8, '#5a3322'], [.805, '#231718'], [1, '#120c0e']); c.fillRect(0, 0, W, H); };
  Probe.stile.push({ key: 'a', name: 'Abendlicht', kurz: 'Dunkel und warm wie das alte Velotec, aber mit echtem Licht: Lampenkegel, Glanz auf Metall, Spiegelung auf nasser Straße, schattierte Gesichter.', kopf, anhaenger, karte, szene, spur, dreh: 1 });
})();
