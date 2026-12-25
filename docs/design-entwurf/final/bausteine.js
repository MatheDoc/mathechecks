// Gemeinsame Bausteine für Startseiten, D und die neuen Richtungen E bis G
const ic=n=>`<i class="fa-solid fa-${n}" aria-hidden="true"></i>`;
const MIC={'Video':'circle-play','Warm-Up':'fire','Training':'dumbbell','Test':'bullseye','Recall':'brain','Feynman':'chalkboard-user'};
const LBALLE=GEBIETE.flatMap(g=>g.lb.map(([n,c,f])=>({n,c,f,alle:c*6,p:Math.round(f/c/6*100),g:g.k,gn:g.n})));
const lbVon=n=>LBALLE.find(l=>l.n==n);
const MEINE=['Quadratische Funktionen','Binomialverteilung','Tilgungsrechnung','Matrizenrechnung'].map(lbVon);
const GEBBILD={analysis:'Differentialrechnung ganzrationaler Funktionen',stochastik:'Binomialverteilung',la:'Matrizenrechnung',finanz:'Zinseszinsrechnung'};
const gebZahl=g=>`${g.lb.length} Lernbereiche, ${g.lb.reduce((a,l)=>a+l[1],0)} Checks`;
const SATZ='136 Checks in Analysis, Stochastik, Linearer Algebra und Finanzmathematik. Jeder Check ist eine Sache, die du danach kannst, bis zum Abitur.';
const AUSSER=[['list-check','Meine Checks','Deine Check-Auswahl mit Quoten und Fortschritt.'],['gamepad','Spielhalle','Kurzfragen aus deinem Stoff, verpackt in ein Spiel.'],['chess-knight','Planspiele','Führ ein Geschäft und rechne jede Entscheidung selbst durch.']];
const nix=(t,k='')=>`<button class="${k}" title="im Entwurf nicht ausgearbeitet">${t}</button>`;
// nur „Quadratische Funktionen“ ist ausgearbeitet
const goLb=(l,t,k='',a='')=>l.n=='Quadratische Funktionen'?`<button class="${k}" data-go="uebersicht" ${a}>${t}</button>`:`<button class="${k}" title="im Entwurf nicht ausgearbeitet" ${a}>${t}</button>`;
const ring=(p,t)=>`<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${p} Prozent fertig"><circle cx="32" cy="32" r="27" fill="none" stroke="var(--ringg)" stroke-width="7"/><circle cx="32" cy="32" r="27" fill="none" stroke="var(--ringf)" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 32 32)"/><text x="32" y="37.5" text-anchor="middle">${t||p+'%'}</text></svg>`;
const FP=Math.round(FERTIG/ALLE*100);
const LEAD='Doppeltes Tempo bedeutet vierfachen Bremsweg. Warum das so ist und was sich damit berechnen lässt, klärst du in zwölf Checks.';
const phasen=()=>`<ol class="phasen"><li aria-current="step">Idee</li><li>Vormachen</li><li>Mitmachen</li></ol>`;
const FUSS_T='<button class="neben" data-loesung>Lösungen zeigen</button><span class="status" data-status aria-live="polite">Noch nicht richtig: Schau dir an, was rot markiert ist.</span><button class="haupt" data-pruefen>Prüfen</button>';
const FUSS_F='<span class="status">Beispieltexte und Beispielauswertung</span><button class="haupt" data-auswerten>Auswerten</button>';
const WU_TEXT=`<p>An einer Hauswand soll ein rechteckiges Beet entstehen. Für die drei übrigen Seiten gibt es 40\u00a0m Zaun. Die beiden Seiten senkrecht zur Wand sind je $x$\u00a0Meter lang.</p>`;
// Skript in drei Teilen, damit jede Richtung sie selbst setzt
const SK={frage:'Ein Gemüsebeet soll an einer Hauswand angelegt werden. Für die drei übrigen Seiten stehen 40\u00a0m Zaun bereit. Wie lang müssen die Seiten sein, damit das Beet möglichst groß wird?',
 weg:()=>`<p>Sind die beiden Seiten senkrecht zur Wand je ${m('$x$')} Meter lang, bleiben für die Seite parallel zur Wand ${m('$40-2x$')} Meter. Diese Verbindung heißt <b>Nebenbedingung</b>. Einsetzen ergibt die <b>Zielfunktion</b>:</p>`,
 formel:()=>F('A(x)=x(40-2x)=-2x^2+40x'),
 schluss:()=>`<p>Sie ist quadratisch mit ${m('$a<0$')}. Ihr Scheitelpunkt ist der höchste Punkt, also das Maximum: ${m('$A(10)=200$')}. Das beste Beet ist 10\u00a0m tief und 20\u00a0m breit, also kein Quadrat. Die Hauswand kostet nichts, deshalb lohnt es sich, die freie Seite lang zu machen.</p>`,
 schritte:()=>`<ol class="schritte">${TIPPS.map(([a,b])=>`<li><b>${a}</b><span>${m(b)}</span></li>`).join('')}</ol>`};
// Werkzeuge am rechten Rand (D, F, G)
let BLATT=null;
// wie in assets/js/modules/ui/tool-panel.js (MODULE_LOCKS)
const SPERRE={test:{tipps:'Im Test ohne Hilfen',notizen:'Im Test ohne Hilfen'},recall:{tipps:'Im Recall ohne Hilfen',notizen:'Im Recall ohne Hilfen'},feynman:{tipps:'In Feynman erklärst du selbst, ohne Tipps'}};
const WERKZEUG={rechner:['Rechner','calculator'],tipps:['Tipps','lightbulb'],notizen:['Notizen','note-sticky']};
const werkzeug=k=>k=='rechner'?`${modi()}<div class="anz anzeige">${verlauf()}${eingabe()}</div>${tasten()}`:k=='tipps'?`<ul class="merk">${tippsJetzt().map(([a,b])=>`<li><b>${m(a)}</b><span>${m(b)}</span></li>`).join('')}</ul>`:k=='notizen'?`<textarea id="notiz" rows="8" aria-label="Notizen">${aufgSeite()?A().notiz:'Erst die Nebenbedingung, dann einsetzen. Am Ende beide Seiten angeben!'}</textarea>`:'';
const blattHtml=()=>BLATT?`<header><h2>${WERKZEUG[BLATT][0]}</h2><button data-blatt="${BLATT}" aria-label="Schließen">${ic('xmark')}</button></header><div class="inhalt">${werkzeug(BLATT)}</div>`:'';
const werkzeugKnoepfe=(mitText)=>Object.entries(WERKZEUG).map(([k,[n,i]])=>SPERRE[seite]?.[k]?`<button class="zu" aria-disabled="true" data-nix="${SPERRE[seite][k]}">${ic(i)}<span>${n}</span></button>`:`<button data-blatt="${k}" aria-pressed="${BLATT==k}" ${mitText?'':`aria-label="${n}" title="${n}"`}>${ic(i)}${mitText?`<span>${n}</span>`:''}</button>`).join('');
