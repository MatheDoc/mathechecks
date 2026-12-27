'use strict';
/* Avatare der Planspiel-Kapitel (README.md, „Leute“). Leute.kopf(p, name, laune) liefert ein SVG; laune: neutral, erfreut, besorgt.
   p beschreibt eine Person: haut, haar, kleid, augen (Farben), gesicht, frisur, bart, kopf, brille, tracht, schmuck, alt, weich.
   Ohne Browser nutzbar. Der Hintergrund kommt aus --kopf. */
const Leute = (() => {
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const misch = (h, z, u) => { const a = rgb(h), b = rgb(z); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const hell = (h, u) => misch(h, '#ffffff', u), dunkel = (h, u) => misch(h, '#000000', u);
  const GESICHT = {
    oval: 'M67 84C64 46 136 46 133 84C135 106 127 124 114 134Q100 143 86 134C73 124 65 106 67 84Z',
    kantig: 'M66 84C63 46 137 46 134 84L132 110Q129 128 114 136Q100 141 86 136Q71 128 68 110Z',
    rund: 'M64 86C62 46 138 46 136 86C137 112 126 130 113 136Q100 141 87 136C74 130 63 112 64 86Z',
  };
  const LAUNE = {
    neutral: { aussen: 82, innen: 80.5, bogen: 75, oben: 84, unten: 98, blick: 0, neig: 0, wange: .22 },
    erfreut: { aussen: 79.5, innen: 77.5, bogen: 69, oben: 84.5, unten: 94.5, blick: 0, neig: -3, wange: .5 },
    besorgt: { aussen: 86, innen: 73.5, bogen: 77, oben: 82, unten: 98.5, blick: 1.8, neig: 3, wange: .1 },
  };
  let nr = 0;
  function kopf(p, name, laune = 'neutral') {
    if (p.eigen) return p.eigen(name, laune, p);   /* ganz eigener Kopf, etwa ein Drache */
    const l = LAUNE[laune], g = 'kopf' + ++nr, K = GESICHT[p.gesicht || 'oval'], S = dunkel(p.haut, .42), SS = dunkel(p.haut, .62), L = hell(p.haut, .28), HD = dunkel(p.haar, .15), iris = p.augen || '#4a2f1c', lippe = p.weich ? misch(p.haut, '#b03040', .55) : misch(p.haut, '#8a3028', .4), froh = laune === 'erfreut', sorge = laune === 'besorgt';
    const spiegel = f => f + `<g transform="matrix(-1 0 0 1 200 0)">${f}</g>`, strich = (d, f, b, mehr = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" ${mehr}/>`;
    const verlauf = (n, f, a = .25, b = .5) => `<linearGradient id="${g}${n}" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="${hell(f, a)}"/><stop offset=".45" stop-color="${f}"/><stop offset="1" stop-color="${dunkel(f, b)}"/></linearGradient>`;
    const H = `url(#${g}h)`, KL = `url(#${g}s)`;

    /* ----- Gesicht ----- */
    const auge = (x, k) => { const m = `M${x - 9.5} 92Q${x} ${l.oben - 1} ${x + 9.5} 92Q${x} ${l.unten} ${x - 9.5} 92Z`, X = x + l.blick, Y = 91.2 + l.blick * .5;
      return `<g class="lid"><path d="${m}" fill="#f4ece2"/><clipPath id="${g}c${k}"><path d="${m}"/></clipPath><g clip-path="url(#${g}c${k})"><circle cx="${X}" cy="${Y}" r="5" fill="${dunkel(iris, .35)}"/><circle cx="${X}" cy="${Y + .8}" r="3.8" fill="${iris}"/><circle cx="${X}" cy="${Y}" r="2.4" fill="#120c08"/><circle cx="${X - 1.6}" cy="89.4" r="1.5" fill="#fff"/><path d="M${x - 10} 85h20v4.4q-10-4-20 0z" fill="#20100a" opacity=".3"/></g>
        ${strich(`M${x - 10} 92.4Q${x} ${l.oben - 2} ${x + 10} 91.8`, '#1e120c', p.weich ? 2.6 : 2)}${strich(`M${x - 7} 96Q${x} ${l.unten + 1} ${x + 7} 96`, S, 1, 'opacity=".6"')}</g>${strich(`M${x - 8} ${l.oben + 2}Q${x} ${l.oben - 4.5} ${x + 8} ${l.oben + 2}`, S, 1.1, 'opacity=".65"')}`; };
    const braue = (x, v) => strich(`M${x - 11 * v} ${l.aussen}Q${x - 2 * v} ${l.bogen} ${x + 9 * v} ${l.innen}`, p.alt ? dunkel(p.haar, .3) : dunkel(p.haar, .1), p.weich ? 3 : 4.4);
    const mund = froh ? `<path d="M83 117Q100 121.5 117 117Q113 133.5 100 133.5Q87 133.5 83 117Z" fill="#5a1c18"/><path d="M85.6 118.2Q100 122 114.4 118.2Q113.6 122.6 112 124Q100 126.5 88 124Q86.4 122.6 85.6 118.2Z" fill="#fbf4ea"/><path d="M91 131Q100 126.5 109 131Q105 133.5 100 133.5Q95 133.5 91 131Z" fill="#c8645c"/>${strich('M83 117Q100 121.5 117 117M87 126Q92 135 100 135Q108 135 113 126', lippe, 2)}`
      : sorge ? `<path d="M89 125.5Q95 119.5 100 120.5Q105 119.5 111 125.5Q100 124.5 89 125.5Z" fill="${lippe}"/>${strich('M87.5 126.5Q100 119.5 112.5 126.5', SS, 1.9)}${strich('M94 131.5Q100 129 106 131.5', S, 1.4, 'opacity=".6"')}`
      : `<path d="M88 121.2Q94 118.4 100 119.8Q106 118.4 112 121.2Q100 127.6 88 121.2Z" fill="${lippe}"/>${strich('M85.5 119.5Q88 121.5 91 121.4Q100 123.6 109 121.4Q112 121.5 114.5 119.5', SS, 1.7)}`;
    const falten = (froh ? spiegel(strich('M80 110Q76 117 79 124', S, 1.4, 'opacity=".6"')) : sorge ? strich('M97 73v5M103 73.5v4.5', S, 1.3, 'opacity=".6"') : '') + (p.alt ? spiegel(strich('M79 111Q75 118 78 126M69 95l-3-2M69.5 98l-3.5 1M76 101Q83 104.5 90 101.5', S, 1.2, 'opacity=".5"')) + strich('M87 66Q100 63.5 113 66M89 60.5Q100 58.5 111 60.5', S, 1.1, 'opacity=".35"') : '');
    const BART = {
      stoppeln: `<path d="M68 100C70 122 78 130 88 136Q100 143 112 136C122 130 130 122 132 100C126 112 121 112 115 112Q100 107 85 112C79 112 74 112 68 100Z" fill="${p.haar}" opacity=".3"/>`,
      voll: `<path d="M66 92C65 116 72 134 86 143Q100 151 114 143C128 134 135 116 134 92C131 106 124 112 116 112Q108 107.5 100 111Q92 107.5 84 112C76 112 69 106 66 92Z" fill="${H}"/><path d="M85 ${froh ? 117 : 119}Q100 ${froh ? 114 : 116} 115 ${froh ? 117 : 119}Q113 ${froh ? 135 : 129} 100 ${froh ? 135 : 129}Q87 ${froh ? 135 : 129} 85 ${froh ? 117 : 119}Z" fill="${dunkel(p.haut, .18)}"/>${strich('M74 116Q79 132 90 139M100 134V146M126 116Q121 132 110 139', hell(p.haar, .3), 1.3, 'opacity=".4"')}`,
      schnurr: `<path d="M81 118Q90 109 100 113Q110 109 119 118Q108 119 100 116.5Q92 119 81 118Z" fill="${HD}"/>`,
    };
    const bart = (p.bart || '').split(' ').filter(b => b !== 'schnurr').map(b => BART[b] || '').join(''), schnurr = /schnurr|voll/.test(p.bart || '') ? BART.schnurr : '';
    const brille = p.brille ? `<g fill="none" stroke-linecap="round"><path d="M71 88Q71 81.5 78 81.5H90Q96.5 81.5 96 89Q95 102.5 84 102.5Q72 102.5 71 88ZM129 88Q129 81.5 122 81.5H110Q103.5 81.5 104 89Q105 102.5 116 102.5Q128 102.5 129 88Z" fill="rgba(255,225,180,.1)" stroke="${p.brille === true ? '#2b1712' : p.brille}" stroke-width="3"/><path d="M96 88Q100 85 104 88M71 87L66 89M129 87L134 89" stroke="${p.brille === true ? '#2b1712' : p.brille}" stroke-width="2.6"/><path d="M75 90Q75 85 80 84.5M108 90Q108 85 113 84.5" stroke="#ffe9c4" stroke-width="1.7" opacity=".85"/></g>` : '';

    /* ----- Haare: [hinter dem Kopf, davor] ----- */
    const glanz = d => strich(d, hell(p.haar, .3), 1.7, 'opacity=".4"'), locke = P => P.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${H}"/>`).join('') + P.filter((_, i) => i % 2 === 0).map(([x, y, r]) => strich(`M${x - r * .55} ${y - r * .1}Q${x - r * .3} ${y - r * .65} ${x + r * .3} ${y - r * .55}`, hell(p.haar, .35), 1.5, 'opacity=".5"')).join('');
    const streng = `<path d="M64 92C56 32 144 32 136 92C133 74 126 64 100 62C74 64 67 74 64 92Z" fill="${H}"/>${glanz('M76 66Q82 50 98 46M88 63Q92 52 102 46M124 67Q120 52 106 46')}`;
    const kurz = `<path d="M65 90C54 34 98 32 112 37C142 36 144 64 135 90L131 76C131 68 126 63 118 62C104 66 88 66 76 62C70 66 69 72 69 76Z" fill="${H}"/>`;
    const FRISUR = {
      lang: [`<path d="M100 36C56 34 52 74 55 104C57 128 49 144 57 156C76 166 124 166 143 156C151 144 143 128 145 104C148 74 144 34 100 36Z" fill="${H}"/>`,
        `<path d="M104 45C78 43 66 62 65 86C64 104 60 122 60 140C50 128 53 104 55 84C57 52 76 35 102 36C128 35 145 54 145 84C147 104 150 128 140 140C140 122 136 104 135 86C131 74 118 64 104 45Z" fill="${H}"/>${glanz('M96 45Q72 50 64 88M108 44Q134 50 137 90M90 46Q70 56 62 116M114 47Q136 60 139 118')}<path d="M104 45C96 60 82 68 66 80C68 58 80 43 104 45Z" fill="${HD}"/>${glanz('M99 47C90 58 80 64 70 71')}`],
      welle: [`<path d="M100 34C54 32 46 70 52 96C46 112 50 128 64 132Q100 140 136 132C150 128 154 112 148 96C154 70 146 32 100 34Z" fill="${H}"/>`,
        `<path d="M94 46C76 48 68 64 66 84C64 98 72 112 62 130C46 126 46 110 52 96C46 68 58 34 100 34C142 34 154 68 148 96C154 110 154 126 138 130C128 112 136 98 134 84C130 66 112 60 94 46Z" fill="${H}"/>${glanz('M92 42Q66 48 60 82Q58 98 58 118M106 40Q138 46 142 82Q142 100 144 118M100 50Q124 62 132 74')}`],
      bob: [`<path d="M100 36C54 34 52 76 53 104Q52 122 58 130H142Q148 122 147 104C148 76 146 34 100 36Z" fill="${H}"/>`,
        `<path d="M66 132C54 128 52 106 54 86C56 52 76 36 100 36C124 36 144 52 146 86C148 106 146 128 134 132C135 114 137 98 134 78Q100 66 66 78C63 98 65 114 66 132Z" fill="${H}"/>${glanz('M78 72Q80 54 96 44M90 70Q92 54 102 44M112 70Q112 54 106 44M126 74Q124 56 110 44M60 84Q58 104 61 124')}`],
      locken: [locke([[56, 74, 16], [51, 94, 15], [54, 114, 14], [144, 74, 16], [149, 94, 15], [146, 114, 14], [66, 52, 17], [134, 52, 17], [100, 38, 19]]), locke([[66, 66, 11], [73, 52, 13], [87, 43, 14], [103, 41, 14], [118, 46, 13], [130, 56, 12], [135, 69, 10], [82, 59, 9], [97, 56, 10], [112, 58, 9], [124, 66, 8]])],
      dutt: [`<circle cx="100" cy="33" r="15.5" fill="${H}"/>${glanz('M90 26Q96 17 107 20M92 34Q100 40 110 35')}`, streng],
      kurz: ['', kurz + glanz('M74 58Q82 44 100 41M90 61Q98 48 114 43M112 62Q120 52 128 52')],
      scheitel: ['', `<path d="M65 92C56 40 84 32 104 35C138 32 144 62 135 92L131 74C126 64 104 66 82 52C76 58 70 66 69 76Z" fill="${H}"/>${glanz('M84 50Q100 38 122 44M92 55Q112 46 130 60')}`],
      kranz: ['', `<path d="M66 72C60 82 63 96 67 104L71 90L72 76ZM134 72C140 82 137 96 133 104L129 90L128 76Z" fill="${H}"/><ellipse cx="86" cy="60" rx="13" ry="6" fill="#fff" opacity=".2" transform="rotate(-24 86 60)"/>`],
      seiten: ['', `<path d="M65 70C62 80 64 92 66 100L70 88L72 72ZM135 70C138 80 136 92 134 100L130 88L128 72Z" fill="${p.haar}"/>`],
      zopf: [`<path d="M128 108Q156 112 148 140Q142 160 128 168Q136 142 122 124Z" fill="${H}"/>`, `<path d="M65 70C62 80 64 92 66 104L71 88L72 72ZM135 70C138 80 137 96 133 108L129 88L128 72Z" fill="${H}"/>`],
    };
    const [hinten, vorn] = FRISUR[p.frisur || 'kurz'];

    /* ----- Kopfbedeckung ----- */
    const deck = p.deck || '#cf4530', KOPF = {
      kappe: `<path d="M64 76C58 34 142 34 136 76Q100 64 64 76Z" fill="url(#${g}k)"/>${strich('M100 41Q101 54 100 67M82 46Q76 56 75 70M118 46Q124 56 125 70', dunkel(deck, .4), 1.1, 'opacity=".7"')}<circle cx="100" cy="42" r="2.6" fill="${dunkel(deck, .25)}"/><path d="M62 77Q100 58 138 77Q142 84 134 84Q100 70 66 84Q58 84 62 77Z" fill="${dunkel(deck, .3)}"/>${strich('M63 77Q100 59 137 77', hell(deck, .45), 1.4, 'opacity=".8"')}${p.zeichen === 'V' ? '<path d="M92.5 50.5L100 63.5L107.5 50.5L103.5 50.5L100 57L96.5 50.5Z" fill="#ffd98a"/>' : ''}`,
      helm: `<path d="M61 74C54 26 146 26 139 74Q100 62 61 74Z" fill="url(#${g}k)"/><path d="M92 36.5Q100 33.5 108 36.5L110 66Q100 64 90 66Z" fill="${hell(deck, .22)}"/>${strich('M74 44Q68 54 67 66M126 44Q132 54 133 66', dunkel(deck, .35), 1.6, 'opacity=".6"')}<path d="M54 76Q100 56 146 76Q149 84 140 83Q100 69 60 83Q51 84 54 76Z" fill="${dunkel(deck, .18)}"/>${strich('M55 76Q100 57 145 76', hell(deck, .55), 1.5, 'opacity=".85"')}${strich('M72 47Q80 38 90 36', '#fff', 3, 'opacity=".45"')}`,
      funk: `${strich('M63 88C56 24 144 24 137 88', '#c3ced8', 6)}${strich('M65 80C62 32 122 26 134 62', '#ffffff', 1.6, 'opacity=".7"')}<rect x="54" y="82" width="14" height="27" rx="7" fill="#28333d"/><rect x="132" y="82" width="14" height="27" rx="7" fill="#1b232b"/><rect x="56" y="85" width="4" height="20" rx="2" fill="#6d7d8b"/>${strich('M61 106Q64 128 86 128', '#28333d', 3)}<ellipse cx="88" cy="128" rx="5" ry="3.4" fill="#28333d"/>`,
    }, bedeckt = p.kopf === 'kappe' || p.kopf === 'helm';
    const decke = p.kopf ? (bedeckt ? '<path d="M67 85Q100 72 133 85Q132 92 128 90Q100 78 72 90Q68 92 67 85Z" fill="#1a0c06" opacity=".34"/>' : '') + KOPF[p.kopf] : '';

    /* ----- Kleidung ----- */
    const kd = p.kleid, leib = `<path d="M18 206C20 168 52 157 82 150Q100 166 118 150C148 157 180 168 182 206Z" fill="${KL}"/>`, naht = strich('M48 172Q44 186 46 206M152 172Q156 186 154 206', dunkel(kd, .45), 1.6), kragen = f => `<path d="M82 148L72 157L88 176L100 164L112 176L128 157L118 148L100 163Z" fill="${f}"/>${strich('M72 157L88 176L100 164L112 176L128 157', dunkel(f, .35), 1.2, 'opacity=".6"')}`;
    const TRACHT = {
      blazer: `${leib}${naht}<path d="M82 150L100 190L118 150L112 146H88Z" fill="#f2e6d4"/><path d="M83 148L74 158L92 180L100 192L108 180L126 158L117 148L100 180Z" fill="${dunkel(kd, .22)}"/>${strich('M74 158L92 180', hell(kd, .4), 1.3, 'opacity=".7"')}`,
      anzug: `${leib}${naht}<path d="M82 150L100 200L118 150L112 146H88Z" fill="#f6f0e6"/><path d="M95 160H105L103 168L107 196L100 206L93 196L97 168Z" fill="${p.krawatte || '#b23a2c'}"/><path d="M97 168L99 200L93 196Z" fill="#fff" opacity=".18"/><path d="M83 148L72 160L90 182L98 206H102L110 182L128 160L117 148L101 196H99Z" fill="${dunkel(kd, .25)}"/>${strich('M72 160L90 182L97 204', hell(kd, .4), 1.3, 'opacity=".7"')}<path d="M82 147L100 162L90 170L78 154ZM118 147L100 162L110 170L122 154Z" fill="#fffaf0"/>`,
      latz: `<path d="M16 206C18 168 50 158 80 150Q100 166 120 150C150 158 182 168 184 206Z" fill="#d8cdbd"/><path d="M16 206C18 168 42 161 66 154L76 206ZM184 206C182 168 158 161 134 154L124 206Z" fill="${KL}"/><path d="M62 154L70 153L80 206H70ZM138 154L130 153L120 206H130Z" fill="${hell(kd, .16)}"/><path d="M74 180H126V206H74Z" fill="${dunkel(kd, .1)}"/>${strich('M74 180H126', hell(kd, .45), 1.3, 'opacity=".7"')}<circle cx="75" cy="183" r="3.4" fill="#e6c27a"/><circle cx="125" cy="183" r="3.4" fill="#e6c27a"/>${strich('M82 151Q100 166 118 151', '#a99a86', 2)}`,
      hemd: `<path d="M84 146L100 180L116 146Z" fill="${dunkel(p.haut, .12)}"/>${leib.replace('Q100 166 118 150', 'L100 182L118 150')}${naht}${kragen(hell(kd, .14)).replace(/L100 16[34]/g, 'L100 182')}${strich('M100 182V206', dunkel(kd, .4), 1.4)}`,
      pulli: `${leib}${naht}<path d="M80 146Q100 160 120 146L123 158Q100 174 77 158Z" fill="${hell(kd, .12)}"/>${strich('M84 150V160M92 154V164M100 155V166M108 154V164M116 150V160', dunkel(kd, .3), 1.2, 'opacity=".6"')}`,
      weste: `${leib}${naht}${kragen(dunkel(kd, .3))}<path d="M54 160L66 155L78 206H64ZM146 160L134 155L122 206H136Z" fill="#f3e7a0"/>${strich('M54 160L64 206M146 160L136 206', '#fffbe0', 1.4, 'opacity=".8"')}`,
      uniform: `${leib}${naht}<path d="M81 147Q100 162 119 147L121 158Q100 176 79 158Z" fill="${dunkel(kd, .3)}"/>${strich('M79 158Q100 176 121 158M100 168V206', p.besatz || '#ffb454', 2.4)}<path d="M36 170L56 162L58 168L36 177ZM164 170L144 162L142 168L164 177Z" fill="${p.besatz || '#ffb454'}"/>`,
      bluse: `<path d="M82 146L100 172L118 146Z" fill="${dunkel(p.haut, .1)}"/>${leib.replace('Q100 166 118 150', 'Q100 186 118 150')}${naht}${strich('M82 150Q100 186 118 150', hell(kd, .35), 2.4)}`,
    };
    const SCHMUCK = { perlen: `<path d="M81 150Q100 180 119 150" fill="none" stroke="#fbf0dc" stroke-width="5.2" stroke-dasharray=".1 6.2" stroke-linecap="round"/>`, ohrringe: spiegel('<circle cx="64" cy="112" r="3.6" fill="#ffd56a"/><circle cx="63" cy="111" r="1.2" fill="#fff"/>') };
    const schmuck = (p.schmuck || '').split(' ');

    return `<svg viewBox="0 0 200 200" role="img" aria-label="${name}"><defs>${verlauf('h', p.haar, .18)}${verlauf('s', kd)}${bedeckt ? verlauf('k', deck, .3) : ''}
      <linearGradient id="${g}f" x1="0" y1=".1" x2="1" y2=".5"><stop offset="0" stop-color="${L}"/><stop offset=".45" stop-color="${p.haut}"/><stop offset="1" stop-color="${dunkel(p.haut, .3)}"/></linearGradient>
      <radialGradient id="${g}b" cx=".28" cy=".22" r=".95"><stop offset="0" stop-color="#ffc987" stop-opacity=".62"/><stop offset=".45" stop-color="#ffb060" stop-opacity=".12"/><stop offset="1" stop-color="#05040a" stop-opacity=".62"/></radialGradient>
      <radialGradient id="${g}w"><stop offset="0" stop-color="#e2604a"/><stop offset="1" stop-color="#e2604a" stop-opacity="0"/></radialGradient><clipPath id="${g}r"><circle cx="100" cy="100" r="96"/></clipPath><clipPath id="${g}g"><path d="${K}"/></clipPath></defs>
      <circle cx="100" cy="100" r="97" style="fill:var(--kopf)"/><circle cx="100" cy="100" r="97" fill="url(#${g}b)"/><g clip-path="url(#${g}r)"><g fill="#ffd79a"><circle cx="32" cy="58" r="12" opacity=".2"/><circle cx="20" cy="94" r="7" opacity=".16"/><circle cx="172" cy="52" r="8" opacity=".12"/></g>
      <g transform="translate(-15 -17) scale(1.15)"><g transform="rotate(${l.neig} 100 150)">${hinten}</g><path d="M84 126H116V152Q100 170 84 152Z" fill="${dunkel(p.haut, .28)}"/>${TRACHT[p.tracht || 'hemd']}${schmuck.includes('perlen') ? SCHMUCK.perlen : ''}
      <g transform="rotate(${l.neig} 100 150)"><path d="M84 132Q100 148 116 132V140Q100 156 84 140Z" fill="${SS}" opacity=".5"/><path d="M68 88Q58 84 60 97Q62 108 70 107Z" fill="${p.haut}"/><path d="M132 88Q142 84 140 97Q138 108 130 107Z" fill="${dunkel(p.haut, .3)}"/>
        <path d="${K}" fill="url(#${g}f)"/><g clip-path="url(#${g}g)"><path d="M118 40Q132 84 119 112Q113 128 96 146H150V40Z" fill="${S}" opacity=".3"/><ellipse cx="79" cy="109" rx="13" ry="9" fill="url(#${g}w)" opacity="${l.wange}"/><ellipse cx="121" cy="109" rx="13" ry="9" fill="url(#${g}w)" opacity="${l.wange * .8}"/></g>
        ${bart}${auge(83, 0)}${auge(117, 1)}${braue(83, 1)}${braue(117, -1)}<path d="M103 88Q106 101 109 107Q108 112 101 112Q104 104 103 88Z" fill="${S}" opacity=".5"/>${strich('M99 86Q98 98 97 105', L, 2.6, 'opacity=".6"')}${strich('M92.5 109.5Q95 113.5 100 112.8Q105 113.5 108 109.5', S, 1.7)}
        ${mund}${schnurr}${falten}${schmuck.includes('ohrringe') ? SCHMUCK.ohrringe : ''}${vorn}${decke}${brille}</g></g></g><circle cx="100" cy="100" r="96" fill="none" stroke="#ffd9a4" stroke-opacity=".45" stroke-width="3"/></svg>`;
  }
  return { kopf };
})();
if (typeof module !== 'undefined') module.exports = Leute;
