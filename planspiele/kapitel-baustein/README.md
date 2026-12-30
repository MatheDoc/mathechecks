# Baustein für Planspiel-Kapitel

Gemeinsamer Teil aller Kapitel nach `docs/plattform/spiele-kapitelmuster.md` (dort stehen die Regeln, hier die Technik). Auf dem Baustein laufen diese Kapitel, die zugleich Vorlagen sind: vier im Planspiel `velotec-1/`, fünf in `velotec-2/`, vier in `aussenposten-1/`, sechs in `bude-1/`, sechs in `deadstock-1/`. Zwei Prototypen von vor dem Umzug liegen noch in `docs/prototypen/`.

| Kapitel | Ansehen für |
|---|---|
| `planspiele/velotec-1/preiskampf/` | Kurven, Taschenrechner mit x, Tabelle mit mehreren Größen im Bericht |
| `planspiele/velotec-1/patent/` | Entscheidung mit Rat, der in die Irre führt, Figuren und Diagramm nebeneinander im Lauf, Gegenrechnung in Python |
| `planspiele/velotec-1/lehrjahr/` | nur Ablesen: großes Diagramm ohne Terme, Prüfung der Ablesbarkeit, Wechsel des Diagramms im Kapitel |
| `planspiele/velotec-1/eigenbau/` | Funktionen mit Parameter: Kurvenschar, Funktionsrechner, der x und Parameter einsetzt, mehrere neue Lagen nacheinander |
| `planspiele/velotec-2/ansturm/` | Funktionen der Zeit: Diagramm mit negativen Werten, erst nur Ablesen, dann Terme mit $e$, Taschenrechner mit t |
| `planspiele/velotec-2/auflage/` | Fläche unter dem Graphen: Gitter mit festen Kästchen, erst schätzen, dann mit gegebener Stammfunktion rechnen, Vorrat im Lauf |
| `planspiele/velotec-2/preisfrage/` | Marktdiagramm mit Angebot und Nachfrage, neue Kurve als Ereignis, Funktionen mit $\ln$ oder Gleichungslöser |
| `planspiele/velotec-2/sonderedition/` | Flächen im Marktdiagramm, die im Lauf wachsen, Stammfunktionen im Rechner |
| `planspiele/velotec-2/rohstoffpoker/` | Marktgleichgewicht mit Parameter: Kurvenschar, Parameter aus einer Vorgabe bestimmen, Umschlag neben dem Diagramm |
| `planspiele/bude-1/abendshow/` | Diagramm mit Ablesen, eigener Rechner, Ausfall eines Werkzeugs, Zufall im Lauf |
| `planspiele/aussenposten-1/funksprueche/` | mehrere Zahlen als Antwort, eigener Stand und eigene Knöpfe (`neu`, `aktionen`), Matrizenrechner, Matrix mit fehlender Spalte |
| `planspiele/aussenposten-1/tonne/` | Umschlag und Preisachse im Lauf, Antworten mit Minuszeichen, Matrizenrechner mit Zeilen, Plus und Minus, Notizen, die nach dem Ereignis veralten |
| `planspiele/aussenposten-1/strandgut/` | Entscheidung mit zwei Feldern, von denen eins 0 bleibt, Inverse mit Brüchen, Matrizen wechseln mit dem Ereignis |
| `planspiele/aussenposten-1/abflug/` | Entscheidung mit vier Feldern und einem zweiten Knopf („Absagen“) über `aktionen`, Gleichungssystem im Matrizenrechner, ein Lauf für zwei Entscheidungen |
| `planspiele/bude-1/erbe/` | eigener Rechner mit `rechenfeld` und `wertknopf` (Verteilungstabelle), der erst nach dem Ereignis dazukommt, Zufall Spiel für Spiel im Lauf |
| `planspiele/bude-1/plakat/` | Entscheidung mit zwei Feldern, Gleichungslöser für zwei Unbekannte, Werkzeug wechselt mit dem Ereignis, Plakat als gezeichnete Unterlage |
| `planspiele/bude-1/sendung/` | Entscheidung mit wechselnder Einheit (Stück oder Prozent), Fälle unterschiedlich häufig (`oft` in `Kern.fall`), Unterlage nur bei einer Frage |
| `planspiele/bude-1/gezinkt/` | zwei Verteilungen auf einer Achse mit beweglicher Grenze, Frage zum Antippen neben Zahlenfragen, viele Räder zugleich im Lauf |
| `planspiele/bude-1/kleingedruckt/` | Diagramm, das den Eingaben im Rechner folgt, Entscheidung nur in Zehnerschritten, Unterlage mit unleserlicher Stelle, berechnete Kurve über ausgelosten Säulen im Lauf |
| `docs/prototypen/aussenposten-funksprueche/` | dasselbe Kapitel als Prototyp, vor dem Umzug ins Spiel |
| `planspiele/unter-null-1/funkstille/` | Gleichungsumformer mit frei eingegebenen Schritten, Diagramm mit eigener Gerade, Bild und Graph nebeneinander im Lauf |
| `planspiele/unter-null-1/rendezvous/` | Zuordnung mit drei Zahlenfeldern (Funksprüche zu Graphen), kleine Graphen als Kacheln |
| `planspiele/unter-null-1/auftauchen/` | Lauf, bei dem das Bild selbst das Diagramm ist |

