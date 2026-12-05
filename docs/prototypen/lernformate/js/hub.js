/* Lernformate-Prototyp – Übersicht (Hub) und Router. */
(function () {
  'use strict';
  const LF = window.LF;

  const WEG = ['entdecken', 'festigen', 'erklaeren', 'ernstfall'];
  const GRUND = {
    standort: 'Neu hier? Finde in vier Minuten heraus, wo du stehst.',
    entdecken: 'Dein nächster Check wartet. Zwölf Minuten bis zur ersten eigenen Lösung.',
    festigen: 'Entdeckt ist nicht gekonnt. Festige den Check, damit er bleibt.',
    erklaeren: 'Das Rechnen sitzt. Kannst du es auch erklären?',
    ernstfall: 'Bereit für Prüfungsbedingungen? Eine Aufgabe, sechs BE.',
    mix: 'Der Check ist Abi-reif. Halte ihn mit einem Mix wach.',
  };
  const REGELN = [
    ['Eine Bühne, viele Dramaturgien', 'Alle Formate laufen im selben Rahmen: Phasenleiste oben, Inhalt in der Mitte, ein Hauptknopf unten. Bedienung lernt man einmal.'],
    ['Ein Bildschirm, eine Handlung', 'Kein Scrollen durch Stoff. Jeder Schritt verlangt genau eine Aktion und gibt genau eine Rückmeldung.'],
    ['Phasen statt Prozent', 'Die Leiste zeigt die didaktische Dramaturgie (Aktivieren, Verstehen, …), nicht nur einen Füllstand.'],
    ['Rückmeldung erklärt', 'Feedback benennt das Fehlermuster und den nächsten Schritt. Nur das Diagnose- und das Prüfungsformat schweigen bewusst.'],
    ['Ertrag und eine Empfehlung', 'Jedes Format endet mit dem, was jetzt gekonnt wird, dem neuen Stand des Checks und genau einem nächsten Schritt.'],
    ['Kompetenz vor Punkten', 'Motivation kommt vom sichtbaren Aufstieg des Checks (Neu bis Abi-reif). XP und Serie sind Begleitmusik, kein Selbstzweck.'],
    ['Endlich und ehrlich', 'Minutenangabe vorab, klares Ende, kein endloser Feed. Pausen werden empfohlen, wenn Abstand dem Lernen hilft.'],
  ];

  function empfehlung() {
    const st = LF.state.stufe;
    if (st === 0) return LF.state.erledigt.standort ? 'entdecken' : 'standort';
    return ['', 'festigen', 'erklaeren', 'ernstfall', 'mix'][st];
  }

  function karte(f) {
    const typen = Array.from(new Set(f.schritte.map((s) => s.typ)));
    return `<article class="fcard" style="--f:${f.farbe}">
      <header><span class="f-ico">${f.icon}</span><div><h3>${f.name}</h3><p class="f-rolle">${f.rolle}</p></div><span class="f-min">${f.minuten} min</span></header>
      <p class="f-motto">${f.motto}</p>
      <p class="f-kurz">${f.kurz}</p>
      <details><summary>Aufbau und Didaktik</summary>
        <p class="kick">Dramaturgie</p><div class="f-phasen">${f.phasen.map((p) => `<span>${p.name}</span>`).join('<i>→</i>')}</div>
        <p class="kick">Bausteine</p><div class="f-chips">${typen.map((t) => `<span title="${LF.esc(LF.bausteinInfo[t].zweck)}">${LF.bausteinInfo[t].icon} ${LF.bausteinInfo[t].name}</span>`).join('')}</div>
        <p class="kick">Wann</p><p>${f.wann}</p>
        <p class="kick">Ertrag</p><p>${f.ertrag}</p>
        <p class="kick">Prinzipien</p><ul>${f.prinzipien.map((p) => `<li>${p}</li>`).join('')}</ul>
      </details>
      <a class="btn primaer" href="#/f/${f.id}">Ausprobieren</a>
    </article>`;
  }

  function matrix() {
    const fs = LF.reihenfolge.map((id) => LF.formate[id]);
    const keys = Object.keys(LF.bausteinInfo).filter((k) => fs.some((f) => f.schritte.some((s) => s.typ === k)));
    return `<div class="tab-scroll"><table class="bmatrix">
      <thead><tr><th>Baustein</th>${fs.map((f) => `<th style="--f:${f.farbe}"><span>${f.icon}</span>${f.name}</th>`).join('')}</tr></thead>
      <tbody>${keys.map((k) => `<tr><th><span class="b-ico">${LF.bausteinInfo[k].icon}</span>${LF.bausteinInfo[k].name}<small>${LF.bausteinInfo[k].zweck}</small></th>
        ${fs.map((f) => `<td style="--f:${f.farbe}">${f.schritte.some((s) => s.typ === k) ? '<i></i>' : ''}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
  }

  LF.hub = function () {
    const s = LF.state;
    const e = LF.formate[empfehlung()];
    const u = 2 * Math.PI * 34;
    const weg = LF.stufen.map((n, k) => {
      const station = `<div class="station ${k <= s.stufe ? 'an' : ''} ${k === s.stufe ? 'hier' : ''}"><i></i><span>${n}</span></div>`;
      const f = LF.formate[WEG[k]];
      return station + (f ? `<a class="etappe ${k < s.stufe ? 'an' : ''}" href="#/f/${f.id}" style="--f:${f.farbe}"><span>${f.icon} ${f.name}</span><small>${f.minuten} min</small></a>` : '');
    }).join('');
    const mini = (id) => { const f = LF.formate[id]; return `<a class="mini" href="#/f/${id}" style="--f:${f.farbe}"><span>${f.icon}</span><b>${f.name}</b><small>${f.motto}</small></a>`; };

    const app = document.getElementById('app');
    app.innerHTML = `
      <header class="top">
        <div class="brand"><span class="logo">✓</span><b>MatheChecks</b><span class="tag">Lernformate · Prototyp</span></div>
        <div class="top-r">
          <span class="pill" title="Tage in Folge">🔥 <b>${s.streak}</b></span>
          <span class="pill">⚡ <b data-xp>${s.xp}</b> XP · Stufe <b data-xpstufe>${LF.xpStufe()}</b></span>
          <button class="ghost ${s.regie ? 'an' : ''}" id="regieBtn" title="Didaktische Anmerkungen zu jedem Schritt einblenden">🎬 Regie</button>
          <button class="ghost" id="themeBtn" title="Hell / Dunkel">◐</button>
        </div>
      </header>
      <main class="hub">
        <section class="hero" style="--f:${e.farbe}">
          <div class="hero-l">
            <p class="kick">Heute für dich</p>
            <h1>${e.icon} ${e.name}</h1>
            <p class="hero-grund">${GRUND[e.id]}</p>
            <p class="hero-check">${LF.check.bereich} · <b>${LF.check.name}</b></p>
            <div class="hero-cta"><a class="btn primaer gross" href="#/f/${e.id}">Starten</a><span class="dim">${e.minuten} Minuten</span></div>
          </div>
          <div class="hero-r">
            <svg viewBox="0 0 80 80" class="ring"><circle cx="40" cy="40" r="34"/><circle class="r-an" cx="40" cy="40" r="34" stroke-dasharray="${u}" stroke-dashoffset="${u * (1 - s.heute / s.ziel)}"/>
              <text x="40" y="38" text-anchor="middle" class="r-z">${s.heute}/${s.ziel}</text><text x="40" y="52" text-anchor="middle" class="r-t">heute</text></svg>
            <p class="dim klein">${s.heute >= s.ziel ? 'Tagesziel erreicht' : `Noch ${s.ziel - s.heute} bis zum Tagesziel`}</p>
          </div>
        </section>

        <section>
          <h2>Die Reise eines Checks</h2>
          <p class="lead">Formate sind keine Menüpunkte, sondern Etappen. Jedes hebt den Check eine Stufe höher; zwei Begleiter-Paare laufen quer dazu.</p>
          <div class="weg-scroll"><div class="weg">${weg}</div></div>
          <div class="begleiter">
            <div><p class="kick">Wachhalten · jederzeit</p><div class="mini-reihe">${mini('abrufen')}${mini('mix')}</div></div>
            <div><p class="kick">Steuern · bei Bedarf</p><div class="mini-reihe">${mini('standort')}${mini('klinik')}</div></div>
          </div>
        </section>

        <section>
          <h2>Acht Lernformate</h2>
          <p class="lead">Jedes Format hat eine klare Aufgabe, eine eigene Dramaturgie und ein Ende. Mit <b>🎬 Regie</b> blendest du in jedem Schritt die didaktische Absicht ein.</p>
          <div class="grid">${LF.reihenfolge.map((id) => karte(LF.formate[id])).join('')}</div>
        </section>

        <section>
          <h2>Baukasten</h2>
          <p class="lead">Formate sind Kompositionen aus wenigen Bausteinen. Neue Formate entstehen durch neue Reihenfolgen, nicht durch neue Technik.</p>
          ${matrix()}
        </section>

        <section>
          <h2>Regeln der Bühne</h2>
          <ol class="regeln">${REGELN.map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`).join('')}</ol>
        </section>

        <footer class="fuss">
          <span>Isolierter Prototyp · keine Verbindung zur Plattform · Stand nur lokal im Browser</span>
          <button class="link" id="resetBtn">Demo-Stand zurücksetzen</button>
        </footer>
      </main>`;
    document.getElementById('regieBtn').addEventListener('click', (ev) => { LF.setRegie(!LF.state.regie); ev.currentTarget.classList.toggle('an', LF.state.regie); });
    document.getElementById('themeBtn').addEventListener('click', () => LF.setTheme(LF.state.theme === 'light' ? 'dark' : 'light'));
    document.getElementById('resetBtn').addEventListener('click', LF.reset);
    LF.typeset(app);
  };

  function route() {
    const m = location.hash.match(/^#\/f\/(\w+)/);
    if (m && LF.formate[m[1]]) LF.play(m[1]); else LF.hub();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
