'use strict';
/* Matrizen für den Außenposten, ohne Oberfläche: Rechnen und die Operationen des Matrizenrechners (werkzeug.js). Eine Matrix ist eine Liste von Zeilen.
   Ein Eintrag null ist eine Lücke: Mit einer solchen Matrix wird nicht gerechnet. */
const Matrizen = (() => {
  const sum = v => v.reduce((a, b) => a + b, 0), spalte = (M, j) => M.map(r => r[j]);
  const mal = (A, B) => A.map(r => B[0].map((_, j) => sum(r.map((x, k) => x * B[k][j])))), mv = (A, v) => A.map(r => sum(r.map((x, k) => x * v[k])));
  const det3 = M => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
  const luecke = M => M.some(r => r.includes(null));

  /* Inverse nach Gauß-Jordan, null, wenn es keine gibt. glatt: Rundungsreste von ganzen Zahlen entfernen */
  const glatt = x => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) + 0 : x;
  function inverse(A) {
    const n = A.length, M = A.map((r, i) => [...r, ...r.map((_, j) => +(i === j))]);
    for (let j = 0; j < n; j++) {
      let p = j; for (let i = j; i < n; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
      if (Math.abs(M[p][j]) < 1e-9) return null; [M[j], M[p]] = [M[p], M[j]]; const d = M[j][j]; M[j] = M[j].map(x => x / d);
      for (let i = 0; i < n; i++) if (i !== j) { const f = M[i][j]; M[i] = M[i].map((x, k) => x - f * M[j][k]); }
    }
    return M.map(r => r.slice(n).map(glatt));
  }
  /* [Zähler, Nenner] zu einer Dezimalzahl, die als Bruch mit kleinem Nenner entstanden ist, sonst null */
  function bruch(x) { for (let n = 1; n <= 1000; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-8) return [Math.round(x * n), n]; return null; }

  /* Gleichungssystem A·x = b nach Gauß-Jordan, null ohne Lösung. Sonst je Unbekannte null (frei wählbar) oder { c, f: [[Nummer, Faktor], …] }, also x = c + Summe Faktor · freie Unbekannte.
     Von links wird aufgelöst, frei bleiben deshalb die hinteren Unbekannten. */
  function loese(A, b) {
    const n = A[0].length, M = A.map((r, i) => [...r, b[i]]), P = []; let z = 0;
    for (let j = 0; j < n && z < M.length; j++) {
      let p = z; for (let i = z; i < M.length; i++) if (Math.abs(M[i][j]) > Math.abs(M[p][j])) p = i;
      if (Math.abs(M[p][j]) < 1e-9) continue; [M[z], M[p]] = [M[p], M[z]]; const d = M[z][j]; M[z] = M[z].map(x => x / d);
      for (let i = 0; i < M.length; i++) if (i !== z) { const f = M[i][j]; M[i] = M[i].map((x, k) => x - f * M[z][k]); } P.push(j); z++;
    }
    if (M.slice(z).some(r => Math.abs(r[n]) > 1e-6)) return null;
    return A[0].map((_, j) => { const i = P.indexOf(j); return i < 0 ? null : { c: glatt(M[i][n]), f: M[i].slice(0, n).map((x, k) => [k, glatt(-x)]).filter(([k, x]) => k !== j && x) }; });
  }

  /* Operationen des Matrizenrechners. Eine weitere ist ein weiterer Eintrag:
     zeichen: steht zwischen den Plätzen. plaetze: ihre Kennungen, bei einer einzigen Matrix nur ['a'].
     rechne(A, …): { M }, { L } (Lösung eines Gleichungssystems, siehe loese) oder { fehler }, die Matrizen in der Reihenfolge der Plätze. Gemeldet werden nur unpassende Formate, nie ein sinnloses Produkt.
     knopf: Aufschrift im Umschalter, wenn sie vom Zeichen abweicht. name(a, …): So heißt das Ergebnis, gebildet aus den Namen der Plätze. */
  const format = M => `${M.length}×${M[0].length}`, je = (A, B, f) => format(A) === format(B) ? { M: A.map((r, i) => r.map((x, j) => f(x, B[i][j]))) } : { fehler: `Passt nicht: links ${format(A)}, rechts ${format(B)}. Beide müssen gleich groß sein.` };
  const OPS = {
    mal: {
      zeichen: '·', plaetze: ['a', 'b'], name: (a, b) => `${a}·${b}`,
      rechne(A, B) {
        const s = A[0].length, z = B.length, w = (n, e, m) => `${n} ${n === 1 ? e : m}`;
        return s === z ? { M: mal(A, B).map(r => r.map(glatt)) } : { fehler: `Passt nicht: links ${w(s, 'Spalte', 'Spalten')}, rechts ${w(z, 'Zeile', 'Zeilen')}.` };
      },
    },
    plus: { zeichen: '+', plaetze: ['a', 'b'], name: (a, b) => `${a}+${b}`, rechne: (A, B) => je(A, B, (x, y) => x + y) },
    minus: { zeichen: '−', plaetze: ['a', 'b'], name: (a, b) => `${a}−${b}`, rechne: (A, B) => je(A, B, (x, y) => x - y) },
    inv: {
      zeichen: '⁻¹', plaetze: ['a'], name: a => `${a}⁻¹`,
      rechne(A) { if (A.length !== A[0].length) return { fehler: `Passt nicht: ${A.length} Zeilen, aber ${A[0].length} Spalten.` }; const M = inverse(A); return M ? { M } : { fehler: 'Zu dieser Matrix gibt es keine Inverse.' }; },
    },
    lgs: {
      zeichen: '|', knopf: 'LGS', plaetze: ['a', 'b'], name: (a, b) => `LGS(${a}, ${b})`,
      rechne(A, B) { if (B[0].length > 1) return { fehler: 'Rechts gehört eine Spalte hin.' }; if (A.length !== B.length) return { fehler: `Passt nicht: links ${A.length} Zeilen, rechts ${B.length}.` }; const L = loese(A, spalte(B, 0)); return L ? { L } : { fehler: 'Das Gleichungssystem hat keine Lösung.' }; },
    },
  };
  /* Matrizen zum Selbstausfüllen, Format zeilen × spalten */
  const EIGENE = {
    v2: { knopf: '2er-Spalte', titel: 'eigene Spalte mit zwei Zeilen', zeilen: 2, spalten: 1 },
    z2: { knopf: '2er-Zeile', titel: 'eigene Zeile mit zwei Zahlen', zeilen: 1, spalten: 2 },
    z3: { knopf: '3er-Zeile', titel: 'eigene Zeile mit drei Zahlen', zeilen: 1, spalten: 3 },
    v3: { knopf: '3er-Spalte', titel: 'eigene Spalte mit drei Zeilen', zeilen: 3, spalten: 1 },
    v4: { knopf: '4er-Spalte', titel: 'eigene Spalte mit vier Zeilen', zeilen: 4, spalten: 1 },
  };
  return { sum, spalte, mal, mv, det3, inverse, loese, bruch, luecke, OPS, EIGENE };
})();