Die Velotec-Kapitel teilen sich `planspiele/velotec-gemeinsam/`: Kostenfunktion, Gleichungen und die Anhänger beider Stufen (`kosten.js`), Rechnerkarte mit zweiseitigem Gleichungslöser, Funktionsrechner und Diagramm mit Ablesen (`werkzeug.js`), alles Gezeichnete samt den Personen (`bilder.js`), Aussehen (`velotec.css`). Für den Außenposten gilt dasselbe mit `planspiele/aussenposten-gemeinsam/` (Aufbau in `planspiele/aussenposten-1/README.md`), für die Bude mit `planspiele/bude-gemeinsam/` (`planspiele/bude-1/README.md`), für die Nachspielzeit mit `planspiele/nachspielzeit-gemeinsam/` (`planspiele/nachspielzeit-1/README.md`), für Nachtschalter mit `planspiele/nachtschalter-gemeinsam/` (`planspiele/nachtschalter-1/README.md`).

Kein Build: Alles sind klassische Skripte mit relativen Pfaden, `index.html` startet per Doppelklick. Formeln kommen von MathJax (CDN).

| Datei | Inhalt |
|---|---|
| `kern.js` | `Kern`: Zufall, Zahlen, Taschenrechner, Punkte, Rückmeldung. Ohne Browser nutzbar. |
| `kapitel.js` | `Kapitel`: Auswahl, Fragen, Entscheidungen, Lauf, Bericht, Bilanz, Punktestand |
| `leute.js` | `Leute`: zeichnet die Avatare mit drei Gesichtsausdrücken. Ohne Browser nutzbar. |
| `spiel.js` | `Spiel`: Rahmen eines Planspiels mit Startseite, Schlössern und Punktestand; gibt den Kapiteln ihren Stand und die Wege weiter |
| `kapitel.css` | Gerüst und Bausteine, ohne Farben |
| `pruefe.js` | gemeinsamer Teil der Logikprüfungen (Deno) |
| `pruefe_bild.py`, `pruefe_bild.html` | spielt Kapitel in Edge durch und misst jeden Bildschirm |
| `pruefe_spiel.html` | prüft den Rahmen eines Planspiels, Aufruf über `pruefe_bild.py --spiel` |

## Ein Planspiel aus Kapiteln

Vorbild ist `planspiele/velotec-1/`. Ein Spiel bringt nur mit:

- **`plan.js`:** `const SPIEL = Spiel({ … })` mit `key` (Ordnername, Kennung im Speicher), `marke` (Kopfzeile), `titel`, `gebiet`, `guthaben`, `text`, `stufen` (`name`, `thema`, `kapitel`) und `checks` (Texte der Links ins Training je `check_id`). Ein Kapitel hat `key` (zugleich sein Ordner), `title`, `kurz` und `checks`. Mit `folgt: true` ist es nur angekündigt: Es steht auf der Startseite, zählt nicht zur Kette und sperrt nichts. Kennungen aus Kleinbuchstaben, Ziffern und Bindestrichen, höchstens 30 Zeichen; sie ändern sich nie.
- **`index.html`:** die Startseite. Setzt die Farben, lädt `spielstand.js`, `kasse.js`, `kern.js`, `leute.js`, `kapitel.js`, `spiel.js`, `plan.js` und ruft `SPIEL.startseite({ kulisse, bilder })` auf. `bilder` zeichnet je Kapitel die Karte. `kulisse(c, W, H, t, { boden, links, stufen })` bekommt zusätzlich den freien Platz rechts neben dem Text: `boden` ist seine Unterkante, `links` sein linker Rand. Dorthin gehört ein Blickfang. Mit `lang: true` reicht die Kulisse über die ganze Seite statt nur über den ersten Bildschirm; `stufen` nennt dafür je Stufe ihre Oberkante `y` und die freie Fläche rechts neben den Karten `frei: { x, y, b, h }` (Beispiel: `velotec-1/index.html`).
- **Startseite:** Stufen untereinander, je Stufe eine Zeile mit bis zu drei Kapiteln nebeneinander (Autor, 2026-12-23). Sie darf scrollen, die Kulisse scrollt mit dem Kopf weg. Reicht die Kulisse über die ganze Seite (`lang: true`), zeichnet sie nur, was zu sehen ist: `if (Kapitel.sichtbar(y0, y1)) …`.
- **Karten der Startseite** nennen unter dem Kurztext klein die Kompetenzen, gebildet aus `checks` (Form „Lernbereich Nummer: Kompetenz“).
- **je Kapitel ein Ordner** wie unten beschrieben. Bilder, die mehrere Kapitel oder die Startseite brauchen, stehen in einem gemeinsamen Ordner (Vorbild `velotec-gemeinsam/bilder.js`).

Ein Kapitel ans Spiel anschließen: dieselben Skripte vor `logik.js` laden und `Kapitel.starte` statt `schluessel` und `guthaben` die Angabe `spiel: SPIEL.kapitel('<key>')` geben. `texte.marke`, `texte.kapitel` und `texte.start.ueber` kommen dann aus dem Plan. Das Übrige macht der Rahmen:

- **Schloss:** Ein gesperrtes Kapitel führt zur Startseite. Vorher wird der Abgleich mit dem Konto abgewartet (höchstens 6 s), damit ein neues Gerät niemanden aussperrt. Sprungmarken (`#schritt=n`) und `?frei` umgehen das.
- **Melden:** genau einmal, wenn die Bilanz erscheint, über `Kasse.punkte` (`planspiele/README.md`). Abgebrochene Durchgänge und Sprungmarken melden nichts.
- **Punkte oben rechts:** im ersten Durchgang der Stand im Spiel (Startguthaben, beste Ergebnisse der anderen Kapitel, dieser Durchgang). Bei einer Wiederholung zählt nur ein besseres Ergebnis, dann steht dort der Durchgang neben dem bisher besten.
- **Bilanz:** weiter zum nächsten Kapitel, zur Übersicht, andere Auswahl, noch einmal. Links ins Training zu den Checks des Kapitels, wenn eine Frage nicht allein gelöst wurde oder eine Entscheidung daneben lag.

## Neues Kapitel anlegen

1. Ordner im Spiel anlegen, darin `logik.js` und `index.html` wie unten. Das Beispiel läuft als Prototyp ohne Planspiel, wenn sein Ordner neben `kapitel-baustein/` liegt.
2. Zahlenziehung, Fragen und Wertung in `logik.js` fertigstellen und mit `pruefe_logik.js` prüfen, erst danach die Oberfläche bauen.
3. `pruefe_bild.py` laufen lassen und von jedem Bildschirmtyp eine Aufnahme ansehen.
4. Kurze `README.md` im Kapitel: Ablauf, Fälle, Wertung, Besonderheiten.

`logik.js`:

```js
'use strict';
const Limostand = (() => {
  const { zufall, zahl, ganz, KLEIN, GROSS } = Kern;
  const LEUTE = { wirtin: 'Wirtin', fahrer: 'Fahrer' };
  const FAELLE = { wetter: ['kuehl', 'heiss'], kiste: ['klein', 'gross'] };
  const STAENDE = [
    { key: 'hof', name: 'Schulhof', unter: 'Klein', text: 'Verkauft wird in der großen Pause.', g: [50, 80] },
    { key: 'park', name: 'Stadtpark', unter: 'Mittel', text: 'Am Sonntag gut besucht.', g: [90, 140] },
    { key: 'see', name: 'Badesee', unter: 'Groß', text: 'Schlange bis zum Steg.', g: [180, 290] },
  ];
  function partie(key, seed, wunsch, letzte) {
    const f = Kern.fall(FAELLE, seed, wunsch, letzte), stand = STAENDE.find(a => a.key === key), z = zufall(seed);
    const gaeste = z.aus(...stand.g), je = 2, mehr = f.wetter === 'heiss' ? 3 : 1, inhalt = f.kiste === 'klein' ? 24 : 40;
    return { ...f, stand, gaeste, je, mehr, inhalt, soll: Math.ceil(gaeste * mehr / inhalt) };
  }
  function fragen(s) {
    const bekannt = [[s.gaeste, 'die Zahl der Gäste'], [s.inhalt, 'der Inhalt einer Kiste']].map(([wert, name]) => ({ wert, name })), n = s.gaeste * s.je;
    return [
      { id: 'glaeser', wer: 'wirtin', wert: KLEIN, einheit: 'Gläser', soll: n, tol: 0, bekannt, frage: `Wie viele Gläser schenken wir aus, wenn jeder Gast ${s.je} trinkt?`,
        tipp: 'Gesucht ist die Zahl der Gläser für alle Gäste.', weg: `$${s.gaeste}\\cdot ${s.je}=${n}$`, merke: `Bei ${s.je} Gläsern je Gast: ${zahl(n)} Gläser` },
      { id: 'kisten', wer: 'fahrer', wert: GROSS, einheit: 'Kisten', soll: Math.ceil(n / s.inhalt), tol: 0, bekannt, frage: `Wie viele Kisten zu je ${s.inhalt} Gläsern sind das mindestens?`,
        tipp: 'Teile und überlege, in welche Richtung gerundet wird.', weg: `$${n}:${s.inhalt}\\approx ${Kern.tz(n / s.inhalt, 2)}$, aufgerundet ${Math.ceil(n / s.inhalt)} Kisten.`, merke: `Dafür nötig: ${Math.ceil(n / s.inhalt)} Kisten` },
    ];
  }
  const rueckmeldung = (f, v) => Kern.rueckmeldung(f, v, { schreibe: x => zahl(x), nah: () => 0, knapp: () => '' });
  const werte = (s, k) => ({ k, stufe: k === s.soll ? 'gut' : k === s.soll + 1 ? 'brauchbar' : 'daneben' });
  function bericht(s, w) {
    const n = s.gaeste * s.mehr, zeile = (name, k, art) => [name, k, zahl(k * s.inhalt), zahl(n), art];
    return { kopf: w.k < s.soll ? 'Die Limo ging aus.' : 'Alle haben etwas bekommen.', wahl: `Du hast ${w.k} Kisten bestellt.`, satz: `Getrunken wurden ${zahl(n)} Gläser.`,
      titel: 'Reicht die Bestellung?', spalten: ['', 'Kisten', 'Gläser', 'nötig'], zeilen: [zeile('deine Wahl', w.k, 'deine'), ...(w.k === s.soll ? [] : [zeile('am besten', s.soll, 'sgut')])],
      rechnung: `$${s.gaeste}\\cdot ${s.mehr}=${n}$ Gläser, geteilt durch ${s.inhalt} und aufgerundet.` };
  }
  return { LEUTE, FAELLE, STAENDE, partie, fragen, rueckmeldung, werte, bericht, ganz };
})();
if (typeof module !== 'undefined') module.exports = Limostand;
```

`index.html`:

```html
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Limostand</title>
<link rel="stylesheet" href="../kapitel-baustein/kapitel.css">
<style>
  :root { --bg: #0a1a14; --panel: #12261e; --panel-hi: #1b382c; --border: rgba(180,255,215,.18); --tief: #07120e;
    --text: #effaf4; --body: #c9dcd2; --dim: #8fa89b; --gain: #5fe39a; --loss: #ff7a8a; --akzent: #ffd24a;
    --rand: rgba(200,255,225,.35); --kopf: #28503f; --blase: #eef7e6; --blase-text: #14231b; --blase-wer: #4d6b2c; }
</style>
</head>
<body>
<script src="../kapitel-baustein/kern.js"></script>
<script src="../kapitel-baustein/leute.js"></script>
<script src="../kapitel-baustein/kapitel.js"></script>
<script src="logik.js"></script>
<script>
'use strict';
(() => {
  const K = Kapitel, P = Limostand, F = K.farben();
  const kiste = (x, a, b, g) => { x.fillStyle = F.akzent; x.fillRect(a, b, g, g * .7); };
  const kisten = {
    id: 'kisten',
    stelle: s => ({ rede: ['wirtin', `Heute kommen ${s.gaeste} Gäste. Es darf niemand leer ausgehen.`], auftrag: 'Wie viele Kisten bestellst du?', ziel: 'Ziel: so wenige wie möglich, aber es muss reichen.', einheit: 'Kisten', knopf: 'Bestellen' }),
    pruefe: (s, [v]) => P.ganz(v) ? '' : 'Gesucht ist eine ganze Zahl ab 0.',
    werte: (s, [v]) => P.werte(s, v), text: (s, e) => `Bestellt: ${e.k} Kisten`, beste: s => s.soll, schlecht: () => 0,
    lauf: (s, e) => ({ zaehler: ['Gäste bedient'], warten: 'Der Stand ist offen …', hoehe: 200, dauer: 6, titel: 'Der Tag', bericht: P.bericht(s, e),
      male(u, x, W, H) {
        const satt = Math.min(s.gaeste, Math.floor(e.k * s.inhalt / s.mehr)), n = Math.min(satt, Math.floor(u * s.gaeste));
        x.clearRect(0, 0, W, H); K.set('z1', `${n} von ${s.gaeste}`, u >= 1 && satt < s.gaeste ? 'loss' : '');
        for (let i = 0; i < Math.min(12, e.k); i++) kiste(x, 20 + i * 60, H - 60, 48);
      } }),
  };
  K.starte({
    schluessel: 'beispiel-limostand', guthaben: 500, logik: P, auswahl: P.STAENDE, ablauf: [0, 1, kisten],
    texte: { marke: 'Limo<i>stand</i>', kapitel: 'Der erste Tag', teil: s => s.stand.name,
      start: { ueber: 'Beispiel', titel: 'Wo baust du auf?', text: 'Such dir einen Platz aus.' }, tipp: { von: 'Von nebenan', knopf: 'Nebenan nachfragen' }, kauf: { wer: 'Beraterin' } },
    leute: { wirtin: { haut: '#e8b88f', haar: '#5a3a22', kleid: '#4f7f8f', weich: true, frisur: 'dutt', tracht: 'bluse' }, fahrer: { haut: '#8a5a3c', haar: '#1b1310', kleid: '#c4563f', frisur: 'seiten', kopf: 'kappe' } },
    bild: (x, W, H, m) => kiste(x, W / 2 - 40, H / 2 - 28, 80), kulisse: (c, W, H) => c.clearRect(0, 0, W, H),
    meldung: (was, s) => was === 'kisten' ? ['fahrer', `Es wird ${s.wetter === 'heiss' ? 'heiß' : 'kühl'}. Rechne heute mit ${s.mehr === 1 ? 'einem Glas' : s.mehr + ' Gläsern'} je Gast.`] : null,
    links: s => `<div class="panel"><h2>${s.stand.name}</h2><div class="dl"><span>Gäste</span><b>${s.gaeste}</b><span>Gläser je Kiste</span><b>${s.inhalt}</b><span>Gläser je Gast</span><b>${K.ab('kisten') && K.S.gelesen.includes('kisten') ? `<span class="small dim">vorher ${s.je}</span> ${s.mehr}` : s.je}</b></div></div>
      <div class="panel">${K.notizblock(K.S.notiz.map(q => ({ t: q.merke, wichtig: q.wert === Kern.GROSS })))}</div>`,
    rechts: () => `<div class="panel"><h3>Taschenrechner</h3>${K.taschenrechner('z. B. 12*7-30')}</div>`, male() {},
    bilanz: s => ({ titel: `Geschafft: ${s.stand.name}`, name: s.stand.name, knopf: 'Anderen Platz wählen', saetze: ['An einem anderen Platz sieht es anders aus.'] }),
  });
})();
</script>
</body>
</html>
```

## Was `logik.js` liefert

| Name | Bedeutung |
|---|---|
| `LEUTE` | `{ kennung: 'Rolle' }`, alle, die sprechen |
| `FAELLE` | Merkmale mit ihren Werten. `partie` gibt sie im Szenario unter demselben Namen zurück, daraus merkt sich der Baustein den letzten Fall. |
| `partie(key, seed, wunsch, letzte)` | Szenario `s`. Dieselbe Startzahl ergibt dieselbe Partie. Den Fall zieht `Kern.fall`. |
| `fragen(s)` | Liste der Fragen in Spielreihenfolge |
| `rueckmeldung(f, v)` | Text zur falschen Antwort, meist ein Aufruf von `Kern.rueckmeldung` mit `nah`, `knapp`, `schreibe` |

**Frage:** `id`, `wer`, `frage`, `soll` (Zahl oder Liste), `wert` (`KLEIN` oder `GROSS`), `einheit`, `tol` (erlaubte Abweichung), `bekannt` (Liste aus `{ wert, name }` für „250 ist hier …“), `tipp`, `weg`, `merke` (Zeile für Notizblock und Bilanz). Bei Bedarf `felder` (Beschriftungen bei mehreren Zahlen), `feld` (andere Einheit am Eingabefeld), `hinweis` (Zeile unter dem Feld), `betrag` (Vorzeichen egal). Weitere eigene Merkmale sind erlaubt.

**Antwort durch Antippen:** `antippen: true`, `soll` ist die Liste der richtigen Nummern (Reihenfolge egal), `dinge: ['Paar', 'Paare']` die Bezeichnung für die Rückmeldung („2 Paare passen nicht, 1 fehlt noch.“). `einheit`, `tol` und `felder` entfallen. Die Kacheln zeichnet das Kapitel in `links` mit `Kapitel.kachel(nummer, inhalt, vorlesetext, klasse)`; anklickbar sind sie nur, solange so eine Frage offen ist. Die Auswahl liegt in `Kapitel.S.wahl` und bleibt nach einem Fehlversuch stehen, nach der Lösung zeigt sie die richtige Menge. `pruefe_bild.py` tippt sie selbst an.

## Was `Kapitel.starte` bekommt

| Angabe | Bedeutung |
|---|---|
| `spiel` | `SPIEL.kapitel('<key>')`, siehe „Ein Planspiel aus Kapiteln“. Im Browser bleibt daneben nur der letzte Fall (`planspiel-<spiel>-<key>`). |
| `schluessel`, `guthaben` | nur ohne `spiel`: Schlüssel im `localStorage` und Startpunkte. Gespeichert werden der letzte Fall und das beste Ergebnis je Auswahl. |
| `logik`, `auswahl` | Objekt aus `logik.js`; drei Karten der Auswahl mit `key`, `name`, `unter`, `text`; in allen Kapiteln einer Stufe dieselben drei (Regel in `docs/plattform/spiele-kapitelmuster.md`) |
| `ablauf` | Nummern der Fragen und Entscheidungen, etwa `[0, 1, 2, 3, menge, 4, 5, 6, 7, vertrag]` |
| `texte`, `leute` | wie im Beispiel; Personen siehe „Leute“. `texte.start.hilfe` ersetzt den Satz über Rechner und Zettel im Startbild. |
| `bild(x, W, H, m)`, `kulisse(c, W, H, t)` | zeichnen Auswahlkarte und Hintergrund (`t` in Sekunden). Ist `Kapitel.S` gesetzt, läuft eine Partie und die Kulisse zeigt ihr ruhiges Bild, sonst das der Auswahl |
| `links(s)`, `rechts(s)`, `male()` | HTML der Seitenspalten; `male` zeichnet danach die Bilder darin |
| `meldung(was, s)` | `[wer, text]`, wenn sich vor dieser Frage (Nummer) oder Entscheidung (`id`) die Lage ändert, sonst `null` |
| `blaettern` | `true`: Unter dem Bild der Person führen Pfeile zu den früheren Karten der Mitte und zurück, nur innerhalb der Phase (bis zum letzten Bericht) und nur zum Ansehen: Frage, falsche Versuche, Antwort, Punkte, Rechenweg. Die Seitenspalten bleiben auf dem heutigen Stand, Eingaben bleiben erhalten. Bisher in Nachspielzeit und Nachtschalter |
| `nenne(wer, s)` | Name über der Sprechblase, wenn er von der Partie abhängt („Henks Beraterin“); sonst gilt `logik.LEUTE` |
| `bilanz(s)` | `titel`, `name`, `knopf`, `saetze`, auf Wunsch `bild(x, W, H)` |
| nur bei Bedarf | `neu(s)`: eigener Stand, landet in `Kapitel.S`, läuft vor `fragen`. `rechner()`: eigene Rechner nach jeder Eingabe. `pruefeAntwort(q, v)`: Hinweis, der nicht als Fehlversuch zählt, sonst `''`. `wertText(q)`: Schreibweise der Lösung. `aktionen`: Knöpfe mit eigenem `data-act`. |

**Entscheidung:**

- `id`, `beste(s)`, `schlecht(s)` (die letzten beiden nur zum Prüfen und Springen)
- `stelle(s)`: `rede`, `auftrag`, `ziel`, `einheit`, `knopf`, bei Bedarf `felder` und `leer` (Hinweis bei leerem Feld)
- `pruefe(s, v)`: Hinweis bei unzulässiger Eingabe, sonst `''`; `v` ist immer eine Liste
- `werte(s, v)`: Ergebnis mit `stufe` (`gut`, `brauchbar`, `daneben`), geht als `e` an die nächsten beiden
- `text(s, e)`: Zeile für die Bilanz
- `lauf(s, e)`: `zaehler` (Überschriften, Werte setzt `K.set('z1', …)`), `warten`, `hoehe`, `dauer` in Sekunden, `titel`, `bericht`, `male(u, x, W, H)` mit `u` von 0 bis 1

**Bericht:** `kopf`, `wahl` (deine Entscheidung), `satz` (Szenario), `titel`, `spalten`, `zeilen`, `rechnung`. Der letzte Eintrag jeder Zeile ist ihre Klasse: `deine`, `sgut`, `sschlecht` oder `''`.

**Taschenrechner und Zwischenergebnisse:** Er kennt Grundrechenarten, `^`, Klammern, `e`, `pi`, `ln( )` und den Logarithmus mit Basis, `log_1,03(1,5)` oder `log(1,03; 1,5)`; eine Wurzel schreibt man als Potenz (`1,2^(1/6)`); ein Exponent mit mehreren Faktoren braucht Klammern (`e^(-0,3*5)`). Der Platzhalter heißt x, mit der Angabe `variable: 't'` in `Kapitel.starte` anders. `taschenrechner` bringt „=“, Enter und die letzten drei Ergebnisse schon mit; auch eine bloße Zahl wird so gemerkt. Eigene Rechner zeigen Ergebnisse mit `wertknopf(name, wert)` im selben Aussehen (Behälter mit Klasse `werte`), ein Klick setzt sie ins zuletzt benutzte Feld. Liegt das im selben Werkzeug (Klasse `werk`), landet das Ergebnis im Taschenrechner. Wer einen Term per Knopf übernimmt, setzt `S.fn = { text, name }`, dann heißt das Ergebnis `K(520)`.

**Helfer für die Oberfläche:** `Kapitel.S` ist der Stand der Partie (`s`, `F` Fragen, `notiz` gelöste Fragen, `gelesen`, `maus`). Dazu `ab(was)` (Schritt erreicht?), `geloest(i)`, `frageJetzt()`, `notizblock`, `kachel`, `setzeWert(knopf)`, `taschenrechner(platz, { zeile, x, antwort })` (`antwort: true` zeigt „→ Antwort“ und setzt das Ergebnis gerundet ins Antwortfeld, bei mehreren Feldern ins nächste leere; braucht die Klasse `uebern`, siehe `nachspielzeit.css`), `rechenfeld(n, attr)` und `feld(n)` für eigene Rechnerfelder, `fit(canvas)`, `set(id, text, klasse)`, `farben()`, `anteil(u, a, b)`, `wirr(i)`. Diagramme zum Ablesen heißen `id="bild"`, `S.maus` ist dann die Stelle des Zeigers.

**Verlorener Grafikspeicher:** Der Browser kann ihn jederzeit verwerfen, dann sind alle Zeichenflächen leer und ihr Maßstab weg. `kapitel.js` zeichnet danach Kulisse und Bilder neu. Wer Bilder selbst zwischenspeichert, meldet sie bei `contextlost` ab (Vorbild `flaeche` in `velotec-gemeinsam/bilder.js`).

## Leute

Jede Person ist eine Beschreibung aus Farben und Merkmalen, `leute.js` zeichnet daraus den Avatar. Eine Person sieht in allen Kapiteln gleich aus, deshalb stehen die Beschreibungen eines Spiels an einer Stelle (Velotec: `VeloBilder.LEUTE`).

| Angabe | Werte |
|---|---|
| `haut`, `haar`, `kleid` | Farben, Pflicht; `augen` auf Wunsch (sonst braun) |
| `gesicht` | `oval`, `kantig`, `rund` |
| `frisur` | `kurz`, `scheitel`, `kranz` (oben kahl), `seiten` (unter Kappe oder Helm), `zopf` (unter dem Helm), `lang`, `welle`, `bob`, `locken`, `dutt` |
| `bart` | `stoppeln`, `schnurr`, `voll`, auch zwei zusammen (`'stoppeln schnurr'`) |
| `kopf` | `kappe`, `helm`, `funk`; `deck` ist die Farbe, `zeichen: 'V'` das Velotec-Zeichen |
| `tracht` | `hemd`, `bluse`, `pulli`, `blazer`, `anzug` (mit `krawatte`), `latz`, `weste`, `uniform` (mit `besatz`) |
| `brille`, `schmuck` | `true` oder Farbe des Gestells; `perlen`, `ohrringe` |
| `weich`, `alt` | schmalere Brauen und vollere Lippen; Falten |
| `eigen` | Funktion `(name, laune, p)`, die ein ganzes SVG liefert, wenn der Kopf nicht aus dem Baukasten kommt (Vorbild `nachtschalter-gemeinsam/wesen.js`); die übrigen Angaben entfallen dann |

Der Ausdruck folgt der Antwort: vorher und nach einer gekauften Lösung neutral, nach einer falschen Antwort besorgt, nach einer richtigen erfreut. Vor der Antwort verrät er nichts.

## Farben

Das Kapitel setzt in `:root` alle Variablen aus dem Beispiel. `--akzent` trägt Knöpfe, Punkte und Hervorhebungen, `--gain` und `--loss` stehen nur für gut und schlecht, `--blase…` färbt die Sprechblase, `--kopf` den Avatarhintergrund.

## Prüfen

- **Logik:** `pruefe_logik.js` im Kapitel lädt mit `lade(import.meta.url)` aus `pruefe.js` den Kern und die eigene Logik (weitere Skripte als zusätzliche Angaben), Vorlage in den Prototypen. Aufruf: `deno run --allow-read --allow-write pruefe_logik.js zahlen.json`. Die Sollwerte danach in Python gegenrechnen.
- **Oberfläche**, aus dem Hauptordner: `python planspiele/kapitel-baustein/pruefe_bild.py [ordner …]`, etwa `planspiele/velotec-1/patent`. Spielt jeden Fall mindestens zweimal, einmal alles richtig (ab der ersten Frage mit gefüllten Rechnern), einmal alles falsch und gekauft. Gemeldet werden Bildschirme über 768 Pixel Höhe, seitlicher Überlauf, Skript- und Formelfehler und eine zweite Sprechblase. Hat eine Frage das Merkmal `luecke` (Nummer einer Spalte von $ZE$, die im Rechner fehlt), wird auch gemeldet, wenn die Spalte vor der Lösung zu sehen ist. Ohne Ordner laufen alle Kapitel. Jedes ist auf drei Aufträge verteilt, höchstens drei Fenster sind zugleich offen.
- **Rahmen:** `python planspiele/kapitel-baustein/pruefe_bild.py --spiel planspiele/velotec-1` prüft Startseite (leer, teilweise, abgeschlossen, im Minus), Schlösser, Umleitung, Punktestand, Wiederholungen, Links und dass jede Bilanz genau eine Zeile ergibt. Dauert etwa 20 Sekunden.
- **Aufnahmen:** `python planspiele/kapitel-baustein/pruefe_bild.py --bilder ziel ordner`
- **Einzelne Stelle:** `index.html?seed=7&wahl=<key>&<merkmal>=<wert>#schritt=5`. Merkmale sind die Namen aus `FAELLE`. Schritte zählen ab 0, eine Entscheidung und ihr Lauf sind je einer. `&fast` lässt die Animation weg, `&falsch` kauft davor alles und entscheidet schlecht, `&gelesen` überspringt die Meldung.

